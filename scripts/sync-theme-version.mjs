import { readFileSync, writeFileSync } from "node:fs";

const versionPath = new URL("../VERSION", import.meta.url);
const currentVersion = readFileSync(versionPath, "utf8").trim();
if (!/^\d+\.\d+\.\d+$/.test(currentVersion)) {
  throw new Error("VERSION must be a semantic version, for example 2.2.11");
}

// VERSION is the release baseline and stays identical in source, CI, and the ZIP.
const version = currentVersion;

function update(path, transform) {
  const file = new URL(`../${path}`, import.meta.url);
  const before = readFileSync(file, "utf8");
  const after = transform(before);
  if (after !== before) writeFileSync(file, after);
}

const replaceVersionLiterals = (text, quote) =>
  text.replace(new RegExp(`(${quote})\\d+\\.\\d+\\.\\d+\\1`, "g"), `${quote}${version}${quote}`);

update("style.css", (css) => css.replace(/^Version:\s*[^\r\n]+/m, `Version: ${version}`));
update("functions.php", (php) => replaceVersionLiterals(php, "'"));
update("inc/catalog-loader.php", (php) =>
  php.replace(
    /(\$record\['version'\] = defined\( 'ESMAIRO_VERSION' \) \? ESMAIRO_VERSION : )'\d+\.\d+\.\d+'/,
    `$1'${version}'`,
  ),
);
update("inc/theme-downloader.php", (php) => replaceVersionLiterals(php, "'"));
update("single-esmairo_template.php", (php) => replaceVersionLiterals(php, "'"));
update("assets/js/esmairo-settings.js", (js) => replaceVersionLiterals(js, "'"));
update("src/lib/template-package.ts", (ts) => replaceVersionLiterals(ts, '"'));
console.log(`Synchronized the ESMAIRO parent and generated product theme versions to ${version}.`);
