import { readFileSync, writeFileSync } from "node:fs";

const version = readFileSync(new URL("../VERSION", import.meta.url), "utf8").trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error("VERSION must be a semantic version, for example 2.3.0");

function update(path, transform) {
  const before = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  const after = transform(before);
  if (after !== before) writeFileSync(new URL(`../${path}`, import.meta.url), after);
}

update("style.css", (css) => css.replace(/^Version:\s*[^\r\n]+/m, `Version: ${version}`));
update("functions.php", (php) => php.replace(/'2\.2\.0'/g, `'${version}'`));
update("inc/theme-downloader.php", (php) => php.replace(/: '2\.2\.0';/g, `: '${version}';`));
update("src/lib/template-package.ts", (ts) => ts.replace(/"2\.2\.0"/g, `"${version}"`));
console.log(`Synchronized the ESMAIRO parent and generated product theme versions to ${version}.`);
