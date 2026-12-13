<?php if ( ! defined( 'ABSPATH' ) ) { exit; }
if ( esmairo_starter_demo() ) : $esd_demo = esmairo_starter_demo(); $esd_lang = esmairo_starter_language(); $esd_copy = $esd_demo['locales'][ $esd_lang ]; ?>
<footer class="esd-site-footer"><a class="esd-brand-mark" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php echo esc_html( $esd_copy['name'] ); ?></a><p><?php echo esc_html( $esd_copy['footer'] ); ?></p><div class="esd-footer-langs"><?php foreach ( array( 'en' => 'English', 'fa' => 'فارسی', 'ar' => 'العربية' ) as $esd_code => $esd_label ) : ?><a href="<?php echo esc_url( esmairo_starter_translation_url_for( get_theme_mod( 'esmairo_active_starter_demo', '' ), $esd_code, 'home' ) ); ?>" lang="<?php echo esc_attr( $esd_code ); ?>"><?php echo esc_html( $esd_label ); ?></a><?php endforeach; ?></div></footer>
<?php else :
$tpl_url     = add_query_arg( array( 'esmairo_page' => 'templates' ), home_url( '/' ) );
$apps_url    = add_query_arg( array( 'esmairo_page' => 'apps' ), home_url( '/' ) );
$install_url = add_query_arg( array( 'esmairo_page' => 'install' ), home_url( '/' ) );
$contact_url = add_query_arg( array( 'esmairo_page' => 'contact' ), home_url( '/' ) );
$catalog = function_exists( 'esmairo_get_catalog' ) ? esmairo_get_catalog() : array( 'apps' => array() );
?>
<?php if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'footer' ) ) : ?>
<footer class="esm-footer esm-page-w">
  <div class="esm-glass-strong esm-footer-grid">
    <div>
      <strong class="esm-brand-name">ESMAIRO</strong>
      <p class="esm-muted" style="margin:.45rem 0 0;font-size:.84rem" data-i18n="footerAbout">قالب‌های وردپرسی و برنامه‌های کاربردی ESMAIRO.</p>
    </div>

    <div>
      <h3 data-i18n="quickLinks">دسترسی سریع</h3>
      <ul class="esm-footer-links">
        <li><a href="<?php echo esc_url( home_url( '/' ) ); ?>" data-i18n="navHome">خانه</a></li>
        <li><a href="<?php echo esc_url( $tpl_url ); ?>" data-i18n="templates">قالب‌ها</a></li>
        <?php if ( ! empty( $catalog['apps'] ) ) : ?><li><a href="<?php echo esc_url( $apps_url ); ?>" data-i18n="apps">برنامه‌ها</a></li><?php endif; ?>
        <li><a href="<?php echo esc_url( $install_url ); ?>" data-i18n="navInstall">آموزش نصب</a></li>
        <li><a href="<?php echo esc_url( $contact_url ); ?>" data-i18n="navContact">تماس با ما</a></li>
      </ul>
    </div>

    <div>
      <h3 data-i18n="supportTitle">پشتیبانی</h3>
      <p class="esm-muted" style="margin:0 0 .75rem;font-size:.82rem" data-i18n="footerSupportHint">برای ارتباط و ثبت درخواست از فرم تماس استفاده کنید.</p>
      <a href="<?php echo esc_url( $contact_url ); ?>" class="esm-btn esm-btn-sm" data-i18n="navContact">تماس با ما</a>
    </div>
  </div>
  <p class="esm-copyright">&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> ESMAIRO</p>
</footer>
<?php endif; ?>

