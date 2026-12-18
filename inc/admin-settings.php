<?php
/**
 * ESMAIRO WordPress Admin Panel:
 *  - Independent Toman & USDT price manager for the curated catalog (+ bulk category updates)
 *  - 1-click free Admin ZIP download for every template
 *  - Hidden recipient email & received Persian email request log
 *  - Optional future sections toggle (OFF by default — hidden from public site)
 *  - WooCommerce custom USDT price field integration
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

add_action( 'admin_menu', function () {
    add_menu_page(
        'تنظیمات ESMAIRO',
        'ESMAIRO',
        'manage_options',
        'esmairo-settings',
        'esmairo_render_admin_page',
        'dashicons-layout',
        30
    );
    add_submenu_page(
        'esmairo-settings',
        'داشبورد ESMAIRO',
        'داشبورد اختصاصی',
        'manage_options',
        'esmairo-dashboard',
        'esmairo_render_dashboard_page'
    );
    add_submenu_page(
        'esmairo-settings',
        'زیباسازی سایت',
        'زیباسازی سایت',
        'manage_options',
        'esmairo-appearance',
        'esmairo_render_appearance_page'
    );
    add_submenu_page(
        'esmairo-settings',
        'استوری‌های ESMAIRO',
        'مدیریت استوری‌ها',
        'manage_options',
        'esmairo-stories',
        'esmairo_render_stories_page'
    );
} );


/** Site appearance controls shared by every page and resettable to the theme defaults. */
function esmairo_appearance_defaults() {
    return array( 'accent' => '#147ac1', 'background' => '#eef8ff', 'background_dark' => '#04070e', 'mode' => 'light', 'font_size' => 16, 'radius' => 16, 'page_width' => 1180 );
}

function esmairo_render_appearance_page() {
    if ( ! current_user_can( 'manage_options' ) ) return;
    $notice = '';
    if ( 'POST' === $_SERVER['REQUEST_METHOD'] && isset( $_POST['esmairo_appearance_action'] ) ) {
        check_admin_referer( 'esmairo_appearance_save' );
        if ( 'reset' === sanitize_key( wp_unslash( $_POST['esmairo_appearance_action'] ) ) ) {
            delete_option( 'esmairo_site_appearance' );
            $notice = 'ظاهر سایت به تنظیمات اولیهٔ پوسته برگشت.';
        } else {
            $input = isset( $_POST['appearance'] ) && is_array( $_POST['appearance'] ) ? wp_unslash( $_POST['appearance'] ) : array();
            $defaults = esmairo_appearance_defaults();
            $settings = array(
                'accent' => sanitize_hex_color( $input['accent'] ?? '' ) ?: $defaults['accent'],
                'background' => sanitize_hex_color( $input['background'] ?? '' ) ?: $defaults['background'],
                'background_dark' => sanitize_hex_color( $input['background_dark'] ?? '' ) ?: $defaults['background_dark'],
                'mode' => in_array( $input['mode'] ?? '', array( 'light', 'dark' ), true ) ? $input['mode'] : $defaults['mode'],
                'font_size' => min( 20, max( 14, absint( $input['font_size'] ?? $defaults['font_size'] ) ) ),
                'radius' => min( 30, max( 8, absint( $input['radius'] ?? $defaults['radius'] ) ) ),
                'page_width' => min( 1600, max( 900, absint( $input['page_width'] ?? $defaults['page_width'] ) ) ),
            );
            update_option( 'esmairo_site_appearance', $settings, false );
            $notice = 'تنظیمات ظاهر ذخیره شد.';
        }
    }
    $settings = wp_parse_args( get_option( 'esmairo_site_appearance', array() ), esmairo_appearance_defaults() );
    ?>
    <div class="wrap esmairo-appearance-admin" dir="rtl">
      <h1>زیباسازی سایت</h1>
      <p>رنگ‌ها و اندازه‌های عمومی را در یک‌جا تنظیم کن. فونت Estedad همان فونت خود سایت است و در پنل مدیریت هم یکسان استفاده می‌شود.</p>
      <?php if ( $notice ) : ?><div class="notice notice-success is-dismissible"><p><?php echo esc_html( $notice ); ?></p></div><?php endif; ?>
      <form method="post" class="esmairo-appearance-card">
        <?php wp_nonce_field( 'esmairo_appearance_save' ); ?>
        <input type="hidden" name="esmairo_appearance_action" value="save">
        <div class="esmairo-appearance-grid">
          <label>رنگ اصلی سایت<input type="color" name="appearance[accent]" value="<?php echo esc_attr( $settings['accent'] ); ?>"></label>
          <label>پس‌زمینهٔ حالت روشن<input type="color" name="appearance[background]" value="<?php echo esc_attr( $settings['background'] ); ?>"></label>
          <label>پس‌زمینهٔ حالت تیره<input type="color" name="appearance[background_dark]" value="<?php echo esc_attr( $settings['background_dark'] ); ?>"></label>
          <label>حالت نمایش<select name="appearance[mode]"><option value="light" <?php selected( $settings['mode'], 'light' ); ?>>روشن</option><option value="dark" <?php selected( $settings['mode'], 'dark' ); ?>>تیره</option></select></label>
          <label>اندازهٔ نوشته (پیکسل)<input type="number" name="appearance[font_size]" min="14" max="20" value="<?php echo esc_attr( $settings['font_size'] ); ?>"></label>
          <label>گردی گوشه‌ها (پیکسل)<input type="number" name="appearance[radius]" min="8" max="30" value="<?php echo esc_attr( $settings['radius'] ); ?>"></label>
          <label>عرض محتوای سایت (پیکسل)<input type="number" name="appearance[page_width]" min="900" max="1600" step="10" value="<?php echo esc_attr( $settings['page_width'] ); ?>"></label>
        </div>
        <p><button class="button button-primary" type="submit">ذخیره و اعمال تغییرات</button></p>
      </form>
      <form method="post" class="esmairo-appearance-reset" onsubmit="return confirm('تمام تغییرهای ظاهر حذف و تنظیمات اولیه بازگردانی شود؟');">
        <?php wp_nonce_field( 'esmairo_appearance_save' ); ?>
        <input type="hidden" name="esmairo_appearance_action" value="reset">
        <button class="button" type="submit">بازگشت به تنظیمات اولیه</button>
      </form>
    </div>
    <?php
}

