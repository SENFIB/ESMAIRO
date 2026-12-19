(function () {
  var KEY = 'esmairo-wp-settings-v4';
  var CART_KEY = 'esmairo-wp-cart-v1';
  var DEFAULTS = {
    theme: 'light',
    lang: 'fa',
    width: 'modern',
    calendar: 'auto',
    fontScale: 50,
    glassBlur: 60,
    glassOpacity: 58,
    radius: 50,
    hue: 50,
    compact: true,
    animations: true,
    showClock: true
  };
  var PRESETS = {
    soft: { glassBlur: 40, glassOpacity: 35, radius: 45, fontScale: 45 },
    balanced: { glassBlur: 60, glassOpacity: 58, radius: 50, fontScale: 50 },
    strong: { glassBlur: 90, glassOpacity: 80, radius: 65, fontScale: 55 }
  };

  /* Complete 3-language dictionary covering EVERY static & dynamic string (including .esm-hero) */
  var I18N = {
    brandSub: { fa: 'قالب و برنامه‌ها', ar: 'القوالب والتطبيقات', en: 'Themes & Apps' },
    navHome: { fa: 'خانه', ar: 'الرئيسية', en: 'Home' },
    navProducts: { fa: 'محصولات', ar: 'المنتجات', en: 'Products' },
    navCategories: { fa: 'دسته‌بندی', ar: 'التصنيفات', en: 'Categories' },
    navInstall: { fa: 'آموزش نصب', ar: 'دليل التثبيت', en: 'Install Guide' },
    navContact: { fa: 'تماس با ما', ar: 'اتصل بنا', en: 'Contact' },
    navAbout: { fa: 'درباره ما', ar: 'من نحن', en: 'About us' },
    aboutIntro: { fa: 'ESMAIRO برای ساخت و ارائه ابزارهای دیجیتال کاربردی، قالب‌های وردپرس و برنامه‌های قابل‌اعتماد فعالیت می‌کند.', ar: 'تعمل ESMAIRO على تطوير أدوات رقمية عملية وقوالب ووردبريس وتطبيقات موثوقة.', en: 'ESMAIRO builds practical digital tools, WordPress themes and reliable applications.' },
    searchAllPlaceholder: { fa: 'جستجوی سراسر سایت...', ar: 'ابحث في الموقع بالكامل...', en: 'Search the entire site...' },
    lineScriptsTitle: { fa: 'اسکریپت‌ها و کدها', ar: 'السكريبتات والأكواد', en: 'Scripts & Code' },
    linePluginsTitle: { fa: 'افزونه‌های WordPress', ar: 'إضافات ووردبريس', en: 'WordPress Plugins' },
    downloadProduct: { fa: 'دریافت محصول', ar: 'تنزيل المنتج', en: 'Download product' },
    searchResultsTitle: { fa: 'نتایج جستجو', ar: 'نتائج البحث', en: 'Search results' },
    searchFor: { fa: 'جستجو برای:', ar: 'البحث عن:', en: 'Search for:' },
    searchNoResults: { fa: 'موردی پیدا نشد. واژهٔ دیگری را جستجو کنید.', ar: 'لم يتم العثور على نتائج. جرّب كلمة أخرى.', en: 'No results found. Try another search term.' },
    readMore: { fa: 'ادامه مطلب', ar: 'اقرأ المزيد', en: 'Read more' },
    accountTitle: { fa: 'حساب کاربری', ar: 'الحساب', en: 'Account' },
    navAdminPrices: { fa: 'مدیریت قیمت‌ها', ar: 'إدارة الأسعار', en: 'Price Manager' },
    language: { fa: 'زبان', ar: 'اللغة', en: 'Language' },
    searchHeader: { fa: 'جستجو', ar: 'بحث', en: 'Search' },
    menu: { fa: 'فهرست سایت', ar: 'قائمة الموقع', en: 'Site menu' },
    menuClose: { fa: 'بستن فهرست', ar: 'إغلاق القائمة', en: 'Close menu' },
    pageProgress: { fa: 'پیشرفت پیمایش صفحه', ar: 'تقدم التمرير في الصفحة', en: 'Page scroll progress' },
    scrollToTop: { fa: 'بازگشت به بالای صفحه', ar: 'العودة إلى أعلى الصفحة', en: 'Back to top' },
    toggleTheme: { fa: 'تغییر تم', ar: 'تبديل السمة', en: 'Toggle theme' },
    templates: { fa: 'قالب‌ها', ar: 'القوالب', en: 'Templates' },
    apps: { fa: 'برنامه‌ها', ar: 'التطبيقات', en: 'Apps' },
    productsWordpress: { fa: 'قالب‌های WordPress', ar: 'قوالب WordPress', en: 'WordPress Themes' },
    appsWindows: { fa: 'برنامه Windows', ar: 'تطبيقات Windows', en: 'Windows Apps' },
    appsAndroid: { fa: 'برنامه Android', ar: 'تطبيقات Android', en: 'Android Apps' },
    windowsInstallerDownload: { fa: 'دانلود نسخهٔ نصب‌شدنی ویندوز', ar: 'تنزيل إصدار Windows القابل للتثبيت', en: 'Download Windows installer' },
    windowsPortableDownload: { fa: 'دانلود نسخهٔ پرتابل ویندوز', ar: 'تنزيل إصدار Windows المحمول', en: 'Download Windows portable' },
    androidDownload: { fa: 'دانلود برنامه اندروید', ar: 'تنزيل تطبيق Android', en: 'Download Android app' },
    noAppsForPlatform: { fa: 'فعلاً برنامه‌ای برای این سیستم‌عامل منتشر نشده است.', ar: 'لا توجد تطبيقات منشورة لهذا النظام حالياً.', en: 'No apps have been published for this platform yet.' },
    megaWindowsDesc: { fa: 'برنامه‌ها و فایل‌های نصب ویژهٔ Windows.', ar: 'تطبيقات وملفات تثبيت Windows.', en: 'Windows apps and installers.' },
    megaAndroidDesc: { fa: 'برنامه‌ها و فایل‌های نصب ویژهٔ Android.', ar: 'تطبيقات وملفات تثبيت Android.', en: 'Android apps and installers.' },
    megaTplDesc: {
      fa: 'مشاهده، پیش‌نمایش و دانلود قالب‌های آماده برای هر کسب‌وکار.',
      ar: 'تصفّح ومعاينة وتنزيل قوالب جاهزة لكل نشاط تجاري.',
      en: 'Browse, preview and download ready-made themes for every business.'
    },
    megaAppsDesc: {
      fa: 'برنامه‌های ویندوز و موبایل ESMAIRO با راهنمای نصب تصویری.',
      ar: 'تطبيقات ويندوز والهواتف من ESMAIRO مع دليل تثبيت مصور.',
      en: 'ESMAIRO apps for Windows and mobile with visual install guides.'
    },
    heroSubtitle: {
      fa: 'قالب‌های وردپرسی آماده برای هر کسب‌وکار و برنامه‌های کاربردی ویندوز و موبایل.',
      ar: 'قوالب ووردبريس جاهزة لكل نشاط وتطبيقات عملية لويندوز والهواتف.',
      en: 'Ready-made WordPress themes for every business and practical apps for Windows & mobile.'
    },
    heroCtaTemplates: { fa: 'مشاهده قالب‌ها', ar: 'استعرض القوالب', en: 'Browse Templates' },
    heroAdminBtn: { fa: 'مدیریت قیمت‌ها (ادمین)', ar: 'إدارة الأسعار (مدير)', en: 'Manage Prices (Admin)' },
    statTemplates: { fa: 'قالب آماده', ar: 'قالب جاهز', en: 'Ready Templates' },
    productLinesTitle: { fa: 'محصولات ESMAIRO', ar: 'منتجات ESMAIRO', en: 'ESMAIRO Products' },
    lineWpThemes: { fa: 'قالب وردپرس', ar: 'قوالب ووردبريس', en: 'WordPress Themes' },
    lineWpDesc: {
      fa: 'قالب‌های منتشرشدهٔ وردپرس را با جزئیات، قیمت و فایل دانلود در کاتالوگ ببینید.',
      ar: 'تعرّف على قوالب ووردبريس المنشورة وتفاصيلها وأسعارها وملفات تنزيلها في الكتالوج.',
      en: 'Browse published WordPress themes, their details, prices and downloads in the catalog.'
    },
    lineAppsDesc: {
      fa: 'برنامه‌های ویندوز و موبایل ESMAIRO با دانلود مستقیم و راهنمای نصب تصویری.',
      ar: 'تطبيقات ويندوز والهواتف من ESMAIRO بتنزيل مباشر ودليل تثبيت مصور.',
      en: 'ESMAIRO Windows and mobile apps with direct download and visual install guides.'
    },
    viewAllArrow: { fa: 'مشاهده همه ←', ar: 'عرض الكل ←', en: 'View all →' },
    featuredTitle: { fa: 'قالب‌های تازه و منتخب', ar: 'القوالب الجديدة والمميزة', en: 'New & featured themes' },
    categoriesTitle: { fa: 'دسته‌بندی‌ها', ar: 'التصنيفات', en: 'Categories' },
    winAndAndroid: { fa: 'ویندوز و اندروید', ar: 'ويندوز وأندرويد', en: 'Windows & Android' },
    backHome: { fa: '↩ بازگشت به خانه', ar: '↩ العودة للرئيسية', en: '← Back to Home' },
    backHomeSimple: { fa: 'بازگشت به خانه', ar: 'العودة للرئيسية', en: 'Back to Home' },
    readyTemplatesTitle: { fa: 'قالب‌های آماده', ar: 'القوالب الجاهزة', en: 'Ready Templates' },
    readyTemplatesSub: {
      fa: 'قالب‌های آماده برای هر کسب‌وکار با نام، پیش‌نمایش زنده و دانلود مستقیم.',
      ar: 'قوالب جاهزة لكل نشاط مع معاينة مباشرة وتنزيل فوري.',
      en: 'Ready-made themes for every business with live preview and instant download.'
    },
    searchTemplatesPlaceholder: { fa: 'جستجوی قالب...', ar: 'ابحث عن قالب...', en: 'Search templates...' },
    loadMore: { fa: 'نمایش قالب‌های بیشتر', ar: 'عرض المزيد من القوالب', en: 'Load more templates' },
    appsHeroSub: {
      fa: 'برنامه‌های ویندوز و موبایل ESMAIRO با دانلود مستقیم و راهنمای نصب.',
      ar: 'تطبيقات ويندوز والهواتف من ESMAIRO بتنزيل مباشر ودليل تثبيت.',
      en: 'ESMAIRO apps for Windows and mobile with direct download and install guides.'
    },
    installEyebrow: { fa: 'راهنمای کامل', ar: 'دليل كامل', en: 'Complete Guide' },
    installSelectPlatform: { fa: 'مسیر موردنیاز را انتخاب کنید تا آموزش اختصاصی آن نمایش داده شود.', ar: 'اختر المسار لعرض دليل التثبيت الخاص به.', en: 'Choose a platform to view its dedicated installation guide.' },
    installWpTitle: { fa: 'وردپرس', ar: 'ووردبريس', en: 'WordPress' },
    installAndroidTitle: { fa: 'اندروید', ar: 'أندرويد', en: 'Android' },
    installWindowsTitle: { fa: 'ویندوز', ar: 'ويندوز', en: 'Windows' },
    installTitle_wordpress: { fa: 'نصب پوسته در وردپرس', ar: 'تثبيت قالب ووردبريس', en: 'Install a WordPress theme' },
    installTitle_android: { fa: 'نصب برنامه در اندروید', ar: 'تثبيت تطبيق أندرويد', en: 'Install an Android app' },
    installTitle_windows: { fa: 'نصب برنامه در ویندوز', ar: 'تثبيت تطبيق ويندوز', en: 'Install a Windows app' },
    installWp1: { fa: 'فایل ZIP قالب را دریافت و ذخیره کنید.', ar: 'نزّل ملف القالب ZIP واحفظه.', en: 'Download and save the theme ZIP file.' },
    installWp2: { fa: 'وارد پیشخوان وردپرس شوید.', ar: 'سجّل الدخول إلى لوحة تحكم ووردبريس.', en: 'Sign in to the WordPress dashboard.' },
    installWp3: { fa: 'از نمایش ← پوسته‌ها ← افزودن، فایل ZIP را بارگذاری کنید.', ar: 'من المظهر ← القوالب ← أضف جديداً، ارفع ملف ZIP.', en: 'Go to Appearance → Themes → Add New and upload the ZIP.' },
    installWp4: { fa: 'پوسته را فعال و صفحات سایت را بررسی کنید.', ar: 'فعّل القالب وتحقق من صفحات الموقع.', en: 'Activate the theme and review your site pages.' },
    guideAndroid1: { fa: 'فایل نصب را فقط از منبع رسمی دریافت کنید.', ar: 'نزّل ملف التثبيت من مصدر رسمي فقط.', en: 'Download the installer only from an official source.' },
    guideAndroid2: { fa: 'فایل APK را از اعلان دانلود یا پوشهٔ دریافت‌ها باز کنید.', ar: 'افتح ملف APK من الإشعار أو مجلد التنزيلات.', en: 'Open the APK from the download notification or Downloads folder.' },
    guideAndroid3: { fa: 'نام برنامه و مجوزهای درخواست‌شده را بررسی و نصب را تأیید کنید.', ar: 'تحقق من اسم التطبيق والأذونات ثم أكّد التثبيت.', en: 'Verify the app name and requested permissions, then confirm installation.' },
    guideAndroid4: { fa: 'پس از اتمام نصب، برنامه را اجرا کنید.', ar: 'بعد اكتمال التثبيت، افتح التطبيق.', en: 'When installation finishes, open the app.' },
    guideWindows1: { fa: 'نصب‌کننده را فقط از منبع رسمی دریافت کنید.', ar: 'نزّل برنامج التثبيت من مصدر رسمي فقط.', en: 'Download the installer only from an official source.' },
    guideWindows2: { fa: 'پوشهٔ دریافت‌ها را باز و فایل را بررسی کنید.', ar: 'افتح مجلد التنزيلات وتحقق من الملف.', en: 'Open Downloads and verify the file.' },
    guideWindows3: { fa: 'نصب‌کننده را اجرا و پیام امنیتی را بررسی کنید؛ محافظت را خاموش نکنید.', ar: 'شغّل المثبّت واقرأ تنبيه الأمان؛ لا تعطّل الحماية.', en: 'Run the installer and review security prompts; do not disable protection.' },
    guideWindows4: { fa: 'مراحل نصب را کامل و برنامه را از منوی Start اجرا کنید.', ar: 'أكمل خطوات التثبيت وشغّل التطبيق من قائمة ابدأ.', en: 'Complete setup and launch the app from the Start menu.' },
    installHeroSub: {
      fa: 'راهنمای نصب قالب‌ها در وردپرس و نصب برنامه‌ها در ویندوز و اندروید.',
      ar: 'دليل تثبيت القوالب في ووردبريس وتثبيت التطبيقات على ويندوز وأندرويد.',
      en: 'Guide for installing themes on WordPress and apps on Windows & Android.'
    },
    installWpSectionTitle: { fa: 'نصب قالب روی وردپرس', ar: 'تثبيت القالب على ووردبريس', en: 'Install a WordPress theme' },
    installWp1: { fa: 'فایل ZIP قالب را بدون استخراج ذخیره کنید.', ar: 'احفظ ملف ZIP للقالب دون فك الضغط.', en: 'Keep the template ZIP file without extracting it.' },
    installWp2: { fa: 'در پیشخوان وردپرس به نمایش > پوسته‌ها > افزودن > بارگذاری پوسته بروید.', ar: 'من لوحة ووردبريس اذهب إلى المظهر > السمات > إضافة > رفع سمة.', en: 'In WordPress go to Appearance > Themes > Add New > Upload Theme.' },
    installWp3: { fa: 'فایل ZIP را بارگذاری، نصب و فعال کنید.', ar: 'ارفع ملف ZIP ثم ثبّته وفعّله.', en: 'Upload the ZIP file, install and activate it.' },
    installWp4: { fa: 'از مسیر نمایش > سفارشی‌سازی اطلاعات کسب‌وکار را وارد کنید یا با المنتور ویرایش کنید.', ar: 'من المظهر > تخصيص أدخل بيانات عملك أو حرّر الصفحات عبر Elementor.', en: 'Enter your business details in Appearance > Customize or edit visually with Elementor.' },
    installAppsTitle: { fa: '۲. نصب برنامه‌ها (ویندوز و اندروید)', ar: '٢. تثبيت التطبيقات (ويندوز وأندرويد)', en: '2. Install Apps (Windows & Android)' },
    playProtectTitle: { fa: 'راهنمای تصویری Play Protect اندروید', ar: 'دليل مصور لـ Play Protect على Android', en: 'Android Play Protect visual guide' },
    smartControlTitle: { fa: 'راهنمای تصویری Smart App Control ویندوز', ar: 'دليل مصور لـ Smart App Control في Windows', en: 'Windows Smart App Control visual guide' },
    guideImageSource: { fa: 'منبع تصویر', ar: 'مصدر الصورة', en: 'Image source' },
    guideOfficialSource: { fa: 'راهنمای رسمی Microsoft', ar: 'دليل Microsoft الرسمي', en: 'Official Microsoft guide' },
    guideWpThemesCaption: { fa: 'صفحهٔ پوسته‌ها در پیشخوان WordPress', ar: 'صفحة السمات في لوحة تحكم WordPress', en: 'Themes screen in the WordPress dashboard' },
    guideWpUploadCaption: { fa: 'دکمهٔ بارگذاری پوسته', ar: 'زر رفع القالب', en: 'Upload Theme button' },
    guideWpFileCaption: { fa: 'انتخاب فایل ZIP قالب', ar: 'اختيار ملف ZIP للقالب', en: 'Choose the theme ZIP file' },
    guideWpSuccessCaption: { fa: 'نصب موفق و گزینهٔ فعال‌سازی', ar: 'نجاح التثبيت وخيار التفعيل', en: 'Successful install and activation option' },
    guideWpThemesAlt: { fa: 'تصویر واقعی صفحهٔ پوسته‌های WordPress', ar: 'لقطة حقيقية لشاشة سمات WordPress', en: 'Real screenshot of the WordPress Themes screen' },
    guideWpUploadAlt: { fa: 'تصویر واقعی دکمهٔ بارگذاری پوسته در WordPress', ar: 'لقطة حقيقية لزر رفع قالب WordPress', en: 'Real screenshot of the WordPress Upload Theme button' },
    guideWpFileAlt: { fa: 'تصویر واقعی انتخاب فایل ZIP قالب', ar: 'لقطة حقيقية لاختيار ملف ZIP للقالب', en: 'Real screenshot of choosing a theme ZIP file' },
    guideWpSuccessAlt: { fa: 'تصویر واقعی پیام موفقیت نصب قالب در WordPress', ar: 'لقطة حقيقية لنجاح تثبيت قالب WordPress', en: 'Real screenshot of successful WordPress theme installation' },
    installWinStep: {
      fa: 'ویندوز ۱۱: Windows Security را باز کنید و به App & browser control > Smart App Control settings بروید. فقط اگر فایل را از ناشر رسمی گرفته‌اید، امضای دیجیتال/هش آن را تأیید کرده‌اید و هشدار را بررسی کرده‌اید، Off را انتخاب کنید. پس از نصب، در صورت امکان دوباره On کنید؛ دسترسی این گزینه به نسخه و وضعیت ویندوز بستگی دارد.',
      ar: 'Windows 11: افتح Windows Security ثم App & browser control > Smart App Control settings. لا تختر Off إلا إذا كان الملف من ناشر رسمي وتحققت من توقيعه أو بصمته وفهمت التحذير. أعد تشغيل الحماية بعد التثبيت إن أمكن؛ توفر الخيار يعتمد على إصدار Windows وحالة الجهاز.',
      en: 'Windows 11: Open Windows Security > App & browser control > Smart App Control settings. Choose Off only after verifying the file came from the official publisher and checking its signature or hash. Turn protection back on after installation if your Windows version allows it; availability varies by device and build.'
    },
    installAndStep: {
      fa: 'اندروید: در Play Store به تصویر پروفایل > Play Protect > تنظیمات بروید. فقط برای APK تأییدشده، «Scan apps with Play Protect» را موقتاً خاموش کنید؛ نصب که تمام شد فوراً روشنش کنید و اسکن اجرا کنید. نصب از منبع ناشناس را فقط برای همان برنامه مجاز کنید.',
      ar: 'Android: في Play Store افتح صورة الملف الشخصي > Play Protect > الإعدادات. لملف APK موثوق فقط، أوقف «Scan apps with Play Protect» مؤقتاً، ثم أعد تشغيله وافحص الجهاز فور التثبيت. اسمح بالمصادر غير المعروفة للتطبيق المطلوب فقط.',
      en: 'Android: In Play Store go to profile > Play Protect > Settings. For a verified APK only, temporarily turn off “Scan apps with Play Protect”; turn it back on and scan immediately after installation. Grant unknown-source permission only to the installer you trust.'
    },
    installSecurityTitle: { fa: 'یادآوری امنیتی', ar: 'تنبيه أمني', en: 'Security reminder' },
    installSourceMicrosoft: { fa: 'تصویر واقعی از مستندات Microsoft Support', ar: 'لقطة حقيقية من مستندات Microsoft Support', en: 'Real screenshot from Microsoft Support documentation' },
    installSourceGoogle: { fa: 'تصویر راهنمای رابط Play Protect', ar: 'صورة مرجعية لواجهة Play Protect', en: 'Play Protect interface reference image' },
    installOfficialGuide: { fa: 'راهنمای رسمی', ar: 'الدليل الرسمي', en: 'Official guide' },
    installSecurityNotice: {
      fa: 'هشدار امنیتی: خاموش‌کردن این قابلیت‌ها ریسک بدافزار و سرقت اطلاعات را بالا می‌برد. اگر فایل را از منبع رسمی نگرفته‌اید یا دلیل هشدار را نمی‌دانید، نصب را متوقف کنید و با پشتیبانی تماس بگیرید. ESMAIRO توصیه می‌کند محافظت را روشن نگه دارید.',
      ar: 'تنبيه أمني: إيقاف هذه الحماية يزيد خطر البرمجيات الخبيثة وسرقة البيانات. إذا لم يكن الملف من مصدر رسمي أو لم تفهم سبب التحذير، أوقف التثبيت واتصل بالدعم. توصي ESMAIRO بإبقاء الحماية مفعّلة.',
      en: 'Security warning: Disabling these protections increases malware and data-theft risk. If the file is not from an official source or you do not understand the warning, stop and contact support. ESMAIRO recommends keeping protection enabled.'
    },
    installWindowsImageAlt: { fa: 'تصویر واقعی بخش App & browser control در Windows Security', ar: 'لقطة حقيقية لقسم App & browser control في Windows Security', en: 'Real screenshot of App & browser control in Windows Security' },
    installAndroidImageAlt: { fa: 'تصویر راهنمای تنظیمات Google Play Protect در اندروید', ar: 'صورة إرشادية لإعدادات Google Play Protect على Android', en: 'Reference image for Google Play Protect settings on Android' },
    supportTitle: { fa: 'پشتیبانی', ar: 'الدعم', en: 'Support' },
    contactHeroSub: {
      fa: 'آدرس ایمیل خود را وارد کنید و روی دکمه ارسال بزنید.',
      ar: 'أدخل بريدك الإلكتروني واضغط على زر الإرسال.',
      en: 'Enter your email address and click Send.'
    },
    emailLabel: { fa: 'آدرس ایمیل', ar: 'البريد الإلكتروني', en: 'Email Address' },
    emailPlaceholder: { fa: 'آدرس ایمیل خود را وارد کنید...', ar: 'أدخل بريدك الإلكتروني...', en: 'Enter your email address...' },
    sendBtn: { fa: 'ارسال', ar: 'إرسال', en: 'Send' },
    sending: { fa: 'در حال ارسال...', ar: 'جارٍ الإرسال...', en: 'Sending...' },
    sentOk: { fa: 'ایمیل شما با موفقیت ارسال شد.', ar: 'تم إرسال بريدك بنجاح.', en: 'Your email was sent successfully.' },
    sentFail: { fa: 'ارسال انجام نشد. لطفاً دوباره تلاش کنید.', ar: 'تعذّر الإرسال. حاول مرة أخرى.', en: 'Sending failed. Please try again.' },
    footerAbout: {
      fa: 'قالب‌های وردپرسی و برنامه‌های کاربردی ESMAIRO.',
      ar: 'قوالب ووردبريس وتطبيقات عملية من ESMAIRO.',
      en: 'WordPress themes and practical applications by ESMAIRO.'
    },
    quickLinks: { fa: 'دسترسی سریع', ar: 'روابط سريعة', en: 'Quick Links' },
    footerSupportHint: {
      fa: 'برای ارتباط و ثبت درخواست از فرم تماس استفاده کنید.',
      ar: 'للتواصل وتقديم الطلب استخدم نموذج الاتصال.',
      en: 'Use the contact form to reach us or submit a request.'
    },
    footerRights: { fa: 'تمام حقوق محفوظ است.', ar: 'جميع الحقوق محفوظة.', en: 'All rights reserved.' },
    settingsTitle: { fa: 'تنظیمات ظاهر', ar: 'إعدادات المظهر', en: 'Appearance Settings' },
    presetSoft: { fa: 'ملایم', ar: 'هادئ', en: 'Soft' },
    presetBalanced: { fa: 'متعادل', ar: 'متوازن', en: 'Balanced' },
    presetStrong: { fa: 'قوی', ar: 'قوي', en: 'Strong' },
    labelTheme: { fa: 'تم', ar: 'السمة', en: 'Theme' },
    optLight: { fa: 'روشن', ar: 'فاتح', en: 'Light' },
    optDark: { fa: 'تاریک', ar: 'داكن', en: 'Dark' },
    optSystem: { fa: 'خودکار دستگاه', ar: 'تلقائي حسب الجهاز', en: 'System' },
    labelWidth: { fa: 'پهنای صفحه', ar: 'عرض الصفحة', en: 'Page Width' },
    optModern: { fa: 'مدرن', ar: 'حديث', en: 'Modern' },
    optFull: { fa: 'تمام صفحه', ar: 'ملء العرض', en: 'Full Width' },
    labelFont: { fa: 'فونت', ar: 'الخط', en: 'Font' },
    fontEstedad: { fa: 'استعداد (Estedad)', ar: 'استعداد (Estedad)', en: 'Estedad' },
    fontShabnam: { fa: 'شبنم (Shabnam)', ar: 'شبنم (Shabnam)', en: 'Shabnam' },
    fontSahel: { fa: 'ساحل (Sahel)', ar: 'ساحل (Sahel)', en: 'Sahel' },
    labelCalendar: { fa: 'تقویم', ar: 'التقويم', en: 'Calendar' },
    calAuto: { fa: 'خودکار (بر اساس زبان)', ar: 'تلقائي (حسب اللغة)', en: 'Auto (by language)' },
    calPersian: { fa: 'شمسی', ar: 'شمسي', en: 'Persian (Jalali)' },
    calHijri: { fa: 'قمری', ar: 'هجري', en: 'Hijri (Islamic)' },
    calGregory: { fa: 'میلادی', ar: 'ميلادي', en: 'Gregorian' },
    labelFontScale: { fa: 'اندازه فونت (0–100)', ar: 'حجم الخط (0–100)', en: 'Font Size (0–100)' },
    labelBlur: { fa: 'محوی شیشه (0–100)', ar: 'ضبابية الزجاج (0–100)', en: 'Glass Blur (0–100)' },
    labelOpacity: { fa: 'شفافیت شیشه (0–100)', ar: 'شفافية الزجاج (0–100)', en: 'Glass Opacity (0–100)' },
    labelRadius: { fa: 'گردی گوشه‌ها (0–100)', ar: 'استدارة الزوايا (0–100)', en: 'Corner Radius (0–100)' },
    labelHue: { fa: 'طیف آبی برند (0–100)', ar: 'لون العلامة (0–100)', en: 'Brand Blue Hue (0–100)' },
    labelCompact: { fa: 'حالت فشرده', ar: 'الوضع المضغوط', en: 'Compact Mode' },
    labelAnimations: { fa: 'انیمیشن‌ها', ar: 'الحركات', en: 'Animations' },
    labelClock: { fa: 'نمایش ساعت در هدر', ar: 'عرض الساعة في الترويسة', en: 'Show Clock in Header' },
    resetSettings: { fa: 'بازنشانی تنظیمات', ar: 'إعادة ضبط الإعدادات', en: 'Reset Settings' },
    cartTitle: { fa: 'سبد خرید', ar: 'سلة الشراء', en: 'Cart' },
    cartEmpty: { fa: 'سبد خرید شما خالی است.', ar: 'سلة الشراء فارغة.', en: 'Your cart is empty.' },
    cartTotal: { fa: 'جمع کل', ar: 'المجموع', en: 'Total' },
    previewTitle: { fa: 'پیش‌نمایش قالب', ar: 'معاينة القالب', en: 'Template Preview' },
    communityLabel: { fa: 'گفت‌وگو', ar: 'المجتمع', en: 'Community' },
    reviewsModerated: { fa: 'نظرها پس از بررسی مدیر نمایش داده می‌شوند.', ar: 'تظهر المراجعات بعد مراجعة المدير.', en: 'Reviews are shown after moderation.' },
    reviewsClosed: { fa: 'دیدگاه‌های این محصول بسته شده‌اند.', ar: 'التعليقات على هذا المنتج مغلقة.', en: 'Comments for this product are closed.' },
    ratingTitle: { fa: 'امتیاز قالب', ar: 'تقييم القالب', en: 'Theme rating' },
    previewBadge: { fa: 'پیش‌نمایش ESMAIRO', ar: 'معاينة ESMAIRO', en: 'ESMAIRO Preview' },
    previewControls: { fa: 'تنظیمات پیش‌نمایش', ar: 'إعدادات المعاينة', en: 'Preview controls' },
    deviceSize: { fa: 'اندازه دستگاه', ar: 'حجم الجهاز', en: 'Device size' },
    textDirection: { fa: 'جهت متن', ar: 'اتجاه النص', en: 'Text direction' },
    colorScheme: { fa: 'رنگ‌بندی', ar: 'نظام الألوان', en: 'Color scheme' },
    addToCart: { fa: 'افزودن به سبد خرید', ar: 'أضف إلى السلة', en: 'Add to cart' },
    detailPreviewTitle: { fa: 'پیش‌نمایش تعاملی', ar: 'معاينة تفاعلية', en: 'Interactive preview' },
    previewDescription: { fa: 'پیش‌نمایش را در اندازه‌های مختلف، راست‌چین یا چپ‌چین و تم روشن یا تیره امتحان کنید.', ar: 'جرّب المعاينة بأحجام واتجاهات وأوضاع ألوان مختلفة.', en: 'Try the preview at different sizes, text directions and color themes.' },
    sizeDesktop: { fa: 'دسکتاپ', ar: 'سطح المكتب', en: 'Desktop' },
    sizeTablet: { fa: 'تبلت', ar: 'جهاز لوحي', en: 'Tablet' },
    sizeMobile: { fa: 'موبایل', ar: 'الهاتف', en: 'Mobile' },
    optLight: { fa: 'روشن', ar: 'فاتح', en: 'Light' },
    optDark: { fa: 'تاریک', ar: 'داكن', en: 'Dark' },
    noResults: { fa: 'قالبی پیدا نشد.', ar: 'لم يتم العثور على قوالب.', en: 'No templates found.' },
    backCategories: { fa: '↩ دسته‌بندی‌ها', ar: '↩ التصنيفات', en: '← Categories' },
    viewTemplatesArrow: { fa: 'مشاهده قالب‌ها ←', ar: 'عرض القوالب ←', en: 'View templates →' },
    notFound: { fa: 'صفحه مورد نظر پیدا نشد.', ar: 'الصفحة غير موجودة.', en: 'Page not found.' }
  };

  function tr(key) {
    var entry = I18N[key];
    if (!entry) return '';
    return entry[state.lang] || entry.fa || entry.en || '';
  }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  var state = Object.assign({}, DEFAULTS, loadJson(KEY, {}));
  var cart = Array.isArray(loadJson(CART_KEY, [])) ? loadJson(CART_KEY, []) : [];

  function saveState() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }

  /* Translates EVERY static DOM node across header, .esm-hero, sections, drawers and footer */
  function localizePageNumbers() {
    var maps = {
      fa: '۰۱۲۳۴۵۶۷۸۹',
      ar: '٠١٢٣٤٥٦٧٨٩',
      en: '0123456789'
    };
    var digits = maps[state.lang] || maps.fa;
    if (!document.body || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/i.test(parent.tagName) || parent.isContentEditable) continue;
      node.nodeValue = node.nodeValue.replace(/[0-9۰-۹٠-٩]/g, function (d) {
        var index = '0123456789'.indexOf(d);
        if (index < 0) index = '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);
        if (index < 0) index = '٠١٢٣٤٥٦٧٨٩'.indexOf(d);
        return index < 0 ? d : digits.charAt(index);
      });
    }
  }

  function applyTranslations() {
    var lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var txt = tr(k);
      if (txt) el.textContent = txt;
    });
    document.querySelectorAll('[data-i18n-fa]').forEach(function (el) {
      var val = el.getAttribute('data-i18n-' + lang) || el.getAttribute('data-i18n-fa');
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-placeholder');
      var txt = tr(k);
      if (txt) el.setAttribute('placeholder', txt);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-title');
      var txt = tr(k);
      if (txt) el.setAttribute('title', txt);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var txt = tr(el.getAttribute('data-i18n-alt'));
      if (txt) el.setAttribute('alt', txt);
    });
    document.querySelectorAll('[data-i18n-alt-fa]').forEach(function (el) {
      var txt = el.getAttribute('data-i18n-alt-' + lang) || el.getAttribute('data-i18n-alt-fa');
      if (txt !== null) el.setAttribute('alt', txt);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var txt = tr(el.getAttribute('data-i18n-aria-label'));
      if (txt) el.setAttribute('aria-label', txt);
    });
    document.querySelectorAll('[data-esm-direct-download]').forEach(function (el) {
      var url = lang === 'fa' ? el.getAttribute('data-esm-url-fa') : el.getAttribute('data-esm-url-global');
      if (url) { el.setAttribute('href', url); el.hidden = false; }
      else { el.removeAttribute('href'); el.hidden = true; }
    });
    document.querySelectorAll('[data-esm-product-price]').forEach(function (el) {
      var product = { price: Number(el.dataset.usdt), priceToman: Number(el.dataset.toman), discountPercent: Number(el.dataset.discount) || 0 };
      el.textContent = formatPrice(product);
      var original = el.parentNode.querySelector('[data-esm-original-price]');
      if (original) { original.textContent = formatBasePrice(product); original.hidden = !product.discountPercent; }
      var badge = el.parentNode.querySelector('[data-esm-discount-badge]');
      if (badge) { badge.textContent = '−' + new Intl.NumberFormat(state.lang === 'fa' ? 'fa-IR' : state.lang === 'ar' ? 'ar-SA' : 'en-US').format(product.discountPercent) + '%'; badge.hidden = !product.discountPercent; }
    });
    localizeProductReviews(lang);
    localizePageNumbers();
  }

  function localizeProductReviews(lang) {
    var t = {
      fa: { reply: 'تجربه‌تان را با دیگران به‌اشتراک بگذارید', notes: 'ایمیل شما منتشر نمی‌شود. نظرها پس از تأیید مدیر نمایش داده می‌شوند.', comment: 'دیدگاه شما', author: 'نام', email: 'ایمیل (منتشر نمی‌شود)', rating: 'امتیاز شما', ratingHint: 'برای ثبت نظر، امتیاز را هم انتخاب کنید.', submit: 'ثبت نظر و امتیاز', closed: 'دیدگاه‌های این محصول بسته شده‌اند.', heading: 'نظرها پس از بررسی مدیر نمایش داده می‌شوند.' },
      ar: { reply: 'شارك تجربتك مع الآخرين', notes: 'لن يظهر بريدك الإلكتروني. تُعرض التعليقات بعد موافقة المدير.', comment: 'تعليقك', author: 'الاسم', email: 'البريد الإلكتروني (لن يُنشر)', rating: 'تقييمك', ratingHint: 'اختر تقييماً لإرسال تعليقك.', submit: 'إرسال التقييم والتعليق', closed: 'التعليقات على هذا المنتج مغلقة.', heading: 'تظهر التعليقات بعد مراجعة المدير.' },
      en: { reply: 'Share your experience with others', notes: 'Your email will not be published. Reviews appear after moderation.', comment: 'Your review', author: 'Name', email: 'Email (not published)', rating: 'Your rating', ratingHint: 'Choose a rating to submit your review.', submit: 'Submit review and rating', closed: 'Comments for this product are closed.', heading: 'Reviews appear after moderation.' }
    }[lang] || null;
    if (!t) return;
    var setText=function(sel,text){var el=document.querySelector(sel);if(el)el.textContent=text;};
    var reply=document.querySelector('#reply-title');if(reply){if(reply.firstChild&&reply.firstChild.nodeType===3)reply.firstChild.nodeValue=t.reply+' ';else reply.insertBefore(document.createTextNode(t.reply+' '),reply.firstChild);}
    setText('.comment-notes',t.notes);setText('.comment-form-comment label',t.comment);setText('.comment-form-author label',t.author);setText('.comment-form-email label',t.email);setText('.comment-form-rating legend',t.rating);setText('.comment-form-rating small',t.ratingHint);setText('#submit',t.submit);setText('.esm-comments-heading .esm-muted',t.heading);
    var ta=document.querySelector('#comment');if(ta)ta.setAttribute('placeholder',t.comment+'…');
    var closed=document.querySelector('.esm-comments-shell > .esm-muted');if(closed)closed.textContent=t.closed;
    document.querySelectorAll('[data-comment-count]').forEach(function(el){var n=Number(el.getAttribute('data-comment-count'))||0;var count=new Intl.NumberFormat(lang==='fa'?'fa-IR':lang==='ar'?'ar-SA':'en-US').format(n);el.textContent=lang==='en'?(count+(n===1?' review':' reviews')):lang==='ar'?(count+' مراجعة'):(count+' دیدگاه');});
    document.querySelectorAll('[data-rating-value]').forEach(function(el){var n=el.getAttribute('data-rating-value');el.textContent=lang==='en'?(n+' of 5 stars'):lang==='ar'?(n+' من 5 نجوم'):(n+' از ۵ ستاره');});
    document.querySelectorAll('.nav-previous a').forEach(function(el){el.textContent=lang==='en'?'Older reviews':lang==='ar'?'المراجعات الأقدم':'نظرهای قدیمی‌تر';});
    document.querySelectorAll('.nav-next a').forEach(function(el){el.textContent=lang==='en'?'Newer reviews':lang==='ar'?'المراجعات الأحدث':'نظرهای جدیدتر';});
  }

  function applySettings() {
    var root = document.documentElement;
    var isDark = state.theme === 'dark' || (state.theme === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.lang = state.lang;
    root.dir = state.lang === 'en' ? 'ltr' : 'rtl';
    document.body && document.body.setAttribute('dir', root.dir);
    var siteAppearance = (window.ESMAIRO_WP && window.ESMAIRO_WP.appearance) || {};
    if (siteAppearance.active) isDark = siteAppearance.mode === 'dark';
    root.classList.toggle('dark', isDark);
    root.dataset.density = state.compact ? 'compact' : 'comfortable';
    root.dataset.anim = state.animations ? 'on' : 'off';
    root.style.setProperty('--fs', (16 * (0.6 + (state.fontScale / 100) * 0.8)).toFixed(2) + 'px');
    root.style.setProperty('--glass-blur', (state.glassBlur * 0.4).toFixed(1) + 'px');
    root.style.setProperty('--glass-alpha', Math.max(0.08, state.glassOpacity / 100).toFixed(2));
    root.style.setProperty('--radius', ((state.radius / 100) * 32).toFixed(1) + 'px');
    root.style.setProperty('--radius-sm', ((state.radius / 100) * 20).toFixed(1) + 'px');
    root.style.setProperty('--hue', String(Math.round(180 + state.hue * 0.6)));
    root.style.setProperty('--page-max', state.width === 'full' ? '100%' : '1180px');
    root.style.setProperty('--font-body', '"Estedad", system-ui, -apple-system, sans-serif');
    if (siteAppearance.active) {
      root.style.setProperty('--fs', siteAppearance.fontSize + 'px');
      root.style.setProperty('--radius', siteAppearance.radius + 'px');
      root.style.setProperty('--radius-sm', Math.max(6, siteAppearance.radius * 0.75) + 'px');
      root.style.setProperty('--hue', String(siteAppearance.hue));
      root.style.setProperty('--esm-accent', siteAppearance.accent);
      root.style.setProperty('--page-max', siteAppearance.pageWidth + 'px');
      root.style.setProperty('--bg-1', isDark ? siteAppearance.backgroundDark : siteAppearance.background);
    }
    applyTranslations();
    renderClock();
  }

  function resolveLocale() {
    var cal = state.calendar;
    if (cal === 'auto') {
      cal = state.lang === 'ar' ? 'islamic-umalqura' : state.lang === 'en' ? 'gregory' : 'persian';
    }
    var base = state.lang === 'ar' ? 'ar-SA' : state.lang === 'en' ? 'en-US' : 'fa-IR';
    return base + '-u-ca-' + cal;
  }

  function renderClock() {
    var nodes = document.querySelectorAll('[data-esm-clock]');
    if (!nodes.length) return;
    nodes.forEach(function (el) { el.style.display = state.showClock ? '' : 'none'; });
    if (!state.showClock) return;
    var now = new Date();
    var loc = resolveLocale();
    var time = new Intl.DateTimeFormat(loc, { hour: '2-digit', minute: '2-digit' }).format(now);
    var date = new Intl.DateTimeFormat(loc, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(now);
    nodes.forEach(function (el) { el.textContent = time + ' · ' + date; });
  }

  function tx(obj) {
    if (!obj) return '';
    return obj[state.lang] || obj.fa || obj.en || '';
  }

  function tplTitle(tpl) {
    if (tpl.localizedName) return tx(tpl.localizedName);
    return tpl.name;
  }

  function priceAfterDiscount(tpl, currency) {
    var field = currency === 'toman' ? 'priceToman' : 'price';
    var base = Number(tpl[field]) || 0;
    var percent = Math.min(80, Math.max(0, Number(tpl.discountPercent) || 0));
    return Math.round(base * (100 - percent) / 100);
  }

  function formatBasePrice(tpl) {
    var nbsp = '\u00A0';
    if (state.lang === 'fa') return new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(Number(tpl.priceToman) || 0) + nbsp + 'تومان';
    var loc = state.lang === 'ar' ? 'ar-SA' : 'en-US';
    return new Intl.NumberFormat(loc, { maximumFractionDigits: 0 }).format(Number(tpl.price) || 0) + nbsp + 'USDT';
  }

  function formatPrice(tpl) {
    var nbsp = '\u00A0';
    if (state.lang === 'fa') {
      return new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(priceAfterDiscount(tpl, 'toman')) + nbsp + 'تومان';
    }
    var loc = state.lang === 'ar' ? 'ar-SA' : 'en-US';
    return new Intl.NumberFormat(loc, { maximumFractionDigits: 0 }).format(priceAfterDiscount(tpl, 'usdt')) + nbsp + 'USDT';
  }

  function priceMarkup(tpl, formatted) {
    var percent = Math.min(80, Math.max(0, Number(tpl.discountPercent) || 0));
    if (!percent) return escapeHtml(formatted);
    var field = state.lang === 'fa' ? 'priceToman' : 'price';
    var loc = state.lang === 'fa' ? 'fa-IR' : (state.lang === 'ar' ? 'ar-SA' : 'en-US');
    var currency = state.lang === 'fa' ? 'تومان' : 'USDT';
    var original = new Intl.NumberFormat(loc, { maximumFractionDigits: 0 }).format(Number(tpl[field]) || 0) + '\u00A0' + currency;
    return '<span class="esm-sale-price">' + escapeHtml(formatted) + '</span><del class="esm-original-price">' + escapeHtml(original) + '</del><span class="esm-sale-badge">−' + escapeHtml(String(percent)) + '%</span>';
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function syncSettingsInputs() {
    var drawer = document.getElementById('esm-settings-drawer');
    if (!drawer) return;
    Object.keys(DEFAULTS).forEach(function (k) {
      var input = drawer.querySelector('[data-esm-setting="' + k + '"]');
      if (!input) return;
      if (input.type === 'checkbox') input.checked = Boolean(state[k]);
      else input.value = String(state[k]);
    });
    document.querySelectorAll('[data-esm-pick-lang]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-esm-pick-lang') === state.lang);
    });
  }

  // ---------------- Storefront Renderer ----------------
  var wp = window.ESMAIRO_WP || {};
  var catalog = wp.catalog || { groups: [], categories: [], templates: [], apps: [] };
  var isAdmin = Boolean(wp.isAdmin);
  var homeUrl = wp.homeUrl || '/';
  var imageBase = wp.imageBase || '';
  var adminPostUrl = wp.adminPostUrl || '';

  var catMap = {};
  (catalog.categories || []).forEach(function (c) { catMap[c.key] = c; });

  var activeGroup = null;
  var catalogFilter = wp.cat || 'all';
  var catalogQuery = '';
  var catalogLimit = 24;

  function pageUrl(page, cat) {
    var sep = homeUrl.indexOf('?') > -1 ? '&' : '?';
    var url = homeUrl + sep + 'esmairo_page=' + encodeURIComponent(page);
    if (cat && cat !== 'all') url += '&cat=' + encodeURIComponent(cat);
    return url;
  }

  function downloadLink(slug) {
    if (isAdmin && adminPostUrl) {
      return adminPostUrl + '?action=esmairo_download_template&slug=' + encodeURIComponent(slug);
    }
    return homeUrl + (homeUrl.indexOf('?') > -1 ? '&' : '?') + 'esmairo_download=' + encodeURIComponent(slug);
  }

  function thumbFor(tpl) {
    var c = catMap[tpl.category];
    var imgs = (c && c.images && c.images.length) ? c.images : [];
    if (!imgs.length) return '';
    var sum = 0;
    for (var i = 0; i < tpl.slug.length; i++) sum += tpl.slug.charCodeAt(i);
    return imgs[sum % imgs.length];
  }

  function localPreviewFor(category) {
    var map = {
      medical: 'clinic-reception.jpg', salon: 'clinic-reception.jpg',
      restaurant: 'gourmet-dining.jpg', ash: 'gourmet-dining.jpg', fastfood: 'gourmet-dining.jpg',
      greengrocer: 'gourmet-dining.jpg', protein: 'gourmet-dining.jpg', herbal: 'gourmet-dining.jpg', supermarket: 'gourmet-dining.jpg',
      fashion: 'fashion-boutique.jpg', shoes: 'fashion-boutique.jpg', store: 'fashion-boutique.jpg'
    };
    return imageBase + (map[category] || 'coworking-office.jpg');
  }

  function templateCardHtml(tpl) {
    var c = catMap[tpl.category];
    var img = thumbFor(tpl);
    var pr = formatPrice(tpl);
    var inCart = cart.indexOf(tpl.slug) > -1;
    var labels = {
      preview: state.lang === 'en' ? 'Preview' : state.lang === 'ar' ? 'معاينة' : 'پیش‌نمایش',
      add: state.lang === 'en' ? 'Add to cart' : state.lang === 'ar' ? 'أضف للسلة' : 'افزودن به سبد',
      inCart: state.lang === 'en' ? '✓ In cart' : state.lang === 'ar' ? '✓ في السلة' : '✓ در سبد',
      dl: state.lang === 'en' ? '⬇ Free ZIP (Admin)' : state.lang === 'ar' ? '⬇ تحميل مجاني' : '⬇ دانلود رایگان (ادمین)'
    };

    var actionBtn = isAdmin
      ? '<a class="esm-btn esm-btn-sm" href="' + escapeHtml(downloadLink(tpl.slug)) + '">' + labels.dl + '</a>'
      : '<button type="button" class="esm-btn esm-btn-sm ' + (inCart ? 'esm-btn-ghost' : '') + '" data-esm-add-cart="' + escapeHtml(tpl.slug) + '">'
          + (inCart ? labels.inCart : labels.add) + '</button>';

    var productUrl = tpl.permalink || (homeUrl + (homeUrl.indexOf('?') > -1 ? '&' : '?') + 'esmairo_page=template&slug=' + encodeURIComponent(tpl.slug));
    img = tpl.previewImage || img;
    return '<article class="esm-glass esm-card">'
      + '<div class="esm-tpl-thumb">'
      + (img ? '<a href="' + escapeHtml(productUrl) + '"><img src="' + escapeHtml(img) + '" alt="' + escapeHtml(tplTitle(tpl)) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + escapeHtml(localPreviewFor(tpl.category)) + '\';"></a>' : '')
      + '<span class="esm-tpl-tag">' + escapeHtml(c ? tx(c.label) : tpl.category) + '</span>'
      + '</div>'
      + '<div><h3 style="margin:0;font-size:.98rem;font-weight:800"><a href="' + escapeHtml(productUrl) + '">' + escapeHtml(tplTitle(tpl)) + '</a></h3>'
      + '<small class="esm-version">ESMAIRO v' + escapeHtml(tpl.version || '2.2.12') + '</small>'
      + '<small class="esm-product-tagline esm-muted">' + escapeHtml(tx(tpl.tagline)) + '</small>'
      + '<p class="esm-muted" style="margin:.25rem 0 0;font-size:.8rem;line-height:1.6">' + escapeHtml(tx(tpl.desc)) + '</p></div>'
      + '<div class="esm-card-foot">'
      + '<span class="esm-price esm-accent esm-price-display">' + priceMarkup(tpl, pr) + '</span>'
      + '<div style="display:flex;gap:.35rem;flex-wrap:wrap">'
      + '<a class="esm-btn esm-btn-sm esm-btn-ghost" href="' + escapeHtml(productUrl) + '">' + (state.lang === 'en' ? 'Details' : state.lang === 'ar' ? 'التفاصيل' : 'جزئیات') + '</a>'
      + '<button type="button" class="esm-btn esm-btn-sm esm-btn-ghost" data-esm-preview="' + escapeHtml(tpl.slug) + '">' + labels.preview + '</button>'
      + actionBtn
      + '</div></div></article>';
  }

  function renderFeaturedHome() {
    var box = document.getElementById('esm-featured-grid');
    if (!box) return;
    var all = catalog.templates || [];
    var featured = all.filter(function (t) { return t.featured; });
    var latest = all.filter(function (t) { return !t.featured; });
    box.innerHTML = featured.concat(latest).slice(0, 6).map(templateCardHtml).join('');
    localizePageNumbers();
  }

  function renderCatalogPage() {
    var grid = document.getElementById('esm-catalog-grid');
    if (!grid) return;

    var titleEl = document.getElementById('esm-cat-page-title');
    var subEl = document.getElementById('esm-cat-page-sub');
    var activeCatObj = catalogFilter !== 'all' ? catMap[catalogFilter] : null;
    if (titleEl) {
      if (activeCatObj) {
        titleEl.textContent = state.lang === 'fa' ? ('اسمایرو ' + activeCatObj.label.fa)
          : state.lang === 'ar' ? ('إسمايرو ' + activeCatObj.label.ar)
          : ('ESMAIRO ' + activeCatObj.short);
      } else {
        titleEl.textContent = tr('readyTemplatesTitle');
      }
    }
    if (subEl) {
      subEl.textContent = activeCatObj ? tx(activeCatObj.intro) : tr('readyTemplatesSub');
    }

    var q = catalogQuery.trim().toLowerCase();
    var filtered = (catalog.templates || []).filter(function (tpl) {
      if (catalogFilter !== 'all' && tpl.category !== catalogFilter) return false;
      if (!q) return true;
      var ln = tpl.localizedName || {};
      return tpl.name.toLowerCase().indexOf(q) > -1
        || (ln.fa && ln.fa.indexOf(q) > -1)
        || (ln.ar && ln.ar.indexOf(q) > -1)
        || (ln.en && ln.en.toLowerCase().indexOf(q) > -1)
        || tx(tpl.variant).toLowerCase().indexOf(q) > -1;
    });

    var shown = filtered.slice(0, catalogLimit);
    grid.innerHTML = shown.map(templateCardHtml).join('') || '<p class="esm-muted">' + escapeHtml(tr('noResults')) + '</p>';

    var installBtn = document.getElementById('esm-load-more');
    if (installBtn) {
      installBtn.style.display = filtered.length > catalogLimit ? '' : 'none';
      installBtn.textContent = tr('loadMore') + ' (' + (filtered.length - catalogLimit) + ')';
    }
    localizePageNumbers();
  }

  function renderExplorer() {
    var box = document.getElementById('esm-category-explorer');
    if (!box) return;
    var groups = catalog.groups || [];
    var tplWord = tr('statTemplates');

    if (!activeGroup) {
      box.innerHTML = '<div class="esm-grid-5">' + groups.map(function (g) {
        var total = (catalog.templates || []).filter(function (t) { return g.children.indexOf(t.category) > -1; }).length;
        return '<button type="button" class="esm-glass esm-card" style="text-align:start;cursor:pointer" data-esm-open-group="' + escapeHtml(g.key) + '">'
          + '<div style="display:flex;align-items:center;justify-content:space-between;gap:.5rem">'
          + '<span class="esm-cat-tile" style="background:linear-gradient(135deg,' + g.gradient[0] + ',' + g.gradient[1] + ')">◆</span>'
          + '<span class="esm-pill">' + total + ' ' + escapeHtml(tplWord) + '</span></div>'
          + '<strong style="font-size:1rem">' + escapeHtml(tx(g.label)) + '</strong>'
          + '<span class="esm-muted" style="font-size:.78rem">' + escapeHtml(tx(g.intro)) + '</span>'
          + '</button>';
      }).join('') + '</div>';
      return;
    }

    var grp = groups.find(function (g) { return g.key === activeGroup; });
    if (!grp) { activeGroup = null; renderExplorer(); return; }

    var bc = '<div class="esm-breadcrumb">'
      + '<button type="button" class="esm-btn esm-btn-sm esm-btn-ghost" data-esm-open-group="">' + escapeHtml(tr('backCategories')) + '</button>'
      + '<span class="esm-muted">/</span>'
      + '<span style="display:inline-flex;align-items:center;gap:.45rem;font-weight:800">'
      + '<span class="esm-cat-tile esm-cat-tile-sm" style="background:linear-gradient(135deg,' + grp.gradient[0] + ',' + grp.gradient[1] + ')">◆</span>'
      + escapeHtml(tx(grp.label)) + '</span></div>';

    var cards = grp.children.map(function (ck) {
      var c = catMap[ck];
      if (!c) return '';
      var cnt = (catalog.templates || []).filter(function (t) { return t.category === ck; }).length;
      var href = pageUrl('templates', ck);
      return '<a href="' + escapeHtml(href) + '" class="esm-glass esm-card" style="text-align:start">'
        + '<div style="display:flex;align-items:center;justify-content:space-between">'
        + '<span class="esm-cat-tile" style="background:linear-gradient(135deg,' + grp.gradient[0] + ',' + grp.gradient[1] + ')">' + escapeHtml(c.short.slice(0, 2).toUpperCase()) + '</span>'
        + '<span class="esm-pill">' + cnt + ' ' + escapeHtml(tplWord) + '</span></div>'
        + '<strong style="font-size:1rem">' + escapeHtml(tx(c.label)) + '</strong>'
        + '<span class="esm-muted" style="font-size:.78rem">' + escapeHtml(tx(c.intro)) + '</span>'
        + '<span class="esm-accent" style="margin-top:auto;font-size:.78rem;font-weight:700">' + escapeHtml(tr('viewTemplatesArrow')) + '</span>'
        + '</a>';
    }).join('');
    box.innerHTML = bc + '<div class="esm-grid-4">' + cards + '</div>';
  }

  function renderCart() {
    var badge = document.querySelector('[data-esm-cart-badge]');
    if (badge) {
      badge.textContent = String(cart.length);
      badge.style.display = cart.length ? 'inline-flex' : 'none';
    }
    var list = document.getElementById('esm-cart-items');
    var foot = document.getElementById('esm-cart-footer');
    if (!list || !foot) return;

    var items = cart.map(function (slug) {
      return (catalog.templates || []).find(function (t) { return t.slug === slug; });
    }).filter(Boolean);

    if (!items.length) {
      list.innerHTML = '<p class="esm-muted" style="text-align:center;padding:2rem 0">' + escapeHtml(tr('cartEmpty')) + '</p>';
      foot.style.display = 'none';
      return;
    }

    list.innerHTML = items.map(function (tpl) {
      return '<div class="esm-surface" style="padding:.75rem;display:flex;align-items:center;justify-content:space-between;gap:.6rem">'
        + '<div style="min-width:0"><strong style="display:block;font-size:.86rem">' + escapeHtml(tplTitle(tpl)) + '</strong>'
        + '<span class="esm-accent esm-nowrap" style="font-size:.82rem;font-weight:800">' + escapeHtml(formatPrice(tpl)) + '</span></div>'
        + '<button type="button" class="esm-icon-btn" data-esm-remove-cart="' + escapeHtml(tpl.slug) + '" aria-label="Remove">✕</button>'
        + '</div>';
    }).join('');

    var totalUsdt = items.reduce(function (s, t) { return s + priceAfterDiscount(t, 'usdt'); }, 0);
    var totalToman = items.reduce(function (s, t) { return s + priceAfterDiscount(t, 'toman'); }, 0);
    var totalEl = document.getElementById('esm-cart-total');
    if (totalEl) totalEl.textContent = formatPrice({ price: totalUsdt, priceToman: totalToman });
    foot.style.display = '';
  }

  function openPreview(slug) {
    var tpl = (catalog.templates || []).find(function (t) { return t.slug === slug; });
    var modal = document.getElementById('esm-preview-modal');
    var body = document.getElementById('esm-preview-body');
    var title = document.getElementById('esm-preview-title');
    if (!tpl || !modal || !body) return;

    var img = thumbFor(tpl);
    if (title) title.textContent = tplTitle(tpl);

    var pLang = state.lang;
    var pDark = tpl.tone === 'deep';
    var pDir = pLang === 'en' ? 'ltr' : 'rtl';

    function draw() {
      var bg = pDark ? 'hsl(' + tpl.hue + ' 32% 8%)' : 'hsl(' + tpl.hue + ' 45% 97%)';
      var card = pDark ? 'hsl(' + tpl.hue + ' 26% 13%)' : '#ffffff';
      var text = pDark ? '#eef4fb' : '#0a1c2d';
      var acc = 'hsl(' + tpl.hue + ' ' + tpl.sat + '% ' + (pDark ? '62%' : '46%') + ')';
      var locTitle = (tpl.localizedName && tpl.localizedName[pLang]) || tpl.name;
      var dlText = state.lang === 'en' ? '⬇ Free ZIP (Admin)' : state.lang === 'ar' ? '⬇ تحميل مجاني (مدير)' : '⬇ دانلود رایگان ZIP (ادمین)';
      var addText = state.lang === 'en' ? 'Add to cart' : state.lang === 'ar' ? 'أضف للسلة' : 'افزودن به سبد';

      var actionHtml = isAdmin
        ? '<a class="esm-btn" href="' + escapeHtml(downloadLink(tpl.slug)) + '">' + dlText + '</a>'
        : '<button type="button" class="esm-btn" data-esm-add-cart="' + escapeHtml(tpl.slug) + '">' + addText + ' · ' + escapeHtml(formatPrice(tpl)) + '</button>';

      body.innerHTML =
        '<div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:.75rem;align-items:center">'
        + '<button type="button" class="esm-btn esm-btn-sm ' + (pLang === 'fa' ? '' : 'esm-btn-ghost') + '" data-pv-lang="fa">فارسی</button>'
        + '<button type="button" class="esm-btn esm-btn-sm ' + (pLang === 'ar' ? '' : 'esm-btn-ghost') + '" data-pv-lang="ar">العربية</button>'
        + '<button type="button" class="esm-btn esm-btn-sm ' + (pLang === 'en' ? '' : 'esm-btn-ghost') + '" data-pv-lang="en">English</button>'
        + '<button type="button" class="esm-btn esm-btn-sm esm-btn-ghost" data-pv-theme="toggle">' + (pDark ? '☀ ' + tr('optLight') : '🌙 ' + tr('optDark')) + '</button>'
        + '<button type="button" class="esm-btn esm-btn-sm esm-btn-ghost" data-pv-dir="toggle">' + pDir.toUpperCase() + '</button>'
        + '<span style="margin-inline-start:auto">' + actionHtml + '</span>'
        + '</div>'
        + '<div dir="' + pDir + '" style="border-radius:14px;overflow:hidden;border:1px solid var(--line);background:' + bg + ';color:' + text + '">'
        + '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 18px;background:' + card + ';border-bottom:1px solid rgba(128,150,180,.2)">'
        + '<strong>' + escapeHtml(locTitle) + '</strong>'
        + '<span style="background:' + acc + ';color:#fff;padding:5px 14px;border-radius:999px;font-size:12px;font-weight:700">' + escapeHtml(formatPrice(tpl)) + '</span>'
        + '</div>'
        + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;align-items:center;padding:24px">'
        + '<div><h3 style="margin:0 0 8px;font-size:22px">' + escapeHtml(tpl.variant[pLang] || locTitle) + '</h3>'
        + '<p style="opacity:.82;font-size:13px;line-height:1.8">' + escapeHtml(tpl.desc[pLang] || '') + '</p>'
        + '<span style="display:inline-block;margin-top:8px;background:' + acc + ';color:#fff;padding:8px 18px;border-radius:999px;font-size:13px;font-weight:700">' + escapeHtml(locTitle) + '</span></div>'
        + (img ? '<img src="' + escapeHtml(img) + '" style="width:100%;height:220px;object-fit:cover;border-radius:14px" alt="">' : '')
        + '</div></div>';
    }

    draw();
    modal.classList.add('open');

    body.onclick = function (ev) {
      var t = ev.target;
      if (!t || !t.getAttribute) return;
      var pl = t.getAttribute('data-pv-lang');
      if (pl) { pLang = pl; pDir = pl === 'en' ? 'ltr' : 'rtl'; draw(); return; }
      if (t.getAttribute('data-pv-theme')) { pDark = !pDark; draw(); return; }
      if (t.getAttribute('data-pv-dir')) { pDir = pDir === 'rtl' ? 'ltr' : 'rtl'; draw(); return; }
    };
  }

  function submitEmailForm(form, includeCart) {
    var input = form.querySelector('input[type="email"]');
    var hp = form.querySelector('input[name="website"]');
    var out = form.querySelector('[data-esm-email-status]');
    var btn = form.querySelector('button[type="submit"]');
    if (!input || !wp.ajaxUrl) return;

    if (btn) btn.disabled = true;
    if (out) { out.className = 'esm-alert'; out.textContent = tr('sending'); out.style.display = 'block'; }

    var fd = new FormData();
    fd.append('action', 'esmairo_send_email');
    fd.append('nonce', wp.emailNonce || '');
    fd.append('email', input.value.trim());
    fd.append('website', hp ? hp.value : '');
    if (includeCart) fd.append('slugs', cart.join(','));

    fetch(wp.ajaxUrl, { method: 'POST', body: fd, credentials: 'same-origin' })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
      .then(function (res) {
        if (res.ok && res.data && res.data.success) {
          if (out) { out.className = 'esm-alert esm-alert-ok'; out.textContent = tr('sentOk'); }
          input.value = '';
          if (includeCart) { cart = []; saveCart(); renderCart(); renderFeaturedHome(); renderCatalogPage(); }
        } else if (out) {
          out.className = 'esm-alert esm-alert-err';
          out.textContent = (res.data && res.data.data && res.data.data.message) || tr('sentFail');
        }
      })
      .catch(function () {
        if (out) { out.className = 'esm-alert esm-alert-err'; out.textContent = tr('sentFail'); }
      })
      .finally(function () { if (btn) btn.disabled = false; });
  }

  function setActiveHeaderTab(tabName) {
    document.querySelectorAll('[data-esm-tab]').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-esm-tab') === tabName);
    });
  }

  function applyRandomScrollPalette() {
    function randomVibrantColor() {
      var hue = Math.floor(Math.random() * 360);
      var saturation = 74 + Math.floor(Math.random() * 25);
      var lightness = 44 + Math.floor(Math.random() * 22);
      return { css: 'hsl(' + hue + ' ' + saturation + '% ' + lightness + '%)', hue: hue };
    }
    var root = document.documentElement;
    var colors = Array.from({ length: 6 }, randomVibrantColor);
    var gradient = 'linear-gradient(100deg,' + colors.map(function (color, index) {
      return color.css + ' ' + Math.round(index * 100 / (colors.length - 1)) + '%';
    }).join(',') + ')';
    root.style.setProperty('--esm-scroll-gradient', gradient);
    root.style.setProperty('--esm-scroll-hue', String(colors[0].hue));
    root.style.setProperty('--esm-scrollbar-color', randomVibrantColor().css);
  }

  applyRandomScrollPalette();

  document.addEventListener('DOMContentLoaded', function () {
    applySettings();
    syncSettingsInputs();
    renderFeaturedHome();
    renderExplorer();
    renderCatalogPage();
    renderCart();
    setInterval(renderClock, 1000);

    var settingsDrawer = document.getElementById('esm-settings-drawer');
    var cartDrawer = document.getElementById('esm-cart-drawer');
    var previewModal = document.getElementById('esm-preview-modal');
    var megaProducts = document.getElementById('esm-mega-products');
    var megaCategories = document.getElementById('esm-mega-categories');
    var langMenu = document.getElementById('esm-lang-menu');
    var searchPanel = document.querySelector('[data-esm-search-panel]');
    var scrollProgress = document.querySelector('[data-esm-scroll-progress]');
    var scrollProgressFill = document.querySelector('[data-esm-scroll-progress-fill]');
    var scrollTopButton = document.querySelector('[data-esm-scroll-top]');
    var scrollTopRing = document.querySelector('[data-esm-scroll-top-ring]');
    var scrollUpdateQueued = false;

    function updateScrollChrome() {
      if (scrollUpdateQueued) return;
      scrollUpdateQueued = true;
      window.requestAnimationFrame(function () {
        scrollUpdateQueued = false;
        var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        var progress = maxScroll > 0 ? Math.max(0, Math.min(1, scrollTop / maxScroll)) : 0;
        var percentage = Math.round(progress * 100);
        if (scrollProgressFill) scrollProgressFill.style.width = percentage + '%';
        if (scrollProgress) scrollProgress.setAttribute('aria-valuenow', String(percentage));
        if (scrollTopRing) scrollTopRing.style.strokeDashoffset = String(150.8 * (1 - progress));
        if (scrollTopButton) scrollTopButton.hidden = scrollTop < 280;
      });
    }

    window.addEventListener('scroll', updateScrollChrome, { passive: true });
    window.addEventListener('resize', updateScrollChrome);
    updateScrollChrome();

    function closeMegas() {
      if (megaProducts) megaProducts.classList.remove('open');
      if (megaCategories) megaCategories.classList.remove('open');
      document.querySelectorAll('[data-esm-mega-toggle]').forEach(function (toggle) { toggle.setAttribute('aria-expanded', 'false'); });
      var installMenu = document.querySelector('[data-esm-install-menu]');
      if (installMenu) installMenu.hidden = true;
      var installToggle = document.querySelector('[data-esm-install-toggle]');
      if (installToggle) installToggle.setAttribute('aria-expanded', 'false');
    }

    function closeMobileMenu(restoreFocus) {
      var mobileMenu = document.querySelector('[data-esm-mobile-menu]');
      var backdrop = document.querySelector('[data-esm-mobile-backdrop]');
      var mobileToggle = document.querySelector('[data-esm-mobile-toggle]');
      if (mobileMenu) {
        mobileMenu.classList.remove('open');
        mobileMenu.querySelectorAll('[data-esm-mobile-submenu]').forEach(function (submenu) { submenu.hidden = true; });
        mobileMenu.querySelectorAll('[data-esm-mobile-submenu-toggle]').forEach(function (toggle) { toggle.setAttribute('aria-expanded', 'false'); });
      }
      if (backdrop) backdrop.classList.remove('open');
      document.documentElement.classList.remove('esm-mobile-menu-lock');
      if (mobileToggle) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        if (restoreFocus) mobileToggle.focus();
      }
    }

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (searchPanel && !searchPanel.hidden) {
        searchPanel.hidden = true;
        var toggle = document.querySelector('[data-esm-search-toggle]');
        if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
      }
      var installMenu = document.querySelector('[data-esm-install-menu]');
      if (installMenu && !installMenu.hidden) {
        installMenu.hidden = true;
        var installToggle = document.querySelector('[data-esm-install-toggle]');
        if (installToggle) { installToggle.setAttribute('aria-expanded', 'false'); installToggle.focus(); }
      }
      closeMegas();
      var mobileMenu = document.querySelector('[data-esm-mobile-menu]');
      if (mobileMenu && mobileMenu.classList.contains('open')) closeMobileMenu(true);
    });

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;

      var scrollTopTrigger = t.closest('[data-esm-scroll-top]');
      if (scrollTopTrigger) {
        var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }

      var searchToggle = t.closest('[data-esm-search-toggle]');
      if (searchToggle && searchPanel) {
        var searchWillOpen = searchPanel.hidden;
        searchPanel.hidden = !searchWillOpen;
        searchToggle.setAttribute('aria-expanded', searchWillOpen ? 'true' : 'false');
        closeMegas();
        if (searchWillOpen) { var searchInput = searchPanel.querySelector('input[type="search"]'); if (searchInput) searchInput.focus(); }
        return;
      }
      if (searchPanel && !searchPanel.contains(t) && !t.closest('[data-esm-search-toggle]') && !searchPanel.hidden) {
        searchPanel.hidden = true;
        var searchBtn = document.querySelector('[data-esm-search-toggle]');
        if (searchBtn) searchBtn.setAttribute('aria-expanded', 'false');
      }

      var installToggle = t.closest('[data-esm-install-toggle]');
      var installMenu = document.querySelector('[data-esm-install-menu]');
      if (installToggle && installMenu) {
        var installWillOpen = installMenu.hidden;
        closeMegas();
        installMenu.hidden = !installWillOpen;
        installToggle.setAttribute('aria-expanded', installWillOpen ? 'true' : 'false');
        return;
      }
      if (installMenu && !installMenu.contains(t) && !t.closest('[data-esm-install-toggle]')) {
        installMenu.hidden = true;
        var installBtn = document.querySelector('[data-esm-install-toggle]');
        if (installBtn) installBtn.setAttribute('aria-expanded', 'false');
      }

      var mobileToggle = t.closest('[data-esm-mobile-toggle]');
      var mobileMenu = document.querySelector('[data-esm-mobile-menu]');
      var mobileBackdrop = t.closest('[data-esm-mobile-backdrop]');
      var mobileClose = t.closest('[data-esm-mobile-close]');
      if (mobileToggle) {
        if (mobileMenu && !mobileMenu.classList.contains('open')) {
          mobileMenu.classList.add('open');
          var backdrop = document.querySelector('[data-esm-mobile-backdrop]');
          if (backdrop) backdrop.classList.add('open');
          document.documentElement.classList.add('esm-mobile-menu-lock');
          mobileToggle.setAttribute('aria-expanded', 'true');
          closeMegas();
        } else {
          closeMobileMenu(false);
        }
        return;
      }
      if (mobileBackdrop || mobileClose) { closeMobileMenu(true); return; }

      var mobileSubmenuToggle = t.closest('[data-esm-mobile-submenu-toggle]');
      if (mobileSubmenuToggle && mobileMenu) {
        var submenuName = mobileSubmenuToggle.getAttribute('data-esm-mobile-submenu-toggle');
        var targetSubmenu = mobileMenu.querySelector('[data-esm-mobile-submenu="' + submenuName + '"]');
        if (targetSubmenu) {
          var submenuWillOpen = targetSubmenu.hidden;
          mobileMenu.querySelectorAll('[data-esm-mobile-submenu]').forEach(function (submenu) { submenu.hidden = true; });
          mobileMenu.querySelectorAll('[data-esm-mobile-submenu-toggle]').forEach(function (toggle) { toggle.setAttribute('aria-expanded', 'false'); });
          targetSubmenu.hidden = !submenuWillOpen;
          mobileSubmenuToggle.setAttribute('aria-expanded', submenuWillOpen ? 'true' : 'false');
        }
        return;
      }
      if (mobileMenu && mobileMenu.contains(t) && t.closest('a')) closeMobileMenu(false);

      var megaBtn = t.closest('[data-esm-mega-toggle]');
      if (megaBtn) {
        var which = megaBtn.getAttribute('data-esm-mega-toggle');
        var target = which === 'products' ? megaProducts : megaCategories;
        var willOpen = target && !target.classList.contains('open');
        closeMegas();
        if (willOpen && target) {
          target.classList.add('open');
          megaBtn.setAttribute('aria-expanded', 'true');
          setActiveHeaderTab(which);
        }
        return;
      }

      if (!t.closest('[data-esm-mega-box]') && !t.closest('[data-esm-mega-toggle]')) closeMegas();

      if (t.closest('[data-esm-lang-toggle]')) {
        if (langMenu) langMenu.classList.toggle('open');
        return;
      }
      if (!t.closest('.esm-lang-wrap') && langMenu) langMenu.classList.remove('open');

      var guideChoice = t.closest('[data-install-choice]');
      if (guideChoice) { var choice=guideChoice.getAttribute('data-install-choice'); document.querySelectorAll('[data-install-choice]').forEach(function(b){b.classList.toggle('is-active',b===guideChoice);}); document.querySelectorAll('[data-install-panel]').forEach(function(panel){panel.hidden=panel.getAttribute('data-install-panel')!==choice;}); return; }

      var pickLang = t.closest('[data-esm-pick-lang]');
      if (pickLang) {
        state.lang = pickLang.getAttribute('data-esm-pick-lang');
        saveState();
        applySettings();
        syncSettingsInputs();
        renderFeaturedHome();
        renderExplorer();
        renderCatalogPage();
        renderCart();
        if (langMenu) langMenu.classList.remove('open');
        return;
      }

      if (t.closest('[data-esm-open-settings]')) { if (settingsDrawer) settingsDrawer.classList.add('open'); return; }
      if (t.closest('[data-esm-close-settings]') || t === settingsDrawer) { if (settingsDrawer) settingsDrawer.classList.remove('open'); return; }

      if (t.closest('[data-esm-open-cart]')) { if (cartDrawer) cartDrawer.classList.add('open'); return; }
      if (t.closest('[data-esm-close-cart]') || t === cartDrawer) { if (cartDrawer) cartDrawer.classList.remove('open'); return; }

      if (t.closest('[data-esm-close-preview]') || t === previewModal) { if (previewModal) previewModal.classList.remove('open'); return; }

      if (t.closest('[data-esm-toggle-theme]')) {
        state.theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        saveState(); applySettings(); syncSettingsInputs();
        return;
      }

      if (t.closest('[data-esm-reset-settings]')) {
        state = Object.assign({}, DEFAULTS, { lang: state.lang });
        saveState(); applySettings(); syncSettingsInputs();
        return;
      }

      var presetBtn = t.closest('[data-esm-preset]');
      if (presetBtn) {
        var pn = presetBtn.getAttribute('data-esm-preset');
        if (PRESETS[pn]) { Object.assign(state, PRESETS[pn]); saveState(); applySettings(); syncSettingsInputs(); }
        return;
      }

      var grpBtn = t.closest('[data-esm-open-group]');
      if (grpBtn) {
        activeGroup = grpBtn.getAttribute('data-esm-open-group') || null;
        renderExplorer();
        return;
      }

      var addBtn = t.closest('[data-esm-add-cart]');
      if (addBtn) {
        var slug = addBtn.getAttribute('data-esm-add-cart');
        if (slug && cart.indexOf(slug) === -1) { cart.push(slug); saveCart(); }
        renderCart(); renderFeaturedHome(); renderCatalogPage();
        if (cartDrawer) cartDrawer.classList.add('open');
        return;
      }

      var rmBtn = t.closest('[data-esm-remove-cart]');
      if (rmBtn) {
        var rslug = rmBtn.getAttribute('data-esm-remove-cart');
        cart = cart.filter(function (x) { return x !== rslug; });
        saveCart(); renderCart(); renderFeaturedHome(); renderCatalogPage();
        return;
      }

      var pvBtn = t.closest('[data-esm-preview]');
      if (pvBtn) { openPreview(pvBtn.getAttribute('data-esm-preview')); return; }

      if (t.id === 'esm-load-more') { catalogLimit += 24; renderCatalogPage(); }
    });

    if (settingsDrawer) {
      settingsDrawer.addEventListener('input', function (e) {
        var el = e.target;
        var key = el && el.getAttribute && el.getAttribute('data-esm-setting');
        if (!key) return;
        state[key] = el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
        saveState(); applySettings();
      });
    }

    var searchInput = document.getElementById('esm-catalog-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        catalogQuery = searchInput.value;
        catalogLimit = 24;
        renderCatalogPage();
      });
    }

    var catSelect = document.getElementById('esm-catalog-select');
    if (catSelect) {
      catSelect.addEventListener('change', function () {
        catalogFilter = catSelect.value || 'all';
        catalogLimit = 24;
        renderCatalogPage();
      });
    }

    document.querySelectorAll('[data-esm-email-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        submitEmailForm(form, form.getAttribute('data-esm-email-form') === 'cart');
      });
    });
  });

  applySettings();
})();
