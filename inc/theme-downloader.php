<?php
/**
 * ESMAIRO In-Memory WordPress Theme Builder & Downloader for the curated catalog.
 *
 * - Never calls wp_tempnam() or touches disk/temp folders (100% immune to open_basedir & frontend errors).
 * - Uses pure-PHP ZIP 2.0 in memory (DEFLATE via gzdeflate when available, store fallback otherwise).
 * - Generates a COMPLETE, INSTALLABLE, USABLE WordPress theme per template:
 *   style.css, rtl.css, functions.php (Customizer + AJAX form + WooCommerce + Elementor),
 *   inc/elementor-widgets.php, header.php, footer.php, front-page.php (category-tailored sections),
 *   index.php, page.php, single.php, archive.php, search.php, sidebar.php, comments.php,
 *   woocommerce.php, 404.php, assets/js/theme.js, bundled IBM Plex Sans Arabic fonts, screenshot.png, readme.txt.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function esmairo_build_memory_zip( $files ) {
    $chunks   = '';
    $central  = '';
    $offset   = 0;
    $count    = 0;
    $use_z    = function_exists( 'gzdeflate' );
    $now      = getdate();
    $year     = max( 1980, (int) $now['year'] );
    $dos_time = ( ( (int) $now['hours'] ) << 11 ) | ( ( (int) $now['minutes'] ) << 5 ) | ( (int) floor( $now['seconds'] / 2 ) );
    $dos_date = ( ( $year - 1980 ) << 9 ) | ( ( (int) $now['mon'] ) << 5 ) | ( (int) $now['mday'] );

    // Guarantee explicit directory entries appear before files
    $ordered = array();
    foreach ( $files as $raw_name => $content ) {
        $clean = str_replace( '\\', '/', ltrim( (string) $raw_name, '/' ) );
        if ( '' === $clean ) {
            continue;
        }
        $parts = explode( '/', $clean );
        $acc   = '';
        $limit = count( $parts ) - 1;
        for ( $i = 0; $i < $limit; $i++ ) {
            if ( '' === $parts[ $i ] ) {
                continue;
            }
            $acc .= $parts[ $i ] . '/';
            if ( ! array_key_exists( $acc, $ordered ) ) {
                $ordered[ $acc ] = '';
            }
        }
        if ( substr( $clean, -1 ) === '/' ) {
            if ( ! array_key_exists( $clean, $ordered ) ) {
                $ordered[ $clean ] = '';
            }
        } else {
            $ordered[ $clean ] = (string) $content;
        }
    }

    foreach ( $ordered as $name => $raw_data ) {
        $is_dir  = ( substr( $name, -1 ) === '/' );
        $raw_len = strlen( $raw_data );
        $crc     = $is_dir ? 0 : ( crc32( $raw_data ) & 0xffffffff );
        $method  = 0;
        $payload = $raw_data;

        if ( ! $is_dir && $use_z && $raw_len > 64 ) {
            $deflated = @gzdeflate( $raw_data, 6 );
            if ( false !== $deflated && strlen( $deflated ) < $raw_len ) {
                $method  = 8;
                $payload = $deflated;
            }
        }

        $comp_len = strlen( $payload );
        $name_len = strlen( $name );
        $flags    = preg_match( '/[^\x20-\x7e]/', $name ) ? 0x0800 : 0x0000;
        $ext_attr = $is_dir ? ( ( 040755 << 16 ) | 0x10 ) : ( ( 0100644 << 16 ) | 0x20 );

        $local = pack(
            'VvvvvvVVVvv',
            0x04034b50,
            20,
            $flags,
            $method,
            $dos_time,
            $dos_date,
            $crc,
            $comp_len,
            $raw_len,
            $name_len,
            0
        ) . $name . $payload;

        $cd = pack(
            'VvvvvvvVVVvvvvvVV',
            0x02014b50,
            0x0314,
            20,
            $flags,
            $method,
            $dos_time,
            $dos_date,
            $crc,
            $comp_len,
            $raw_len,
            $name_len,
            0,
            0,
            0,
            0,
            $ext_attr,
            $offset
        ) . $name;

        $chunks  .= $local;
        $central .= $cd;
        $offset  += strlen( $local );
        $count++;
    }

    $end = pack( 'VvvvvVVv', 0x06054b50, 0, 0, $count, $count, strlen( $central ), $offset, 0 );
    return $chunks . $central . $end;
}

function esmairo_esc_php_str( $str ) {
    return str_replace( array( '\\', "'" ), array( '\\\\', "\\'" ), (string) $str );
}

/** Build a real, per-palette 4:3 screenshot.png for the WordPress theme browser. */
function esmairo_template_screenshot_png( $hue, $sat, $dark = false ) {
    $fallback = get_template_directory() . '/screenshot.png';
    if ( ! function_exists( 'imagecreatetruecolor' ) || ! function_exists( 'imagepng' ) ) {
        return file_exists( $fallback ) ? file_get_contents( $fallback ) : '';
    }
    if ( file_exists( $fallback ) && function_exists( 'imagecreatefromstring' ) ) {
        $source = @imagecreatefromstring( file_get_contents( $fallback ) );
        if ( $source ) {
            $im = imagecreatetruecolor( 600, 450 );
            imagecopyresampled( $im, $source, 0, 0, 0, 0, 600, 450, imagesx( $source ), imagesy( $source ) );
            $h = ( ( (int) $hue % 360 ) + 360 ) % 360;
            $accent = imagecolorallocate( $im, (int) ( 128 + 110 * cos( deg2rad( $h ) ) ), (int) ( 128 + 110 * cos( deg2rad( $h - 120 ) ) ), (int) ( 128 + 110 * cos( deg2rad( $h - 240 ) ) ) );
            imagefilledrectangle( $im, 0, 0, 7, 449, $accent );
            ob_start(); imagepng( $im ); $png = ob_get_clean();
            imagedestroy( $im ); imagedestroy( $source );
            return $png;
        }
    }
    $im = imagecreatetruecolor( 600, 450 );
    if ( ! $im ) return '';
    $h = ( ( (int) $hue % 360 ) + 360 ) % 360;
    $s = max( 0, min( 100, (int) $sat ) ) / 100;
    $l = $dark ? 0.11 : 0.94;
    $c = ( 1 - abs( 2 * $l - 1 ) ) * $s;
    $x = $c * ( 1 - abs( fmod( $h / 60, 2 ) - 1 ) );
    $m = $l - $c / 2;
    if ( $h < 60 ) { $rgb = array( $c, $x, 0 ); } elseif ( $h < 120 ) { $rgb = array( $x, $c, 0 ); } elseif ( $h < 180 ) { $rgb = array( 0, $c, $x ); } elseif ( $h < 240 ) { $rgb = array( 0, $x, $c ); } elseif ( $h < 300 ) { $rgb = array( $x, 0, $c ); } else { $rgb = array( $c, 0, $x ); }
    $bg = imagecolorallocate( $im, (int) ( ( $rgb[0] + $m ) * 255 ), (int) ( ( $rgb[1] + $m ) * 255 ), (int) ( ( $rgb[2] + $m ) * 255 ) );
    $paper = $dark ? imagecolorallocate( $im, 22, 31, 47 ) : imagecolorallocate( $im, 255, 255, 255 );
    $accent = imagecolorallocate( $im, (int) ( ( $h < 180 ? 0.1 : 0.1 ) * 255 + 0 ), (int) ( 110 + ( ( $h + 80 ) % 120 ) ), (int) ( 210 - ( $h % 65 ) ) );
    $ink = $dark ? imagecolorallocate( $im, 230, 240, 250 ) : imagecolorallocate( $im, 25, 40, 58 );
    imagefilledrectangle( $im, 0, 0, 599, 449, $bg );
    esmairo_imagefilledroundedrectangle( $im, 24, 20, 576, 74, $paper, 14 );
    imagefilledrectangle( $im, 42, 36, 72, 60, $accent );
    imagefilledrectangle( $im, 94, 42, 230, 50, $ink );
    imagefilledrectangle( $im, 490, 36, 554, 60, $accent );
    esmairo_imagefilledroundedrectangle( $im, 24, 94, 576, 266, $paper, 18 );
    esmairo_imagefilledroundedrectangle( $im, 350, 112, 550, 246, $accent, 16 );
    imagefilledrectangle( $im, 50, 126, 310, 144, $ink );
    imagefilledrectangle( $im, 50, 163, 270, 173, $accent );
    imagefilledrectangle( $im, 50, 192, 300, 200, $ink );
    imagefilledrectangle( $im, 50, 211, 250, 219, $ink );
    for ( $i = 0; $i < 3; $i++ ) {
        $left = 24 + ( $i * 187 );
        esmairo_imagefilledroundedrectangle( $im, $left, 286, $left + 168, 425, $paper, 14 );
        imagefilledrectangle( $im, $left + 14, 302, $left + 154, 355, $accent );
        imagefilledrectangle( $im, $left + 14, 372, $left + 120, 380, $ink );
        imagefilledrectangle( $im, $left + 14, 392, $left + 145, 399, $ink );
    }
    ob_start(); imagepng( $im ); $png = ob_get_clean(); imagedestroy( $im );
    return is_string( $png ) ? $png : '';
}

