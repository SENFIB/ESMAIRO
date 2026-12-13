import { BRAND } from "./catalog";
import type { Lang } from "./i18n";

/**
 * Prices are stored per template for BOTH currencies (see src/lib/prices.ts).
 * Persian visitors see Toman only, Arabic/English visitors see USDT only.
 * The non-breaking space keeps "۸۶۵٬۰۰۰ تومان" on a single line.
 */
export function formatPrice(usdt: number, lang: Lang, toman?: number): string {
  const nbsp = "\u00A0";
  if (lang === "fa") {
    const value = typeof toman === "number" && Number.isFinite(toman) ? toman : Math.round(usdt * BRAND.tomanRate);
    return `${new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(value)}${nbsp}تومان`;
  }
  const locale = lang === "ar" ? "ar-SA" : "en-US";
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(usdt)}${nbsp}USDT`;
}
