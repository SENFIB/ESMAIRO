<?php
/** Product page for one ESMAIRO WordPress theme listing. */
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
while ( have_posts() ) : the_post();
    $id = get_the_ID();
    $slug = get_post_meta( $id, '_esmairo_slug', true ) ?: get_post_field( 'post_name', $id );
    $en = get_post_meta( $id, '_esmairo_name_en', true ) ?: 'WordPress Theme';
    $ar = get_post_meta( $id, '_esmairo_name_ar', true ) ?: 'قالب ووردبريس';
    $desc_en = get_post_meta( $id, '_esmairo_desc_en', true );
    $desc_ar = get_post_meta( $id, '_esmairo_desc_ar', true );
    $listed_product = function_exists( 'esmairo_find_template' ) ? esmairo_find_template( $slug ) : null;
    $usdt = $listed_product ? (float) $listed_product['price'] : (float) ( get_post_meta( $id, '_esmairo_price_usdt', true ) ?: 8 );
    $toman = $listed_product ? (int) $listed_product['priceToman'] : (int) ( get_post_meta( $id, '_esmairo_price_toman', true ) ?: 760000 );
    $discount_percent = $listed_product ? min( 80, max( 0, (int) ( $listed_product['discountPercent'] ?? 0 ) ) ) : min( 80, max( 0, (int) get_post_meta( $id, '_esmairo_discount_percent', true ) ) );
    $discounted_toman = (int) round( $toman * ( 100 - $discount_percent ) / 100 );
    $fa_features = array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', get_post_meta( $id, '_esmairo_features_fa', true ) ) ) );
    $en_features = array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', get_post_meta( $id, '_esmairo_features_en', true ) ) ) );
    $ar_features = array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', get_post_meta( $id, '_esmairo_features_ar', true ) ) ) );
    // Do not leak one language's feature strings into another language when translations are incomplete.
    $translated_feature_keys = array_intersect_key( $fa_features, $en_features, $ar_features );
    $fa_features = array_intersect_key( $fa_features, $translated_feature_keys );
    $en_features = array_intersect_key( $en_features, $translated_feature_keys );
    $ar_features = array_intersect_key( $ar_features, $translated_feature_keys );
    $desc_en = $desc_en ?: 'A customizable WordPress theme designed for your business.';
    $desc_ar = $desc_ar ?: 'قالب ووردبريس قابل للتخصيص ومصمم لنشاطك التجاري.';
    $hue = (int) ( get_post_meta( $id, '_esmairo_hue', true ) ?: 205 );
    $category = get_post_meta( $id, '_esmairo_category', true );
    $catalog = esmairo_get_raw_catalog();
    $category_data = null;
    foreach ( (array) ( $catalog['categories'] ?? array() ) as $candidate ) if ( ( $candidate['key'] ?? '' ) === $category ) { $category_data = $candidate; break; }
    $cat_fa = $category_data['label']['fa'] ?? 'قالب وردپرس';
    $cat_en = $category_data['label']['en'] ?? 'WordPress theme';
    $cat_ar = $category_data['label']['ar'] ?? 'قالب ووردبريس';
    $preview_images = array_values( array_filter( (array) ( $category_data['images'] ?? array() ), 'esc_url_raw' ) );
    $local_images = array(
        'clinic-reception.jpg' => array( 'medical', 'salon' ),
        'gourmet-dining.jpg' => array( 'restaurant', 'ash', 'fastfood', 'greengrocer', 'protein', 'herbal', 'supermarket' ),
        'fashion-boutique.jpg' => array( 'fashion', 'shoes', 'store' ),
        'coworking-office.jpg' => array( 'gaming', 'mechanic', 'services', 'news', 'realestate', 'mobile', 'computer', 'tech' ),
    );
    $preview_fallback = get_template_directory_uri() . '/assets/images/previews/coworking-office.jpg';
    foreach ( $local_images as $image_file => $category_keys ) {
        if ( in_array( $category, $category_keys, true ) ) { $preview_fallback = get_template_directory_uri() . '/assets/images/previews/' . $image_file; break; }
    }
    $preview_cover = get_the_post_thumbnail_url( $id, 'large' ) ?: ( $preview_images[0] ?? $preview_fallback );
    $approved = get_comments( array( 'post_id' => $id, 'status' => 'approve', 'type' => 'comment', 'meta_key' => 'esmairo_rating', 'meta_compare' => 'EXISTS' ) );
    $ratings = array();
    foreach ( $approved as $review ) { $r = (int) get_comment_meta( $review->comment_ID, 'esmairo_rating', true ); if ( $r >= 1 && $r <= 5 ) $ratings[] = $r; }
    $average = $ratings ? array_sum( $ratings ) / count( $ratings ) : 0;
    $details_url = get_permalink( $id );
    $preview_initial = function_exists( 'mb_substr' ) ? mb_substr( get_the_title(), 0, 1, 'UTF-8' ) : substr( get_the_title(), 0, 1 );
