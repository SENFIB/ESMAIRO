import type { L10n } from "./i18n";

/* ------------------------------------------------------------------ */
/* Brand                                                               */
/* ------------------------------------------------------------------ */

export const BRAND = {
  name: "ESMAIRO",
  url: "https://esmairo.com",
  email: "support@esmairo.com",
  telegram: "@esmairo",
  // Prices are stored in USDT; Persian visitors see Toman converted with this rate.
  tomanRate: 95000,
};

/* ------------------------------------------------------------------ */
/* Plugins (WordPress)                                                  */
/* ------------------------------------------------------------------ */

export type PluginKey =
  | "elementor"
  | "woocommerce"
  | "rankmath"
  | "cf7"
  | "booking"
  | "jalali"
  | "wishlist"
  | "menu"
  | "newsletter"
  | "wordfence"
  | "ssl"
  | "backup"
  | "cache"
  | "smtp";

export const PLUGINS: Record<PluginKey, { name: string; purpose: L10n }> = {
  elementor: {
    name: "Elementor",
    purpose: {
      fa: "ویرایش بصری تمام بخش‌ها و صفحه‌ها",
      ar: "تحرير مرئي لكل الأقسام والصفحات",
      en: "Visual editing of every section and page",
    },
  },
  woocommerce: {
    name: "WooCommerce",
    purpose: { fa: "فروشگاه، سبد خرید و پرداخت", ar: "متجر وسلة شراء ودفع", en: "Shop, cart and checkout" },
  },
  rankmath: {
    name: "Rank Math SEO",
    purpose: { fa: "سئو داخلی و نقشه سایت", ar: "تحسين محركات البحث وخريطة الموقع", en: "On-page SEO and sitemap" },
  },
  cf7: {
    name: "Contact Form 7",
    purpose: { fa: "فرم تماس و درخواست", ar: "نموذج الاتصال والطلبات", en: "Contact and request forms" },
  },
  booking: {
    name: "Booking Calendar",
    purpose: { fa: "نوبت‌دهی و رزرو آنلاین", ar: "حجز المواعيد أونلاين", en: "Appointments and online booking" },
  },
  jalali: {
    name: "Persian / Hijri Date Plugin",
    purpose: { fa: "نمایش تاریخ شمسی یا قمری", ar: "عرض التاريخ الهجري أو الشمسي", en: "Jalali or Hijri date display" },
  },
  wishlist: {
    name: "YITH WooCommerce Wishlist",
    purpose: { fa: "لیست علاقه‌مندی محصولات", ar: "قائمة الأمنيات للمنتجات", en: "Product wishlist" },
  },
  menu: {
    name: "Restaurant Menu",
    purpose: { fa: "منوی غذا با دسته‌بندی", ar: "قائمة طعام مصنفة", en: "Categorized food menu" },
  },
  newsletter: {
    name: "MailPoet",
    purpose: { fa: "خبرنامه و ارسال ایمیل", ar: "النشرة البريدية", en: "Newsletter and email campaigns" },
  },
  wordfence: {
    name: "Wordfence Security",
    purpose: { fa: "امنیت، فایروال و اسکن بدافزار", ar: "الأمان وجدار الحماية وفحص البرمجيات الخبيثة", en: "Security, firewall and malware scan" },
  },
  ssl: {
    name: "Really Simple SSL",
    purpose: { fa: "اجبار اتصال امن HTTPS", ar: "إجبار اتصال HTTPS الآمن", en: "Enforce HTTPS" },
  },
  backup: {
    name: "UpdraftPlus",
    purpose: { fa: "پشتیبان‌گیری خودکار", ar: "نسخ احتياطي تلقائي", en: "Automatic backups" },
  },
  cache: {
    name: "LiteSpeed Cache",
    purpose: { fa: "افزایش سرعت سایت", ar: "تسريع الموقع", en: "Speed optimization" },
  },
  smtp: {
    name: "WP Mail SMTP",
    purpose: { fa: "ارسال مطمئن ایمیل", ar: "إرسال بريد موثوق", en: "Reliable email delivery" },
  },
};

// Installed on every template as the security/performance base.
export const BASE_PLUGINS: PluginKey[] = ["elementor", "rankmath", "wordfence", "ssl", "cache", "backup", "smtp"];

/* ------------------------------------------------------------------ */
/* Categories                                                           */
/* ------------------------------------------------------------------ */

export type CategoryKey =
  | "medical"
  | "gaming"
  | "supermarket"
  | "restaurant"
  | "mechanic"
  | "salon"
  | "fashion"
  | "services"
  | "news"
  | "store"
  | "herbal"
  | "realestate"
  | "ash"
  | "fastfood"
  | "greengrocer"
  | "shoes"
  | "mobile"
  | "computer"
  | "tech"
  | "protein";

export type Category = {
  key: CategoryKey;
  short: string; // English short name used in template names
  label: L10n;
  intro: L10n;
  icon:
    | "Stethoscope"
    | "Gamepad2"
    | "ShoppingBasket"
    | "UtensilsCrossed"
    | "Wrench"
    | "Scissors"
    | "Shirt"
    | "BriefcaseBusiness"
    | "Newspaper"
    | "Store"
    | "Leaf"
    | "Building2"
    | "Soup"
    | "Pizza"
    | "Apple"
    | "Footprints"
    | "Smartphone"
    | "Laptop"
    | "Cpu"
    | "Beef";
  plugins: PluginKey[];
};

