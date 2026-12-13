import { NextResponse } from "next/server";
import { createPaymentRequest, activeGateway, zarinpalMerchantId } from "@/lib/payments";
import { TEMPLATES } from "@/lib/catalog";
import { issueToken } from "@/lib/license";

export const dynamic = "force-dynamic";

/**
 * Checkout: takes the cart and returns either
 *  - a real ZarinPal payment URL (when ZARINPAL_MERCHANT_ID is configured), or
 *  - a demo download license (gateway not configured yet) so the paid files
 *    can be downloaded end-to-end during setup.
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
    note: "Set ZARINPAL_MERCHANT_ID to take Toman payments. Until then checkout issues a demo download license.",
  });
}
