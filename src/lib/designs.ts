import type { L10n } from "./i18n";
import { getCategory, LEGACY_TEMPLATES, TEMPLATES, type CategoryKey, type PluginKey, type Template } from "./catalog";

/* ------------------------------------------------------------------ */
/* Section kinds available to templates (not every template gets all)   */
/* ------------------------------------------------------------------ */

export type SectionKind =
  | "services"
  | "gallery"
  | "menu"
  | "products"
  | "booking"
  | "team"
  | "posts"
  | "pricing"
  | "stats"
  | "testimonials"
  | "contact"
  | "search"
  | "offer"
  | "carousel"
  | "latest"
  | "best"
  | "classifieds";

export const SECTION_TITLES: Record<SectionKind, L10n> = {
  services: { fa: "خدمات", ar: "خدماتنا", en: "Services" },
  gallery: { fa: "نمونه کارها", ar: "أعمالنا", en: "Portfolio" },
  menu: { fa: "منو", ar: "قائمة الطعام", en: "Menu" },
  products: { fa: "محصولات", ar: "المنتجات", en: "Products" },
  booking: { fa: "رزرو و نوبت‌دهی", ar: "الحجز والمواعيد", en: "Booking" },
  team: { fa: "تیم ما", ar: "فريقنا", en: "Our team" },
  posts: { fa: "آخرین مطالب", ar: "آخر المقالات", en: "Latest posts" },
  pricing: { fa: "تعرفه‌ها", ar: "الأسعار", en: "Pricing" },
  stats: { fa: "آمار", ar: "أرقام", en: "Stats" },
  testimonials: { fa: "نظر مشتریان", ar: "آراء العملاء", en: "Testimonials" },
  contact: { fa: "تماس با ما", ar: "اتصل بنا", en: "Contact" },
  search: { fa: "جستجوی هوشمند", ar: "بحث ذكي", en: "Smart search" },
  offer: { fa: "پیشنهاد شگفت‌انگیز", ar: "عرض مذهل", en: "Amazing offer" },
  carousel: { fa: "کاروسل تصاویر", ar: "سلايدر الصور", en: "Image carousel" },
  latest: { fa: "جدیدترین محصولات", ar: "أحدث المنتجات", en: "Newest products" },
  best: { fa: "پرفروش‌ترین‌ها", ar: "الأكثر مبيعاً", en: "Best sellers" },
  classifieds: { fa: "آگهی‌های تازه", ar: "أحدث الإعلانات", en: "Latest listings" },
};

/* ------------------------------------------------------------------ */
/* Layout archetypes: each one references big-market UX patterns        */
/* without naming any brand; every template gets its own mix            */
/* ------------------------------------------------------------------ */

export type LayoutKey =
  | "clinic"
  | "booking"
  | "shop"
  | "mega"
  | "market"
  | "classifieds"
  | "esports"
  | "grocery"
  | "menu"
  | "workshop"
  | "salon"
  | "fashion"
  | "agency"
  | "magazine"
  | "digital"
  | "herbal"
  | "ashsmall"
  | "ashchain"
  | "fastfood"
  | "greengrocer"
  | "shoes"
  | "mobile"
  | "computer"
  | "tech";

type LayoutDef = {
  name: L10n;
  tone: "light" | "deep";
  hue: number;
  sat: number;
  sections: SectionKind[];
  plugins: PluginKey[];
  /** Layout-specific capability pool; the template picks 4 rotated by index. */
  pool: L10n[];
};

