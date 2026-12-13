<?php
/**
 * Self-contained demo registry and importer for ESMAIRO's multi-demo WordPress theme.
 * All product copy and artwork ship in the theme; this module makes no remote requests.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

function esmairo_starter_templates() {
    static $demos = null;
    if ( null !== $demos ) return $demos;
    $demos = array(
        'footwear-studio' => array(
            'layout' => 'footwear', 'asset' => 'footwear.svg', 'palette' => array( 'ink' => '#233b35', 'accent' => '#c56c45', 'paper' => '#f4f0e8' ),
            'locales' => array(
                'en' => array(
                    'name' => 'Footwear Studio', 'eyebrow' => 'FIT FIRST · FOOTWEAR EDIT', 'hero' => 'Every step, considered.', 'intro' => 'A footwear shop organized around fit, materials and the way you move—not a generic product grid.', 'cta' => 'Explore the collections', 'about' => array( 'title' => 'Made for the miles ahead', 'body' => 'Tell the story of the makers you carry, the materials they choose and how each pair is built. Keep fit advice clear and let customers compare everyday, formal and trail footwear.' ), 'special' => array( 'title' => 'A better fit starts here', 'body' => 'Measure both feet while standing and use the longer measurement. Add your own brand-specific conversion chart and fit notes; sizing varies between makers.', 'cards' => array( array( 'title' => 'Measure at day’s end', 'body' => 'Feet naturally expand through the day; measure in the socks you plan to wear.' ), array( 'title' => 'Check the toe room', 'body' => 'Leave comfortable space at the longest toe and check width as well as length.' ), array( 'title' => 'Use each maker’s chart', 'body' => 'Replace this guidance with the exact size chart for every brand in your shop.' ) ) ), 'contact' => array( 'title' => 'Talk fit with us', 'body' => 'Tell us where and how you plan to wear your shoes. We will help you find the right pair.', 'name' => 'Your name', 'email' => 'Email address', 'message' => 'What are you looking for?', 'send' => 'Send a fit question', 'sent' => 'Thanks — your message was sent.' ), 'nav' => array( 'home' => 'Home', 'about' => 'Our approach', 'special' => 'Fit guide', 'contact' => 'Contact' ), 'footer' => 'Considered footwear, selected for the life you lead.', 'sections' => array( array( 'title' => 'Choose your ground', 'cards' => array( array( 'title' => 'Everyday & walking', 'body' => 'Comfort-led shapes, breathable uppers and cushioning for long days.' ), array( 'title' => 'Formal & leather', 'body' => 'Carefully finished pairs, leather notes and honest break-in guidance.' ), array( 'title' => 'Trail & outdoor', 'body' => 'Grip, support and weather details for routes beyond the pavement.' ) ) ), array( 'title' => 'Details worth knowing', 'cards' => array( array( 'title' => 'Materials', 'body' => 'Explain upper, lining and outsole construction for each product.' ), array( 'title' => 'Care', 'body' => 'Give practical cleaning and storage notes for leather and textiles.' ), array( 'title' => 'Delivery & returns', 'body' => 'Publish your real shipping, exchange and return terms here.' ) ) ) ) ),
                'fa' => array(
                    'name' => 'استودیو کفش', 'eyebrow' => 'انتخاب آگاهانه · فروشگاه کفش', 'hero' => 'هر قدم، انتخابی سنجیده.', 'intro' => 'فروشگاه کفشی بر پایهٔ اندازهٔ مناسب، جنس ساخت و نوع استفاده؛ نه یک شبکهٔ کالای عمومی.', 'cta' => 'دیدن مجموعه‌ها', 'about' => array( 'title' => 'برای مسیر پیش رو', 'body' => 'از سازندگان، جنس مواد و شیوهٔ ساخت هر جفت بگویید. راهنمای اندازه را روشن بنویسید و کفش روزمره، رسمی و مسیر را از هم جدا کنید.' ), 'special' => array( 'title' => 'اندازهٔ مناسب از اینجا شروع می‌شود', 'body' => 'هر دو پا را در حالت ایستاده اندازه بگیرید و اندازهٔ پای بزرگ‌تر را مبنا قرار دهید. جدول تبدیل مخصوص برندها را اضافه کنید؛ اندازه‌ها میان سازندگان یکسان نیست.', 'cards' => array( array( 'title' => 'پایان روز اندازه بگیرید', 'body' => 'پا در طول روز کمی تغییر اندازه می‌دهد؛ با جورابی اندازه بگیرید که می‌پوشید.' ), array( 'title' => 'فضای پنجه را بررسی کنید', 'body' => 'برای بلندترین انگشت فضای راحت در نظر بگیرید و عرض کفش را هم بسنجید.' ), array( 'title' => 'جدول هر سازنده را ببینید', 'body' => 'جدول دقیق اندازهٔ هر برند فروشگاه را اینجا جایگزین کنید.' ) ) ), 'contact' => array( 'title' => 'برای انتخاب اندازه بپرسید', 'body' => 'بگویید کفش را کجا و چگونه استفاده می‌کنید تا برای انتخاب جفت مناسب راهنمایی‌تان کنیم.', 'name' => 'نام شما', 'email' => 'نشانی ایمیل', 'message' => 'دنبال چه کفشی هستید؟', 'send' => 'ارسال پرسش اندازه', 'sent' => 'سپاس؛ پیام شما ارسال شد.' ), 'nav' => array( 'home' => 'خانه', 'about' => 'روش انتخاب ما', 'special' => 'راهنمای اندازه', 'contact' => 'تماس' ), 'footer' => 'کفش‌هایی سنجیده برای مسیر زندگی شما.', 'sections' => array( array( 'title' => 'مسیر خود را انتخاب کنید', 'cards' => array( array( 'title' => 'روزمره و پیاده‌روی', 'body' => 'فرم راحت، رویهٔ تنفس‌پذیر و کفی مناسب روزهای طولانی.' ), array( 'title' => 'رسمی و چرمی', 'body' => 'پرداخت دقیق، توضیح جنس چرم و راهنمای جا باز کردن کفش.' ), array( 'title' => 'مسیر و فضای باز', 'body' => 'چسبندگی، پشتیبانی پا و نکات استفاده در مسیرهای بیرون شهر.' ) ) ), array( 'title' => 'جزئیاتی که باید بدانید', 'cards' => array( array( 'title' => 'جنس ساخت', 'body' => 'جنس رویه، آستر و زیرهٔ هر محصول را دقیق توضیح دهید.' ), array( 'title' => 'نگهداری', 'body' => 'روش تمیزکردن و نگهداری چرم و پارچه را روشن بنویسید.' ), array( 'title' => 'ارسال و تعویض', 'body' => 'شرایط واقعی ارسال، تعویض و مرجوعی فروشگاه را وارد کنید.' ) ) ) ) ),
                'ar' => array(
                    'name' => 'استوديو الأحذية', 'eyebrow' => 'اختيار مدروس · متجر أحذية', 'hero' => 'كل خطوة، باختيار مدروس.', 'intro' => 'متجر أحذية يرتب الاختيار حسب المقاس والخامات وطريقة الاستخدام، لا كشبكة منتجات عامة.', 'cta' => 'استعرض التشكيلات', 'about' => array( 'title' => 'مصممة للطريق القادم', 'body' => 'عرّف بصنّاع الأحذية وخاماتها وطريقة تصنيعها. وضّح المقاسات وافصل بين الأحذية اليومية والرسمية وأحذية المسارات.' ), 'special' => array( 'title' => 'المقاس المناسب يبدأ هنا', 'body' => 'قِس القدمين أثناء الوقوف واعتمد القياس الأطول. أضف جدول التحويل الخاص بكل علامة؛ فالمقاسات تختلف بين المصنّعين.', 'cards' => array( array( 'title' => 'قِس في نهاية اليوم', 'body' => 'تتغير القدم قليلاً خلال اليوم؛ قِس بالجوارب التي سترتديها.' ), array( 'title' => 'تحقق من مساحة الأصابع', 'body' => 'اترك مساحة مريحة عند أطول إصبع وتحقق من العرض أيضاً.' ), array( 'title' => 'استخدم جدول كل مصنّع', 'body' => 'استبدل هذا الإرشاد بجدول المقاسات الدقيق لكل علامة في متجرك.' ) ) ), 'contact' => array( 'title' => 'اسألنا عن المقاس', 'body' => 'أخبرنا أين وكيف ستستخدم الحذاء لنساعدك في اختيار الزوج المناسب.', 'name' => 'اسمك', 'email' => 'البريد الإلكتروني', 'message' => 'ما الذي تبحث عنه؟', 'send' => 'أرسل سؤال المقاس', 'sent' => 'شكراً — تم إرسال رسالتك.' ), 'nav' => array( 'home' => 'الرئيسية', 'about' => 'منهجنا', 'special' => 'دليل المقاسات', 'contact' => 'اتصل بنا' ), 'footer' => 'أحذية مختارة بعناية لحياتك اليومية.', 'sections' => array( array( 'title' => 'اختر طريقك', 'cards' => array( array( 'title' => 'يومي ومشي', 'body' => 'تصاميم مريحة وخامات تسمح بالتهوية لأيام طويلة.' ), array( 'title' => 'رسمي وجلدي', 'body' => 'تشطيب متقن ومعلومات عن الجلد وإرشادات الاستخدام الأولى.' ), array( 'title' => 'مسارات وهواء طلق', 'body' => 'تماسك ودعم ومعلومات الطقس للطرق خارج المدينة.' ) ) ), array( 'title' => 'تفاصيل تستحق المعرفة', 'cards' => array( array( 'title' => 'الخامات', 'body' => 'اشرح خامة الجزء العلوي والبطانة والنعل لكل منتج.' ), array( 'title' => 'العناية', 'body' => 'قدّم إرشادات عملية لتنظيف الجلد والمنسوجات وتخزينها.' ), array( 'title' => 'التوصيل والاستبدال', 'body' => 'أضف الشروط الفعلية للتوصيل والاستبدال والإرجاع.' ) ) ) ) ),
            ),
        ),
        'atelier-form' => array(
            'layout' => 'fashion', 'asset' => 'fashion.svg', 'palette' => array( 'ink' => '#442821', 'accent' => '#ad644e', 'paper' => '#f5ece7' ),
            'locales' => array(
                'en' => array( 'name' => 'Atelier Form', 'eyebrow' => 'THE NEW WARDROBE', 'hero' => 'Wear what feels like you.', 'intro' => 'A fashion boutique built around considered edits, fabric stories and useful fit notes.', 'cta' => 'Explore the edit', 'about' => array( 'title' => 'A wardrobe with a point of view', 'body' => 'Introduce the labels, makers and materials behind your collection. Explain how pieces fit, how fabrics feel and what makes each edit worth keeping.' ), 'special' => array( 'title' => 'The fabric and fit journal', 'body' => 'Give shoppers useful details before they choose: composition, care, model measurements and the fit of each garment.', 'cards' => array( array( 'title' => 'Know the fabric', 'body' => 'List composition, weight, texture and care instructions per item.' ), array( 'title' => 'Show the fit', 'body' => 'Add garment measurements and model sizing instead of vague labels.' ), array( 'title' => 'Build a capsule', 'body' => 'Group pieces by season, occasion and the way they work together.' ) ) ), 'contact' => array( 'title' => 'Need a second opinion?', 'body' => 'Ask us about fit, fabric or putting a look together. We will get back to you.', 'name' => 'Your name', 'email' => 'Email address', 'message' => 'Tell us what you need', 'send' => 'Ask the atelier', 'sent' => 'Thank you — your note is on its way.' ), 'nav' => array( 'home' => 'Home', 'about' => 'The atelier', 'special' => 'Fabric & fit', 'contact' => 'Contact' ), 'footer' => 'Clothes chosen with care and made to be worn.', 'sections' => array( array( 'title' => 'The current edit', 'cards' => array( array( 'title' => 'Everyday layers', 'body' => 'Easy pieces, thoughtful proportions and fabrics made for repeat wear.' ), array( 'title' => 'Occasion dressing', 'body' => 'A considered selection for evenings, celebrations and work.' ), array( 'title' => 'Objects of lasting wear', 'body' => 'Investment pieces with transparent material and care notes.' ) ) ), array( 'title' => 'Behind the seams', 'cards' => array( array( 'title' => 'Material notes', 'body' => 'Tell the story of the fibers, source and hand-feel.' ), array( 'title' => 'Care instructions', 'body' => 'Help each piece look its best for longer.' ), array( 'title' => 'Returns that make sense', 'body' => 'Explain your real exchange window and garment condition policy.' ) ) ) ) ),
                'fa' => array( 'name' => 'آتلیه فرم', 'eyebrow' => 'کمد لباس تازه', 'hero' => 'لباسی بپوش که شبیه خودت است.', 'intro' => 'بوتیک پوشاک با مجموعه‌های گزیده، داستان پارچه و راهنمای اندازهٔ کاربردی.', 'cta' => 'دیدن مجموعه', 'about' => array( 'title' => 'کمد لباسی با نگاه مشخص', 'body' => 'برندها، سازندگان و جنس‌های مجموعه را معرفی کنید. فرم لباس، حس پارچه و دلیل انتخاب هر قطعه را توضیح دهید.' ), 'special' => array( 'title' => 'دفترچهٔ پارچه و فرم', 'body' => 'پیش از خرید اطلاعات مفید بدهید: ترکیب پارچه، روش نگهداری، اندازه‌های مدل و فرم واقعی هر لباس.', 'cards' => array( array( 'title' => 'جنس پارچه را بشناسید', 'body' => 'ترکیب، ضخامت، بافت و روش نگهداری هر محصول را بنویسید.' ), array( 'title' => 'فرم لباس را نشان دهید', 'body' => 'اندازهٔ لباس و اندازهٔ مدل را جایگزین عنوان‌های مبهم کنید.' ), array( 'title' => 'یک کمد هماهنگ بسازید', 'body' => 'لباس‌ها را بر اساس فصل، موقعیت و امکان ترکیب دسته‌بندی کنید.' ) ) ), 'contact' => array( 'title' => 'برای انتخاب راهنمایی می‌خواهید؟', 'body' => 'دربارهٔ اندازه، جنس یا ترکیب لباس بپرسید؛ پاسخ‌تان می‌دهیم.', 'name' => 'نام شما', 'email' => 'نشانی ایمیل', 'message' => 'چه کمکی نیاز دارید؟', 'send' => 'پرسش از آتلیه', 'sent' => 'سپاس؛ پیام شما ارسال شد.' ), 'nav' => array( 'home' => 'خانه', 'about' => 'آتلیه', 'special' => 'پارچه و اندازه', 'contact' => 'تماس' ), 'footer' => 'لباس‌هایی سنجیده برای پوشیدن و دوست‌داشتن.', 'sections' => array( array( 'title' => 'مجموعهٔ این فصل', 'cards' => array( array( 'title' => 'لایه‌های روزمره', 'body' => 'فرم راحت و پارچه‌هایی برای استفادهٔ مکرر.' ), array( 'title' => 'لباس موقعیت‌های خاص', 'body' => 'انتخابی برای شب، جشن و محل کار.' ), array( 'title' => 'ماندگار در کمد', 'body' => 'قطعه‌های باکیفیت با توضیح روشن جنس و نگهداری.' ) ) ), array( 'title' => 'پشت دوخت‌ها', 'cards' => array( array( 'title' => 'داستان پارچه', 'body' => 'دربارهٔ الیاف، منبع و حس پارچه بگویید.' ), array( 'title' => 'نگهداری لباس', 'body' => 'روش نگهداری را برای عمر بیشتر هر قطعه شرح دهید.' ), array( 'title' => 'تعویض روشن', 'body' => 'مهلت واقعی تعویض و شرایط لباس را توضیح دهید.' ) ) ) ) ),
                'ar' => array( 'name' => 'أتيليه فورم', 'eyebrow' => 'خزانة الموسم الجديد', 'hero' => 'ارتدِ ما يشبهك.', 'intro' => 'بوتيك أزياء يجمع بين اختيارات مدروسة وقصص الأقمشة وإرشادات المقاس المفيدة.', 'cta' => 'استعرض المجموعة', 'about' => array( 'title' => 'خزانة لها وجهة نظر', 'body' => 'عرّف بالعلامات والصنّاع والخامات. اشرح ملاءمة القطع وملمس الأقمشة وما يميز كل اختيار.' ), 'special' => array( 'title' => 'دفتر القماش والملاءمة', 'body' => 'قدّم تفاصيل مفيدة قبل الاختيار: التركيب والعناية وقياسات العارض وملاءمة كل قطعة.', 'cards' => array( array( 'title' => 'اعرف الخامة', 'body' => 'اذكر التركيب والوزن والملمس وتعليمات العناية لكل قطعة.' ), array( 'title' => 'وضّح الملاءمة', 'body' => 'أضف قياسات الملابس والعارض بدل التسميات المبهمة.' ), array( 'title' => 'نسّق خزانة متكاملة', 'body' => 'اجمع القطع حسب الموسم والمناسبة وإمكانية تنسيقها.' ) ) ), 'contact' => array( 'title' => 'تحتاج رأياً آخر؟', 'body' => 'اسألنا عن المقاس أو القماش أو تنسيق الإطلالة وسنجيبك.', 'name' => 'اسمك', 'email' => 'البريد الإلكتروني', 'message' => 'كيف نساعدك؟', 'send' => 'اسأل الأتيليه', 'sent' => 'شكراً — وصلت رسالتك.' ), 'nav' => array( 'home' => 'الرئيسية', 'about' => 'الأتيليه', 'special' => 'الخامة والمقاس', 'contact' => 'اتصل بنا' ), 'footer' => 'ملابس مختارة بعناية لتدوم وتُرتدى.', 'sections' => array( array( 'title' => 'اختيارات الموسم', 'cards' => array( array( 'title' => 'طبقات يومية', 'body' => 'قطع مريحة وخامات مناسبة للاستخدام المتكرر.' ), array( 'title' => 'إطلالة المناسبات', 'body' => 'اختيارات مدروسة للمساء والاحتفالات والعمل.' ), array( 'title' => 'قطع طويلة العمر', 'body' => 'استثمار في خامات جيدة مع معلومات عناية واضحة.' ) ) ), array( 'title' => 'خلف الخياطة', 'cards' => array( array( 'title' => 'ملاحظات الخامة', 'body' => 'اشرح الألياف ومصدرها وملمسها.' ), array( 'title' => 'تعليمات العناية', 'body' => 'ساعد على بقاء القطعة جميلة مدة أطول.' ), array( 'title' => 'استبدال واضح', 'body' => 'أعلن مدة الاستبدال الفعلية وشروط حالة القطعة.' ) ) ) ) ),
            ),
        ),
        'signal-supply' => array(
            'layout' => 'digital', 'asset' => 'digital.svg', 'palette' => array( 'ink' => '#081e31', 'accent' => '#08a6bb', 'paper' => '#eef7f8' ),
            'locales' => array(
                'en' => array( 'name' => 'Signal Supply', 'eyebrow' => 'DEVICES · SPECS · SUPPORT', 'hero' => 'Technology that fits your day.', 'intro' => 'A digital store built for useful comparisons, verified details and support after checkout.', 'cta' => 'Browse the catalogue', 'about' => array( 'title' => 'Good advice is part of the product', 'body' => 'Introduce your team, explain how you verify specifications and tell customers how warranty and after-sales support work.' ), 'special' => array( 'title' => 'Compare before you choose', 'body' => 'Publish the exact model, storage, connectivity, included accessories, warranty source and return terms for every device.', 'cards' => array( array( 'title' => 'Read the specifications', 'body' => 'Keep technical details precise and comparable across models.' ), array( 'title' => 'Check compatibility', 'body' => 'List operating-system, connector and accessory requirements.' ), array( 'title' => 'Know your coverage', 'body' => 'Explain the actual warranty provider and service process.' ) ) ), 'contact' => array( 'title' => 'Ask a product specialist', 'body' => 'Tell us what you need the device to do and we will help compare your options.', 'name' => 'Your name', 'email' => 'Email address', 'message' => 'Which devices are you comparing?', 'send' => 'Ask a specialist', 'sent' => 'Thanks — your question has been sent.' ), 'nav' => array( 'home' => 'Home', 'about' => 'Our standards', 'special' => 'Buying guide', 'contact' => 'Support' ), 'footer' => 'Useful technology, clear specifications, human support.', 'sections' => array( array( 'title' => 'Shop by use', 'cards' => array( array( 'title' => 'Work & study', 'body' => 'Laptops and accessories with the details that matter for daily work.' ), array( 'title' => 'Create & play', 'body' => 'Displays, audio and peripherals organized around real use.' ), array( 'title' => 'Connected home', 'body' => 'Networking and smart devices with compatibility notes.' ) ) ), array( 'title' => 'Support beyond checkout', 'cards' => array( array( 'title' => 'Setup help', 'body' => 'Explain how customers can get started with a new device.' ), array( 'title' => 'Warranty details', 'body' => 'Show the provider, duration and service route clearly.' ), array( 'title' => 'Returns', 'body' => 'Publish the real return conditions for opened electronics.' ) ) ) ) ),
                'fa' => array( 'name' => 'سیگنال ساپلای', 'eyebrow' => 'دستگاه · مشخصات · پشتیبانی', 'hero' => 'فناوری، هماهنگ با روز شما.', 'intro' => 'فروشگاه دیجیتال برای مقایسهٔ کاربردی، مشخصات دقیق و پشتیبانی پس از خرید.', 'cta' => 'دیدن کاتالوگ', 'about' => array( 'title' => 'راهنمای خوب بخشی از محصول است', 'body' => 'تیم خود را معرفی کنید، روش بررسی مشخصات را توضیح دهید و شرایط گارانتی و خدمات پس از فروش را روشن کنید.' ), 'special' => array( 'title' => 'پیش از انتخاب مقایسه کنید', 'body' => 'مدل دقیق، حافظه، ارتباطات، اقلام همراه، مرجع گارانتی و شرایط بازگشت هر دستگاه را درج کنید.', 'cards' => array( array( 'title' => 'مشخصات را بخوانید', 'body' => 'ویژگی‌های فنی را دقیق و قابل مقایسه بنویسید.' ), array( 'title' => 'سازگاری را بسنجید', 'body' => 'نیازهای سیستم‌عامل، درگاه و لوازم جانبی را ذکر کنید.' ), array( 'title' => 'پوشش گارانتی را بدانید', 'body' => 'شرکت گارانتی‌کننده و روش خدمات را اعلام کنید.' ) ) ), 'contact' => array( 'title' => 'از کارشناس محصول بپرسید', 'body' => 'بگویید دستگاه را برای چه کاری می‌خواهید تا در مقایسهٔ گزینه‌ها کمک‌تان کنیم.', 'name' => 'نام شما', 'email' => 'نشانی ایمیل', 'message' => 'کدام دستگاه‌ها را مقایسه می‌کنید؟', 'send' => 'پرسش از کارشناس', 'sent' => 'سپاس؛ پرسش شما ارسال شد.' ), 'nav' => array( 'home' => 'خانه', 'about' => 'استانداردها', 'special' => 'راهنمای خرید', 'contact' => 'پشتیبانی' ), 'footer' => 'فناوری کاربردی، مشخصات روشن و پشتیبانی انسانی.', 'sections' => array( array( 'title' => 'بر اساس کاربرد انتخاب کنید', 'cards' => array( array( 'title' => 'کار و تحصیل', 'body' => 'لپ‌تاپ و لوازم جانبی با جزئیات مهم برای استفادهٔ روزانه.' ), array( 'title' => 'ساخت و سرگرمی', 'body' => 'نمایشگر، صدا و تجهیزات جانبی بر پایهٔ کاربرد واقعی.' ), array( 'title' => 'خانهٔ متصل', 'body' => 'شبکه و دستگاه هوشمند همراه با توضیح سازگاری.' ) ) ), array( 'title' => 'پشتیبانی پس از خرید', 'cards' => array( array( 'title' => 'راه‌اندازی', 'body' => 'روش شروع کار با دستگاه تازه را توضیح دهید.' ), array( 'title' => 'شرایط گارانتی', 'body' => 'مرجع، مدت و مسیر خدمات را روشن بنویسید.' ), array( 'title' => 'بازگشت کالا', 'body' => 'قوانین واقعی مرجوعی کالای بازشده را اعلام کنید.' ) ) ) ) ),
                'ar' => array( 'name' => 'سيغنال سبلاي', 'eyebrow' => 'أجهزة · مواصفات · دعم', 'hero' => 'تقنية تناسب يومك.', 'intro' => 'متجر رقمي للمقارنة المفيدة والمواصفات الدقيقة والدعم بعد الشراء.', 'cta' => 'تصفح الكتالوج', 'about' => array( 'title' => 'النصيحة الجيدة جزء من المنتج', 'body' => 'عرّف بفريقك واشرح طريقة التحقق من المواصفات وخدمات الضمان وما بعد البيع.' ), 'special' => array( 'title' => 'قارن قبل الاختيار', 'body' => 'انشر الطراز الدقيق والسعة والاتصال والملحقات والضمان وشروط الإرجاع لكل جهاز.', 'cards' => array( array( 'title' => 'راجع المواصفات', 'body' => 'اجعل التفاصيل التقنية دقيقة وقابلة للمقارنة.' ), array( 'title' => 'تحقق من التوافق', 'body' => 'اذكر متطلبات النظام والمنافذ والملحقات.' ), array( 'title' => 'اعرف التغطية', 'body' => 'وضّح جهة الضمان ومدته وطريقة الخدمة.' ) ) ), 'contact' => array( 'title' => 'اسأل خبير الأجهزة', 'body' => 'أخبرنا بما تريد إنجازه وسنساعدك في مقارنة الخيارات.', 'name' => 'اسمك', 'email' => 'البريد الإلكتروني', 'message' => 'ما الأجهزة التي تقارن بينها؟', 'send' => 'اسأل خبيراً', 'sent' => 'شكراً — تم إرسال سؤالك.' ), 'nav' => array( 'home' => 'الرئيسية', 'about' => 'معاييرنا', 'special' => 'دليل الشراء', 'contact' => 'الدعم' ), 'footer' => 'تقنية مفيدة ومواصفات واضحة ودعم بشري.', 'sections' => array( array( 'title' => 'تسوق حسب الاستخدام', 'cards' => array( array( 'title' => 'العمل والدراسة', 'body' => 'أجهزة محمولة وملحقات بتفاصيل تهم الاستخدام اليومي.' ), array( 'title' => 'الإبداع والترفيه', 'body' => 'شاشات وصوتيات وملحقات منظمة حسب الاستخدام الفعلي.' ), array( 'title' => 'المنزل المتصل', 'body' => 'شبكات وأجهزة ذكية مع توضيح التوافق.' ) ) ), array( 'title' => 'دعم بعد الشراء', 'cards' => array( array( 'title' => 'المساعدة في الإعداد', 'body' => 'اشرح للعميل خطوات البدء بجهازه الجديد.' ), array( 'title' => 'تفاصيل الضمان', 'body' => 'أظهر الجهة والمدة وطريقة طلب الخدمة.' ), array( 'title' => 'الإرجاع', 'body' => 'انشر شروط إرجاع الأجهزة المفتوحة الفعلية.' ) ) ) ) ),
            ),
        ),
        'form-hearth' => array(
            'layout' => 'interiors', 'asset' => 'interiors.svg', 'palette' => array( 'ink' => '#343c32', 'accent' => '#ad704b', 'paper' => '#f1eee6' ),
            'locales' => array(
                'en' => array( 'name' => 'Form & Hearth', 'eyebrow' => 'ROOMS · MATERIALS · LIVING', 'hero' => 'Make room for better living.', 'intro' => 'A furniture and interiors studio shaped by natural materials, honest dimensions and lived-in spaces.', 'cta' => 'Explore the rooms', 'about' => array( 'title' => 'Objects made for everyday life', 'body' => 'Share the design approach, makers and materials behind your pieces. Give clear dimensions and explain delivery, assembly and care.' ), 'special' => array( 'title' => 'Materials and measurements', 'body' => 'Help visitors plan with accurate dimensions, material samples, finish options and care guidance. Replace all measurements with your own product data.', 'cards' => array( array( 'title' => 'Measure the room', 'body' => 'Check access routes, door widths and the space around each item.' ), array( 'title' => 'Understand the material', 'body' => 'Describe timber, upholstery, finish and responsible-care requirements.' ), array( 'title' => 'Plan delivery', 'body' => 'Explain lead times, assembly and delivery coverage for your actual service area.' ) ) ), 'contact' => array( 'title' => 'Plan a room with us', 'body' => 'Share room dimensions and what you need. We can help you plan a thoughtful layout.', 'name' => 'Your name', 'email' => 'Email address', 'message' => 'Tell us about your room', 'send' => 'Request a consultation', 'sent' => 'Thanks — we will be in touch.' ), 'nav' => array( 'home' => 'Home', 'about' => 'Our studio', 'special' => 'Materials guide', 'contact' => 'Consultation' ), 'footer' => 'Furniture for rooms that feel like home.', 'sections' => array( array( 'title' => 'Find your room', 'cards' => array( array( 'title' => 'Living', 'body' => 'Sofas, tables and pieces for gathering and slowing down.' ), array( 'title' => 'Dining', 'body' => 'Tables, seating and lighting for shared meals.' ), array( 'title' => 'Sleep', 'body' => 'Bedsides and storage shaped around calm routines.' ) ) ), array( 'title' => 'Made with intention', 'cards' => array( array( 'title' => 'Materials', 'body' => 'Name the woods, textiles and finishes used in each item.' ), array( 'title' => 'Dimensions', 'body' => 'Publish width, depth, height and delivery-box measurements.' ), array( 'title' => 'Care', 'body' => 'Explain cleaning and maintenance for each surface.' ) ) ) ) ),
                'fa' => array( 'name' => 'فرم و هارت', 'eyebrow' => 'فضا · جنس · زندگی', 'hero' => 'برای زندگی بهتر جا باز کنید.', 'intro' => 'استودیوی مبلمان و دکور با تأکید بر مواد طبیعی، اندازهٔ دقیق و فضای واقعی زندگی.', 'cta' => 'دیدن فضاها', 'about' => array( 'title' => 'اشیایی برای زندگی روزمره', 'body' => 'نگاه طراحی، سازندگان و جنس هر قطعه را معرفی کنید. اندازهٔ دقیق بدهید و ارسال، مونتاژ و نگهداری را توضیح دهید.' ), 'special' => array( 'title' => 'جنس و اندازه‌ها', 'body' => 'با اندازهٔ دقیق، نمونهٔ جنس، گزینهٔ پرداخت و راهنمای نگهداری به برنامه‌ریزی کمک کنید. اندازه‌ها را با دادهٔ واقعی محصول جایگزین کنید.', 'cards' => array( array( 'title' => 'فضا را اندازه بگیرید', 'body' => 'مسیر ورود، عرض درها و فضای اطراف هر وسیله را بررسی کنید.' ), array( 'title' => 'جنس را بشناسید', 'body' => 'چوب، پارچه، پرداخت و روش نگهداری را شرح دهید.' ), array( 'title' => 'ارسال را برنامه‌ریزی کنید', 'body' => 'زمان آماده‌سازی، مونتاژ و محدودهٔ واقعی ارسال را اعلام کنید.' ) ) ), 'contact' => array( 'title' => 'برای چیدمان فضا مشورت کنید', 'body' => 'ابعاد اتاق و نیازتان را بفرستید تا برای چیدمانی سنجیده راهنمایی کنیم.', 'name' => 'نام شما', 'email' => 'نشانی ایمیل', 'message' => 'از فضای خود بگویید', 'send' => 'درخواست مشاوره', 'sent' => 'سپاس؛ به‌زودی پاسخ می‌دهیم.' ), 'nav' => array( 'home' => 'خانه', 'about' => 'استودیو', 'special' => 'راهنمای جنس', 'contact' => 'مشاوره' ), 'footer' => 'مبلمان برای فضایی که خانه حس می‌شود.', 'sections' => array( array( 'title' => 'فضای خود را پیدا کنید', 'cards' => array( array( 'title' => 'نشیمن', 'body' => 'مبل، میز و وسایلی برای دورهمی و آرامش.' ), array( 'title' => 'ناهارخوری', 'body' => 'میز، صندلی و نور برای وعده‌های مشترک.' ), array( 'title' => 'خواب', 'body' => 'پاتختی و کمد برای برنامه‌های آرام روزانه.' ) ) ), array( 'title' => 'ساخته‌شده با دقت', 'cards' => array( array( 'title' => 'مواد اولیه', 'body' => 'نوع چوب، پارچه و پرداخت هر قطعه را ذکر کنید.' ), array( 'title' => 'ابعاد', 'body' => 'عرض، عمق، ارتفاع و اندازهٔ بستهٔ ارسالی را درج کنید.' ), array( 'title' => 'نگهداری', 'body' => 'روش تمیزکردن و نگهداری هر سطح را توضیح دهید.' ) ) ) ) ),
                'ar' => array( 'name' => 'فورم آند هارث', 'eyebrow' => 'غرف · خامات · معيشة', 'hero' => 'اترك مساحة لحياة أجمل.', 'intro' => 'استوديو أثاث وديكور يهتم بالخامات الطبيعية والأبعاد الدقيقة والمساحات المعيشة.', 'cta' => 'استكشف الغرف', 'about' => array( 'title' => 'قطع للحياة اليومية', 'body' => 'شارك نهج التصميم والصنّاع والخامات. اعرض الأبعاد بوضوح واشرح التوصيل والتركيب والعناية.' ), 'special' => array( 'title' => 'الخامات والقياسات', 'body' => 'ساعد الزوار على التخطيط بأبعاد دقيقة وعينات خامات وخيارات تشطيب وإرشادات عناية. استبدل القياسات ببيانات منتجاتك.', 'cards' => array( array( 'title' => 'قِس الغرفة', 'body' => 'تحقق من الممرات وعرض الأبواب والمساحة حول كل قطعة.' ), array( 'title' => 'افهم الخامة', 'body' => 'اشرح نوع الخشب والقماش والتشطيب والعناية المطلوبة.' ), array( 'title' => 'خطط للتوصيل', 'body' => 'أعلن مواعيد التجهيز والتركيب ومناطق التوصيل الفعلية.' ) ) ), 'contact' => array( 'title' => 'خطط لمساحتك معنا', 'body' => 'أرسل أبعاد الغرفة وما تحتاجه لنساعدك في تخطيط مدروس.', 'name' => 'اسمك', 'email' => 'البريد الإلكتروني', 'message' => 'أخبرنا عن غرفتك', 'send' => 'اطلب استشارة', 'sent' => 'شكراً — سنتواصل معك.' ), 'nav' => array( 'home' => 'الرئيسية', 'about' => 'الاستوديو', 'special' => 'دليل الخامات', 'contact' => 'استشارة' ), 'footer' => 'أثاث يجعل المكان بيتاً.', 'sections' => array( array( 'title' => 'اختر غرفتك', 'cards' => array( array( 'title' => 'المعيشة', 'body' => 'أرائك وطاولات وقطع للاجتماع والراحة.' ), array( 'title' => 'الطعام', 'body' => 'طاولات ومقاعد وإضاءة للوجبات المشتركة.' ), array( 'title' => 'النوم', 'body' => 'قطع تخزين وجوانب أسرة لروتين هادئ.' ) ) ), array( 'title' => 'صنع باهتمام', 'cards' => array( array( 'title' => 'الخامات', 'body' => 'اذكر أنواع الخشب والمنسوجات والتشطيبات.' ), array( 'title' => 'الأبعاد', 'body' => 'انشر العرض والعمق والارتفاع وأبعاد صندوق الشحن.' ), array( 'title' => 'العناية', 'body' => 'اشرح تنظيف كل سطح وصيانته.' ) ) ) ) ),
            ),
        ),
        'slow-table' => array(
            'layout' => 'cafe', 'asset' => 'cafe.svg', 'palette' => array( 'ink' => '#3e2b21', 'accent' => '#b86b3e', 'paper' => '#f7efe3' ),
            'locales' => array(
                'en' => array( 'name' => 'Slow Table', 'eyebrow' => 'COFFEE · SEASONAL PLATES', 'hero' => 'Good things take a little time.', 'intro' => 'A neighborhood café site for a changing menu, honest opening hours and real reservations.', 'cta' => 'See the menu', 'about' => array( 'title' => 'A table for the neighborhood', 'body' => 'Tell guests what you make, where your ingredients come from and what the room feels like. Update seasonal dishes and opening times with your real details.' ), 'special' => array( 'title' => 'Today at the table', 'body' => 'Replace these menu notes with your current dishes, ingredient information, prices and dietary guidance before publishing.', 'cards' => array( array( 'title' => 'Coffee & tea', 'body' => 'Describe your beans, roast, brew methods and tea selection.' ), array( 'title' => 'Seasonal plates', 'body' => 'Add current dishes and clearly identify allergens.' ), array( 'title' => 'Gatherings', 'body' => 'Explain group bookings and private-table availability.' ) ) ), 'contact' => array( 'title' => 'Save a seat', 'body' => 'Send a reservation request. Add your confirmed address, phone and opening hours in the WordPress editor.', 'name' => 'Your name', 'email' => 'Email address', 'message' => 'Date, time and party size', 'send' => 'Request a table', 'sent' => 'Thanks — your request has been sent.' ), 'nav' => array( 'home' => 'Home', 'about' => 'Our café', 'special' => 'Menu', 'contact' => 'Visit & book' ), 'footer' => 'Seasonal food, thoughtful coffee and a welcoming table.', 'sections' => array( array( 'title' => 'From the counter', 'cards' => array( array( 'title' => 'Coffee, slowly', 'body' => 'Share your espresso, filter and decaf choices.' ), array( 'title' => 'Something to eat', 'body' => 'Feature the dishes you actually serve this week.' ), array( 'title' => 'A little sweet', 'body' => 'Introduce baked goods and the people who make them.' ) ) ), array( 'title' => 'Plan your visit', 'cards' => array( array( 'title' => 'Opening hours', 'body' => 'Add your confirmed hours for each day of the week.' ), array( 'title' => 'Find us', 'body' => 'Insert the real street address and local directions.' ), array( 'title' => 'Dietary notes', 'body' => 'Tell guests how you handle allergies and dietary requests.' ) ) ) ) ),
                'fa' => array( 'name' => 'اسلو تیبل', 'eyebrow' => 'قهوه · غذای فصل', 'hero' => 'چیزهای خوب کمی زمان می‌خواهند.', 'intro' => 'سایت کافهٔ محلی برای منوی متغیر، ساعت کاری روشن و درخواست رزرو واقعی.', 'cta' => 'دیدن منو', 'about' => array( 'title' => 'میزی برای محله', 'body' => 'از خوراکی‌ها، منشأ مواد اولیه و حال‌وهوای کافه بگویید. غذاهای فصل و ساعت کاری واقعی را به‌روز کنید.' ), 'special' => array( 'title' => 'امروز روی میز', 'body' => 'پیش از انتشار، منو را با غذای روز، اطلاعات مواد، قیمت و راهنمای حساسیت غذایی واقعی جایگزین کنید.', 'cards' => array( array( 'title' => 'قهوه و چای', 'body' => 'دربارهٔ دانه، رُست، روش دم‌آوری و چای‌ها بنویسید.' ), array( 'title' => 'غذای فصل', 'body' => 'غذای روز را معرفی و مواد حساسیت‌زا را روشن اعلام کنید.' ), array( 'title' => 'دورهمی', 'body' => 'شرایط رزرو گروهی و میزهای خصوصی را توضیح دهید.' ) ) ), 'contact' => array( 'title' => 'میز رزرو کنید', 'body' => 'درخواست رزرو بفرستید. نشانی، شماره و ساعت کاری تأییدشده را در ویرایشگر وارد کنید.', 'name' => 'نام شما', 'email' => 'نشانی ایمیل', 'message' => 'تاریخ، ساعت و تعداد نفرات', 'send' => 'درخواست میز', 'sent' => 'سپاس؛ درخواست شما ارسال شد.' ), 'nav' => array( 'home' => 'خانه', 'about' => 'کافهٔ ما', 'special' => 'منو', 'contact' => 'دیدار و رزرو' ), 'footer' => 'غذای فصل، قهوهٔ سنجیده و میزی صمیمی.', 'sections' => array( array( 'title' => 'از پیشخوان', 'cards' => array( array( 'title' => 'قهوه باحوصله', 'body' => 'قهوهٔ اسپرسو، دمی و بدون کافئین خود را معرفی کنید.' ), array( 'title' => 'چیزی برای خوردن', 'body' => 'غذاهایی را بگذارید که این هفته واقعاً سرو می‌کنید.' ), array( 'title' => 'شیرینی کوچک', 'body' => 'شیرینی‌ها و سازندگانشان را معرفی کنید.' ) ) ), array( 'title' => 'برای دیدار برنامه‌ریزی کنید', 'cards' => array( array( 'title' => 'ساعت کاری', 'body' => 'ساعت تأییدشدهٔ هر روز هفته را بنویسید.' ), array( 'title' => 'نشانی کافه', 'body' => 'نشانی واقعی و مسیر دسترسی را وارد کنید.' ), array( 'title' => 'حساسیت غذایی', 'body' => 'روش پاسخ‌گویی به آلرژی و رژیم غذایی را شرح دهید.' ) ) ) ) ),
                'ar' => array( 'name' => 'سلو تيبل', 'eyebrow' => 'قهوة · أطباق موسمية', 'hero' => 'الأشياء الجيدة تحتاج بعض الوقت.', 'intro' => 'موقع مقهى محلي لقائمة متجددة وساعات واضحة وطلبات حجز فعلية.', 'cta' => 'استعرض القائمة', 'about' => array( 'title' => 'طاولة لأهل الحي', 'body' => 'أخبر الضيوف عما تقدمه ومصدر المكونات وأجواء المكان. حدّث الأطباق الموسمية وساعات العمل الحقيقية.' ), 'special' => array( 'title' => 'اليوم على الطاولة', 'body' => 'استبدل هذه الملاحظات بأطباق اليوم ومكوناتها وأسعارها وإرشادات الحساسية قبل النشر.', 'cards' => array( array( 'title' => 'قهوة وشاي', 'body' => 'عرّف بحبوبك والتحميص وطرق التحضير واختيارات الشاي.' ), array( 'title' => 'أطباق الموسم', 'body' => 'أضف أطباق اليوم ووضّح مسببات الحساسية.' ), array( 'title' => 'لقاءات ومجموعات', 'body' => 'اشرح حجز المجموعات وإتاحة الطاولات الخاصة.' ) ) ), 'contact' => array( 'title' => 'احجز مقعداً', 'body' => 'أرسل طلب الحجز، وأضف العنوان والهاتف وساعات العمل المؤكدة في محرر ووردبريس.', 'name' => 'اسمك', 'email' => 'البريد الإلكتروني', 'message' => 'التاريخ والوقت وعدد الضيوف', 'send' => 'اطلب طاولة', 'sent' => 'شكراً — تم إرسال طلبك.' ), 'nav' => array( 'home' => 'الرئيسية', 'about' => 'مقهانا', 'special' => 'القائمة', 'contact' => 'زيارة وحجز' ), 'footer' => 'طعام موسمي وقهوة متأنية وطاولة مرحبة.', 'sections' => array( array( 'title' => 'من المنضدة', 'cards' => array( array( 'title' => 'قهوة على مهل', 'body' => 'اعرض خيارات الإسبريسو والقهوة المقطرة والمنزوعة الكافيين.' ), array( 'title' => 'طبق لتناوله', 'body' => 'اعرض الأطباق التي تقدمها هذا الأسبوع فعلاً.' ), array( 'title' => 'حلوى صغيرة', 'body' => 'عرّف بالمخبوزات ومن يصنعها.' ) ) ), array( 'title' => 'خطط لزيارتك', 'cards' => array( array( 'title' => 'ساعات العمل', 'body' => 'أضف الساعات المؤكدة لكل يوم من الأسبوع.' ), array( 'title' => 'الموقع', 'body' => 'أدخل العنوان الحقيقي وطريقة الوصول.' ), array( 'title' => 'ملاحظات غذائية', 'body' => 'اشرح التعامل مع الحساسية والطلبات الغذائية.' ) ) ) ) ),
            ),
        ),
        'north-creative' => array(
            'layout' => 'agency', 'asset' => 'agency.svg', 'palette' => array( 'ink' => '#211c42', 'accent' => '#7363ce', 'paper' => '#f0eef8' ),
            'locales' => array(
                'en' => array( 'name' => 'North Creative', 'eyebrow' => 'STRATEGY · IDENTITY · DIGITAL', 'hero' => 'Make the next move matter.', 'intro' => 'A digital studio site for a clear point of view, selected work and a practical way to start a project.', 'cta' => 'See selected work', 'about' => array( 'title' => 'Small teams, meaningful work', 'body' => 'Introduce the people behind the studio, the decisions you help clients make and how you measure progress beyond launch day.' ), 'special' => array( 'title' => 'How a project moves', 'body' => 'Set expectations for discovery, scope, approvals, delivery and what happens after launch. Replace this framework with your real process.', 'cards' => array( array( 'title' => 'Listen & frame', 'body' => 'Clarify audience, business challenge and the decision the work must support.' ), array( 'title' => 'Make & test', 'body' => 'Develop a direction, share working versions and test assumptions early.' ), array( 'title' => 'Launch & learn', 'body' => 'Deliver usable files, support launch and define the next useful measure.' ) ) ), 'contact' => array( 'title' => 'Tell us what you are building', 'body' => 'Share the challenge, timeline and people involved. We will reply with the next useful conversation.', 'name' => 'Your name', 'email' => 'Work email', 'message' => 'A little about the project', 'send' => 'Start a conversation', 'sent' => 'Thanks — we have received your note.' ), 'nav' => array( 'home' => 'Home', 'about' => 'Studio', 'special' => 'Process', 'contact' => 'Start a project' ), 'footer' => 'Independent thinking for ambitious, useful work.', 'sections' => array( array( 'title' => 'Selected capabilities', 'cards' => array( array( 'title' => 'Positioning & strategy', 'body' => 'Find the useful difference and turn it into a clear decision.' ), array( 'title' => 'Identity & systems', 'body' => 'Build a visual and verbal system people can use consistently.' ), array( 'title' => 'Digital experiences', 'body' => 'Make websites and products that are clear, accessible and measurable.' ) ) ), array( 'title' => 'Selected work', 'cards' => array( array( 'title' => 'Project / 01', 'body' => 'Replace with a real project, client approval and measurable outcome.' ), array( 'title' => 'Project / 02', 'body' => 'Add the challenge, the work and the result you can substantiate.' ), array( 'title' => 'Project / 03', 'body' => 'Use your own work and approved imagery before publishing.' ) ) ) ) ),
                'fa' => array( 'name' => 'نورث کریتیو', 'eyebrow' => 'راهبرد · هویت · دیجیتال', 'hero' => 'حرکت بعدی را معنادار کنید.', 'intro' => 'سایت استودیوی دیجیتال برای دیدگاه روشن، نمونه‌کار گزیده و شروع عملی پروژه.', 'cta' => 'دیدن کارهای منتخب', 'about' => array( 'title' => 'تیم کوچک، کار معنادار', 'body' => 'اعضای استودیو، تصمیم‌هایی که به مشتری کمک می‌کنید و روش سنجش پیشرفت پس از انتشار را معرفی کنید.' ), 'special' => array( 'title' => 'پروژه چگونه پیش می‌رود', 'body' => 'انتظارها دربارهٔ شناخت مسئله، محدوده، تأییدها، تحویل و پشتیبانی پس از انتشار را روشن کنید.', 'cards' => array( array( 'title' => 'گوش‌دادن و صورت‌بندی', 'body' => 'مخاطب، چالش کسب‌وکار و تصمیم موردنیاز را روشن کنید.' ), array( 'title' => 'ساخت و آزمون', 'body' => 'جهت طراحی را توسعه دهید و فرض‌ها را زود بیازمایید.' ), array( 'title' => 'انتشار و یادگیری', 'body' => 'فایل‌های قابل استفاده تحویل دهید و معیار بعدی را تعیین کنید.' ) ) ), 'contact' => array( 'title' => 'از چیزی که می‌سازید بگویید', 'body' => 'چالش، زمان‌بندی و اعضای پروژه را بگویید تا گفت‌وگوی بعدی را شروع کنیم.', 'name' => 'نام شما', 'email' => 'ایمیل کاری', 'message' => 'کمی دربارهٔ پروژه بگویید', 'send' => 'شروع گفت‌وگو', 'sent' => 'سپاس؛ پیام شما دریافت شد.' ), 'nav' => array( 'home' => 'خانه', 'about' => 'استودیو', 'special' => 'روش کار', 'contact' => 'شروع پروژه' ), 'footer' => 'نگاه مستقل برای کاری بلندپروازانه و کاربردی.', 'sections' => array( array( 'title' => 'توانایی‌های منتخب', 'cards' => array( array( 'title' => 'جایگاه و راهبرد', 'body' => 'تفاوت کاربردی را پیدا و به تصمیمی روشن تبدیل کنید.' ), array( 'title' => 'هویت و سیستم', 'body' => 'سیستم بصری و کلامی قابل استفاده و هماهنگ بسازید.' ), array( 'title' => 'تجربهٔ دیجیتال', 'body' => 'وب‌سایت و محصولی روشن، دسترس‌پذیر و قابل سنجش بسازید.' ) ) ), array( 'title' => 'کارهای منتخب', 'cards' => array( array( 'title' => 'پروژهٔ ۰۱', 'body' => 'پروژهٔ واقعی، اجازهٔ مشتری و نتیجهٔ قابل سنجش را جایگزین کنید.' ), array( 'title' => 'پروژهٔ ۰۲', 'body' => 'چالش، کار انجام‌شده و نتیجهٔ مستند را اضافه کنید.' ), array( 'title' => 'پروژهٔ ۰۳', 'body' => 'پیش از انتشار از کار و تصویر مجاز خودتان استفاده کنید.' ) ) ) ) ),
                'ar' => array( 'name' => 'نورث كريتيف', 'eyebrow' => 'استراتيجية · هوية · رقمي', 'hero' => 'اجعل خطوتك القادمة مؤثرة.', 'intro' => 'موقع استوديو رقمي لرؤية واضحة وأعمال مختارة وبداية عملية للمشروع.', 'cta' => 'شاهد الأعمال المختارة', 'about' => array( 'title' => 'فريق صغير وعمل ذو معنى', 'body' => 'عرّف بفريق الاستوديو والقرارات التي تساعد العملاء على اتخاذها وكيف تقيس التقدم بعد الإطلاق.' ), 'special' => array( 'title' => 'كيف يتقدم المشروع', 'body' => 'وضّح التوقعات من اكتشاف المشكلة والنطاق والموافقات إلى التسليم وما بعد الإطلاق.', 'cards' => array( array( 'title' => 'استمع وحدد الإطار', 'body' => 'حدّد الجمهور والتحدي والقرار الذي ينبغي أن يدعمه العمل.' ), array( 'title' => 'اصنع واختبر', 'body' => 'طوّر الاتجاه واعرض نسخ العمل واختبر الفرضيات مبكراً.' ), array( 'title' => 'أطلق وتعلم', 'body' => 'سلّم الملفات وساند الإطلاق وحدد مقياس الخطوة التالية.' ) ) ), 'contact' => array( 'title' => 'أخبرنا بما تبنيه', 'body' => 'شارك التحدي والجدول والأشخاص المعنيين لنبدأ الحوار المناسب.', 'name' => 'اسمك', 'email' => 'بريد العمل', 'message' => 'أخبرنا قليلاً عن المشروع', 'send' => 'ابدأ حواراً', 'sent' => 'شكراً — وصلتنا رسالتك.' ), 'nav' => array( 'home' => 'الرئيسية', 'about' => 'الاستوديو', 'special' => 'منهج العمل', 'contact' => 'ابدأ مشروعاً' ), 'footer' => 'تفكير مستقل لعمل طموح وعملي.', 'sections' => array( array( 'title' => 'قدرات مختارة', 'cards' => array( array( 'title' => 'التموضع والاستراتيجية', 'body' => 'اكتشف الفرق المفيد وحوّله إلى قرار واضح.' ), array( 'title' => 'الهوية والأنظمة', 'body' => 'أنشئ نظاماً بصرياً ولفظياً يمكن استخدامه باستمرار.' ), array( 'title' => 'تجارب رقمية', 'body' => 'ابنِ مواقع ومنتجات واضحة ومتاحة وقابلة للقياس.' ) ) ), array( 'title' => 'أعمال مختارة', 'cards' => array( array( 'title' => 'المشروع / 01', 'body' => 'استبدل هذا بمشروع حقيقي وموافقة العميل ونتيجة قابلة للإثبات.' ), array( 'title' => 'المشروع / 02', 'body' => 'أضف التحدي والعمل والنتيجة التي تستطيع توثيقها.' ), array( 'title' => 'المشروع / 03', 'body' => 'استخدم أعمالك وصوراً مصرحاً بها قبل النشر.' ) ) ) ) ),
            ),
        ),
    );
    return $demos;
}

function esmairo_starter_demo( $slug = '' ) {
    $demos = esmairo_starter_templates();
    if ( ! $slug ) $slug = get_theme_mod( 'esmairo_active_starter_demo', '' );
    return isset( $demos[ $slug ] ) ? $demos[ $slug ] : null;
}

function esmairo_starter_language() {
    $page_id = get_queried_object_id();
    $page_lang = $page_id ? get_post_meta( $page_id, '_esmairo_starter_language', true ) : '';
    if ( in_array( $page_lang, array( 'en', 'fa', 'ar' ), true ) ) return $page_lang;
    $query_lang = isset( $_GET['esm_lang'] ) ? sanitize_key( wp_unslash( $_GET['esm_lang'] ) ) : '';
    if ( in_array( $query_lang, array( 'en', 'fa', 'ar' ), true ) ) return $query_lang;
    return 'en';
}

function esmairo_starter_page_map() {
    $map = get_option( 'esmairo_starter_page_map', array() );
    return is_array( $map ) ? $map : array();
}

function esmairo_starter_asset_data( $demo_slug ) {
    $demos = esmairo_starter_templates();
    if ( ! isset( $demos[ $demo_slug ] ) ) return array( 'url' => '', 'id' => 0 );
    $media = get_option( 'esmairo_starter_media_map', array() );
    $attachment_id = isset( $media[ $demo_slug ] ) ? (int) $media[ $demo_slug ] : 0;
    $attachment_url = $attachment_id ? wp_get_attachment_url( $attachment_id ) : false;
    if ( $attachment_url ) return array( 'url' => $attachment_url, 'id' => $attachment_id );
    return array( 'url' => get_template_directory_uri() . '/assets/images/demos/' . $demos[ $demo_slug ]['asset'], 'id' => 0 );
}

function esmairo_starter_import_demo_image( $demo_slug ) {
    $demos = esmairo_starter_templates();
    if ( ! isset( $demos[ $demo_slug ] ) ) return new WP_Error( 'invalid_demo_asset', __( 'The selected design artwork was not found.', 'esmairo' ) );
    $media = get_option( 'esmairo_starter_media_map', array() );
    if ( ! empty( $media[ $demo_slug ] ) && get_post( (int) $media[ $demo_slug ] ) ) return (int) $media[ $demo_slug ];
    $source = get_template_directory() . '/assets/images/demos/' . $demos[ $demo_slug ]['asset'];
    if ( ! is_readable( $source ) ) return new WP_Error( 'missing_demo_asset', __( 'A bundled demo image is missing.', 'esmairo' ) );
    $svg = file_get_contents( $source );
    if ( false === $svg || ! preg_match( '/^\\s*<svg\\b/i', $svg ) || preg_match( '/<script\\b|\\bon[a-z]+\\s*=|(?:href|src)\\s*=\\s*[\"\\\']\\s*(?:https?:|javascript:|data:)/i', $svg ) ) {
        return new WP_Error( 'unsafe_demo_asset', __( 'A bundled demo image failed its safety check.', 'esmairo' ) );
    }
    $allow_bundled_svg = function ( $mimes ) { if ( current_user_can( 'manage_options' ) ) $mimes['svg'] = 'image/svg+xml'; return $mimes; };
    add_filter( 'upload_mimes', $allow_bundled_svg );
    $upload = wp_upload_bits( 'esmairo-' . sanitize_file_name( $demo_slug ) . '.svg', null, $svg );
    remove_filter( 'upload_mimes', $allow_bundled_svg );
    if ( ! empty( $upload['error'] ) ) return new WP_Error( 'demo_image_upload_failed', $upload['error'] );
    $attachment_id = wp_insert_attachment( array( 'post_mime_type' => 'image/svg+xml', 'post_title' => $demos[ $demo_slug ]['locales']['en']['name'] . ' Demo Artwork', 'post_status' => 'inherit', 'post_content' => '' ), $upload['file'], 0, true );
    if ( is_wp_error( $attachment_id ) ) { if ( file_exists( $upload['file'] ) ) wp_delete_file( $upload['file'] ); return $attachment_id; }
    update_post_meta( $attachment_id, '_wp_attachment_image_alt', $demos[ $demo_slug ]['locales']['en']['name'] . ' original demo artwork' );
    update_post_meta( $attachment_id, '_esmairo_starter_demo', $demo_slug );
    $media[ $demo_slug ] = (int) $attachment_id;
    update_option( 'esmairo_starter_media_map', $media, false );
    return (int) $attachment_id;
}

function esmairo_starter_translation_url( $lang ) {
    $lang = in_array( $lang, array( 'en', 'fa', 'ar' ), true ) ? $lang : 'en';
    $demo = esmairo_starter_demo();
    if ( ! $demo ) return home_url( '/' );
    $page_id = get_queried_object_id();
    $key = $page_id ? get_post_meta( $page_id, '_esmairo_starter_key', true ) : '';
    if ( ! $key ) $key = 'home';
    $map = esmairo_starter_page_map();
    $target = isset( $map[ get_theme_mod( 'esmairo_active_starter_demo', '' ) ][ $lang ][ $key ] ) ? (int) $map[ get_theme_mod( 'esmairo_active_starter_demo', '' ) ][ $lang ][ $key ] : 0;
    if ( ! $target ) return home_url( '/' );
    if ( 'en' === $lang && 'home' === $key ) return home_url( '/' );
    return get_permalink( $target );
}

function esmairo_starter_page_content( $demo_slug, $lang, $page_key ) {
    $demos = esmairo_starter_templates();
    if ( ! isset( $demos[ $demo_slug ] ) || ! isset( $demos[ $demo_slug ]['locales'][ $lang ] ) ) return '';
    $demo = $demos[ $demo_slug ];
    $copy = $demo['locales'][ $lang ];
    $asset_data = esmairo_starter_asset_data( $demo_slug );
    $asset = esc_url( $asset_data['url'] );
    $cards_html = function ( $cards ) {
        $html = '<div class="esd-cards">';
        foreach ( (array) $cards as $i => $card ) {
            $html .= '<article class="esd-card"><span class="esd-card-index">' . esc_html( sprintf( '%02d', $i + 1 ) ) . '</span><h3>' . esc_html( $card['title'] ?? '' ) . '</h3><p>' . esc_html( $card['body'] ?? '' ) . '</p></article>';
        }
        return $html . '</div>';
    };
    $hero = '<section class="esd-hero"><div class="esd-hero-copy"><p class="esd-eyebrow">' . esc_html( $copy['eyebrow'] ) . '</p><h1>' . esc_html( $copy['hero'] ) . '</h1><p class="esd-lede">' . esc_html( $copy['intro'] ) . '</p><a class="esd-cta" href="#esd-sections">' . esc_html( $copy['cta'] ) . '<span aria-hidden="true">↗</span></a></div><figure class="esd-hero-art"><img src="' . $asset . '" alt="' . esc_attr( $copy['name'] ) . '" loading="eager"></figure></section>';
    $about = '<section class="esd-story"><div><p class="esd-eyebrow">' . esc_html( $copy['name'] ) . '</p><h2>' . esc_html( $copy['about']['title'] ) . '</h2></div><p>' . esc_html( $copy['about']['body'] ) . '</p></section>';
    if ( 'about' === $page_key ) return $hero . $about . '<section class="esd-section"><h2>' . esc_html( $copy['sections'][1]['title'] ) . '</h2>' . $cards_html( $copy['sections'][1]['cards'] ) . '</section>';
    if ( 'special' === $page_key ) return $hero . '<section class="esd-section esd-special"><div class="esd-story"><div><p class="esd-eyebrow">' . esc_html( $copy['name'] ) . '</p><h2>' . esc_html( $copy['special']['title'] ) . '</h2></div><p>' . esc_html( $copy['special']['body'] ) . '</p></div>' . $cards_html( $copy['special']['cards'] ) . '</section>';
    if ( 'contact' === $page_key ) {
        $status = isset( $_GET['contact_status'] ) && 'sent' === sanitize_key( wp_unslash( $_GET['contact_status'] ) ) ? '<p class="esd-success" role="status">' . esc_html( $copy['contact']['sent'] ) . '</p>' : '';
        $form = '<form class="esd-contact-form" method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="esmairo_starter_contact">' . wp_nonce_field( 'esmairo_starter_contact', '_wpnonce', true, false ) . '<label>' . esc_html( $copy['contact']['name'] ) . '<input name="sender_name" required maxlength="120" autocomplete="name"></label><label>' . esc_html( $copy['contact']['email'] ) . '<input name="sender_email" type="email" required maxlength="180" autocomplete="email"></label><label>' . esc_html( $copy['contact']['message'] ) . '<textarea name="sender_message" required rows="5" maxlength="4000"></textarea></label><input class="esd-honey" name="company_site" tabindex="-1" autocomplete="off"><button class="esd-cta" type="submit">' . esc_html( $copy['contact']['send'] ) . '</button></form>';
        return $hero . '<section class="esd-contact"><div><p class="esd-eyebrow">' . esc_html( $copy['name'] ) . '</p><h2>' . esc_html( $copy['contact']['title'] ) . '</h2><p>' . esc_html( $copy['contact']['body'] ) . '</p>' . $status . '</div>' . $form . '</section>';
    }
    $sections = '<div id="esd-sections">';
    foreach ( $copy['sections'] as $index => $section ) {
        $sections .= '<section class="esd-section esd-section-' . esc_attr( $index + 1 ) . '"><div class="esd-section-head"><p class="esd-eyebrow">' . esc_html( sprintf( '%02d / %02d', $index + 1, count( $copy['sections'] ) ) ) . '</p><h2>' . esc_html( $section['title'] ) . '</h2></div>' . $cards_html( $section['cards'] ) . '</section>';
    }
    $sections .= '</div>';
    $cta = '<section class="esd-bottom-cta"><p class="esd-eyebrow">' . esc_html( $copy['name'] ) . '</p><h2>' . esc_html( $copy['contact']['title'] ) . '</h2><a class="esd-cta" href="' . esc_url( esmairo_starter_translation_url_for( $demo_slug, $lang, 'contact' ) ) . '">' . esc_html( $copy['nav']['contact'] ) . '<span aria-hidden="true">↗</span></a></section>';
    return $hero . $sections . $about . $cta;
}

function esmairo_starter_translation_url_for( $demo_slug, $lang, $key ) {
    $map = esmairo_starter_page_map();
    $id = isset( $map[ $demo_slug ][ $lang ][ $key ] ) ? (int) $map[ $demo_slug ][ $lang ][ $key ] : 0;
    if ( ! $id ) return home_url( '/' );
    if ( 'en' === $lang && 'home' === $key ) return home_url( '/' );
    return get_permalink( $id );
}

function esmairo_starter_elementor_data( $demo_slug, $lang, $page_key ) {
    $demos = esmairo_starter_templates();
    if ( ! isset( $demos[ $demo_slug ]['locales'][ $lang ] ) ) return array();
    $demo = $demos[ $demo_slug ];
    $copy = $demo['locales'][ $lang ];
    $asset_data = esmairo_starter_asset_data( $demo_slug );
    $asset = $asset_data['url'];
    $blocks = array();
    $id = function ( $suffix ) use ( $demo_slug, $lang, $page_key ) { return substr( md5( $demo_slug . '|' . $lang . '|' . $page_key . '|' . $suffix ), 0, 8 ); };
    $widget = function ( $type, $settings, $suffix ) use ( $id ) { return array( 'id' => $id( $suffix ), 'elType' => 'widget', 'widgetType' => $type, 'settings' => $settings, 'elements' => array() ); };
    $blocks[] = array( 'id' => $id( 'hero' ), 'elType' => 'container', 'settings' => array( 'content_width' => 'full', 'css_classes' => 'esd-hero esd-hero--' . $demo['layout'] ), 'elements' => array(
        $widget( 'heading', array( 'title' => $copy['hero'], 'header_size' => 'h1', 'css_classes' => 'esd-elementor-title' ), 'hero-heading' ),
        $widget( 'text-editor', array( 'editor' => '<p>' . esc_html( $copy['intro'] ) . '</p>' ), 'hero-copy' ),
        $widget( 'button', array( 'text' => $copy['cta'], 'link' => array( 'url' => '#esd-sections' ), 'button_type' => 'info' ), 'hero-button' ),
        $widget( 'image', array( 'image' => array( 'url' => $asset, 'id' => $asset_data['id'] ), 'image_size' => 'full', 'css_classes' => 'esd-elementor-art' ), 'hero-image' ),
    ) );
    if ( 'contact' === $page_key ) {
        $contact_html = do_shortcode( esmairo_starter_page_content( $demo_slug, $lang, 'contact' ) );
        $blocks[] = array( 'id' => $id( 'contact' ), 'elType' => 'container', 'settings' => array( 'css_classes' => 'esd-contact' ), 'elements' => array( $widget( 'heading', array( 'title' => $copy['contact']['title'], 'header_size' => 'h2' ), 'contact-heading' ), $widget( 'text-editor', array( 'editor' => '<p>' . esc_html( $copy['contact']['body'] ) . '</p>' ), 'contact-copy' ), $widget( 'html', array( 'html' => $contact_html ), 'contact-form' ) ) );
    } elseif ( 'about' === $page_key || 'special' === $page_key ) {
        $section = 'about' === $page_key ? $copy['about'] : $copy['special'];
        $blocks[] = array( 'id' => $id( $page_key ), 'elType' => 'container', 'settings' => array( 'css_classes' => 'esd-story' ), 'elements' => array( $widget( 'heading', array( 'title' => $section['title'], 'header_size' => 'h2' ), 'story-heading' ), $widget( 'text-editor', array( 'editor' => '<p>' . esc_html( $section['body'] ) . '</p>' ), 'story-copy' ) ) );
    } else {
        foreach ( $copy['sections'] as $i => $section ) {
            $elements = array( $widget( 'heading', array( 'title' => $section['title'], 'header_size' => 'h2' ), 'section-heading-' . $i ) );
            foreach ( $section['cards'] as $j => $card ) {
                $elements[] = $widget( 'heading', array( 'title' => $card['title'], 'header_size' => 'h3' ), 'card-title-' . $i . '-' . $j );
                $elements[] = $widget( 'text-editor', array( 'editor' => '<p>' . esc_html( $card['body'] ) . '</p>' ), 'card-text-' . $i . '-' . $j );
            }
            $blocks[] = array( 'id' => $id( 'section-' . $i ), 'elType' => 'container', 'settings' => array( 'css_classes' => 'esd-section esd-section-' . ( $i + 1 ) ), 'elements' => $elements );
        }
    }
    return $blocks;
}

function esmairo_starter_body_class( $classes ) {
    $demo = esmairo_starter_demo();
    if ( $demo ) $classes[] = 'esmairo-demo-layout-' . sanitize_html_class( $demo['layout'] );
    return $classes;
}
add_filter( 'body_class', 'esmairo_starter_body_class' );

add_filter( 'language_attributes', function ( $output ) {
    if ( ! esmairo_starter_demo() ) return $output;
    $lang = esmairo_starter_language();
    $locale = 'fa' === $lang ? 'fa-IR' : ( 'ar' === $lang ? 'ar' : 'en-US' );
    $dir = 'en' === $lang ? 'ltr' : 'rtl';
    return 'lang="' . esc_attr( $locale ) . '" dir="' . esc_attr( $dir ) . '"';
}, 20 );

function esmairo_starter_menu_id( $lang, $location = 'primary' ) {
    $menus = get_option( 'esmairo_starter_menu_map', array() );
    $slug = get_theme_mod( 'esmairo_active_starter_demo', '' );
    return isset( $menus[ $slug ][ $lang ][ $location ] ) ? (int) $menus[ $slug ][ $lang ][ $location ] : 0;
}

function esmairo_starter_contact_handler() {
    check_admin_referer( 'esmairo_starter_contact' );
    $ref = wp_get_referer();
    if ( ! empty( $_POST['company_site'] ) ) { wp_safe_redirect( add_query_arg( 'contact_status', 'sent', $ref ?: home_url( '/' ) ) ); exit; }
    $name = isset( $_POST['sender_name'] ) ? sanitize_text_field( wp_unslash( $_POST['sender_name'] ) ) : '';
    $email = isset( $_POST['sender_email'] ) ? sanitize_email( wp_unslash( $_POST['sender_email'] ) ) : '';
    $message = isset( $_POST['sender_message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['sender_message'] ) ) : '';
    if ( ! $name || ! is_email( $email ) || ! $message ) wp_die( esc_html__( 'Please complete the required contact fields.', 'esmairo' ), '', array( 'response' => 422 ) );
    $active = esmairo_starter_demo();
    $subject = sprintf( '[%s] Website enquiry', $active ? $active['locales'][ esmairo_starter_language() ]['name'] : get_bloginfo( 'name' ) );
    wp_mail( get_option( 'admin_email' ), $subject, "Name: {$name}\nEmail: {$email}\n\n{$message}", array( 'Reply-To: ' . $email ) );
    wp_safe_redirect( add_query_arg( 'contact_status', 'sent', $ref ?: home_url( '/' ) ) );
    exit;
}
add_action( 'admin_post_esmairo_starter_contact', 'esmairo_starter_contact_handler' );
add_action( 'admin_post_nopriv_esmairo_starter_contact', 'esmairo_starter_contact_handler' );

function esmairo_starter_import( $slug, $mode ) {
    $demos = esmairo_starter_templates();
    if ( ! isset( $demos[ $slug ] ) ) return new WP_Error( 'invalid_demo', __( 'The selected starter design is not available.', 'esmairo' ) );
    if ( ! in_array( $mode, array( 'merge', 'replace' ), true ) ) $mode = 'merge';
    $image_id = esmairo_starter_import_demo_image( $slug );
    if ( is_wp_error( $image_id ) ) return $image_id;
    $old_demo = get_theme_mod( 'esmairo_active_starter_demo', '' );
    if ( 'replace' === $mode && $old_demo ) {
        $old_ids = get_posts( array( 'post_type' => 'page', 'post_status' => array( 'publish', 'draft', 'private', 'pending' ), 'numberposts' => 300, 'fields' => 'ids', 'meta_key' => '_esmairo_starter_demo', 'meta_value' => $old_demo ) );
        foreach ( $old_ids as $old_id ) wp_trash_post( $old_id );
        $old_menus = get_terms( array( 'taxonomy' => 'nav_menu', 'hide_empty' => false, 'meta_key' => '_esmairo_starter_demo', 'meta_value' => $old_demo ) );
        if ( ! is_wp_error( $old_menus ) ) foreach ( $old_menus as $old_menu ) wp_delete_nav_menu( $old_menu->term_id );
    }
    $page_map = esmairo_starter_page_map();
    $page_map[ $slug ] = array();
    $created_ids = array();
    $special_key = 'special';
    foreach ( array( 'en', 'fa', 'ar' ) as $lang ) {
        foreach ( array( 'home', 'about', $special_key, 'contact' ) as $key ) {
            $existing = get_posts( array( 'post_type' => 'page', 'post_status' => array( 'publish', 'draft', 'private' ), 'numberposts' => 1, 'fields' => 'ids', 'meta_query' => array( array( 'key' => '_esmairo_starter_demo', 'value' => $slug ), array( 'key' => '_esmairo_starter_language', 'value' => $lang ), array( 'key' => '_esmairo_starter_key', 'value' => $key ) ) ) );
            $page_id = ! empty( $existing ) && 'merge' === $mode ? (int) $existing[0] : 0;
            if ( ! $page_id ) {
                $copy = $demos[ $slug ]['locales'][ $lang ];
                $title = 'home' === $key ? $copy['name'] : ( 'about' === $key ? $copy['about']['title'] : ( 'special' === $key ? $copy['special']['title'] : $copy['contact']['title'] ) );
                $language_prefix = 'en' === $lang ? 'en' : $lang;
                $page_id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $title, 'post_name' => 'demo-' . $slug . '-' . $language_prefix . '-' . $key, 'post_content' => '<!-- wp:html -->' . esmairo_starter_page_content( $slug, $lang, $key ) . '<!-- /wp:html -->', 'comment_status' => 'closed' ), true );
                if ( is_wp_error( $page_id ) ) return $page_id;
                update_post_meta( $page_id, '_esmairo_starter_demo', $slug );
                update_post_meta( $page_id, '_esmairo_starter_language', $lang );
                update_post_meta( $page_id, '_esmairo_starter_key', $key );
                if ( 'home' === $key ) set_post_thumbnail( $page_id, $image_id );
                $created_ids[] = (int) $page_id;
                update_post_meta( $page_id, '_elementor_data', wp_slash( wp_json_encode( esmairo_starter_elementor_data( $slug, $lang, $key ), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) ) );
                update_post_meta( $page_id, '_elementor_edit_mode', 'builder' );
                update_post_meta( $page_id, '_elementor_template_type', 'wp-page' );
                if ( defined( 'ELEMENTOR_VERSION' ) ) update_post_meta( $page_id, '_elementor_version', ELEMENTOR_VERSION );
            }
            $page_map[ $slug ][ $lang ][ $key ] = $page_id;
        }
    }
    update_option( 'esmairo_starter_page_map', $page_map, false );
    foreach ( $created_ids as $created_id ) {
        $created_lang = get_post_meta( $created_id, '_esmairo_starter_language', true );
        $created_key = get_post_meta( $created_id, '_esmairo_starter_key', true );
        wp_update_post( array( 'ID' => $created_id, 'post_content' => '<!-- wp:html -->' . esmairo_starter_page_content( $slug, $created_lang, $created_key ) . '<!-- /wp:html -->' ) );
        update_post_meta( $created_id, '_elementor_data', wp_slash( wp_json_encode( esmairo_starter_elementor_data( $slug, $created_lang, $created_key ), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) ) );
    }
    $menu_map = get_option( 'esmairo_starter_menu_map', array() );
    $menu_map[ $slug ] = array();
    foreach ( array( 'en', 'fa', 'ar' ) as $lang ) {
        $menu = 0;
        if ( 'merge' === $mode ) {
            $existing_menus = get_terms( array( 'taxonomy' => 'nav_menu', 'hide_empty' => false, 'meta_query' => array( array( 'key' => '_esmairo_starter_demo', 'value' => $slug ), array( 'key' => '_esmairo_starter_language', 'value' => $lang ) ) ) );
            if ( ! is_wp_error( $existing_menus ) && ! empty( $existing_menus ) ) {
                $menu = (int) $existing_menus[0]->term_id;
                foreach ( (array) wp_get_nav_menu_items( $menu ) as $old_item ) wp_delete_post( (int) $old_item->ID, true );
            }
        }
        if ( ! $menu ) {
            $menu = wp_create_nav_menu( $demos[ $slug ]['locales'][ $lang ]['name'] . ' · ' . strtoupper( $lang ) );
            if ( is_wp_error( $menu ) ) return $menu;
            add_term_meta( $menu, '_esmairo_starter_demo', $slug, true );
            add_term_meta( $menu, '_esmairo_starter_language', $lang, true );
        }
        foreach ( array( 'home', 'special', 'about', 'contact' ) as $key ) {
            $page_id = $page_map[ $slug ][ $lang ][ $key ];
            $copy = $demos[ $slug ]['locales'][ $lang ];
            $label = 'home' === $key ? $copy['nav']['home'] : ( 'about' === $key ? $copy['nav']['about'] : ( 'special' === $key ? $copy['nav']['special'] : $copy['nav']['contact'] ) );
            wp_update_nav_menu_item( $menu, 0, array( 'menu-item-title' => $label, 'menu-item-object-id' => $page_id, 'menu-item-object' => 'page', 'menu-item-type' => 'post_type', 'menu-item-status' => 'publish' ) );
        }
        $menu_map[ $slug ][ $lang ]['primary'] = (int) $menu;
    }
    update_option( 'esmairo_starter_menu_map', $menu_map, false );
    $locations = get_nav_menu_locations();
    $locations['primary'] = $menu_map[ $slug ]['en']['primary'];
    $locations['footer'] = $menu_map[ $slug ]['en']['primary'];
    set_theme_mod( 'nav_menu_locations', $locations );
    set_theme_mod( 'esmairo_active_starter_demo', $slug );
    update_option( 'show_on_front', 'page' );
    update_option( 'page_on_front', $page_map[ $slug ]['en']['home'] );
    flush_rewrite_rules( false );
    return array( 'name' => $demos[ $slug ]['locales']['en']['name'], 'pages' => 12, 'languages' => array( 'en', 'fa', 'ar' ), 'mode' => $mode );
}

function esmairo_starter_admin_page() {
    if ( ! current_user_can( 'manage_options' ) ) wp_die( esc_html__( 'You do not have permission to manage themes.', 'esmairo' ) );
    $active = get_theme_mod( 'esmairo_active_starter_demo', '' );
    ?>
    <div class="wrap esmairo-starter-admin" dir="ltr">
      <h1><?php esc_html_e( 'Starter Templates', 'esmairo' ); ?></h1>
      <p><?php esc_html_e( 'Choose a complete, locally bundled design. Each import creates editable Home, About, specialist and Contact pages in English, Persian and Arabic, plus language-specific navigation.', 'esmairo' ); ?></p>
      <div class="notice notice-warning inline"><p><strong><?php esc_html_e( 'Before importing', 'esmairo' ); ?></strong> <?php esc_html_e( 'Merge keeps existing content and adds missing pages. Replace moves only pages created by this importer to Trash and permanently deletes only its generated menus; it does not delete posts, media or manually created pages. It will set the selected English Home page as the front page and update the theme menu locations.', 'esmairo' ); ?></p></div>
      <label class="esd-import-mode-label" for="esd-import-mode"><?php esc_html_e( 'Import mode', 'esmairo' ); ?></label>
      <select id="esd-import-mode"><option value="merge"><?php esc_html_e( 'Merge — preserve existing content', 'esmairo' ); ?></option><option value="replace"><?php esc_html_e( 'Replace previous Starter Template pages only', 'esmairo' ); ?></option></select>
      <div class="esd-admin-grid">
      <?php foreach ( esmairo_starter_templates() as $slug => $demo ) : $copy = $demo['locales']['en']; ?>
        <article class="esd-admin-card <?php echo $active === $slug ? 'is-active' : ''; ?>">
          <img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/demos/' . $demo['asset'] ); ?>" alt="<?php echo esc_attr( $copy['name'] ); ?>">
          <div class="esd-admin-card-body"><p class="esd-admin-tag"><?php echo esc_html( strtoupper( $demo['layout'] ) ); ?> · <?php esc_html_e( '12 pages / 3 languages', 'esmairo' ); ?></p><h2><?php echo esc_html( $copy['name'] ); ?></h2><p><?php echo esc_html( $copy['intro'] ); ?></p>
          <div class="esd-admin-actions"><a class="button" target="_blank" rel="noopener" href="<?php echo esc_url( add_query_arg( array( 'esmairo_demo_preview' => $slug, 'esm_lang' => 'en' ), home_url( '/' ) ) ); ?>"><?php esc_html_e( 'Preview', 'esmairo' ); ?></a><button class="button button-primary" type="button" data-esd-import="<?php echo esc_attr( $slug ); ?>" <?php disabled( $active, $slug ); ?>><?php echo $active === $slug ? esc_html__( 'Currently active', 'esmairo' ) : esc_html__( 'Import this design', 'esmairo' ); ?></button></div></div>
        </article>
      <?php endforeach; ?>
      </div>
      <p id="esd-import-status" class="esd-import-status" role="status" aria-live="polite"></p>
    </div>
    <?php
}

add_action( 'wp_enqueue_scripts', function () {
    if ( ! esmairo_starter_demo() ) return;
    wp_dequeue_style( 'esmairo-main' );
    wp_dequeue_script( 'esmairo-settings' );
    wp_enqueue_style( 'esmairo-demos', get_template_directory_uri() . '/assets/css/esmairo-demos.css', array(), ESMAIRO_VERSION );
}, 100 );

add_action( 'admin_menu', function () {
    add_theme_page( 'Starter Templates', 'Starter Templates', 'manage_options', 'esmairo-starter-templates', 'esmairo_starter_admin_page' );
} );

add_action( 'admin_enqueue_scripts', function ( $hook ) {
    if ( 'appearance_page_esmairo-starter-templates' !== $hook ) return;
    wp_enqueue_style( 'esmairo-demos', get_template_directory_uri() . '/assets/css/esmairo-demos.css', array(), ESMAIRO_VERSION );
    wp_enqueue_script( 'esmairo-starter-templates', get_template_directory_uri() . '/assets/js/esmairo-starter-templates.js', array(), ESMAIRO_VERSION, true );
    wp_localize_script( 'esmairo-starter-templates', 'ESMAIRO_STARTER', array( 'ajaxUrl' => admin_url( 'admin-ajax.php' ), 'nonce' => wp_create_nonce( 'esmairo_starter_import' ) ) );
} );

function esmairo_starter_import_ajax() {
    if ( ! current_user_can( 'manage_options' ) ) wp_send_json_error( array( 'message' => __( 'Administrator access is required.', 'esmairo' ) ), 403 );
    check_ajax_referer( 'esmairo_starter_import', 'nonce' );
    $slug = isset( $_POST['demo'] ) ? sanitize_key( wp_unslash( $_POST['demo'] ) ) : '';
    $mode = isset( $_POST['mode'] ) ? sanitize_key( wp_unslash( $_POST['mode'] ) ) : 'merge';
    $result = esmairo_starter_import( $slug, $mode );
    if ( is_wp_error( $result ) ) wp_send_json_error( array( 'message' => $result->get_error_message() ), 400 );
    wp_send_json_success( array( 'message' => sprintf( __( '%1$s is ready. %2$d editable pages were created across English, Persian and Arabic.', 'esmairo' ), $result['name'], $result['pages'] ), 'result' => $result ) );
}
add_action( 'wp_ajax_esmairo_starter_import', 'esmairo_starter_import_ajax' );

add_action( 'template_redirect', function () {
    if ( is_admin() || empty( $_GET['esmairo_demo_preview'] ) ) return;
    $slug = sanitize_key( wp_unslash( $_GET['esmairo_demo_preview'] ) );
    $demo = esmairo_starter_demo( $slug );
    if ( ! $demo ) return;
    $lang = isset( $_GET['esm_lang'] ) ? sanitize_key( wp_unslash( $_GET['esm_lang'] ) ) : 'en';
    if ( ! in_array( $lang, array( 'en', 'fa', 'ar' ), true ) ) $lang = 'en';
    $copy = $demo['locales'][ $lang ];
    status_header( 200 );
    nocache_headers();
    ?><!doctype html><html lang="<?php echo esc_attr( $lang ); ?>" dir="<?php echo 'en' === $lang ? 'ltr' : 'rtl'; ?>"><head><meta charset="<?php bloginfo( 'charset' ); ?>"><meta name="viewport" content="width=device-width,initial-scale=1"><title><?php echo esc_html( $copy['name'] . ' — Preview' ); ?></title><link rel="stylesheet" href="<?php echo esc_url( get_template_directory_uri() . '/assets/css/esmairo-demos.css' ); ?>"><style>:root{--esd-ink:<?php echo esc_html( $demo['palette']['ink'] ); ?>;--esd-accent:<?php echo esc_html( $demo['palette']['accent'] ); ?>;--esd-paper:<?php echo esc_html( $demo['palette']['paper'] ); ?>}</style></head><body class="esd-preview esmairo-demo-layout-<?php echo esc_attr( $demo['layout'] ); ?>"><header class="esd-site-header"><a class="esd-brand" href="#"><span class="esd-brand-mark"><?php echo esc_html( $copy['name'] ); ?></span></a><nav><?php foreach ( $copy['nav'] as $key => $label ) : ?><a href="#<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $label ); ?></a><?php endforeach; ?></nav></header><main class="esd-page-wrap"><?php echo do_blocks( '<!-- wp:html -->' . esmairo_starter_page_content( $slug, $lang, 'home' ) . '<!-- /wp:html -->' ); ?></main><footer class="esd-preview-footer"><p><?php echo esc_html( $copy['footer'] ); ?></p><small><?php esc_html_e( 'Local preview — no demo content was imported.', 'esmairo' ); ?></small></footer></body></html><?php
    exit;
} );
