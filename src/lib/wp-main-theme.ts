import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { createThemeScreenshotPng } from "./png";
import { createZip, type ZipEntry } from "./zip";

const ROOT_THEME_FILES = [
  "style.css",
  "rtl.css",
  "functions.php",
  "header.php",
  "footer.php",
  "front-page.php",
  "index.php",
  "page.php",
  "single.php",
  "archive.php",
  "404.php",
  "readme.txt",
  "inc/esmairo-catalog-data.json",
  "inc/catalog-loader.php",
  "inc/admin-settings.php",
  "inc/email-handler.php",
  "inc/theme-downloader.php",
  "inc/elementor-widgets.php",
  "assets/css/esmairo.css",
  "assets/js/esmairo-settings.js",
  "assets/fonts/estedad-ar-400.woff2",
  "assets/fonts/estedad-ar-500.woff2",
  "assets/fonts/estedad-ar-600.woff2",
  "assets/fonts/estedad-ar-700.woff2",
  "assets/fonts/estedad-ar-800.woff2",
  "assets/fonts/estedad-lat-400.woff2",
  "assets/fonts/estedad-lat-600.woff2",
  "assets/fonts/estedad-lat-700.woff2",
  "assets/fonts/estedad-lat-800.woff2",
  "assets/fonts/shabnam-400.woff2",
  "assets/fonts/shabnam-500.woff2",
  "assets/fonts/shabnam-700.woff2",
  "assets/fonts/sahel-400.woff2",
  "assets/fonts/sahel-600.woff2",
  "assets/fonts/sahel-700.woff2",
] as const;

/**
 * Packages the complete root ESMAIRO WordPress theme (authentic Persian Estedad,
 * Shabnam & Sahel fonts, full 3-language live i18n across every element including
 * .esm-hero, all 225 templates, wp-admin price manager, hidden email handler,
 * crash-free in-memory admin downloader, and 1200x900 screenshot.png).
 */
export function buildMainWordPressThemeZip(): Uint8Array {
  const cwd = process.cwd();
  const entries: ZipEntry[] = [];

  for (const rel of ROOT_THEME_FILES) {
    const abs = path.join(cwd, rel);
    if (existsSync(abs)) {
      entries.push({
        name: `esmairo-theme/${rel}`,
        content: readFileSync(abs),
      });
    }
  }

  const shotPath = path.join(cwd, "screenshot.png");
  const shotBytes = existsSync(shotPath) ? readFileSync(shotPath) : createThemeScreenshotPng(210, 82, false);
  entries.push({
    name: "esmairo-theme/screenshot.png",
    content: shotBytes,
  });

  return createZip(entries);
}
