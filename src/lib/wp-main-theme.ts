import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { createThemeScreenshotPng } from "./png";
import { createZip, type ZipEntry } from "./zip";

const ROOT_THEME_FILES = [
  "VERSION",
  "style.css",
  "rtl.css",
  "functions.php",
  "header.php",
  "footer.php",
  "front-page.php",
  "index.php",
  "page.php",
  "single.php",
  "single-esmairo_template.php",
  "single-esmairo_app.php",
  "comments.php",
  "archive.php",
  "404.php",
  "readme.txt",
  "inc/esmairo-catalog-data.json",
  "inc/catalog-loader.php",
  "inc/catalog-products.php",
  "inc/admin-settings.php",
  "inc/email-handler.php",
  "inc/theme-downloader.php",
  "inc/elementor-widgets.php",
  "inc/starter-templates.php",
  "assets/css/esmairo-demos.css",
  "assets/css/esmairo.css",
  "assets/js/esmairo-starter-templates.js",
  "assets/images/demos/README.txt",
  "assets/images/demos/footwear.svg",
  "assets/images/demos/fashion.svg",
  "assets/images/demos/digital.svg",
  "assets/images/demos/interiors.svg",
  "assets/images/demos/cafe.svg",
  "assets/images/demos/agency.svg",
  "assets/js/esmairo-settings.js",
  "assets/fonts/estedad-arabic-variable.woff2",
  "assets/fonts/estedad-latin-variable.woff2",
  "assets/images/guides/windows-app-browser-control.png",
  "assets/images/guides/android-play-protect.png",
  "assets/images/guides/wordpress/step-1.svg",
  "assets/images/guides/wordpress/step-2.svg",
  "assets/images/guides/wordpress/step-3.svg",
  "assets/images/guides/wordpress/step-4.svg",
  "assets/images/guides/android/step-1.svg",
  "assets/images/guides/android/step-2.svg",
  "assets/images/guides/android/step-3.svg",
  "assets/images/guides/android/step-4.svg",
  "assets/images/guides/windows/step-1.svg",
  "assets/images/guides/windows/step-2.svg",
  "assets/images/guides/windows/step-3.svg",
  "assets/images/guides/windows/step-4.svg",
  "assets/images/previews/clinic-reception.jpg",
  "assets/images/previews/fashion-boutique.jpg",
  "assets/images/previews/gourmet-dining.jpg",
  "assets/images/previews/coworking-office.jpg",
  "assets/images/SOURCES.md",
] as const;

/**
 * Packages the complete root ESMAIRO WordPress theme (self-hosted Estedad variable
 * font, single active footwear catalog entry, native WordPress product management, template
 * review/preview pages, admin price tools, hidden email handler,
 * crash-free in-memory admin downloader, and 1200x900 screenshot.png).
 */
function readThemeVersion(cwd: string): string {
  const version = readFileSync(path.join(cwd, "VERSION"), "utf8").trim();
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error("VERSION must contain a semantic version such as 2.2.1");
  }
  return version;
}

export function buildMainWordPressThemeZip(): Uint8Array {
  const cwd = process.cwd();
  const version = readThemeVersion(cwd);
  const entries: ZipEntry[] = [];

  for (const rel of ROOT_THEME_FILES) {
    const abs = path.join(cwd, rel);
    if (existsSync(abs)) {
      let content = readFileSync(abs);
      if (rel === "style.css") {
        const css = content.toString("utf8");
        if (!/^Theme Name:\s*.+$/m.test(css) || !/^Version:\s*.+$/m.test(css)) {
          throw new Error("style.css must contain valid Theme Name and Version headers");
        }
        content = Buffer.from(css.replace(/^Version:\s*[^\r\n]+/m, `Version: ${version}`), "utf8");
      }
      entries.push({
        name: `esmairo-theme/${rel}`,
        content,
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