?>
<main class="esm-main esm-page-w">
  <article class="esm-product-detail" style="--product-hue:<?php echo esc_attr( $hue ); ?>">
    <header class="esm-product-hero esm-glass-strong">
      <div class="esm-product-copy">
        <a class="esm-breadcrumb-link" href="<?php echo esc_url( home_url( '/?esmairo_page=templates' ) ); ?>" data-i18n="backHome">بازگشت به قالب‌ها</a>
        <span class="esm-pill" data-i18n-fa="<?php echo esc_attr( $cat_fa ); ?>" data-i18n-ar="<?php echo esc_attr( $cat_ar ); ?>" data-i18n-en="<?php echo esc_attr( $cat_en ); ?>"><?php echo esc_html( $cat_fa ); ?></span>
        <span class="esm-version"><span data-i18n-fa="نسخه" data-i18n-ar="الإصدار" data-i18n-en="Version">نسخه</span> <?php echo esc_html( defined( 'ESMAIRO_VERSION' ) ? ESMAIRO_VERSION : '2.2.13' ); ?></span>
        <h1 data-i18n-fa="<?php echo esc_attr( get_the_title() ); ?>" data-i18n-ar="<?php echo esc_attr( $ar ); ?>" data-i18n-en="<?php echo esc_attr( $en ); ?>"><?php the_title(); ?></h1>
        <div class="esm-product-lead" data-i18n-fa="<?php echo esc_attr( wp_strip_all_tags( get_the_content() ) ); ?>" data-i18n-ar="<?php echo esc_attr( $desc_ar ); ?>" data-i18n-en="<?php echo esc_attr( $desc_en ); ?>"><?php the_content(); ?></div>
        <div class="esm-product-rating" aria-label="امتیاز قالب" data-i18n-aria-label="ratingTitle"><strong><?php echo $average ? esc_html( number_format_i18n( $average, 1 ) ) : '—'; ?></strong> <span class="esm-review-stars"><?php echo esc_html( $average ? str_repeat( '★', (int) round( $average ) ) . str_repeat( '☆', 5 - (int) round( $average ) ) : '☆☆☆☆☆' ); ?></span> <span class="esm-muted">(<?php echo esc_html( number_format_i18n( count( $ratings ) ) ); ?>)</span></div>
        <div class="esm-product-buy">
          <div class="esm-product-price-stack"><strong class="esm-price esm-accent" data-esm-product-price data-discount="<?php echo esc_attr( $discount_percent ); ?>" data-usdt="<?php echo esc_attr( $usdt ); ?>" data-toman="<?php echo esc_attr( $toman ); ?>"><?php echo esc_html( number_format_i18n( $discounted_toman ) . ' تومان' ); ?></strong><del class="esm-original-price" data-esm-original-price <?php echo $discount_percent ? '' : 'hidden'; ?>><?php echo esc_html( number_format_i18n( $toman ) . ' تومان' ); ?></del><span class="esm-sale-badge" data-esm-discount-badge <?php echo $discount_percent ? '' : 'hidden'; ?>>−<?php echo esc_html( $discount_percent ); ?>%</span></div>
          <?php if ( current_user_can( 'manage_options' ) ) : ?>
            <a class="esm-btn" href="<?php echo esc_url( admin_url( 'admin-post.php?action=esmairo_download_template&slug=' . rawurlencode( $slug ) ) ); ?>">دانلود ZIP مدیر</a>
            <a class="esm-btn esm-btn-ghost" href="<?php echo esc_url( get_edit_post_link( $id ) ); ?>">ویرایش محصول</a>
          <?php else : ?>
            <button class="esm-btn" type="button" data-i18n="addToCart" data-esm-add-cart="<?php echo esc_attr( $slug ); ?>">افزودن به سبد خرید</button>
          <?php endif; ?>
        </div>
      </div>
      <div class="esm-product-cover">
        <?php if ( has_post_thumbnail() ) : the_post_thumbnail( 'large', array( 'class' => 'esm-product-image' ) ); else : ?>
          <img class="esm-product-image" src="<?php echo esc_url( $preview_cover ); ?>" alt="<?php echo esc_attr( get_the_title() . ' — ' . $cat_fa ); ?>" data-i18n-alt-fa="<?php echo esc_attr( get_the_title() . ' — ' . $cat_fa ); ?>" data-i18n-alt-ar="<?php echo esc_attr( $ar . ' — ' . $cat_ar ); ?>" data-i18n-alt-en="<?php echo esc_attr( $en . ' — ' . $cat_en ); ?>" loading="eager" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='<?php echo esc_url( $preview_fallback ); ?>';">
        <?php endif; ?>
      </div>
    </header>

    <section class="esm-section esm-preview-section" aria-labelledby="esm-preview-heading">
      <div class="esm-sec-head"><div><span class="esm-pill" data-i18n="previewBadge">پیش‌نمایش ESMAIRO</span><h2 id="esm-preview-heading" data-i18n-fa="پیش‌نمایش تعاملی" data-i18n-ar="معاينة تفاعلية" data-i18n-en="Interactive preview">پیش‌نمایش تعاملی</h2><p class="esm-muted" data-i18n-fa="پیش‌نمایش را در اندازه‌های مختلف، راست‌چین یا چپ‌چین و تم روشن یا تیره امتحان کنید." data-i18n-ar="جرّب المعاينة بأحجام واتجاهات وأوضاع ألوان مختلفة." data-i18n-en="Try the preview at different sizes, text directions and color themes.">پیش‌نمایش را در اندازه‌های مختلف، راست‌چین یا چپ‌چین و تم روشن یا تیره امتحان کنید.</p></div></div>
      <div class="esm-preview-toolbar" role="toolbar" aria-label="تنظیمات پیش‌نمایش" data-i18n-aria-label="previewControls">
        <div class="esm-preview-group" aria-label="اندازه دستگاه" data-i18n-aria-label="deviceSize">
          <button type="button" class="esm-preview-control is-active" data-preview-device="desktop" data-i18n-fa="دسکتاپ" data-i18n-ar="سطح المكتب" data-i18n-en="Desktop">دسکتاپ</button>
          <button type="button" class="esm-preview-control" data-preview-device="tablet" data-i18n-fa="تبلت" data-i18n-ar="جهاز لوحي" data-i18n-en="Tablet">تبلت</button>
          <button type="button" class="esm-preview-control" data-preview-device="mobile" data-i18n-fa="موبایل" data-i18n-ar="الهاتف" data-i18n-en="Mobile">موبایل</button>
        </div>
        <div class="esm-preview-group" aria-label="جهت متن" data-i18n-aria-label="textDirection">
          <button type="button" class="esm-preview-control is-active" data-preview-dir="rtl" data-i18n-fa="راست‌چین" data-i18n-ar="من اليمين إلى اليسار" data-i18n-en="RTL">راست‌چین</button>
          <button type="button" class="esm-preview-control" data-preview-dir="ltr" data-i18n-fa="چپ‌چین" data-i18n-ar="من اليسار إلى اليمين" data-i18n-en="LTR">چپ‌چین</button>
        </div>
        <div class="esm-preview-group" aria-label="رنگ‌بندی" data-i18n-aria-label="colorScheme">
          <button type="button" class="esm-preview-control is-active" data-preview-theme="light" data-i18n-fa="روشن" data-i18n-ar="فاتح" data-i18n-en="Light">روشن</button>
          <button type="button" class="esm-preview-control" data-preview-theme="dark" data-i18n-fa="تاریک" data-i18n-ar="داكن" data-i18n-en="Dark">تاریک</button>
        </div>
        <button type="button" class="esm-preview-control" data-preview-expand aria-pressed="false" data-i18n-fa="بزرگ‌نمایی پیش‌نمایش" data-i18n-ar="تكبير المعاينة" data-i18n-en="Expand preview">بزرگ‌نمایی پیش‌نمایش</button>
      </div>
      <div class="esm-preview-stage" data-preview-stage>
        <button type="button" class="esm-preview-control esm-preview-fullscreen-exit" data-preview-exit hidden data-i18n-fa="بازگشت به اندازهٔ عادی" data-i18n-ar="العودة إلى الحجم العادي" data-i18n-en="Return to normal size">بازگشت به اندازهٔ عادی</button>
        <div class="esm-preview-device" data-device="desktop">
          <div class="esm-preview-browser"><i></i><i></i><i></i><span><?php echo esc_html( $slug ); ?>.example</span></div>
          <div class="esm-preview-site" data-preview-site dir="rtl" data-theme="light">
            <div class="esm-preview-nav"><strong><?php echo esc_html( get_bloginfo( 'name' ) ?: 'ESMAIRO' ); ?></strong><nav aria-label="صفحات پیش‌نمایش">
              <button type="button" data-preview-page="home" class="is-current" data-i18n-fa="خانه" data-i18n-ar="الرئيسية" data-i18n-en="Home">خانه</button><button type="button" data-preview-page="about" data-i18n-fa="درباره" data-i18n-ar="من نحن" data-i18n-en="About">درباره</button><button type="button" data-preview-page="services" data-i18n-fa="خدمات" data-i18n-ar="الخدمات" data-i18n-en="Services">خدمات</button><button type="button" data-preview-page="gallery" data-i18n-fa="گالری" data-i18n-ar="المعرض" data-i18n-en="Gallery">گالری</button><button type="button" data-preview-page="contact" data-i18n-fa="تماس" data-i18n-ar="اتصل بنا" data-i18n-en="Contact">تماس</button>
            </nav><span class="esm-preview-local-label" data-i18n-fa="پیش‌نمایش تعاملی" data-i18n-ar="معاينة تفاعلية" data-i18n-en="Interactive preview">پیش‌نمایش تعاملی</span></div>
            <div class="esm-preview-pages">
              <section data-preview-view="home" class="esm-preview-page is-current"><div class="esm-preview-hero"><div><span class="esm-preview-pill" data-i18n-fa="<?php echo esc_attr( $cat_fa ); ?>" data-i18n-ar="<?php echo esc_attr( $cat_ar ); ?>" data-i18n-en="<?php echo esc_attr( $cat_en ); ?>"><?php echo esc_html( $cat_fa ); ?></span><h3 data-i18n-fa="<?php echo esc_attr( get_the_title() ); ?>" data-i18n-ar="<?php echo esc_attr( $ar ); ?>" data-i18n-en="<?php echo esc_attr( $en ); ?>"><?php echo esc_html( get_the_title() ); ?></h3><p data-i18n-fa="<?php echo esc_attr( wp_strip_all_tags( get_the_content() ) ); ?>" data-i18n-ar="<?php echo esc_attr( $desc_ar ); ?>" data-i18n-en="<?php echo esc_attr( $desc_en ); ?>"><?php echo esc_html( wp_strip_all_tags( get_the_content() ) ); ?></p><button class="esm-preview-cta" type="button" data-preview-page="services" data-i18n-fa="دیدن خدمات" data-i18n-ar="عرض الخدمات" data-i18n-en="See services">دیدن خدمات</button></div><img class="esm-preview-cover" src="<?php echo esc_url( $preview_cover ); ?>" alt="<?php echo esc_attr( get_the_title() . ' — ' . $cat_fa ); ?>" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='<?php echo esc_url( $preview_fallback ); ?>';"></div><div class="esm-preview-home-strip"><strong data-i18n-fa="طراحی حرفه‌ای برای کسب‌وکار شما" data-i18n-ar="تصميم احترافي لنشاطك التجاري" data-i18n-en="Professional design for your business">طراحی حرفه‌ای برای کسب‌وکار شما</strong><span data-i18n-fa="ریسپانسیو · قابل سفارشی‌سازی · سازگار با وردپرس" data-i18n-ar="متجاوب · قابل للتخصيص · متوافق مع ووردبريس" data-i18n-en="Responsive · customizable · WordPress-ready">ریسپانسیو · قابل سفارشی‌سازی · سازگار با وردپرس</span></div></section>
              <section data-preview-view="about" class="esm-preview-page"><div class="esm-preview-content"><span class="esm-preview-pill" data-i18n-fa="<?php echo esc_attr( 'ESMAIRO · ' . $cat_fa ); ?>" data-i18n-ar="<?php echo esc_attr( 'ESMAIRO · ' . $cat_ar ); ?>" data-i18n-en="<?php echo esc_attr( 'ESMAIRO · ' . $cat_en ); ?>">ESMAIRO · <?php echo esc_html( $cat_fa ); ?></span><h3 data-i18n-fa="دربارهٔ ما" data-i18n-ar="من نحن" data-i18n-en="About us">دربارهٔ ما</h3><p data-i18n-fa="<?php echo esc_attr( wp_strip_all_tags( get_the_content() ) ); ?>" data-i18n-ar="<?php echo esc_attr( $desc_ar ); ?>" data-i18n-en="<?php echo esc_attr( $desc_en ); ?>"><?php echo esc_html( wp_strip_all_tags( get_the_content() ) ); ?></p><img class="esm-preview-wide-image" src="<?php echo esc_url( $preview_images[1] ?? $preview_cover ); ?>" alt="تصویر محیط <?php echo esc_attr( $cat_fa ); ?>" data-i18n-alt-fa="<?php echo esc_attr( 'تصویر محیط ' . $cat_fa ); ?>" data-i18n-alt-ar="<?php echo esc_attr( 'صورة المكان ' . $cat_ar ); ?>" data-i18n-alt-en="<?php echo esc_attr( $cat_en . ' environment' ); ?>" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='<?php echo esc_url( $preview_fallback ); ?>';"></div></section>
              <section data-preview-view="services" class="esm-preview-page"><div class="esm-preview-content"><h3 data-i18n-fa="خدمات و امکانات" data-i18n-ar="الخدمات والميزات" data-i18n-en="Services & features">خدمات و امکانات</h3><p data-i18n-fa="بخش‌های اصلی متناسب با حوزهٔ کسب‌وکار" data-i18n-ar="أقسام أساسية مناسبة لمجال النشاط" data-i18n-en="Core sections tailored to this business">بخش‌های اصلی متناسب با حوزهٔ کسب‌وکار</p><div class="esm-preview-cards">
                <?php foreach ( array_slice( $fa_features, 0, 3, true ) as $i => $feature ) : ?><article><span class="esm-preview-icon">✦</span><strong data-i18n-fa="<?php echo esc_attr( $feature ); ?>" data-i18n-ar="<?php echo esc_attr( $ar_features[ $i ] ?? $feature ); ?>" data-i18n-en="<?php echo esc_attr( $en_features[ $i ] ?? $feature ); ?>"><?php echo esc_html( $feature ); ?></strong><p data-i18n-fa="بخشی آماده و قابل ویرایش برای نیازهای همین کسب‌وکار." data-i18n-ar="قسم مصمم ليتناسب مع احتياجات هذا النشاط." data-i18n-en="A ready-to-edit section tailored to this business.">بخشی آماده و قابل ویرایش برای نیازهای همین کسب‌وکار.</p></article><?php endforeach; ?>
                <?php if ( ! $fa_features ) : ?><article><span class="esm-preview-icon">✦</span><strong data-i18n-fa="محصولات منتخب" data-i18n-ar="منتجات مختارة" data-i18n-en="Featured products">محصولات منتخب</strong><p data-i18n-fa="بخش‌های اصلی را از پیشخوان وردپرس ویرایش کنید." data-i18n-ar="حرر الأقسام الرئيسية من لوحة ووردبريس." data-i18n-en="Edit the core sections in the WordPress dashboard.">بخش‌های اصلی را از پیشخوان وردپرس ویرایش کنید.</p></article><article><span class="esm-preview-icon">◈</span><strong data-i18n-fa="درباره ما" data-i18n-ar="من نحن" data-i18n-en="About us">درباره ما</strong><p data-i18n-fa="صفحهٔ معرفی اختصاصی کسب‌وکار شما." data-i18n-ar="صفحة تعريف خاصة بنشاطك التجاري." data-i18n-en="A dedicated introduction page for your business.">صفحهٔ معرفی اختصاصی کسب‌وکار شما.</p></article><article><span class="esm-preview-icon">↗</span><strong data-i18n-fa="تماس و پشتیبانی" data-i18n-ar="الاتصال والدعم" data-i18n-en="Contact & support">تماس و پشتیبانی</strong><p data-i18n-fa="راه‌های ارتباطی و ساعت کاری." data-i18n-ar="وسائل التواصل وساعات العمل." data-i18n-en="Contact channels and business hours.">راه‌های ارتباطی و ساعت کاری.</p></article><?php endif; ?>
              </div></div></section>
              <section data-preview-view="gallery" class="esm-preview-page"><div class="esm-preview-content"><h3 data-i18n-fa="گالری تصاویر" data-i18n-ar="معرض الصور" data-i18n-en="Photo gallery">گالری تصاویر</h3><p data-i18n-fa="تصاویر واقعی مرتبط با دسته‌بندی این قالب" data-i18n-ar="صور حقيقية مرتبطة بفئة هذا القالب" data-i18n-en="Real photos related to this theme category">تصاویر واقعی مرتبط با دسته‌بندی این قالب</p><div class="esm-preview-gallery">
                <?php foreach ( array_slice( $preview_images, 0, 3 ) as $image_index => $image_url ) : ?><figure><img src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo esc_attr( $cat_fa . ' — تصویر ' . ( $image_index + 1 ) ); ?>" data-i18n-alt-fa="<?php echo esc_attr( $cat_fa . ' — تصویر ' . ( $image_index + 1 ) ); ?>" data-i18n-alt-ar="<?php echo esc_attr( $cat_ar . ' — الصورة ' . ( $image_index + 1 ) ); ?>" data-i18n-alt-en="<?php echo esc_attr( $cat_en . ' — image ' . ( $image_index + 1 ) ); ?>" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='<?php echo esc_url( $preview_fallback ); ?>';"><figcaption data-i18n-fa="<?php echo esc_attr( $cat_fa ); ?>" data-i18n-ar="<?php echo esc_attr( $cat_ar ); ?>" data-i18n-en="<?php echo esc_attr( $cat_en ); ?>"><?php echo esc_html( $cat_fa ); ?></figcaption></figure><?php endforeach; ?>
              </div></div></section>
              <section data-preview-view="contact" class="esm-preview-page"><div class="esm-preview-contact"><div><span class="esm-preview-pill" data-i18n-fa="با ما در ارتباط باشید" data-i18n-ar="تواصل معنا" data-i18n-en="Get in touch">با ما در ارتباط باشید</span><h3 data-i18n-fa="آمادهٔ شروع هستید؟" data-i18n-ar="هل أنت مستعد للبدء؟" data-i18n-en="Ready to get started?">آمادهٔ شروع هستید؟</h3><p data-i18n-fa="برای دریافت اطلاعات و ثبت درخواست با ما تماس بگیرید." data-i18n-ar="تواصل معنا للحصول على المعلومات أو تقديم طلب." data-i18n-en="Contact us for more information or to make a request.">برای دریافت اطلاعات و ثبت درخواست با ما تماس بگیرید.</p></div><a class="esm-preview-cta" href="<?php echo esc_url( home_url( '/?esmairo_page=contact' ) ); ?>" data-i18n-fa="تماس با ما" data-i18n-ar="اتصل بنا" data-i18n-en="Contact us">تماس با ما</a></div></section>
            </div>
            <footer class="esm-preview-footer">© <?php echo esc_html( gmdate( 'Y' ) ); ?> ESMAIRO</footer>
          </div>
        </div>
      </div>
    </section>

    <section class="esm-section esm-detail-grid">
      <div class="esm-glass esm-card"><h2 data-i18n-fa="توضیحات قالب" data-i18n-ar="وصف القالب" data-i18n-en="Theme description">توضیحات قالب</h2><div class="esm-prose" data-i18n-fa="<?php echo esc_attr( wp_strip_all_tags( get_the_content() ) ); ?>" data-i18n-ar="<?php echo esc_attr( $desc_ar ); ?>" data-i18n-en="<?php echo esc_attr( $desc_en ); ?>"><?php echo esc_html( wp_strip_all_tags( get_the_content() ) ); ?></div></div>
      <div class="esm-glass esm-card"><h2 data-i18n-fa="امکانات" data-i18n-ar="الميزات" data-i18n-en="Features">امکانات</h2><ul class="esm-feature-list" data-feature-list>
        <?php foreach ( $fa_features as $i => $feature ) : ?>
          <li><span>✓</span><span data-i18n-fa="<?php echo esc_attr( $feature ); ?>" data-i18n-ar="<?php echo esc_attr( $ar_features[ $i ] ?? $feature ); ?>" data-i18n-en="<?php echo esc_attr( $en_features[ $i ] ?? $feature ); ?>"><?php echo esc_html( $feature ); ?></span></li>
        <?php endforeach; ?>
        <?php if ( ! $fa_features ) : ?><li><span>✓</span><span data-i18n-fa="واکنش‌گرا و سازگار با موبایل" data-i18n-ar="متجاوب ومتوافق مع الهواتف" data-i18n-en="Responsive and mobile-friendly">واکنش‌گرا و سازگار با موبایل</span></li><li><span>✓</span><span data-i18n-fa="قابل ویرایش از پیشخوان وردپرس" data-i18n-ar="قابل للتحرير من لوحة ووردبريس" data-i18n-en="Editable in the WordPress dashboard">قابل ویرایش از پیشخوان وردپرس</span></li><li><span>✓</span><span data-i18n-fa="پشتیبانی از Elementor" data-i18n-ar="يدعم Elementor" data-i18n-en="Elementor compatible">پشتیبانی از Elementor</span></li><?php endif; ?>
      </ul></div>
    </section>
    <section class="esm-section esm-glass esm-card esm-reviews"><h2 data-i18n-fa="نظرها و امتیاز مشتریان" data-i18n-ar="آراء وتقييمات العملاء" data-i18n-en="Customer reviews & ratings">نظرها و امتیاز مشتریان</h2><?php if ( comments_open() || get_comments_number() ) comments_template(); ?></section>
  </article>
