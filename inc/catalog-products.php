<?php
/**
 * Native WordPress product management for the ESMAIRO theme shop.
 * Products are real WordPress entries, so title, description, image, publication,
 * trash and review moderation all use familiar WordPress tools.
 */
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function esmairo_register_product_types() {
    register_post_type( 'esmairo_template', array(
        'labels' => array(
            'name' => 'قالب‌های ESMAIRO', 'singular_name' => 'قالب ESMAIRO',
            'add_new_item' => 'افزودن قالب جدید', 'edit_item' => 'ویرایش قالب',
            'new_item' => 'قالب جدید', 'view_item' => 'مشاهده صفحه قالب',
            'search_items' => 'جستجوی قالب‌ها', 'not_found' => 'قالبی پیدا نشد',
            'menu_name' => 'قالب‌ها',
        ),
        'public' => true,
        'show_in_rest' => true,
        'has_archive' => false,
        'rewrite' => array( 'slug' => 'esmairo-template', 'with_front' => false ),
        'menu_icon' => 'dashicons-layout',
        'supports' => array( 'title', 'editor', 'excerpt', 'thumbnail', 'comments', 'revisions' ),
    ) );
    register_post_type( 'esmairo_app', array(
        'labels' => array(
            'name' => 'برنامه‌های ESMAIRO', 'singular_name' => 'برنامه ESMAIRO',
            'add_new_item' => 'افزودن برنامه جدید', 'edit_item' => 'ویرایش برنامه',
            'new_item' => 'برنامه جدید', 'view_item' => 'مشاهده صفحه برنامه',
            'search_items' => 'جستجوی برنامه‌ها', 'not_found' => 'برنامه‌ای پیدا نشد',
            'menu_name' => 'برنامه‌ها',
        ),
        'public' => true,
        'show_in_rest' => true,
        'has_archive' => false,
        'rewrite' => array( 'slug' => 'esmairo-app', 'with_front' => false ),
        'menu_icon' => 'dashicons-smartphone',
        'supports' => array( 'title', 'editor', 'excerpt', 'thumbnail', 'comments', 'revisions' ),
    ) );
    foreach ( array( 'esmairo_script' => array( 'اسکریپت‌ها و کدها', 'اسکریپت' ), 'esmairo_plugin' => array( 'افزونه‌های وردپرس', 'افزونه' ) ) as $type => $labels ) {
        register_post_type( $type, array(
            'labels' => array( 'name' => $labels[0], 'singular_name' => $labels[1], 'add_new_item' => 'افزودن ' . $labels[1], 'edit_item' => 'ویرایش ' . $labels[1], 'menu_name' => $labels[0] ),
            'public' => true, 'publicly_queryable' => true, 'exclude_from_search' => true, 'show_ui' => true, 'show_in_rest' => false,
            'has_archive' => false, 'rewrite' => array( 'slug' => str_replace( 'esmairo_', 'esmairo-', $type ), 'with_front' => false ), 'show_in_nav_menus' => false,
            'menu_icon' => 'esmairo_script' === $type ? 'dashicons-editor-code' : 'dashicons-admin-plugins',
            'supports' => array( 'title', 'editor', 'excerpt', 'thumbnail', 'revisions' ),
        ) );
    }
}
add_action( 'init', 'esmairo_register_product_types', 5 );

