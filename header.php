<?php if ( ! defined( 'ABSPATH' ) ) { exit; }
$catalog = function_exists( 'esmairo_get_public_catalog' ) ? esmairo_get_public_catalog() : array( 'groups' => array(), 'categories' => array(), 'templates' => array(), 'apps' => array() );
$cur_page = isset( $_GET['esmairo_page'] ) ? sanitize_key( wp_unslash( $_GET['esmairo_page'] ) ) : 'home';
$cur_cat  = isset( $_GET['cat'] ) ? sanitize_key( wp_unslash( $_GET['cat'] ) ) : '';
$active_tab = 'home';
if ( 'templates' === $cur_page && '' !== $cur_cat ) {
    $active_tab = 'categories';
} elseif ( in_array( $cur_page, array( 'templates', 'template', 'apps' ), true ) ) {
    $active_tab = 'products';
} elseif ( in_array( $cur_page, array( 'install', 'contact', 'about' ), true ) ) {
    $active_tab = $cur_page;
}
$tpl_url     = add_query_arg( array( 'esmairo_page' => 'templates' ), home_url( '/' ) );
$windows_apps_url = add_query_arg( array( 'esmairo_page' => 'apps', 'platform' => 'windows' ), home_url( '/' ) );
$android_apps_url = add_query_arg( array( 'esmairo_page' => 'apps', 'platform' => 'android' ), home_url( '/' ) );
$install_wordpress_url = add_query_arg( array( 'esmairo_page' => 'install', 'guide' => 'wordpress' ), home_url( '/' ) );
$install_windows_url   = add_query_arg( array( 'esmairo_page' => 'install', 'guide' => 'windows' ), home_url( '/' ) );
$install_android_url   = add_query_arg( array( 'esmairo_page' => 'install', 'guide' => 'android' ), home_url( '/' ) );
$contact_url = add_query_arg( array( 'esmairo_page' => 'contact' ), home_url( '/' ) );
$about_url   = add_query_arg( array( 'esmairo_page' => 'about' ), home_url( '/' ) );
$tpl_count   = count( $catalog['templates'] );
$windows_apps_count = count( array_filter( $catalog['apps'], function ( $app ) { return ! empty( $app['windows'] ); } ) );
$android_apps_count = count( array_filter( $catalog['apps'], function ( $app ) { return ! empty( $app['android'] ); } ) );
$account_url = is_user_logged_in()
    ? ( function_exists( 'wc_get_page_permalink' ) && wc_get_page_permalink( 'myaccount' ) ? wc_get_page_permalink( 'myaccount' ) : admin_url( 'profile.php' ) )
    : wp_login_url( home_url( '/' ) );
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<?php if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'header' ) ) : ?>
<header class="esm-header esm-page-w">
  <div class="esm-glass-strong esm-header-bar">
    <div class="esm-header-brand">
      <a class="esm-logo" href="<?php echo esc_url( home_url( '/' ) ); ?>">
        <?php if ( has_custom_logo() ) : the_custom_logo(); else : ?>
          <svg width="42" height="42" viewBox="0 0 64 64" aria-hidden="true">
            <defs>
              <linearGradient id="esm-wp-bg" x1="0.06" y1="0.04" x2="0.94" y2="0.96">
                <stop offset="0%" stop-color="#0e4a9e"/>
                <stop offset="46%" stop-color="#072252"/>
                <stop offset="100%" stop-color="#030d24"/>
              </linearGradient>
              <linearGradient id="esm-wp-core" x1="0" y1="0.5" x2="1" y2="0.5">
                <stop offset="0%" stop-color="#0284c7"/>
                <stop offset="45%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#a5f3fc"/>
              </linearGradient>
            </defs>
            <path d="M32 2C45.2 2 52.2 3.4 56.4 7.6 60.6 11.8 62 18.8 62 32c0 13.2-1.4 20.2-5.6 24.4C52.2 60.6 45.2 62 32 62c-13.2 0-20.2-1.4-24.4-5.6C3.4 52.2 2 45.2 2 32 2 18.8 3.4 11.8 7.6 7.6 11.8 3.4 18.8 2 32 2Z" fill="url(#esm-wp-bg)" stroke="#7dd3fc" stroke-opacity="0.7" stroke-width="1.4"/>
            <path d="M15 19.5L20.5 14H50L45.8 22.2H24V25.8H15Z" fill="#ffffff"/>
            <path d="M15 38.2H24V41.8H50L45.8 50H20.5L15 44.5Z" fill="#dbeffe"/>
            <path d="M15 28.4H43.4L39.7 35.6H15Z" fill="url(#esm-wp-core)"/>
            <path d="M46.4 28.4H51.2L47.5 35.6H42.7Z" fill="#e0f2fe"/>
          </svg>
          <span class="esm-logo-text">
            <span class="esm-brand-row"><span class="esm-brand-name">ESMAIRO</span><span class="esm-brand-slash"></span></span>
            <span class="esm-brand-sub" data-i18n="brandSub">قالب و برنامه‌ها</span>
          </span>
        <?php endif; ?>
      </a>

      <nav class="esm-nav" aria-label="Main">
          <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="esm-nav-btn <?php echo 'home' === $active_tab ? 'active' : ''; ?>" data-esm-tab="home" data-i18n="navHome">خانه</a>
          <button type="button" class="esm-nav-btn <?php echo 'products' === $active_tab ? 'active' : ''; ?>" data-esm-tab="products" data-esm-mega-toggle="products" aria-expanded="false" aria-controls="esm-mega-products"><span data-i18n="navProducts">محصولات</span><span class="esm-dropdown-indicator" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m3.5 6 4.5 4.5L12.5 6"/></svg></span></button>
          <?php if ( ! empty( $catalog['categories'] ) ) : ?>
            <button type="button" class="esm-nav-btn <?php echo 'categories' === $active_tab ? 'active' : ''; ?>" data-esm-tab="categories" data-esm-mega-toggle="categories" aria-expanded="false" aria-controls="esm-mega-categories"><span data-i18n="navCategories">دسته‌بندی</span><span class="esm-dropdown-indicator" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m3.5 6 4.5 4.5L12.5 6"/></svg></span></button>
          <?php endif; ?>
          <div class="esm-nav-install">
            <button type="button" class="esm-nav-btn <?php echo 'install' === $active_tab ? 'active' : ''; ?>" data-esm-install-toggle aria-expanded="false" aria-haspopup="true" aria-controls="esm-header-install-menu"><span data-i18n="navInstall">آموزش نصب</span><span class="esm-dropdown-indicator" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m3.5 6 4.5 4.5L12.5 6"/></svg></span></button>
            <div id="esm-header-install-menu" class="esm-nav-install-menu esm-glass-strong" data-esm-install-menu hidden>
              <a href="<?php echo esc_url( $install_windows_url ); ?>" data-i18n="installWindowsTitle">Windows</a>
              <a href="<?php echo esc_url( $install_android_url ); ?>" data-i18n="installAndroidTitle">Android</a>
              <a href="<?php echo esc_url( $install_wordpress_url ); ?>" data-i18n="installWpTitle">WordPress</a>
            </div>
          </div>
          <a href="<?php echo esc_url( $about_url ); ?>" class="esm-nav-btn <?php echo 'about' === $active_tab ? 'active' : ''; ?>" data-i18n="navAbout">درباره ما</a>
          <a href="<?php echo esc_url( $contact_url ); ?>" class="esm-nav-btn <?php echo 'contact' === $active_tab ? 'active' : ''; ?>" data-esm-tab="contact" data-i18n="navContact">تماس با ما</a>

      </nav>
    </div>

    <div class="esm-tools">
      <button type="button" class="esm-icon-btn esm-mobile-toggle" data-esm-mobile-toggle aria-label="باز کردن فهرست" title="فهرست سایت" data-i18n-title="menu" aria-expanded="false" aria-controls="esm-mobile-menu">☰</button>
      <div class="esm-tools-controls">
        <button type="button" class="esm-icon-btn" data-esm-search-toggle aria-label="جستجو" data-i18n-title="searchHeader" data-i18n-aria-label="searchHeader" aria-expanded="false" aria-controls="esm-global-search" title="جستجو">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.7" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
        <span class="esm-clock" data-esm-clock aria-label="تاریخ و ساعت محلی"></span>

        <a class="esm-account-link" href="<?php echo esc_url( $account_url ); ?>" aria-label="حساب کاربری" data-i18n-aria-label="accountTitle" data-i18n-title="accountTitle" title="حساب کاربری">
          <span class="esm-account-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" width="21" height="21" fill="none"><circle cx="12" cy="8" r="3.4" stroke="currentColor" stroke-width="1.8"/><path d="M4.8 20c.5-3.3 3.2-5.2 7.2-5.2s6.7 1.9 7.2 5.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M18.2 4.5l.55 1.4 1.4.55-1.4.55-.55 1.4-.55-1.4-1.4-.55 1.4-.55.55-1.4Z" fill="currentColor"/></svg></span>
        </a>

        <div class="esm-lang-wrap">
          <button type="button" class="esm-icon-btn" data-esm-lang-toggle data-i18n-title="language" title="زبان" aria-label="Language">🌐</button>
          <div id="esm-lang-menu" class="esm-glass-strong esm-lang-menu">
            <button type="button" class="esm-lang-item active" data-esm-pick-lang="fa">فارسی</button>
            <button type="button" class="esm-lang-item" data-esm-pick-lang="ar">العربية</button>
            <button type="button" class="esm-lang-item" data-esm-pick-lang="en">English</button>
          </div>
        </div>

        <button type="button" class="esm-icon-btn" data-esm-toggle-theme data-i18n-title="toggleTheme" title="تغییر تم" aria-label="Theme">◐</button>
        <button type="button" class="esm-icon-btn" data-esm-open-settings data-i18n-title="settingsTitle" title="تنظیمات" aria-label="Settings">⚙</button>

        <button type="button" class="esm-icon-btn" data-esm-open-cart data-i18n-title="cartTitle" title="سبد خرید" aria-label="Cart">
          🛍
          <span class="esm-badge" data-esm-cart-badge style="display:none">0</span>
        </button>
      </div>
    </div>
  </div>
  <div class="esm-scroll-progress" data-esm-scroll-progress role="progressbar" aria-label="پیشرفت پیمایش صفحه" data-i18n-aria-label="pageProgress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
    <span class="esm-scroll-progress-fill" data-esm-scroll-progress-fill></span>
  </div>

  <button type="button" class="esm-mobile-menu-backdrop" data-esm-mobile-backdrop aria-label="بستن فهرست" data-i18n-aria-label="menuClose" tabindex="-1"></button>
  <nav id="esm-mobile-menu" class="esm-mobile-menu" data-esm-mobile-menu aria-label="فهرست سایت">
    <div class="esm-mobile-menu-heading">
      <strong data-i18n="menu">فهرست سایت</strong>
      <button type="button" class="esm-mobile-menu-close" data-esm-mobile-close aria-label="بستن فهرست" data-i18n-aria-label="menuClose" title="بستن">×</button>
    </div>
    <a class="esm-mobile-home-link" href="<?php echo esc_url( home_url( '/' ) ); ?>" data-i18n="navHome">خانه</a>

    <div class="esm-mobile-menu-group">
      <button type="button" class="esm-mobile-menu-trigger" data-esm-mobile-submenu-toggle="products" aria-expanded="false" aria-controls="esm-mobile-products-menu">
        <span data-i18n="navProducts">محصولات</span><span class="esm-mobile-chevron" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m3.5 6 4.5 4.5L12.5 6"/></svg></span>
      </button>
      <div id="esm-mobile-products-menu" class="esm-mobile-submenu" data-esm-mobile-submenu="products" hidden>
        <a href="<?php echo esc_url( $tpl_url ); ?>" data-i18n="productsWordpress">قالب‌های وردپرس</a>
        <a href="<?php echo esc_url( $windows_apps_url ); ?>" data-i18n="appsWindows">برنامه Windows</a>
        <a href="<?php echo esc_url( $android_apps_url ); ?>" data-i18n="appsAndroid">برنامه Android</a>
      </div>
    </div>

    <div class="esm-mobile-menu-group">
      <button type="button" class="esm-mobile-menu-trigger" data-esm-mobile-submenu-toggle="install" aria-expanded="false" aria-controls="esm-mobile-install-menu">
        <span data-i18n="navInstall">آموزش نصب</span><span class="esm-mobile-chevron" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m3.5 6 4.5 4.5L12.5 6"/></svg></span>
      </button>
      <div id="esm-mobile-install-menu" class="esm-mobile-submenu" data-esm-mobile-submenu="install" hidden>
        <a href="<?php echo esc_url( $install_windows_url ); ?>" data-i18n="installWindowsTitle">Windows</a>
        <a href="<?php echo esc_url( $install_android_url ); ?>" data-i18n="installAndroidTitle">Android</a>
        <a href="<?php echo esc_url( $install_wordpress_url ); ?>" data-i18n="installWpTitle">WordPress</a>
      </div>
    </div>

    <a href="<?php echo esc_url( $contact_url ); ?>" data-i18n="navContact">تماس با ما</a>
    <a href="<?php echo esc_url( $about_url ); ?>" data-i18n="navAbout">درباره ما</a>
    <div class="esm-mobile-menu-meta"><span class="esm-mobile-clock" data-esm-clock aria-label="تاریخ و ساعت محلی"></span></div>
  </nav>
  <form id="esm-global-search" class="esm-search-panel esm-glass-strong" role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" data-esm-search-panel hidden>
    <input type="search" name="s" class="esm-input" data-i18n-placeholder="searchAllPlaceholder" placeholder="جستجوی سراسر سایت..." aria-label="جستجوی سراسر سایت">
    <button class="esm-icon-btn" type="submit" aria-label="جستجو"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.7" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
  </form>

  <!-- Products Dropdown ONLY -->
  <div id="esm-mega-products" class="esm-glass-strong esm-mega" data-esm-mega-box>
    <div class="esm-grid-3">
      <a href="<?php echo esc_url( $tpl_url ); ?>" class="esm-surface esm-card">
        <strong
          data-i18n-fa="<?php echo esc_attr( 'قالب‌های WordPress (' . $tpl_count . ')' ); ?>"
          data-i18n-ar="<?php echo esc_attr( 'قوالب WordPress (' . $tpl_count . ')' ); ?>"
          data-i18n-en="<?php echo esc_attr( 'WordPress Themes (' . $tpl_count . ')' ); ?>"
        >قالب‌های WordPress (<?php echo esc_html( (string) $tpl_count ); ?>)</strong>
        <span class="esm-muted" style="font-size:.8rem" data-i18n="megaTplDesc">مشاهده، پیش‌نمایش و دانلود قالب‌های آماده برای هر کسب‌وکار.</span>
      </a>
      <a href="<?php echo esc_url( $windows_apps_url ); ?>" class="esm-surface esm-card">
        <strong
          data-i18n-fa="<?php echo esc_attr( 'برنامه‌های Windows (' . $windows_apps_count . ')' ); ?>"
          data-i18n-ar="<?php echo esc_attr( 'تطبيقات Windows (' . $windows_apps_count . ')' ); ?>"
          data-i18n-en="<?php echo esc_attr( 'Windows Apps (' . $windows_apps_count . ')' ); ?>"
        >برنامه‌های Windows (<?php echo esc_html( (string) $windows_apps_count ); ?>)</strong>
        <span class="esm-muted" style="font-size:.8rem" data-i18n="megaWindowsDesc">برنامه‌ها و فایل‌های نصب ویژهٔ Windows.</span>
      </a>
      <a href="<?php echo esc_url( $android_apps_url ); ?>" class="esm-surface esm-card">
        <strong
          data-i18n-fa="<?php echo esc_attr( 'برنامه‌های Android (' . $android_apps_count . ')' ); ?>"
          data-i18n-ar="<?php echo esc_attr( 'تطبيقات Android (' . $android_apps_count . ')' ); ?>"
          data-i18n-en="<?php echo esc_attr( 'Android Apps (' . $android_apps_count . ')' ); ?>"
        >برنامه‌های Android (<?php echo esc_html( (string) $android_apps_count ); ?>)</strong>
        <span class="esm-muted" style="font-size:.8rem" data-i18n="megaAndroidDesc">برنامه‌ها و فایل‌های نصب ویژهٔ Android.</span>
      </a>
    </div>
  </div>

  <!-- Categories Dropdown ONLY — each category opens its own dedicated page -->
  <div id="esm-mega-categories" class="esm-glass-strong esm-mega" data-esm-mega-box>
    <div class="esm-grid-4">
      <?php foreach ( $catalog['categories'] as $c ) :
        $cat_link = add_query_arg( array( 'esmairo_page' => 'templates', 'cat' => $c['key'] ), home_url( '/' ) );
      ?>
        <a href="<?php echo esc_url( $cat_link ); ?>" class="esm-surface" style="padding:.6rem .75rem;display:flex;align-items:center;gap:.55rem;text-align:start">
          <span class="esm-cat-tile esm-cat-tile-sm" style="background:linear-gradient(135deg,#0ea5e9,#2563eb)"><?php echo esc_html( strtoupper( substr( $c['short'], 0, 2 ) ) ); ?></span>
          <strong
            style="font-size:.82rem"
            data-i18n-fa="<?php echo esc_attr( $c['label']['fa'] ?? $c['short'] ); ?>"
            data-i18n-ar="<?php echo esc_attr( $c['label']['ar'] ?? $c['short'] ); ?>"
            data-i18n-en="<?php echo esc_attr( $c['label']['en'] ?? $c['short'] ); ?>"
          ><?php echo esc_html( $c['label']['fa'] ); ?></strong>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</header>
<button type="button" class="esm-scroll-top" data-esm-scroll-top aria-label="بازگشت به بالای صفحه" data-i18n-aria-label="scrollToTop" data-i18n-title="scrollToTop" title="بازگشت به بالا" hidden>
  <svg viewBox="0 0 56 56" aria-hidden="true">
    <circle class="esm-scroll-top-ring-track" cx="28" cy="28" r="24"/>
    <circle class="esm-scroll-top-ring-progress" data-esm-scroll-top-ring cx="28" cy="28" r="24"/>
    <path class="esm-scroll-top-arrow" d="M28 38V18m0 0-8 8m8-8 8 8"/>
  </svg>
</button>
<?php endif; ?>
