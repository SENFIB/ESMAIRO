<?php
/** Product page for an ESMAIRO app; drafts stay private until release. */
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
while ( have_posts() ) : the_post();
    $id = get_the_ID();
    $windows_installer = get_post_meta( $id, '_esmairo_windows_installer_url', true );
    $windows_portable = get_post_meta( $id, '_esmairo_windows_portable_url', true );
    $windows = get_post_meta( $id, '_esmairo_windows_url', true ) ?: ( $windows_installer ?: $windows_portable );
    $android = get_post_meta( $id, '_esmairo_android_url', true );
    $en = get_post_meta( $id, '_esmairo_name_en', true ) ?: get_the_title();
    $ar = get_post_meta( $id, '_esmairo_name_ar', true ) ?: $en;
    $desc_en = get_post_meta( $id, '_esmairo_desc_en', true );
    $desc_ar = get_post_meta( $id, '_esmairo_desc_ar', true );
    $version = get_post_meta( $id, '_esmairo_version', true );
    $changelog_fa = array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', (string) get_post_meta( $id, '_esmairo_changelog_fa', true ) ) ) ) );
    $changelog_ar = array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', (string) get_post_meta( $id, '_esmairo_changelog_ar', true ) ) ) ) );
    $changelog_en = array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', (string) get_post_meta( $id, '_esmairo_changelog_en', true ) ) ) ) );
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
      <?php if ( $version ) : ?><span class="esm-version"><span data-i18n-fa="نسخه" data-i18n-ar="الإصدار" data-i18n-en="Version">نسخه</span> <?php echo esc_html( $version ); ?></span><?php endif; ?>
      <div class="esm-app-downloads">
        <?php if ( $windows_installer ) : ?><a class="esm-btn" href="<?php echo esc_url( $windows_installer ); ?>" download data-i18n-fa="دانلود نسخهٔ نصب‌شدنی ویندوز" data-i18n-ar="تنزيل نسخة Windows القابلة للتثبيت" data-i18n-en="Download Windows installer">دانلود نسخهٔ نصب‌شدنی ویندوز</a><?php elseif ( $windows ) : ?><a class="esm-btn" href="<?php echo esc_url( $windows ); ?>" download data-i18n-fa="دانلود ویندوز" data-i18n-ar="تنزيل Windows" data-i18n-en="Download for Windows">دانلود ویندوز</a><?php endif; ?>
        <?php if ( $windows_portable ) : ?><a class="esm-btn esm-btn-ghost" href="<?php echo esc_url( $windows_portable ); ?>" download data-i18n-fa="دانلود نسخهٔ پرتابل ویندوز" data-i18n-ar="تنزيل نسخة Windows المحمولة" data-i18n-en="Download Windows portable">دانلود نسخهٔ پرتابل ویندوز</a><?php endif; ?>
        <?php if ( $android ) : ?><a class="esm-btn esm-btn-ghost" href="<?php echo esc_url( $android ); ?>" download data-i18n-fa="دانلود اندروید" data-i18n-ar="تنزيل Android" data-i18n-en="Download for Android">دانلود اندروید</a><?php endif; ?>
        <?php if ( ! $windows && ! $android ) : ?><p class="esm-muted" data-i18n-fa="این برنامه هنوز برای انتشار آماده نشده است." data-i18n-ar="هذا التطبيق غير جاهز للنشر بعد." data-i18n-en="This app is not ready for release yet.">این برنامه هنوز برای انتشار آماده نشده است.</p><?php endif; ?>
        <?php if ( current_user_can( 'edit_post', $id ) ) : ?><a class="esm-btn esm-btn-ghost" href="<?php echo esc_url( get_edit_post_link( $id ) ); ?>" data-i18n-fa="ویرایش برنامه و فایل‌های دانلود" data-i18n-ar="تعديل التطبيق وملفات التنزيل" data-i18n-en="Edit app and download files">ویرایش برنامه و فایل‌های دانلود</a><?php endif; ?>
      </div>
    </div>
  </div>
  <section class="esm-section"><h2>امکانات برنامه</h2><ul class="esm-feature-list">
    <?php foreach ( $fa_features as $i => $feature ) : ?><li><span>✓</span><span data-i18n-fa="<?php echo esc_attr( $feature ); ?>" data-i18n-ar="<?php echo esc_attr( $ar_features[ $i ] ?? $feature ); ?>" data-i18n-en="<?php echo esc_attr( $en_features[ $i ] ?? $feature ); ?>"><?php echo esc_html( $feature ); ?></span></li><?php endforeach; ?>
  </ul></section>
  <?php $changelog_count = max( count( $changelog_fa ), count( $changelog_ar ), count( $changelog_en ) ); if ( $changelog_count ) : ?>
    <section class="esm-section esm-app-changelog">
      <div class="esm-sec-head"><div><span class="esm-pill" data-i18n-fa="به‌روزرسانی" data-i18n-ar="تحديث" data-i18n-en="Update">به‌روزرسانی</span><h2 data-i18n-fa="تغییرات نسخهٔ <?php echo esc_attr( $version ?: 'فعلی' ); ?>" data-i18n-ar="تغييرات الإصدار <?php echo esc_attr( $version ?: 'الحالي' ); ?>" data-i18n-en="What’s new in version <?php echo esc_attr( $version ?: 'latest' ); ?>">تغییرات نسخهٔ <?php echo esc_html( $version ?: 'فعلی' ); ?></h2></div></div>
      <ul class="esm-feature-list">
        <?php for ( $i = 0; $i < $changelog_count; $i++ ) : $change_fa = $changelog_fa[ $i ] ?? ( $changelog_ar[ $i ] ?? ( $changelog_en[ $i ] ?? '' ) ); $change_ar = $changelog_ar[ $i ] ?? $change_fa; $change_en = $changelog_en[ $i ] ?? $change_fa; ?>
          <li><span>✦</span><span data-i18n-fa="<?php echo esc_attr( $change_fa ); ?>" data-i18n-ar="<?php echo esc_attr( $change_ar ); ?>" data-i18n-en="<?php echo esc_attr( $change_en ); ?>"><?php echo esc_html( $change_fa ); ?></span></li>
        <?php endfor; ?>
      </ul>
    </section>
  <?php endif; ?>
</article></main>
<?php endwhile; get_footer(); ?>
