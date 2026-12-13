<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
?>
<main class="esm-main esm-page-w">
  <div class="esm-grid">
    <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
      <article <?php post_class( 'esm-glass esm-card' ); ?>>
        <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
        <div class="esm-muted"><?php the_excerpt(); ?></div>
      </article>
    <?php endwhile; else : ?>
      <p class="esm-muted"><?php esc_html_e( 'هنوز محتوایی منتشر نشده است.', 'esmairo' ); ?></p>
    <?php endif; ?>
  </div>
</main>
<?php get_footer(); ?>