add_action( 'wp_head', function () {
    if ( is_admin() ) return;
    $settings = wp_parse_args( get_option( 'esmairo_site_appearance', array() ), esmairo_appearance_defaults() );
    $hex = ltrim( sanitize_hex_color( $settings['accent'] ) ?: '#147ac1', '#' );
    $r = hexdec( substr( $hex, 0, 2 ) ); $g = hexdec( substr( $hex, 2, 2 ) ); $b = hexdec( substr( $hex, 4, 2 ) );
    $hsv = esmairo_rgb_to_hsv( $r, $g, $b );
    printf( '<style id="esmairo-custom-appearance">:root{--hue:%d;--fs:%dpx;--radius:%dpx;--page-max:%dpx;--bg-1:%s}html%s{color-scheme:%s}</style>', (int) round( $hsv[0] ), (int) $settings['font_size'], (int) $settings['radius'], (int) $settings['page_width'], esc_attr( sanitize_hex_color( $settings['background'] ) ?: '#eef8ff' ), 'dark' === $settings['mode'] ? '.dark' : ':not(.dark)', 'dark' === $settings['mode'] ? 'dark' : 'light' );
}, 30 );

function esmairo_rgb_to_hsv( $r, $g, $b ) {
    $r /= 255; $g /= 255; $b /= 255; $max = max( $r, $g, $b ); $min = min( $r, $g, $b ); $delta = $max - $min; $h = 0;
    if ( $delta ) { if ( $max === $r ) $h = 60 * fmod( ( $g - $b ) / $delta, 6 ); elseif ( $max === $g ) $h = 60 * ( ( $b - $r ) / $delta + 2 ); else $h = 60 * ( ( $r - $g ) / $delta + 4 ); }
    return array( ( $h + 360 ) % 360, $max ? $delta / $max : 0, $max );
}

function esmairo_handle_admin_posts() {
    if ( ! current_user_can( 'manage_options' ) ) {
        return '';
    }
    if ( empty( $_POST['esmairo_admin_action'] ) ) {
        return '';
    }
    check_admin_referer( 'esmairo_admin_save' );
    $action = sanitize_text_field( wp_unslash( $_POST['esmairo_admin_action'] ) );

    if ( 'purge_template_catalog' === $action ) {
        $posts = get_posts( array(
            'post_type' => 'esmairo_template',
            'post_status' => array( 'publish', 'future', 'draft', 'pending', 'private', 'trash' ),
            'numberposts' => -1,
            'fields' => 'ids',
        ) );
        $deleted = 0;
        foreach ( $posts as $post_id ) {
            if ( wp_delete_post( (int) $post_id, true ) ) $deleted++;
        }
        update_option( 'esmairo_retired_themes_purged_v1', 1, false );
        delete_option( 'esmairo_legacy_catalog_withdrawn_v1' );
        return sprintf( '%d قالب قدیمی به‌همراه دیدگاه‌های متصل، برای همیشه حذف شد.', $deleted );
    }

    if ( 'save_prices' === $action && isset( $_POST['prices'] ) && is_array( $_POST['prices'] ) ) {
        $overrides = esmairo_get_price_overrides();
        $discounts = esmairo_get_discount_overrides();
        foreach ( $_POST['prices'] as $slug => $pair ) {
            $clean_slug = sanitize_key( $slug );
            if ( ! $clean_slug || ! is_array( $pair ) ) {
                continue;
            }
            $usdt  = isset( $pair['usdt'] ) ? max( 0, (int) $pair['usdt'] ) : 0;
            $toman = isset( $pair['toman'] ) ? max( 0, (int) $pair['toman'] ) : 0;
            $overrides[ $clean_slug ] = array( 'usdt' => $usdt, 'toman' => $toman );
            $discounts[ $clean_slug ] = isset( $pair['discount'] ) ? min( 80, max( 0, (int) $pair['discount'] ) ) : 0;
        }
        update_option( 'esmairo_price_overrides', $overrides );
        update_option( 'esmairo_discount_overrides', $discounts );
        return 'قیمت‌ها و درصد تخفیف‌ها ذخیره شدند.';
    }

    if ( 'bulk_category_price' === $action ) {
        $cat   = isset( $_POST['bulk_cat'] ) ? sanitize_key( wp_unslash( $_POST['bulk_cat'] ) ) : '';
        $usdt  = isset( $_POST['bulk_usdt'] ) ? max( 0, (int) $_POST['bulk_usdt'] ) : null;
        $toman = isset( $_POST['bulk_toman'] ) ? max( 0, (int) $_POST['bulk_toman'] ) : null;
        if ( $cat ) {
            $catalog   = esmairo_get_catalog();
            $overrides = esmairo_get_price_overrides();
            foreach ( $catalog['templates'] as $tpl ) {
                if ( $tpl['category'] === $cat ) {
                    $overrides[ $tpl['slug'] ] = array(
                        'usdt'  => null !== $usdt ? $usdt : (int) $tpl['price'],
                        'toman' => null !== $toman ? $toman : (int) $tpl['priceToman'],
                    );
                }
            }
            update_option( 'esmairo_price_overrides', $overrides );
            return 'قیمت گروهی دسته‌بندی با موفقیت اعمال شد.';
        }
    }

    if ( 'bulk_discount' === $action ) {
        $cat = isset( $_POST['discount_cat'] ) ? sanitize_key( wp_unslash( $_POST['discount_cat'] ) ) : 'all';
        $percent = isset( $_POST['discount_percent'] ) ? min( 80, max( 0, (int) $_POST['discount_percent'] ) ) : 0;
        $catalog = esmairo_get_catalog();
        $discounts = esmairo_get_discount_overrides();
        foreach ( $catalog['templates'] as $tpl ) {
            if ( 'all' === $cat || $tpl['category'] === $cat ) $discounts[ $tpl['slug'] ] = $percent;
        }
        update_option( 'esmairo_discount_overrides', $discounts );
        return 'تخفیف برای محصولات انتخاب‌شده ذخیره شد.';
    }

    if ( 'save_general' === $action ) {
        $recipient = isset( $_POST['recipient_email'] ) ? sanitize_email( wp_unslash( $_POST['recipient_email'] ) ) : '';
        if ( is_email( $recipient ) ) {
            update_option( 'esmairo_hidden_recipient_email', $recipient );
        }
        $custom_sections = isset( $_POST['custom_sections'] ) ? sanitize_textarea_field( wp_unslash( $_POST['custom_sections'] ) ) : '';
        update_option( 'esmairo_custom_sections', $custom_sections );
        return 'تنظیمات عمومی ذخیره شد.';
    }

    return '';
}