export const LAYOUTS: Record<LayoutKey, LayoutDef> = {
  clinic: {
    name: { fa: "کلینیک", ar: "عيادة", en: "Clinic" },
    tone: "light",
    hue: 187,
    sat: 62,
    sections: ["services", "team", "booking", "stats", "contact"],
    plugins: ["booking", "cf7"],
    pool: [
      { fa: "نوبت‌دهی آنلاین با انتخاب پزشک و ساعت", ar: "حجز أونلاين باختيار الطبيب والساعة", en: "Online booking by doctor and time slot" },
      { fa: "پروفایل پزشکان با تخصص و سوابق", ar: "ملفات الأطباء بالتخصص والسيرة", en: "Doctor profiles with specialty and background" },
      { fa: "بخش خدمات و تعرفه‌های درمانی", ar: "قسم الخدمات والأسعار العلاجية", en: "Treatment services and price list" },
      { fa: "پرونده و سابقه مراجعه بیمار", ar: "ملف المريض وسجل الزيارات", en: "Patient record and visit history" },
      { fa: "بخش سوالات متداول درمانی", ar: "قسم الأسئلة الشائعة الطبية", en: "Medical FAQ section" },
      { fa: "گالری مرکز و تجهیزات", ar: "معرض المركز والتجهيزات", en: "Center and equipment gallery" },
    ],
  },
  booking: {
    name: { fa: "نوبت‌دهی و رزرو", ar: "الحجز والمواعيد", en: "Appointment & booking" },
    tone: "light",
    hue: 199,
    sat: 70,
    sections: ["booking", "pricing", "services", "testimonials", "contact"],
    plugins: ["booking", "cf7"],
    pool: [
      { fa: "تقویم رزرو با نمایش روزهای خالی", ar: "تقويم الحجز مع عرض الأيام المتاحة", en: "Booking calendar with available days" },
      { fa: "پرداخت بیعانه هنگام رزرو", ar: "دفع العربون عند الحجز", en: "Deposit payment during booking" },
      { fa: "یادآوری پیامکی نوبت", ar: "تذكير الموعد بالرسائل", en: "SMS appointment reminders" },
      { fa: "پنل مدیریت نوبت‌ها و کارکنان", ar: "لوحة إدارة المواعيد والموظفين", en: "Appointments and staff dashboard" },
      { fa: "تعرفه خدمات بر اساس مدت زمان", ar: "أسعار الخدمات حسب المدة", en: "Service pricing by duration" },
      { fa: "لغو و جابه‌جایی نوبت توسط مشتری", ar: "إلغاء أو تغيير الموعد من العميل", en: "Customer cancel or reschedule" },
    ],
  },
  shop: {
    name: { fa: "فروشگاهی کلاسیک", ar: "متجر كلاسيكي", en: "Classic store" },
    tone: "light",
    hue: 214,
    sat: 66,
    sections: ["products", "gallery", "pricing", "testimonials", "contact"],
    plugins: ["woocommerce", "wishlist"],
    pool: [
      { fa: "فیلتر قیمت، برند و امتیاز", ar: "فلترة السعر والعلامة والتقييم", en: "Price, brand and rating filters" },
      { fa: "مقایسه محصولات", ar: "مقارنة المنتجات", en: "Product comparison" },
      { fa: "لیست علاقه‌مندی", ar: "قائمة الأمنيات", en: "Wishlist" },
      { fa: "کد تخفیف و کوپن", ar: "كود الخصم والكوبونات", en: "Discount codes and coupons" },
      { fa: "نظرات و امتیاز خریداران", ar: "آراء المشترين والتقييمات", en: "Buyer reviews and ratings" },
      { fa: "ارسال رایگان بالای سقف خرید", ar: "شحن مجاني فوق حد معين", en: "Free shipping above a threshold" },
    ],
  },
  mega: {
    name: { fa: "بازار بزرگ", ar: "السوق الكبير", en: "Marketplace mega" },
    tone: "light",
    hue: 353,
    sat: 72,
    sections: ["search", "offer", "products", "best", "latest", "carousel", "contact"],
    plugins: ["woocommerce", "wishlist", "newsletter"],
    pool: [
      { fa: "نوار جستجوی بزرگ با پیشنهاد فوری", ar: "شريط بحث كبير مع اقتراحات فورية", en: "Large search bar with instant suggestions" },
      { fa: "پیشنهاد شگفت‌انگیز با تایمر شمارش معکوس", ar: "عرض مذهل مع مؤقت تنازلي", en: "Flash offer with countdown timer" },
      { fa: "کاروسل محصولات با حرکت خودکار", ar: "سلايدر منتجات بحركة تلقائية", en: "Auto-playing product carousel" },
      { fa: "ردیف‌های جدیدترین و پرفروش‌ترین کالاها", ar: "صفوف أحدث وأكثر المنتجات مبيعاً", en: "Newest and best-selling product rows" },
      { fa: "دسته‌بندی چندسطحی با آیکون", ar: "تصنيفات متعددة المستويات بالأيقونات", en: "Multi-level category menu with icons" },
      { fa: "سبد خرید کنار صفحه و تسویه سریع", ar: "سلة جانبية وتسوية سريعة", en: "Side cart and fast checkout" },
    ],
  },
  market: {
    name: { fa: "بازار مقایسه‌ای", ar: "سوق المقارنة", en: "Comparison marketplace" },
    tone: "light",
    hue: 158,
    sat: 58,
    sections: ["search", "best", "latest", "products", "pricing", "contact"],
    plugins: ["woocommerce", "wishlist"],
    pool: [
      { fa: "مقایسه قیمت چند فروشنده روی یک محصول", ar: "مقارنة أسعار عدة بائعين لمنتج", en: "Multi-seller price comparison per product" },
      { fa: "فیلتر پیشرفته با مشخصات فنی", ar: "فلاتر متقدمة بالمواصفات", en: "Advanced specification filters" },
      { fa: "نمودار تغییر قیمت", ar: "مخطط تغير السعر", en: "Price history chart" },
      { fa: "انتخاب کالاهای مشابه", ar: "اقتراح منتجات مشابهة", en: "Similar product suggestions" },
      { fa: "جستجوی صوتی و متنی", ar: "بحث صوتي ونصي", en: "Voice and text search" },
      { fa: "لیست پیشنهادهای فروشندگان", ar: "قائمة عروض البائعين", en: "Seller offers list" },
    ],
  },
  classifieds: {
    name: { fa: "آگهی و نیازمندی", ar: "الإعلانات المبوبة", en: "Classified listings" },
    tone: "light",
    hue: 30,
    sat: 66,
    sections: ["search", "classifieds", "latest", "carousel", "contact"],
    plugins: ["cf7", "booking"],
    pool: [
      { fa: "ثبت آگهی با عکس و موقعیت", ar: "نشر إعلان بالصور والموقع", en: "Post listings with photos and location" },
      { fa: "کارت آگهی با قیمت، متراژ و محله", ar: "بطاقة الإعلان بالسعر والمساحة والحي", en: "Listing cards with price, size and district" },
      { fa: "نقشه و فیلتر محدوده", ar: "خريطة وفلتر النطاق", en: "Map and area filter" },
      { fa: "چت بین آگهی‌دهنده و خریدار", ar: "دردشة بين المعلن والمشتري", en: "Chat between advertiser and buyer" },
      { fa: "نشان کردن آگهی و ذخیره جستجو", ar: "حفظ الإعلان والبحث", en: "Bookmark listings and saved searches" },
      { fa: "دسته‌بندی خرید، فروش و اجاره", ar: "تصنيف البيع والشراء والإيجار", en: "Buy, sell and rent categories" },
    ],
  },
  esports: {
    name: { fa: "گیمینگ تیره", ar: "ألعاب داكن", en: "Dark gaming" },
    tone: "deep",
    hue: 268,
    sat: 72,
    sections: ["stats", "products", "team", "carousel", "latest", "contact"],
    plugins: ["woocommerce", "newsletter"],
    pool: [
      { fa: "بخش تورنمنت با جدول و جایزه", ar: "قسم البطولات بالجدول والجوائز", en: "Tournament section with brackets and prizes" },
      { fa: "پروفایل بازیکنان و تیم", ar: "ملفات اللاعبين والفريق", en: "Player and team profiles" },
      { fa: "فروشگاه شارژ و گیفت‌کارت", ar: "متجر الشحن وبطاقات الهدايا", en: "Top-up and gift card shop" },
      { fa: "استریم و ویدیوهای مسابقات", ar: "بث مباشر وفيديوهات المباريات", en: "Live streams and match videos" },
      { fa: "لیدربورد و آمار بازیکنان", ar: "لوحة الصدارة وإحصاءات اللاعبين", en: "Leaderboard and player stats" },
      { fa: "زمینه نور نئون و افکت گیمینگ", ar: "خلفية نيون وتأثيرات ألعاب", en: "Neon glow and gaming effects" },
    ],
  },
  grocery: {
    name: { fa: "سوپرمارکت آنلاین", ar: "سوبرماركت أونلاين", en: "Online grocery" },
    tone: "light",
    hue: 142,
    sat: 55,
    sections: ["products", "gallery", "best", "offer", "contact"],
    plugins: ["woocommerce", "wishlist"],
    pool: [
      { fa: "دسته‌بندی میوه، لبنیات و نان", ar: "تصنيف الفواكه والألبان والخبز", en: "Fruit, dairy and bakery categories" },
      { fa: "انتخاب بازه زمانی تحویل", ar: "اختيار وقت التوصيل", en: "Delivery time slot picker" },
      { fa: "سبد خرید سریع با تعداد", ar: "سلة سريعة بالكميات", en: "Quick cart with quantities" },
      { fa: "پیشنهاد تخفیف روزانه", ar: "عروض يومية", en: "Daily discount deals" },
      { fa: "فروش بر اساس کیلو و بسته", ar: "البيع بالكيلو والعبوة", en: "Selling by weight and pack" },
      { fa: "لیست خرید تکراری", ar: "إعادة الطلب السابق", en: "Repeat previous order" },
    ],
  },
  menu: {
    name: { fa: "منوی غذا", ar: "قائمة طعام", en: "Food menu" },
    tone: "light",
    hue: 26,
    sat: 78,
    sections: ["menu", "gallery", "booking", "offer", "testimonials", "contact"],
    plugins: ["menu", "booking"],
    pool: [
      { fa: "منوی غذایی با قیمت و دسته‌بندی", ar: "قائمة طعام بالأسعار والتصنيفات", en: "Food menu with prices and categories" },
      { fa: "سفارش آنلاین و انتخاب شعبه", ar: "طلب أونلاين واختيار الفرع", en: "Online order and branch selection" },
      { fa: "رزرو میز با تقویم", ar: "حجز طاولة بالتقويم", en: "Table booking with calendar" },
      { fa: "پیشنهاد غذاهای امروز", ar: "عروض أطباق اليوم", en: "Today's special offer" },
      { fa: "گالری غذاها با عکس واقعی", ar: "معرض الأطباق بصور حقيقية", en: "Food gallery with real photos" },
      { fa: "ساعات کاری و آدرس شعب", ar: "ساعات العمل وعناوين الفروع", en: "Working hours and branch addresses" },
    ],
  },
  workshop: {
    name: { fa: "تعمیرگاه", ar: "ورشة", en: "Workshop" },
    tone: "deep",
    hue: 205,
    sat: 32,
    sections: ["services", "pricing", "booking", "gallery", "contact"],
    plugins: ["booking", "cf7"],
    pool: [
      { fa: "نوبت تعمیر با انتخاب نوع خودرو", ar: "حجز الإصلاح باختيار نوع السيارة", en: "Repair booking with vehicle type" },
      { fa: "لیست خدمات با تعرفه ثابت", ar: "قائمة الخدمات بأسعار ثابتة", en: "Service list with fixed pricing" },
      { fa: "پیگیری وضعیت تعمیر", ar: "متابعة حالة الإصلاح", en: "Repair status tracking" },
      { fa: "گارانتی خدمات و قطعات", ar: "ضمان الخدمات والقطع", en: "Service and parts warranty" },
      { fa: "فرم عیب‌یابی آنلاین", ar: "نموذج فحص الأعطال أونلاين", en: "Online diagnostics form" },
      { fa: "گالری نمونه تعمیرها", ar: "معرض أعمال الإصلاح", en: "Repair work gallery" },
    ],
  },
  salon: {
    name: { fa: "سالن زیبایی", ar: "صالون تجميل", en: "Beauty salon" },
    tone: "light",
    hue: 334,
    sat: 52,
    sections: ["services", "gallery", "team", "booking", "contact"],
    plugins: ["booking", "cf7"],
    pool: [
      { fa: "رزرو وقت با انتخاب آرایشگر", ar: "حجز موعد باختيار المختص", en: "Book a slot by stylist" },
      { fa: "لیست خدمات و تعرفه زیبایی", ar: "قائمة الخدمات وأسعار التجميل", en: "Beauty services and price list" },
      { fa: "گالری قبل و بعد", ar: "معرض قبل وبعد", en: "Before and after gallery" },
      { fa: "معرفی تیم و نمونه کار آرایشگر", ar: "تعريف الفريق وأعمال المختصين", en: "Team profiles and stylist portfolios" },
      { fa: "بسته‌های تخفیف فصلی", ar: "باقات خصم موسمية", en: "Seasonal package discounts" },
      { fa: "نظرات مشتریان", ar: "آراء العملاء", en: "Customer reviews" },
    ],
  },
  fashion: {
    name: { fa: "پوشاک و مد", ar: "أزياء", en: "Fashion editorial" },
    tone: "light",
    hue: 8,
    sat: 18,
    sections: ["gallery", "carousel", "products", "latest", "posts", "contact"],
    plugins: ["woocommerce", "wishlist", "newsletter"],
    pool: [
      { fa: "کالکشن فصل با عکس‌های تمام‌قد", ar: "تشكيلة الموسم بصور كاملة", en: "Season collection with full-length imagery" },
      { fa: "انتخاب سایز و رنگ روی محصول", ar: "اختيار المقاس واللون", en: "Size and color selection on product" },
      { fa: "کاروسل کالکشن‌ها", ar: "سلايدر التشكيلات", en: "Collection carousel" },
      { fa: "جدیدترین محصولات هفته", ar: "أحدث منتجات الأسبوع", en: "Newest products of the week" },
      { fa: "استایل با محصولات مشابه", ar: "تنسيقات بمنتجات مشابهة", en: "Shop-the-look suggestions" },
      { fa: "لیست علاقه‌مندی پوشاک", ar: "قائمة المفضلة", en: "Fashion wishlist" },
    ],
  },
  agency: {
    name: { fa: "شرکتی", ar: "شركات", en: "Corporate" },
    tone: "light",
    hue: 231,
    sat: 58,
    sections: ["services", "stats", "team", "pricing", "testimonials", "contact"],
    plugins: ["cf7", "booking"],
    pool: [
      { fa: "معرفی خدمات و پروژه‌ها", ar: "عرض الخدمات والمشاريع", en: "Services and project showcase" },
      { fa: "فرم درخواست مشاوره", ar: "نموذج طلب الاستشارة", en: "Consultation request form" },
      { fa: "نمونه کارها با نتیجه عددی", ar: "أعمال مع نتائج رقمية", en: "Case studies with metrics" },
      { fa: "تیم و رزومه اعضا", ar: "الفريق والسير الذاتية", en: "Team and member CVs" },
      { fa: "بسته‌های خدمات و تعرفه", ar: "باقات الخدمات والأسعار", en: "Service packages and pricing" },
      { fa: "نظرات مشتریان سازمانی", ar: "آراء العملاء المؤسسيين", en: "Enterprise client testimonials" },
    ],
  },
  magazine: {
    name: { fa: "خبری و مجله", ar: "إخباري ومجلة", en: "Magazine" },
    tone: "light",
    hue: 356,
    sat: 64,
    sections: ["posts", "gallery", "carousel", "stats", "contact"],
    plugins: ["newsletter", "cf7"],
    pool: [
      { fa: "چیدمان مجله‌ای با خبر شاخص", ar: "تصميم مجلة بخبر رئيسي", en: "Magazine layout with a featured story" },
      { fa: "دسته‌بندی اخبار و برچسب", ar: "تصنيفات الأخبار والوسوم", en: "News categories and tags" },
      { fa: "کاروسل مطالب منتخب", ar: "سلايدر المقالات المختارة", en: "Featured posts carousel" },
      { fa: "خبرنامه و عضویت", ar: "النشرة البريدية والاشتراك", en: "Newsletter signup" },
      { fa: "نویسندگان و پروفایل خبرنگار", ar: "الكتّاب وملفات المراسلين", en: "Authors and reporter profiles" },
      { fa: "زمان تقریبی مطالعه مطالب", ar: "زمن القراءة المتوقع", en: "Estimated reading time" },
    ],
  },
  digital: {
    name: { fa: "محصول دیجیتال", ar: "منتج رقمي", en: "Digital product" },
    tone: "deep",
    hue: 276,
    sat: 60,
    sections: ["products", "pricing", "testimonials", "stats", "contact"],
    plugins: ["woocommerce", "newsletter"],
    pool: [
      { fa: "فروش فایل و لایسنس دانلود", ar: "بيع الملفات وتراخيص التنزيل", en: "Digital file and download license sales" },
      { fa: "پلن اشتراک ماهانه", ar: "خطط اشتراك شهرية", en: "Monthly subscription plans" },
      { fa: "دمو و نمونه رایگان", ar: "عرض تجريبي مجاني", en: "Free demo and samples" },
      { fa: "تحویل فوری لینک دانلود", ar: "تسليم رابط التنزيل فوراً", en: "Instant download link delivery" },
      { fa: "کد تخفیف برای خرید اول", ar: "كود خصم للشراء الأول", en: "First-purchase discount code" },
      { fa: "پشتیبانی و به‌روزرسانی رایگان", ar: "دعم وتحديثات مجانية", en: "Support and free updates" },
    ],
  },
  ashsmall: {
    name: { fa: "آش و حلیم محلی", ar: "آش وحليم محلي", en: "Neighborhood Ash & Haleem" },
    tone: "light",
    hue: 32,
    sat: 52,
    sections: ["menu", "offer", "contact"],
    plugins: ["menu", "cf7"],
    pool: [
      { fa: "منوی ساده با قیمت روز و کاسه کوچک و بزرگ", ar: "قائمة بسيطة بأسعار يومية وكاسات صغيرة وكبيرة", en: "Simple menu with daily prices and small/large bowls" },
      { fa: "سفارش تلفنی و بیرون‌بر با ظرف یک‌بار مصرف", ar: "طلب هاتفي وتغليف بعبوات لمرة واحدة", en: "Phone orders and takeaway in disposable containers" },
      { fa: "فروش نان، ترشی و سبزی همراه غذا", ar: "بيع الخبز والمخلل والأعشاب مع الوجبة", en: "Bread, pickles and herbs sold with the meal" },
      { fa: "آدرس مغازه، ساعات کاری و مسیریابی", ar: "عنوان المتجر وساعات العمل والاتجاهات", en: "Shop address, working hours and directions" },
      { fa: "پرداخت حضوری و کارت‌خوان", ar: "الدفع حضورياً وبالبطاقة", en: "In-store payment and card reader" },
      { fa: "بدون هزینه اضافه؛ مناسب کسب‌وکار تازه‌کار", ar: "بلا تكاليف إضافية؛ مناسب للأعمال الناشئة", en: "No extra cost; fits a business that just started" },
    ],
  },
  ashchain: {
    name: { fa: "زنجیره آش و حلیم", ar: "سلسلة آش وحليم", en: "Ash & Haleem chain" },
    tone: "light",
    hue: 18,
    sat: 62,
    sections: ["menu", "gallery", "stats", "testimonials", "contact"],
    plugins: ["menu", "woocommerce", "cf7"],
    pool: [
      { fa: "صفحه شعبات با نقشه و ساعات کاری هر شعبه", ar: "صفحة الفروع بالخريطة وساعات كل فرع", en: "Branch pages with map and per-branch hours" },
      { fa: "منوی یکسان در همه شعبات", ar: "قائمة موحدة في كل الفروع", en: "One shared menu across all branches" },
      { fa: "سفارش آنلاین با انتخاب نزدیک‌ترین شعبه", ar: "طلب أونلاين باختيار أقرب فرع", en: "Online ordering from the nearest branch" },
      { fa: "ارسال با پیک و بسته‌بندی حرفه‌ای", ar: "توصيل بمندوب وتغليف احترافي", en: "Courier delivery with professional packaging" },
      { fa: "گالری مغازه و آشپزخانه", ar: "معرض المتجر والمطبخ", en: "Shop and kitchen gallery" },
      { fa: "نظرات مشتریان و امتیاز شعبات", ar: "آراء العملاء وتقييم الفروع", en: "Customer reviews and branch ratings" },
    ],
  },
  fastfood: {
    name: { fa: "فست‌فود", ar: "وجبات سريعة", en: "Fast food" },
    tone: "deep",
    hue: 12,
    sat: 78,
    sections: ["offer", "menu", "carousel", "contact"],
    plugins: ["menu", "woocommerce"],
    pool: [
      { fa: "منوی برگر و پیتزا با عکس و افزودنی", ar: "قائمة برجر وبيتزا بالصور والإضافات", en: "Burger and pizza menu with photos and extras" },
      { fa: "سفارش آنلاین و پیگیری وضعیت", ar: "طلب أونلاين وتتبع الحالة", en: "Online ordering with status tracking" },
      { fa: "پیشنهاد شگفت‌انگیز روزانه", ar: "عرض يومي مذهل", en: "Daily flash offer" },
      { fa: "انتخاب شعبه و بازه ارسال", ar: "اختيار الفرع ووقت التوصيل", en: "Branch and delivery slot selection" },
      { fa: "منوی ترکیبی و پیشنهاد خانواده", ar: "قوائم كومبو وعروض عائلية", en: "Combo menus and family deals" },
      { fa: "کاروسل تصاویر غذاها", ar: "سلايدر صور الأطباق", en: "Food photo carousel" },
    ],
  },
  greengrocer: {
    name: { fa: "میوه و سبزی", ar: "فواكه وخضار", en: "Greengrocer" },
    tone: "light",
    hue: 92,
    sat: 58,
    sections: ["offer", "latest", "products", "gallery", "contact"],
    plugins: ["woocommerce", "wishlist"],
    pool: [
      { fa: "نرخ روز میوه و سبزی", ar: "أسعار يومية للفواكه والخضار", en: "Daily fruit and vegetable prices" },
      { fa: "فروش بر اساس کیلو و جعبه", ar: "البيع بالكيلو والصندوق", en: "Selling by kilogram and box" },
      { fa: "سبد میوه آماده مناسب هدیه", ar: "سلة فواكه جاهزة كهدية", en: "Ready fruit baskets for gifting" },
      { fa: "سفارش تلفنی و تحویل محله", ar: "طلب هاتفي وتوصيل الحي", en: "Phone ordering and neighborhood delivery" },
      { fa: "پیشنهاد شگفت‌انگیز میوه فصل", ar: "عرض مذهل لفواكه الموسم", en: "Seasonal fruit flash offer" },
      { fa: "گالری محصولات تازه", ar: "معرض المنتجات الطازجة", en: "Fresh produce gallery" },
    ],
  },
  shoes: {
    name: { fa: "کفش", ar: "أحذية", en: "Shoe store" },
    tone: "light",
    hue: 24,
    sat: 42,
    sections: ["gallery", "products", "latest", "best", "contact"],
    plugins: ["woocommerce", "wishlist"],
    pool: [
      { fa: "انتخاب سایز و رنگ روی هر محصول", ar: "اختيار المقاس واللون لكل منتج", en: "Size and color selection on each product" },
      { fa: "فیلتر برند و نوع کفش", ar: "فلترة العلامة ونوع الحذاء", en: "Brand and shoe-type filters" },
      { fa: "جدیدترین کالکشن کفش", ar: "أحدث تشكيلة أحذية", en: "Newest shoe collection" },
      { fa: "پرفروش‌ترین مدل‌ها", ar: "الأكثر مبيعاً", en: "Best-selling models" },
      { fa: "گالری مدل‌ها از چند زاویه", ar: "معرض الموديلات من زوايا متعددة", en: "Multi-angle model gallery" },
      { fa: "لیست علاقه‌مندی و مقایسه", ar: "المفضلة والمقارنة", en: "Wishlist and comparison" },
    ],
  },
  mobile: {
    name: { fa: "موبایل", ar: "هواتف", en: "Mobile shop" },
    tone: "deep",
    hue: 205,
    sat: 70,
    sections: ["search", "products", "best", "latest", "contact"],
    plugins: ["woocommerce", "wishlist"],
    pool: [
      { fa: "جستجوی مدل گوشی", ar: "بحث طراز الهاتف", en: "Phone model search" },
      { fa: "مشخصات فنی و مقایسه دستگاه", ar: "المواصفات ومقارنة الأجهزة", en: "Specs and device comparison" },
      { fa: "فروش لوازم جانبی و گارانتی", ar: "بيع الإكسسوارات والضمان", en: "Accessories and warranty" },
      { fa: "جدیدترین گوشی‌های بازار", ar: "أحدث الهواتف في السوق", en: "Newest phones in the market" },
      { fa: "پرفروش‌ترین مدل‌ها", ar: "الأكثر مبيعاً", en: "Best sellers" },
      { fa: "خرید اقساطی و تعویض گوشی", ar: "تقسيط واستبدال الهاتف", en: "Installments and trade-in" },
    ],
  },
  computer: {
    name: { fa: "کامپیوتری", ar: "حاسوب", en: "Computer store" },
    tone: "deep",
    hue: 224,
    sat: 55,
    sections: ["search", "best", "products", "pricing", "contact"],
    plugins: ["woocommerce", "cf7"],
    pool: [
      { fa: "فیلتر مشخصات لپ‌تاپ و قطعات", ar: "فلترة مواصفات اللابتوب والقطع", en: "Laptop and component spec filters" },
      { fa: "فرم پیکربندی سیستم", ar: "نموذج تجميع النظام", en: "PC builder form" },
      { fa: "پرفروش‌ترین قطعات", ar: "القطع الأكثر مبيعاً", en: "Best-selling components" },
      { fa: "بسته‌های اسمبل آماده", ar: "باقات تجميع جاهزة", en: "Ready assembly packages" },
      { fa: "جستجوی سریع بین مدل‌ها", ar: "بحث سريع بين الطرازات", en: "Quick model search" },
      { fa: "پشتیبانی و گارانتی قطعات", ar: "الدعم وضمان القطع", en: "Support and parts warranty" },
    ],
  },
  tech: {
    name: { fa: "تکنولوژی", ar: "تقنية", en: "Technology" },
    tone: "deep",
    hue: 252,
    sat: 62,
    sections: ["carousel", "offer", "latest", "products", "posts", "contact"],
    plugins: ["woocommerce", "newsletter"],
    pool: [
      { fa: "کاروسل گجت‌های جدید", ar: "سلايدر الجادجيت الجديدة", en: "New gadget carousel" },
      { fa: "پیشنهاد شگفت‌انگیز زمان‌دار", ar: "عرض مذهل بمؤقت", en: "Timed flash offer" },
      { fa: "جدیدترین محصولات تکنولوژی", ar: "أحدث منتجات التقنية", en: "Newest technology products" },
      { fa: "اخبار و مقالات تکنولوژی", ar: "أخبار ومقالات تقنية", en: "Technology news and articles" },
      { fa: "خانه هوشمند و لوازم جانبی", ar: "المنزل الذكي والإكسسوارات", en: "Smart home and accessories" },
      { fa: "خبرنامه محصولات تازه", ar: "نشرة المنتجات الجديدة", en: "New arrivals newsletter" },
    ],
  },
  herbal: {
    name: { fa: "عطاری و گیاهی", ar: "العطارة والأعشاب", en: "Herbal apothecary" },
    tone: "light",
    hue: 96,
    sat: 46,
    sections: ["offer", "products", "gallery", "carousel", "testimonials", "contact"],
    plugins: ["woocommerce", "wishlist"],
    pool: [
      { fa: "دسته‌بندی دمنوش، روغن و گیاه خشک", ar: "تصنيف الأعشاب والزيوت والشاي", en: "Tea, oil and dried herb categories" },
      { fa: "توضیح خواص و طرز مصرف هر گیاه", ar: "شرح فوائد وطريقة استخدام كل عشبة", en: "Benefits and usage notes per herb" },
      { fa: "پیشنهاد ویژه گیاهان فصل", ar: "عرض خاص لأعشاب الموسم", en: "Seasonal herb special offers" },
      { fa: "خرید بر اساس وزن و بسته‌بندی", ar: "البيع حسب الوزن والعبوة", en: "Purchase by weight and package" },
      { fa: "گالری تصاویر گیاهان و محصولات", ar: "معرض صور الأعشاب والمنتجات", en: "Herb and product photo gallery" },
      { fa: "مشاوره ترکیب گیاهی", ar: "استشارة الخلطات العشبية", en: "Herbal blend consultation" },
    ],
  },
};

