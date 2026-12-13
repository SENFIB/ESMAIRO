import { BRAND } from "./catalog";

/**
 * Payment gateway abstraction — ready for the future shop phase.
 *
 * Today the store sells with USDT; when the shop goes live, set
 * ZARINPAL_MERCHANT_ID in the environment and this adapter starts returning
 * real payment URLs (ZarinPal). No UI change is required.
 */
export type Gateway = "zarinpal" | "usdt" | "none";

export type PaymentRequest = {
  gateway: Gateway;
  enabled: boolean;
  /** Redirect URL when the gateway is live. */
  url?: string;
  /** USDT amount (network TRC20) for crypto checkout. */
  amountUsdt?: number;
  /** Toman amount for the Iranian gateway. */
  amountToman?: number;
  callbackUrl: string;
};

export function activeGateway(): Gateway {
  if (process.env.ZARINPAL_MERCHANT_ID) return "zarinpal";
  return "none";
}

export function zarinpalMerchantId(): string | null {
  return process.env.ZARINPAL_MERCHANT_ID ?? null;
}

/** Creates a payment request. ZarinPal is used once the merchant id is set. */
export async function createPaymentRequest(input: {
  amountUsdt: number;
  description: string;
  callbackUrl: string;
  email?: string;
  mobile?: string;
}): Promise<PaymentRequest> {
  const amountToman = Math.round((input.amountUsdt * BRAND.tomanRate) / 5000) * 5000;
  const gateway = activeGateway();

  if (gateway !== "zarinpal") {
    return { gateway: "none", enabled: false, amountUsdt: input.amountUsdt, amountToman, callbackUrl: input.callbackUrl };
  }

  const merchantId = zarinpalMerchantId();
  const body = {
    merchant_id: merchantId,
    amount: amountToman,
    callback_url: input.callbackUrl,
    description: input.description.slice(0, 250),
    metadata: { email: input.email ?? "", mobile: input.mobile ?? "" },
  };

  const res = await fetch("https://api.zarinpal.com/pg/v4/payment/request.json", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const json = (await res.json().catch(() => null)) as
    | { data?: { code?: number; authority?: string }; errors?: { code?: number } }
    | null;

  const authority = json?.data?.authority;
  if (!res.ok || !authority) {
    return { gateway: "zarinpal", enabled: false, amountUsdt: input.amountUsdt, amountToman, callbackUrl: input.callbackUrl };
  }

  return {
    gateway: "zarinpal",
    enabled: true,
    amountUsdt: input.amountUsdt,
    amountToman,
    callbackUrl: input.callbackUrl,
    url: `https://www.zarinpal.com/pg/StartPay/${authority}`,
  };
}
