import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE_NAME = "esmairo_admin";

function adminSecret(): string {
  return process.env.ADMIN_SECRET || process.env.LICENSE_SECRET || "";
}

export function adminPasscode(): string {
  return process.env.ADMIN_PASSCODE || "";
}

function sign(payload: string): string {
  return createHmac("sha256", adminSecret()).update(payload).digest("base64url");
}

export function createAdminSessionToken(ttlMs = 1000 * 60 * 60 * 24 * 7): string {
  if (!adminSecret()) throw new Error("ADMIN_SECRET or LICENSE_SECRET is required");
  const payload = Buffer.from(JSON.stringify({ role: "admin", exp: Date.now() + ttlMs })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyAdminSessionToken(token: string | null | undefined): boolean {
  if (!token || !adminSecret()) return false;
  try {
    const [payload, sig] = token.split(".");
    if (!payload || !sig) return false;
    const expected = sign(payload);
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { role?: string; exp?: number };
    return parsed.role === "admin" && typeof parsed.exp === "number" && Date.now() < parsed.exp;
  } catch {
    return false;
  }
}

export function getCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) return decodeURIComponent(part.slice(idx + 1).trim());
  }
  return null;
}

export function isAdminRequest(request: Request): boolean {
  const token = getCookieValue(request.headers.get("cookie"), ADMIN_COOKIE_NAME);
  return verifyAdminSessionToken(token);
}

export function hashClientIp(request: Request): string {
  const raw =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "127.0.0.1";
  return createHash("sha256").update(`esmairo-ip:${raw}`).digest("hex");
}
