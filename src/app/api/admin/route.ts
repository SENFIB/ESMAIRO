import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  adminPasscode,
  createAdminSessionToken,
  isAdminRequest,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return NextResponse.json({ ok: true, isAdmin: isAdminRequest(request) });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  if (!process.env.ADMIN_PASSCODE || (!process.env.ADMIN_SECRET && !process.env.LICENSE_SECRET)) {
    return NextResponse.json({ ok: false, error: "admin_not_configured" }, { status: 503 });
  }

  const passcode = typeof body.passcode === "string" ? body.passcode.trim() : "";
  if (!passcode || passcode !== adminPasscode()) {
    return NextResponse.json({ ok: false, error: "invalid_credentials" }, { status: 401 });
  }

  const token = createAdminSessionToken();
  const res = NextResponse.json({ ok: true, isAdmin: true });
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true, isAdmin: false });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
