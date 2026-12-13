<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?>
<main class="esm-main esm-page-w">
  <div class="esm-glass-strong esm-card" style="text-align:center;padding:3rem 1.5rem">
    <h1 style="font-size:3rem;margin:0" class="esm-accent">404</h1>
    <p class="esm-muted" data-i18n="notFound">صفحه مورد نظر پیدا نشد.</p>
    <a class="esm-btn" href="<?php echo esc_url( home_url( '/' ) ); ?>" data-i18n="backHomeSimple">بازگشت به خانه</a>
  </div>
</main>
<?php get_footer(); ?>
