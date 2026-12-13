import { NextResponse } from "next/server";
import { db } from "@/db";
import { templatePriceOverrides } from "@/db/schema";
import { isAdminRequest } from "@/lib/admin-auth";
import { TEMPLATES } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db.select().from(templatePriceOverrides);
    const overrides: Record<string, { usdt: number; toman: number }> = {};
    for (const r of rows) {
      overrides[r.slug] = { usdt: r.usdt, toman: r.toman };
    }
    return NextResponse.json({ ok: true, overrides });
  } catch {
    return NextResponse.json({ ok: true, overrides: {} });
  }
}

export async function POST(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  const usdt = Number(body.usdt);
  const toman = Number(body.toman);

  if (!TEMPLATES.some((t) => t.slug === slug) || !Number.isFinite(usdt) || usdt < 0 || !Number.isFinite(toman) || toman < 0) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const cleanUsdt = Math.round(usdt);
  const cleanToman = Math.round(toman);

  try {
    await db
      .insert(templatePriceOverrides)
      .values({ slug, usdt: cleanUsdt, toman: cleanToman, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: templatePriceOverrides.slug,
        set: { usdt: cleanUsdt, toman: cleanToman, updatedAt: new Date() },
      });

    return NextResponse.json({ ok: true, slug, usdt: cleanUsdt, toman: cleanToman });
  } catch {
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