function esmairo_imagefilledroundedrectangle( $im, $x1, $y1, $x2, $y2, $color, $radius ) {
    if ( ! function_exists( 'imagefilledellipse' ) ) { imagefilledrectangle( $im, $x1, $y1, $x2, $y2, $color ); return; }
    imagefilledrectangle( $im, $x1 + $radius, $y1, $x2 - $radius, $y2, $color );
    imagefilledrectangle( $im, $x1, $y1 + $radius, $x2, $y2 - $radius, $color );
    imagefilledellipse( $im, $x1 + $radius, $y1 + $radius, $radius * 2, $radius * 2, $color );
    imagefilledellipse( $im, $x2 - $radius, $y1 + $radius, $radius * 2, $radius * 2, $color );
    imagefilledellipse( $im, $x1 + $radius, $y2 - $radius, $radius * 2, $radius * 2, $color );
    imagefilledellipse( $im, $x2 - $radius, $y2 - $radius, $radius * 2, $radius * 2, $color );
}

function esmairo_find_category_obj( $catalog, $cat_key ) {
    if ( ! empty( $catalog['categories'] ) ) {
        foreach ( $catalog['categories'] as $c ) {
            if ( isset( $c['key'] ) && $c['key'] === $cat_key ) {
                return $c;
            }
        }
    }
    return array(
        'key'     => $cat_key,
        'short'   => ucfirst( $cat_key ),
        'label'   => array( 'fa' => $cat_key, 'ar' => $cat_key, 'en' => $cat_key ),
        'images'  => array(),
        'plugins' => array( 'Elementor', 'WooCommerce' ),
        'content' => array(
            'hero'  => array( 'fa' => 'طراحی مدرن برای کسب‌وکار شما' ),
            'cta'   => array( 'fa' => 'شروع کنید' ),
            'items' => array(
                array( 'fa' => 'خدمات ویژه' ),
                array( 'fa' => 'مشاوره تخصصی' ),
                array( 'fa' => 'پشتیبانی سریع' ),
                array( 'fa' => 'نمونه کارها' ),
            ),
        ),
    );
}