function esmairo_render_admin_page() {
    if ( ! current_user_can( 'manage_options' ) ) {
        return;
    }
    $notice  = esmairo_handle_admin_posts();
    $tab     = isset( $_GET['tab'] ) ? sanitize_key( wp_unslash( $_GET['tab'] ) ) : 'prices';
    $cat_sel = isset( $_GET['cat'] ) ? sanitize_key( wp_unslash( $_GET['cat'] ) ) : 'all';
    $search  = isset( $_GET['s'] ) ? sanitize_text_field( wp_unslash( $_GET['s'] ) ) : '';
    $catalog = esmairo_get_catalog();
    $base    = admin_url( 'admin.php?page=esmairo-settings' );
    ?>
    <div class="wrap" dir="rtl">
      <h1>مدیریت برند و قیمت‌های ESMAIRO</h1>
      <?php if ( $notice ) : ?>
        <div class="notice notice-success is-dismissible"><p><?php echo esc_html( $notice ); ?></p></div>
      <?php endif; ?>

      <p style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="button button-primary" href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_template' ) ); ?>">مدیریت قالب‌های WordPress</a>
        <a class="button" href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_app&esmairo_platform=windows' ) ); ?>">مدیریت برنامه‌های Windows</a>
        <a class="button" href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_app&esmairo_platform=android' ) ); ?>">مدیریت برنامه‌های Android</a>
        <a class="button" href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_script' ) ); ?>">مدیریت اسکریپت‌ها و کدها</a>
        <a class="button" href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_plugin' ) ); ?>">مدیریت افزونه‌های WordPress</a>
      </p>
      <form method="post" onsubmit="return confirm('این کار همهٔ قالب‌های ESMAIRO و دیدگاه‌های متصل را برای همیشه حذف می‌کند و قابل بازگشت نیست. ادامه می‌دهید؟');" style="max-width:760px;margin:12px 0 20px;padding:12px 14px;border:1px solid #dba617;background:#fff8e5;border-radius:8px">
        <?php wp_nonce_field( 'esmairo_admin_save' ); ?>
        <input type="hidden" name="esmairo_admin_action" value="purge_template_catalog">
        <strong>حذف کامل قالب‌های قدیمی</strong>
        <p style="margin:6px 0 10px;color:#646970">حذف دائمی همهٔ نوشته‌های قالب و دیدگاه‌های آن‌ها از پایگاه داده؛ قابل بازگشت نیست.</p>
        <button type="submit" class="button button-secondary">حذف دائمی همهٔ قالب‌ها</button>
      </form>
      <h2 class="nav-tab-wrapper">
        <a href="<?php echo esc_url( $base . '&tab=prices' ); ?>" class="nav-tab <?php echo 'prices' === $tab ? 'nav-tab-active' : ''; ?>">قیمت‌گذاری، تخفیف و دانلود ادمین</a>
        <a href="<?php echo esc_url( $base . '&tab=emails' ); ?>" class="nav-tab <?php echo 'emails' === $tab ? 'nav-tab-active' : ''; ?>">ایمیل‌های دریافتی و تنظیمات</a>
      </h2>

      <?php if ( 'emails' === $tab ) :
        $recipient = esmairo_get_hidden_recipient_email();
        $log       = get_option( 'esmairo_email_log', array() );
        $custom    = get_option( 'esmairo_custom_sections', '' );
      ?>
        <form method="post" style="max-width:720px;margin-top:20px;background:#fff;padding:20px;border:1px solid #ccd0d4;border-radius:8px;">
          <?php wp_nonce_field( 'esmairo_admin_save' ); ?>
          <input type="hidden" name="esmairo_admin_action" value="save_general">
          <h3>تنظیمات ایمیل (کاملاً مخفی از دید کاربران)</h3>
          <p>
            <label><strong>ایمیل مقصد دریافت سفارش‌ها و درخواست‌ها:</strong></label><br>
            <input type="email" name="recipient_email" value="<?php echo esc_attr( $recipient ); ?>" class="regular-text" dir="ltr" required>
            <br><span class="description">این آدرس فقط در سرور استفاده می‌شود و هرگز در سایت نمایش داده نمی‌شود. هر کاربر حداکثر ۱ بار در ۲۴ ساعت می‌تواند ایمیل ارسال کند.</span>
          </p>
          <p>
            <label><strong>بخش‌های آینده (اختیاری — در صورت خالی بودن هیچ چیز در سایت نمایش داده نمی‌شود):</strong></label><br>
            <textarea name="custom_sections" rows="3" class="large-text" placeholder="در آینده هر دسته‌بندی دلخواه (مثلاً اسکریپت‌ها) را خواستید اینجا وارد کنید"><?php echo esc_textarea( $custom ); ?></textarea>
          </p>
          <p><button type="submit" class="button button-primary">ذخیره تنظیمات</button></p>
        </form>

        <h3 style="margin-top:28px;">ایمیل‌های ثبت‌شده اخیر</h3>
        <table class="widefat striped" style="max-width:960px;">
          <thead><tr><th>ایمیل کاربر</th><th>قالب‌های درخواستی</th><th>زمان</th></tr></thead>
          <tbody>
            <?php if ( empty( $log ) ) : ?>
              <tr><td colspan="3">هنوز ایمیلی ثبت نشده است.</td></tr>
            <?php else : foreach ( array_reverse( $log ) as $row ) : ?>
              <tr>
                <td dir="ltr"><?php echo esc_html( $row['email'] ?? '' ); ?></td>
                <td><?php echo esc_html( $row['items'] ?? '-' ); ?></td>
                <td dir="ltr"><?php echo esc_html( $row['time'] ?? '' ); ?></td>
              </tr>
            <?php endforeach; endif; ?>
          </tbody>
        </table>

      <?php else : ?>
        <div style="margin-top:16px;background:#fff;padding:16px;border:1px solid #ccd0d4;border-radius:8px;">
          <form method="get" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:16px;">
            <input type="hidden" name="page" value="esmairo-settings">
            <input type="hidden" name="tab" value="prices">
            <select name="cat">
              <option value="all">همه دسته‌بندی‌ها (<?php echo count( $catalog['templates'] ); ?> قالب)</option>
              <?php foreach ( $catalog['categories'] as $c ) : ?>
                <option value="<?php echo esc_attr( $c['key'] ); ?>" <?php selected( $cat_sel, $c['key'] ); ?>>
                  <?php echo esc_html( $c['label']['fa'] ); ?>
                </option>
              <?php endforeach; ?>
            </select>
            <input type="search" name="s" value="<?php echo esc_attr( $search ); ?>" placeholder="جستجوی نام قالب...">
            <button type="submit" class="button">فیلتر</button>
          </form>

          <!-- Bulk Category Pricing -->
          <form method="post" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px;background:#f6f7f7;border-radius:6px;margin-bottom:18px;">
            <?php wp_nonce_field( 'esmairo_admin_save' ); ?>
            <input type="hidden" name="esmairo_admin_action" value="bulk_category_price">
            <strong>تغییر قیمت گروهی یک دسته:</strong>
            <select name="bulk_cat" required>
              <option value="">انتخاب دسته‌بندی...</option>
              <?php foreach ( $catalog['categories'] as $c ) : ?>
                <option value="<?php echo esc_attr( $c['key'] ); ?>"><?php echo esc_html( $c['label']['fa'] ); ?></option>
              <?php endforeach; ?>
            </select>
            <input type="number" name="bulk_toman" min="0" step="5000" placeholder="قیمت تومان (مثلاً 950000)" dir="ltr" required>
            <input type="number" name="bulk_usdt" min="0" step="1" placeholder="قیمت تتر (مثلاً 10)" dir="ltr" required>
            <button type="submit" class="button">اعمال به کل دسته</button>
          </form>

          <form method="post" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px;background:#eef6ff;border:1px solid #c8ddf4;border-radius:6px;margin-bottom:18px;">
            <?php wp_nonce_field( 'esmairo_admin_save' ); ?>
            <input type="hidden" name="esmairo_admin_action" value="bulk_discount">
            <strong>تخفیف گروهی:</strong>
            <select name="discount_cat"><option value="all">همه قالب‌ها</option><?php foreach ( $catalog['categories'] as $c ) : ?><option value="<?php echo esc_attr( $c['key'] ); ?>"><?php echo esc_html( $c['label']['fa'] ); ?></option><?php endforeach; ?></select>
            <label>درصد <input type="number" name="discount_percent" min="0" max="80" value="10" required style="width:90px" dir="ltr"></label>
            <button type="submit" class="button">اعمال تخفیف (صفر = حذف تخفیف)</button>
          </form>

          <!-- Per-Template Pricing Table + Free Admin Download -->
          <form method="post">
            <?php wp_nonce_field( 'esmairo_admin_save' ); ?>
            <input type="hidden" name="esmairo_admin_action" value="save_prices">
            <p><button type="submit" class="button button-primary">ذخیره تغییرات قیمت</button></p>
            <table class="widefat striped">
              <thead>
                <tr>
                  <th>نام قالب</th>
                  <th>عنوان فارسی</th>
                  <th>قیمت تومان (فقط زبان فارسی)</th>
                  <th>قیمت تتر USDT (عربی و انگلیسی)</th>
                  <th>تخفیف٪</th>
                  <th>دانلود رایگان ادمین</th>
                </tr>
              </thead>
              <tbody>
                <?php
                $shown = 0;
                foreach ( $catalog['templates'] as $tpl ) :
                    if ( 'all' !== $cat_sel && $tpl['category'] !== $cat_sel ) {
                        continue;
                    }
                    if ( $search && false === stripos( $tpl['name'] . ' ' . $tpl['variant']['fa'] . ' ' . $tpl['slug'], $search ) ) {
                        continue;
                    }
                    $shown++;
                    $dl = admin_url( 'admin-post.php?action=esmairo_download_template&slug=' . rawurlencode( $tpl['slug'] ) );
                    $fa_name = $tpl['localizedName']['fa'] ?? $tpl['variant']['fa'];
                ?>
                  <tr>
                    <td><strong><?php echo esc_html( $fa_name ); ?></strong><br><small style="color:#666" dir="ltr"><?php echo esc_html( $tpl['name'] ); ?></small></td>
                    <td><?php echo esc_html( $tpl['variant']['fa'] ); ?></td>
                    <td>
                      <input type="number" dir="ltr" min="0" step="5000" style="width:140px"
                        name="prices[<?php echo esc_attr( $tpl['slug'] ); ?>][toman]"
                        value="<?php echo esc_attr( $tpl['priceToman'] ); ?>">
                    </td>
                    <td>
                      <input type="number" dir="ltr" min="0" step="1" style="width:90px"
                        name="prices[<?php echo esc_attr( $tpl['slug'] ); ?>][usdt]"
                        value="<?php echo esc_attr( $tpl['price'] ); ?>">
                    </td>
                    <td><input type="number" dir="ltr" min="0" max="80" step="1" style="width:76px" name="prices[<?php echo esc_attr( $tpl['slug'] ); ?>][discount]" value="<?php echo esc_attr( $tpl['discountPercent'] ?? 0 ); ?>"></td>
                    <td>
                      <a class="button button-secondary" href="<?php echo esc_url( $dl ); ?>">دانلود ZIP رایگان</a>
                    </td>
                  </tr>
                <?php endforeach; if ( 0 === $shown ) : ?>
                  <tr><td colspan="6">قالبی با این فیلتر پیدا نشد.</td></tr>
                <?php endif; ?>
              </tbody>
            </table>
            <p style="margin-top:14px;"><button type="submit" class="button button-primary">ذخیره تغییرات قیمت</button></p>
          </form>
        </div>
      <?php endif; ?>
    </div>
    <?php
}

