import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Download licenses: a template file is only downloadable with a valid,
 * signed token issued after checkout. No database required for the demo —
 * swap `issueToken` for an order record later.
 */

function secret(): string {
  return process.env.LICENSE_SECRET || process.env.ZARINPAL_MERCHANT_ID || "esmairo-dev-secret-change-me";
}

type Payload = { slugs: string[]; exp: number };

function sign(data: string): string {
  return createHmac("sha256", secret()).update(data).digest("base64url");
}

export function issueToken(slugs: string[], ttlMs = 1000 * 60 * 60 * 24 * 30): string {
  const payload: Payload = { slugs, exp: Date.now() + ttlMs };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

export function hasDownloadToken(token: string, slug: string): boolean {
  try {
    const [body, signature] = token.split(".");
    if (!body || !signature) return false;
    const expected = sign(body);
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as Payload;
    if (!Array.isArray(payload.slugs) || typeof payload.exp !== "number") return false;
    if (Date.now() > payload.exp) return false;
    return payload.slugs.includes(slug);
  } catch {
    return false;
  }
}
