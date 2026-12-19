<?php
/** ESMAIRO's curated, editable WordPress product catalog. */
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function esmairo_get_raw_catalog() {
    static $cache = null;
    if ( null !== $cache ) return $cache;
    $path = get_template_directory() . '/inc/esmairo-catalog-data.json';
    $raw = file_exists( $path ) ? file_get_contents( $path ) : '';
    $decoded = json_decode( $raw, true );
    $cache = is_array( $decoded ) ? $decoded : array( 'groups' => array(), 'categories' => array(), 'templates' => array(), 'apps' => array(), 'basePlugins' => array() );
    return $cache;
}

/** Render a download link that switches between Persian/Iran and Arabic-English/global URLs. */
function esmairo_render_regional_download_link( $links, $classes, $labels ) {
    if ( ! is_array( $links ) ) $links = array( 'fa' => '', 'global' => (string) $links );
    $fa_raw = esc_url_raw( $links['fa'] ?? '' );
    $global_raw = esc_url_raw( $links['global'] ?? '' );
    if ( ! $fa_raw && ! $global_raw ) return '';
    $labels = is_array( $labels ) ? $labels : array( 'fa' => (string) $labels, 'ar' => (string) $labels, 'en' => (string) $labels );
    $make_link = function ( $fa_url, $global_url, $region ) use ( $classes, $labels ) {
        if ( ! $fa_url && ! $global_url ) return '';
        $initial_url = esc_url( $fa_url ?: $global_url );
        $suffix = 'iran' === $region
            ? array( 'fa' => ' — لینک ایران', 'ar' => ' — رابط إيران', 'en' => ' — Iran link' )
            : array( 'fa' => ' — لینک خارج از ایران', 'ar' => ' — رابط دولي', 'en' => ' — International link' );
        $markup = '<a class="' . esc_attr( $classes ) . '" href="' . $initial_url . '" data-esm-direct-download data-esm-url-fa="' . esc_attr( $fa_url ) . '" data-esm-url-global="' . esc_attr( $global_url ) . '" hidden download';
        foreach ( array( 'fa', 'ar', 'en' ) as $lang ) {
            $label = ( $labels[ $lang ] ?? $labels['fa'] ?? '' ) . $suffix[ $lang ];
            if ( 'iran' === $region && 'fa' !== $lang ) $label = '';
            $markup .= ' data-i18n-' . $lang . '="' . esc_attr( $label ) . '"';
        }
        return $markup . '>' . esc_html( ( $labels['fa'] ?? '' ) . $suffix['fa'] ) . '</a>';
    };
    $links_markup = '';
    if ( $fa_raw ) $links_markup .= $make_link( $fa_raw, '', 'iran' );
    if ( $global_raw ) $links_markup .= $make_link( $global_raw, $global_raw, 'global' );
    return $links_markup;
}

function esmairo_get_price_overrides() {
    $saved = get_option( 'esmairo_price_overrides', array() );
    return is_array( $saved ) ? $saved : array();
}

function esmairo_get_discount_overrides() {
    $saved = get_option( 'esmairo_discount_overrides', array() );
    return is_array( $saved ) ? $saved : array();
}

function esmairo_lines_to_localized_items( $fa, $ar, $en ) {
    $fa_lines = array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', (string) $fa ) ) ) );
    $ar_lines = array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', (string) $ar ) ) ) );
    $en_lines = array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', (string) $en ) ) ) );
    $items = array();
    foreach ( $fa_lines as $i => $line ) {
        $items[] = array( 'fa' => $line, 'ar' => $ar_lines[ $i ] ?? $line, 'en' => $en_lines[ $i ] ?? $line );
    }
    return $items;
}

