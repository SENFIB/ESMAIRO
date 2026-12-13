import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BASE_PLUGINS, PLUGINS, getCategory, type Template } from "./catalog";
import { getDesign, SECTION_TITLES, type SectionKind } from "./designs";
import { templateImages } from "./media";
import { createThemeScreenshotPng } from "./png";
import type { Lang } from "./i18n";

const DIR: Record<Lang, "rtl" | "ltr"> = { fa: "rtl", ar: "rtl", en: "ltr" };
const HTML_LANG: Record<Lang, string> = { fa: "fa", ar: "ar", en: "en" };

function themeVersion(): string {
  try {
    const version = readFileSync(path.join(process.cwd(), "VERSION"), "utf8").trim();
    return /^\d+\.\d+\.\d+$/.test(version) ? version : "2.2.1";
  } catch {
    return "2.2.1";
  }
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function escapePhpSingle(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function bundledImage(tpl: Template, image: string, mode: "php" | "html"): string {
  if (tpl.slug !== "footwear-studio" || !image.includes("/product-art/")) return image;
  const filename = path.basename(image);
  if (mode === "php") return `<?php echo esc_url( get_theme_file_uri( 'assets/images/products/${filename}' ) ); ?>`;
  return `./assets/images/products/${filename}`;
}

/** Static, self-contained standalone preview HTML (included as bonus inside ZIP). */
export function templateHtml(tpl: Template, lang: Lang): string {
  const cat = getCategory(tpl.category)!;
  const d = getDesign(tpl);
  const [rawHero, rawImg2, rawImg3] = templateImages(tpl);
  const [hero, img2, img3] = [rawHero, rawImg2, rawImg3].map((image) => bundledImage(tpl, image, "html"));
  const t = (v: { fa: string; ar: string; en: string }) => v[lang];
  const title = t(tpl.localizedName);
  const sections = d.sections
    .map((kind) => {
      const label = t(SECTION_TITLES[kind]);
      const items = d.content.items
        .map(
          (item, i) =>
            `<li class="card"><span class="ico">◆</span><h3>${escapeHtml(t(item))}</h3><p class="muted">${escapeHtml(t(tpl.desc))}</p><span class="price">${i + 1}</span></li>`,
        )
        .join("");
      return `<section id="${kind}"><div class="sec-head"><h2>${escapeHtml(label)}</h2><a href="#contact">${t({ fa: "مشاهده همه", ar: "عرض الكل", en: "View all" })}</a></div><ul class="grid">${items}</ul></section>`;
    })
    .join("");

  return `<!doctype html>
<html lang="${HTML_LANG[lang]}" dir="${DIR[lang]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(t(d.seo))}">
<style>
@font-face{font-family:"Estedad";src:url("./assets/fonts/estedad-arabic-variable.woff2") format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF}
@font-face{font-family:"Estedad";src:url("./assets/fonts/estedad-latin-variable.woff2") format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
:root{--bg:${d.tone === "deep" ? `hsl(${d.hue} 32% 7%)` : `hsl(${d.hue} 45% 97%)`};--card:${d.tone === "deep" ? `hsl(${d.hue} 26% 12%)` : "#fff"};--text:${d.tone === "deep" ? `hsl(${d.hue} 22% 93%)` : `hsl(${d.hue} 30% 13%)`};--muted:${d.tone === "deep" ? `hsl(${d.hue} 14% 66%)` : `hsl(${d.hue} 14% 44%)`};--accent:hsl(${d.hue} ${d.sat}% ${d.tone === "deep" ? 62 : 46}%);--line:${d.tone === "deep" ? `hsl(${d.hue} 20% 22%)` : `hsl(${d.hue} 25% 88%)`};--radius:18px}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font-family:"Estedad",system-ui,sans-serif;line-height:1.8}
a{color:inherit;text-decoration:none}
header{position:sticky;top:0;background:color-mix(in srgb,var(--card) 88%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line);z-index:9}
nav{max-width:1180px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px}
nav ul{display:flex;gap:16px;list-style:none;margin:0;padding:0;font-size:14px;opacity:.85}
.btn{display:inline-block;padding:10px 18px;border-radius:999px;background:var(--accent);color:#fff;font-weight:700;font-size:14px}
.btn.alt{background:transparent;color:var(--text);border:1px solid var(--line)}
.hero{max-width:1180px;margin:auto;display:grid;grid-template-columns:1.1fr .9fr;gap:28px;align-items:center;padding:44px 20px}
.hero h1{font-size:32px;margin:10px 0}
.hero img{width:100%;height:320px;object-fit:cover;border-radius:22px}
.tag{display:inline-block;background:var(--accent);color:#fff;border-radius:999px;padding:4px 12px;font-size:12px;font-weight:700}
.muted{color:var(--muted)}
section{max-width:1180px;margin:auto;padding:26px 20px}
.sec-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.sec-head h2{font-size:20px;margin:0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;list-style:none;padding:0;margin:0}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px}
.card h3{font-size:15px;margin:8px 0 4px}
.card p{font-size:12px;margin:0 0 10px}
.ico{color:var(--accent)}
.price{color:var(--accent);font-weight:800;font-size:13px}
.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px}
.gallery img{width:100%;height:150px;object-fit:cover;border-radius:var(--radius)}
footer{border-top:1px solid var(--line);margin-top:30px;padding:22px 20px;text-align:center;font-size:12px;color:var(--muted)}
@media(max-width:760px){.hero{grid-template-columns:1fr;text-align:center}.hero img{height:220px}nav ul{display:none}}
</style>
</head>
<body>
<header><nav>
  <strong>${escapeHtml(title)}</strong>
  <ul>${d.sections.slice(0, 4).map((s) => `<li><a href="#${s}">${escapeHtml(t(SECTION_TITLES[s]))}</a></li>`).join("")}</ul>
  <a class="btn" href="#contact">${t(d.content.cta)}</a>
</nav></header>
<div class="hero">
  <div>
    <span class="tag">${escapeHtml(t(cat.label))}</span>
    <h1>${escapeHtml(t(tpl.variant))}</h1>
    <p class="muted">${escapeHtml(t(d.content.hero))}</p>
    <p><a class="btn" href="#contact">${t(d.content.cta)}</a> <a class="btn alt" href="#${d.sections[0] ?? "contact"}">${t({ fa: "بیشتر بدانید", ar: "اعرف المزيد", en: "Learn more" })}</a></p>
  </div>
  <img src="${hero}" alt="${escapeHtml(title)}">
</div>
${sections}
<section><div class="sec-head"><h2>${t(SECTION_TITLES.gallery)}</h2></div><div class="gallery"><img src="${img2}" alt=""><img src="${img3}" alt=""></div></section>
<footer>© ${new Date().getFullYear()} ESMAIRO</footer>
</body>
</html>`;
}

function styleCss(tpl: Template) {
  const d = getDesign(tpl);
  const deep = d.tone === "deep";
  return `/*
Theme Name: ESMAIRO | ${tpl.name}
Theme URI: https://esmairo.com/templates/${tpl.slug}
Author: ESMAIRO
Author URI: https://esmairo.com
Description: ${tpl.desc.en.replace(/\r?\n/g, " ")}
Version: ${themeVersion()}
Requires at least: 6.0
Tested up to: 6.8
Requires PHP: 7.4
License: GNU General Public License v2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
Text Domain: esmairo-${tpl.slug}
Tags: rtl-language-support, translation-ready, custom-colors, custom-logo, e-commerce, full-width-template, featured-images
*/

@font-face {
  font-family: "Estedad";
  src: url("./assets/fonts/estedad-arabic-variable.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF;
}
@font-face {
  font-family: "Estedad";
  src: url("./assets/fonts/estedad-latin-variable.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

:root {
  --esm-hue: ${d.hue};
  --esm-sat: ${d.sat}%;
  --esm-bg: ${deep ? `hsl(${d.hue} 32% 7%)` : `hsl(${d.hue} 42% 97%)`};
  --esm-card: ${deep ? `hsl(${d.hue} 26% 12%)` : "#ffffff"};
  --esm-text: ${deep ? `hsl(${d.hue} 22% 94%)` : `hsl(${d.hue} 30% 13%)`};
  --esm-muted: ${deep ? `hsl(${d.hue} 14% 68%)` : `hsl(${d.hue} 14% 44%)`};
  --esm-accent: hsl(${d.hue} ${d.sat}% ${deep ? 62 : 46}%);
  --esm-accent-2: hsl(${(d.hue + 28) % 360} ${Math.min(88, d.sat + 10)}% ${deep ? 52 : 56}%);
  --esm-soft: hsl(${d.hue} ${d.sat}% ${deep ? 62 : 48}% / ${deep ? 0.16 : 0.1});
  --esm-line: ${deep ? `hsl(${d.hue} 20% 22%)` : `hsl(${d.hue} 25% 88%)`};
  --esm-radius: 18px;
  --esm-max: 1180px;
}

html.esm-dark {
  --esm-bg: hsl(${d.hue} 32% 7%);
  --esm-card: hsl(${d.hue} 26% 12%);
  --esm-text: hsl(${d.hue} 22% 94%);
  --esm-muted: hsl(${d.hue} 14% 68%);
  --esm-accent: hsl(${d.hue} ${d.sat}% 62%);
  --esm-soft: hsl(${d.hue} ${d.sat}% 62% / 0.16);
  --esm-line: hsl(${d.hue} 20% 22%);
}

html.esm-light {
  --esm-bg: hsl(${d.hue} 42% 97%);
  --esm-card: #ffffff;
  --esm-text: hsl(${d.hue} 30% 13%);
  --esm-muted: hsl(${d.hue} 14% 44%);
  --esm-accent: hsl(${d.hue} ${d.sat}% 46%);
  --esm-soft: hsl(${d.hue} ${d.sat}% 48% / 0.1);
  --esm-line: hsl(${d.hue} 25% 88%);
}

*, *::before, *::after { box-sizing: border-box; }
html { overflow-x: clip; scroll-behavior: smooth; }
button, input, select, textarea { font-family: inherit; }
body {
  margin: 0;
  background: var(--esm-bg);
  color: var(--esm-text);
  font-family: "Estedad", system-ui, -apple-system, sans-serif;
  line-height: 1.8;
  overflow-x: clip;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; height: auto; display: block; }

.esm-wrap { width: min(var(--esm-max), calc(100% - 2rem)); margin-inline: auto; }

/* Sticky Glass Header */
.esm-header {
  position: sticky;
  top: 0;
  z-index: 60;
  background: color-mix(in srgb, var(--esm-card) 86%, transparent);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--esm-line);
}
.esm-header-inner { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: 0.85rem; }
.esm-brand { display: inline-flex; align-items: center; gap: 0.65rem; font-size: 1.05rem; font-weight: 800; }
.esm-brand-mark { width: 34px; height: 34px; border-radius: 10px; background: linear-gradient(135deg, var(--esm-accent), var(--esm-accent-2)); color: #fff; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; }
.esm-nav ul { display: flex; flex-wrap: wrap; gap: 1.1rem; list-style: none; margin: 0; padding: 0; font-size: 0.92rem; font-weight: 600; }
.esm-nav a:hover { color: var(--esm-accent); }
.esm-header-tools { display: flex; align-items: center; gap: 0.5rem; }
.esm-menu-btn { display: none; }

.esm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.65rem 1.25rem;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--esm-accent), var(--esm-accent-2));
  color: #fff;
  font-weight: 700;
  font-size: 0.9rem;
  border: 0;
  cursor: pointer;
  white-space: nowrap;
}
.esm-btn:hover { opacity: 0.93; transform: translateY(-1px); }
.esm-btn-ghost { background: transparent; color: var(--esm-text); border: 1px solid var(--esm-line); }
.esm-icon-btn { width: 38px; height: 38px; padding: 0; border-radius: 10px; border: 1px solid var(--esm-line); background: var(--esm-card); color: var(--esm-text); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }

/* Sections & Hero */
.esm-main { padding-block: 2rem 3.5rem; min-height: 62vh; }
.esm-hero {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 2rem;
  align-items: center;
  padding: 2.25rem;
  background: var(--esm-card);
  border: 1px solid var(--esm-line);
  border-radius: 24px;
  box-shadow: 0 24px 54px -28px rgb(0 0 0 / 0.2);
}
.esm-hero h1 { margin: 0.6rem 0; font-size: clamp(1.75rem, 3.3vw, 2.65rem); line-height: 1.3; font-weight: 800; }
.esm-hero-img { width: 100%; height: 310px; object-fit: cover; border-radius: 18px; }
.esm-tag { display: inline-block; padding: 0.25rem 0.8rem; border-radius: 999px; background: var(--esm-soft); color: var(--esm-accent); font-size: 0.78rem; font-weight: 700; }
.esm-muted { color: var(--esm-muted); }
.esm-accent { color: var(--esm-accent); }
.esm-actions { display: flex; flex-wrap: wrap; gap: 0.7rem; margin-top: 1.25rem; }

.esm-section { margin-top: 3rem; scroll-margin-top: 5rem; }
.esm-sec-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 0.75rem; margin-bottom: 1.25rem; }
.esm-sec-head h2 { margin: 0; font-size: 1.45rem; font-weight: 800; }
.esm-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.15rem; }
.esm-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.25rem; }
.esm-card { background: var(--esm-card); border: 1px solid var(--esm-line); border-radius: var(--esm-radius); padding: 1.35rem; transition: transform 0.2s; }
.esm-card:hover { transform: translateY(-2px); }
.esm-card-img { width: 100%; height: 170px; object-fit: cover; border-radius: 12px; margin-bottom: 0.9rem; }
.esm-card h3 { margin: 0 0 0.4rem; font-size: 1.05rem; font-weight: 700; }

/* Flash Offer Banner */
.esm-offer { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; align-items: center; padding: 1.75rem; border-radius: 22px; background: linear-gradient(125deg, var(--esm-accent), var(--esm-accent-2)); color: #fff; }
.esm-timer { display: inline-flex; gap: 0.5rem; margin-top: 0.75rem; direction: ltr; }
.esm-timer span { background: rgb(0 0 0 / 0.25); padding: 0.45rem 0.7rem; border-radius: 10px; font-weight: 800; font-variant-numeric: tabular-nums; }

/* Carousel */
.esm-carousel-wrap { position: relative; }
.esm-carousel-track { display: flex; gap: 1rem; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding-bottom: 0.35rem; }
.esm-carousel-track::-webkit-scrollbar { display: none; }
.esm-carousel-item { flex: 0 0 265px; scroll-snap-align: start; }

/* Menu Rows */
.esm-menu-row { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.75rem 0; border-bottom: 1px dashed var(--esm-line); }
.esm-menu-row:last-child { border-bottom: 0; }

/* Forms (Booking / Order / Contact) */
.esm-form { display: grid; gap: 0.85rem; }
.esm-input { width: 100%; padding: 0.7rem 0.9rem; border-radius: 12px; border: 1px solid var(--esm-line); background: var(--esm-bg); color: var(--esm-text); font-size: 0.92rem; }
.esm-input:focus { outline: none; border-color: var(--esm-accent); }
.esm-form-msg { padding: 0.65rem 0.9rem; border-radius: 10px; font-size: 0.85rem; font-weight: 700; display: none; }
.esm-form-msg.ok { display: block; background: rgb(16 185 129 / 0.16); color: #059669; }
.esm-form-msg.err { display: block; background: rgb(239 68 68 / 0.16); color: #dc2626; }

/* Stats */
.esm-stat-box { background: var(--esm-soft); border-radius: var(--esm-radius); padding: 1.25rem; text-align: center; }
.esm-stat-box strong { display: block; font-size: 1.7rem; color: var(--esm-accent); font-weight: 800; }

/* WooCommerce Harmonization */
.woocommerce ul.products li.product { background: var(--esm-card); border: 1px solid var(--esm-line); border-radius: var(--esm-radius); padding: 1rem; }
.woocommerce a.button, .woocommerce button.button { background: var(--esm-accent) !important; color: #fff !important; border-radius: 10px !important; }

/* Footer */
.esm-footer { border-top: 1px solid var(--esm-line); background: var(--esm-card); margin-top: 3rem; padding-block: 2.25rem 1.5rem; }
.esm-footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; }
.esm-footer-copy { text-align: center; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--esm-line); font-size: 0.82rem; color: var(--esm-muted); }

/* Mobile Menu */
.esm-mobile-nav { display: none; padding: 1rem; border-top: 1px solid var(--esm-line); background: var(--esm-card); }
.esm-mobile-nav.open { display: block; }
.esm-mobile-nav ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.6rem; font-weight: 600; }

@media (max-width: 860px) {
  .esm-nav { display: none; }
  .esm-menu-btn { display: inline-flex; }
  .esm-hero { padding: 1.35rem; }
  .esm-hero-img { height: 220px; }
}
`;
}

function rtlCss() {
  return `/* WordPress automatic RTL stylesheet */
html[dir="rtl"] body { direction: rtl; unicode-bidi: embed; text-align: right; }
html[dir="ltr"] body { direction: ltr; unicode-bidi: normal; text-align: left; }
`;
}

function functionsPhp(tpl: Template) {
  const d = getDesign(tpl);
  const cat = getCategory(tpl.category)!;
  const plugins = tpl.slug === "footwear-studio" ? [] : Array.from(new Set([...BASE_PLUGINS, ...d.plugins]));
  const td = `esmairo-${tpl.slug}`;
  const footwearSetup = tpl.slug === "footwear-studio" ? `
add_action( 'after_switch_theme', function () {
    $page_specs = array(
        'home' => array( 'Home', '' ),
        'about' => array( 'About the store', '<!-- wp:heading --><h2 class="wp-block-heading">A considered footwear edit</h2><!-- /wp:heading --><!-- wp:paragraph --><p>Introduce your shop, the brands and makers you carry, delivery details and the people behind the collection. Replace this starter copy in the WordPress editor.</p><!-- /wp:paragraph -->' ),
        'size-guide' => array( 'Fit and size guide', '<!-- wp:heading --><h2 class="wp-block-heading">Choose a comfortable fit</h2><!-- /wp:heading --><!-- wp:paragraph --><p>Measure both feet while standing and use the larger measurement. Add your own brand-specific size chart and product fit notes here; sizing varies between manufacturers.</p><!-- /wp:paragraph -->' ),
        'contact' => array( 'Contact', '[footwear_contact_form]' ),
    );
    $page_ids = array();
    foreach ( $page_specs as $slug => $spec ) {
        $page = get_page_by_path( $slug, OBJECT, 'page' );
        if ( $page ) { $page_ids[ $slug ] = (int) $page->ID; continue; }
        $id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $spec[0], 'post_name' => $slug, 'post_content' => $spec[1] ), true );
        if ( ! is_wp_error( $id ) ) $page_ids[ $slug ] = (int) $id;
    }
    if ( isset( $page_ids['home'] ) && 'posts' === get_option( 'show_on_front' ) && ! get_option( 'page_on_front' ) ) {
        update_option( 'show_on_front', 'page' );
        update_option( 'page_on_front', $page_ids['home'] );
    }
    $locations = get_nav_menu_locations();
    if ( empty( $locations['primary'] ) ) {
        $menu_id = wp_create_nav_menu( 'Footwear Studio' );
        if ( ! is_wp_error( $menu_id ) ) {
            foreach ( array( 'about', 'size-guide', 'contact' ) as $slug ) {
                if ( isset( $page_ids[ $slug ] ) ) wp_update_nav_menu_item( $menu_id, 0, array( 'menu-item-object-id' => $page_ids[ $slug ], 'menu-item-object' => 'page', 'menu-item-type' => 'post_type', 'menu-item-status' => 'publish' ) );
            }
            $locations['primary'] = $menu_id;
            set_theme_mod( 'nav_menu_locations', $locations );
        }
    }
} );

add_shortcode( 'footwear_contact_form', function () {
    return '<form class="esm-card esm-form" data-esm-ajax-form><label>Your name<input class="esm-input" type="text" name="name" autocomplete="name" required></label><label>Email or phone<input class="esm-input" type="text" name="phone" required></label><label>Message<textarea class="esm-input" name="note" rows="4" required></textarea></label><input type="text" name="website" tabindex="-1" autocomplete="off" style="position:absolute;opacity:0;height:0;width:0"><button type="submit" class="esm-btn">Send message</button><div class="esm-form-msg" data-esm-form-msg></div></form>';
} );
` : "";
  return `<?php
/**
 * ${tpl.name} — Complete Production WordPress Theme by ESMAIRO.
 * Compatible with Elementor, WooCommerce, Gutenberg, and RTL/LTR languages.
 *
 * @package ${td}
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'ESMAIRO_THEME_VERSION', '${themeVersion()}' );
define( 'ESMAIRO_TEMPLATE_SLUG', '${escapePhpSingle(tpl.slug)}' );

add_action( 'after_setup_theme', function () {
    load_theme_textdomain( '${td}', get_template_directory() . '/languages' );
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'automatic-feed-links' );
    add_theme_support( 'align-wide' );
    add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
    add_theme_support( 'custom-logo', array( 'height' => 72, 'width' => 220, 'flex-width' => true, 'flex-height' => true ) );
    add_theme_support( 'woocommerce' );
    add_theme_support( 'wc-product-gallery-zoom' );
    add_theme_support( 'wc-product-gallery-lightbox' );
    add_theme_support( 'wc-product-gallery-slider' );

    register_nav_menus( array(
        'primary' => __( 'منوی اصلی / Primary Menu', '${td}' ),
        'footer'  => __( 'منوی فوتر / Footer Menu', '${td}' ),
    ) );
} );
${footwearSetup}
add_action( 'widgets_init', function () {
    register_sidebar( array(
        'name'          => __( 'نوار کناری / Sidebar', '${td}' ),
        'id'            => 'sidebar-1',
        'before_widget' => '<section class="esm-card" style="margin-bottom:1rem">',
        'after_widget'  => '</section>',
        'before_title'  => '<h3 style="margin-top:0">',
        'after_title'   => '</h3>',
    ) );
} );

add_action( 'wp_enqueue_scripts', function () {
    if ( 'template' === get_theme_mod( 'esm_visual_mode', 'template' ) ) { wp_enqueue_style( '${td}-style', get_stylesheet_uri(), array(), ESMAIRO_THEME_VERSION ); }
    wp_enqueue_script( '${td}-js', get_template_directory_uri() . '/assets/js/theme.js', array(), ESMAIRO_THEME_VERSION, true );
    wp_localize_script( '${td}-js', 'ESMAIRO_TPL', array(
        'ajaxUrl' => admin_url( 'admin-ajax.php' ),
        'nonce'   => wp_create_nonce( 'esm_tpl_form' ),
    ) );
} );

/* WordPress Customizer: visually edit Hero, Contact, Hours & Color right in Appearance > Customize */
add_action( 'customize_register', function ( $wp_customize ) {
    $wp_customize->add_section( 'esm_brand_options', array(
        'title'    => __( 'تنظیمات قالب ESMAIRO', '${td}' ),
        'priority' => 25,
    ) );
    $fields = array(
        'esm_hero_title'    => array( 'عنوان اصلی (Hero)', '${escapePhpSingle(tpl.variant.fa)}' ),
        'esm_hero_subtitle' => array( 'توضیح زیر عنوان', '${escapePhpSingle(d.content.hero.fa)}' ),
        'esm_hero_cta'      => array( 'متن دکمه اصلی', '${escapePhpSingle(d.content.cta.fa)}' ),
        'esm_phone'         => array( 'شماره تماس', '021-00000000' ),
        'esm_address'       => array( 'آدرس', 'تهران، خیابان اصلی' ),
        'esm_hours'         => array( 'ساعات کاری', 'همه‌روزه ۹ تا ۲۱' ),
    );
    foreach ( $fields as $id => $meta ) {
        $wp_customize->add_setting( $id, array( 'default' => $meta[1], 'sanitize_callback' => 'sanitize_text_field' ) );
        $wp_customize->add_control( $id, array( 'label' => $meta[0], 'section' => 'esm_brand_options', 'type' => 'text' ) );
    }
    $wp_customize->add_setting( 'esm_visual_mode', array( 'default' => 'template', 'sanitize_callback' => function ( $value ) { return in_array( $value, array( 'template', 'current' ), true ) ? $value : 'template'; } ) );
    $wp_customize->add_control( 'esm_visual_mode', array( 'label' => 'ظاهر سایت', 'description' => 'برای حفظ سبک فعلی وردپرس، استایل اختصاصی این قالب را خاموش کنید؛ برای ظاهر قالب محصول، حالت قالب را انتخاب کنید.', 'section' => 'esm_brand_options', 'type' => 'select', 'choices' => array( 'current' => 'حفظ ظاهر فعلی وردپرس', 'template' => 'استفاده از ظاهر قالب نصب‌شده' ) ) );
} );

/* Working AJAX Booking / Contact / Order Form (delivers to WordPress admin email) */
function esm_tpl_handle_form() {
    check_ajax_referer( 'esm_tpl_form', 'nonce' );
    if ( ! empty( $_POST['website'] ) ) { wp_send_json_success( array( 'message' => 'درخواست ثبت شد.' ) ); }
    $name  = isset( $_POST['name'] ) ? sanitize_text_field( wp_unslash( $_POST['name'] ) ) : '';
    $phone = isset( $_POST['phone'] ) ? sanitize_text_field( wp_unslash( $_POST['phone'] ) ) : '';
    $note  = isset( $_POST['note'] ) ? sanitize_textarea_field( wp_unslash( $_POST['note'] ) ) : '';
    if ( '' === $name || '' === $phone ) {
        wp_send_json_error( array( 'message' => 'لطفاً نام و شماره تماس را وارد کنید.' ), 422 );
    }
    $to      = get_option( 'admin_email' );
    $subject = sprintf( '[%s] درخواست جدید از %s', get_bloginfo( 'name' ), $name );
    $body    = "نام: {$name}\nشماره تماس: {$phone}\nتوضیحات:\n{$note}\n";
    wp_mail( $to, $subject, $body );
    wp_send_json_success( array( 'message' => 'درخواست شما با موفقیت ارسال شد.' ) );
}
add_action( 'wp_ajax_esm_tpl_form', 'esm_tpl_handle_form' );
add_action( 'wp_ajax_nopriv_esm_tpl_form', 'esm_tpl_handle_form' );

/* Elementor Theme Builder + Native Graphical Widgets */
add_action( 'elementor/theme/register_locations', function ( $manager ) {
    $manager->register_all_core_location();
} );
if ( file_exists( get_template_directory() . '/inc/elementor-widgets.php' ) ) {
    require_once get_template_directory() . '/inc/elementor-widgets.php';
}

/* Recommended plugins: ${plugins.map((p) => PLUGINS[p].name).join(", ")} | Category: ${cat.short} */
`;
}

function elementorWidgetsPhp(tpl: Template) {
  const td = `esmairo-${tpl.slug}`;
  return `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

add_action( 'elementor/elements/categories_registered', function ( $manager ) {
    $manager->add_category( 'esmairo', array( 'title' => 'ESMAIRO', 'icon' => 'fa fa-plug' ) );
} );

add_action( 'elementor/widgets/register', function ( $widgets_manager ) {
    if ( ! class_exists( '\\Elementor\\Widget_Base' ) ) { return; }

    class Esmairo_Tpl_Hero_Widget extends \\Elementor\\Widget_Base {
        public function get_name() { return 'esmairo_tpl_hero'; }
        public function get_title() { return __( 'هیرو اختصاصی ESMAIRO', '${td}' ); }
        public function get_icon() { return 'eicon-banner'; }
        public function get_categories() { return array( 'esmairo' ); }
        protected function register_controls() {
            $this->start_controls_section( 'c', array( 'label' => 'محتوا' ) );
            $this->add_control( 'title', array( 'label' => 'عنوان', 'type' => \\Elementor\\Controls_Manager::TEXT, 'default' => '${escapePhpSingle(tpl.variant.fa)}' ) );
            $this->add_control( 'subtitle', array( 'label' => 'زیرعنوان', 'type' => \\Elementor\\Controls_Manager::TEXTAREA, 'default' => '${escapePhpSingle(tpl.desc.fa)}' ) );
            $this->add_control( 'btn', array( 'label' => 'دکمه', 'type' => \\Elementor\\Controls_Manager::TEXT, 'default' => 'شروع کنید' ) );
            $this->add_control( 'url', array( 'label' => 'لینک', 'type' => \\Elementor\\Controls_Manager::URL, 'default' => array( 'url' => '#contact' ) ) );
            $this->end_controls_section();
        }
        protected function render() {
            $s = $this->get_settings_for_display();
            echo '<section class="esm-hero"><div><h1>' . esc_html( $s['title'] ) . '</h1><p class="esm-muted">' . esc_html( $s['subtitle'] ) . '</p><div class="esm-actions"><a class="esm-btn" href="' . esc_url( $s['url']['url'] ?: '#contact' ) . '">' . esc_html( $s['btn'] ) . '</a></div></div></section>';
        }
    }

    class Esmairo_Tpl_Card_Widget extends \\Elementor\\Widget_Base {
        public function get_name() { return 'esmairo_tpl_card'; }
        public function get_title() { return __( 'کارت خدمات/محصول ESMAIRO', '${td}' ); }
        public function get_icon() { return 'eicon-info-box'; }
        public function get_categories() { return array( 'esmairo' ); }
        protected function register_controls() {
            $this->start_controls_section( 'c', array( 'label' => 'کارت' ) );
            $this->add_control( 'title', array( 'label' => 'عنوان', 'type' => \\Elementor\\Controls_Manager::TEXT, 'default' => 'خدمات ویژه' ) );
            $this->add_control( 'desc', array( 'label' => 'توضیح', 'type' => \\Elementor\\Controls_Manager::TEXTAREA, 'default' => '' ) );
            $this->add_control( 'price', array( 'label' => 'قیمت', 'type' => \\Elementor\\Controls_Manager::TEXT, 'default' => '' ) );
            $this->end_controls_section();
        }
        protected function render() {
            $s = $this->get_settings_for_display();
            echo '<article class="esm-card"><h3>' . esc_html( $s['title'] ) . '</h3><p class="esm-muted">' . esc_html( $s['desc'] ) . '</p>';
            if ( ! empty( $s['price'] ) ) { echo '<strong class="esm-accent">' . esc_html( $s['price'] ) . '</strong>'; }
            echo '</article>';
        }
    }

    $widgets_manager->register( new Esmairo_Tpl_Hero_Widget() );
    $widgets_manager->register( new Esmairo_Tpl_Card_Widget() );
} );
`;
}

function headerPhp(tpl: Template) {
  const td = `esmairo-${tpl.slug}`;
  const d = getDesign(tpl);
  const firstLetter = escapePhpSingle(tpl.variant.fa.slice(0, 1) || "E");
  return `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<?php if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'header' ) ) : ?>
<header class="esm-header">
  <div class="esm-wrap esm-header-inner">
    <a class="esm-brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">
      <?php if ( has_custom_logo() ) : the_custom_logo(); else : ?>
        <span class="esm-brand-mark"><?php echo esc_html( '${firstLetter}' ); ?></span>
        <span><?php bloginfo( 'name' ); ?></span>
      <?php endif; ?>
    </a>
    <nav class="esm-nav" aria-label="<?php esc_attr_e( 'Primary Menu', '${td}' ); ?>">
      <?php
      if ( has_nav_menu( 'primary' ) ) {
          wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false ) );
      } else {
          echo '<ul><li><a href="' . esc_url( home_url( '/' ) ) . '">${tpl.slug === "footwear-studio" ? "Home" : "خانه"}</a></li>'
             . '<li><a href="#${d.sections[0] ?? "services"}">${escapeHtml(tpl.slug === "footwear-studio" ? SECTION_TITLES[d.sections[0] ?? "services"].en : SECTION_TITLES[d.sections[0] ?? "services"].fa)}</a></li>'
             . '<li><a href="#contact">${tpl.slug === "footwear-studio" ? "Contact" : "تماس با ما"}</a></li></ul>';
      }
      ?>
    </nav>
    <div class="esm-header-tools">
      <button type="button" class="esm-icon-btn" data-esm-theme-toggle aria-label="Theme">◐</button>
      <?php if ( function_exists( 'wc_get_cart_url' ) ) : ?>
        <a class="esm-icon-btn" href="<?php echo esc_url( wc_get_cart_url() ); ?>" aria-label="Cart">🛍</a>
      <?php endif; ?>
      <button type="button" class="esm-icon-btn esm-menu-btn" data-esm-mobile-toggle aria-label="Menu">☰</button>
    </div>
  </div>
  <div class="esm-mobile-nav" data-esm-mobile-nav>
    <div class="esm-wrap">
      <?php
      if ( has_nav_menu( 'primary' ) ) {
          wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false ) );
      } else {
          echo '<ul><li><a href="' . esc_url( home_url( '/' ) ) . '">خانه</a></li><li><a href="#contact">تماس با ما</a></li></ul>';
      }
      ?>
    </div>
  </div>
</header>
<?php endif; ?>
`;
}

function footerPhp(tpl: Template) {
  return `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ?>
<?php if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'footer' ) ) : ?>
<footer class="esm-footer">
  <div class="esm-wrap">
    <div class="esm-footer-grid">
      <div>
        <strong><?php bloginfo( 'name' ); ?></strong>
        <p class="esm-muted" style="font-size:.88rem"><?php bloginfo( 'description' ); ?></p>
      </div>
      <div>
        <strong>دسترسی سریع</strong>
        <?php wp_nav_menu( array( 'theme_location' => 'footer', 'container' => false, 'fallback_cb' => false ) ); ?>
      </div>
      <div>
        <strong>اطلاعات تماس</strong>
        <p class="esm-muted" style="font-size:.86rem;margin:.4rem 0">تلفن: <?php echo esc_html( get_theme_mod( 'esm_phone', '021-00000000' ) ); ?></p>
        <p class="esm-muted" style="font-size:.86rem;margin:.4rem 0">آدرس: <?php echo esc_html( get_theme_mod( 'esm_address', 'تهران، خیابان اصلی' ) ); ?></p>
        <p class="esm-muted" style="font-size:.86rem;margin:.4rem 0">ساعات کاری: <?php echo esc_html( get_theme_mod( 'esm_hours', 'همه‌روزه ۹ تا ۲۱' ) ); ?></p>
      </div>
    </div>
    <p class="esm-footer-copy">&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> ESMAIRO</p>
  </div>
</footer>
<?php endif; ?>
<?php wp_footer(); ?>
</body>
</html>
`;
}

function renderSectionPhp(kind: SectionKind, tpl: Template): string {
  const d = getDesign(tpl);
  const imgs = templateImages(tpl).map((image) => bundledImage(tpl, image, "php"));
  const title = escapePhpSingle(tpl.slug === "footwear-studio" ? SECTION_TITLES[kind].en : SECTION_TITLES[kind].fa);
  const items = d.content.items;

  if (tpl.slug === "footwear-studio" && kind === "search") {
    return `    <section id="search" class="esm-section">
      <div class="esm-sec-head"><h2>${escapePhpSingle("پیدا کردن مدل مناسب")}</h2></div>
      <?php if ( class_exists( 'WooCommerce' ) ) : ?>
      <form class="esm-card esm-grid-2" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" style="align-items:end">
        <label>جستجوی مدل <input class="esm-input" type="search" name="shoe_search" value="<?php echo isset( $_GET['shoe_search'] ) ? esc_attr( sanitize_text_field( wp_unslash( $_GET['shoe_search'] ) ) ) : ''; ?>" placeholder="مثلاً کفش پیاده‌روی"></label>
        <label>گروه کفش <select class="esm-input" name="shoe_cat"><option value="">همه گروه‌ها</option><?php $shoe_cats = get_terms( array( 'taxonomy' => 'product_cat', 'hide_empty' => true ) ); if ( ! is_wp_error( $shoe_cats ) ) foreach ( $shoe_cats as $shoe_cat ) : ?><option value="<?php echo esc_attr( $shoe_cat->slug ); ?>" <?php selected( isset( $_GET['shoe_cat'] ) ? sanitize_title( wp_unslash( $_GET['shoe_cat'] ) ) : '', $shoe_cat->slug ); ?>><?php echo esc_html( $shoe_cat->name ); ?></option><?php endforeach; ?></select></label>
        <button class="esm-btn" type="submit">نمایش کفش‌ها</button>
      </form>
      <?php else : ?><p class="esm-card">جستجوی محصولات با نصب WooCommerce فعال می‌شود. محتوای این قالب بدون آن نیز قابل ویرایش است.</p><?php endif; ?>
    </section>`;
  }

  if (tpl.slug === "footwear-studio" && ["products", "latest", "best"].includes(kind)) {
    const order = kind === "latest" ? "'date'" : kind === "best" ? "'meta_value_num'" : "'menu_order'";
    const meta = kind === "best" ? "'meta_key' => '_total_sales', " : "";
    return `    <section id="${kind}" class="esm-section">
      <div class="esm-sec-head"><h2>${title}</h2></div>
      <?php if ( class_exists( 'WooCommerce' ) ) :
        $shoe_args = array( 'post_type' => 'product', 'post_status' => 'publish', 'posts_per_page' => 8, 's' => isset( $_GET['shoe_search'] ) ? sanitize_text_field( wp_unslash( $_GET['shoe_search'] ) ) : '', ${meta}'orderby' => ${order}, 'order' => 'DESC' );
        $shoe_cat = isset( $_GET['shoe_cat'] ) ? sanitize_title( wp_unslash( $_GET['shoe_cat'] ) ) : '';
        if ( $shoe_cat ) $shoe_args['tax_query'] = array( array( 'taxonomy' => 'product_cat', 'field' => 'slug', 'terms' => $shoe_cat ) );
        $shoe_products = new WP_Query( $shoe_args );
        if ( $shoe_products->have_posts() ) : ?><div class="esm-grid">
        <?php while ( $shoe_products->have_posts() ) : $shoe_products->the_post(); $shoe_product = wc_get_product( get_the_ID() ); if ( ! $shoe_product ) continue; ?>
          <article class="esm-card"><a href="<?php the_permalink(); ?>"><?php if ( has_post_thumbnail() ) { the_post_thumbnail( 'woocommerce_thumbnail', array( 'class' => 'esm-card-img' ) ); } ?><h3><?php the_title(); ?></h3></a>
          <p class="esm-muted"><?php echo esc_html( wp_strip_all_tags( $shoe_product->get_short_description() ) ); ?></p>
          <div class="esm-accent"><?php echo wp_kses_post( $shoe_product->get_price_html() ); ?></div></article>
        <?php endwhile; ?></div><?php wp_reset_postdata(); else : ?><p class="esm-card">محصولی در این گروه پیدا نشد. دسته‌های محصول را در پیشخوان تنظیم کنید.</p><?php endif; ?>
      <?php else : ?><p class="esm-card">برای نمایش محصولات واقعی، WooCommerce را از مخزن وردپرس نصب کنید؛ این افزونه اختیاری است و قالب به ESMAIRO وصل نمی‌شود.</p><?php endif; ?>
    </section>`;
  }

  if (kind === "offer") {
    const offerCards = items
      .slice(0, 3)
      .map(
        (it, i) =>
          `<div class="esm-card" style="color:var(--esm-text)"><img class="esm-card-img" style="height:110px" src="${imgs[i % imgs.length]}" alt="" loading="lazy"><h3>${escapeHtml(it.fa)}</h3><strong class="esm-accent">${(i + 1) * 180},000 تومان</strong></div>`,
      )
      .join("");
    return `    <section id="offer" class="esm-section">
      <div class="esm-offer">
        <div>
          <h2 style="margin:0">${title}</h2>
          <p style="opacity:.92;font-size:.92rem">${escapeHtml(d.content.hero.fa)}</p>
          <div class="esm-timer" data-esm-countdown="14400"><span>04</span><span>00</span><span>00</span></div>
        </div>
        <div class="esm-grid">${offerCards}</div>
      </div>
    </section>`;
  }

  if (kind === "carousel") {
    const slides = items
      .map(
        (it, i) =>
          `<article class="esm-card esm-carousel-item"><img class="esm-card-img" src="${imgs[i % imgs.length]}" alt="" loading="lazy"><h3>${escapeHtml(it.fa)}</h3><p class="esm-muted" style="font-size:.85rem">${escapeHtml(tpl.desc.fa)}</p></article>`,
      )
      .join("");
    return `    <section id="carousel" class="esm-section">
      <div class="esm-sec-head">
        <h2>${title}</h2>
        <div style="display:flex;gap:.4rem">
          <button type="button" class="esm-icon-btn" data-esm-slide="-1" aria-label="Prev">‹</button>
          <button type="button" class="esm-icon-btn" data-esm-slide="1" aria-label="Next">›</button>
        </div>
      </div>
      <div class="esm-carousel-wrap"><div class="esm-carousel-track" data-esm-track>${slides}</div></div>
    </section>`;
  }

  if (kind === "menu") {
    const rows = items
      .map(
        (it, i) =>
          `<div class="esm-menu-row"><strong>${escapeHtml(it.fa)}</strong><span class="esm-accent" style="font-weight:800">${(i + 2) * 85},000 تومان</span></div>`,
      )
      .join("");
    return `    <section id="menu" class="esm-section">
      <div class="esm-sec-head"><h2>${title}</h2></div>
      <div class="esm-grid-2">
        <div class="esm-card">${rows}</div>
        <div class="esm-card" style="padding:0;overflow:hidden"><img src="${imgs[0]}" alt="" style="width:100%;height:100%;min-height:240px;object-fit:cover" loading="lazy"></div>
      </div>
    </section>`;
  }

  if (kind === "products" || kind === "latest" || kind === "best") {
    const cards = items
      .map(
        (it, i) =>
          `<article class="esm-card"><img class="esm-card-img" src="${imgs[i % imgs.length]}" alt="" loading="lazy"><h3>${escapeHtml(it.fa)}</h3><p class="esm-muted" style="font-size:.85rem">${escapeHtml(tpl.desc.fa)}</p><strong class="esm-accent">${(i + 2) * 240},000 تومان</strong></article>`,
      )
      .join("");
    return `    <section id="${kind}" class="esm-section">
      <div class="esm-sec-head"><h2>${title}</h2></div>
      <?php if ( class_exists( 'WooCommerce' ) && shortcode_exists( 'products' ) ) : ?>
        <?php $wc_out = do_shortcode( '[products limit="4" columns="4"]' ); ?>
        <?php if ( strpos( $wc_out, 'product' ) !== false ) : echo $wc_out; else : ?>
          <div class="esm-grid">${cards}</div>
        <?php endif; ?>
      <?php else : ?>
        <div class="esm-grid">${cards}</div>
      <?php endif; ?>
    </section>`;
  }

  if (kind === "booking" || kind === "contact") {
    return `    <section id="${kind}" class="esm-section">
      <div class="esm-sec-head"><h2>${title}</h2></div>
      <div class="esm-grid-2">
        <form class="esm-card esm-form" data-esm-ajax-form>
          <input class="esm-input" type="text" name="name" required placeholder="نام و نام خانوادگی">
          <input class="esm-input" type="tel" name="phone" required dir="ltr" placeholder="شماره تماس">
          <textarea class="esm-input" name="note" rows="3" placeholder="توضیحات یا زمان مورد نظر..."></textarea>
          <input type="text" name="website" tabindex="-1" autocomplete="off" style="position:absolute;opacity:0;height:0;width:0">
          <button type="submit" class="esm-btn">${escapeHtml(d.content.cta.fa)}</button>
          <div class="esm-form-msg" data-esm-form-msg></div>
        </form>
        <div class="esm-card">
          <h3>اطلاعات مجموعه</h3>
          <p class="esm-muted">تلفن: <?php echo esc_html( get_theme_mod( 'esm_phone', '021-00000000' ) ); ?></p>
          <p class="esm-muted">آدرس: <?php echo esc_html( get_theme_mod( 'esm_address', 'تهران، خیابان اصلی' ) ); ?></p>
          <p class="esm-muted">ساعات کاری: <?php echo esc_html( get_theme_mod( 'esm_hours', 'همه‌روزه ۹ تا ۲۱' ) ); ?></p>
        </div>
      </div>
    </section>`;
  }

  if (kind === "stats") {
    const boxes = items
      .map((it, i) => `<div class="esm-stat-box"><strong>${(i + 2) * 140}+</strong><span class="esm-muted">${escapeHtml(it.fa)}</span></div>`)
      .join("");
    return `    <section id="stats" class="esm-section"><div class="esm-grid">${boxes}</div></section>`;
  }

  if (kind === "posts") {
    return `    <section id="posts" class="esm-section">
      <div class="esm-sec-head"><h2>${title}</h2></div>
      <div class="esm-grid">
        <?php
        $q = new WP_Query( array( 'posts_per_page' => 4, 'ignore_sticky_posts' => true ) );
        if ( $q->have_posts() ) :
          while ( $q->have_posts() ) : $q->the_post(); ?>
            <article class="esm-card">
              <?php if ( has_post_thumbnail() ) { the_post_thumbnail( 'medium', array( 'class' => 'esm-card-img' ) ); } ?>
              <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
              <div class="esm-muted" style="font-size:.85rem"><?php the_excerpt(); ?></div>
            </article>
          <?php endwhile; wp_reset_postdata();
        else : ?>
          ${items.map((it, i) => `<article class="esm-card"><img class="esm-card-img" src="${imgs[i % imgs.length]}" alt="" loading="lazy"><h3>${escapeHtml(it.fa)}</h3><p class="esm-muted" style="font-size:.85rem">${escapeHtml(tpl.desc.fa)}</p></article>`).join("")}
        <?php endif; ?>
      </div>
    </section>`;
  }

  // Default rich card grid (services, gallery, team, pricing, classifieds, testimonials, search)
  const cards = items
    .map(
      (it, i) =>
        `<article class="esm-card"><img class="esm-card-img" src="${imgs[i % imgs.length]}" alt="" loading="lazy"><h3>${escapeHtml(it.fa)}</h3><p class="esm-muted" style="font-size:.85rem">${escapeHtml(tpl.desc.fa)}</p></article>`,
    )
    .join("");
  return `    <section id="${kind}" class="esm-section">
      <div class="esm-sec-head"><h2>${title}</h2></div>
      <div class="esm-grid">${cards}</div>
    </section>`;
}

function frontPagePhp(tpl: Template) {
  const d = getDesign(tpl);
  const cat = getCategory(tpl.category)!;
  const heroImg = bundledImage(tpl, templateImages(tpl)[0], "php");
  const sectionsPhp = d.sections.map((kind) => renderSectionPhp(kind, tpl)).join("\n");

  return `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
$has_custom_content = false;
if ( is_page() && have_posts() ) {
    the_post();
    if ( '' !== trim( get_the_content() ) ) {
        $has_custom_content = true;
    }
}
?>
<main class="esm-main">
  <div class="esm-wrap">
    <?php if ( $has_custom_content ) : ?>
      <article <?php post_class(); ?>><?php the_content(); ?></article>
    <?php else : ?>
      <section class="esm-hero">
        <div>
          <span class="esm-tag">${escapeHtml(tpl.slug === "footwear-studio" ? "Footwear · New collection" : cat.label.fa)}</span>
          <h1><?php echo esc_html( get_theme_mod( 'esm_hero_title', '${escapePhpSingle(tpl.slug === "footwear-studio" ? "Every step, considered" : tpl.variant.fa)}' ) ); ?></h1>
          <p class="esm-muted"><?php echo esc_html( get_theme_mod( 'esm_hero_subtitle', '${escapePhpSingle(tpl.slug === "footwear-studio" ? d.content.hero.en : d.content.hero.fa)}' ) ); ?></p>
          <div class="esm-actions">
            <a class="esm-btn" href="#contact"><?php echo esc_html( get_theme_mod( 'esm_hero_cta', '${escapePhpSingle(tpl.slug === "footwear-studio" ? d.content.cta.en : d.content.cta.fa)}' ) ); ?></a>
            <a class="esm-btn esm-btn-ghost" href="#${d.sections[0] ?? "contact"}">${escapeHtml(SECTION_TITLES[d.sections[0] ?? "services"].fa)}</a>
          </div>
        </div>
        <img class="esm-hero-img" src="${heroImg}" alt="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>">
      </section>
${sectionsPhp}
    <?php endif; ?>
  </div>
</main>
<?php get_footer(); ?>
`;
}

function indexPhp(tpl: Template) {
  const td = `esmairo-${tpl.slug}`;
  return `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?>
<main class="esm-main">
  <div class="esm-wrap">
    <div class="esm-grid">
      <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
        <article <?php post_class( 'esm-card' ); ?>>
          <?php if ( has_post_thumbnail() ) { the_post_thumbnail( 'medium', array( 'class' => 'esm-card-img' ) ); } ?>
          <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
          <div class="esm-muted"><?php the_excerpt(); ?></div>
        </article>
      <?php endwhile; else : ?>
        <p class="esm-muted"><?php esc_html_e( 'محتوایی یافت نشد.', '${td}' ); ?></p>
      <?php endif; ?>
    </div>
    <div style="margin-top:1.5rem"><?php the_posts_pagination(); ?></div>
  </div>
</main>
<?php get_footer(); ?>
`;
}

function pagePhp() {
  return `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?>
<main class="esm-main">
  <div class="esm-wrap">
    <?php while ( have_posts() ) : the_post(); ?>
      <article <?php post_class(); ?>><?php the_content(); ?></article>
    <?php endwhile; ?>
  </div>
</main>
<?php get_footer(); ?>
`;
}

function singlePhp() {
  return `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?>
<main class="esm-main">
  <div class="esm-wrap">
    <?php while ( have_posts() ) : the_post(); ?>
      <article <?php post_class( 'esm-card' ); ?>>
        <?php if ( has_post_thumbnail() ) { the_post_thumbnail( 'large', array( 'class' => 'esm-hero-img', 'style' => 'margin-bottom:1.25rem' ) ); } ?>
        <h1><?php the_title(); ?></h1>
        <div><?php the_content(); ?></div>
      </article>
      <?php if ( comments_open() || get_comments_number() ) { comments_template(); } ?>
    <?php endwhile; ?>
  </div>
</main>
<?php get_footer(); ?>
`;
}

function archivePhp() {
  return `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?>
<main class="esm-main">
  <div class="esm-wrap">
    <div class="esm-card" style="margin-bottom:1.5rem">
      <h1><?php the_archive_title(); ?></h1>
      <div class="esm-muted"><?php the_archive_description(); ?></div>
    </div>
    <div class="esm-grid">
      <?php while ( have_posts() ) : the_post(); ?>
        <article <?php post_class( 'esm-card' ); ?>>
          <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
          <div class="esm-muted"><?php the_excerpt(); ?></div>
        </article>
      <?php endwhile; ?>
    </div>
    <div style="margin-top:1.5rem"><?php the_posts_pagination(); ?></div>
  </div>
</main>
<?php get_footer(); ?>
`;
}

function searchPhp() {
  return `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?>
<main class="esm-main">
  <div class="esm-wrap">
    <div class="esm-card" style="margin-bottom:1.5rem">
      <h1>نتایج جستجو: <?php echo esc_html( get_search_query() ); ?></h1>
      <?php get_search_form(); ?>
    </div>
    <div class="esm-grid">
      <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
        <article <?php post_class( 'esm-card' ); ?>>
          <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
          <div class="esm-muted"><?php the_excerpt(); ?></div>
        </article>
      <?php endwhile; else : ?>
        <p class="esm-muted">نتیجه‌ای پیدا نشد.</p>
      <?php endif; ?>
    </div>
  </div>
</main>
<?php get_footer(); ?>
`;
}

function woocommercePhp() {
  return `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?>
<main class="esm-main">
  <div class="esm-wrap esm-card">
    <?php if ( function_exists( 'woocommerce_content' ) ) { woocommerce_content(); } ?>
  </div>
</main>
<?php get_footer(); ?>
`;
}

function sidebarPhp() {
  return `<?php if ( ! defined( 'ABSPATH' ) || ! is_active_sidebar( 'sidebar-1' ) ) { return; } ?>
<aside class="esm-sidebar"><?php dynamic_sidebar( 'sidebar-1' ); ?></aside>
`;
}

function commentsPhp() {
  return `<?php if ( post_password_required() ) { return; } ?>
<section class="esm-card" style="margin-top:1.5rem">
  <?php if ( have_comments() ) : ?>
    <h3><?php comments_number(); ?></h3>
    <ol><?php wp_list_comments(); ?></ol>
  <?php endif; ?>
  <?php comment_form(); ?>
</section>
`;
}

function notFoundPhp(tpl: Template) {
  const td = `esmairo-${tpl.slug}`;
  return `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } get_header(); ?>
<main class="esm-main">
  <div class="esm-wrap">
    <div class="esm-card" style="text-align:center;padding:3rem 1.5rem">
      <h1>404</h1>
      <p class="esm-muted"><?php esc_html_e( 'صفحه مورد نظر پیدا نشد.', '${td}' ); ?></p>
      <a class="esm-btn" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'خانه', '${td}' ); ?></a>
    </div>
  </div>
</main>
<?php get_footer(); ?>
`;
}

function themeJs(tpl: Template) {
  return `(function () {
  var key = 'esmairo-theme-${tpl.slug}';
  var root = document.documentElement;
  function apply(mode) {
    root.classList.toggle('esm-dark', mode === 'dark');
    root.classList.toggle('esm-light', mode === 'light');
  }
  try {
    var saved = localStorage.getItem(key);
    if (saved === 'dark' || saved === 'light') apply(saved);
  } catch (e) {}

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-esm-theme-toggle]')) {
      var next = root.classList.contains('esm-dark') ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem(key, next); } catch (err) {}
    } else if (t.closest('[data-esm-mobile-toggle]')) {
      var nav = document.querySelector('[data-esm-mobile-nav]');
      if (nav) nav.classList.toggle('open');
    } else {
      var slideBtn = t.closest('[data-esm-slide]');
      if (slideBtn) {
        var dir = Number(slideBtn.getAttribute('data-esm-slide')) || 1;
        var track = document.querySelector('[data-esm-track]');
        if (track) track.scrollBy({ left: dir * 280, behavior: 'smooth' });
      }
    }
  });

  // Countdown timers
  document.querySelectorAll('[data-esm-countdown]').forEach(function (el) {
    var left = Number(el.getAttribute('data-esm-countdown')) || 14400;
    function tick() {
      var h = Math.floor(left / 3600), m = Math.floor((left % 3600) / 60), s = left % 60;
      var spans = el.querySelectorAll('span');
      if (spans.length === 3) {
        spans[0].textContent = String(h).padStart(2, '0');
        spans[1].textContent = String(m).padStart(2, '0');
        spans[2].textContent = String(s).padStart(2, '0');
      }
      if (left > 0) left--;
    }
    tick();
    setInterval(tick, 1000);
  });

  // AJAX Booking / Contact forms
  document.querySelectorAll('[data-esm-ajax-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var cfg = window.ESMAIRO_TPL || {};
      var msg = form.querySelector('[data-esm-form-msg]');
      var fd = new FormData(form);
      fd.append('action', 'esm_tpl_form');
      fd.append('nonce', cfg.nonce || '');
      fetch(cfg.ajaxUrl || '/wp-admin/admin-ajax.php', { method: 'POST', body: fd, credentials: 'same-origin' })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (msg) {
            msg.className = 'esm-form-msg ' + (res && res.success ? 'ok' : 'err');
            msg.textContent = (res && res.data && res.data.message) || 'ثبت شد.';
          }
          if (res && res.success) form.reset();
        })
        .catch(function () {
          if (msg) { msg.className = 'esm-form-msg err'; msg.textContent = 'خطا در ارسال درخواست.'; }
        });
    });
  });
})();
`;
}

export function readmeTxt(tpl: Template): { readme: string; licenseNote: string } {
  const cat = getCategory(tpl.category)!;
  const d = getDesign(tpl);
  const plugins = tpl.slug === "footwear-studio" ? [] : Array.from(new Set([...BASE_PLUGINS, ...d.plugins])).map((p) => `- ${PLUGINS[p].name}`);
  return {
    readme: `${tpl.name} (${tpl.localizedName.fa})
==========================================
Slug: ${tpl.slug}
Category: ${cat.short} (${cat.label.fa})
Layout: ${d.layoutName.en}
${tpl.slug === "footwear-studio" ? "Languages: Preview descriptions are supplied in fa/ar/en; the installed WordPress theme does not ship a live language switch or complete site translations. WordPress follows the language selected during site setup." : "Languages: Persian (fa), Arabic (ar), English (en) + RTL/LTR"}

Installation
------------
1. In WordPress go to Appearance > Themes > Add New > Upload Theme.
2. Upload this ZIP file directly (do NOT extract it first) and Activate.
3. Customize texts, phone, address and hours in Appearance > Customize > تنظیمات قالب ESMAIRO.
4. Optional: edit any page visually with Elementor (widgets under "ESMAIRO").

${tpl.slug === "footwear-studio" ? "Plugin notes\n-------------\nNo plugin is required for theme installation or editing. Gutenberg is built into WordPress. WooCommerce is optional and supplies live products, categories, search and price data; without it, the theme displays a setup note rather than sample inventory. Elementor is optional.\n\nMedia and network\n------------------\nThe footwear illustrations are original local SVG assets included in this ZIP. The theme does not load product photos from a third-party CDN and does not require a connection to ESMAIRO.\n" : `Recommended plugins\n-------------------\n${plugins.join("\\n")}\n`}
Website: https://esmairo.com
`,
    licenseNote: `License: commercial single-site license by ESMAIRO.\nTemplate: ${tpl.name} (${tpl.slug})\n`,
  };
}

function loadBundledFonts(): { name: string; content: Uint8Array }[] {
  const cwd = process.cwd();
  const list = ["estedad-arabic-variable.woff2", "estedad-latin-variable.woff2"];
  const out: { name: string; content: Uint8Array }[] = [];
  for (const file of list) {
    const abs = path.join(cwd, "assets", "fonts", file);
    if (existsSync(abs)) {
      out.push({ name: `assets/fonts/${file}`, content: readFileSync(abs) });
    }
  }
  return out;
}

export function templateFiles(tpl: Template): { name: string; content: string | Uint8Array }[] {
  const { readme, licenseNote } = readmeTxt(tpl);
  const d = getDesign(tpl);
  const brandedScreenshot = path.join(process.cwd(), "screenshot.png");
  const screenshot = tpl.slug === "footwear-studio"
    ? createThemeScreenshotPng(d.hue, d.sat, d.tone === "deep")
    : existsSync(brandedScreenshot) ? readFileSync(brandedScreenshot) : createThemeScreenshotPng(d.hue, d.sat, d.tone === "deep");
  return [
    { name: "style.css", content: styleCss(tpl) },
    { name: "rtl.css", content: rtlCss() },
    { name: "functions.php", content: functionsPhp(tpl) },
    { name: "inc/elementor-widgets.php", content: elementorWidgetsPhp(tpl) },
    { name: "header.php", content: headerPhp(tpl) },
    { name: "footer.php", content: footerPhp(tpl) },
    { name: "front-page.php", content: frontPagePhp(tpl) },
    { name: "index.php", content: indexPhp(tpl) },
    { name: "page.php", content: pagePhp() },
    { name: "single.php", content: singlePhp() },
    { name: "archive.php", content: archivePhp() },
    { name: "search.php", content: searchPhp() },
    { name: "sidebar.php", content: sidebarPhp() },
    { name: "comments.php", content: commentsPhp() },
    { name: "woocommerce.php", content: woocommercePhp() },
    { name: "404.php", content: notFoundPhp(tpl) },
    { name: "screenshot.png", content: screenshot },
    { name: "assets/js/theme.js", content: themeJs(tpl) },
    ...loadBundledFonts(),
    ...(tpl.slug === "footwear-studio" ? ["studio-runner.svg", "studio-derby.svg", "studio-trail.svg"].map((file) => ({
      name: `assets/images/products/${file}`,
      content: readFileSync(path.join(process.cwd(), "public", "product-art", file), "utf8"),
    })) : []),
    { name: "preview.html", content: templateHtml(tpl, "fa") },
    { name: "preview-ar.html", content: templateHtml(tpl, "ar") },
    { name: "preview-en.html", content: templateHtml(tpl, "en") },
    {
      name: `languages/esmairo-${tpl.slug}.pot`,
      content: `# ${tpl.name} translations\nmsgid ""\nmsgstr ""\n"MIME-Version: 1.0\\n"\n"Content-Type: text/plain; charset=UTF-8\\n"\n"Content-Transfer-Encoding: 8bit\\n"\n`,
    },
    { name: "LICENSE.txt", content: licenseNote },
    { name: "readme.txt", content: readme },
  ];
}
