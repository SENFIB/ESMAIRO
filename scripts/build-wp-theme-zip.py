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

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(OUTPUT, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=8) as archive:
    archive.writestr("esmairo-theme/", "")
    for relative_path in files:
        source_path = ROOT / relative_path
        if not source_path.is_file():
            raise SystemExit(f"Missing theme package file: {relative_path}")
        archive.write(source_path, f"esmairo-theme/{relative_path}")
    screenshot = ROOT / "screenshot.png"
    if screenshot.is_file():
        archive.write(screenshot, "esmairo-theme/screenshot.png")

with zipfile.ZipFile(OUTPUT) as archive:
    invalid_entry = archive.testzip()
    if invalid_entry:
        raise SystemExit(f"ZIP integrity check failed at {invalid_entry}")
    names = archive.namelist()
    for platform in ("wordpress", "android", "windows"):
        for step in range(1, 5):
            expected = f"esmairo-theme/assets/images/guides/{platform}/step-{step}.svg"
            if expected not in names:
                raise SystemExit(f"Missing installation guide asset: {expected}")

print(f"Built {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size:,} bytes, {len(files)} source files).")
