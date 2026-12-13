import { deflateSync } from "node:zlib";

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

function pngChunk(type: string, data: Uint8Array): Uint8Array {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length, false);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)), false);
  return out;
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hue = ((h % 360) + 360) % 360;
  const sat = s / 100;
  const lig = l / 100;
  const c = (1 - Math.abs(2 * lig - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = lig - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hue < 60) [r, g, b] = [c, x, 0];
  else if (hue < 120) [r, g, b] = [x, c, 0];
  else if (hue < 180) [r, g, b] = [0, c, x];
  else if (hue < 240) [r, g, b] = [0, x, c];
  else if (hue < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

/**
 * Generates a valid 600x450 (4:3, WordPress theme thumbnail ratio) PNG
 * depicting a stylized ESMAIRO theme preview card in the theme's exact palette.
 */
export function createThemeScreenshotPng(hue: number, sat: number, dark: boolean): Uint8Array {
  const width = 600;
  const height = 450;
  const bgTop = hslToRgb(hue, Math.min(85, sat), dark ? 11 : 94);
  const bgBot = hslToRgb((hue + 24) % 360, Math.min(85, sat), dark ? 6 : 84);
  const accent = hslToRgb(hue, Math.min(92, Math.max(48, sat)), dark ? 58 : 48);
  const accentLight = hslToRgb((hue + 14) % 360, 92, 72);
  const cardBg = dark ? hslToRgb(hue, 28, 16) : ([255, 255, 255] as [number, number, number]);
  const barText = dark ? ([226, 240, 255] as [number, number, number]) : ([15, 36, 62] as [number, number, number]);
  const barMuted = dark ? ([130, 155, 185] as [number, number, number]) : ([148, 168, 190] as [number, number, number]);

  const raw = new Uint8Array(height * (1 + width * 3));

  const setPixel = (x: number, y: number, r: number, g: number, b: number) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const idx = y * (1 + width * 3) + 1 + x * 3;
    raw[idx] = r;
    raw[idx + 1] = g;
    raw[idx + 2] = b;
  };

  const blendRect = (x0: number, y0: number, w: number, h: number, rgb: [number, number, number], alpha = 1) => {
    const x1 = Math.min(width, x0 + w);
    const y1 = Math.min(height, y0 + h);
    for (let y = Math.max(0, y0); y < y1; y++) {
      for (let x = Math.max(0, x0); x < x1; x++) {
        const idx = y * (1 + width * 3) + 1 + x * 3;
        if (alpha >= 1) {
          raw[idx] = rgb[0];
          raw[idx + 1] = rgb[1];
          raw[idx + 2] = rgb[2];
        } else {
          raw[idx] = Math.round(raw[idx] * (1 - alpha) + rgb[0] * alpha);
          raw[idx + 1] = Math.round(raw[idx + 1] * (1 - alpha) + rgb[1] * alpha);
          raw[idx + 2] = Math.round(raw[idx + 2] * (1 - alpha) + rgb[2] * alpha);
        }
      }
    }
  };

  // Gradient background + subtle top aurora glow
  for (let y = 0; y < height; y++) {
    raw[y * (1 + width * 3)] = 0; // filter: None
    const ty = y / height;
    for (let x = 0; x < width; x++) {
      const tx = x / width;
      const t = tx * 0.35 + ty * 0.65;
      let r = bgTop[0] + (bgBot[0] - bgTop[0]) * t;
      let g = bgTop[1] + (bgBot[1] - bgTop[1]) * t;
      let b = bgTop[2] + (bgBot[2] - bgTop[2]) * t;

      const dx = x - 120;
      const dy = y - 60;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 220) {
        const glow = (1 - dist / 220) * (dark ? 0.28 : 0.22);
        r = r * (1 - glow) + accentLight[0] * glow;
        g = g * (1 - glow) + accentLight[1] * glow;
        b = b * (1 - glow) + accentLight[2] * glow;
      }
      setPixel(x, y, Math.round(r), Math.round(g), Math.round(b));
    }
  }

  // Sticky glass header bar
  blendRect(28, 22, 544, 52, cardBg, dark ? 0.85 : 0.92);
  // ESMAIRO emblem square on left of header
  blendRect(44, 34, 28, 28, [7, 34, 82], 1);
  blendRect(50, 40, 16, 4, [255, 255, 255], 1);
  blendRect(50, 46, 13, 4, accentLight, 1);
  blendRect(50, 52, 16, 4, [224, 242, 254], 1);
  // Header nav bars & CTA pill
  blendRect(84, 44, 62, 8, barText, 0.85);
  blendRect(220, 45, 42, 6, barMuted, 0.6);
  blendRect(276, 45, 42, 6, barMuted, 0.6);
  blendRect(332, 45, 42, 6, barMuted, 0.6);
  blendRect(486, 36, 72, 24, accent, 1);

  // Hero glass card
  blendRect(28, 92, 544, 174, cardBg, dark ? 0.82 : 0.88);
  // Accent hero showcase block on right
  blendRect(364, 112, 186, 134, accent, dark ? 0.88 : 0.92);
  blendRect(388, 136, 138, 14, [255, 255, 255], 0.9);
  blendRect(388, 160, 102, 10, accentLight, 0.95);
  blendRect(388, 180, 120, 10, [255, 255, 255], 0.7);
  // Hero text lines on left
  blendRect(52, 116, 92, 14, accent, 0.22);
  blendRect(52, 144, 260, 18, barText, 0.92);
  blendRect(52, 172, 200, 16, barText, 0.85);
  blendRect(52, 202, 250, 8, barMuted, 0.55);
  blendRect(52, 218, 190, 8, barMuted, 0.55);
  blendRect(52, 236, 94, 18, accent, 1);
  blendRect(158, 236, 78, 18, barMuted, 0.28);

  // Three feature/product cards at bottom
  for (let i = 0; i < 3; i++) {
    const cx = 28 + i * 188;
    blendRect(cx, 286, 168, 138, cardBg, dark ? 0.84 : 0.92);
    blendRect(cx + 14, 300, 140, 56, accent, dark ? 0.45 : 0.2);
    blendRect(cx + 22, 312, 32, 32, accent, 0.95);
    blendRect(cx + 14, 370, 104, 10, barText, 0.85);
    blendRect(cx + 14, 388, 136, 7, barMuted, 0.5);
    blendRect(cx + 14, 402, 88, 7, barMuted, 0.45);
  }

  const ihdr = new Uint8Array(13);
  const ihdrView = new DataView(ihdr.buffer);
  ihdrView.setUint32(0, width, false);
  ihdrView.setUint32(4, height, false);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = deflateSync(raw, { level: 6 });
  const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  const cIhdr = pngChunk("IHDR", ihdr);
  const cIdat = pngChunk("IDAT", idat);
  const cIend = pngChunk("IEND", new Uint8Array(0));

  const png = new Uint8Array(sig.length + cIhdr.length + cIdat.length + cIend.length);
  let offset = 0;
  for (const part of [sig, cIhdr, cIdat, cIend]) {
    png.set(part, offset);
    offset += part.length;
  }
  return png;
}
