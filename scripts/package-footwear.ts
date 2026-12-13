import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { TEMPLATES } from "../src/lib/catalog";
import { templateFiles } from "../src/lib/template-package";
import { createZip } from "../src/lib/zip";

const product = TEMPLATES.find((template) => template.slug === "footwear-studio");
assert.ok(product, "Active Footwear Studio catalog item is missing");

const files = templateFiles(product);
const required = [
  "style.css",
  "functions.php",
  "header.php",
  "footer.php",
  "front-page.php",
  "page.php",
  "assets/images/products/studio-runner.svg",
  "assets/images/products/studio-derby.svg",
  "assets/images/products/studio-trail.svg",
  "preview-en.html",
  "preview-ar.html",
  "preview.html",
];
const names = new Set(files.map((file) => file.name));
for (const entry of required) assert.ok(names.has(entry), `Package is missing ${entry}`);

for (const file of files) {
  if (!file.name.endsWith(".php") && !file.name.endsWith(".html")) continue;
  const content = String(file.content);
  assert.ok(!content.includes("images.pexels.com"), `${file.name} references an external stock-image CDN`);
}

const zip = createZip(files.map((file) => ({
  name: `esmairo-${product.slug}/${file.name}`,
  content: file.content,
})));
assert.equal(Buffer.from(zip).subarray(0, 2).toString("ascii"), "PK", "Output is not a ZIP archive");

const output = path.join(process.cwd(), "artifacts", "footwear-studio.zip");
mkdirSync(path.dirname(output), { recursive: true });
writeFileSync(output, zip);
console.log(`Built ${output} (${zip.byteLength.toLocaleString()} bytes, ${files.length} theme files).`);
