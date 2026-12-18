#!/usr/bin/env python3
"""Build the installable ESMAIRO WordPress theme archive from the source manifest."""
from pathlib import Path
import re
import zipfile

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "src/lib/wp-main-theme.ts"
OUTPUT = ROOT / "artifacts/esmairo-wordpress-theme.zip"

source = MANIFEST.read_text(encoding="utf-8")
try:
    block = source.split("const ROOT_THEME_FILES = [", 1)[1].split("] as const", 1)[0]
except IndexError as exc:
    raise SystemExit("Could not locate ROOT_THEME_FILES in src/lib/wp-main-theme.ts") from exc
files = re.findall(r'"([^\"]+)"', block)
if not files:
    raise SystemExit("Theme source manifest is empty")

version = (ROOT / "VERSION").read_text(encoding="utf-8").strip()
if not re.fullmatch(r"\d+\.\d+\.\d+", version):
    raise SystemExit("VERSION must contain a semantic version such as 2.2.11")
if "style.css" not in files:
    raise SystemExit("Theme source manifest must include style.css")

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(OUTPUT, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=8) as archive:
    archive.writestr("esmairo-theme/", "")
    for relative_path in files:
        source_path = ROOT / relative_path
        if not source_path.is_file():
            raise SystemExit(f"Missing theme package file: {relative_path}")
        data = source_path.read_bytes()
        if relative_path == "style.css":
            css = data.decode("utf-8")
            if not re.search(r"^Theme Name:\s*.+$", css, re.MULTILINE):
                raise SystemExit("style.css is missing its Theme Name header")
            if not re.search(r"^Version:\s*.+$", css, re.MULTILINE):
                raise SystemExit("style.css is missing its Version header")
            data = re.sub(r"^Version:\s*[^\r\n]+", f"Version: {version}", css, count=1, flags=re.MULTILINE).encode("utf-8")
        archive.writestr(f"esmairo-theme/{relative_path}", data)
    screenshot = ROOT / "screenshot.png"
    if screenshot.is_file():
        archive.write(screenshot, "esmairo-theme/screenshot.png")

with zipfile.ZipFile(OUTPUT) as archive:
    invalid_entry = archive.testzip()
    if invalid_entry:
        raise SystemExit(f"ZIP integrity check failed at {invalid_entry}")
    names = archive.namelist()
    style_paths = [name for name in names if name.endswith("/style.css")]
    if style_paths != ["esmairo-theme/style.css"]:
        raise SystemExit(f"Expected one theme stylesheet at esmairo-theme/style.css; found {style_paths}")
    packaged_css = archive.read("esmairo-theme/style.css").decode("utf-8")
    packaged_version = re.search(r"^Version:\s*(.+)$", packaged_css, re.MULTILINE)
    if not packaged_version or packaged_version.group(1).strip() != version:
        raise SystemExit("Packaged style.css version does not match VERSION")
    if "esmairo-theme/screenshot.png" not in names:
        raise SystemExit("Theme package is missing screenshot.png")
    removed_demo_paths = (
        "inc/starter-templates.php",
        "assets/css/esmairo-demos.css",
        "assets/js/esmairo-starter-templates.js",
    )
    for removed in removed_demo_paths:
        if f"esmairo-theme/{removed}" in names:
            raise SystemExit(f"Removed starter-demo file is still packaged: {removed}")
    if any(name.startswith("esmairo-theme/assets/images/demos/") for name in names):
        raise SystemExit("Starter-demo artwork must not be included in the theme package")
    for relative_path in (
        "assets/images/guides/wordpress/themes-screen.png",
        "assets/images/guides/wordpress/upload-theme-button.png",
        "assets/images/guides/wordpress/choose-theme-file.jpg",
        "assets/images/guides/wordpress/install-success.png",
        "assets/images/guides/android-play-protect.png",
        "assets/images/guides/windows-app-browser-control.png",
    ):
        expected = f"esmairo-theme/{relative_path}"
        if expected not in names:
            raise SystemExit(f"Missing real installation guide screenshot: {expected}")

print(f"Built {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size:,} bytes, {len(files)} source files).")