<!-- 0-100 Personalization Drawer (Modern width + Estedad Persian font by default) -->
<div id="esm-settings-drawer" class="esm-backdrop" role="dialog" aria-modal="true" aria-label="Settings">
  <aside class="esm-glass-strong esm-drawer">
    <div class="esm-drawer-head">
      <strong data-i18n="settingsTitle">تنظیمات ظاهر</strong>
      <button type="button" class="esm-icon-btn" data-esm-close-settings aria-label="Close">✕</button>
    </div>
    <div class="esm-drawer-body">
      <div class="esm-presets">
        <button type="button" class="esm-btn esm-btn-sm esm-btn-ghost" data-esm-preset="soft" data-i18n="presetSoft">ملایم</button>
        <button type="button" class="esm-btn esm-btn-sm esm-btn-ghost" data-esm-preset="balanced" data-i18n="presetBalanced">متعادل</button>
        <button type="button" class="esm-btn esm-btn-sm esm-btn-ghost" data-esm-preset="strong" data-i18n="presetStrong">قوی</button>
      </div>
      <label class="esm-field"><span data-i18n="labelTheme">تم</span>
        <select class="esm-select" data-esm-setting="theme">
          <option value="light" data-i18n="optLight">روشن</option>
          <option value="dark" data-i18n="optDark">تاریک</option>
          <option value="system" data-i18n="optSystem">خودکار دستگاه</option>
        </select>
      </label>
      <label class="esm-field"><span data-i18n="labelWidth">پهنای صفحه</span>
        <select class="esm-select" data-esm-setting="width">
          <option value="modern" data-i18n="optModern">مدرن</option>
          <option value="full" data-i18n="optFull">تمام صفحه</option>
        </select>
      </label>
      <label class="esm-field"><span data-i18n="labelCalendar">تقویم</span>
        <select class="esm-select" data-esm-setting="calendar">
          <option value="auto" data-i18n="calAuto">خودکار (بر اساس زبان)</option>
          <option value="persian" data-i18n="calPersian">شمسی</option>
          <option value="islamic-umalqura" data-i18n="calHijri">قمری</option>
          <option value="gregory" data-i18n="calGregory">میلادی</option>
        </select>
      </label>
      <label class="esm-field"><span data-i18n="labelFontScale">اندازه فونت (0–100)</span><input type="range" min="0" max="100" class="esm-range" data-esm-setting="fontScale"></label>
      <label class="esm-field"><span data-i18n="labelBlur">محوی شیشه (0–100)</span><input type="range" min="0" max="100" class="esm-range" data-esm-setting="glassBlur"></label>
      <label class="esm-field"><span data-i18n="labelOpacity">شفافیت شیشه (0–100)</span><input type="range" min="0" max="100" class="esm-range" data-esm-setting="glassOpacity"></label>
      <label class="esm-field"><span data-i18n="labelRadius">گردی گوشه‌ها (0–100)</span><input type="range" min="0" max="100" class="esm-range" data-esm-setting="radius"></label>
      <label class="esm-field"><span data-i18n="labelHue">طیف آبی برند (0–100)</span><input type="range" min="0" max="100" class="esm-range" data-esm-setting="hue"></label>
      <label class="esm-toggle-row"><span data-i18n="labelCompact">حالت فشرده</span><input type="checkbox" data-esm-setting="compact"></label>
      <label class="esm-toggle-row"><span data-i18n="labelAnimations">انیمیشن‌ها</span><input type="checkbox" data-esm-setting="animations"></label>
      <label class="esm-toggle-row"><span data-i18n="labelClock">نمایش ساعت در هدر</span><input type="checkbox" data-esm-setting="showClock"></label>
    </div>
    <div class="esm-drawer-foot">
      <button type="button" class="esm-btn esm-btn-ghost" style="width:100%" data-esm-reset-settings data-i18n="resetSettings">بازنشانی تنظیمات</button>
    </div>
  </aside>
</div>

<!-- Cart Drawer -->
<div id="esm-cart-drawer" class="esm-backdrop" role="dialog" aria-modal="true" aria-label="Cart">
  <aside class="esm-glass-strong esm-drawer">
    <div class="esm-drawer-head">
      <strong data-i18n="cartTitle">سبد خرید</strong>
      <button type="button" class="esm-icon-btn" data-esm-close-cart aria-label="Close">✕</button>
    </div>
    <div id="esm-cart-items" class="esm-drawer-body"></div>
    <div id="esm-cart-footer" class="esm-drawer-foot" style="display:none;flex-direction:column;align-items:stretch;gap:.65rem">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="esm-muted" style="font-size:.85rem" data-i18n="cartTotal">جمع کل</span>
        <strong id="esm-cart-total" class="esm-accent esm-nowrap" style="font-size:1.15rem"></strong>
      </div>
      <form data-esm-email-form="cart" style="display:grid;gap:.55rem">
        <input type="email" dir="ltr" required class="esm-input" data-i18n-placeholder="emailPlaceholder" placeholder="آدرس ایمیل خود را وارد کنید...">
        <input type="text" name="website" tabindex="-1" autocomplete="off" style="position:absolute;opacity:0;height:0;width:0" aria-hidden="true">
        <button type="submit" class="esm-btn" style="width:100%" data-i18n="sendBtn">ارسال</button>
        <div data-esm-email-status style="display:none"></div>
      </form>
    </div>
  </aside>
</div>

<!-- Live Template Preview Modal -->
<div id="esm-preview-modal" class="esm-backdrop center" role="dialog" aria-modal="true" aria-label="Preview">
  <div class="esm-glass-strong esm-modal">
    <div class="esm-drawer-head">
      <strong id="esm-preview-title" data-i18n="previewTitle">پیش‌نمایش قالب</strong>
      <button type="button" class="esm-icon-btn" data-esm-close-preview aria-label="Close">✕</button>
    </div>
    <div id="esm-preview-body" class="esm-drawer-body"></div>
  </div>
</div>
<?php endif; ?>

<?php wp_footer(); ?>
</body>
</html>
