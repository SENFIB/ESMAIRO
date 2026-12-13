import { deflateRawSync } from "node:zlib";

/**
 * Standard ZIP 2.0 writer compatible with PHP ZipArchive, WordPress PclZip,
 * macOS Archive Utility, Windows Explorer, and Info-ZIP `unzip`.
 *
 * Automatically adds explicit directory entries with valid Unix (0755/0644)
 * and MS-DOS permissions so WordPress Theme_Upgrader always unpacks and
 * detects `style.css` cleanly on any host.
 */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date: Date) {
  const year = Math.max(1980, date.getFullYear());
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const day = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, day };
}

function isPureAscii(str: string): boolean {
  for (let i = 0; i < str.length; i++) {
    if (str.charCodeAt(i) > 127) return false;
  }
  return true;
}

export type ZipEntry = { name: string; content: string | Uint8Array };

type NormalizedItem = {
  name: string;
  isDir: boolean;
  data: Uint8Array;
};

export function createZip(entries: ZipEntry[]): Uint8Array {
  const encoder = new TextEncoder();
  const now = new Date();
  const { time, day } = dosDateTime(now);

  // Build ordered list with explicit directory entries before files
  const items: NormalizedItem[] = [];
  const seen = new Set<string>();

  for (const entry of entries) {
    const clean = entry.name.replace(/\\/g, "/").replace(/^\/+/, "");
    if (!clean) continue;

    const parts = clean.split("/");
    let dirPath = "";
    for (let i = 0; i < parts.length - 1; i++) {
      if (!parts[i]) continue;
      dirPath += `${parts[i]}/`;
      if (!seen.has(dirPath)) {
        seen.add(dirPath);
        items.push({ name: dirPath, isDir: true, data: new Uint8Array(0) });
      }
    }

    if (clean.endsWith("/")) {
      if (!seen.has(clean)) {
        seen.add(clean);
        items.push({ name: clean, isDir: true, data: new Uint8Array(0) });
      }
    } else if (!seen.has(clean)) {
      seen.add(clean);
      const data = typeof entry.content === "string" ? encoder.encode(entry.content) : entry.content;
      items.push({ name: clean, isDir: false, data });
    }
  }

  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;

  for (const item of items) {
    const nameBytes = encoder.encode(item.name);
    const flags = isPureAscii(item.name) ? 0x0000 : 0x0800; // UTF-8 bit only when needed
    const raw = item.data;
    const crc = crc32(raw);

    let method = 0;
    let payload = raw;
    if (!item.isDir && raw.length > 0) {
      const deflated = deflateRawSync(raw, { level: 6 });
      if (deflated.length < raw.length) {
        method = 8; // DEFLATE
        payload = deflated;
      }
    }

    // Unix mode in upper 16 bits + MS-DOS attribute in lower 16 bits
    const extAttr = item.isDir ? (0o040755 << 16) | 0x10 : (0o100644 << 16) | 0x20;

    // Local file header
    const local = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true); // version needed: 2.0
    lv.setUint16(6, flags, true);
    lv.setUint16(8, method, true);
    lv.setUint16(10, time, true);
    lv.setUint16(12, day, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, payload.length, true);
    lv.setUint32(22, raw.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    local.set(nameBytes, 30);

    chunks.push(local, payload);

    // Central directory header
    const cd = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(cd.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 0x0314, true); // version made by: Unix (3) + ZIP 2.0 (20)
    cv.setUint16(6, 20, true); // version needed: 2.0
    cv.setUint16(8, flags, true);
    cv.setUint16(10, method, true);
    cv.setUint16(12, time, true);
    cv.setUint16(14, day, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, payload.length, true);
    cv.setUint32(24, raw.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, extAttr >>> 0, true);
    cv.setUint32(42, offset, true);
    cd.set(nameBytes, 46);
    central.push(cd);

    offset += local.length + payload.length;
  }

  const centralSize = central.reduce((sum, c) => sum + c.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, items.length, true);
  ev.setUint16(10, items.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const total = offset + centralSize + end.length;
  const out = new Uint8Array(total);
  let pos = 0;
  for (const part of [...chunks, ...central, end]) {
    out.set(part, pos);
    pos += part.length;
  }
  return out;
}