function esmairo_product_record_from_post( $post, $kind, $source = array() ) {
    $meta = function ( $key, $fallback = '' ) use ( $post ) {
        $value = get_post_meta( $post->ID, '_esmairo_' . $key, true );
        return '' !== $value && null !== $value ? $value : $fallback;
    };
    $link_pair = function ( $fa_key, $global_key, $legacy_key = '' ) use ( $meta ) {
        $fa = esc_url_raw( $meta( $fa_key ) );
        $global = esc_url_raw( $meta( $global_key ) );
        if ( ! $fa && ! $global && $legacy_key ) {
            $legacy = esc_url_raw( $meta( $legacy_key ) );
            // Preserve older single-link products until the admin enters region-specific links.
            if ( $legacy ) { $global = $legacy; }
        }
        return array( 'fa' => $fa, 'global' => $global );
    };
    $slug = sanitize_title( $meta( 'slug', $post->post_name ) );
    $fa_name = $meta( 'name_fa', get_the_title( $post ) );
    $en_name = $meta( 'name_en', $source['localizedName']['en'] ?? $source['name'] ?? ( 'template' === $kind ? 'WordPress Theme' : 'Product' ) );
    $ar_name = $meta( 'name_ar', $source['localizedName']['ar'] ?? ( 'template' === $kind ? 'قالب ووردبريس' : 'منتج' ) );
    $content = trim( wp_strip_all_tags( $post->post_content ) );
    $fa_desc = $meta( 'desc_fa', $content ?: ( $source['desc']['fa'] ?? '' ) );
    $en_desc = $meta( 'desc_en', $source['desc']['en'] ?? ( 'template' === $kind ? 'A customizable WordPress theme for your business.' : 'Product details are being prepared.' ) );
    $ar_desc = $meta( 'desc_ar', $source['desc']['ar'] ?? ( 'template' === $kind ? 'قالب ووردبريس قابل للتخصيص لنشاطك التجاري.' : 'يجري إعداد تفاصيل المنتج.' ) );
    $image = get_the_post_thumbnail_url( $post, 'large' );
    $record = array_merge( $source, array(
        'slug' => $slug,
        'name' => $en_name,
        'localizedName' => array( 'fa' => $fa_name, 'ar' => $ar_name, 'en' => $en_name ),
        'desc' => array( 'fa' => $fa_desc, 'ar' => $ar_desc, 'en' => $en_desc ),
        'permalink' => get_permalink( $post ),
        'postId' => (int) $post->ID,
        'previewImage' => $image ?: '',
        'features' => array(
            'fa' => esmairo_lines_to_localized_items( $meta( 'features_fa' ), $meta( 'features_ar' ), $meta( 'features_en' ) ),
            'ar' => esmairo_lines_to_localized_items( $meta( 'features_ar' ), $meta( 'features_fa' ), $meta( 'features_en' ) ),
            'en' => esmairo_lines_to_localized_items( $meta( 'features_en' ), $meta( 'features_ar' ), $meta( 'features_fa' ) ),
        ),
        'tagline' => array(
            'fa' => $meta( 'tagline_fa', get_the_excerpt( $post ) ?: $fa_desc ),
            'ar' => $meta( 'tagline_ar', $ar_desc ),
            'en' => $meta( 'tagline_en', $en_desc ),
        ),
    ) );

    if ( 'template' === $kind ) {
        $record['version'] = defined( 'ESMAIRO_VERSION' ) ? ESMAIRO_VERSION : '2.2.13';
        $record['category'] = sanitize_key( $meta( 'category', $source['category'] ?? 'other' ) );
        $record['variant'] = array( 'fa' => $fa_name, 'ar' => $ar_name, 'en' => $en_name );
        $record['price'] = (float) $meta( 'price_usdt', $source['price'] ?? 8 );
        $record['priceToman'] = (int) $meta( 'price_toman', $source['priceToman'] ?? 760000 );
        $record['discountPercent'] = min( 80, max( 0, (int) $meta( 'discount_percent', 0 ) ) );
        $record['hue'] = (int) $meta( 'hue', $source['hue'] ?? 205 );
        $record['sat'] = (int) $meta( 'sat', $source['sat'] ?? 68 );
        $record['tone'] = $meta( 'tone', $source['tone'] ?? 'deep' );
        $record['featured'] = (bool) $meta( 'featured', ! empty( $source['featured'] ) ? '1' : '' );
    } else {
        unset( $record['price'], $record['priceToman'], $record['discountPercent'] );
        $record['version'] = $meta( 'version', $source['version'] ?? '1.0.0' );
        $record['changelog'] = array(
            'fa' => $meta( 'changelog_fa' ),
            'ar' => $meta( 'changelog_ar' ),
            'en' => $meta( 'changelog_en' ),
        );
        $record['windowsInstaller'] = $link_pair( 'windows_installer_url_fa', 'windows_installer_url_global', 'windows_installer_url' );
        $record['windowsPortable'] = $link_pair( 'windows_portable_url_fa', 'windows_portable_url_global', 'windows_portable_url' );
        $record['windows'] = ! empty( $record['windowsInstaller']['fa'] ) || ! empty( $record['windowsInstaller']['global'] ) || ! empty( $record['windowsPortable']['fa'] ) || ! empty( $record['windowsPortable']['global'] );
        $record['android'] = $link_pair( 'android_url_fa', 'android_url_global', 'android_url' );
        $record['changelog']['fa'] = $meta( 'changelog_fa' );
        $record['changelog']['ar'] = $meta( 'changelog_ar' );
        $record['changelog']['en'] = $meta( 'changelog_en' );
    }
    return $record;
}

