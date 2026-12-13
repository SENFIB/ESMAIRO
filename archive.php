<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
?>
<main class="esm-main esm-page-w">
  <header class="esm-glass esm-card" style="margin-bottom:1.25rem">
    <h1><?php the_archive_title(); ?></h1>
    <div class="esm-muted"><?php the_archive_description(); ?></div>
  </header>
  <div class="esm-grid">
    <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
      <article <?php post_class( 'esm-glass esm-card' ); ?>>
        <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
        <div class="esm-muted"><?php the_excerpt(); ?></div>
      </article>
    <?php endwhile; else : ?>
      <p class="esm-muted"><?php esc_html_e( 'موردی یافت نشد.', 'esmairo' ); ?></p>
    <?php endif; ?>
  </div>
</main>
<?php get_footer(); ?>
