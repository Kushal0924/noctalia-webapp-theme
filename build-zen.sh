#!/usr/bin/env bash
# Build the Firefox/Zen WebExtension package (XPI) from extension/.
#
# The site packs, runtime, options, and colors are shared with the Chromium
# build. Only the manifest differs:
#   - Firefox expects `background.scripts` rather than `background.service_worker`
#   - Firefox needs a fixed gecko add-on id so the native-messaging host can list
#     it in `allowed_extensions`
#   - `key` (the Chromium CRX public key) and Chrome-only content-script flags
#     are dropped
#
# Output: xpi/noctalia-webapp-theme.xpi
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
OUT_DIR="$SCRIPT_DIR/xpi"
OUT_FILE="$OUT_DIR/noctalia-webapp-theme.xpi"
GECKO_ID="noctalia-webapp-theme@noctalia.local"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

cp -rL "$SCRIPT_DIR/extension" "$tmp/extension"

python3 - "$tmp/extension/manifest.json" "$GECKO_ID" <<'EOF'
import json, sys
from pathlib import Path

p = Path(sys.argv[1])
gecko_id = sys.argv[2]
m = json.loads(p.read_text())

m.pop("key", None)
m["background"] = {"scripts": ["background.js"]}
m["browser_specific_settings"] = {
    "gecko": {
        "id": gecko_id,
        "strict_min_version": "140.0",
        "data_collection_permissions": {
            "required": ["none"],
        },
    }
}

for cs in m.get("content_scripts", []):
    cs.pop("match_origin_as_fallback", None)
    # Firefox supports MAIN-world content scripts from 128+, but only as an
    # explicit world value; keep it for inject-prefers-color-scheme.js.

p.write_text(json.dumps(m, indent=2) + "\n")
EOF

mkdir -p "$OUT_DIR"
rm -f "$OUT_FILE"
python3 - "$tmp/extension" "$OUT_FILE" <<'EOF'
import sys, zipfile
from pathlib import Path

root = Path(sys.argv[1])
out = Path(sys.argv[2])
with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as z:
    for path in sorted(root.rglob("*")):
        if path.is_file():
            z.write(path, path.relative_to(root).as_posix())
print(f"Wrote {out} ({out.stat().st_size} bytes)")
EOF