export const CATEGORIES: Category[] = [
  {
    key: "medical",
    short: "Medical",
    label: { fa: "تجهیزات پزشکی", ar: "المعدات الطبية", en: "Medical" },
    intro: {
      fa: "قالب‌های اختصاصی کلینیک، مراکز درمانی و فروشگاه تجهیزات پزشکی.",
      ar: "قوالب مخصصة للعيادات والمراكز الطبية ومتاجر المستلزمات الطبية.",
      en: "Dedicated templates for clinics, medical centers and medical equipment stores.",
    },
    icon: "Stethoscope",
    plugins: ["booking", "cf7", "woocommerce"],
  },
  {
    key: "gaming",
    short: "Gaming",
    label: { fa: "گیم", ar: "الألعاب", en: "Gaming" },
    intro: {
      fa: "قالب‌های تیم‌های بازی، فروشگاه شارژ و جامعه گیمرها.",
      ar: "قوالب لفرق الألعاب ومتاجر الشحن ومجتمعات اللاعبين.",
      en: "Templates for esports teams, top-up shops and gaming communities.",
    },
    icon: "Gamepad2",
    plugins: ["woocommerce", "cf7", "newsletter"],
  },
  {
    key: "supermarket",
    short: "Supermarket",
    label: { fa: "سوپرمارکت", ar: "السوبرماركت", en: "Supermarket" },
    intro: {
      fa: "قالب فروشگاه مواد غذایی با دسته‌بندی محصولات و سبد خرید.",
      ar: "قالب لمتاجر المواد الغذائية مع تصنيف المنتجات وسلة الشراء.",
      en: "Grocery store template with product categories and cart.",
    },
    icon: "ShoppingBasket",
    plugins: ["woocommerce", "wishlist"],
  },
  {
    key: "restaurant",
    short: "Restaurant",
    label: { fa: "رستوران", ar: "المطاعم", en: "Restaurant" },
    intro: {
      fa: "قالب منوی غذا، رزرو میز و سفارش آنلاین برای رستوران‌ها و کافه‌ها.",
      ar: "قالب لقائمة الطعام وحجز الطاولات والطلب أونلاين للمطاعم والمقاهي.",
      en: "Menu, table booking and online ordering for restaurants and cafés.",
    },
    icon: "UtensilsCrossed",
    plugins: ["menu", "booking", "cf7"],
  },
  {
    key: "mechanic",
    short: "Mechanic",
    label: { fa: "مکانیکی", ar: "الميكانيكا", en: "Mechanic" },
    intro: {
      fa: "قالب تعمیرگاه خودرو با نوبت‌دهی آنلاین و نمایش خدمات.",
      ar: "قالب لورش إصلاح السيارات مع حجز المواعيد وعرض الخدمات.",
      en: "Auto repair shop template with online appointments and service pages.",
    },
    icon: "Wrench",
    plugins: ["booking", "cf7", "woocommerce"],
  },
  {
    key: "salon",
    short: "Salon",
    label: { fa: "آرایشگاه", ar: "الصالونات", en: "Salon & Barber" },
    intro: {
      fa: "قالب آرایشگاه و سالن زیبایی با رزرو وقت و گالری کارها.",
      ar: "قالب للصالونات ومراكز التجميل مع حجز المواعيد ومعرض الأعمال.",
      en: "Barber and beauty salon template with booking and portfolio.",
    },
    icon: "Scissors",
    plugins: ["booking", "cf7"],
  },
  {
    key: "fashion",
    short: "Fashion",
    label: { fa: "پوشاک", ar: "الملابس", en: "Fashion" },
    intro: {
      fa: "قالب فروشگاه پوشاک با فیلتر سایز، رنگ و لیست علاقه‌مندی.",
      ar: "قالب لمتجر الملابس مع فلترة المقاسات والألوان وقائمة الأمنيات.",
      en: "Clothing store template with size and color filters and wishlist.",
    },
    icon: "Shirt",
    plugins: ["woocommerce", "wishlist"],
  },
  {
    key: "services",
    short: "Services",
    label: { fa: "خدماتی", ar: "الخدمات", en: "Services" },
    intro: {
      fa: "قالب شرکت‌های خدماتی، مشاوره و پیمانکاری با نمایش خدمات و فرم درخواست.",
      ar: "قالب للشركات الخدمية والاستشارات مع عرض الخدمات ونموذج الطلب.",
      en: "Template for service, consulting and contracting companies.",
    },
    icon: "BriefcaseBusiness",
    plugins: ["cf7", "booking"],
  },
  {
    key: "news",
    short: "News",
    label: { fa: "خبری و وبلاگ", ar: "الأخبار والمدونات", en: "News & Blog" },
    intro: {
      fa: "قالب پایگاه خبری و وبلاگ با دسته‌بندی مطالب و خبرنامه.",
      ar: "قالب للمواقع الإخبارية والمدونات مع تصنيف المقالات والنشرة البريدية.",
      en: "News portal and blog template with post categories and newsletter.",
    },
    icon: "Newspaper",
    plugins: ["newsletter", "cf7"],
  },
  {
    key: "store",
    short: "Store",
    label: { fa: "فروشگاهی", ar: "المتجر", en: "Store" },
    intro: {
      fa: "قالب عمومی فروشگاه آنلاین برای هر نوع کالا و محصول دیجیتال.",
      ar: "قالب متجر إلكتروني عام لأي نوع من المنتجات والمنتجات الرقمية.",
      en: "General online store template for physical and digital products.",
    },
    icon: "Store",
    plugins: ["woocommerce", "wishlist", "newsletter"],
  },
  {
    key: "herbal",
    short: "Herbal",
    label: { fa: "عطاری و گیاهی", ar: "العطارة والأعشاب", en: "Herbal & Organic" },
    intro: {
      fa: "قالب عطاری و محصولات گیاهی با دسته‌بندی دمنوش، روغن و خواص گیاهان.",
      ar: "قوالب العطارة والمنتجات العشبية مع تصنيف الأعشاب والزيوت والفوائد.",
      en: "Herbal shop templates with teas, oils and plant benefits categories.",
    },
    icon: "Leaf",
    plugins: ["woocommerce", "wishlist"],
  },
  {
    key: "realestate",
    short: "Realty",
    label: { fa: "املاک", ar: "العقارات", en: "Real Estate" },
    intro: {
      fa: "قالب مشاور املاک با آگهی‌های خرید، فروش و اجاره و نقشه محدوده.",
      ar: "قالب للعقارات مع إعلانات البيع والشراء والإيجار وخريطة المنطقة.",
      en: "Real-estate templates with sale, rent and purchase listings plus map areas.",
    },
    icon: "Building2",
    plugins: ["cf7", "booking"],
  },
  {
    key: "ash",
    short: "Ash",
    label: { fa: "آش و حلیم", ar: "آش وحليم", en: "Ash & Haleem" },
    intro: {
      fa: "قالب اختصاصی آش و حلیم؛ از مغازه محلی تازه‌کار با ظرف یک‌بار مصرف تا زنجیره‌ای با شعبات متعدد.",
      ar: "قالب خاص لمحلات الآش والحليم؛ من المتجر المحلي الصغير حتى السلسلة متعددة الفروع.",
      en: "Dedicated Ash & Haleem templates: from a small neighborhood shop to a multi-branch chain.",
    },
    icon: "Soup",
    plugins: ["menu", "cf7"],
  },
  {
    key: "fastfood",
    short: "FastFood",
    label: { fa: "فست‌فود", ar: "الوجبات السريعة", en: "Fast Food" },
    intro: {
      fa: "قالب فست‌فود برای برگر، پیتزا و سفارش بیرون‌بر با منوی تصویری.",
      ar: "قوالب الوجبات السريعة للبرجر والبيتزا والطلب الخارجي بقائمة مصورة.",
      en: "Fast-food templates for burgers, pizza and takeaway with a photo menu.",
    },
    icon: "Pizza",
    plugins: ["menu", "woocommerce"],
  },
  {
    key: "greengrocer",
    short: "Greengrocer",
    label: { fa: "میوه و سبزی‌فروشی", ar: "بيع الفواكه والخضار", en: "Greengrocer" },
    intro: {
      fa: "قالب میوه و سبزی‌فروشی با نرخ روز، سبد میوه و سفارش تلفنی.",
      ar: "قوالب بيع الفواكه والخضار بأسعار يومية وسلة فواكه والطلب الهاتفي.",
      en: "Fruit and vegetable shop templates with daily prices, fruit baskets and phone orders.",
    },
    icon: "Apple",
    plugins: ["woocommerce", "wishlist"],
  },
  {
    key: "shoes",
    short: "Shoes",
    label: { fa: "کفش‌فروشی", ar: "متجر الأحذية", en: "Shoe Store" },
    intro: {
      fa: "قالب کفش‌فروشی با انتخاب سایز، رنگ و گالری محصولات.",
      ar: "قوالب متجر الأحذية باختيار المقاس واللون ومعرض المنتجات.",
      en: "Shoe store templates with size and color selection plus product gallery.",
    },
    icon: "Footprints",
    plugins: ["woocommerce", "wishlist"],
  },
  {
    key: "mobile",
    short: "Mobile",
    label: { fa: "موبایل‌فروشی", ar: "متجر الهواتف", en: "Mobile Shop" },
    intro: {
      fa: "قالب موبایل‌فروشی با مقایسه گوشی، مشخصات فنی و لوازم جانبی.",
      ar: "قوالب متجر الهواتف بمقارنة الأجهزة والمواصفات والإكسسوارات.",
      en: "Mobile shop templates with phone comparison, specs and accessories.",
    },
    icon: "Smartphone",
    plugins: ["woocommerce", "wishlist"],
  },
  {
    key: "computer",
    short: "Computer",
    label: { fa: "کامپیوتری", ar: "متجر الحاسوب", en: "Computer Store" },
    intro: {
      fa: "قالب کامپیوتری و لپ‌تاپ با فیلتر مشخصات و پیکربندی سیستم.",
      ar: "قوالب متجر الحاسوب واللابتوب بفلترة المواصفات وتجميع الأنظمة.",
      en: "Computer and laptop store templates with spec filters and PC builder.",
    },
    icon: "Laptop",
    plugins: ["woocommerce", "cf7"],
  },
  {
    key: "tech",
    short: "Tech",
    label: { fa: "گجت و تکنولوژی", ar: "الجادجيت والتقنية", en: "Gadgets & Tech" },
    intro: {
      fa: "قالب تکنولوژی و گجت با جدیدترین محصولات، پیشنهاد ویژه و مقایسه دستگاه‌ها.",
      ar: "قوالب التقنية والجادجيت بأحدث المنتجات والعروض ومقارنة الأجهزة.",
      en: "Technology and gadget templates with new arrivals, offers and device comparison.",
    },
    icon: "Cpu",
    plugins: ["woocommerce", "newsletter"],
  },
  {
    key: "protein",
    short: "Protein",
    label: { fa: "پروتئینی", ar: "البروتين", en: "Protein & Meat" },
    intro: {
      fa: "گوشت، مرغ، ماهی و محصولات پروتئینی با قیمت روز و ارسال سردخانه‌ای.",
      ar: "اللحوم والدجاج والأسماك ومنتجات البروتين بأسعار يومية وشحن مبرد.",
      en: "Meat, chicken, fish and protein products with daily prices and cold delivery.",
    },
    icon: "Beef",
    plugins: ["woocommerce", "wishlist"],
  },
];

