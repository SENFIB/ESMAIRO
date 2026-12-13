<?php
/**
 * ESMAIRO Official WordPress Theme Bootstrap.
 *
 * @package esmairo
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'ESMAIRO_VERSION', '2.1.0' );

require_once get_template_directory() . '/inc/catalog-loader.php';
require_once get_template_directory() . '/inc/admin-settings.php';
require_once get_template_directory() . '/inc/email-handler.php';
require_once get_template_directory() . '/inc/theme-downloader.php';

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

    $catalog = esmairo_get_catalog();
    $wp_page = isset( $_GET['esmairo_page'] ) ? sanitize_key( wp_unslash( $_GET['esmairo_page'] ) ) : 'home';
    $wp_cat  = isset( $_GET['cat'] ) ? sanitize_key( wp_unslash( $_GET['cat'] ) ) : 'all';
    $wp_slug = isset( $_GET['slug'] ) ? sanitize_key( wp_unslash( $_GET['slug'] ) ) : '';
    wp_localize_script( 'esmairo-settings', 'ESMAIRO_WP', array(
        'ajaxUrl'      => admin_url( 'admin-ajax.php' ),
        'adminPostUrl' => admin_url( 'admin-post.php' ),
        'emailNonce'   => wp_create_nonce( 'esmairo_email_nonce' ),
        'homeUrl'      => home_url( '/' ),
        'isAdmin'      => current_user_can( 'manage_options' ),
        'adminUrl'     => current_user_can( 'manage_options' ) ? admin_url( 'admin.php?page=esmairo-settings' ) : '',
        'page'         => $wp_page,
        'cat'          => $wp_cat,
        'slug'         => $wp_slug,
        'catalog'      => $catalog,
    ) );
} );

add_action( 'elementor/theme/register_locations', function ( $manager ) {
    $manager->register_all_core_location();
} );
