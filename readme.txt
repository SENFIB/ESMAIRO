ESMAIRO Official WordPress Theme
================================

Installation
------------
1. In WordPress go to Appearance > Themes > Add New > Upload Theme.
2. Upload the ZIP file directly (do NOT extract it first).
3. Click Install Now and then Activate.
4. On first activation, the theme seeds the currently active product listing; withdrawn catalog posts are moved to Draft, not deleted. App cards stay hidden until you upload at least one installer and publish the app.
5. Manage theme listings in the WordPress Dashboard under قالب‌ها. Add/edit the Persian title and description in the editor, add English and Arabic translations, set both prices independently, add features, and choose a Featured Image.
6. Manage apps in the WordPress Dashboard under برنامه‌ها. Upload Windows/Android files from the media library, complete the descriptions and translations, then Publish when ready.
7. Assign your own header/footer menus under Appearance > Menus. If no header menu is assigned, ESMAIRO shows a useful default navigation.
8. Recommended plugins: Elementor, WooCommerce, Rank Math SEO.

Details
-------
- Theme name: ESMAIRO.
- The single version source is `VERSION`; after changing it, run `npm run theme:sync-version`. Parent and generated template theme packages use the same semantic version.
- Self-hosted Estedad variable font (Arabic/Persian and Latin subsets). Vazirmatn is not used.
- The main theme ships a polished 1200x900 screenshot.png for Appearance > Themes. Product archives use the same branded preview with a per-theme accent.
- Theme download ZIPs are generated on demand from the integrated WordPress catalog; there is no separate catalog site.
- Starter Demo previews/importers and their artwork are not included in this release. Existing WordPress pages, menus, orders, and media are not deleted by the theme package. The installation guide includes Microsoft/Android security screenshots with source links.
- Customer comments and star ratings use WordPress's built-in comment moderation. Enable comments in Settings > Discussion if your site has them disabled globally.
- A real payment gateway and automatic paid-order entitlement still need to be configured before taking customer payments. Do not treat the email request/demo flow as proof of payment.
