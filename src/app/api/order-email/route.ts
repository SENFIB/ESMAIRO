import { NextResponse } from "next/server";
import { and, gte, or, eq } from "drizzle-orm";
import { db } from "@/db";
import { orderEmailRequests } from "@/db/schema";
import { hashClientIp } from "@/lib/admin-auth";
import { getAllDownloadableTemplates } from "@/lib/catalog";
import { sendHiddenOwnerEmail } from "@/lib/mailer";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DAY_MS = 24 * 60 * 60 * 1000;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 180) : "";
  const locale = typeof body.locale === "string" ? body.locale.trim().slice(0, 8) : "fa";
  const slugs = Array.isArray(body.slugs) ? body.slugs.filter((s): s is string => typeof s === "string").slice(0, 30) : [];

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 422 });
  }

  const ipHash = hashClientIp(request);
  const cutoff = new Date(Date.now() - DAY_MS);

  try {
    // Enforce max 1 email per 24 hours per IP OR per sender email address
    const recent = await db
      .select({ id: orderEmailRequests.id })
      .from(orderEmailRequests)
      .where(
        and(
          gte(orderEmailRequests.createdAt, cutoff),
          or(eq(orderEmailRequests.ipHash, ipHash), eq(orderEmailRequests.senderEmail, email)),
        ),
      )
      .limit(1);

    if (recent.length > 0) {
      return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }

    const items = slugs
      .map((slug) => getAllDownloadableTemplates().find((t) => t.slug === slug))
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .map((t) => ({ slug: t.slug, name: t.name, toman: t.priceToman, usdt: t.price }));

    await db.insert(orderEmailRequests).values({
      senderEmail: email,
      ipHash,
      itemsJson: JSON.stringify(items),
      locale,
    });

    const summary = items.length
      ? items.map((i) => `- ${i.name} (${i.toman.toLocaleString("en-US")} Toman)`).join("\n")
      : "- General inquiry";

    await sendHiddenOwnerEmail({
      replyTo: email,
      subject: `ESMAIRO Request from ${email}`,
      text: `Sender Email: ${email}\nLocale: ${locale}\nItems:\n${summary}\n`,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