function esmairo_get_catalog() {
    $data = esmairo_get_raw_catalog();
    $source_templates = array();
    foreach ( (array) ( $data['templates'] ?? array() ) as $item ) $source_templates[ $item['slug'] ] = $item;

    // Published WordPress entries are the catalog source of truth; the default seed is capped at 50.
    $posts = get_posts( array( 'post_type' => 'esmairo_template', 'post_status' => 'publish', 'numberposts' => 250, 'orderby' => 'date', 'order' => 'DESC' ) );
    $templates = array();
    foreach ( $posts as $post ) {
        $source_slug = sanitize_title( get_post_meta( $post->ID, '_esmairo_slug', true ) ?: $post->post_name );
        // Only explicitly curated source records are saleable; legacy posts remain preserved as drafts.
        if ( ! isset( $source_templates[ $source_slug ] ) ) continue;
        $source = $source_templates[ $source_slug ];
        $templates[] = esmairo_product_record_from_post( $post, 'template', $source );
    }
    $data['templates'] = $templates;

    $apps = array();
    $app_posts = get_posts( array( 'post_type' => 'esmairo_app', 'post_status' => 'publish', 'numberposts' => 100, 'orderby' => 'date', 'order' => 'DESC' ) );
    $source_apps = array();
    foreach ( (array) ( $data['apps'] ?? array() ) as $item ) $source_apps[ $item['slug'] ] = $item;
    foreach ( $app_posts as $post ) {
        $slug = sanitize_title( get_post_meta( $post->ID, '_esmairo_slug', true ) ?: $post->post_name );
        $app = esmairo_product_record_from_post( $post, 'app', $source_apps[ $slug ] ?? array() );
        // Publish apps only when at least one regional direct-download link is configured.
        $has_windows_link = ! empty( $app['windows'] );
        $has_android_link = ! empty( $app['android']['fa'] ) || ! empty( $app['android']['global'] );
        if ( ! $has_windows_link && ! $has_android_link ) continue;
        $apps[] = $app;
    }
    $data['apps'] = $apps;

    foreach ( array( 'scripts' => 'esmairo_script', 'plugins' => 'esmairo_plugin' ) as $bucket => $post_type ) {
        $data[ $bucket ] = array();
        $items = get_posts( array( 'post_type' => $post_type, 'post_status' => 'publish', 'numberposts' => 100, 'orderby' => 'date', 'order' => 'DESC' ) );
        foreach ( $items as $post ) {
            $download_fa = esc_url_raw( get_post_meta( $post->ID, '_esmairo_download_url_fa', true ) );
            $download_global = esc_url_raw( get_post_meta( $post->ID, '_esmairo_download_url_global', true ) );
            $legacy_download = esc_url_raw( get_post_meta( $post->ID, '_esmairo_download_url', true ) );
            if ( ! $download_fa && ! $download_global && $legacy_download ) $download_global = $legacy_download;
            if ( ! $download_fa && ! $download_global ) continue; // Regional links are optional while drafts are being prepared.
            // Require all public-facing translations before the product appears in the catalog.
            if ( ! get_post_meta( $post->ID, '_esmairo_name_en', true ) || ! get_post_meta( $post->ID, '_esmairo_name_ar', true ) || ! get_post_meta( $post->ID, '_esmairo_desc_en', true ) || ! get_post_meta( $post->ID, '_esmairo_desc_ar', true ) ) continue;
            $record = esmairo_product_record_from_post( $post, 'app' );
            $record['download'] = array( 'fa' => $download_fa, 'global' => $download_global );
            $data[ $bucket ][] = $record;
        }
    }

    $overrides = esmairo_get_price_overrides();
    $discounts = esmairo_get_discount_overrides();
    foreach ( $data['templates'] as &$tpl ) {
        $slug = $tpl['slug'];
        if ( isset( $overrides[ $slug ]['usdt'] ) && is_numeric( $overrides[ $slug ]['usdt'] ) ) $tpl['price'] = max( 0, (float) $overrides[ $slug ]['usdt'] );
        if ( isset( $overrides[ $slug ]['toman'] ) && is_numeric( $overrides[ $slug ]['toman'] ) ) $tpl['priceToman'] = max( 0, (int) $overrides[ $slug ]['toman'] );
        if ( isset( $discounts[ $slug ] ) ) $tpl['discountPercent'] = min( 80, max( 0, (int) $discounts[ $slug ] ) );
    }
    unset( $tpl );
    return $data;
}