/**
 * WooCommerce product integration: allows setting an independent USDT price
 * directly inside any WooCommerce product alongside its Toman regular price.
 */
add_action( 'woocommerce_product_options_pricing', function () {
    if ( ! function_exists( 'woocommerce_wp_text_input' ) ) {
        return;
    }
    woocommerce_wp_text_input( array(
        'id'          => '_esmairo_usdt_price',
        'label'       => 'قیمت تتر (USDT)',
        'desc_tip'    => true,
        'description' => 'قیمت مستقل محصول به تتر برای بازدیدکنندگان عربی و انگلیسی.',
        'type'        => 'number',
        'custom_attributes' => array( 'min' => '0', 'step' => '0.5' ),
    ) );
} );

add_action( 'woocommerce_process_product_meta', function ( $post_id ) {
    if ( isset( $_POST['_esmairo_usdt_price'] ) ) {
        update_post_meta( $post_id, '_esmairo_usdt_price', sanitize_text_field( wp_unslash( $_POST['_esmairo_usdt_price'] ) ) );
    }
} );

/** Branded, responsive admin styling with an optional per-user light/dark theme. */
add_action( 'admin_enqueue_scripts', function () {
    $css = '.wp-admin{--esm-admin-bg:#f2f6fc;--esm-admin-card:#fff;--esm-admin-text:#14243b;--esm-admin-line:#dbe5f1;background:var(--esm-admin-bg)!important;color:var(--esm-admin-text)}.wp-admin #wpcontent{background:var(--esm-admin-bg)}.wp-admin .wrap{max-width:1500px}.wp-admin .wrap>h1{font-weight:800;color:#0b376f}.wp-admin .postbox,.wp-admin .notice,.wp-admin .widefat,.wp-admin .form-table,.wp-admin .card,.wp-admin .stuffbox{background:var(--esm-admin-card);border-color:var(--esm-admin-line);border-radius:12px;box-shadow:0 8px 26px #0b244710}.wp-admin .button-primary{background:#0759a5;border-color:#0759a5}.wp-admin input,.wp-admin select,.wp-admin textarea{border-radius:7px}.wp-admin #esmairo-admin-theme-toggle{margin-inline-start:8px}.wp-admin.esmairo-admin-dark{--esm-admin-bg:#0b1424;--esm-admin-card:#142238;--esm-admin-text:#e5edf8;--esm-admin-line:#2c405c;color-scheme:dark}.wp-admin.esmairo-admin-dark #adminmenuback,.wp-admin.esmairo-admin-dark #adminmenuwrap,.wp-admin.esmairo-admin-dark #adminmenu{background:#08101d}.wp-admin.esmairo-admin-dark #adminmenu a,.wp-admin.esmairo-admin-dark #adminmenu .wp-submenu a,.wp-admin.esmairo-admin-dark #wpadminbar{color:#e5edf8}.wp-admin.esmairo-admin-dark .wrap>h1,.wp-admin.esmairo-admin-dark .wrap h2,.wp-admin.esmairo-admin-dark .wrap h3,.wp-admin.esmairo-admin-dark label,.wp-admin.esmairo-admin-dark .description,.wp-admin.esmairo-admin-dark .form-table th{color:var(--esm-admin-text)}.wp-admin.esmairo-admin-dark input:not([type=checkbox]):not([type=radio]),.wp-admin.esmairo-admin-dark select,.wp-admin.esmairo-admin-dark textarea,.wp-admin.esmairo-admin-dark .widefat td,.wp-admin.esmairo-admin-dark .widefat th{background:#0d192b;color:#e5edf8;border-color:#344864}.wp-admin.esmairo-admin-dark .notice{color:#e5edf8}.wp-admin #esmairo-product-data .form-table th{width:230px}@media(max-width:782px){.wp-admin #esmairo-product-data .form-table th{width:auto}}';
    wp_add_inline_style( 'common', $css );
} );
add_action( 'admin_footer', function () {
    ?>
    <script>(function(){var key='esmairo-admin-theme-v1',body=document.body;if(!body)return;function setTheme(dark){body.classList.toggle('esmairo-admin-dark',dark);try{localStorage.setItem(key,dark?'dark':'light')}catch(e){}}try{setTheme(localStorage.getItem(key)==='dark')}catch(e){}document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('#wp-admin-bar-esmairo-admin-theme-toggle')){e.preventDefault();setTheme(!body.classList.contains('esmairo-admin-dark'))}})})();</script>
    <?php
} );

