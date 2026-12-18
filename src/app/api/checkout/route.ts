import { NextResponse } from "next/server";
import { createPaymentRequest, activeGateway, zarinpalMerchantId } from "@/lib/payments";
import { TEMPLATES } from "@/lib/catalog";
import { issueToken } from "@/lib/license";

export const dynamic = "force-dynamic";

/**
 * Checkout: takes the cart and returns either
 *  - a real ZarinPal payment URL (when ZARINPAL_MERCHANT_ID is configured), or
 *  - a demo download license only in non-production setup/QA when no gateway is configured.
 * Production checkout is unavailable until a real payment gateway is configured.
 * The download route only accepts the signed license token.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const slugs = Array.isArray(body.slugs) ? body.slugs.filter((s): s is string => typeof s === "string") : [];
  const items = slugs
    .map((slug) => TEMPLATES.find((t) => t.slug === slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  if (items.length === 0) {
    return NextResponse.json({ ok: false, error: "empty_cart" }, { status: 422 });
  }

  const totalUsdt = items.reduce((sum, item) => sum + item.price, 0);
  const origin = new URL(request.url).origin;
  const gatewayConfigured = Boolean(zarinpalMerchantId());

  // Keep the no-gateway license flow for local setup/QA only; never expose paid ZIPs for free in production.
  if (!gatewayConfigured && process.env.NODE_ENV === "production") {
    return NextResponse.json({ ok: false, error: "payment_unavailable" }, { status: 503 });
  }

  const payment = await createPaymentRequest({
    amountUsdt: totalUsdt,
    description: `ESMAIRO: ${items.map((i) => i.name).join(" | ").slice(0, 180)}`,
    callbackUrl: `${origin}/checkout/callback`,
    email: typeof body.email === "string" ? body.email.slice(0, 180) : undefined,
    mobile: typeof body.mobile === "string" ? body.mobile.slice(0, 40) : undefined,
  });

  // A license is issued when the gateway is not configured (demo/setup mode)
  // or, with a real gateway, after the callback confirms the payment.
  const license = gatewayConfigured ? null : issueToken(items.map((i) => i.slug));

  return NextResponse.json({
    ok: true,
    gateway: activeGateway(),
    gatewayConfigured,
    items: items.map((i) => ({ slug: i.slug, name: i.name, price: i.price })),
    totalUsdt,
    payment,
    license,
    demoUnlock: !gatewayConfigured,
  });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    gateway: activeGateway(),
    gatewayConfigured: Boolean(zarinpalMerchantId()),
    note: "Configure ZARINPAL_MERCHANT_ID before production sales. Without a gateway, demo licenses are limited to non-production setup and QA.",
  });
}
