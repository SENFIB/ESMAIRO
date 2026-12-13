<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
?>
<main class="esm-main esm-page-w">
  <?php while ( have_posts() ) : the_post(); ?>
    <article <?php post_class(); ?>>
      <?php the_content(); ?>
    </article>
  <?php endwhile; ?>
</main>
<?php get_footer(); ?>
