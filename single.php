<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
?>
<main class="esm-main esm-page-w">
  <?php while ( have_posts() ) : the_post(); ?>
    <article <?php post_class( 'esm-glass esm-card' ); ?>>
      <h1><?php the_title(); ?></h1>
      <div><?php the_content(); ?></div>
    </article>
  <?php endwhile; ?>
</main>
<?php get_footer(); ?>
