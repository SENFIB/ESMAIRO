<?php
/** Product page for an ESMAIRO app; drafts stay private until release. */
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
while ( have_posts() ) : the_post();
    $id = get_the_ID();
    $windows = get_post_meta( $id, '_esmairo_windows_url', true );
    $android = get_post_meta( $id, '_esmairo_android_url', true );
    $en = get_post_meta( $id, '_esmairo_name_en', true ) ?: get_the_title();
    $ar = get_post_meta( $id, '_esmairo_name_ar', true ) ?: $en;
    $desc_en = get_post_meta( $id, '_esmairo_desc_en', true );
    $desc_ar = get_post_meta( $id, '_esmairo_desc_ar', true );
    $price_usdt = (float) get_post_meta( $id, '_esmairo_price_usdt', true );
    $price_toman = (int) get_post_meta( $id, '_esmairo_price_toman', true );
    $fa_features = array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', get_post_meta( $id, '_esmairo_features_fa', true ) ) ) );
    $en_features = array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', get_post_meta( $id, '_esmairo_features_en', true ) ) ) );
    $ar_features = array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', get_post_meta( $id, '_esmairo_features_ar', true ) ) ) );
?>
<main class="esm-main esm-page-w"><article class="esm-app-detail esm-glass-strong">
  <a class="esm-breadcrumb-link" href="<?php echo esc_url( home_url( '/?esmairo_page=apps' ) ); ?>">← برنامه‌های ESMAIRO</a>
  <div class="esm-app-detail-hero">
    <?php if ( has_post_thumbnail() ) : the_post_thumbnail( 'large', array( 'class' => 'esm-app-image' ) ); else : ?><div class="esm-app-image esm-product-art"><span>ESMAIRO</span><strong><?php the_title(); ?></strong></div><?php endif; ?>
    <div><span class="esm-pill">ESMAIRO APP</span><h1 data-i18n-fa="<?php echo esc_attr( get_the_title() ); ?>" data-i18n-ar="<?php echo esc_attr( $ar ); ?>" data-i18n-en="<?php echo esc_attr( $en ); ?>"><?php the_title(); ?></h1>
      <div class="esm-product-lead" data-i18n-fa="<?php echo esc_attr( wp_strip_all_tags( get_the_content() ) ); ?>" data-i18n-ar="<?php echo esc_attr( $desc_ar ?: wp_strip_all_tags( get_the_content() ) ); ?>" data-i18n-en="<?php echo esc_attr( $desc_en ?: wp_strip_all_tags( get_the_content() ) ); ?>"><?php the_content(); ?></div>
      <div class="esm-app-downloads">
        <?php if ( $price_usdt > 0 || $price_toman > 0 ) : ?><strong class="esm-price esm-accent" data-esm-product-price data-usdt="<?php echo esc_attr( $price_usdt ); ?>" data-toman="<?php echo esc_attr( $price_toman ); ?>"><?php echo esc_html( number_format_i18n( $price_toman ) . ' تومان' ); ?></strong><?php endif; ?>
        <?php if ( ( current_user_can( 'edit_post', $id ) || ( $price_usdt <= 0 && $price_toman <= 0 ) ) && $windows ) : ?><a class="esm-btn" href="<?php echo esc_url( $windows ); ?>" download>دانلود ویندوز</a><?php endif; ?>
        <?php if ( ( current_user_can( 'edit_post', $id ) || ( $price_usdt <= 0 && $price_toman <= 0 ) ) && $android ) : ?><a class="esm-btn esm-btn-ghost" href="<?php echo esc_url( $android ); ?>" download>دانلود اندروید</a><?php endif; ?>
        <?php if ( $price_usdt > 0 || $price_toman > 0 ) : ?><p class="esm-muted">دانلود این برنامه پس از تکمیل فرایند خرید در دسترس قرار می‌گیرد.</p><?php elseif ( ! $windows && ! $android ) : ?><p class="esm-muted">این برنامه هنوز برای انتشار آماده نشده است.</p><?php endif; ?>
        <?php if ( current_user_can( 'edit_post', $id ) ) : ?><a class="esm-btn esm-btn-ghost" href="<?php echo esc_url( get_edit_post_link( $id ) ); ?>">ویرایش برنامه و فایل‌های دانلود</a><?php endif; ?>
      </div>
    </div>
  </div>
  <section class="esm-section"><h2>امکانات برنامه</h2><ul class="esm-feature-list">
    <?php foreach ( $fa_features as $i => $feature ) : ?><li><span>✓</span><span data-i18n-fa="<?php echo esc_attr( $feature ); ?>" data-i18n-ar="<?php echo esc_attr( $ar_features[ $i ] ?? $feature ); ?>" data-i18n-en="<?php echo esc_attr( $en_features[ $i ] ?? $feature ); ?>"><?php echo esc_html( $feature ); ?></span></li><?php endforeach; ?>
  </ul></section>
</article></main>
<?php endwhile; get_footer(); ?>