add_action( 'admin_bar_menu', function ( $admin_bar ) {
    if ( ! current_user_can( 'manage_options' ) ) return;
    $admin_bar->add_node( array( 'id' => 'esmairo-admin-theme-toggle', 'title' => '<span class="ab-icon dashicons dashicons-art"></span><span class="ab-label">ESMAIRO · تم روشن / تیره</span>', 'href' => '#', 'meta' => array( 'title' => 'Toggle ESMAIRO admin appearance' ) ) );
}, 90 );

/** Instagram-style homepage stories stored in WordPress and exposed through a read-only public API. */
function esmairo_story_palette() {
    return array(
        'sunset' => 'linear-gradient(145deg,#ff815d,#a53694 58%,#49208b)',
        'ocean' => 'linear-gradient(145deg,#32c8dc,#1679c9 55%,#172a77)',
        'emerald' => 'linear-gradient(145deg,#66d99b,#158b82 55%,#16577a)',
        'midnight' => 'linear-gradient(145deg,#3f63a8,#22285c 55%,#10152f)',
    );
}

function esmairo_purge_expired_stories() {
    $stories = get_option( 'esmairo_stories_v1', array() );
    if ( ! is_array( $stories ) || empty( $stories ) ) return;
    $now = time();
    $active = array();
    $changed = false;
    foreach ( $stories as $story ) {
        if ( ! is_array( $story ) ) { $changed = true; continue; }
        if ( (int) ( $story['expires_at'] ?? 0 ) <= $now ) {
            if ( ! empty( $story['attachment_id'] ) ) wp_delete_attachment( (int) $story['attachment_id'], true );
            $changed = true;
            continue;
        }
        $active[] = $story;
    }
    if ( $changed ) update_option( 'esmairo_stories_v1', array_values( $active ), false );
}
add_action( 'esmairo_purge_expired_stories', 'esmairo_purge_expired_stories' );

add_action( 'init', function () {
    if ( ! wp_next_scheduled( 'esmairo_purge_expired_stories' ) ) {
        wp_schedule_event( time() + HOUR_IN_SECONDS, 'hourly', 'esmairo_purge_expired_stories' );
    }
    // One-time sample for first-time setup; deleting it never causes it to reappear.
    $stories = get_option( 'esmairo_stories_v1', array() );
    // Keep the one-time sample wording consistent on sites updated from the earlier preview build.
    if ( is_array( $stories ) ) {
        $migrated = false;
        foreach ( $stories as &$existing_story ) {
            if ( empty( $existing_story['attachment_id'] ) && 'به فروشگاه ما خوش آمدید' === ( $existing_story['title'] ?? '' ) ) {
                $existing_story['title'] = 'خوش آمدید به فروشگاه ما';
                $existing_story['caption'] = 'از حضور شما در فروشگاه ESMAIRO خوشحالیم؛ استوری‌های ما را ببینید و با قالب‌ها و برنامه‌های کاربردی آشنا شوید.';
                $migrated = true;
            }
        }
        unset( $existing_story );
        if ( $migrated ) update_option( 'esmairo_stories_v1', $stories, false );
    }
    if ( false === get_option( 'esmairo_story_demo_seeded_v1', false ) ) {
        if ( empty( $stories ) ) {
            $now = time();
            $stories[] = array(
                'id' => wp_generate_uuid4(),
                'title' => 'خوش آمدید به فروشگاه ما',
                'caption' => 'از حضور شما در فروشگاه ESMAIRO خوشحالیم؛ استوری‌های ما را ببینید و با قالب‌ها و برنامه‌های کاربردی آشنا شوید.',
                'attachment_id' => 0,
                'media_type' => 'text',
                'background' => 'sunset',
                'created_at' => $now,
                'expires_at' => $now + DAY_IN_SECONDS,
            );
            update_option( 'esmairo_stories_v1', $stories, false );
        }
        update_option( 'esmairo_story_demo_seeded_v1', 1, false );
    }
}, 20 );