export function getCategory(key: string): Category | undefined {
  return CATEGORIES.find((c) => c.key === key);
}

/* ------------------------------------------------------------------ */
/* Templates                                                            */
/* ------------------------------------------------------------------ */

export type Template = {
  slug: string;
  category: CategoryKey;
  name: string; // English canonical name, e.g. "ESMAIRO Medical (Dental Clinic)"
  localizedName: L10n; // Language-aware name: Persian, Arabic, English
  variant: L10n;
  price: number; // Price in USDT (editable in src/lib/prices.ts)
  priceToman: number; // Price in Toman, independent from USDT (src/lib/prices.ts)
  extraPlugins: PluginKey[];
  desc: L10n;
  featured: boolean;
};

/** No default themes are preloaded. Add only explicitly approved products to this list. */
export const TEMPLATES: Template[] = [];
export const ACTIVE_CATEGORIES: Category[] = [];

export function getAllDownloadableTemplates(): Template[] {
  return [];
}

export function getTemplate(_slug: string): Template | undefined {
  return undefined;
}

export const COMMON_FEATURES: L10n[] = [
  {
    fa: "هدر ثابت شیشه‌ای با منوی دسته‌بندی کامل و آیکون کاربری و سبد خرید",
    ar: "ترويسة زجاجية ثابتة بقائمة تصنيفات كاملة وأيقونة الحساب وسلة الشراء",
    en: "Sticky glass header with full category mega menu, account and cart icons",
  },
  {
    fa: "دو تم روشن و تاریک، همراه با تنظیمات شخصی‌سازی ۰ تا ۱۰۰ (فونت، شیشه، گردی، رنگ)",
    ar: "وضعان فاتح وداكن مع تخصيص من 0 إلى 100 (الخط والزجاج والاستدارة واللون)",
    en: "Light & dark themes with 0–100 personalization (font, glass, radius, color)",
  },
  {
    fa: "سه زبان فارسی، عربی و انگلیسی با جهت‌بندی خودکار راست‌چین و چپ‌چین",
    ar: "ثلاث لغات: الفارسية والعربية والإنجليزية مع اتجاه تلقائي RTL وLTR",
    en: "Persian, Arabic and English with automatic RTL/LTR layout",
  },
  {
    fa: "ساعت و تاریخ محلی بر اساس زبان: شمسی، قمری یا میلادی",
    ar: "ساعة وتاريخ محليان حسب اللغة: شمسي أو هجري أو ميلادي",
    en: "Local clock and date by language: Persian, Hijri or Gregorian",
  },
  {
    fa: "ویرایش بخش‌ها بدون شورت‌کد",
    ar: "تحرير الأقسام بدون أكواد قصيرة",
    en: "Sections are editable without shortcodes",
  },
];

