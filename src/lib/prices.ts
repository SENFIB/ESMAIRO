/**
 * ────────────────────────────────────────────────────────────────
 *  جدول قیمت قالب‌ها | Template price table
 * ────────────────────────────────────────────────────────────────
 *  فقط همین فایل را ویرایش کنید. برای هر قالب دو قیمت مستقل داریم:
 *
 *    usdt  → قیمت تتر (برای بازدیدکننده فارسی نمایش داده نمی‌شود)
 *    toman → قیمت تومان (فقط برای بازدیدکننده فارسی نمایش داده می‌شود)
 *
 *  هر کدام را جدا می‌توانید کم/زیاد کنید؛ هیچ محاسبه‌ای بین آن‌ها انجام
 *  نمی‌شود. اگر قالبی در این جدول نبود، قیمت پیش‌فرض ۸ تتر / ۷۶۰٬۰۰۰
 *  تومان استفاده می‌شود.
 *
 *  After editing, run `npm run build` (or restart the preview) once.
 * ────────────────────────────────────────────────────────────────
 */

export type PricePair = { usdt: number; toman: number };

export const PRICES: Record<string, PricePair> = {
  /* Active launch product */
  "footwear-studio": { usdt: 12, toman: 1_140_000 },

  /* پزشکی */
  "medical-dental-clinic": { usdt: 8, toman: 760_000 },
  "medical-dermatology": { usdt: 8, toman: 760_000 },
  "medical-pharmacy": { usdt: 10, toman: 950_000 },
  "medical-hospital": { usdt: 15, toman: 1_425_000 },
  "medical-laboratory": { usdt: 11, toman: 1_045_000 },
  "medical-physiotherapy": { usdt: 8, toman: 760_000 },
  "medical-optics-and-eyewear": { usdt: 8, toman: 760_000 },
  "medical-veterinary": { usdt: 8, toman: 760_000 },
  "medical-medical-equipment": { usdt: 16, toman: 1_520_000 },
  "medical-radiology": { usdt: 8, toman: 760_000 },
  "medical-cardiology": { usdt: 8, toman: 760_000 },
  "medical-pediatrics": { usdt: 8, toman: 760_000 },
  "medical-psychology": { usdt: 8, toman: 760_000 },
  "medical-nutrition": { usdt: 8, toman: 760_000 },
  "medical-cosmetic-surgery": { usdt: 14, toman: 1_330_000 },
  "medical-ophthalmology": { usdt: 8, toman: 760_000 },
  "medical-orthopedics": { usdt: 8, toman: 760_000 },
  "medical-home-care": { usdt: 9, toman: 855_000 },
  "medical-ambulance": { usdt: 8, toman: 760_000 },
  "medical-fertility-center": { usdt: 13, toman: 1_235_000 },
  "medical-medical-supplies-store": { usdt: 11, toman: 1_045_000 },
  "medical-diagnostic-center": { usdt: 12, toman: 1_140_000 },
  "medical-rehabilitation": { usdt: 10, toman: 950_000 },
  "medical-dialysis-center": { usdt: 12, toman: 1_140_000 },

  /* گیم و تکنولوژی */
  "gaming-esports-team": { usdt: 12, toman: 1_140_000 },
  "gaming-game-top-up": { usdt: 17, toman: 1_615_000 },
  "gaming-gaming-community": { usdt: 10, toman: 950_000 },
  "tech-gadget-store": { usdt: 18, toman: 1_710_000 },
  "tech-smart-home": { usdt: 12, toman: 1_140_000 },
  "mobile-phone-shop": { usdt: 15, toman: 1_425_000 },
  "mobile-accessories": { usdt: 9, toman: 855_000 },
  "computer-laptop-store": { usdt: 19, toman: 1_805_000 },
  "computer-pc-parts": { usdt: 13, toman: 1_235_000 },

  /* سوپرمارکت و میوه */
  "supermarket-grocery": { usdt: 19, toman: 1_805_000 },
  "supermarket-fresh-market": { usdt: 14, toman: 1_330_000 },
  "greengrocer-fruit-and-vegetables": { usdt: 9, toman: 855_000 },
  "greengrocer-organic-basket": { usdt: 11, toman: 1_045_000 },

  /* آش و حلیم، فست‌فود، رستوران و کافه */
  "ash-local-shop": { usdt: 7, toman: 665_000 },
  "ash-multi-branch": { usdt: 12, toman: 1_140_000 },
  "fastfood-burger-house": { usdt: 12, toman: 1_140_000 },
  "fastfood-pizza": { usdt: 11, toman: 1_045_000 },
  "restaurant-traditional": { usdt: 13, toman: 1_235_000 },
  "restaurant-cafe": { usdt: 10, toman: 950_000 },

  /* تعمیرگاه، آرایشگاه، پوشاک و کفش */
  "mechanic-car-repair": { usdt: 13, toman: 1_235_000 },
  "mechanic-tire-and-oil": { usdt: 9, toman: 855_000 },
  "salon-barber": { usdt: 10, toman: 950_000 },
  "salon-beauty-salon": { usdt: 12, toman: 1_140_000 },
  "fashion-clothing-store": { usdt: 16, toman: 1_520_000 },
  "fashion-modest-wear": { usdt: 14, toman: 1_330_000 },
  "shoes-shoe-store": { usdt: 12, toman: 1_140_000 },
  "shoes-sneakers": { usdt: 9, toman: 855_000 },

  /* خدماتی، خبری، فروشگاهی، عطاری و املاک */
  "services-cleaning": { usdt: 11, toman: 1_045_000 },
  "services-consulting": { usdt: 13, toman: 1_235_000 },
  "news-magazine": { usdt: 14, toman: 1_330_000 },
  "news-blog": { usdt: 8, toman: 760_000 },
  "store-general-shop": { usdt: 18, toman: 1_710_000 },
  "store-digital-products": { usdt: 15, toman: 1_425_000 },
  "store-herbal-and-organic": { usdt: 12, toman: 1_140_000 },
  "herbal-herbal-shop": { usdt: 11, toman: 1_045_000 },
  "herbal-herbs-and-oils": { usdt: 9, toman: 855_000 },
  "realestate-property-agency": { usdt: 14, toman: 1_330_000 },
  "realestate-homes-and-rentals": { usdt: 11, toman: 1_045_000 },
};