const LAYOUT_CYCLE: Record<CategoryKey, LayoutKey[]> = {
  medical: ["clinic", "booking", "shop", "clinic"],
  gaming: ["esports", "mega", "digital"],
  supermarket: ["grocery", "mega", "market"],
  restaurant: ["menu", "booking", "menu"],
  mechanic: ["workshop", "booking"],
  salon: ["salon", "booking", "fashion"],
  fashion: ["fashion", "mega", "shop"],
  services: ["agency", "booking"],
  news: ["magazine", "agency"],
  store: ["mega", "market", "shop", "digital"],
  herbal: ["herbal", "mega", "grocery"],
  realestate: ["classifieds", "agency", "market"],
  ash: ["ashsmall", "ashchain"],
  fastfood: ["fastfood", "menu"],
  greengrocer: ["greengrocer", "grocery"],
  shoes: ["shoes", "fashion"],
  mobile: ["mobile", "market"],
  computer: ["computer", "market"],
  tech: ["tech", "digital"],
  protein: ["grocery", "market"],
};

/* ------------------------------------------------------------------ */
/* Copy pools per business category                                     */
/* ------------------------------------------------------------------ */

type ContentPool = { items: L10n[]; hero: L10n; cta: L10n };

const CONTENT: Record<CategoryKey, ContentPool> = {
  medical: {
    hero: { fa: "مراقبت درمانی، نزدیک و قابل اعتماد", ar: "رعاية طبية قريبة وموثوقة", en: "Care that is close and trustworthy" },
    cta: { fa: "گرفتن نوبت", ar: "احجز موعداً", en: "Book appointment" },
    items: [
      { fa: "ویزیت تخصصی", ar: "عيادة تخصصية", en: "Specialist visit" },
      { fa: "آزمایش و تصویربرداری", ar: "تحاليل وتصوير", en: "Tests & imaging" },
      { fa: "مشاوره آنلاین", ar: "استشارة أونلاين", en: "Online consult" },
      { fa: "پرونده سلامت", ar: "ملف صحي", en: "Health record" },
    ],
  },
  gaming: {
    hero: { fa: "دنیای بازی، یک‌جا", ar: "عالم الألعاب في مكان واحد", en: "The gaming world in one place" },
    cta: { fa: "شروع بازی", ar: "ابدأ اللعب", en: "Start playing" },
    items: [
      { fa: "تورنمنت", ar: "بطولات", en: "Tournaments" },
      { fa: "شارژ و گیفت‌کارت", ar: "شحن وبطاقات", en: "Top-up & gifts" },
      { fa: "تیم و بازیکن", ar: "الفريق واللاعبون", en: "Team & players" },
      { fa: "اخبار بازی", ar: "أخبار الألعاب", en: "Gaming news" },
    ],
  },
  supermarket: {
    hero: { fa: "خرید روزانه، تحویل سریع", ar: "تسوق يومي وتوصيل سريع", en: "Daily shopping, fast delivery" },
    cta: { fa: "خرید کنید", ar: "تسوّق الآن", en: "Shop now" },
    items: [
      { fa: "میوه و سبزیجات", ar: "فواكه وخضار", en: "Fruit & vegetables" },
      { fa: "لبنیات", ar: "ألبان", en: "Dairy" },
      { fa: "نان و صبحانه", ar: "خبز وفطور", en: "Bakery & breakfast" },
      { fa: "نوشیدنی", ar: "مشروبات", en: "Drinks" },
    ],
  },
  restaurant: {
    hero: { fa: "طعم تازه، هر روز", ar: "نكهة طازجة كل يوم", en: "Fresh taste, every day" },
    cta: { fa: "سفارش آنلاین", ar: "اطلب أونلاين", en: "Order online" },
    items: [
      { fa: "آش و حلیم", ar: "آش وحليم", en: "Ash & Haleem" },
      { fa: "غذای اصلی", ar: "الأطباق الرئيسية", en: "Main dishes" },
      { fa: "پیش‌غذا", ar: "المقبلات", en: "Starters" },
      { fa: "نوشیدنی و دسر", ar: "مشروبات وحلويات", en: "Drinks & desserts" },
    ],
  },
  mechanic: {
    hero: { fa: "تعمیر دقیق، تحویل به‌موقع", ar: "إصلاح دقيق وتسليم في الموعد", en: "Precise repair, on-time delivery" },
    cta: { fa: "ثبت نوبت تعمیر", ar: "احجز موعد الإصلاح", en: "Book a repair" },
    items: [
      { fa: "تعویض روغن", ar: "تغيير الزيت", en: "Oil change" },
      { fa: "لاستیک و بالانس", ar: "إطارات وترصيص", en: "Tires & balancing" },
      { fa: "برق خودرو", ar: "كهرباء السيارة", en: "Auto electrical" },
      { fa: "عیب‌یابی", ar: "فحص الأعطال", en: "Diagnostics" },
    ],
  },
  salon: {
    hero: { fa: "وقتی برای زیبایی خودتان", ar: "وقت لجمالك", en: "Time for yourself" },
    cta: { fa: "رزرو وقت", ar: "احجز موعداً", en: "Book a slot" },
    items: [
      { fa: "کوتاهی مو", ar: "قص الشعر", en: "Haircut" },
      { fa: "رنگ و مش", ar: "الصبغة والهايلايت", en: "Color & highlights" },
      { fa: "مراقبت پوست", ar: "العناية بالبشرة", en: "Skin care" },
      { fa: "آرایش عروس", ar: "مكياج العروس", en: "Bridal makeup" },
    ],
  },
  fashion: {
    hero: { fa: "کالکشن جدید فصل", ar: "تشكيلة الموسم الجديدة", en: "New season collection" },
    cta: { fa: "مشاهده محصولات", ar: "استعرض المنتجات", en: "View products" },
    items: [
      { fa: "پیراهن", ar: "قمصان", en: "Shirts" },
      { fa: "شلوار", ar: "بناطيل", en: "Trousers" },
      { fa: "کت و پالتو", ar: "جاكيت ومعطف", en: "Jackets & coats" },
      { fa: "اکسسوری", ar: "إكسسوارات", en: "Accessories" },
    ],
  },
  services: {
    hero: { fa: "خدمات قابل اعتماد برای شما", ar: "خدمات موثوقة لك", en: "Dependable services for you" },
    cta: { fa: "درخواست خدمات", ar: "اطلب الخدمة", en: "Request service" },
    items: [
      { fa: "مشاوره", ar: "استشارات", en: "Consulting" },
      { fa: "پشتیبانی", ar: "الدعم", en: "Support" },
      { fa: "نظافت", ar: "التنظيف", en: "Cleaning" },
      { fa: "نصب و راه‌اندازی", ar: "التركيب والتشغيل", en: "Setup" },
    ],
  },
  news: {
    hero: { fa: "خبرها، بدون واسطه", ar: "الأخبار دون وسيط", en: "News, without filters" },
    cta: { fa: "خواندن خبر", ar: "اقرأ الخبر", en: "Read more" },
    items: [
      { fa: "اقتصاد", ar: "اقتصاد", en: "Economy" },
      { fa: "ورزش", ar: "رياضة", en: "Sports" },
      { fa: "فرهنگ", ar: "ثقافة", en: "Culture" },
      { fa: "فناوری", ar: "تقنية", en: "Technology" },
    ],
  },
  store: {
    hero: { fa: "خرید ساده، ارسال مطمئن", ar: "شراء بسيط وشحن موثوق", en: "Simple buying, reliable shipping" },
    cta: { fa: "افزودن به سبد", ar: "أضف إلى السلة", en: "Add to cart" },
    items: [
      { fa: "پرفروش‌ها", ar: "الأكثر مبيعاً", en: "Best sellers" },
      { fa: "تخفیف‌ها", ar: "العروض", en: "Deals" },
      { fa: "جدیدترین‌ها", ar: "وصل حديثاً", en: "New arrivals" },
      { fa: "دسته‌بندی‌ها", ar: "التصنيفات", en: "Categories" },
    ],
  },
  herbal: {
    hero: { fa: "طبیعت، ساده و سالم", ar: "الطبيعة ببساطة وصحة", en: "Nature, simple and healthy" },
    cta: { fa: "خرید گیاهان", ar: "اشترِ الأعشاب", en: "Shop herbs" },
    items: [
      { fa: "دمنوش گیاهی", ar: "شاي أعشاب", en: "Herbal tea" },
      { fa: "روغن گیاهی", ar: "زيوت عشبية", en: "Herbal oils" },
      { fa: "گیاه خشک", ar: "أعشاب مجففة", en: "Dried herbs" },
      { fa: "عسل طبیعی", ar: "عسل طبيعي", en: "Natural honey" },
    ],
  },
  ash: {
    hero: { fa: "حلیم و آش تازه، هر روز", ar: "حليم وآش طازج كل يوم", en: "Fresh Haleem and Ash every day" },
    cta: { fa: "سفارش حلیم", ar: "اطلب الحليم", en: "Order Haleem" },
    items: [
      { fa: "حلیم گندم", ar: "حليم قمح", en: "Wheat Haleem" },
      { fa: "آش رشته", ar: "آش رشة", en: "Ash Reshteh" },
      { fa: "حلیم جو", ar: "حليم شعير", en: "Barley Haleem" },
      { fa: "آش شله قلمکار", ar: "آش شله قلمكار", en: "Ash Sholeh Qalamkar" },
    ],
  },
  fastfood: {
    hero: { fa: "داغ، سریع، خوشمزه", ar: "ساخن، سريع، لذيذ", en: "Hot, fast, tasty" },
    cta: { fa: "سفارش آنلاین", ar: "اطلب أونلاين", en: "Order online" },
    items: [
      { fa: "برگر ویژه", ar: "برجر خاص", en: "Signature burger" },
      { fa: "پیتزا پپرونی", ar: "بيتزا بيبروني", en: "Pepperoni pizza" },
      { fa: "ساندویچ مرغ", ar: "ساندويتش دجاج", en: "Chicken sandwich" },
      { fa: "سیب‌زمینی و نوشیدنی", ar: "بطاطس ومشروب", en: "Fries & drinks" },
    ],
  },
  greengrocer: {
    hero: { fa: "میوه تازه، نرخ روز", ar: "فواكه طازجة بأسعار اليوم", en: "Fresh fruit, today's price" },
    cta: { fa: "سفارش میوه", ar: "اطلب الفواكه", en: "Order fruit" },
    items: [
      { fa: "سیب و پرتقال", ar: "تفاح وبرتقال", en: "Apples & oranges" },
      { fa: "سبزی آش", ar: "أعشاب الحساء", en: "Soup greens" },
      { fa: "سبد میوه هدیه", ar: "سلة فواكه هدية", en: "Gift fruit basket" },
      { fa: "صیفی‌جات", ar: "خضروات موسمية", en: "Seasonal vegetables" },
    ],
  },
  shoes: {
    hero: { fa: "کفش مناسب، قدم راحت", ar: "حذاء مناسب وخطوة مريحة", en: "Right shoes, comfortable steps" },
    cta: { fa: "مشاهده کالکشن", ar: "استعرض التشكيلة", en: "View collection" },
    items: [
      { fa: "کتانی روزمره", ar: "أحذية يومية", en: "Everyday sneakers" },
      { fa: "کفش رسمی", ar: "أحذية رسمية", en: "Formal shoes" },
      { fa: "بوت و نیم‌بوت", ar: "بوت ونصف بوت", en: "Boots" },
      { fa: "صندل و دمپایی", ar: "صنادل وشباشب", en: "Sandals" },
    ],
  },
  mobile: {
    hero: { fa: "گوشی مناسب، با گارانتی", ar: "هاتف مناسب مع ضمان", en: "The right phone, with warranty" },
    cta: { fa: "خرید گوشی", ar: "اشترِ الهاتف", en: "Buy a phone" },
    items: [
      { fa: "گوشی هوشمند", ar: "هواتف ذكية", en: "Smartphones" },
      { fa: "لوازم جانبی", ar: "إكسسوارات", en: "Accessories" },
      { fa: "تعمیر و تعویض", ar: "إصلاح واستبدال", en: "Repair & trade-in" },
      { fa: "گارانتی معتبر", ar: "ضمان معتمد", en: "Valid warranty" },
    ],
  },
  computer: {
    hero: { fa: "سیستم دلخواه خودت را بساز", ar: "ابنِ نظامك المفضل", en: "Build your own system" },
    cta: { fa: "مشاهده قطعات", ar: "استعرض القطع", en: "Browse parts" },
    items: [
      { fa: "لپ‌تاپ اداری", ar: "لابتوب مكتبي", en: "Office laptop" },
      { fa: "کارت گرافیک", ar: "كرت شاشة", en: "Graphics card" },
      { fa: "حافظه و SSD", ar: "ذاكرة وSSD", en: "Memory & SSD" },
      { fa: "اسمبل حرفه‌ای", ar: "تجميع احترافي", en: "Professional assembly" },
    ],
  },
  protein: {
    hero: { fa: "پروتئین تازه، هر روز", ar: "بروتين طازج كل يوم", en: "Fresh protein, every day" },
    cta: { fa: "سفارش پروتئین", ar: "اطلب البروتين", en: "Order protein" },
    items: [
      { fa: "گوشت گوسفندی", ar: "لحم غنم", en: "Lamb" },
      { fa: "مرغ تازه", ar: "دجاج طازج", en: "Fresh chicken" },
      { fa: "ماهی و میگو", ar: "سمك وروبيان", en: "Fish & shrimp" },
      { fa: "سبد پروتئین", ar: "سلة بروتين", en: "Protein basket" },
    ],
  },
  tech: {
    hero: { fa: "تکنولوژی روز، یک‌جا", ar: "تقنية اليوم في مكان واحد", en: "Today's technology, in one place" },
    cta: { fa: "مشاهده گجت‌ها", ar: "استعرض الجادجيت", en: "Explore gadgets" },
    items: [
      { fa: "هندزفری بی‌سیم", ar: "سماعات لاسلكية", en: "Wireless earbuds" },
      { fa: "ساعت هوشمند", ar: "ساعة ذكية", en: "Smartwatch" },
      { fa: "خانه هوشمند", ar: "المنزل الذكي", en: "Smart home" },
      { fa: "پاوربانک", ar: "باور بانك", en: "Power bank" },
    ],
  },
  realestate: {
    hero: { fa: "خانه‌ای که دنبالش بودید", ar: "المنزل الذي تبحث عنه", en: "The home you were looking for" },
    cta: { fa: "مشاهده آگهی‌ها", ar: "استعرض الإعلانات", en: "Browse listings" },
    items: [
      { fa: "آپارتمان", ar: "شقق", en: "Apartments" },
      { fa: "ویلا و خانه", ar: "فلل ومنازل", en: "Villas & houses" },
      { fa: "زمین و کلنگی", ar: "أراضي", en: "Land" },
      { fa: "اجاره", ar: "إيجار", en: "Rentals" },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Resolved design for one template                                     */
/* ------------------------------------------------------------------ */

export type Design = {
  layout: LayoutKey;
  layoutName: L10n;
  tone: "light" | "deep";
  hue: number;
  sat: number;
  sections: SectionKind[];
  plugins: PluginKey[];
  content: ContentPool;
  features: L10n[];
  seo: L10n;
  /** Optional blocks: only some templates get these. */
  extras: { offer: boolean; carousel: boolean; latest: boolean; best: boolean; search: boolean };
};

function poolPick(pool: L10n[], idx: number, count: number): L10n[] {
  return Array.from({ length: Math.min(count, pool.length) }, (_, i) => pool[(idx * 2 + i) % pool.length]);
}

export function getDesign(tpl: Template): Design {
  const cat = getCategory(tpl.category)!;
  const sameCat = [...LEGACY_TEMPLATES, ...TEMPLATES].filter((x) => x.category === tpl.category);
  const idx = Math.max(0, sameCat.findIndex((x) => x.slug === tpl.slug));
  const cycle = LAYOUT_CYCLE[tpl.category];
  const layout: LayoutKey = tpl.slug === "footwear-studio" ? "shoes" : cycle[idx % cycle.length];
  const baseDef = LAYOUTS[layout];
  const isFootwearStudio = tpl.slug === "footwear-studio";
  const def: LayoutDef = isFootwearStudio ? {
    ...baseDef,
    name: { fa: "تحریریه کفش", ar: "تحرير الأحذية", en: "Footwear editorial shop" },
    tone: "light", hue: 155, sat: 30,
    sections: ["search", "products", "gallery", "latest", "best", "posts", "contact"],
    plugins: [],
    pool: [
      { fa: "راهنمای اندازه‌گیری پا با تبدیل سایز", ar: "دليل قياس القدم وتحويل المقاسات", en: "Foot measurement guide with size conversion" },
      { fa: "مرتب‌سازی کفش بر اساس کاربرد و فرم پا", ar: "فرز الأحذية حسب الاستخدام وشكل القدم", en: "Filter footwear by use and foot profile" },
      { fa: "نمایش جنس رویه، آستر و زیره", ar: "عرض خامة الجزء العلوي والبطانة والنعل", en: "Upper, lining and outsole material details" },
      { fa: "کالکشن مجزا برای روزمره و رسمی", ar: "تشكيلات مستقلة لليومي والرسمي", en: "Separate everyday and formal edits" },
      { fa: "راهنمای نگهداری چرم و پارچه", ar: "دليل العناية بالجلد والقماش", en: "Leather and textile care notes" },
      { fa: "مقایسه فرم پنجه و ارتفاع پاشنه", ar: "مقارنة شكل المقدمة وارتفاع الكعب", en: "Compare toe shape and heel height" },
    ],
  } : baseDef;
  const content: ContentPool = isFootwearStudio ? {
    hero: { fa: "هر قدم، انتخابی سنجیده", ar: "كل خطوة باختيار مدروس", en: "Every step, considered" },
    cta: { fa: "راهنمای انتخاب کفش", ar: "دليل اختيار الحذاء", en: "Find your fit" },
    items: [
      { fa: "کفش روزمره و پیاده‌روی", ar: "أحذية يومية وللمشي", en: "Everyday & walking" },
      { fa: "کفش رسمی و چرمی", ar: "أحذية رسمية وجلدية", en: "Formal & leather" },
      { fa: "کفش مسیر و فضای باز", ar: "أحذية المسارات والهواء الطلق", en: "Trail & outdoor" },
      { fa: "صندل و کفش تابستانی", ar: "صنادل وأحذية صيفية", en: "Sandals & summer" },
    ],
  } : CONTENT[tpl.category];

  const hue = isFootwearStudio ? def.hue : (def.hue + ((idx * 17) % 31) - 15 + 360) % 360;
  const sat = isFootwearStudio ? def.sat : Math.max(14, Math.min(85, def.sat + ((idx % 3) - 1) * 7));

  // Different templates get different sizes/orders of the same layout.
  const shift = isFootwearStudio ? 0 : (idx * 3) % def.sections.length;
  const sized = def.sections.map((_, i) => def.sections[(i + shift) % def.sections.length]);
  const drop = idx % 2 === 1 ? sized.length - 1 : sized.length; // some layouts ship one section less
  const sections = sized.slice(0, drop);

  const sectionNames = sections.map((s) => SECTION_TITLES[s]);
  const sectionsText = {
    fa: sectionNames.map((s) => s.fa).join("، "),
    ar: sectionNames.map((s) => s.ar).join("، "),
    en: sectionNames.map((s) => s.en).join(", "),
  };

  const extras = {
    offer: sections.includes("offer"),
    carousel: sections.includes("carousel"),
    latest: sections.includes("latest"),
    best: sections.includes("best"),
    search: sections.includes("search"),
  };

  // Per-template capabilities: this template's own sections + 4 layout-specific
  // features rotated by index + the shared platform facts.
  const own = sectionNames.map<L10n>((s) => ({
    fa: `بخش «${s.fa}» مخصوص همین قالب`,
    ar: `قسم «${s.ar}» خاص بهذا القالب`,
    en: `A "${s.en}" section built for this template`,
  }));
  const picked = poolPick(def.pool, idx, 3 + (idx % 2));

  const features: L10n[] = isFootwearStudio ? [
    { fa: "کاتالوگ محصولات از داده واقعی WooCommerce؛ بدون نمونه‌محصول ساختگی", ar: "كتالوج المنتجات من بيانات WooCommerce الفعلية دون منتجات تجريبية", en: "Product cards read real WooCommerce products; no fabricated sample inventory" },
    { fa: "جستجوی مدل و فیلتر دسته‌بندی زنده از دسته‌های ووکامرس", ar: "بحث عن الموديل وتصفية مباشرة من تصنيفات WooCommerce", en: "Live model search and category filters from the store's WooCommerce taxonomy" },
    { fa: "جدیدترین‌ها و پرفروش‌ها بر اساس اطلاعات فروشگاه", ar: "الأحدث والأكثر مبيعاً وفق بيانات المتجر", en: "Latest and best-selling lists use the store's own product and sales data" },
    { fa: "تصاویر برداری اختصاصی و همراه فایل ZIP", ar: "رسومات متجهية أصلية ومضمّنة في ملف ZIP", en: "Original vector artwork bundled locally in the theme ZIP" },
    { fa: "WooCommerce اختیاری است؛ بدون آن قالب ویرایش‌پذیر باقی می‌ماند", ar: "WooCommerce اختياري؛ ويبقى القالب قابلاً للتحرير بدونه", en: "WooCommerce is optional; the editable WordPress theme works without it" },
    { fa: "پیش‌نمایش فارسی، عربی و انگلیسی؛ ترجمه کامل سایت نصب‌شده وعده داده نمی‌شود", ar: "معاينة بالفارسية والعربية والإنجليزية؛ لا ندّعي ترجمة كاملة للموقع المثبت", en: "Persian, Arabic and English preview copy; full installed-site translation is not claimed" },
  ] : [
    {
      fa: `چیدمان ${def.name.fa} با بخش‌های ${sectionsText.fa}`,
      ar: `تصميم ${def.name.ar} مع أقسام ${sectionsText.ar}`,
      en: `${def.name.en} layout with ${sectionsText.en} sections`,
    },
    ...own.slice(0, 2),
    ...picked.slice(0, 2),
    {
      fa: "دو تم روشن و تاریک",
      ar: "وضعان فاتح وداكن",
      en: "Light and dark themes",
    },
    {
      fa: "سه زبان فارسی، عربی و انگلیسی با چیدمان راست‌چین و چپ‌چین",
      ar: "ثلاث لغات مع اتجاه RTL وLTR",
      en: "Persian, Arabic and English with RTL and LTR layouts",
    },
    {
      fa: "تقویم شمسی، قمری و میلادی",
      ar: "تقويم شمسي وهجري وميلادي",
      en: "Jalali, Hijri and Gregorian calendars",
    },
    {
      fa: "ساختار سئوپسند صفحه و هدرهای امنیتی استاندارد (تنظیم خود سایت)",
      ar: "بنية صفحة صديقة للسيو وترويسات أمان قياسية (إعداد الموقع نفسه)",
      en: "SEO-friendly page structure and standard security headers (configured by the site itself)",
    },
  ];

  const poolText = {
    fa: picked.map((p) => p.fa).join("، "),
    ar: picked.map((p) => p.ar).join("، "),
    en: picked.map((p) => p.en).join(", "),
  };

  const seo: L10n = isFootwearStudio ? {
    fa: "قالب مستقل وردپرس برای فروشگاه کفش؛ فهرست محصولات، جستجو، دسته‌ها، قیمت و پرفروش‌ها به WooCommerce نصب‌شده متصل می‌شوند. WooCommerce اختیاری است و این ZIP به ESMAIRO درخواست شبکه نمی‌فرستد. تصاویر برداری داخل ZIP هستند.",
    ar: "قالب ووردبريس مستقل لمتجر أحذية؛ ترتبط المنتجات والبحث والتصنيفات والأسعار والأكثر مبيعاً بـWooCommerce المثبت. WooCommerce اختياري ولا يرسل ملف ZIP طلبات إلى ESMAIRO. الرسومات المتجهية مضمّنة.",
    en: "An independent WordPress theme for a footwear store. Products, search, categories, prices and best sellers connect to the site's WooCommerce installation. WooCommerce is optional, the ZIP makes no ESMAIRO network calls, and its vector artwork is bundled locally.",
  } : {
    fa: `قالب ${tpl.localizedName.fa} برای ${tpl.variant.fa} طراحی شده است و چیدمان ${def.name.fa} دارد. بخش‌های این قالب شامل ${sectionsText.fa} است. امکانات شاخص آن: ${poolText.fa}. دو تم روشن و تاریک، سه زبان فارسی، عربی و انگلیسی و تقویم شمسی، قمری و میلادی در آن فعال است. فایل قالب، افزونه‌های لازم و راهنمای نصب مخصوص همین قالب در این صفحه قرار دارد.`,
    ar: `قالب ${tpl.localizedName.ar} مصمم لـ${tpl.variant.ar} ويعتمد تصميم ${def.name.ar}. تتضمن أقسامه ${sectionsText.ar}. أبرز مزاياه: ${poolText.ar}. يحتوي على وضعين فاتح وداكن وثلاث لغات وتقويم شمسي وهجري وميلادي. ملف القالب والإضافات اللازمة ودليل التثبيت الخاص به موجودة في هذه الصفحة.`,
    en: `${tpl.localizedName.en} is built for ${tpl.variant.en} using a ${def.name.en} layout. Its sections include ${sectionsText.en}. Key capabilities: ${poolText.en}. It ships with light and dark themes, Persian/Arabic/English languages and Jalali, Hijri and Gregorian calendars. The template file, required plugins and its own install guide are all on this page.`,
  };

  return { layout, layoutName: def.name, tone: def.tone, hue, sat, sections, plugins: def.plugins, content, features, seo, extras };
}
