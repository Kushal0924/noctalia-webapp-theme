#!/usr/bin/env bash
# Build distribution packages:
#   dist/chromium/noctalia-webapp-theme-<version>-chromium-unpacked.zip
#   dist/firefox/noctalia-webapp-theme-<version>-firefox.zip
#
# The Chromium ZIP keeps the pinned manifest `key`; extract it and use
# "Load unpacked" in a Chrome-based browser. The Firefox ZIP carries the
# Firefox manifest for Firefox Add-ons (AMO) upload.
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
DIST_DIR="$SCRIPT_DIR/dist"
GECKO_ID="noctalia-webapp-theme@noctalia.local"

VERSION="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' "$SCRIPT_DIR/extension/manifest.json")"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

mkdir -p "$tmp/chromium" "$tmp/firefox"
cp -rL "$SCRIPT_DIR/extension/." "$tmp/chromium/"
cp -rL "$SCRIPT_DIR/extension/." "$tmp/firefox/"
rm -f "$tmp/chromium/manifest.json.tmp" "$tmp/firefox/manifest.json.tmp"

# Firefox Add-ons manifest: background.scripts, gecko id + data collection
# disclosure, and no Chrome-only content-script flags.
python3 - "$tmp/firefox/manifest.json" "$GECKO_ID" <<'PY'
import json, sys
from pathlib import Path
p = Path(sys.argv[1]); gecko_id = sys.argv[2]
m = json.loads(p.read_text())
m.pop("key", None)
m["background"] = {"scripts": ["background.js"]}
m["browser_specific_settings"] = {
    "gecko": {
        "id": gecko_id,
        "strict_min_version": "140.0",
        "data_collection_permissions": {"required": ["none"]},
    }
}
for cs in m.get("content_scripts", []):
    cs.pop("match_origin_as_fallback", None)
p.write_text(json.dumps(m, indent=2) + "\n")
PY

mkdir -p "$DIST_DIR/chromium" "$DIST_DIR/firefox"
CHROMIUM_ZIP="$DIST_DIR/chromium/noctalia-webapp-theme-$VERSION-chromium-unpacked.zip"
FIREFOX_ZIP="$DIST_DIR/firefox/noctalia-webapp-theme-$VERSION-firefox.zip"

python3 - "$tmp/chromium" "$CHROMIUM_ZIP" <<'PY'
import sys, zipfile
from pathlib import Path
root = Path(sys.argv[1]); out = Path(sys.argv[2])
out.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as z:
    for path in sorted(root.rglob("*")):
        if path.is_file():
            z.write(path, path.relative_to(root).as_posix())
PY

python3 - "$tmp/firefox" "$FIREFOX_ZIP" <<'PY'
import sys, zipfile
from pathlib import Path
root = Path(sys.argv[1]); out = Path(sys.argv[2])
out.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as z:
    for path in sorted(root.rglob("*")):
        if path.is_file():
            z.write(path, path.relative_to(root).as_posix())
PY

echo "Wrote $CHROMIUM_ZIP"
echo "Wrote $FIREFOX_ZIP"