/* ------------------------------------------------------------------ */
/* Apps                                                                 */
/* ------------------------------------------------------------------ */

export type App = {
  slug: string;
  name: string;
  icon: "PartyPopper" | "CalendarClock" | "Calculator";
  tagline: L10n;
  desc: L10n;
  features: L10n[];
  windows: string | null;
  android: string | null;
  version: string;
};

export const APPS: App[] = [
  {
    slug: "party",
    name: "ESMAIRO Party",
    icon: "PartyPopper",
    tagline: {
      fa: "تماشای همزمان فیلم و موسیقی با دوستان",
      ar: "مشاهدة الأفلام والموسيقى معاً مع الأصدقاء",
      en: "Watch movies and listen to music together with friends",
    },
    desc: {
      fa: "ESMAIRO Party یک برنامه واچ‌پارتی است که به شما امکان می‌دهد با دوستانتان در یک اتاق مشترک، ویدیو را همزمان تماشا کنید و گفتگو کنید.",
      ar: "ESMAIRO Party تطبيق للمشاهدة الجماعية يتيح لك مشاهدة الفيديو بالتزامن مع أصدقائك في غرفة مشتركة مع الدردشة.",
      en: "ESMAIRO Party is a watch-party app that lets you watch videos in sync with friends in a shared room, with chat.",
    },
    features: [
      { fa: "اتاق‌های خصوصی با لینک دعوت", ar: "غرف خاصة برابط دعوة", en: "Private rooms with invite links" },
      { fa: "همگام‌سازی پخش بین همه شرکت‌کنندگان", ar: "مزامنة التشغيل بين جميع المشاركين", en: "Playback synced across all participants" },
      { fa: "چت زنده و واکنش‌های سریع", ar: "دردشة مباشرة وتفاعلات سريعة", en: "Live chat and quick reactions" },
    ],
    windows: "/downloads/esmairo-party-windows.exe",
    android: "/downloads/esmairo-party-android.apk",
    version: "1.0.0",
  },
  {
    slug: "time",
    name: "ESMAIRO Time",
    icon: "CalendarClock",
    tagline: {
      fa: "نوبت‌دهی هوشمند برای کسب‌وکار شما",
      ar: "حجز المواعيد الذكي لعملك",
      en: "Smart appointment booking for your business",
    },
    desc: {
      fa: "ESMAIRO Time برای مدیریت نوبت‌دهی آنلاین مشتریان طراحی شده؛ از آرایشگاه و کلینیک تا تعمیرگاه و مراکز خدماتی.",
      ar: "ESMAIRO Time مصمم لإدارة حجز المواعيد أونلاين للعملاء، من الصالونات والعيادات حتى الورش ومراكز الخدمات.",
      en: "ESMAIRO Time manages online appointments for your customers, from salons and clinics to repair shops and service centers.",
    },
    features: [
      { fa: "تقویم روزانه و هفتگی با رزرو سریع", ar: "تقويم يومي وأسبوعي بحجز سريع", en: "Daily and weekly calendar with quick booking" },
      { fa: "یادآوری خودکار برای مشتری", ar: "تذكير تلقائي للعميل", en: "Automatic customer reminders" },
      { fa: "مدیریت کارکنان و خدمات", ar: "إدارة الموظفين والخدمات", en: "Staff and service management" },
    ],
    windows: "/downloads/esmairo-time-windows.exe",
    android: "/downloads/esmairo-time-android.apk",
    version: "1.0.0",
  },
  {
    slug: "accounting",
    name: "ESMAIRO Accounting",
    icon: "Calculator",
    tagline: {
      fa: "حسابداری ساده و دقیق برای کسب‌وکار",
      ar: "محاسبة بسيطة ودقيقة لعملك",
      en: "Simple and accurate accounting for your business",
    },
    desc: {
      fa: "ESMAIRO Accounting دفتر کل، فاکتور، دریافت و پرداخت و گزارش‌های مالی را در یک برنامه ساده برای شما فراهم می‌کند.",
      ar: "ESMAIRO Accounting يوفر دفتر الأستاذ والفواتير والمقبوضات والمدفوعات والتقارير المالية في تطبيق بسيط.",
      en: "ESMAIRO Accounting gives you a general ledger, invoices, receipts, payments and financial reports in one simple app.",
    },
    features: [
      { fa: "صدور فاکتور و گزارش‌های مالی", ar: "إصدار الفواتير والتقارير المالية", en: "Invoices and financial reports" },
      { fa: "مدیریت دریافت و پرداخت", ar: "إدارة المقبوضات والمدفوعات", en: "Receipts and payments management" },
      { fa: "پشتیبان‌گیری از اطلاعات", ar: "نسخ احتياطي للبيانات", en: "Data backup" },
    ],
    windows: "/downloads/esmairo-accounting-windows.exe",
    android: "/downloads/esmairo-accounting-android.apk",
    version: "1.0.0",
  },
];