function esmairo_render_wp_tpl_section( $kind, $section_titles, $cat, $tpl ) {
    $sec_title = isset( $section_titles[ $kind ]['fa'] ) ? $section_titles[ $kind ]['fa'] : $kind;
    $items     = ! empty( $cat['content']['items'] ) ? $cat['content']['items'] : array( array( 'fa' => 'خدمات ما' ) );
    $imgs      = ! empty( $cat['images'] ) ? $cat['images'] : array();
    $desc_fa   = isset( $tpl['desc']['fa'] ) ? $tpl['desc']['fa'] : '';
    $hero_fa   = isset( $cat['content']['hero']['fa'] ) ? $cat['content']['hero']['fa'] : $desc_fa;
    $cta_fa    = isset( $cat['content']['cta']['fa'] ) ? $cat['content']['cta']['fa'] : 'ارسال درخواست';

    $img_for = function ( $i ) use ( $imgs ) {
        if ( empty( $imgs ) ) {
            return '';
        }
        return esc_url( $imgs[ $i % count( $imgs ) ] );
    };

    if ( 'offer' === $kind ) {
        $cards = '';
        $max   = min( 3, count( $items ) );
        for ( $i = 0; $i < $max; $i++ ) {
            $im     = $img_for( $i );
            $it     = esc_html( $items[ $i ]['fa'] ?? '' );
            $pr     = number_format( ( $i + 1 ) * 180000 ) . ' تومان';
            $cards .= '<div class="esm-card" style="color:var(--esm-text)">'
                . ( $im ? '<img class="esm-card-img" style="height:110px" src="' . $im . '" alt="" loading="lazy">' : '' )
                . '<h3>' . $it . '</h3><strong class="esm-accent">' . $pr . '</strong></div>';
        }
        return '    <section id="offer" class="esm-section"><div class="esm-offer"><div>'
            . '<h2 style="margin:0">' . esc_html( $sec_title ) . '</h2>'
            . '<p style="opacity:.92;font-size:.92rem">' . esc_html( $hero_fa ) . '</p>'
            . '<div class="esm-timer" data-esm-countdown="14400"><span>04</span><span>00</span><span>00</span></div>'
            . '</div><div class="esm-grid">' . $cards . '</div></div></section>';
    }

    if ( 'carousel' === $kind ) {
        $slides = '';
        foreach ( $items as $i => $row ) {
            $im      = $img_for( $i );
            $slides .= '<article class="esm-card esm-carousel-item">'
                . ( $im ? '<img class="esm-card-img" src="' . $im . '" alt="" loading="lazy">' : '' )
                . '<h3>' . esc_html( $row['fa'] ?? '' ) . '</h3>'
                . '<p class="esm-muted" style="font-size:.85rem">' . esc_html( $desc_fa ) . '</p></article>';
        }
        return '    <section id="carousel" class="esm-section"><div class="esm-sec-head"><h2>' . esc_html( $sec_title ) . '</h2>'
            . '<div style="display:flex;gap:.4rem"><button type="button" class="esm-icon-btn" data-esm-slide="-1">‹</button><button type="button" class="esm-icon-btn" data-esm-slide="1">›</button></div></div>'
            . '<div class="esm-carousel-wrap"><div class="esm-carousel-track" data-esm-track>' . $slides . '</div></div></section>';
    }

    if ( 'menu' === $kind ) {
        $rows = '';
        foreach ( $items as $i => $row ) {
            $pr    = number_format( ( $i + 2 ) * 85000 ) . ' تومان';
            $rows .= '<div class="esm-menu-row"><strong>' . esc_html( $row['fa'] ?? '' ) . '</strong><span class="esm-accent" style="font-weight:800">' . $pr . '</span></div>';
        }
        $im = $img_for( 0 );
        return '    <section id="menu" class="esm-section"><div class="esm-sec-head"><h2>' . esc_html( $sec_title ) . '</h2></div>'
            . '<div class="esm-grid-2"><div class="esm-card">' . $rows . '</div>'
            . ( $im ? '<div class="esm-card" style="padding:0;overflow:hidden"><img src="' . $im . '" alt="" style="width:100%;height:100%;min-height:240px;object-fit:cover" loading="lazy"></div>' : '' )
            . '</div></section>';
    }

    if ( 'products' === $kind || 'latest' === $kind || 'best' === $kind ) {
        $cards = '';
        foreach ( $items as $i => $row ) {
            $im     = $img_for( $i );
            $pr     = number_format( ( $i + 2 ) * 240000 ) . ' تومان';
            $cards .= '<article class="esm-card">'
                . ( $im ? '<img class="esm-card-img" src="' . $im . '" alt="" loading="lazy">' : '' )
                . '<h3>' . esc_html( $row['fa'] ?? '' ) . '</h3>'
                . '<p class="esm-muted" style="font-size:.85rem">' . esc_html( $desc_fa ) . '</p>'
                . '<strong class="esm-accent">' . $pr . '</strong></article>';
        }
        return '    <section id="' . esc_attr( $kind ) . '" class="esm-section"><div class="esm-sec-head"><h2>' . esc_html( $sec_title ) . '</h2></div>'
            . '<?php if ( class_exists( \'WooCommerce\' ) && shortcode_exists( \'products\' ) ) : $wc_out = do_shortcode( \'[products limit="4" columns="4"]\' ); if ( false !== strpos( $wc_out, \'product\' ) ) : echo $wc_out; else : ?>'
            . '<div class="esm-grid">' . $cards . '</div><?php endif; else : ?><div class="esm-grid">' . $cards . '</div><?php endif; ?></section>';
    }

    if ( 'booking' === $kind || 'contact' === $kind ) {
        return '    <section id="' . esc_attr( $kind ) . '" class="esm-section"><div class="esm-sec-head"><h2>' . esc_html( $sec_title ) . '</h2></div>'
            . '<div class="esm-grid-2"><form class="esm-card esm-form" data-esm-ajax-form>'
            . '<input class="esm-input" type="text" name="name" required placeholder="نام و نام خانوادگی">'
            . '<input class="esm-input" type="tel" name="phone" required dir="ltr" placeholder="شماره تماس">'
            . '<textarea class="esm-input" name="note" rows="3" placeholder="توضیحات یا زمان مورد نظر..."></textarea>'
            . '<input type="text" name="website" tabindex="-1" autocomplete="off" style="position:absolute;opacity:0;height:0;width:0">'
            . '<button type="submit" class="esm-btn">' . esc_html( $cta_fa ) . '</button>'
            . '<div class="esm-form-msg" data-esm-form-msg></div></form>'
            . '<div class="esm-card"><h3>اطلاعات تماس</h3>'
            . '<p class="esm-muted">تلفن: <?php echo esc_html( get_theme_mod( \'esm_phone\', \'021-00000000\' ) ); ?></p>'
            . '<p class="esm-muted">آدرس: <?php echo esc_html( get_theme_mod( \'esm_address\', \'تهران، خیابان اصلی\' ) ); ?></p>'
            . '<p class="esm-muted">ساعات کاری: <?php echo esc_html( get_theme_mod( \'esm_hours\', \'همه‌روزه ۹ تا ۲۱\' ) ); ?></p>'
            . '</div></div></section>';
    }

    if ( 'stats' === $kind ) {
        $boxes = '';
        foreach ( $items as $i => $row ) {
            $boxes .= '<div class="esm-stat-box"><strong>' . ( ( $i + 2 ) * 140 ) . '+</strong><span class="esm-muted">' . esc_html( $row['fa'] ?? '' ) . '</span></div>';
        }
        return '    <section id="stats" class="esm-section"><div class="esm-grid">' . $boxes . '</div></section>';
    }

    if ( 'posts' === $kind ) {
        $fallback = '';
        foreach ( $items as $i => $row ) {
            $im        = $img_for( $i );
            $fallback .= '<article class="esm-card">' . ( $im ? '<img class="esm-card-img" src="' . $im . '" alt="" loading="lazy">' : '' )
                . '<h3>' . esc_html( $row['fa'] ?? '' ) . '</h3><p class="esm-muted" style="font-size:.85rem">' . esc_html( $desc_fa ) . '</p></article>';
        }
        return '    <section id="posts" class="esm-section"><div class="esm-sec-head"><h2>' . esc_html( $sec_title ) . '</h2></div><div class="esm-grid">'
            . '<?php $q = new WP_Query( array( \'posts_per_page\' => 4, \'ignore_sticky_posts\' => true ) ); if ( $q->have_posts() ) : while ( $q->have_posts() ) : $q->the_post(); ?>'
            . '<article class="esm-card"><?php if ( has_post_thumbnail() ) { the_post_thumbnail( \'medium\', array( \'class\' => \'esm-card-img\' ) ); } ?><h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3><div class="esm-muted" style="font-size:.85rem"><?php the_excerpt(); ?></div></article>'
            . '<?php endwhile; wp_reset_postdata(); else : ?>' . $fallback . '<?php endif; ?></div></section>';
    }

    $cards = '';
    foreach ( $items as $i => $row ) {
        $im     = $img_for( $i );
        $cards .= '<article class="esm-card">'
            . ( $im ? '<img class="esm-card-img" src="' . $im . '" alt="" loading="lazy">' : '' )
            . '<h3>' . esc_html( $row['fa'] ?? '' ) . '</h3>'
            . '<p class="esm-muted" style="font-size:.85rem">' . esc_html( $desc_fa ) . '</p></article>';
    }
    return '    <section id="' . esc_attr( $kind ) . '" class="esm-section"><div class="esm-sec-head"><h2>' . esc_html( $sec_title ) . '</h2></div><div class="esm-grid">' . $cards . '</div></section>';
}

