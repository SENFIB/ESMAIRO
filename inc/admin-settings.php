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
} );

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
        <a class="button button-primary" href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_template' ) ); ?>">مدیریت قالب‌ها</a>
        <a class="button" href="<?php echo esc_url( admin_url( 'edit.php?post_type=esmairo_app' ) ); ?>">مدیریت برنامه‌ها و بارگذاری فایل نصب</a>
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
