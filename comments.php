<?php
/** Accessible, responsive comments and star reviews for ESMAIRO products. */
if ( ! defined( 'ABSPATH' ) ) { exit; }
if ( post_password_required() ) return;
?>
<div id="comments" class="esm-comments-shell">
  <?php if ( have_comments() ) : ?>
    <div class="esm-comments-heading">
      <div><span class="esm-pill" data-i18n="communityLabel">گفت‌وگو</span><h3 data-comment-count="<?php echo esc_attr( get_comments_number() ); ?>"><?php echo esc_html( number_format_i18n( get_comments_number() ) ); ?> دیدگاه</h3></div>
      <span class="esm-muted" data-i18n="reviewsModerated">نظرها پس از بررسی مدیر نمایش داده می‌شوند.</span>
    </div>
    <ol class="esm-review-list">
      <?php wp_list_comments( array( 'style' => 'ol', 'short_ping' => true, 'avatar_size' => 48, 'max_depth' => 3 ) ); ?>
    </ol>
    <?php the_comments_navigation(); ?>
  <?php endif; ?>

  <?php if ( ! comments_open() && get_comments_number() ) : ?>
    <p class="esm-muted" data-i18n="reviewsClosed">دیدگاه‌های این محصول بسته شده‌اند.</p>
  <?php elseif ( comments_open() ) : ?>
    <div class="esm-review-form-card">
      <?php comment_form( array(
          'title_reply' => 'تجربه‌تان را با دیگران به‌اشتراک بگذارید',
          'title_reply_to' => 'پاسخ به %s',
          'cancel_reply_link' => 'لغو پاسخ',
          'label_submit' => 'ثبت نظر و امتیاز',
          'class_form' => 'esm-review-form',
          'comment_notes_before' => '<p class="esm-muted">ایمیل شما منتشر نمی‌شود. نظرها پس از تأیید مدیر نمایش داده می‌شوند.</p>',
          'comment_notes_after' => '',
          'comment_field' => '<p class="comment-form-comment"><label for="comment">دیدگاه شما</label><textarea id="comment" name="comment" rows="6" maxlength="5000" required placeholder="نظر خود را بنویسید…"></textarea></p>',
          'fields' => array(
              'author' => '<p class="comment-form-author"><label for="author">نام</label><input id="author" name="author" type="text" maxlength="80" autocomplete="name" required></p>',
              'email' => '<p class="comment-form-email"><label for="email">ایمیل <span class="esm-muted">(منتشر نمی‌شود)</span></label><input id="email" name="email" type="email" maxlength="120" autocomplete="email" required></p>',
          ),
      ) ); ?>
    </div>
  <?php endif; ?>
</div>
