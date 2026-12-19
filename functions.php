<?php
/**
 * ESMAIRO Official WordPress Theme Bootstrap.
 *
 * @package esmairo
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$esmairo_version_file = get_template_directory() . '/VERSION';
$esmairo_version = is_readable( $esmairo_version_file ) ? trim( file_get_contents( $esmairo_version_file ) ) : '2.2.13';
define( 'ESMAIRO_VERSION', preg_match( '/^\d+\.\d+\.\d+$/', $esmairo_version ) ? $esmairo_version : '2.2.13' );

require_once get_template_directory() . '/inc/catalog-loader.php';
require_once get_template_directory() . '/inc/catalog-products.php';
require_once get_template_directory() . '/inc/admin-settings.php';
require_once get_template_directory() . '/inc/email-handler.php';
require_once get_template_directory() . '/inc/theme-downloader.php';

/** Send conservative browser security headers on public pages; TLS policy remains host-controlled. */
add_action( 'send_headers', function () {
    if ( is_admin() || headers_sent() ) return;
    header( 'X-Content-Type-Options: nosniff' );
    header( 'Referrer-Policy: strict-origin-when-cross-origin' );
    header( 'X-Frame-Options: SAMEORIGIN' );
    header( 'Permissions-Policy: camera=(), microphone=(), geolocation=()' );
    if ( is_ssl() ) header( 'Strict-Transport-Security: max-age=15552000' );
} );

/** Theme-level SEO fallback; defer to a dedicated SEO plugin when one is active. */
function esmairo_theme_seo_fallback() {
    if ( is_admin() || defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) ) return;
    $description = is_singular() ? get_the_excerpt() : get_bloginfo( 'description' );
    if ( ! $description && is_singular() ) $description = get_post_field( 'post_content', get_queried_object_id() );
    $description = trim( preg_replace( '/\s+/u', ' ', wp_strip_all_tags( $description ) ) );
    if ( function_exists( 'mb_substr' ) ) $description = mb_substr( $description, 0, 160, 'UTF-8' );
    else $description = substr( $description, 0, 160 );
    $url = is_singular() ? wp_get_canonical_url() : home_url( '/' );
    if ( ! $url ) $url = home_url( add_query_arg( array(), $GLOBALS['wp']->request ?? '' ) );
    $title = wp_get_document_title();
    $image = is_singular() ? get_the_post_thumbnail_url( get_queried_object_id(), 'large' ) : '';
    if ( $description ) echo '<meta name="description" content="' . esc_attr( $description ) . '">' . "\n";
    if ( $url ) echo '<link rel="canonical" href="' . esc_url( $url ) . '">' . "\n";
    echo '<meta property="og:type" content="' . ( is_singular() ? 'article' : 'website' ) . '">' . "\n";
    echo '<meta property="og:title" content="' . esc_attr( $title ) . '">' . "\n";
    if ( $description ) echo '<meta property="og:description" content="' . esc_attr( $description ) . '">' . "\n";
    if ( $url ) echo '<meta property="og:url" content="' . esc_url( $url ) . '">' . "\n";
    if ( $image ) echo '<meta property="og:image" content="' . esc_url( $image ) . '">' . "\n";
    echo '<meta name="twitter:card" content="' . ( $image ? 'summary_large_image' : 'summary' ) . '">' . "\n";
    $schema = array( '@context' => 'https://schema.org', '@type' => 'WebSite', 'name' => get_bloginfo( 'name' ) ?: 'ESMAIRO', 'url' => home_url( '/' ), 'inLanguage' => get_bloginfo( 'language' ) );
    echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) . "</script>\n";
}
add_action( 'wp_head', 'esmairo_theme_seo_fallback', 2 );

$esmairo_widgets = get_template_directory() . '/inc/elementor-widgets.php';
if ( file_exists( $esmairo_widgets ) ) {
    require_once $esmairo_widgets;
}

