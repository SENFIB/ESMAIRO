import { CATEGORIES, TEMPLATES, getCategory, type Category, type CategoryKey } from "./catalog";
import type { L10n } from "./i18n";

/**
 * Category hierarchy shown on the home page.
 * A parent only groups existing template categories, so counts stay real.
 *
 *   دیجیتال و فناوری → گیم، گجت و تکنولوژی، موبایل‌فروشی، کامپیوتری
 *   اغذیه و خوراکی   → رستوران، آش و حلیم، فست‌فود، پروتئینی، سوپرمارکت، میوه و سبزی‌فروشی، عطاری
 *   سلامت و زیبایی   → تجهیزات پزشکی، آرایشگاه
 *   خانه و خودرو     → املاک، مکانیکی، خدماتی
 *   فروشگاه‌ها و رسانه → فروشگاهی، پوشاک، کفش‌فروشی، خبری
 */
export type GroupKey = "tech" | "food" | "health" | "home" | "retail";
export type GroupIconName = "Cpu" | "UtensilsCrossed" | "HeartPulse" | "Building2" | "ShoppingBag";

export type Group = {
  key: GroupKey;
  icon: GroupIconName;
  gradient: [string, string];
  label: L10n;
  intro: L10n;
  children: CategoryKey[];
};

export const GROUPS: Group[] = [
  {
    key: "tech",
    icon: "Cpu",
    gradient: ["#0ea5e9", "#2563eb"],
    label: { fa: "دیجیتال و فناوری", ar: "الرقمي والتقنية", en: "Digital & tech" },
    intro: {
      fa: "گیم، موبایل، کامپیوتر، گجت و خانه هوشمند.",
      ar: "الألعاب والهواتف والحاسوب والأجهزة الذكية.",
      en: "Gaming, phones, computers and smart gadgets.",
    },
    children: ["gaming", "tech", "mobile", "computer"],
  },
  {
    key: "food",
    icon: "UtensilsCrossed",
    gradient: ["#f97316", "#dc2626"],
    label: { fa: "اغذیه و خوراکی", ar: "الأغذية والمأكولات", en: "Food & groceries" },
    intro: {
      fa: "رستوران، فست‌فود، غذای سنتی، آش و حلیم، پروتئینی، سوپرمارکت، میوه و عطاری.",
      ar: "المطاعم والوجبات السريعة والآش والحليم والسوبرماركت والفواكه والعطارة.",
      en: "Restaurants, fast food, Ash & Haleem, groceries, produce and herbs.",
    },
    children: ["restaurant", "ash", "fastfood", "protein", "supermarket", "greengrocer", "herbal"],
  },
  {
    key: "health",
    icon: "HeartPulse",
    gradient: ["#14b8a6", "#0284c7"],
    label: { fa: "سلامت و زیبایی", ar: "الصحة والجمال", en: "Health & beauty" },
    intro: {
      fa: "مراکز درمانی، تجهیزات پزشکی و سالن‌های زیبایی.",
      ar: "المراكز الطبية والمعدات الطبية وصالونات التجميل.",
      en: "Medical centers, medical equipment and beauty salons.",
    },
    children: ["medical", "salon"],
  },
  {
    key: "home",
    icon: "Building2",
    gradient: ["#3b82f6", "#1d4ed8"],
    label: { fa: "خانه و خودرو", ar: "المنزل والسيارات", en: "Home & auto" },
    intro: {
      fa: "املاک، تعمیرگاه خودرو و خدمات ساختمان.",
      ar: "العقارات وورش السيارات وخدمات المنازل.",
      en: "Real estate, car workshops and home services.",
    },
    children: ["realestate", "mechanic", "services"],
  },
  {
    key: "retail",
    icon: "ShoppingBag",
    gradient: ["#8b5cf6", "#4f46e5"],
    label: { fa: "فروشگاه‌ها و رسانه", ar: "المتاجر والإعلام", en: "Retail & media" },
    intro: {
      fa: "فروشگاه عمومی، پوشاک، کفش و پایگاه خبری.",
      ar: "المتاجر العامة والملابس والأحذية والمواقع الإخبارية.",
      en: "General stores, fashion, shoes and news sites.",
    },
    children: ["store", "fashion", "shoes", "news"],
  },
];

/** Categories that are shown in the groups (guarantees no leftovers). */
const GROUPED = new Set<CategoryKey>(GROUPS.flatMap((g) => g.children));

/** Safety net: anything not in a group is appended to "retail" so nothing is lost. */
for (const cat of CATEGORIES) {
  if (!GROUPED.has(cat.key)) {
    GROUPS[GROUPS.length - 1].children.push(cat.key);
    GROUPED.add(cat.key);
  }
}

export function countTemplates(catKey: CategoryKey): number {
  return TEMPLATES.filter((t) => t.category === catKey).length;
}

export function groupTemplateCount(group: Group): number {
  return group.children.reduce((sum, key) => sum + countTemplates(key), 0);
}

export function categoriesOfGroup(group: Group): Category[] {
  return group.children.map((key) => getCategory(key)).filter((c): c is Category => Boolean(c));
}

export function groupOfCategory(catKey: CategoryKey): Group | undefined {
  return GROUPS.find((g) => g.children.includes(catKey));
}

/** Level 3: the actual templates inside one category (used by the explorer). */
export function templatesOfCategory(catKey: CategoryKey) {
  return TEMPLATES.filter((t) => t.category === catKey);
}

/** How many categories/styles each group exposes (for the home cards). */
export function groupSummary(group: Group): string {
  return categoriesOfGroup(group)
    .map((c) => `${c.short}`)
    .join(" · ");
}