function esmairo_story_admin_redirect( $notice ) {
    wp_safe_redirect( add_query_arg( array( 'page' => 'esmairo-stories', 'story_notice' => $notice ), admin_url( 'admin.php' ) ) );
    exit;
}

function esmairo_handle_story_add() {
    if ( ! current_user_can( 'manage_options' ) ) wp_die( 'اجازهٔ انجام این کار را ندارید.' );
    check_admin_referer( 'esmairo_story_add' );
    $title = isset( $_POST['story_title'] ) ? sanitize_text_field( wp_unslash( $_POST['story_title'] ) ) : '';
    $caption = isset( $_POST['story_caption'] ) ? sanitize_textarea_field( wp_unslash( $_POST['story_caption'] ) ) : '';
    $palette = isset( $_POST['story_background'] ) ? sanitize_key( wp_unslash( $_POST['story_background'] ) ) : 'sunset';
    if ( ! array_key_exists( $palette, esmairo_story_palette() ) ) $palette = 'sunset';
    $attachment_id = 0;
    $media_type = 'text';

    if ( ! empty( $_FILES['story_media']['name'] ) ) {
        $file = $_FILES['story_media'];
        $type = wp_check_filetype_and_ext( $file['tmp_name'], $file['name'] );
        $mime = $type['type'] ?? '';
        if ( ! preg_match( '#^(image/(jpeg|png|webp|gif)|video/(mp4|webm))$#', $mime ) ) {
            esmairo_story_admin_redirect( 'unsupported' );
        }
        if ( (int) $file['size'] > 25 * MB_IN_BYTES ) esmairo_story_admin_redirect( 'too_large' );
        require_once ABSPATH . 'wp-admin/includes/file.php';
        require_once ABSPATH . 'wp-admin/includes/media.php';
        require_once ABSPATH . 'wp-admin/includes/image.php';
        $attachment_id = media_handle_upload( 'story_media', 0, array(), array( 'test_form' => false ) );
        if ( is_wp_error( $attachment_id ) ) esmairo_story_admin_redirect( 'upload_failed' );
        $media_type = 0 === strpos( $mime, 'video/' ) ? 'video' : 'image';
    }

    if ( '' === $title && '' === $caption && ! $attachment_id ) esmairo_story_admin_redirect( 'empty' );
    $stories = get_option( 'esmairo_stories_v1', array() );
    if ( ! is_array( $stories ) ) $stories = array();
    $now = time();
    array_unshift( $stories, array(
        'id' => wp_generate_uuid4(),
        'title' => $title ?: 'استوری جدید',
        'caption' => $caption,
        'attachment_id' => (int) $attachment_id,
        'media_type' => $media_type,
        'background' => $palette,
        'created_at' => $now,
        'expires_at' => $now + DAY_IN_SECONDS,
    ) );
    update_option( 'esmairo_stories_v1', array_slice( $stories, 0, 30 ), false );
    update_option( 'esmairo_story_demo_seeded_v1', 1, false );
    esmairo_story_admin_redirect( 'added' );
}
add_action( 'admin_post_esmairo_story_add', 'esmairo_handle_story_add' );

function esmairo_handle_story_delete() {
    if ( ! current_user_can( 'manage_options' ) ) wp_die( 'اجازهٔ انجام این کار را ندارید.' );
    check_admin_referer( 'esmairo_story_delete' );
    $id = isset( $_POST['story_id'] ) ? sanitize_text_field( wp_unslash( $_POST['story_id'] ) ) : '';
    $stories = get_option( 'esmairo_stories_v1', array() );
    $keep = array();
    foreach ( is_array( $stories ) ? $stories : array() as $story ) {
        if ( isset( $story['id'] ) && hash_equals( (string) $story['id'], $id ) ) {
            if ( ! empty( $story['attachment_id'] ) ) wp_delete_attachment( (int) $story['attachment_id'], true );
            continue;
        }
        $keep[] = $story;
    }
    update_option( 'esmairo_stories_v1', array_values( $keep ), false );
    esmairo_story_admin_redirect( 'deleted' );
}
add_action( 'admin_post_esmairo_story_delete', 'esmairo_handle_story_delete' );