/** Filter the Apps admin list into independent Windows and Android upload queues. */
add_action( 'pre_get_posts', function ( $query ) {
    if ( ! is_admin() || ! $query->is_main_query() || 'esmairo_app' !== $query->get( 'post_type' ) ) return;
    $platform = isset( $_GET['esmairo_platform'] ) ? sanitize_key( wp_unslash( $_GET['esmairo_platform'] ) ) : '';
    if ( ! in_array( $platform, array( 'windows', 'android' ), true ) ) return;
    $meta_query = (array) $query->get( 'meta_query' );
    if ( 'windows' === $platform ) {
        $meta_query[] = array( 'relation' => 'OR',
            array( 'key' => '_esmairo_windows_installer_url_fa', 'value' => '', 'compare' => '!=' ),
            array( 'key' => '_esmairo_windows_installer_url_global', 'value' => '', 'compare' => '!=' ),
            array( 'key' => '_esmairo_windows_portable_url_fa', 'value' => '', 'compare' => '!=' ),
            array( 'key' => '_esmairo_windows_portable_url_global', 'value' => '', 'compare' => '!=' ),
            array( 'key' => '_esmairo_windows_installer_url', 'value' => '', 'compare' => '!=' ),
            array( 'key' => '_esmairo_windows_portable_url', 'value' => '', 'compare' => '!=' ),
            array( 'key' => '_esmairo_windows_url', 'value' => '', 'compare' => '!=' )
        );
    } else {
        $meta_query[] = array( 'relation' => 'OR',
            array( 'key' => '_esmairo_android_url_fa', 'value' => '', 'compare' => '!=' ),
            array( 'key' => '_esmairo_android_url_global', 'value' => '', 'compare' => '!=' ),
            array( 'key' => '_esmairo_android_url', 'value' => '', 'compare' => '!=' )
        );
    }
    $query->set( 'meta_query', $meta_query );
} );

add_filter( 'views_edit-esmairo_app', function ( $views ) {
    $platform = isset( $_GET['esmairo_platform'] ) ? sanitize_key( wp_unslash( $_GET['esmairo_platform'] ) ) : '';
    $base = admin_url( 'edit.php?post_type=esmairo_app' );
    $windows_url = add_query_arg( 'esmairo_platform', 'windows', $base );
    $android_url = add_query_arg( 'esmairo_platform', 'android', $base );
    $windows_add_url = admin_url( 'post-new.php?post_type=esmairo_app&esmairo_platform=windows' );
    $android_add_url = admin_url( 'post-new.php?post_type=esmairo_app&esmairo_platform=android' );
    $views['esmairo_windows'] = '<a href="' . esc_url( $windows_url ) . '"' . ( 'windows' === $platform ? ' class="current"' : '' ) . '>برنامه‌های Windows</a>';
    $views['esmairo_android'] = '<a href="' . esc_url( $android_url ) . '"' . ( 'android' === $platform ? ' class="current"' : '' ) . '>برنامه‌های Android</a>';
    $views['esmairo_add_windows'] = '<a href="' . esc_url( $windows_add_url ) . '">+ بارگذاری برنامه Windows</a>';
    $views['esmairo_add_android'] = '<a href="' . esc_url( $android_add_url ) . '">+ بارگذاری برنامه Android</a>';
    return $views;
} );