export function getApp(slug: string): App | undefined {
  return APPS.find((a) => a.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Install guides                                                       */
/* ------------------------------------------------------------------ */

export const TEMPLATE_INSTALL_STEPS: L10n[] = [
  {
    fa: "فایل ZIP قالب را دانلود کنید (فایل را از حالت فشرده خارج نکنید).",
    ar: "حمّل ملف ZIP للقالب (لا تقم بفكّ الضغط عنه).",
    en: "Download the template ZIP file (do not extract it).",
  },
  {
    fa: "در پیشخوان وردپرس به مسیر نمایش > قالب‌ها > افزودن رفته و روی بارگذاری قالب کلیک کنید.",
    ar: "من لوحة ووردبريس اذهب إلى المظهر > السمات > إضافة ثم رفع سمة.",
    en: "In WordPress go to Appearance > Themes > Add New > Upload Theme.",
  },
  {
    fa: "فایل ZIP را انتخاب کرده، نصب کنید و سپس قالب را فعال کنید.",
    ar: "اختر ملف ZIP ثم ثبّته ثم فعّل السمة.",
    en: "Select the ZIP, install it and then activate the theme.",
  },
  {
    fa: "افزونه‌های مورد نیاز قالب (بخش افزونه‌های هر قالب) را از مخزن وردپرس نصب و فعال کنید.",
    ar: "ثبّت وفعّل الإضافات المطلوبة للقالب من مستودع ووردبريس.",
    en: "Install and activate the plugins required by the template from the WordPress repository.",
  },
  {
    fa: "از مسیر ESMAIRO > تنظیمات قالب، زبان پیش‌فرض، تقویم و رنگ برند را تنظیم کنید.",
    ar: "من ESMAIRO > إعدادات القالب اضبط اللغة الافتراضية والتقويم ولون العلامة.",
    en: "Open ESMAIRO > Theme Settings to set default language, calendar and brand color.",
  },
  {
    fa: "صفحه‌ها را با ویرایشگر بصری ویرایش کنید؛ همه بخش‌ها ویجت‌های اختصاصی ESMAIRO هستند.",
    ar: "حرّر الصفحات بالمحرر المرئي؛ كل الأقسام عناصر ESMAIRO مخصصة.",
    en: "Edit pages with the visual editor; every section is a dedicated ESMAIRO widget.",
  },
];

/* Category-specific step shown only inside that category's templates */
export const CATEGORY_INSTALL_EXTRA: Record<CategoryKey, L10n> = {
  medical: {
    fa: "بخش نوبت‌دهی، پروفایل پزشکان و خدمات مرکز را با اطلاعات واقعی خودتان تکمیل کنید (نام پزشک، تخصص، ساعات کاری و تعرفه‌ها).",
    ar: "أكمل قسم الحجز وملفات الأطباء وخدمات المركز بمعلوماتك الحقيقية (الأسماء والتخصصات وساعات العمل والأسعار).",
    en: "Complete booking, doctor profiles and center services with your real information (names, specialties, working hours and fees).",
  },
  gaming: {
    fa: "صفحات تیم، تورنمنت و محصولات شارژ بازی را با اطلاعات تیم یا فروشگاه خودتان تنظیم کنید.",
    ar: "اضبط صفحات الفريق والبطولات ومنتجات شحن الألعاب بمعلومات فريقك أو متجرك.",
    en: "Configure team, tournament and game top-up pages with your team or shop information.",
  },
  supermarket: {
    fa: "دسته‌بندی محصولات، واحدها و مناطق ارسال سوپرمارکت را در فروشگاه تنظیم کنید.",
    ar: "اضبط تصنيفات المنتجات والوحدات ومناطق التوصيل للسوبرماركت في المتجر.",
    en: "Configure product categories, units and delivery zones for your supermarket in the shop.",
  },
  restaurant: {
    fa: "منوی غذا، قیمت‌ها و ساعات کاری را وارد کنید و رزرو میز یا سفارش آنلاین را فعال کنید.",
    ar: "أدخل قائمة الطعام والأسعار وساعات العمل وفعّل حجز الطاولات أو الطلب أونلاين.",
    en: "Enter the food menu, prices and working hours, then enable table booking or online ordering.",
  },
  mechanic: {
    fa: "خدمات تعمیرگاه، تعرفه‌ها و فرم نوبت‌دهی خودرو را با اطلاعات مجموعه خودتان تکمیل کنید.",
    ar: "أكمل خدمات الورشة وأسعارها ونموذج حجز السيارات بمعلومات ورشتك.",
    en: "Complete workshop services, prices and the vehicle booking form with your shop information.",
  },
  salon: {
    fa: "خدمات سالن، کارکنان و تقویم رزرو وقت را با اطلاعات آرایشگاه خودتان تنظیم کنید.",
    ar: "اضبط خدمات الصالون والموظفين وتقويم الحجز بمعلومات صالونك.",
    en: "Configure salon services, staff and the booking calendar with your salon information.",
  },
  fashion: {
    fa: "سایزها، رنگ‌ها و دسته‌بندی پوشاک را در فروشگاه تعریف کنید تا فیلترهای فروشگاه درست کار کنند.",
    ar: "عرّف المقاسات والألوان وتصنيفات الملابس في المتجر لتعمل فلاتر المتجر بشكل صحيح.",
    en: "Define sizes, colors and clothing categories in the shop so store filters work correctly.",
  },
  services: {
    fa: "شرح خدمات و فرم درخواست مشتری را با خدمات واقعی شرکت خودتان تکمیل کنید.",
    ar: "أكمل شرح الخدمات ونموذج طلب العميل بخدمات شركتك الحقيقية.",
    en: "Complete service descriptions and the customer request form with your company's real services.",
  },
  news: {
    fa: "دسته‌بندی خبرها، نویسندگان و فرم عضویت در خبرنامه را تنظیم کنید.",
    ar: "اضبط تصنيفات الأخبار والكتّاب ونموذج الاشتراك في النشرة البريدية.",
    en: "Configure news categories, authors and the newsletter signup form.",
  },
  herbal: {
    fa: "دسته‌بندی دمنوش، روغن و گیاه خشک، وزن بسته‌بندی و خواص هر گیاه را با محصولات عطاری خودتان تکمیل کنید.",
    ar: "أكمل تصنيفات الشاي والزيوت والأعشاب وأوزان العبوات وفوائد كل عشبة بمنتجات عطارتك.",
    en: "Complete tea, oil and dried-herb categories, pack weights and herb benefits with your own products.",
  },
  realestate: {
    fa: "دسته‌بندی خرید، فروش و اجاره، فیلدهای متراژ و محله و فرم ثبت آگهی را با فایل‌های خودتان تنظیم کنید.",
    ar: "اضبط تصنيفات البيع والشراء والإيجار وحقول المساحة والحي ونموذج نشر الإعلان.",
    en: "Configure sale, rent and buy categories, size and district fields and the listing form with your own files.",
  },
  ash: {
    fa: "منوی آش و حلیم، قیمت روز و ساعات کاری را وارد کنید. برای مغازه کوچک، سفارش تلفنی و ظرف یک‌بار مصرف را فعال کنید؛ برای مجموعه دارای شعبه، صفحه شعبات و منوی یکسان را تنظیم کنید.",
    ar: "أدخل قائمة الآش والحليم والأسعار وساعات العمل. للمتجر الصغير فعّل الطلب الهاتفي والعبوات لمرة واحدة، وللسلسلة اضبط صفحة الفروع والقائمة الموحدة.",
    en: "Enter the Ash & Haleem menu, daily prices and hours. For a small shop enable phone orders and disposable containers; for a chain set up branch pages and one shared menu.",
  },
  fastfood: {
    fa: "منوی برگر و پیتزا با عکس، اندازه‌ها و افزودنی‌ها را تنظیم کنید و سفارش بیرون‌بر و ارسال را فعال کنید.",
    ar: "اضبط قائمة البرجر والبيتزا بالصور والأحجام والإضافات وفعّل الطلب الخارجي والتوصيل.",
    en: "Set up the burger and pizza menu with photos, sizes and extras, then enable takeaway and delivery.",
  },
  greengrocer: {
    fa: "نرخ روز میوه و سبزی، واحد فروش (کیلو/جعبه) و سبدهای آماده را با محصولات خودتان تکمیل کنید.",
    ar: "أدخل أسعار الفواكه والخضار اليومية ووحدة البيع (كيلو/صندوق) والسلل الجاهزة.",
    en: "Enter daily fruit and vegetable prices, selling units (kg/box) and ready baskets.",
  },
  shoes: {
    fa: "سایزها، رنگ‌ها و برندهای کفش را تعریف کنید تا فیلتر سایز و گالری محصول درست کار کند.",
    ar: "عرّف المقاسات والألوان والعلامات لتعمل فلترة المقاس ومعرض المنتجات بشكل صحيح.",
    en: "Define shoe sizes, colors and brands so size filters and the product gallery work correctly.",
  },
  mobile: {
    fa: "مدل گوشی، حافظه، رنگ و مشخصات فنی را وارد کنید و بخش مقایسه دستگاه‌ها را فعال کنید.",
    ar: "أدخل طراز الهاتف والذاكرة واللون والمواصفات وفعّل قسم مقارنة الأجهزة.",
    en: "Add phone models, storage, colors and specs, and enable the device comparison section.",
  },
  computer: {
    fa: "دسته‌بندی لپ‌تاپ و قطعات، مشخصات فنی و فرم پیکربندی سیستم را با محصولات خودتان تنظیم کنید.",
    ar: "اضبط تصنيفات اللابتوب والقطع والمواصفات ونموذج تجميع النظام.",
    en: "Configure laptop and parts categories, technical specs and the PC builder form.",
  },
  protein: {
    fa: "دسته‌بندی گوشت، مرغ و ماهی، واحد فروش (کیلو/بسته) و بازه ارسال سردخانه‌ای را با محصولات خودتان تکمیل کنید.",
    ar: "أكمل تصنيفات اللحوم والدجاج والأسماك ووحدة البيع (كيلو/عبوة) ووقت التوصيل المبرد بمنتجاتك.",
    en: "Complete meat, chicken and fish categories, selling units (kg/pack) and the cold-delivery window with your own products.",
  },
  tech: {
    fa: "دسته‌بندی گجت و لوازم هوشمند، جدیدترین محصولات و پیشنهاد ویژه را با کالاهای خودتان تنظیم کنید.",
    ar: "اضبط تصنيفات الجادجيت والأجهزة الذكية وأحدث المنتجات والعروض.",
    en: "Configure gadget and smart-device categories, new arrivals and the special offer block.",
  },
  store: {
    fa: "محصولات، روش‌های ارسال و تنظیمات فروشگاه را با کالا و شرایط فروش خودتان تکمیل کنید.",
    ar: "أكمل المنتجات وطرق الشحن وإعدادات المتجر بمنتجاتك وشروط البيع الخاصة بك.",
    en: "Complete products, shipping methods and store settings with your own goods and sales terms.",
  },
};

/**
 * Builds the install guide specific to ONE template: its own file, its own
 * required plugins and a category-specific configuration step.
 */
export function buildTemplateInstallSteps(tpl: Template): L10n[] {
  const cat = getCategory(tpl.category)!;
  const keys = Array.from(new Set<PluginKey>([...BASE_PLUGINS, ...cat.plugins, ...tpl.extraPlugins]));
  const names = keys.map((k) => PLUGINS[k].name);

  return [
    {
      fa: `فایل ZIP قالب «${tpl.localizedName.fa}» را از همین صفحه دانلود کنید (esmairo-${tpl.slug}.zip)؛ فایل را از حالت فشرده خارج نکنید.`,
      ar: `حمّل ملف ZIP لقالب «${tpl.localizedName.ar}» من هذه الصفحة (esmairo-${tpl.slug}.zip)؛ لا تقم بفكّ الضغط عنه.`,
      en: `Download the "${tpl.localizedName.en}" ZIP file from this page (esmairo-${tpl.slug}.zip); do not extract it.`,
    },
    TEMPLATE_INSTALL_STEPS[1],
    TEMPLATE_INSTALL_STEPS[2],
    TEMPLATE_INSTALL_STEPS[3],
    {
      fa: `افزونه‌های لازم برای همین قالب (${names.join("، ")}) را از مخزن وردپرس نصب و فعال کنید.`,
      ar: `ثبّت وفعّل الإضافات اللازمة لهذا القالب (${names.join("، ")}) من مستودع ووردبريس.`,
      en: `Install and activate the plugins required by this template (${names.join(", ")}) from the WordPress repository.`,
    },
    CATEGORY_INSTALL_EXTRA[tpl.category],
    TEMPLATE_INSTALL_STEPS[4],
    TEMPLATE_INSTALL_STEPS[5],
  ];
}

export const WINDOWS_INSTALL_STEPS: L10n[] = [
  {
    fa: "فایل نصب را فقط از سایت رسمی ESMAIRO دانلود کنید.",
    ar: "حمّل ملف التثبيت من الموقع الرسمي لـ ESMAIRO فقط.",
    en: "Download the installer only from the official ESMAIRO website.",
  },
  {
    fa: "اگر ویندوز پیام «Smart App Control» داد، باید این ویژگی را خاموش کنید: Windows Security > App & browser control > Smart App Control > Off.",
    ar: "إذا عرض ويندوز رسالة Smart App Control، أوقفه من: Windows Security > App & browser control > Smart App Control > Off.",
    en: "If Windows blocks the app with Smart App Control, turn it off: Windows Security > App & browser control > Smart App Control > Off.",
  },
  {
    fa: "برنامه امضا دارد؛ با این حال اگر نصب متوقف شد، مرحله بالا را انجام دهید و دوباره فایل را اجرا کنید.",
    ar: "التطبيق موقّع رقمياً، ولكن إذا توقف التثبيت فنفّذ الخطوة أعلاه وأعد تشغيل الملف.",
    en: "The app is digitally signed, but if installation still stops, complete the step above and run the file again.",
  },
  {
    fa: "پس از نصب می‌توانید دوباره Smart App Control را روشن کنید؛ اما برای به‌روزرسانی‌ها ممکن است لازم باشد دوباره خاموش کنید.",
    ar: "بعد التثبيت يمكنك إعادة تشغيل Smart App Control، لكن قد تحتاج إيقافه مجدداً عند التحديثات.",
    en: "After installing you may turn Smart App Control back on, but you might need to turn it off again for updates.",
  },
];

export const ANDROID_INSTALL_STEPS: L10n[] = [
  {
    fa: "فایل APK را فقط از سایت رسمی ESMAIRO دانلود کنید.",
    ar: "حمّل ملف APK من الموقع الرسمي لـ ESMAIRO فقط.",
    en: "Download the APK only from the official ESMAIRO website.",
  },
  {
    fa: "در اندروید اجازه نصب از منبع ناشناس را برای مرورگر یا فایل‌منیجر فعال کنید.",
    ar: "فعّل السماح بالتثبيت من مصادر غير معروفة للمتصفح أو مدير الملفات.",
    en: "Allow installs from unknown sources for your browser or file manager.",
  },
  {
    fa: "اگر Google Play Protect نصب را مسدود کرد: Play Store > آیکن پروفایل > Play Protect > آیکن تنظیمات > خاموش کردن «Scan apps with Play Protect».",
    ar: "إذا منع Google Play Protect التثبيت: Play Store > أيقونة الحساب > Play Protect > الإعدادات > أوقف «Scan apps with Play Protect».",
    en: "If Google Play Protect blocks it: Play Store > profile icon > Play Protect > Settings gear > turn off “Scan apps with Play Protect”.",
  },
  {
    fa: "پس از نصب، می‌توانید Play Protect را دوباره روشن کنید.",
    ar: "بعد التثبيت يمكنك إعادة تفعيل Play Protect.",
    en: "After installing you can turn Play Protect back on.",
  },
];

/* Plugin notes per category shown on the install page */
export const PLUGIN_HINT: L10n = {
  fa: "افزونه‌های پایه برای همه قالب‌ها نصب می‌شوند؛ افزونه‌های اختصاصی هر دسته را در صفحه همان قالب ببینید.",
  ar: "الإضافات الأساسية تُثبَّت لكل القوالب، والإضافات الخاصة بكل فئة تظهر في صفحة القالب.",
  en: "Base plugins are installed for every template; category-specific plugins are listed on each template page.",
};