</main>
<script>
(function(){
  var page=document.querySelector('.esm-product-detail'); if(!page) return;
  var device=page.querySelector('.esm-preview-device'),site=page.querySelector('[data-preview-site]'),stage=page.querySelector('[data-preview-stage]'),expand=page.querySelector('[data-preview-expand]'),exit=page.querySelector('[data-preview-exit]');
  var expanded=false;
  function setExpanded(value){expanded=!!value;stage.classList.toggle('is-expanded',expanded);exit.hidden=!expanded;expand.setAttribute('aria-pressed',expanded?'true':'false');var lang=document.documentElement.lang||'fa';expand.textContent=expanded?(lang==='en'?'Return to normal size':lang==='ar'?'العودة إلى الحجم العادي':'بازگشت به اندازهٔ عادی'):(lang==='en'?'Expand preview':lang==='ar'?'تكبير المعاينة':'بزرگ‌نمایی پیش‌نمایش');if(expanded){document.body.style.overflow='hidden';document.documentElement.style.overflow='hidden';}else{document.body.style.overflow='';document.documentElement.style.overflow='';}}
  expand.addEventListener('click',function(){setExpanded(!expanded);});
  exit.addEventListener('click',function(){setExpanded(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&expanded)setExpanded(false);});
  function activatePage(key){
    site.querySelectorAll('[data-preview-view]').forEach(function(view){view.classList.toggle('is-current',view.getAttribute('data-preview-view')===key);});
    site.querySelectorAll('[data-preview-page]').forEach(function(button){var active=button.getAttribute('data-preview-page')===key;button.classList.toggle('is-current',active);button.setAttribute('aria-current',active?'page':'false');});
    site.scrollTop=0;
  }
  var darkObserver=new MutationObserver(function(){var dark=document.documentElement.classList.contains('dark');site.setAttribute('data-theme',dark?'dark':'light');site.setAttribute('dir',document.documentElement.dir||'rtl');if(expanded)setExpanded(true);page.querySelectorAll('[data-preview-theme]').forEach(function(x){x.classList.toggle('is-active',x.getAttribute('data-preview-theme')===(dark?'dark':'light'));});});
  darkObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class','dir','lang']});
  site.setAttribute('data-theme',document.documentElement.classList.contains('dark')?'dark':'light');
  page.addEventListener('click',function(e){
    var b=e.target.closest('[data-preview-page]'); if(b&&site.contains(b)){activatePage(b.getAttribute('data-preview-page'));return;}
    b=e.target.closest('[data-preview-device],[data-preview-dir],[data-preview-theme]'); if(!b) return;
    if(b.hasAttribute('data-preview-device')){device.setAttribute('data-device',b.getAttribute('data-preview-device'));page.querySelectorAll('[data-preview-device]').forEach(function(x){x.classList.toggle('is-active',x===b);});}
    if(b.hasAttribute('data-preview-dir')){site.setAttribute('dir',b.getAttribute('data-preview-dir'));page.querySelectorAll('[data-preview-dir]').forEach(function(x){x.classList.toggle('is-active',x===b);});}
    if(b.hasAttribute('data-preview-theme')){site.setAttribute('data-theme',b.getAttribute('data-preview-theme'));page.querySelectorAll('[data-preview-theme]').forEach(function(x){x.classList.toggle('is-active',x===b);});}
  });
})();
</script>
<?php endwhile; get_footer(); ?>