function esmairo_product_meta_fields( $kind ) {
    $common = array(
        'slug' => array( 'شناسه لاتین (برای لینک و ZIP)', 'text' ),
        'name_fa' => array( 'نام فارسی', 'text' ),
        'name_ar' => array( 'نام عربی', 'text' ),
        'name_en' => array( 'نام انگلیسی', 'text' ),
        'tagline_fa' => array( 'شعار فارسی', 'textarea' ),
        'tagline_ar' => array( 'شعار عربی', 'textarea' ),
        'tagline_en' => array( 'شعار انگلیسی', 'textarea' ),
        'desc_fa' => array( 'توضیحات فارسی', 'textarea' ),
        'desc_ar' => array( 'توضیحات عربی', 'textarea' ),
        'desc_en' => array( 'توضیحات انگلیسی', 'textarea' ),
        'features_fa' => array( 'امکانات فارسی — هر مورد در یک خط', 'textarea' ),
        'features_ar' => array( 'امکانات عربی — هر مورد در یک خط', 'textarea' ),
        'features_en' => array( 'امکانات انگلیسی — هر مورد در یک خط', 'textarea' ),
        'featured' => array( 'نمایش در بخش منتخب صفحهٔ خانه', 'checkbox' ),
    );
    if ( 'template' === $kind ) {
        return array_merge( $common, array(
            'category' => array( 'دسته‌بندی', 'category' ),
            'price_usdt' => array( 'قیمت تتر (USDT)', 'number' ),
            'price_toman' => array( 'قیمت تومان', 'number' ),
            'discount_percent' => array( 'درصد تخفیف (۰ تا ۸۰)', 'number' ),
            'hue' => array( 'رنگ اصلی قالب (۰ تا ۳۵۹)', 'number' ),
            'sat' => array( 'شدت رنگ (۰ تا ۱۰۰)', 'number' ),
            'tone' => array( 'حالت رنگ', 'tone' ),
            'version' => array( 'نسخه', 'text' ),
        ) );
    }
    if ( 'app' === $kind ) {
        return array_merge( $common, array(
            'version' => array( 'نسخهٔ فعلی برنامه', 'text' ),
            'changelog_fa' => array( 'تغییرات این نسخه — فارسی (هر تغییر در یک خط)', 'textarea' ),
            'changelog_ar' => array( 'تغییرات این نسخه — عربی (هر تغییر در یک خط)', 'textarea' ),
            'changelog_en' => array( 'تغییرات این نسخه — انگلیسی (هر تغییر در یک خط)', 'textarea' ),
            'windows_installer_url_fa' => array( 'Windows — لینک مستقیم ایران (فایل نصب)', 'url' ),
            'windows_installer_url_global' => array( 'Windows — لینک مستقیم خارج از ایران (فایل نصب)', 'url' ),
            'windows_portable_url_fa' => array( 'Windows — لینک مستقیم ایران (نسخهٔ پرتابل)', 'url' ),
            'windows_portable_url_global' => array( 'Windows — لینک مستقیم خارج از ایران (نسخهٔ پرتابل)', 'url' ),
            'android_url_fa' => array( 'Android — لینک مستقیم ایران (APK)', 'url' ),
            'android_url_global' => array( 'Android — لینک مستقیم خارج از ایران (APK)', 'url' ),
        ) );
    }
    return array_merge( $common, array(
        'download_url_fa' => array( 'لینک مستقیم ایران (نمایش برای زبان فارسی)', 'url' ),
        'download_url_global' => array( 'لینک مستقیم خارج از ایران (نمایش برای عربی و انگلیسی)', 'url' ),
        'version' => array( 'نسخه', 'text' ),
    ) );
}