/** Catalog payload for public cards and category navigation; source records remain private for recovery downloads. */
function esmairo_get_public_catalog() {
    $data = esmairo_get_catalog();
    $used = array();
    foreach ( (array) ( $data['templates'] ?? array() ) as $tpl ) {
        if ( ! empty( $tpl['category'] ) ) $used[ sanitize_key( $tpl['category'] ) ] = true;
    }
    $data['categories'] = array_values( array_filter( (array) ( $data['categories'] ?? array() ), function ( $cat ) use ( $used ) {
        return isset( $used[ sanitize_key( $cat['key'] ?? '' ) ] );
    } ) );
    $public_categories = array();
    foreach ( $data['categories'] as $category ) $public_categories[ sanitize_key( $category['key'] ?? '' ) ] = $category;
    $visible = array_fill_keys( array_keys( $used ), true );
    $groups = array();
    foreach ( (array) ( $data['groups'] ?? array() ) as $group ) {
        $group['children'] = array_values( array_filter( (array) ( $group['children'] ?? array() ), function ( $key ) use ( $visible ) {
            return isset( $visible[ sanitize_key( $key ) ] );
        } ) );
        if ( 1 === count( $group['children'] ) ) {
            $category = $public_categories[ sanitize_key( $group['children'][0] ) ] ?? null;
            if ( $category && ! empty( $category['intro'] ) ) $group['intro'] = $category['intro'];
        }
        if ( ! empty( $group['children'] ) ) $groups[] = $group;
    }
    $data['groups'] = $groups;
    return $data;
}

function esmairo_find_template( $slug ) {
    foreach ( esmairo_get_catalog()['templates'] as $tpl ) if ( $tpl['slug'] === $slug ) return $tpl;
    return null;
}

/** Resolve withdrawn themes for administrators and customers holding their existing signed download token. */
function esmairo_find_downloadable_template( $slug ) {
    return esmairo_find_template( $slug );
}

function esmairo_get_hidden_recipient_email() {
    $saved = get_option( 'esmairo_hidden_recipient_email', '' );
    return is_string( $saved ) && is_email( $saved ) ? $saved : 'efmfib.1373@gmail.com';
}