function esmairo_render_stories_page() {
    if ( ! current_user_can( 'manage_options' ) ) return;
    esmairo_purge_expired_stories();
    $stories = get_option( 'esmairo_stories_v1', array() );
    $stories = is_array( $stories ) ? $stories : array();
    $notice = isset( $_GET['story_notice'] ) ? sanitize_key( wp_unslash( $_GET['story_notice'] ) ) : '';
    $notices = array(
        'added' => 'استوری منتشر شد و دقیقاً تا ۲۴ ساعت آینده نمایش داده می‌شود.',
        'deleted' => 'استوری و فایل رسانه‌ای آن حذف شد.',
        'unsupported' => 'فرمت مجاز: JPG، PNG، WebP، GIF، MP4 یا WebM.',
        'too_large' => 'حجم رسانه نمی‌تواند بیشتر از ۲۵ مگابایت باشد.',
        'upload_failed' => 'بارگذاری رسانه انجام نشد؛ تنظیمات آپلود هاست را بررسی کنید.',
        'empty' => 'برای استوری، عنوان، متن یا رسانه وارد کنید.',
    );
    ?>
    <div class="wrap esmairo-stories-admin" dir="rtl">
      <h1>استوری‌های صفحهٔ اصلی</h1>
      <p class="description">استوری‌های فعال در بالای صفحهٔ خانه نمایش داده می‌شوند؛ هر مورد پس از ۲۴ ساعت و فایل رسانه‌ای آن خودکار پاک می‌شود.</p>
      <?php if ( isset( $notices[ $notice ] ) ) : ?><div class="notice <?php echo in_array( $notice, array( 'added', 'deleted' ), true ) ? 'notice-success' : 'notice-error'; ?> is-dismissible"><p><?php echo esc_html( $notices[ $notice ] ); ?></p></div><?php endif; ?>
      <section class="esmairo-story-admin-card">
        <h2>انتشار استوری تازه</h2>
        <form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" enctype="multipart/form-data">
          <?php wp_nonce_field( 'esmairo_story_add' ); ?>
          <input type="hidden" name="action" value="esmairo_story_add">
          <div class="esmairo-story-admin-grid">
            <label>عنوان استوری<input type="text" name="story_title" maxlength="100" placeholder="مثلاً: به فروشگاه ما خوش آمدید"></label>
            <label>رنگ پس‌زمینهٔ استوری<select name="story_background"><?php foreach ( array( 'sunset' => 'غروب یاقوتی', 'ocean' => 'آبی اقیانوسی', 'emerald' => 'سبز زمردی', 'midnight' => 'شب نیلی' ) as $key => $label ) : ?><option value="<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $label ); ?></option><?php endforeach; ?></select></label>
          </div>
          <label class="esmairo-story-admin-full">متن کوتاه<textarea name="story_caption" rows="3" maxlength="500" placeholder="یک پیام کوتاه برای مخاطبان بنویسید..."></textarea></label>
          <label class="esmairo-story-upload">تصویر یا ویدئو <input type="file" name="story_media" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm"><small>اختیاری · JPG، PNG، WebP، GIF، MP4 یا WebM · حداکثر ۲۵ مگابایت</small></label>
          <button type="submit" class="button button-primary">انتشار استوری برای ۲۴ ساعت</button>
        </form>
      </section>
      <section class="esmairo-story-admin-list">
        <h2>استوری‌های فعال <span><?php echo esc_html( (string) count( $stories ) ); ?></span></h2>
        <?php if ( empty( $stories ) ) : ?><div class="esmairo-story-empty">استوری فعالی ندارید؛ بخش استوری در صفحهٔ خانه پنهان می‌ماند.</div><?php else : ?>
          <?php foreach ( $stories as $story ) :
              $remaining = max( 0, (int) $story['expires_at'] - time() );
              $media_url = ! empty( $story['attachment_id'] ) ? wp_get_attachment_url( (int) $story['attachment_id'] ) : '';
          ?>
            <article class="esmairo-story-admin-row">
              <div class="esmairo-story-admin-preview" style="background:<?php echo esc_attr( esmairo_story_palette()[ $story['background'] ?? 'sunset' ] ?? esmairo_story_palette()['sunset'] ); ?>">
                <?php if ( $media_url && 'image' === ( $story['media_type'] ?? '' ) ) : ?><img src="<?php echo esc_url( $media_url ); ?>" alt=""><?php elseif ( $media_url && 'video' === ( $story['media_type'] ?? '' ) ) : ?><span class="dashicons dashicons-format-video"></span><?php else : ?><span>ESMAIRO</span><?php endif; ?>
              </div>
              <div class="esmairo-story-admin-info"><strong><?php echo esc_html( $story['title'] ?? '' ); ?></strong><p><?php echo esc_html( $story['caption'] ?? '' ); ?></p><small>انقضا: <?php echo esc_html( sprintf( '%d ساعت و %d دقیقهٔ دیگر', (int) floor( $remaining / HOUR_IN_SECONDS ), (int) floor( ( $remaining % HOUR_IN_SECONDS ) / MINUTE_IN_SECONDS ) ) ); ?></small></div>
              <form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" onsubmit="return confirm('این استوری و رسانهٔ آن برای همیشه حذف شوند؟');">
                <?php wp_nonce_field( 'esmairo_story_delete' ); ?><input type="hidden" name="action" value="esmairo_story_delete"><input type="hidden" name="story_id" value="<?php echo esc_attr( $story['id'] ); ?>"><button class="button esmairo-story-delete">حذف استوری</button>
              </form>
            </article>
          <?php endforeach; ?>
        <?php endif; ?>
      </section>
    </div>
    <?php
}

add_action( 'rest_api_init', function () {
    register_rest_route( 'esmairo/v1', '/stories', array(
        'methods' => WP_REST_Server::READABLE,
        'callback' => function () {
            esmairo_purge_expired_stories();
            $stories = get_option( 'esmairo_stories_v1', array() );
            $palette = esmairo_story_palette();
            $items = array();
            foreach ( is_array( $stories ) ? $stories : array() as $story ) {
                if ( (int) ( $story['expires_at'] ?? 0 ) <= time() ) continue;
                $media_url = ! empty( $story['attachment_id'] ) ? wp_get_attachment_url( (int) $story['attachment_id'] ) : '';
                $items[] = array(
                    'id' => (string) ( $story['id'] ?? '' ),
                    'title' => (string) ( $story['title'] ?? '' ),
                    'caption' => (string) ( $story['caption'] ?? '' ),
                    'mediaUrl' => $media_url ?: '',
                    'mediaType' => (string) ( $story['media_type'] ?? 'text' ),
                    'background' => $palette[ $story['background'] ?? 'sunset' ] ?? $palette['sunset'],
                    'createdAt' => (int) ( $story['created_at'] ?? 0 ),
                    'expiresAt' => (int) ( $story['expires_at'] ?? 0 ),
                );
            }
            $response = rest_ensure_response( $items );
            $response->header( 'Cache-Control', 'no-store, max-age=0' );
            return $response;
        },
        'permission_callback' => '__return_true',
    ) );
} );