function esmairo_product_meta_box( $post ) {
    $kind = 'esmairo_template' === $post->post_type ? 'template' : ( 'esmairo_script' === $post->post_type ? 'script' : ( 'esmairo_plugin' === $post->post_type ? 'plugin' : 'app' ) );
    wp_nonce_field( 'esmairo_save_product', 'esmairo_product_nonce' );
    echo '<p class="description">اطلاعات هر محصول در سه زبان فارسی، عربی و انگلیسی مستقل ذخیره می‌شود. تصویر شاخص برای کارت محصول استفاده می‌شود.</p>';
    if ( 'app' === $kind ) echo '<p class="description">قیمت برنامه‌ها نمایش داده نمی‌شود. برای هر نوع فایل دو لینک مستقیم مستقل وارد کنید: لینک ایران برای فارسی، لینک بین‌المللی برای عربی و انگلیسی. هر کدام را نداشته باشید خالی بگذارید؛ بارگذاری فایل الزامی نیست. تغییرات نسخه را هم در سه زبان وارد کنید.</p>';
    elseif ( in_array( $kind, array( 'script', 'plugin' ), true ) ) echo '<p class="description">برای دریافت محصول لینک مستقیم ایران (نمایش به فارسی) و لینک بین‌المللی (نمایش به عربی و انگلیسی) را جدا وارد کنید. آپلود فایل الزامی نیست و هر لینکی را ندارید خالی بگذارید.</p>';
    $fields = esmairo_product_meta_fields( $kind );
    if ( 'app' === $kind && isset( $_GET['esmairo_platform'] ) ) {
        $platform_view = sanitize_key( wp_unslash( $_GET['esmairo_platform'] ) );
        if ( 'windows' === $platform_view || 'android' === $platform_view ) {
            if ( 'android' === $platform_view ) { unset( $fields['windows_installer_url_fa'], $fields['windows_installer_url_global'], $fields['windows_portable_url_fa'], $fields['windows_portable_url_global'] ); } else { unset( $fields['android_url_fa'], $fields['android_url_global'] ); }
            echo '<p class="notice notice-info inline"><strong>مدیریت مستقل ' . esc_html( 'windows' === $platform_view ? 'Windows' : 'Android' ) . ':</strong> لینک‌های پلتفرم دیگر حفظ می‌شوند. لینک ایران برای زبان فارسی و لینک بین‌المللی برای عربی و انگلیسی استفاده می‌شود.</p>';
        }
    }
    echo '<table class="form-table"><tbody>';
    foreach ( $fields as $key => $field ) {
        $value = get_post_meta( $post->ID, '_esmairo_' . $key, true );
        if ( '' === $value && 'app' === $kind && false !== strpos( $key, '_global' ) ) {
            $legacy_key = str_replace( '_global', '', $key );
            $value = get_post_meta( $post->ID, '_esmairo_' . $legacy_key, true );
            if ( '' === $value && 'windows_installer_url' === $legacy_key ) $value = get_post_meta( $post->ID, '_esmairo_windows_url', true );
        }
        if ( '' === $value && in_array( $kind, array( 'script', 'plugin' ), true ) && 'download_url_global' === $key ) $value = get_post_meta( $post->ID, '_esmairo_download_url', true );
        if ( '' === $value && 'name_fa' === $key ) $value = $post->post_title;
        if ( '' === $value && 'desc_fa' === $key ) $value = trim( wp_strip_all_tags( $post->post_content ) );
        if ( '' === $value && 'tagline_fa' === $key ) $value = get_the_excerpt( $post );
        $name = 'esmairo_meta[' . esc_attr( $key ) . ']';
        $required = (bool) preg_match( '/^(name_(fa|ar|en)|tagline_(fa|ar|en))$/', $key );
        echo '<tr><th><label for="esmairo-' . esc_attr( $key ) . '">' . esc_html( $field[0] ) . '</label></th><td>';
        if ( 'category' === $field[1] ) {
            $data = esmairo_get_raw_catalog();
            echo '<select id="esmairo-' . esc_attr( $key ) . '" name="' . $name . '">';
            foreach ( (array) ( $data['categories'] ?? array() ) as $cat ) {
                $cat_key = sanitize_key( $cat['key'] ?? '' );
                $label = $cat['label']['fa'] ?? $cat['short'] ?? $cat_key;
                printf( '<option value="%s" %s>%s</option>', esc_attr( $cat_key ), selected( $value, $cat_key, false ), esc_html( $label ) );
            }
            echo '<option value="other" ' . selected( $value, 'other', false ) . '>سایر</option></select>';
        } elseif ( 'tone' === $field[1] ) {
            echo '<select id="esmairo-tone" name="' . $name . '"><option value="light" ' . selected( $value, 'light', false ) . '>روشن</option><option value="deep" ' . selected( $value, 'deep', false ) . '>تیره</option></select>';
        } elseif ( 'checkbox' === $field[1] ) {
            printf( '<label><input id="esmairo-%1$s" type="checkbox" name="%2$s" value="1" %3$s> بله</label>', esc_attr( $key ), $name, checked( $value, '1', false ) );
        } elseif ( 'url' === $field[1] ) {
            printf( '<input class="large-text" id="esmairo-%1$s" type="url" name="%2$s" value="%3$s" placeholder="https://…" dir="ltr">', esc_attr( $key ), $name, esc_attr( $value ) );
        } elseif ( 'media' === $field[1] ) {
            printf( '<div style="display:flex;gap:8px;max-width:640px"><input class="large-text" id="esmairo-%1$s" type="url" name="%2$s" value="%3$s"><button type="button" class="button esmairo-pick-media" data-target="esmairo-%1$s">انتخاب فایل</button></div>', esc_attr( $key ), $name, esc_attr( $value ) );
        } elseif ( 'textarea' === $field[1] ) {
            printf( '<textarea class="large-text" rows="%1$d" id="esmairo-%2$s" name="%3$s"%4$s>%5$s</textarea>', ( false !== strpos( $key, 'features_' ) || false !== strpos( $key, 'changelog_' ) ) ? 5 : 3, esc_attr( $key ), $name, $required ? ' required' : '', esc_textarea( $value ) );
        } else {
            $step = ( false !== strpos( $key, 'price_' ) ) ? '0.01' : '1';
            printf( '<input class="regular-text" id="esmairo-%1$s" type="%2$s" step="%3$s" min="0" name="%4$s" value="%5$s"%6$s>', esc_attr( $key ), esc_attr( $field[1] ), esc_attr( $step ), $name, esc_attr( $value ), $required ? ' required' : '' );
        }
        echo '</td></tr>';
    }
    echo '</tbody></table>';
}
add_action( 'add_meta_boxes', function () {
    add_meta_box( 'esmairo-product-data', 'اطلاعات فروش و ترجمه‌های ESMAIRO', 'esmairo_product_meta_box', array( 'esmairo_template', 'esmairo_app', 'esmairo_script', 'esmairo_plugin' ), 'normal', 'high' );
} );

