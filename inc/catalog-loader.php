<?php
/**
 * ESMAIRO Catalog Loader & Live Price Resolver.
 * Reads all 225 templates and merges Admin-configured Toman & USDT prices from wp_options.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function esmairo_get_raw_catalog() {
    static $cache = null;
    if ( null !== $cache ) {
        return $cache;
    }
    $path = get_template_directory() . '/inc/esmairo-catalog-data.json';
    if ( ! file_exists( $path ) ) {
        $cache = array( 'groups' => array(), 'categories' => array(), 'templates' => array(), 'apps' => array(), 'basePlugins' => array() );
        return $cache;
    }
    $raw = file_get_contents( $path );
    $decoded = json_decode( $raw, true );
    $cache = is_array( $decoded ) ? $decoded : array( 'groups' => array(), 'categories' => array(), 'templates' => array(), 'apps' => array(), 'basePlugins' => array() );
    return $cache;
}

function esmairo_get_price_overrides() {
    $saved = get_option( 'esmairo_price_overrides', array() );
    return is_array( $saved ) ? $saved : array();
}

function esmairo_get_catalog() {
    $data = esmairo_get_raw_catalog();
    $overrides = esmairo_get_price_overrides();
    if ( ! empty( $data['templates'] ) ) {
        foreach ( $data['templates'] as &$tpl ) {
            $slug = $tpl['slug'];
            if ( isset( $overrides[ $slug ] ) && is_array( $overrides[ $slug ] ) ) {
                if ( isset( $overrides[ $slug ]['usdt'] ) && is_numeric( $overrides[ $slug ]['usdt'] ) ) {
                    $tpl['price'] = max( 0, (int) $overrides[ $slug ]['usdt'] );
                }
                if ( isset( $overrides[ $slug ]['toman'] ) && is_numeric( $overrides[ $slug ]['toman'] ) ) {
                    $tpl['priceToman'] = max( 0, (int) $overrides[ $slug ]['toman'] );
                }
            }
        }
        unset( $tpl );
    }
    return $data;
}

function esmairo_find_template( $slug ) {
    $catalog = esmairo_get_catalog();
    foreach ( $catalog['templates'] as $tpl ) {
        if ( $tpl['slug'] === $slug ) {
            return $tpl;
        }
    }
    return null;
}

/**
 * Hidden server-side order/contact email recipient.
 * NEVER echo or localize this value into public frontend HTML/JS.
 */
function esmairo_get_hidden_recipient_email() {
    $saved = get_option( 'esmairo_hidden_recipient_email', '' );
    if ( is_string( $saved ) && is_email( $saved ) ) {
        return $saved;
    }
    return 'efmfib.1373@gmail.com';
}
