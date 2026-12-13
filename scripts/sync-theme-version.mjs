import { readFileSync, writeFileSync } from "node:fs";

const versionPath = new URL("../VERSION", import.meta.url);
const currentVersion = readFileSync(versionPath, "utf8").trim();
if (!/^\d+\.\d+\.\d+$/.test(currentVersion)) {
  throw new Error("VERSION must be a semantic version, for example 2.3.0");
}

// CI passes the workflow run number and attempt so even a rerun gets its own version.
// The run number forms the monotonic patch sequence; the attempt occupies its final four digits.
const runNumber = process.argv[2];
const runAttempt = process.argv[3] ?? "1";
let version = currentVersion;
if (runNumber !== undefined) {
  if (!/^\d+$/.test(runNumber) || Number(runNumber) < 1 || !Number.isSafeInteger(Number(runNumber))) {
    throw new Error("Build run number must be a positive safe integer");
  }
  if (!/^\d+$/.test(runAttempt) || Number(runAttempt) < 1 || Number(runAttempt) > 9999) {
    throw new Error("Build run attempt must be an integer from 1 to 9999");
  }
  const [major, minor] = currentVersion.split(".").map(Number);
  version = `${major}.${minor}.${Number(runNumber) * 10000 + Number(runAttempt)}`;
  writeFileSync(versionPath, `${version}\n`);
}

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