/** Replace the plain first-visit WordPress dashboard with the ESMAIRO control room. */
function esmairo_render_dashboard_page() {
    if ( ! current_user_can( 'manage_options' ) ) return;
    if ( function_exists( 'esmairo_purge_expired_stories' ) ) esmairo_purge_expired_stories();
    $stories = get_option( 'esmairo_stories_v1', array() );
    $stories = is_array( $stories ) ? $stories : array();
    $catalog = esmairo_get_catalog();
    $email_log = get_option( 'esmairo_email_log', array() );
    $latest_story = $stories ? $stories[0] : null;
    ?>
    <div class="wrap esmairo-dashboard" dir="rtl">
      <section class="esmairo-dashboard-hero">
        <div class="esmairo-dashboard-brand"><span class="esmairo-dashboard-mark">E</span><div><span class="esmairo-dashboard-eyebrow">ESMAIRO · CONTROL ROOM</span><h1>مرکز فرمان اختصاصی شما</h1><p>مدیریت ساده و یکپارچهٔ فروشگاه، محتوا و استوری‌های ESMAIRO.</p></div></div>
        <a class="esmairo-dashboard-primary" href="<?php echo esc_url( admin_url( 'admin.php?page=esmairo-stories' ) ); ?>"><span class="dashicons dashicons-format-image"></span> انتشار استوری تازه</a>
      </section>
      <section class="esmairo-dashboard-stats">
        <a class="esmairo-dashboard-stat stat-stories" href="<?php echo esc_url( admin_url( 'admin.php?page=esmairo-stories' ) ); ?>"><span class="dashicons dashicons-format-gallery"></span><span><small>استوری‌های فعال</small><strong><?php echo esc_html( (string) count( $stories ) ); ?></strong></span><i>مدیریت استوری ←</i></a>
        <a class="esmairo-dashboard-stat stat-products" href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_template' ) ); ?>"><span class="dashicons dashicons-layout"></span><span><small>قالب‌های فروشگاه</small><strong><?php echo esc_html( (string) count( $catalog['templates'] ?? array() ) ); ?></strong></span><i>مدیریت قالب‌ها ←</i></a>
        <a class="esmairo-dashboard-stat stat-messages" href="<?php echo esc_url( admin_url( 'admin.php?page=esmairo-settings&tab=emails' ) ); ?>"><span class="dashicons dashicons-email-alt"></span><span><small>درخواست‌های ثبت‌شده</small><strong><?php echo esc_html( (string) ( is_array( $email_log ) ? count( $email_log ) : 0 ) ); ?></strong></span><i>مشاهده پیام‌ها ←</i></a>
      </section>
      <div class="esmairo-dashboard-columns">
        <section class="esmairo-dashboard-card esmairo-dashboard-welcome">
          <div class="esmairo-dashboard-card-heading"><div><span class="esmairo-dashboard-eyebrow">در یک نگاه</span><h2>وضعیت صفحهٔ اصلی</h2></div><span class="esmairo-dashboard-live"><i></i> آنلاین</span></div>
          <?php if ( $latest_story ) : ?>
            <div class="esmairo-dashboard-story"><span class="esmairo-dashboard-story-ring"><span>E</span></span><div><strong><?php echo esc_html( $latest_story['title'] ?? '' ); ?></strong><p><?php echo esc_html( $latest_story['caption'] ?? '' ); ?></p><small>این استوری پس از ۲۴ ساعت خودکار حذف می‌شود.</small></div></div>
          <?php else : ?>
            <div class="esmairo-dashboard-empty"><span class="dashicons dashicons-format-image"></span><p>استوری فعالی وجود ندارد؛ بخش استوری در صفحهٔ خانه مخفی است.</p><a href="<?php echo esc_url( admin_url( 'admin.php?page=esmairo-stories' ) ); ?>">افزودن اولین استوری</a></div>
          <?php endif; ?>
        </section>
        <section class="esmairo-dashboard-card">
          <div class="esmairo-dashboard-card-heading"><div><span class="esmairo-dashboard-eyebrow">دسترسی سریع</span><h2>ابزارهای مدیریت</h2></div></div>
          <div class="esmairo-dashboard-links">
            <a href="<?php echo esc_url( admin_url( 'admin.php?page=esmairo-stories' ) ); ?>"><span class="dashicons dashicons-format-image"></span><span><strong>استوری‌ها</strong><small>انتشار، زمان‌بندی و حذف</small></span><b>←</b></a>
            <a href="<?php echo esc_url( admin_url( 'admin.php?page=esmairo-settings' ) ); ?>"><span class="dashicons dashicons-money-alt"></span><span><strong>قیمت و تخفیف</strong><small>قیمت‌گذاری مستقل فروشگاه</small></span><b>←</b></a>
            <a href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_template' ) ); ?>"><span class="dashicons dashicons-layout"></span><span><strong>قالب‌های WordPress</strong><small>مدیریت و بارگذاری قالب‌ها</small></span><b>←</b></a>
            <a href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_app&esmairo_platform=windows' ) ); ?>"><span class="dashicons dashicons-desktop"></span><span><strong>برنامه‌های Windows</strong><small>فهرست و فایل نصب مستقل</small></span><b>←</b></a>
            <a href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_app&esmairo_platform=android' ) ); ?>"><span class="dashicons dashicons-smartphone"></span><span><strong>برنامه‌های Android</strong><small>فهرست و فایل APK مستقل</small></span><b>←</b></a>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" target="_blank" rel="noopener"><span class="dashicons dashicons-external"></span><span><strong>مشاهدهٔ سایت</strong><small>بازکردن سایت در زبانهٔ تازه</small></span><b>←</b></a>
          </div>
        </section>
      </div>
      <p class="esmairo-dashboard-footer">طراحی و مدیریت با <strong>ESMAIRO</strong> <span>·</span> نسخهٔ پوسته <?php echo esc_html( defined( 'ESMAIRO_VERSION' ) ? ESMAIRO_VERSION : '2.2.11' ); ?></p>
    </div>
    <?php
}

add_action( 'wp_dashboard_setup', function () {
    if ( ! current_user_can( 'manage_options' ) ) return;
    remove_meta_box( 'dashboard_primary', 'dashboard', 'side' );
    remove_meta_box( 'dashboard_quick_press', 'dashboard', 'side' );
    remove_meta_box( 'dashboard_activity', 'dashboard', 'normal' );
    remove_meta_box( 'dashboard_right_now', 'dashboard', 'normal' );
    wp_add_dashboard_widget( 'esmairo_dashboard_shortcuts', 'ESMAIRO · دسترسی سریع', function () {
        echo '<div class="esmairo-wp-dashboard-widget"><p>پنل یکپارچهٔ مدیریت فروشگاه و محتوای ESMAIRO</p><a href="' . esc_url( admin_url( 'admin.php?page=esmairo-dashboard' ) ) . '">ورود به مرکز فرمان ESMAIRO</a><a href="' . esc_url( admin_url( 'admin.php?page=esmairo-stories' ) ) . '">مدیریت استوری‌ها</a></div>';
    } );
} );