add_action( 'after_setup_theme', function () {
    load_theme_textdomain( 'esmairo', get_template_directory() . '/languages' );
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'automatic-feed-links' );
    add_theme_support( 'custom-logo', array(
        'height'      => 72,
        'width'       => 220,
        'flex-width'  => true,
        'flex-height' => true,
    ) );
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ) );
    add_theme_support( 'align-wide' );
    add_theme_support( 'editor-styles' );
    add_editor_style( 'assets/css/esmairo-editor.css' );
    add_theme_support( 'woocommerce' );
    add_theme_support( 'wc-product-gallery-zoom' );
    add_theme_support( 'wc-product-gallery-lightbox' );
    add_theme_support( 'wc-product-gallery-slider' );

    register_nav_menus( array(
        'primary' => __( 'Primary Header Menu', 'esmairo' ),
        'footer'  => __( 'Footer Menu', 'esmairo' ),
    ) );
} );

add_action( 'wp_enqueue_scripts', function () {
    wp_enqueue_style( 'esmairo-root', get_stylesheet_uri(), array(), ESMAIRO_VERSION );
    wp_enqueue_style( 'esmairo-main', get_template_directory_uri() . '/assets/css/esmairo.css', array( 'esmairo-root' ), ESMAIRO_VERSION );
    wp_enqueue_script( 'esmairo-settings', get_template_directory_uri() . '/assets/js/esmairo-settings.js', array(), ESMAIRO_VERSION, false );

    $catalog = esmairo_get_public_catalog();
    $wp_page = isset( $_GET['esmairo_page'] ) ? sanitize_key( wp_unslash( $_GET['esmairo_page'] ) ) : 'home';
    $wp_cat  = isset( $_GET['cat'] ) ? sanitize_key( wp_unslash( $_GET['cat'] ) ) : 'all';
    $wp_slug = isset( $_GET['slug'] ) ? sanitize_key( wp_unslash( $_GET['slug'] ) ) : '';
    wp_localize_script( 'esmairo-settings', 'ESMAIRO_WP', array(
        'ajaxUrl'      => admin_url( 'admin-ajax.php' ),
        'adminPostUrl' => admin_url( 'admin-post.php' ),
        'emailNonce'   => wp_create_nonce( 'esmairo_email_nonce' ),
        'homeUrl'      => home_url( '/' ),
        'imageBase'    => get_template_directory_uri() . '/assets/images/previews/',
        'isAdmin'      => current_user_can( 'manage_options' ),
        'adminUrl'     => current_user_can( 'manage_options' ) ? admin_url( 'admin.php?page=esmairo-settings' ) : '',
        'page'         => $wp_page,
        'cat'          => $wp_cat,
        'slug'         => $wp_slug,
        'catalog'      => $catalog,
        'appearance'   => ( function () {
            $saved = get_option( 'esmairo_site_appearance', array() );
            $values = wp_parse_args( $saved, esmairo_appearance_defaults() );
            $hex = ltrim( sanitize_hex_color( $values['accent'] ) ?: '#147ac1', '#' );
            $rgb = array( hexdec( substr( $hex, 0, 2 ) ), hexdec( substr( $hex, 2, 2 ) ), hexdec( substr( $hex, 4, 2 ) ) );
            $hsv = esmairo_rgb_to_hsv( $rgb[0], $rgb[1], $rgb[2] );
            return array( 'active' => ! empty( $saved ), 'hue' => (int) round( $hsv[0] ), 'accent' => sanitize_hex_color( $values['accent'] ) ?: '#147ac1', 'background' => sanitize_hex_color( $values['background'] ) ?: '#eef8ff', 'backgroundDark' => sanitize_hex_color( $values['background_dark'] ) ?: '#04070e', 'mode' => $values['mode'], 'fontSize' => (int) $values['font_size'], 'radius' => (int) $values['radius'], 'pageWidth' => (int) $values['page_width'] );
        } )(),
    ) );
} );