function esmairo_build_single_template_files( $tpl ) {
    $catalog  = esmairo_get_catalog();
    $cat      = esmairo_find_category_obj( $catalog, $tpl['category'] ?? '' );
    if ( ! empty( $tpl['features']['fa'] ) && is_array( $tpl['features']['fa'] ) ) {
        $cat['content']['items'] = $tpl['features']['fa'];
    }
    $titles   = ! empty( $catalog['sectionTitles'] ) ? $catalog['sectionTitles'] : array();
    $slug     = sanitize_key( $tpl['slug'] );
    $root     = 'esmairo-' . $slug;
    $hue      = (int) ( $tpl['hue'] ?? 210 );
    $hue2     = ( $hue + 28 ) % 360;
    $sat      = (int) ( $tpl['sat'] ?? 65 );
    $sat2     = min( 88, $sat + 10 );
    $deep     = ( ( $tpl['tone'] ?? 'light' ) === 'deep' );
    $name_en  = (string) ( $tpl['name'] ?? $root );
    $name_fa  = (string) ( $tpl['localizedName']['fa'] ?? $name_en );
    $var_fa   = (string) ( $tpl['variant']['fa'] ?? $name_fa );
    $desc_en  = str_replace( array( "\r", "\n" ), ' ', (string) ( $tpl['desc']['en'] ?? $name_en ) );
    $desc_fa  = (string) ( $tpl['desc']['fa'] ?? $name_fa );
    $hero_fa  = (string) ( $desc_fa ?: ( $cat['content']['hero']['fa'] ?? $name_fa ) );
    $cta_fa   = (string) ( $cat['content']['cta']['fa'] ?? 'شروع کنید' );
    $cat_fa   = (string) ( $cat['label']['fa'] ?? '' );
    $hero_img = ! empty( $tpl['previewImage'] ) ? esc_url( $tpl['previewImage'] ) : ( ! empty( $cat['images'][0] ) ? esc_url( $cat['images'][0] ) : '' );
    $sections = ! empty( $tpl['sections'] ) && is_array( $tpl['sections'] ) ? $tpl['sections'] : array( 'services', 'contact' );
    $first_ch = function_exists( 'mb_substr' ) ? mb_substr( $var_fa, 0, 1, 'UTF-8' ) : 'E';

    $bg_val     = $deep ? "hsl({$hue} 32% 7%)" : "hsl({$hue} 42% 97%)";
    $card_val   = $deep ? "hsl({$hue} 26% 12%)" : '#ffffff';
    $text_val   = $deep ? "hsl({$hue} 22% 94%)" : "hsl({$hue} 30% 13%)";
    $muted_val  = $deep ? "hsl({$hue} 14% 68%)" : "hsl({$hue} 14% 44%)";
    $accent_val = "hsl({$hue} {$sat}% " . ( $deep ? '62%' : '46%' ) . ')';
    $acc2_val   = "hsl({$hue2} {$sat2}% " . ( $deep ? '52%' : '56%' ) . ')';
    $soft_val   = "hsl({$hue} {$sat}% " . ( $deep ? '62% / 0.16' : '48% / 0.10' ) . ')';
    $line_val   = $deep ? "hsl({$hue} 20% 22%)" : "hsl({$hue} 25% 88%)";
    $theme_version = defined( 'ESMAIRO_VERSION' ) && preg_match( '/^\d+\.\d+\.\d+$/', ESMAIRO_VERSION ) ? ESMAIRO_VERSION : '2.2.12';

    $style_css = <<<CSS
/*
Theme Name: ESMAIRO | {$name_en}
Theme URI: https://esmairo.com
Author: ESMAIRO
Author URI: https://esmairo.com
Description: {$desc_en}
Version: {$theme_version}
Requires at least: 6.0
Tested up to: 6.8
Requires PHP: 7.4
License: GNU General Public License v2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
Text Domain: {$root}
Tags: rtl-language-support, translation-ready, custom-colors, custom-logo, e-commerce, full-width-template
*/

@font-face{font-family:"Estedad";src:url("./assets/fonts/estedad-arabic-variable.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap;unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF}
@font-face{font-family:"Estedad";src:url("./assets/fonts/estedad-latin-variable.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}

:root{--esm-bg:{$bg_val};--esm-card:{$card_val};--esm-text:{$text_val};--esm-muted:{$muted_val};--esm-accent:{$accent_val};--esm-accent-2:{$acc2_val};--esm-soft:{$soft_val};--esm-line:{$line_val};--esm-radius:18px;--esm-max:1180px}
html.esm-dark{--esm-bg:hsl({$hue} 32% 7%);--esm-card:hsl({$hue} 26% 12%);--esm-text:hsl({$hue} 22% 94%);--esm-muted:hsl({$hue} 14% 68%);--esm-accent:hsl({$hue} {$sat}% 62%);--esm-soft:hsl({$hue} {$sat}% 62% / 0.16);--esm-line:hsl({$hue} 20% 22%)}
html.esm-light{--esm-bg:hsl({$hue} 42% 97%);--esm-card:#ffffff;--esm-text:hsl({$hue} 30% 13%);--esm-muted:hsl({$hue} 14% 44%);--esm-accent:hsl({$hue} {$sat}% 46%);--esm-soft:hsl({$hue} {$sat}% 48% / 0.10);--esm-line:hsl({$hue} 25% 88%)}
*,*::before,*::after{box-sizing:border-box}
html{overflow-x:clip;scroll-behavior:smooth}
button,input,select,textarea{font-family:inherit}
body{margin:0;background:var(--esm-bg);color:var(--esm-text);font-family:"Estedad",system-ui,-apple-system,sans-serif;line-height:1.8;overflow-x:clip}
a{color:inherit;text-decoration:none}
img{max-width:100%;height:auto;display:block}
.esm-wrap{width:min(var(--esm-max),calc(100% - 2rem));margin-inline:auto}
.esm-header{position:sticky;top:0;z-index:60;background:color-mix(in srgb,var(--esm-card) 86%,transparent);backdrop-filter:blur(16px);border-bottom:1px solid var(--esm-line)}
.esm-header-inner{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding-block:.85rem}
.esm-brand{display:inline-flex;align-items:center;gap:.65rem;font-size:1.05rem;font-weight:800}
.esm-brand-mark{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,var(--esm-accent),var(--esm-accent-2));color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:900}
.esm-nav ul{display:flex;flex-wrap:wrap;gap:1.1rem;list-style:none;margin:0;padding:0;font-size:.92rem;font-weight:600}
.esm-nav a:hover{color:var(--esm-accent)}
.esm-header-tools{display:flex;align-items:center;gap:.5rem}
.esm-menu-btn{display:none}
.esm-btn{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;padding:.65rem 1.25rem;border-radius:12px;background:linear-gradient(135deg,var(--esm-accent),var(--esm-accent-2));color:#fff;font-weight:700;font-size:.9rem;border:0;cursor:pointer;white-space:nowrap}
.esm-btn-ghost{background:transparent;color:var(--esm-text);border:1px solid var(--esm-line)}
.esm-icon-btn{width:38px;height:38px;padding:0;border-radius:10px;border:1px solid var(--esm-line);background:var(--esm-card);color:var(--esm-text);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.esm-main{padding-block:2rem 3.5rem;min-height:62vh}
.esm-hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:2rem;align-items:center;padding:2.25rem;background:var(--esm-card);border:1px solid var(--esm-line);border-radius:24px;box-shadow:0 24px 54px -28px rgb(0 0 0 / 0.2)}
.esm-hero h1{margin:.6rem 0;font-size:clamp(1.75rem,3.3vw,2.65rem);line-height:1.3;font-weight:800}
.esm-hero-img{width:100%;height:310px;object-fit:cover;border-radius:18px}
.esm-tag{display:inline-block;padding:.25rem .8rem;border-radius:999px;background:var(--esm-soft);color:var(--esm-accent);font-size:.78rem;font-weight:700}
.esm-muted{color:var(--esm-muted)}
.esm-accent{color:var(--esm-accent)}
.esm-actions{display:flex;flex-wrap:wrap;gap:.7rem;margin-top:1.25rem}
.esm-section{margin-top:3rem;scroll-margin-top:5rem}
.esm-sec-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:.75rem;margin-bottom:1.25rem}
.esm-sec-head h2{margin:0;font-size:1.45rem;font-weight:800}
.esm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.15rem}
.esm-grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.25rem}
.esm-card{background:var(--esm-card);border:1px solid var(--esm-line);border-radius:var(--esm-radius);padding:1.35rem}
.esm-card-img{width:100%;height:170px;object-fit:cover;border-radius:12px;margin-bottom:.9rem}
.esm-card h3{margin:0 0 .4rem;font-size:1.05rem;font-weight:700}
.esm-offer{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.5rem;align-items:center;padding:1.75rem;border-radius:22px;background:linear-gradient(125deg,var(--esm-accent),var(--esm-accent-2));color:#fff}
.esm-timer{display:inline-flex;gap:.5rem;margin-top:.75rem;direction:ltr}
.esm-timer span{background:rgb(0 0 0 / 0.25);padding:.45rem .7rem;border-radius:10px;font-weight:800}
.esm-carousel-track{display:flex;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:.35rem}
.esm-carousel-track::-webkit-scrollbar{display:none}
.esm-carousel-item{flex:0 0 265px;scroll-snap-align:start}
.esm-menu-row{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:.75rem 0;border-bottom:1px dashed var(--esm-line)}
.esm-menu-row:last-child{border-bottom:0}
.esm-form{display:grid;gap:.85rem}
.esm-input{width:100%;padding:.7rem .9rem;border-radius:12px;border:1px solid var(--esm-line);background:var(--esm-bg);color:var(--esm-text);font-size:.92rem}
.esm-form-msg{padding:.65rem .9rem;border-radius:10px;font-size:.85rem;font-weight:700;display:none}
.esm-form-msg.ok{display:block;background:rgb(16 185 129 / 0.16);color:#059669}
.esm-form-msg.err{display:block;background:rgb(239 68 68 / 0.16);color:#dc2626}
.esm-stat-box{background:var(--esm-soft);border-radius:var(--esm-radius);padding:1.25rem;text-align:center}
.esm-stat-box strong{display:block;font-size:1.7rem;color:var(--esm-accent);font-weight:800}
.woocommerce ul.products li.product{background:var(--esm-card);border:1px solid var(--esm-line);border-radius:var(--esm-radius);padding:1rem}
.woocommerce a.button,.woocommerce button.button{background:var(--esm-accent)!important;color:#fff!important;border-radius:10px!important}
.esm-footer{border-top:1px solid var(--esm-line);background:var(--esm-card);margin-top:3rem;padding-block:2.25rem 1.5rem}
.esm-footer-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem}
.esm-footer-copy{text-align:center;margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--esm-line);font-size:.82rem;color:var(--esm-muted)}
.esm-mobile-nav{display:none;padding:1rem;border-top:1px solid var(--esm-line);background:var(--esm-card)}
.esm-mobile-nav.open{display:block}
.esm-mobile-nav ul{list-style:none;margin:0;padding:0;display:grid;gap:.6rem;font-weight:600}
@media(max-width:860px){.esm-nav{display:none}.esm-menu-btn{display:inline-flex}.esm-hero{padding:1.35rem}.esm-hero-img{height:220px}}
CSS;

    $v_esc    = esmairo_esc_php_str( $var_fa );
    $h_esc    = esmairo_esc_php_str( $hero_fa );
    $c_esc    = esmairo_esc_php_str( $cta_fa );
    $d_esc    = esmairo_esc_php_str( $desc_fa );
    $n_esc    = esmairo_esc_php_str( $name_fa );
    $fc_esc   = esmairo_esc_php_str( $first_ch );
    $first_s  = sanitize_key( isset( $sections[0] ) ? $sections[0] : 'contact' );
    $first_st = esmairo_esc_php_str( isset( $titles[ $first_s ]['fa'] ) ? $titles[ $first_s ]['fa'] : 'خدمات' );

    $functions_php = "<?php\n"
        . "if ( ! defined( 'ABSPATH' ) ) { exit; }\n"
        . "define( 'ESMAIRO_THEME_VERSION', '{$theme_version}' );\n"
        . "add_action( 'after_setup_theme', function () {\n"
        . "    load_theme_textdomain( '{$root}', get_template_directory() . '/languages' );\n"
        . "    add_theme_support( 'title-tag' );\n"
        . "    add_theme_support( 'post-thumbnails' );\n"
        . "    add_theme_support( 'automatic-feed-links' );\n"
        . "    add_theme_support( 'align-wide' );\n"
        . "    add_theme_support( 'custom-logo', array( 'height' => 72, 'width' => 220, 'flex-width' => true, 'flex-height' => true ) );\n"
        . "    add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );\n"
        . "    add_theme_support( 'woocommerce' );\n"
        . "    add_theme_support( 'wc-product-gallery-zoom' );\n"
        . "    add_theme_support( 'wc-product-gallery-lightbox' );\n"
        . "    add_theme_support( 'wc-product-gallery-slider' );\n"
        . "    register_nav_menus( array( 'primary' => 'منوی اصلی', 'footer' => 'منوی فوتر' ) );\n"
        . "} );\n"
        . "add_action( 'widgets_init', function () {\n"
        . "    register_sidebar( array( 'name' => 'نوار کناری', 'id' => 'sidebar-1', 'before_widget' => '<section class=\"esm-card\" style=\"margin-bottom:1rem\">', 'after_widget' => '</section>', 'before_title' => '<h3>', 'after_title' => '</h3>' ) );\n"
        . "} );\n"
        . "add_action( 'wp_enqueue_scripts', function () {\n"
        . "    if ( 'template' === get_theme_mod( 'esm_visual_mode', 'template' ) ) { wp_enqueue_style( '{$root}-style', get_stylesheet_uri(), array(), ESMAIRO_THEME_VERSION ); }\n"
        . "    wp_enqueue_script( '{$root}-js', get_template_directory_uri() . '/assets/js/theme.js', array(), ESMAIRO_THEME_VERSION, true );\n"
        . "    wp_localize_script( '{$root}-js', 'ESMAIRO_TPL', array( 'ajaxUrl' => admin_url( 'admin-ajax.php' ), 'nonce' => wp_create_nonce( 'esm_tpl_form' ) ) );\n"
        . "} );\n"
        . "add_action( 'customize_register', function ( \$wp_customize ) {\n"
        . "    \$wp_customize->add_section( 'esm_brand_options', array( 'title' => 'تنظیمات قالب ESMAIRO', 'priority' => 25 ) );\n"
        . "    \$fields = array(\n"
        . "        'esm_hero_title'    => array( 'عنوان اصلی', '{$v_esc}' ),\n"
        . "        'esm_hero_subtitle' => array( 'توضیح زیر عنوان', '{$h_esc}' ),\n"
        . "        'esm_hero_cta'      => array( 'متن دکمه اصلی', '{$c_esc}' ),\n"
        . "        'esm_phone'         => array( 'شماره تماس', '021-00000000' ),\n"
        . "        'esm_address'       => array( 'آدرس', 'تهران، خیابان اصلی' ),\n"
        . "        'esm_hours'         => array( 'ساعات کاری', 'همه‌روزه ۹ تا ۲۱' ),\n"
        . "    );\n"
        . "    foreach ( \$fields as \$id => \$meta ) {\n"
        . "        \$wp_customize->add_setting( \$id, array( 'default' => \$meta[1], 'sanitize_callback' => 'sanitize_text_field' ) );\n"
        . "        \$wp_customize->add_control( \$id, array( 'label' => \$meta[0], 'section' => 'esm_brand_options', 'type' => 'text' ) );\n"
        . "    }\n"
        . "    \$wp_customize->add_setting( 'esm_visual_mode', array( 'default' => 'template', 'sanitize_callback' => function ( \$value ) { return in_array( \$value, array( 'template', 'current' ), true ) ? \$value : 'template'; } ) );\n"
        . "    \$wp_customize->add_control( 'esm_visual_mode', array( 'label' => 'ظاهر سایت', 'description' => 'برای حفظ سبک فعلی وردپرس، استایل اختصاصی این قالب را خاموش کنید؛ برای ظاهر قالب محصول، حالت قالب را انتخاب کنید.', 'section' => 'esm_brand_options', 'type' => 'select', 'choices' => array( 'current' => 'حفظ ظاهر فعلی وردپرس', 'template' => 'استفاده از ظاهر قالب نصب‌شده' ) ) );\n"
        . "} );\n"
        . "function esm_tpl_handle_form() {\n"
        . "    check_ajax_referer( 'esm_tpl_form', 'nonce' );\n"
        . "    if ( ! empty( \$_POST['website'] ) ) { wp_send_json_success( array( 'message' => 'درخواست ثبت شد.' ) ); }\n"
        . "    \$name  = isset( \$_POST['name'] ) ? sanitize_text_field( wp_unslash( \$_POST['name'] ) ) : '';\n"
        . "    \$phone = isset( \$_POST['phone'] ) ? sanitize_text_field( wp_unslash( \$_POST['phone'] ) ) : '';\n"
        . "    \$note  = isset( \$_POST['note'] ) ? sanitize_textarea_field( wp_unslash( \$_POST['note'] ) ) : '';\n"
        . "    if ( '' === \$name || '' === \$phone ) { wp_send_json_error( array( 'message' => 'لطفاً نام و شماره تماس را وارد کنید.' ), 422 ); }\n"
        . "    wp_mail( get_option( 'admin_email' ), '[' . get_bloginfo( 'name' ) . '] درخواست جدید از ' . \$name, 'نام: ' . \$name . \"\\nتلفن: \" . \$phone . \"\\nتوضیحات:\\n\" . \$note );\n"
        . "    wp_send_json_success( array( 'message' => 'درخواست شما با موفقیت ارسال شد.' ) );\n"
        . "}\n"
        . "add_action( 'wp_ajax_esm_tpl_form', 'esm_tpl_handle_form' );\n"
        . "add_action( 'wp_ajax_nopriv_esm_tpl_form', 'esm_tpl_handle_form' );\n"
        . "add_action( 'elementor/theme/register_locations', function ( \$m ) { \$m->register_all_core_location(); } );\n"
        . "if ( file_exists( get_template_directory() . '/inc/elementor-widgets.php' ) ) { require_once get_template_directory() . '/inc/elementor-widgets.php'; }\n";

    $elementor_php = "<?php\nif ( ! defined( 'ABSPATH' ) ) { exit; }\n"
        . "add_action( 'elementor/elements/categories_registered', function ( \$m ) { \$m->add_category( 'esmairo', array( 'title' => 'ESMAIRO', 'icon' => 'fa fa-plug' ) ); } );\n"
        . "add_action( 'elementor/widgets/register', function ( \$wm ) {\n"
        . "    if ( ! class_exists( '\\\\Elementor\\\\Widget_Base' ) ) { return; }\n"
        . "    class Esmairo_Tpl_Hero extends \\Elementor\\Widget_Base {\n"
        . "        public function get_name() { return 'esmairo_tpl_hero'; }\n"
        . "        public function get_title() { return 'هیرو اختصاصی ESMAIRO'; }\n"
        . "        public function get_icon() { return 'eicon-banner'; }\n"
        . "        public function get_categories() { return array( 'esmairo' ); }\n"
        . "        protected function register_controls() {\n"
        . "            \$this->start_controls_section( 'c', array( 'label' => 'محتوا' ) );\n"
        . "            \$this->add_control( 'title', array( 'label' => 'عنوان', 'type' => \\Elementor\\Controls_Manager::TEXT, 'default' => '{$v_esc}' ) );\n"
        . "            \$this->add_control( 'subtitle', array( 'label' => 'توضیح', 'type' => \\Elementor\\Controls_Manager::TEXTAREA, 'default' => '{$d_esc}' ) );\n"
        . "            \$this->add_control( 'btn', array( 'label' => 'دکمه', 'type' => \\Elementor\\Controls_Manager::TEXT, 'default' => '{$c_esc}' ) );\n"
        . "            \$this->end_controls_section();\n"
        . "        }\n"
        . "        protected function render() {\n"
        . "            \$s = \$this->get_settings_for_display();\n"
        . "            echo '<section class=\"esm-hero\"><div><h1>' . esc_html( \$s['title'] ) . '</h1><p class=\"esm-muted\">' . esc_html( \$s['subtitle'] ) . '</p><div class=\"esm-actions\"><a class=\"esm-btn\" href=\"#contact\">' . esc_html( \$s['btn'] ) . '</a></div></div></section>';\n"
        . "        }\n"
        . "    }\n"
        . "    \$wm->register( new Esmairo_Tpl_Hero() );\n"
        . "} );\n";

    $header_php = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ?>\n<!DOCTYPE html>\n<html <?php language_attributes(); ?>>\n<head>\n<meta charset=\"<?php bloginfo( 'charset' ); ?>\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<?php wp_head(); ?>\n</head>\n<body <?php body_class(); ?>>\n<?php wp_body_open(); ?>\n"
        . "<?php if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'header' ) ) : ?>\n"
        . "<header class=\"esm-header\"><div class=\"esm-wrap esm-header-inner\">"
        . "<a class=\"esm-brand\" href=\"<?php echo esc_url( home_url( '/' ) ); ?>\"><?php if ( has_custom_logo() ) : the_custom_logo(); else : ?><span class=\"esm-brand-mark\">{$fc_esc}</span><span><?php bloginfo( 'name' ); ?></span><?php endif; ?></a>"
        . "<nav class=\"esm-nav\"><?php if ( has_nav_menu( 'primary' ) ) { wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false ) ); } else { echo '<ul><li><a href=\"' . esc_url( home_url( '/' ) ) . '\">خانه</a></li><li><a href=\"#{$first_s}\">{$first_st}</a></li><li><a href=\"#contact\">تماس با ما</a></li></ul>'; } ?></nav>"
        . "<div class=\"esm-header-tools\"><button type=\"button\" class=\"esm-icon-btn\" data-esm-theme-toggle aria-label=\"Theme\">◐</button><?php if ( function_exists( 'wc_get_cart_url' ) ) : ?><a class=\"esm-icon-btn\" href=\"<?php echo esc_url( wc_get_cart_url() ); ?>\" aria-label=\"Cart\">🛍</a><?php endif; ?><button type=\"button\" class=\"esm-icon-btn esm-menu-btn\" data-esm-mobile-toggle aria-label=\"Menu\">☰</button></div>"
        . "</div><div class=\"esm-mobile-nav\" data-esm-mobile-nav><div class=\"esm-wrap\"><?php if ( has_nav_menu( 'primary' ) ) { wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false ) ); } else { echo '<ul><li><a href=\"' . esc_url( home_url( '/' ) ) . '\">خانه</a></li><li><a href=\"#contact\">تماس با ما</a></li></ul>'; } ?></div></div></header>\n<?php endif; ?>\n";

    $footer_php = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ?>\n<?php if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'footer' ) ) : ?>\n"
        . "<footer class=\"esm-footer\"><div class=\"esm-wrap\"><div class=\"esm-footer-grid\">"
        . "<div><strong><?php bloginfo( 'name' ); ?></strong><p class=\"esm-muted\" style=\"font-size:.88rem\"><?php bloginfo( 'description' ); ?></p></div>"
        . "<div><strong>دسترسی سریع</strong><?php wp_nav_menu( array( 'theme_location' => 'footer', 'container' => false, 'fallback_cb' => false ) ); ?></div>"
        . "<div><strong>اطلاعات تماس</strong><p class=\"esm-muted\" style=\"font-size:.86rem;margin:.35rem 0\">تلفن: <?php echo esc_html( get_theme_mod( 'esm_phone', '021-00000000' ) ); ?></p><p class=\"esm-muted\" style=\"font-size:.86rem;margin:.35rem 0\">آدرس: <?php echo esc_html( get_theme_mod( 'esm_address', 'تهران، خیابان اصلی' ) ); ?></p><p class=\"esm-muted\" style=\"font-size:.86rem;margin:.35rem 0\">ساعات کاری: <?php echo esc_html( get_theme_mod( 'esm_hours', 'همه‌روزه ۹ تا ۲۱' ) ); ?></p></div>"
        . "</div><p class=\"esm-footer-copy\">&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> ESMAIRO</p></div></footer>\n<?php endif; ?>\n<?php wp_footer(); ?>\n</body></html>\n";

    $sections_markup = '';
    foreach ( $sections as $kind ) {
        $sections_markup .= esmairo_render_wp_tpl_section( $kind, $titles, $cat, $tpl ) . "\n";
    }

    $front_page_php = "<?php\nif ( ! defined( 'ABSPATH' ) ) { exit; }\nget_header();\n\$has_custom = false;\nif ( is_page() && have_posts() ) { the_post(); if ( '' !== trim( get_the_content() ) ) { \$has_custom = true; } }\n?>\n"
        . "<main class=\"esm-main\"><div class=\"esm-wrap\"><?php if ( \$has_custom ) : ?><article <?php post_class(); ?>><?php the_content(); ?></article><?php else : ?>\n"
        . "<section class=\"esm-hero\"><div><span class=\"esm-tag\">" . esc_html( $cat_fa ) . "</span>"
        . "<h1><?php echo esc_html( get_theme_mod( 'esm_hero_title', '{$v_esc}' ) ); ?></h1>"
        . "<p class=\"esm-muted\"><?php echo esc_html( get_theme_mod( 'esm_hero_subtitle', '{$h_esc}' ) ); ?></p>"
        . "<div class=\"esm-actions\"><a class=\"esm-btn\" href=\"#contact\"><?php echo esc_html( get_theme_mod( 'esm_hero_cta', '{$c_esc}' ) ); ?></a><a class=\"esm-btn esm-btn-ghost\" href=\"#" . esc_attr( $first_s ) . "\">" . esc_html( $first_st ) . "</a></div></div>"
        . ( $hero_img ? '<img class="esm-hero-img" src="' . $hero_img . '" alt="">' : '' )
        . "</section>\n" . $sections_markup
        . "<?php endif; ?></div></main>\n<?php get_footer(); ?>\n";

    $index_php = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?><main class=\"esm-main\"><div class=\"esm-wrap\"><div class=\"esm-grid\"><?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?><article <?php post_class( 'esm-card' ); ?>><?php if ( has_post_thumbnail() ) { the_post_thumbnail( 'medium', array( 'class' => 'esm-card-img' ) ); } ?><h2><a href=\"<?php the_permalink(); ?>\"><?php the_title(); ?></a></h2><div class=\"esm-muted\"><?php the_excerpt(); ?></div></article><?php endwhile; else : ?><p class=\"esm-muted\">محتوایی یافت نشد.</p><?php endif; ?></div><div style=\"margin-top:1.5rem\"><?php the_posts_pagination(); ?></div></div></main><?php get_footer(); ?>";
    $page_php  = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?><main class=\"esm-main\"><div class=\"esm-wrap\"><?php while ( have_posts() ) : the_post(); ?><article <?php post_class(); ?>><?php the_content(); ?></article><?php endwhile; ?></div></main><?php get_footer(); ?>";
    $single_php = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?><main class=\"esm-main\"><div class=\"esm-wrap\"><?php while ( have_posts() ) : the_post(); ?><article <?php post_class( 'esm-card' ); ?>><?php if ( has_post_thumbnail() ) { the_post_thumbnail( 'large', array( 'class' => 'esm-hero-img', 'style' => 'margin-bottom:1.25rem' ) ); } ?><h1><?php the_title(); ?></h1><div><?php the_content(); ?></div></article><?php if ( comments_open() || get_comments_number() ) { comments_template(); } endwhile; ?></div></main><?php get_footer(); ?>";
    $archive_php = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?><main class=\"esm-main\"><div class=\"esm-wrap\"><div class=\"esm-card\" style=\"margin-bottom:1.5rem\"><h1><?php the_archive_title(); ?></h1><div class=\"esm-muted\"><?php the_archive_description(); ?></div></div><div class=\"esm-grid\"><?php while ( have_posts() ) : the_post(); ?><article <?php post_class( 'esm-card' ); ?>><h3><a href=\"<?php the_permalink(); ?>\"><?php the_title(); ?></a></h3><div class=\"esm-muted\"><?php the_excerpt(); ?></div></article><?php endwhile; ?></div></div></main><?php get_footer(); ?>";
    $search_php = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?><main class=\"esm-main\"><div class=\"esm-wrap\"><div class=\"esm-card\" style=\"margin-bottom:1.5rem\"><h1>نتایج جستجو: <?php echo esc_html( get_search_query() ); ?></h1><?php get_search_form(); ?></div><div class=\"esm-grid\"><?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?><article <?php post_class( 'esm-card' ); ?>><h3><a href=\"<?php the_permalink(); ?>\"><?php the_title(); ?></a></h3><div class=\"esm-muted\"><?php the_excerpt(); ?></div></article><?php endwhile; else : ?><p class=\"esm-muted\">نتیجه‌ای پیدا نشد.</p><?php endif; ?></div></div></main><?php get_footer(); ?>";
    $wc_php = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?><main class=\"esm-main\"><div class=\"esm-wrap esm-card\"><?php if ( function_exists( 'woocommerce_content' ) ) { woocommerce_content(); } ?></div></main><?php get_footer(); ?>";
    $sidebar_php = "<?php if ( ! defined( 'ABSPATH' ) || ! is_active_sidebar( 'sidebar-1' ) ) { return; } ?><aside class=\"esm-sidebar\"><?php dynamic_sidebar( 'sidebar-1' ); ?></aside>";
    $comments_php = "<?php if ( post_password_required() ) { return; } ?><section class=\"esm-card\" style=\"margin-top:1.5rem\"><?php if ( have_comments() ) : ?><h3><?php comments_number(); ?></h3><ol><?php wp_list_comments(); ?></ol><?php endif; comment_form(); ?></section>";
    $nf_php = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?><main class=\"esm-main\"><div class=\"esm-wrap\"><div class=\"esm-card\" style=\"text-align:center;padding:3rem 1.5rem\"><h1>404</h1><p class=\"esm-muted\">صفحه مورد نظر پیدا نشد.</p><a class=\"esm-btn\" href=\"<?php echo esc_url( home_url( '/' ) ); ?>\">خانه</a></div></div></main><?php get_footer(); ?>";

    $theme_js = <<<JS
(function(){
  var k='esmairo-theme-{$slug}',r=document.documentElement;
  function ap(m){r.classList.toggle('esm-dark',m==='dark');r.classList.toggle('esm-light',m==='light');}
  try{var sv=localStorage.getItem(k);if(sv==='dark'||sv==='light')ap(sv);}catch(e){}
  document.addEventListener('click',function(e){
    var t=e.target;if(!t||!t.closest)return;
    if(t.closest('[data-esm-theme-toggle]')){var n=r.classList.contains('esm-dark')?'light':'dark';ap(n);try{localStorage.setItem(k,n);}catch(er){}}
    else if(t.closest('[data-esm-mobile-toggle]')){var nv=document.querySelector('[data-esm-mobile-nav]');if(nv)nv.classList.toggle('open');}
    else{var sb=t.closest('[data-esm-slide]');if(sb){var tr=document.querySelector('[data-esm-track]');if(tr)tr.scrollBy({left:(Number(sb.getAttribute('data-esm-slide'))||1)*280,behavior:'smooth'});}}
  });
  document.querySelectorAll('[data-esm-countdown]').forEach(function(el){
    var l=Number(el.getAttribute('data-esm-countdown'))||14400;
    function tk(){var h=Math.floor(l/3600),m=Math.floor((l%3600)/60),s=l%60,sp=el.querySelectorAll('span');if(sp.length===3){sp[0].textContent=String(h).padStart(2,'0');sp[1].textContent=String(m).padStart(2,'0');sp[2].textContent=String(s).padStart(2,'0');}if(l>0)l--;}
    tk();setInterval(tk,1000);
  });
  document.querySelectorAll('[data-esm-ajax-form]').forEach(function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();var cfg=window.ESMAIRO_TPL||{},msg=form.querySelector('[data-esm-form-msg]'),fd=new FormData(form);
      fd.append('action','esm_tpl_form');fd.append('nonce',cfg.nonce||'');
      fetch(cfg.ajaxUrl||'/wp-admin/admin-ajax.php',{method:'POST',body:fd,credentials:'same-origin'})
        .then(function(r){return r.json();})
        .then(function(res){if(msg){msg.className='esm-form-msg '+(res&&res.success?'ok':'err');msg.textContent=(res&&res.data&&res.data.message)||'ثبت شد.';}if(res&&res.success)form.reset();})
        .catch(function(){if(msg){msg.className='esm-form-msg err';msg.textContent='خطا در ارسال.';}});
    });
  });
})();
JS;

    $files = array(
        "{$root}/style.css"                 => $style_css,
        "{$root}/rtl.css"                   => "html[dir=rtl] body{direction:rtl;unicode-bidi:embed;text-align:right;}html[dir=ltr] body{direction:ltr;unicode-bidi:normal;text-align:left;}\n",
        "{$root}/functions.php"             => $functions_php,
        "{$root}/inc/elementor-widgets.php" => $elementor_php,
        "{$root}/header.php"                => $header_php,
        "{$root}/footer.php"                => $footer_php,
        "{$root}/front-page.php"            => $front_page_php,
        "{$root}/index.php"                 => $index_php,
        "{$root}/page.php"                  => $page_php,
        "{$root}/single.php"                => $single_php,
        "{$root}/archive.php"               => $archive_php,
        "{$root}/search.php"                => $search_php,
        "{$root}/sidebar.php"               => $sidebar_php,
        "{$root}/comments.php"              => $comments_php,
        "{$root}/woocommerce.php"           => $wc_php,
        "{$root}/404.php"                   => $nf_php,
        "{$root}/assets/js/theme.js"        => $theme_js,
        "{$root}/readme.txt"                => "{$name_en} ({$name_fa})\nUpload directly in WordPress > Appearance > Themes > Add New > Upload Theme.\nCustomize texts/phone/address in Appearance > Customize > تنظیمات قالب ESMAIRO.\n",
    );

    // WordPress requires a screenshot.png at the theme archive root to show the card in Appearance > Themes.
    $files["{$root}/screenshot.png"] = esmairo_template_screenshot_png( $hue, $sat, $deep );

    // Bundle the self-hosted Estedad variable fonts into every downloaded theme.
    $font_dir = get_template_directory() . '/assets/fonts/';
    foreach ( array( 'estedad-arabic-variable.woff2', 'estedad-latin-variable.woff2' ) as $f ) {
        if ( file_exists( $font_dir . $f ) ) {
            $bin = @file_get_contents( $font_dir . $f );
            if ( false !== $bin ) {
                $files["{$root}/assets/fonts/{$f}"] = $bin;
            }
        }
    }

    return $files;
}

