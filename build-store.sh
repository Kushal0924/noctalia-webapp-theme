#!/usr/bin/env bash
# Build store-submission ZIPs for Chrome Web Store and Firefox Add-ons (AMO).
#
# Output:
#   dist/chrome/noctalia-webapp-theme-<version>-chrome.zip
#   dist/firefox/noctalia-webapp-theme-<version>-firefox.zip
#
# Chromium store builds drop the manifest `key` field: the Chrome Web Store
# assigns its own item ID and signs the package itself. The local self-signed
# CRX ID is documented separately in README.md.
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
DIST_DIR="$SCRIPT_DIR/dist"
GECKO_ID="noctalia-webapp-theme@noctalia.local"

VERSION="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' "$SCRIPT_DIR/extension/manifest.json")"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

mkdir -p "$tmp/extension"
cp -rL "$SCRIPT_DIR/extension/." "$tmp/extension/"
rm -f "$tmp/extension/manifest.json.tmp"

# Shared Chrome/Chromium store manifest: strip the development `key`.
python3 - "$tmp/extension/manifest.json" <<'PY'
import json, sys
from pathlib import Path
p = Path(sys.argv[1])
m = json.loads(p.read_text())
m.pop("key", None)
p.write_text(json.dumps(m, indent=2) + "\n")
PY

mkdir -p "$DIST_DIR/chrome" "$DIST_DIR/firefox"
CHROME_ZIP="$DIST_DIR/chrome/noctalia-webapp-theme-$VERSION-chrome.zip"
FIREFOX_ZIP="$DIST_DIR/firefox/noctalia-webapp-theme-$VERSION-firefox.zip"

python3 - "$tmp/extension" "$CHROME_ZIP" <<'PY'
import sys, zipfile
from pathlib import Path
root = Path(sys.argv[1]); out = Path(sys.argv[2])
out.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as z:
    for path in sorted(root.rglob("*")):
        if path.is_file():
            z.write(path, path.relative_to(root).as_posix())
PY

# Firefox store manifest: background.scripts, gecko id + data collection
# disclosure, and no Chrome-only content-script flags.
python3 - "$tmp/extension/manifest.json" "$GECKO_ID" <<'PY'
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

python3 - "$tmp/extension" "$FIREFOX_ZIP" <<'PY'
import sys, zipfile
from pathlib import Path
root = Path(sys.argv[1]); out = Path(sys.argv[2])
out.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as z:
    for path in sorted(root.rglob("*")):
        if path.is_file():
            z.write(path, path.relative_to(root).as_posix())
PY

echo "Wrote $CHROME_ZIP"
echo "Wrote $FIREFOX_ZIP"