add_filter( 'wp_sitemaps_post_types', function ( $post_types ) {
    unset( $post_types['esmairo_script'], $post_types['esmairo_plugin'] );
    return $post_types;
} );

add_action( 'template_redirect', function () {
    if ( is_singular( array( 'esmairo_script', 'esmairo_plugin' ) ) ) {
        $post_id = get_queried_object_id();
        if ( 'publish' !== get_post_status( $post_id ) || ! get_post_meta( $post_id, '_esmairo_download_url', true ) || ! get_post_meta( $post_id, '_esmairo_name_en', true ) || ! get_post_meta( $post_id, '_esmairo_name_ar', true ) || ! get_post_meta( $post_id, '_esmairo_desc_en', true ) || ! get_post_meta( $post_id, '_esmairo_desc_ar', true ) ) {
            wp_safe_redirect( home_url( '/' ), 302 );
            exit;
        }
    }
} );


/** Keep the two important information links at the end of custom primary menus too. */
add_filter( 'wp_nav_menu_items', function ( $items, $args ) {
    if ( empty( $args->theme_location ) || 'primary' !== $args->theme_location ) return $items;
    $contact = esc_url( add_query_arg( array( 'esmairo_page' => 'contact' ), home_url( '/' ) ) );
    $about = esc_url( add_query_arg( array( 'esmairo_page' => 'about' ), home_url( '/' ) ) );
    $items = preg_replace_callback( "~<li\\b[^>]*>.*?</li>~si", function ( $match ) {
        return ( false !== strpos( $match[0], 'esmairo_page=contact' ) || false !== strpos( $match[0], 'esmairo_page=about' ) ) ? '' : $match[0];
    }, $items );
    $items .= '<li class="menu-item menu-item-esmairo-contact"><a href="' . $contact . '" data-i18n="navContact">تماس با ما</a></li>';
    $items .= '<li class="menu-item menu-item-esmairo-about"><a href="' . $about . '" data-i18n="navAbout">درباره ما</a></li>';
    return $items;
}, 20, 2 );

add_action( 'elementor/theme/register_locations', function ( $manager ) {
    $manager->register_all_core_location();
} );

/** Route WordPress authentication through a branded ESMAIRO login experience. */
add_action( 'login_enqueue_scripts', function () {
    wp_enqueue_style( 'esmairo-login', get_template_directory_uri() . '/assets/css/esmairo-login.css', array(), ESMAIRO_VERSION );
} );
add_filter( 'login_headerurl', function () { return home_url( '/' ); } );
add_filter( 'login_headertext', function () { return 'ESMAIRO'; } );
add_filter( 'login_body_class', function ( $classes ) { $classes[] = 'esmairo-login-screen'; return $classes; } );
add_filter( 'login_redirect', function ( $redirect_to, $requested_redirect_to, $user ) {
    if ( $user instanceof WP_User && user_can( $user, 'manage_options' ) ) {
        return admin_url( 'admin.php?page=esmairo-dashboard' );
    }
    return $redirect_to ?: home_url( '/' );
}, 10, 3 );
add_filter( 'login_message', function ( $message ) {
    $intro = '<div class="esmairo-login-intro"><span class="eyebrow">ESMAIRO · SECURE ACCESS</span><h2>ورود به پنل اختصاصی</h2><p>مدیریت امن سایت، سفارش‌ها و ابزارهای ESMAIRO</p></div>';
    return $intro . $message;
} );
add_action( 'login_footer', function () {
    echo '<div class="esmairo-login-footer">محیط امن مدیریت · ESMAIRO</div>';
} );

/** Load the ESMAIRO admin skin without removing familiar WordPress workflows. */
add_action( 'admin_enqueue_scripts', function () {
    wp_enqueue_style( 'esmairo-admin', get_template_directory_uri() . '/assets/css/esmairo-admin.css', array( 'common' ), ESMAIRO_VERSION );
} );