function esmairo_save_product_meta( $post_id ) {
    if ( ! isset( $_POST['esmairo_product_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['esmairo_product_nonce'] ) ), 'esmairo_save_product' ) ) {
        return;
    }
    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) return;
    if ( ! current_user_can( 'edit_post', $post_id ) ) return;
    $post = get_post( $post_id );
    if ( ! $post || ! in_array( $post->post_type, array( 'esmairo_template', 'esmairo_app', 'esmairo_script', 'esmairo_plugin' ), true ) ) return;
    $values = isset( $_POST['esmairo_meta'] ) && is_array( $_POST['esmairo_meta'] ) ? wp_unslash( $_POST['esmairo_meta'] ) : array();
    foreach ( esmairo_product_meta_fields( 'esmairo_template' === $post->post_type ? 'template' : ( 'esmairo_script' === $post->post_type ? 'script' : ( 'esmairo_plugin' === $post->post_type ? 'plugin' : 'app' ) ) ) as $key => $field ) {
        if ( 'checkbox' === $field[1] ) {
            update_post_meta( $post_id, '_esmairo_' . $key, isset( $values[ $key ] ) ? '1' : '0' );
            continue;
        }
        if ( ! array_key_exists( $key, $values ) ) continue;
        $value = is_scalar( $values[ $key ] ) ? (string) $values[ $key ] : '';
        if ( 'textarea' === $field[1] ) $value = sanitize_textarea_field( $value );
        elseif ( in_array( $field[1], array( 'media', 'url' ), true ) ) $value = esc_url_raw( $value );
        elseif ( 'number' === $field[1] ) $value = (string) max( 0, (float) $value );
        else $value = sanitize_text_field( $value );
        update_post_meta( $post_id, '_esmairo_' . $key, $value );
    }
    if ( 'esmairo_app' === $post->post_type ) {
        foreach ( array( 'windows_installer_url' => array( 'windows_installer_url_fa', 'windows_installer_url_global' ), 'windows_portable_url' => array( 'windows_portable_url_fa', 'windows_portable_url_global' ), 'android_url' => array( 'android_url_fa', 'android_url_global' ) ) as $legacy_key => $pair_keys ) {
            if ( isset( $values[ $pair_keys[0] ] ) || isset( $values[ $pair_keys[1] ] ) ) delete_post_meta( $post_id, '_esmairo_' . $legacy_key );
        }
        if ( isset( $values['windows_installer_url_fa'] ) || isset( $values['windows_installer_url_global'] ) ) delete_post_meta( $post_id, '_esmairo_windows_url' );
    } elseif ( in_array( $post->post_type, array( 'esmairo_script', 'esmairo_plugin' ), true ) && ( isset( $values['download_url_fa'] ) || isset( $values['download_url_global'] ) ) ) {
        delete_post_meta( $post_id, '_esmairo_download_url' );
    }
    $slug = sanitize_title( $values['slug'] ?? '' );
    $persian_name = sanitize_text_field( $values['name_fa'] ?? '' );
    if ( $persian_name && $persian_name !== $post->post_title ) {
        remove_action( 'save_post', 'esmairo_save_product_meta', 10 );
        wp_update_post( array( 'ID' => $post_id, 'post_title' => $persian_name ) );
        add_action( 'save_post', 'esmairo_save_product_meta', 10 );
    }
    if ( 'esmairo_template' === $post->post_type && $slug ) {
        $overrides = esmairo_get_price_overrides();
        if ( isset( $overrides[ $slug ] ) ) { unset( $overrides[ $slug ] ); update_option( 'esmairo_price_overrides', $overrides ); }
        if ( isset( $values['discount_percent'] ) ) {
            $discounts = esmairo_get_discount_overrides();
            if ( isset( $discounts[ $slug ] ) ) { unset( $discounts[ $slug ] ); update_option( 'esmairo_discount_overrides', $discounts ); }
        }
    }
    if ( $slug && $slug !== $post->post_name ) {
        remove_action( 'save_post', 'esmairo_save_product_meta', 10 );
        wp_update_post( array( 'ID' => $post_id, 'post_name' => $slug ) );
        add_action( 'save_post', 'esmairo_save_product_meta', 10 );
    }
}
add_action( 'save_post', 'esmairo_save_product_meta', 10 );

add_filter( 'upload_mimes', function ( $mimes ) {
    if ( current_user_can( 'manage_options' ) ) {
        $mimes['zip'] = 'application/zip';
        $mimes['apk'] = 'application/vnd.android.package-archive';
        $mimes['exe'] = 'application/vnd.microsoft.portable-executable';
        $mimes['msi'] = 'application/x-msdownload';
    }
    return $mimes;
} );

add_action( 'admin_enqueue_scripts', function ( $hook ) {
    if ( ! in_array( $hook, array( 'post.php', 'post-new.php' ), true ) ) return;
    $screen = get_current_screen();
    if ( ! $screen || ! in_array( $screen->post_type, array( 'esmairo_template', 'esmairo_app', 'esmairo_script', 'esmairo_plugin' ), true ) ) return;
    wp_enqueue_media();
    wp_add_inline_script( 'jquery', "jQuery(function(\$){\$(document).on('click','.esmairo-pick-media',function(e){e.preventDefault();var b=\$(this),f=wp.media({title:'انتخاب فایل محصول',button:{text:'استفاده از فایل'},multiple:false});f.on('select',function(){var a=f.state().get('selection').first().toJSON();\$('#'+b.data('target')).val(a.url).trigger('change');});f.open();});});" );
} );

/** Permanently remove the retired default theme records and their comments. */
function esmairo_purge_retired_theme_catalog() {
    if ( get_option( 'esmairo_retired_themes_purged_v1' ) ) return;
    $posts = get_posts( array( 'post_type' => 'esmairo_template', 'post_status' => array( 'publish', 'future', 'draft', 'pending', 'private', 'trash' ), 'numberposts' => -1, 'fields' => 'ids' ) );
    foreach ( $posts as $post_id ) {
        wp_delete_post( (int) $post_id, true );
    }
    update_option( 'esmairo_retired_themes_purged_v1', 1, false );
}
add_action( 'init', 'esmairo_purge_retired_theme_catalog', 19 );

/** Seed only the announced apps as drafts until their install files are ready. */
function esmairo_seed_catalog_apps() {
    if ( get_option( 'esmairo_catalog_apps_seed_v1' ) ) return;
    $data = esmairo_get_raw_catalog();
    // Keep the three announced apps as drafts until their install files are uploaded and ready.
    foreach ( (array) ( $data['apps'] ?? array() ) as $app ) {
        $slug = sanitize_title( $app['slug'] ?? '' );
        if ( ! $slug || get_page_by_path( $slug, OBJECT, 'esmairo_app' ) ) continue;
        $id = wp_insert_post( array(
            'post_type' => 'esmairo_app', 'post_status' => 'draft',
            'post_title' => sanitize_text_field( $app['name'] ?? $slug ),
            'post_name' => $slug,
            'post_content' => wp_kses_post( $app['desc']['fa'] ?? '' ),
            'post_excerpt' => sanitize_text_field( $app['tagline']['fa'] ?? '' ),
            'comment_status' => 'open',
        ), true );
        if ( is_wp_error( $id ) ) continue;
        foreach ( array(
            'slug' => $slug, 'name_en' => $app['name'] ?? $slug, 'name_ar' => $app['name'] ?? $slug,
            'desc_en' => $app['desc']['en'] ?? '', 'desc_ar' => $app['desc']['ar'] ?? '',
            'version' => $app['version'] ?? '1.0.0',
            'features_fa' => implode( "\n", array_map( function ( $f ) { return $f['fa'] ?? ''; }, $app['features'] ?? array() ) ),
            'features_en' => implode( "\n", array_map( function ( $f ) { return $f['en'] ?? ''; }, $app['features'] ?? array() ) ),
            'features_ar' => implode( "\n", array_map( function ( $f ) { return $f['ar'] ?? ''; }, $app['features'] ?? array() ) ),
        ) as $key => $value ) update_post_meta( $id, '_esmairo_' . $key, $value );
    }
    update_option( 'esmairo_catalog_apps_seed_v1', 1, false );
}
add_action( 'init', 'esmairo_seed_catalog_apps', 20 );
add_action( 'after_switch_theme', function () { flush_rewrite_rules(); } );

/** Add customer star ratings to the standard, moderated WordPress comments. */
add_filter( 'comment_form_fields', function ( $fields ) {
    if ( ! is_singular( 'esmairo_template' ) ) return $fields;
    $rating = '<fieldset class="comment-form-rating"><legend>امتیاز شما</legend><div class="esm-rating-options">';
    for ( $i = 5; $i >= 1; $i-- ) $rating .= '<label class="esm-rating-option"><input type="radio" name="esmairo_rating" value="' . $i . '" required><span aria-hidden="true">★</span><span class="screen-reader-text" data-rating-value="' . $i . '">' . $i . ' از ۵ ستاره</span></label>';
    $rating .= '</div><small>برای ثبت نظر، امتیاز را هم انتخاب کنید.</small></fieldset>';
    return array( 'esmairo_rating' => $rating ) + $fields;
} );
add_filter( 'preprocess_comment', function ( $commentdata ) {
    if ( 'esmairo_template' !== get_post_type( (int) ( $commentdata['comment_post_ID'] ?? 0 ) ) ) return $commentdata;
    $rating = isset( $_POST['esmairo_rating'] ) ? absint( wp_unslash( $_POST['esmairo_rating'] ) ) : 0;
    if ( $rating < 1 || $rating > 5 ) wp_die( esc_html__( 'برای ثبت دیدگاه، امتیاز ۱ تا ۵ را انتخاب کنید.', 'esmairo' ), esc_html__( 'امتیاز نامعتبر', 'esmairo' ), array( 'response' => 400, 'back_link' => true ) );
    $_POST['esmairo_rating'] = $rating;
    return $commentdata;
} );
add_action( 'comment_post', function ( $comment_id ) {
    $comment = get_comment( $comment_id );
    if ( ! $comment || 'esmairo_template' !== get_post_type( $comment->comment_post_ID ) ) return;
    $rating = isset( $_POST['esmairo_rating'] ) ? absint( wp_unslash( $_POST['esmairo_rating'] ) ) : 0;
    if ( $rating >= 1 && $rating <= 5 ) update_comment_meta( $comment_id, 'esmairo_rating', $rating );
} );
add_filter( 'get_comment_text', function ( $text, $comment ) {
    if ( 'esmairo_template' !== get_post_type( $comment->comment_post_ID ) ) return $text;
    $rating = absint( get_comment_meta( $comment->comment_ID, 'esmairo_rating', true ) );
    return ( $rating ? '<div class="esm-review-stars" aria-label="' . esc_attr( $rating . ' از ۵' ) . '">' . esc_html( str_repeat( '★', $rating ) . str_repeat( '☆', 5 - $rating ) ) . '</div>' : '' ) . $text;
}, 10, 2 );
