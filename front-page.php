<?php
/**
 * Complete Multi-Page & 100% Live 3-Language (fa / ar / en) ESMAIRO WordPress Front Controller:
 *  - Every static text element (including `.esm-glass-strong.esm-hero` on ALL views) carries
 *    `data-i18n` / `data-i18n-fa|ar|en` so switching language updates the ENTIRE page immediately.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();

$catalog = function_exists( 'esmairo_get_public_catalog' ) ? esmairo_get_public_catalog() : array( 'categories' => array(), 'templates' => array(), 'apps' => array() );
$view    = isset( $_GET['esmairo_page'] ) ? sanitize_key( wp_unslash( $_GET['esmairo_page'] ) ) : 'home';
$cat_key = isset( $_GET['cat'] ) ? sanitize_key( wp_unslash( $_GET['cat'] ) ) : 'all';
$selected_guide = isset( $_GET['guide'] ) ? sanitize_key( wp_unslash( $_GET['guide'] ) ) : 'wordpress';
if ( ! in_array( $selected_guide, array( 'wordpress', 'windows', 'android' ), true ) ) {
    $selected_guide = 'wordpress';
}

$tpl_url     = add_query_arg( array( 'esmairo_page' => 'templates' ), home_url( '/' ) );
$apps_url    = add_query_arg( array( 'esmairo_page' => 'apps' ), home_url( '/' ) );
$install_url = add_query_arg( array( 'esmairo_page' => 'install' ), home_url( '/' ) );
$apps_platform = isset( $_GET['platform'] ) ? sanitize_key( wp_unslash( $_GET['platform'] ) ) : '';
if ( ! in_array( $apps_platform, array( '', 'windows', 'android' ), true ) ) {
    $apps_platform = '';
}
$apps_for_listing = array_values( array_filter( (array) $catalog['apps'], function ( $app ) use ( $apps_platform ) {
    if ( 'windows' === $apps_platform ) return ! empty( $app['windows'] );
    if ( 'android' === $apps_platform ) return ! empty( $app['android']['fa'] ) || ! empty( $app['android']['global'] );
    return true;
} ) );
$tpl_count   = count( $catalog['templates'] );
$apps_count  = count( $catalog['apps'] );
$windows_apps_count = count( array_filter( $catalog['apps'], function ( $app ) { return ! empty( $app['windows'] ); } ) );
$android_apps_count = count( array_filter( $catalog['apps'], function ( $app ) { return ! empty( $app['android']['fa'] ) || ! empty( $app['android']['global'] ); } ) );
$plugins_count = count( $catalog['plugins'] ?? array() );
$scripts_count = count( $catalog['scripts'] ?? array() );

$use_custom_page = false;
if ( 'home' === $view && is_page() && have_posts() ) {
    the_post();
    if ( '' !== trim( get_the_content() ) ) {
        $use_custom_page = true;
    }
}
?>
<main class="esm-main esm-page-w">
  <?php if ( $use_custom_page ) : ?>
    <article <?php post_class(); ?>><?php the_content(); ?></article>

  <?php elseif ( is_search() ) : ?>
    <section class="esm-glass-strong esm-hero"><h1 data-i18n="searchResultsTitle">نتایج جستجو</h1><p class="esm-muted"><span data-i18n="searchFor">جستجو برای:</span> <?php echo esc_html( get_search_query() ); ?></p></section>
    <section class="esm-section"><div class="esm-grid-3">
      <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
        <article class="esm-glass esm-card"><?php if ( has_post_thumbnail() ) : ?><a href="<?php the_permalink(); ?>"><?php the_post_thumbnail( 'medium', array( 'class' => 'esm-card-img' ) ); ?></a><?php endif; ?><h2 style="font-size:1.1rem"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2><p class="esm-muted"><?php echo esc_html( wp_trim_words( get_the_excerpt() ?: get_the_content(), 32 ) ); ?></p><a class="esm-accent" href="<?php the_permalink(); ?>" data-i18n="readMore">ادامه مطلب</a></article>
      <?php endwhile; the_posts_pagination(); else : ?><p class="esm-muted" data-i18n="searchNoResults">موردی پیدا نشد. واژهٔ دیگری را جستجو کنید.</p><?php endif; ?>
    </div></section>

  <?php elseif ( 'templates' === $view ) : ?>
    <!-- DEDICATED CATEGORY / TEMPLATES PAGE -->
    <section class="esm-glass-strong esm-hero">
      <div style="margin-bottom:.75rem">
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="esm-accent" style="font-size:.84rem;font-weight:700" data-i18n="backHome">↩ بازگشت به خانه</a>
      </div>
      <h1 id="esm-cat-page-title" data-i18n="readyTemplatesTitle">قالب‌های آماده</h1>
      <p id="esm-cat-page-sub" class="esm-muted" style="max-width:44rem;margin:0" data-i18n="readyTemplatesSub">قالب‌های آماده برای هر کسب‌وکار با نام، پیش‌نمایش زنده و دانلود مستقیم.</p>
      <div style="display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1.25rem;align-items:center">
        <select id="esm-catalog-select" class="esm-select" aria-label="Category filter">
          <option
            value="all"
            <?php selected( $cat_key, 'all' ); ?>
            data-i18n-fa="<?php echo esc_attr( 'همه دسته‌بندی‌ها (' . $tpl_count . ')' ); ?>"
            data-i18n-ar="<?php echo esc_attr( 'كل التصنيفات (' . $tpl_count . ')' ); ?>"
            data-i18n-en="<?php echo esc_attr( 'All categories (' . $tpl_count . ')' ); ?>"
          >همه دسته‌بندی‌ها (<?php echo $tpl_count; ?>)</option>
          <?php foreach ( $catalog['categories'] as $c ) : ?>
            <option
              value="<?php echo esc_attr( $c['key'] ); ?>"
              <?php selected( $cat_key, $c['key'] ); ?>
              data-i18n-fa="<?php echo esc_attr( $c['label']['fa'] ?? $c['short'] ); ?>"
              data-i18n-ar="<?php echo esc_attr( $c['label']['ar'] ?? $c['short'] ); ?>"
              data-i18n-en="<?php echo esc_attr( $c['label']['en'] ?? $c['short'] ); ?>"
            ><?php echo esc_html( $c['label']['fa'] ); ?></option>
          <?php endforeach; ?>
        </select>
        <input id="esm-catalog-search" type="search" class="esm-input" style="max-width:280px" data-i18n-placeholder="searchTemplatesPlaceholder" placeholder="جستجوی قالب...">
      </div>
    </section>

    <section class="esm-section">
      <div id="esm-catalog-grid" class="esm-grid-3"></div>
      <div style="text-align:center;margin-top:1.25rem">
        <button id="esm-load-more" type="button" class="esm-btn esm-btn-ghost" style="display:none" data-i18n="loadMore">نمایش قالب‌های بیشتر</button>
      </div>
    </section>

  <?php elseif ( 'apps' === $view ) : ?>
    <!-- DEDICATED APPS PAGE -->
    <section class="esm-glass-strong esm-hero">
      <span class="esm-pill">ESMAIRO</span>
      <h1 data-i18n="<?php echo 'windows' === $apps_platform ? 'appsWindows' : ( 'android' === $apps_platform ? 'appsAndroid' : 'apps' ); ?>"><?php echo 'windows' === $apps_platform ? 'برنامه Windows' : ( 'android' === $apps_platform ? 'برنامه Android' : 'برنامه‌ها' ); ?></h1>
      <p class="esm-muted" style="max-width:42rem;margin:0" data-i18n="appsHeroSub">برنامه‌های ویندوز و موبایل ESMAIRO با دانلود مستقیم و راهنمای نصب.</p>
    </section>
    <?php if ( ! empty( $apps_for_listing ) ) : ?><section class="esm-section">
      <div class="esm-grid-3">
        <?php foreach ( $apps_for_listing as $app ) : ?>
          <article class="esm-glass esm-card">
            <?php if ( ! empty( $app['previewImage'] ) ) : ?><a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>"><img class="esm-card-img" src="<?php echo esc_url( $app['previewImage'] ); ?>" alt="<?php echo esc_attr( $app['localizedName']['fa'] ?? $app['name'] ); ?>" loading="lazy"></a><?php endif; ?>
            <strong style="font-size:1.12rem"><a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>" data-i18n-fa="<?php echo esc_attr( $app['localizedName']['fa'] ?? $app['name'] ); ?>" data-i18n-ar="<?php echo esc_attr( $app['localizedName']['ar'] ?? $app['name'] ); ?>" data-i18n-en="<?php echo esc_attr( $app['localizedName']['en'] ?? $app['name'] ); ?>"><?php echo esc_html( $app['localizedName']['fa'] ?? $app['name'] ); ?></a></strong>
            <span class="esm-muted" style="font-size:.78rem">v<?php echo esc_html( $app['version'] ); ?> · <span data-i18n="<?php echo 'windows' === $apps_platform ? 'appsWindows' : ( 'android' === $apps_platform ? 'appsAndroid' : 'winAndAndroid' ); ?>"><?php echo 'windows' === $apps_platform ? 'Windows' : ( 'android' === $apps_platform ? 'Android' : 'ویندوز و اندروید' ); ?></span></span>
            <small class="esm-product-tagline esm-muted" data-i18n-fa="<?php echo esc_attr( $app['tagline']['fa'] ?? '' ); ?>" data-i18n-ar="<?php echo esc_attr( $app['tagline']['ar'] ?? '' ); ?>" data-i18n-en="<?php echo esc_attr( $app['tagline']['en'] ?? '' ); ?>"><?php echo esc_html( $app['tagline']['fa'] ?? '' ); ?></small>
            <p
              class="esm-muted"
              style="margin:0;font-size:.86rem"
              data-i18n-fa="<?php echo esc_attr( $app['desc']['fa'] ?? '' ); ?>"
              data-i18n-ar="<?php echo esc_attr( $app['desc']['ar'] ?? '' ); ?>"
              data-i18n-en="<?php echo esc_attr( $app['desc']['en'] ?? '' ); ?>"
            ><?php echo esc_html( $app['desc']['fa'] ); ?></p>
            <div class="esm-app-downloads">
              <?php echo esmairo_render_regional_download_link( $app['windowsInstaller'] ?? array(), 'esm-btn esm-btn-sm', array( 'fa' => 'دانلود نسخهٔ نصب‌شدنی ویندوز', 'ar' => 'تنزيل إصدار Windows القابل للتثبيت', 'en' => 'Download Windows installer' ) ); ?>
              <?php echo esmairo_render_regional_download_link( $app['windowsPortable'] ?? array(), 'esm-btn esm-btn-sm esm-btn-ghost', array( 'fa' => 'دانلود نسخهٔ پرتابل ویندوز', 'ar' => 'تنزيل إصدار Windows المحمول', 'en' => 'Download Windows portable' ) ); ?>
              <?php echo esmairo_render_regional_download_link( $app['android'] ?? array(), 'esm-btn esm-btn-sm', array( 'fa' => 'دانلود برنامه اندروید', 'ar' => 'تنزيل تطبيق Android', 'en' => 'Download Android app' ) ); ?>
            </div>
            <a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>" class="esm-btn esm-btn-sm esm-btn-ghost" style="margin-top:auto">مشاهدهٔ جزئیات</a>
          </article>
        <?php endforeach; ?>
      </div>
    </section><?php else : ?>
      <section class="esm-section"><p class="esm-muted" data-i18n="noAppsForPlatform">فعلاً برنامه‌ای برای این سیستم‌عامل منتشر نشده است.</p></section>
    <?php endif; ?>

  <?php elseif ( 'install' === $view ) : ?>
    <section class="esm-glass-strong esm-hero">
      <span class="esm-pill" data-i18n="installEyebrow">راهنمای کامل</span>
      <h1 data-i18n="navInstall">آموزش نصب</h1>
      <p class="esm-muted" style="max-width:42rem;margin:0" data-i18n="installSelectPlatform">مسیر موردنیاز را انتخاب کنید تا آموزش اختصاصی آن نمایش داده شود.</p>
    </section>
    <section class="esm-section">
      <div class="esm-preview-group esm-install-choice" role="tablist" aria-label="Installation platform">
        <button class="esm-preview-control <?php echo 'wordpress' === $selected_guide ? 'is-active' : ''; ?>" type="button" data-install-choice="wordpress" data-i18n="installWpTitle">WordPress</button>
        <button class="esm-preview-control <?php echo 'windows' === $selected_guide ? 'is-active' : ''; ?>" type="button" data-install-choice="windows" data-i18n="installWindowsTitle">Windows</button>
        <button class="esm-preview-control <?php echo 'android' === $selected_guide ? 'is-active' : ''; ?>" type="button" data-install-choice="android" data-i18n="installAndroidTitle">Android</button>
      </div>
      <?php foreach ( array( 'wordpress', 'windows', 'android' ) as $guide_platform ) :
        $guide_steps = array(
          'wordpress' => array( array( 'installWp1', 'فایل ZIP قالب را دریافت و ذخیره کنید.' ), array( 'installWp2', 'وارد پیشخوان وردپرس شوید.' ), array( 'installWp3', 'از نمایش ← پوسته‌ها ← افزودن، فایل ZIP را بارگذاری کنید.' ), array( 'installWp4', 'پوسته را فعال و صفحات سایت را بررسی کنید.' ) ),
          'android' => array( array( 'guideAndroid1', 'فایل نصب را فقط از منبع رسمی دریافت کنید.' ), array( 'guideAndroid2', 'فایل APK را از اعلان دانلود یا پوشهٔ دریافت‌ها باز کنید.' ), array( 'guideAndroid3', 'نام برنامه و مجوزهای درخواست‌شده را بررسی و نصب را تأیید کنید.' ), array( 'guideAndroid4', 'پس از اتمام نصب، برنامه را اجرا کنید.' ) ),
          'windows' => array( array( 'guideWindows1', 'نصب‌کننده را فقط از منبع رسمی دریافت کنید.' ), array( 'guideWindows2', 'پوشهٔ دریافت‌ها را باز و فایل را بررسی کنید.' ), array( 'guideWindows3', 'نصب‌کننده را اجرا و پیام امنیتی را بررسی کنید؛ محافظت را خاموش نکنید.' ), array( 'guideWindows4', 'مراحل نصب را کامل و برنامه را از منوی Start اجرا کنید.' ) ),
        );
      ?>
      <section class="esm-install-platform" data-install-panel="<?php echo esc_attr( $guide_platform ); ?>" <?php echo $selected_guide !== $guide_platform ? 'hidden' : ''; ?>>
        <h2 class="esm-install-subtitle" data-i18n="installTitle_<?php echo esc_attr( $guide_platform ); ?>"><?php echo esc_html( ucfirst( $guide_platform ) ); ?></h2>
        <?php if ( 'wordpress' === $guide_platform ) : ?>
          <div class="esm-install-real-gallery" aria-label="WordPress installation screenshots">
            <figure class="esm-glass esm-install-real-shot"><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/guides/wordpress/themes-screen.png' ); ?>" alt="" data-i18n-alt="guideWpThemesAlt" loading="lazy"><figcaption><span data-i18n="guideWpThemesCaption">صفحهٔ پوسته‌ها در پیشخوان WordPress</span><a href="https://wordpress.org/documentation/article/appearance-themes-screen/" target="_blank" rel="noopener noreferrer" data-i18n="guideImageSource">منبع تصویر</a></figcaption></figure>
            <figure class="esm-glass esm-install-real-shot"><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/guides/wordpress/upload-theme-button.png' ); ?>" alt="" data-i18n-alt="guideWpUploadAlt" loading="lazy"><figcaption><span data-i18n="guideWpUploadCaption">دکمهٔ بارگذاری پوسته</span><a href="https://www.wpzoom.com/blog/wordpress-theme-installation/" target="_blank" rel="noopener noreferrer" data-i18n="guideImageSource">منبع تصویر</a></figcaption></figure>
            <figure class="esm-glass esm-install-real-shot"><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/guides/wordpress/choose-theme-file.jpg' ); ?>" alt="" data-i18n-alt="guideWpFileAlt" loading="lazy"><figcaption><span data-i18n="guideWpFileCaption">انتخاب فایل ZIP قالب</span><a href="https://www.siteground.com/tutorials/wordpress/install-themes" target="_blank" rel="noopener noreferrer" data-i18n="guideImageSource">منبع تصویر</a></figcaption></figure>
            <figure class="esm-glass esm-install-real-shot"><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/guides/wordpress/install-success.png' ); ?>" alt="" data-i18n-alt="guideWpSuccessAlt" loading="lazy"><figcaption><span data-i18n="guideWpSuccessCaption">پیام نصب موفق و فعال‌سازی قالب</span><a href="https://wordpress.org/documentation/article/appearance-themes-screen/" target="_blank" rel="noopener noreferrer" data-i18n="guideImageSource">منبع تصویر</a></figcaption></figure>
          </div>
        <?php elseif ( 'android' === $guide_platform ) : ?>
          <article class="esm-glass esm-card esm-install-safety-guide">
            <h3 data-i18n="playProtectTitle">راهنمای تصویری Play Protect اندروید</h3>
            <figure><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/guides/android-play-protect.png' ); ?>" alt="" data-i18n-alt="installAndroidImageAlt" loading="lazy"><figcaption><a href="https://techysnoop.com/turn-off-google-play-protect-on-android-phone-tv/" target="_blank" rel="noopener noreferrer" data-i18n="guideImageSource">منبع تصویر</a></figcaption></figure>
            <p data-i18n="installAndStep">Android: In Play Store go to profile &gt; Play Protect &gt; Settings. For a verified APK only, temporarily turn off “Scan apps with Play Protect”; turn it back on and scan immediately after installation. Grant unknown-source permission only to the installer you trust.</p>
          </article>
        <?php elseif ( 'windows' === $guide_platform ) : ?>
          <article class="esm-glass esm-card esm-install-safety-guide">
            <h3 data-i18n="smartControlTitle">راهنمای تصویری Smart App Control ویندوز</h3>
            <figure><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/guides/windows-app-browser-control.png' ); ?>" alt="" data-i18n-alt="installWindowsImageAlt" loading="lazy"><figcaption><a href="https://support.microsoft.com/en-us/windows/security/windows-security/app-browser-control-in-the-windows-security-app" target="_blank" rel="noopener noreferrer" data-i18n="guideOfficialSource">راهنمای رسمی Microsoft</a></figcaption></figure>
            <p data-i18n="installWinStep">Windows 11: Open Windows Security &gt; App &amp; browser control &gt; Smart App Control settings. Turn it off only after independently verifying the official installer. Re-enable protection after installation whenever Windows permits.</p>
          </article>
        <?php endif; ?>
        <div class="esm-install-steps">
        <?php foreach ( $guide_steps[ $guide_platform ] as $step_index => $step ) : ?>
          <article class="esm-glass esm-card esm-install-guide"><span class="esm-install-step-number"><?php echo esc_html( number_format_i18n( $step_index + 1 ) ); ?></span><p data-i18n="<?php echo esc_attr( $step[0] ); ?>"><?php echo esc_html( $step[1] ); ?></p></article>
        <?php endforeach; ?>
        </div>
      </section>
      <?php endforeach; ?>
    </section>

  <?php elseif ( 'about' === $view ) : ?>
    <section class="esm-glass-strong esm-hero">
      <span class="esm-pill">ESMAIRO</span>
      <h1 data-i18n="navAbout">درباره ما</h1>
      <p class="esm-muted" style="max-width:44rem;margin:0" data-i18n="aboutIntro">ESMAIRO برای ساخت و ارائه ابزارهای دیجیتال کاربردی، قالب‌های وردپرس و برنامه‌های قابل‌اعتماد فعالیت می‌کند.</p>
    </section>
  <?php elseif ( 'contact' === $view ) : ?>
    <!-- CLEAN EMAIL-ONLY CONTACT PAGE -->
    <section class="esm-glass-strong esm-hero">
      <span class="esm-pill" data-i18n="supportTitle">پشتیبانی</span>
      <h1 data-i18n="navContact">تماس با ما</h1>
      <p class="esm-muted" style="max-width:40rem;margin:0" data-i18n="contactHeroSub">آدرس ایمیل خود را وارد کنید و روی دکمه ارسال بزنید.</p>
    </section>
    <section class="esm-section">
      <div class="esm-glass-strong esm-card" style="max-width:520px;margin-inline:auto">
        <form data-esm-email-form="contact" style="display:grid;gap:.8rem">
          <label class="esm-field"><span data-i18n="emailLabel">آدرس ایمیل</span>
            <input type="email" dir="ltr" required class="esm-input" data-i18n-placeholder="emailPlaceholder" placeholder="آدرس ایمیل خود را وارد کنید...">
          </label>
          <input type="text" name="website" tabindex="-1" autocomplete="off" style="position:absolute;opacity:0;height:0;width:0" aria-hidden="true">
          <button type="submit" class="esm-btn" style="width:100%" data-i18n="sendBtn">ارسال</button>
          <div data-esm-email-status style="display:none"></div>
        </form>
      </div>
    </section>

  <?php else : ?>
    <!-- CLEAN HOME PAGE: FULL 3-LANGUAGE LIVE HERO + ONLY 6 FEATURED TEMPLATES + CATEGORY EXPLORER -->
    <section class="esm-glass-strong esm-hero">
      <span class="esm-pill">ESMAIRO</span>
      <h1>ESMAIRO</h1>
      <p class="esm-muted" style="max-width:42rem;margin:0" data-i18n="heroSubtitle">
        قالب‌های وردپرسی آماده برای هر کسب‌وکار و برنامه‌های کاربردی ویندوز و موبایل.
      </p>
      <div class="esm-actions">
        <a href="<?php echo esc_url( $tpl_url ); ?>" class="esm-btn" data-i18n="heroCtaTemplates">مشاهده قالب‌ها</a>
        <?php if ( $apps_count ) : ?><a href="<?php echo esc_url( $apps_url ); ?>" class="esm-btn esm-btn-ghost" data-i18n="apps">برنامه‌ها</a><?php endif; ?>
        <?php if ( current_user_can( 'manage_options' ) ) : ?>
          <a href="<?php echo esc_url( admin_url( 'admin.php?page=esmairo-settings' ) ); ?>" class="esm-btn esm-btn-ghost" data-i18n="heroAdminBtn">مدیریت قیمت‌ها (ادمین)</a>
        <?php endif; ?>
      </div>
      <div class="esm-stats">
        <div class="esm-surface esm-stat"><strong class="esm-accent"><?php echo esc_html( number_format_i18n( $tpl_count ) ); ?></strong><span data-i18n="statTemplates">قالب آماده</span></div>
        <div class="esm-surface esm-stat"><strong class="esm-accent"><?php echo esc_html( number_format_i18n( $windows_apps_count ) ); ?></strong><span data-i18n="appsWindows">برنامه Windows</span></div>
        <div class="esm-surface esm-stat"><strong class="esm-accent"><?php echo esc_html( number_format_i18n( $android_apps_count ) ); ?></strong><span data-i18n="appsAndroid">برنامه Android</span></div>
        <div class="esm-surface esm-stat"><strong class="esm-accent"><?php echo esc_html( number_format_i18n( $plugins_count ) ); ?></strong><span data-i18n="linePluginsTitle">افزونه‌های WordPress</span></div>
        <div class="esm-surface esm-stat"><strong class="esm-accent"><?php echo esc_html( number_format_i18n( $scripts_count ) ); ?></strong><span data-i18n="lineScriptsTitle">اسکریپت‌ها و کدها</span></div>
      </div>
    </section>

    <!-- 2 Product Lines ONLY -->
    <section class="esm-section">
      <div class="esm-sec-head"><h2 data-i18n="productLinesTitle">محصولات ESMAIRO</h2></div>
      <div class="esm-grid-2">
        <div class="esm-glass esm-card">
          <h3 style="margin:0;font-size:1.15rem" data-i18n="lineWpThemes">قالب وردپرس</h3>
          <p class="esm-muted" style="margin:0;font-size:.9rem" data-i18n="lineWpDesc">قالب‌های منتشرشدهٔ وردپرس را با جزئیات، قیمت و فایل دانلود در کاتالوگ ببینید.</p>
          <a href="<?php echo esc_url( $tpl_url ); ?>" class="esm-accent" style="margin-top:auto;font-weight:700;font-size:.88rem" data-i18n="viewAllArrow">مشاهده همه ←</a>
        </div>
        <?php if ( $apps_count ) : ?><div class="esm-glass esm-card">
          <h3 style="margin:0;font-size:1.15rem" data-i18n="apps">برنامه‌ها</h3>
          <p class="esm-muted" style="margin:0;font-size:.9rem" data-i18n="lineAppsDesc">برنامه‌های ویندوز و موبایل ESMAIRO با دانلود مستقیم و راهنمای نصب تصویری.</p>
          <a href="<?php echo esc_url( $apps_url ); ?>" class="esm-accent" style="margin-top:auto;font-weight:700;font-size:.88rem" data-i18n="viewAllArrow">مشاهده همه ←</a>
        </div><?php endif; ?>
      </div>
    </section>

    <!-- Recent and admin-featured templates on Home Page -->
    <section class="esm-section">
      <div class="esm-sec-head">
        <h2 data-i18n="featuredTitle">قالب‌های ویژه</h2>
        <a
          href="<?php echo esc_url( $tpl_url ); ?>"
          class="esm-accent"
          style="font-size:.88rem;font-weight:700"
          data-i18n-fa="<?php echo esc_attr( 'مشاهده همه (' . $tpl_count . ') ←' ); ?>"
          data-i18n-ar="<?php echo esc_attr( 'عرض الكل (' . $tpl_count . ') ←' ); ?>"
          data-i18n-en="<?php echo esc_attr( 'View all (' . $tpl_count . ') →' ); ?>"
        >مشاهده همه (<?php echo $tpl_count; ?>) ←</a>
      </div>
      <div id="esm-featured-grid" class="esm-grid-3"></div>
    </section>

    <!-- Categories (Groups -> Child Categories -> Clicking any Category opens a NEW dedicated page) -->
    <section id="categories" class="esm-section">
      <div class="esm-sec-head"><h2 data-i18n="categoriesTitle">دسته‌بندی‌ها</h2></div>
      <div id="esm-category-explorer"></div>
    </section>

    <!-- Apps Overview, hidden until a real installer is published -->
    <?php if ( $apps_count ) : ?><section class="esm-section">
      <div class="esm-sec-head">
        <h2 data-i18n="apps">برنامه‌ها</h2>
        <a href="<?php echo esc_url( $apps_url ); ?>" class="esm-accent" style="font-size:.88rem;font-weight:700" data-i18n="viewAllArrow">مشاهده همه ←</a>
      </div>
      <div class="esm-grid-3">
        <?php foreach ( $catalog['apps'] as $app ) : ?>
          <article class="esm-glass esm-card">
            <?php if ( ! empty( $app['previewImage'] ) ) : ?><a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>"><img class="esm-card-img" src="<?php echo esc_url( $app['previewImage'] ); ?>" alt="<?php echo esc_attr( $app['localizedName']['fa'] ?? $app['name'] ); ?>" loading="lazy"></a><?php endif; ?>
            <strong style="font-size:1.08rem"><a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>" data-i18n-fa="<?php echo esc_attr( $app['localizedName']['fa'] ?? $app['name'] ); ?>" data-i18n-ar="<?php echo esc_attr( $app['localizedName']['ar'] ?? $app['name'] ); ?>" data-i18n-en="<?php echo esc_attr( $app['localizedName']['en'] ?? $app['name'] ); ?>"><?php echo esc_html( $app['localizedName']['fa'] ?? $app['name'] ); ?></a></strong>
            <span class="esm-muted" style="font-size:.78rem">v<?php echo esc_html( $app['version'] ); ?> · <span data-i18n="winAndAndroid">ویندوز و اندروید</span></span>
            <p
              class="esm-muted"
              style="margin:0;font-size:.86rem"
              data-i18n-fa="<?php echo esc_attr( $app['tagline']['fa'] ?? '' ); ?>"
              data-i18n-ar="<?php echo esc_attr( $app['tagline']['ar'] ?? '' ); ?>"
              data-i18n-en="<?php echo esc_attr( $app['tagline']['en'] ?? '' ); ?>"
            ><?php echo esc_html( $app['tagline']['fa'] ); ?></p>
            <div class="esm-app-downloads">
              <?php echo esmairo_render_regional_download_link( $app['windowsInstaller'] ?? array(), 'esm-btn esm-btn-sm', array( 'fa' => 'دانلود نسخهٔ نصب‌شدنی ویندوز', 'ar' => 'تنزيل إصدار Windows القابل للتثبيت', 'en' => 'Download Windows installer' ) ); ?>
              <?php echo esmairo_render_regional_download_link( $app['windowsPortable'] ?? array(), 'esm-btn esm-btn-sm esm-btn-ghost', array( 'fa' => 'دانلود نسخهٔ پرتابل ویندوز', 'ar' => 'تنزيل إصدار Windows المحمول', 'en' => 'Download Windows portable' ) ); ?>
              <?php echo esmairo_render_regional_download_link( $app['android'] ?? array(), 'esm-btn esm-btn-sm', array( 'fa' => 'دانلود برنامه اندروید', 'ar' => 'تنزيل تطبيق Android', 'en' => 'Download Android app' ) ); ?>
            </div>
            <a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>" class="esm-btn esm-btn-sm esm-btn-ghost" style="margin-top:auto">مشاهدهٔ جزئیات</a>
          </article>
        <?php endforeach; ?>
      </div>
    </section><?php endif; ?>

    <?php foreach ( array( 'scripts' => 'lineScriptsTitle', 'plugins' => 'linePluginsTitle' ) as $addon_type => $addon_i18n ) : if ( ! empty( $catalog[ $addon_type ] ) ) : ?>
      <section id="<?php echo esc_attr( 'scripts' === $addon_type ? 'esm-scripts-list' : 'esm-plugins-list' ); ?>" class="esm-section"><div class="esm-sec-head"><h2 data-i18n="<?php echo esc_attr( $addon_i18n ); ?>"><?php echo 'scripts' === $addon_type ? 'اسکریپت‌ها و کدها' : 'افزونه‌های WordPress'; ?></h2></div><div class="esm-grid-3">
        <?php foreach ( $catalog[ $addon_type ] as $addon ) : ?><article class="esm-glass esm-card">
          <?php if ( ! empty( $addon['previewImage'] ) ) : ?><img class="esm-card-img" src="<?php echo esc_url( $addon['previewImage'] ); ?>" alt="" loading="lazy"><?php endif; ?>
          <strong data-i18n-fa="<?php echo esc_attr( $addon['localizedName']['fa'] ?? '' ); ?>" data-i18n-ar="<?php echo esc_attr( $addon['localizedName']['ar'] ?? '' ); ?>" data-i18n-en="<?php echo esc_attr( $addon['localizedName']['en'] ?? '' ); ?>"><?php echo esc_html( $addon['localizedName']['fa'] ?? '' ); ?></strong>
          <small class="esm-product-tagline esm-muted" data-i18n-fa="<?php echo esc_attr( $addon['tagline']['fa'] ?? '' ); ?>" data-i18n-ar="<?php echo esc_attr( $addon['tagline']['ar'] ?? '' ); ?>" data-i18n-en="<?php echo esc_attr( $addon['tagline']['en'] ?? '' ); ?>"><?php echo esc_html( $addon['tagline']['fa'] ?? '' ); ?></small>
          <p class="esm-muted" data-i18n-fa="<?php echo esc_attr( $addon['desc']['fa'] ?? '' ); ?>" data-i18n-ar="<?php echo esc_attr( $addon['desc']['ar'] ?? '' ); ?>" data-i18n-en="<?php echo esc_attr( $addon['desc']['en'] ?? '' ); ?>"><?php echo esc_html( $addon['desc']['fa'] ?? '' ); ?></p>
          <?php echo esmairo_render_regional_download_link( $addon['download'] ?? array(), 'esm-btn esm-btn-sm', array( 'fa' => 'دریافت محصول', 'ar' => 'تنزيل المنتج', 'en' => 'Download product' ) ); ?>
        </article><?php endforeach; ?>
      </div></section>
    <?php endif; endforeach; ?>

  <?php endif; ?>
</main>
<?php get_footer(); ?>
