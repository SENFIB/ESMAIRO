<?php
/**
 * Complete Multi-Page & 100% Live 3-Language (fa / ar / en) ESMAIRO WordPress Front Controller:
 *  - Every static text element (including `.esm-glass-strong.esm-hero` on ALL views) carries
 *    `data-i18n` / `data-i18n-fa|ar|en` so switching language updates the ENTIRE page immediately.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();

$catalog = function_exists( 'esmairo_get_catalog' ) ? esmairo_get_catalog() : array( 'categories' => array(), 'templates' => array(), 'apps' => array() );
$view    = isset( $_GET['esmairo_page'] ) ? sanitize_key( wp_unslash( $_GET['esmairo_page'] ) ) : 'home';
$cat_key = isset( $_GET['cat'] ) ? sanitize_key( wp_unslash( $_GET['cat'] ) ) : 'all';

$tpl_url     = add_query_arg( array( 'esmairo_page' => 'templates' ), home_url( '/' ) );
$apps_url    = add_query_arg( array( 'esmairo_page' => 'apps' ), home_url( '/' ) );
$install_url = add_query_arg( array( 'esmairo_page' => 'install' ), home_url( '/' ) );
$tpl_count   = count( $catalog['templates'] );
$apps_count  = count( $catalog['apps'] );
$cat_count   = count( $catalog['categories'] );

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
      <h1 data-i18n="apps">برنامه‌ها</h1>
      <p class="esm-muted" style="max-width:42rem;margin:0" data-i18n="appsHeroSub">برنامه‌های ویندوز و موبایل ESMAIRO با دانلود مستقیم و راهنمای نصب.</p>
    </section>
    <section class="esm-section">
      <div class="esm-grid-3">
        <?php foreach ( $catalog['apps'] as $app ) : ?>
          <article class="esm-glass esm-card">
            <?php if ( ! empty( $app['previewImage'] ) ) : ?><a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>"><img class="esm-card-img" src="<?php echo esc_url( $app['previewImage'] ); ?>" alt="<?php echo esc_attr( $app['localizedName']['fa'] ?? $app['name'] ); ?>" loading="lazy"></a><?php endif; ?>
            <strong style="font-size:1.12rem"><a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>" data-i18n-fa="<?php echo esc_attr( $app['localizedName']['fa'] ?? $app['name'] ); ?>" data-i18n-ar="<?php echo esc_attr( $app['localizedName']['ar'] ?? $app['name'] ); ?>" data-i18n-en="<?php echo esc_attr( $app['localizedName']['en'] ?? $app['name'] ); ?>"><?php echo esc_html( $app['localizedName']['fa'] ?? $app['name'] ); ?></a></strong>
            <span class="esm-muted" style="font-size:.78rem">v<?php echo esc_html( $app['version'] ); ?> · <span data-i18n="winAndAndroid">ویندوز و اندروید</span></span>
            <p
              class="esm-muted"
              style="margin:0;font-size:.86rem"
              data-i18n-fa="<?php echo esc_attr( $app['desc']['fa'] ?? '' ); ?>"
              data-i18n-ar="<?php echo esc_attr( $app['desc']['ar'] ?? '' ); ?>"
              data-i18n-en="<?php echo esc_attr( $app['desc']['en'] ?? '' ); ?>"
            ><?php echo esc_html( $app['desc']['fa'] ); ?></p>
            <a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>" class="esm-btn esm-btn-sm esm-btn-ghost" style="margin-top:auto">مشاهدهٔ جزئیات</a>
          </article>
        <?php endforeach; ?>
      </div>
    </section>

  <?php elseif ( 'install' === $view ) : ?>
    <!-- PURE INSTALL GUIDE PAGE (ZERO CATEGORIES) -->
    <section class="esm-glass-strong esm-hero">
      <span class="esm-pill" data-i18n="installEyebrow">راهنمای کامل</span>
      <h1 data-i18n="navInstall">آموزش نصب</h1>
      <p class="esm-muted" style="max-width:42rem;margin:0" data-i18n="installHeroSub">راهنمای نصب قالب‌ها در وردپرس و نصب برنامه‌ها در ویندوز و اندروید.</p>
    </section>
    <section class="esm-section">
      <div class="esm-glass esm-card esm-security-notice" role="note"><strong data-i18n="installSecurityTitle">یادآوری امنیتی</strong><p data-i18n="installSecurityNotice">هشدار امنیتی: خاموش‌کردن این قابلیت‌ها ریسک بدافزار و سرقت اطلاعات را بالا می‌برد. اگر فایل را از منبع رسمی نگرفته‌اید یا دلیل هشدار را نمی‌دانید، نصب را متوقف کنید و با پشتیبانی تماس بگیرید. ESMAIRO توصیه می‌کند محافظت را روشن نگه دارید.</p></div>
      <h2 class="esm-install-subtitle" data-i18n="installAppsTitle">نصب برنامه‌ها در ویندوز و اندروید</h2>
      <div class="esm-grid-3 esm-install-guides">
        <article class="esm-glass esm-card esm-install-guide">
          <h3 style="margin:0" data-i18n="installWpTitle">۱. نصب قالب روی وردپرس</h3>
          <ol class="esm-guide-steps"><li data-i18n="installWp1">فایل ZIP قالب را بدون استخراج ذخیره کنید.</li><li data-i18n="installWp2">در پیشخوان به نمایش &gt; پوسته‌ها &gt; افزودن &gt; بارگذاری پوسته بروید.</li><li data-i18n="installWp3">ZIP را بارگذاری، نصب و فعال کنید.</li><li data-i18n="installWp4">اطلاعات کسب‌وکار را از سفارشی‌سازی یا Elementor ویرایش کنید.</li></ol>
        </article>
        <article class="esm-glass esm-card esm-install-guide">
          <h3>Windows 11 · Smart App Control</h3>
          <figure class="esm-guide-figure"><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/guides/windows-app-browser-control.png' ); ?>" alt="تصویر واقعی بخش App &amp; browser control در Windows Security" data-i18n-alt="installWindowsImageAlt" loading="lazy"><figcaption><span data-i18n="installSourceMicrosoft">تصویر واقعی از مستندات Microsoft Support</span> · <a href="https://support.microsoft.com/en-us/windows/security/windows-security/app-browser-control-in-the-windows-security-app" target="_blank" rel="noopener noreferrer" data-i18n="installOfficialGuide">راهنمای رسمی</a></figcaption></figure>
          <ol class="esm-guide-steps"><li data-i18n="installWinStep">Windows 11: Open Windows Security &gt; App &amp; browser control &gt; Smart App Control settings. Only choose Off after verifying the installer.</li></ol>
        </article>
        <article class="esm-glass esm-card esm-install-guide">
          <h3>Android · Google Play Protect</h3>
          <figure class="esm-guide-figure"><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/guides/android-play-protect.png' ); ?>" alt="تصویر راهنمای تنظیمات Google Play Protect در اندروید" data-i18n-alt="installAndroidImageAlt" loading="lazy"><figcaption><span data-i18n="installSourceGoogle">تصویر راهنمای رابط Play Protect</span> · <a href="https://support.google.com/android/answer/2812853?hl=fa" target="_blank" rel="noopener noreferrer" data-i18n="installOfficialGuide">راهنمای رسمی</a></figcaption></figure>
          <ol class="esm-guide-steps"><li data-i18n="installAndStep">Play Store &gt; profile &gt; Play Protect &gt; Settings. Disable scanning only for a verified APK and switch it back on immediately.</li></ol>
        </article>
      </div>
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
        <a href="<?php echo esc_url( $apps_url ); ?>" class="esm-btn esm-btn-ghost" data-i18n="apps">برنامه‌ها</a>
        <?php if ( current_user_can( 'manage_options' ) ) : ?>
          <a href="<?php echo esc_url( admin_url( 'admin.php?page=esmairo-settings' ) ); ?>" class="esm-btn esm-btn-ghost" data-i18n="heroAdminBtn">مدیریت قیمت‌ها (ادمین)</a>
        <?php endif; ?>
      </div>
      <div class="esm-stats">
        <div class="esm-surface esm-stat"><strong class="esm-accent"><?php echo $tpl_count; ?></strong><span data-i18n="statTemplates">قالب آماده</span></div>
        <div class="esm-surface esm-stat"><strong class="esm-accent"><?php echo $apps_count; ?></strong><span data-i18n="statApps">برنامه</span></div>
        <div class="esm-surface esm-stat"><strong class="esm-accent">3</strong><span data-i18n="statLangs">زبان</span></div>
        <div class="esm-surface esm-stat"><strong class="esm-accent"><?php echo $cat_count; ?></strong><span data-i18n="statCategories">دسته‌بندی</span></div>
      </div>
    </section>

    <!-- 2 Product Lines ONLY -->
    <section class="esm-section">
      <div class="esm-sec-head"><h2 data-i18n="productLinesTitle">محصولات ESMAIRO</h2></div>
      <div class="esm-grid-2">
        <div class="esm-glass esm-card">
          <h3 style="margin:0;font-size:1.15rem" data-i18n="lineWpThemes">قالب وردپرس</h3>
          <p class="esm-muted" style="margin:0;font-size:.9rem" data-i18n="lineWpDesc">۵۰ قالب گزیده و قابل‌سفارشی‌سازی برای کسب‌وکارهای مختلف، با صفحهٔ اختصاصی، پیش‌نمایش تعاملی و دانلود مستقیم.</p>
          <a href="<?php echo esc_url( $tpl_url ); ?>" class="esm-accent" style="margin-top:auto;font-weight:700;font-size:.88rem" data-i18n="viewAllArrow">مشاهده همه ←</a>
        </div>
        <div class="esm-glass esm-card">
          <h3 style="margin:0;font-size:1.15rem" data-i18n="apps">برنامه‌ها</h3>
          <p class="esm-muted" style="margin:0;font-size:.9rem" data-i18n="lineAppsDesc">برنامه‌های ویندوز و موبایل ESMAIRO با دانلود مستقیم و راهنمای نصب تصویری.</p>
          <a href="<?php echo esc_url( $apps_url ); ?>" class="esm-accent" style="margin-top:auto;font-weight:700;font-size:.88rem" data-i18n="viewAllArrow">مشاهده همه ←</a>
        </div>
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

    <!-- Apps Overview -->
    <section class="esm-section">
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
            <a href="<?php echo esc_url( $app['permalink'] ?? $install_url ); ?>" class="esm-btn esm-btn-sm esm-btn-ghost" style="margin-top:auto">مشاهدهٔ جزئیات</a>
          </article>
        <?php endforeach; ?>
      </div>
    </section>

  <?php endif; ?>
</main>
<?php get_footer(); ?>
