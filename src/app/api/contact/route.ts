import { and, eq, gte, or } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages, orderEmailRequests } from "@/db/schema";
import { hashClientIp } from "@/lib/admin-auth";
import { sendHiddenOwnerEmail } from "@/lib/mailer";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DAY_MS = 24 * 60 * 60 * 1000;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot field: bots usually fill it, humans never see it.
  if (clean(body.website, 200)) {
    return Response.json({ ok: true });
  }

  const email = clean(body.email, 180).toLowerCase();
  const locale = clean(body.locale, 8) || "fa";
  const emailOnly = body.emailOnly === true || locale === "fa";

  const name = clean(body.name, 120) || (emailOnly ? "کاربر سایت" : "");
  const phone = clean(body.phone, 40);
  const subject = clean(body.subject, 200) || (emailOnly ? "درخواست ایمیلی فارسی" : "");
  const message = clean(body.message, 4000) || (emailOnly ? `ثبت ایمیل از سایت: ${email}` : "");

  if (!EMAIL_RE.test(email) || (!emailOnly && (!name || !subject || !message))) {
    return Response.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const ipHash = hashClientIp(request);
  const cutoff = new Date(Date.now() - DAY_MS);

  try {
    // Enforce max 1 email per 24 hours per IP or per sender email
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
      return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }

    await db.insert(orderEmailRequests).values({
      senderEmail: email,
      ipHash,
      itemsJson: "[]",
      locale,
    });

    await db.insert(contactMessages).values({
      name,
      email,
      phone: phone || null,
      subject,
      message,
      locale,
    });

    await sendHiddenOwnerEmail({
      replyTo: email,
      subject: `ESMAIRO Contact: ${subject}`,
      text: `From: ${name} <${email}>\nPhone: ${phone || "-"}\nLocale: ${locale}\n\n${message}\n`,
    });

    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}