export const DEFAULT_PRICE: PricePair = { usdt: 8, toman: 760_000 };

/** Fallback per category (slug prefix), used for the extra businesses. */
export const CATEGORY_DEFAULT: Record<string, PricePair> = {
  medical: { usdt: 8, toman: 760_000 },
  gaming: { usdt: 11, toman: 1_045_000 },
  tech: { usdt: 14, toman: 1_330_000 },
  mobile: { usdt: 12, toman: 1_140_000 },
  computer: { usdt: 15, toman: 1_425_000 },
  supermarket: { usdt: 17, toman: 1_615_000 },
  greengrocer: { usdt: 9, toman: 855_000 },
  protein: { usdt: 11, toman: 1_045_000 },
  ash: { usdt: 8, toman: 760_000 },
  fastfood: { usdt: 10, toman: 950_000 },
  restaurant: { usdt: 12, toman: 1_140_000 },
  herbal: { usdt: 10, toman: 950_000 },
  mechanic: { usdt: 10, toman: 950_000 },
  salon: { usdt: 10, toman: 950_000 },
  fashion: { usdt: 13, toman: 1_235_000 },
  shoes: { usdt: 10, toman: 950_000 },
  services: { usdt: 11, toman: 1_045_000 },
  news: { usdt: 11, toman: 1_045_000 },
  store: { usdt: 15, toman: 1_425_000 },
  realestate: { usdt: 12, toman: 1_140_000 },
};

export function priceOf(slug: string): PricePair {
  if (PRICES[slug]) return PRICES[slug];
  const prefix = slug.split("-")[0];
  return CATEGORY_DEFAULT[prefix] ?? DEFAULT_PRICE;
}