function esmairo_stream_template_zip( $slug ) {
    $tpl = esmairo_find_downloadable_template( $slug );
    if ( ! $tpl ) {
        wp_die( 'قالب مورد نظر پیدا نشد.', 'Not Found', array( 'response' => 404 ) );
    }

    $is_admin = current_user_can( 'manage_options' );
    $token    = isset( $_GET['token'] ) ? sanitize_text_field( wp_unslash( $_GET['token'] ) ) : '';
    $valid    = $is_admin || ( '' !== $token && hash_equals( hash_hmac( 'sha256', $slug, wp_salt( 'auth' ) ), $token ) );

    if ( ! $valid ) {
        wp_die( 'برای دانلود این قالب ابتدا باید سفارش آن ثبت شود یا با حساب ادمین وارد شوید.', 'Payment Required', array( 'response' => 402 ) );
    }

    $files    = esmairo_build_single_template_files( $tpl );
    $zip_bin  = esmairo_build_memory_zip( $files );
    $filename = 'esmairo-' . sanitize_key( $slug ) . '.zip';

    // Clean any active output buffers so the ZIP binary is never corrupted
    while ( ob_get_level() > 0 ) {
        @ob_end_clean();
    }

    nocache_headers();
    header( 'Content-Type: application/zip' );
    header( 'Content-Disposition: attachment; filename="' . $filename . '"' );
    header( 'Content-Transfer-Encoding: binary' );
    header( 'Content-Length: ' . strlen( $zip_bin ) );
    echo $zip_bin;
    exit;
}

// Route 1: Direct wp-admin endpoint (admin-post.php?action=esmairo_download_template&slug=...)
add_action( 'admin_post_esmairo_download_template', function () {
    $slug = isset( $_GET['slug'] ) ? sanitize_key( wp_unslash( $_GET['slug'] ) ) : '';
    if ( '' === $slug ) {
        wp_die( 'شناسه قالب مشخص نیست.', 'Bad Request', array( 'response' => 400 ) );
    }
    esmairo_stream_template_zip( $slug );
} );

// Route 2: Front-end endpoint (/?esmairo_download=...)
add_action( 'init', function () {
    if ( empty( $_GET['esmairo_download'] ) ) {
        return;
    }
    $slug = sanitize_key( wp_unslash( $_GET['esmairo_download'] ) );
    esmairo_stream_template_zip( $slug );
} );
