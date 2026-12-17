# Noctalia Web App Theme — template

A Noctalia theme template (plus its small native-messaging host) that exports
the active Noctalia palette in the envelope the web-app theme extension expects,
so Slack, WhatsApp, GitHub, Linear, Discord, Outlook, Notion, HEY, YouTube,
and DuckDuckGo can follow your Noctalia theme and flip light/dark with it — in
Chromium-family browsers and in Zen (Firefox).

The rendered file is `$XDG_CACHE_HOME/noctalia/webapp-theme/theme.json` (usually
`~/.cache/noctalia/webapp-theme/theme.json`):

```json
{
  "theme_name": "Noctalia",
  "bg": "<terminal background>",
  "fg": "<terminal foreground>",
  "accent": "<primary>",
  "selection_bg": "<surface_container_high>",
  "chrome": "<surface_container>",
  "colors": {
    "background": "...", "foreground": "...", "accent": "...",
    "red": "...", "bright_red": "...", "color0": "...", "..."
  }
}
```

Noctalia's template engine supplies both the Material roles (`primary`,
`surface_container`, …) and the terminal palette (`terminal_normal_*`,
`terminal_bright_*`, `terminal_background`, `terminal_foreground`), so the whole
16-color ANSI palette that the site packs (status colors, syntax highlighting,
WhatsApp badges, …) consume comes straight from the active palette — including
custom/community palettes and light/dark mode switches.

## Files

- `theme.json` — the Noctalia template input.
- `template.toml` — community-template manifest (`catalog` + `templates`).
- `apply.sh` — post-hook (`notify`) and native-host manifest installer
  (`install <extension-id>` / `uninstall`).
- `native-host/noctalia-webapp-theme-host` — push-only bash native-messaging
  host; streams the rendered JSON and re-pushes on `SIGUSR1`.
- `native-host/com.noctalia.webapp_theme.json.template` — Chromium host manifest
  template (`allowed_origins`).
- `native-host/com.noctalia.webapp_theme.firefox.json.template` — Firefox/Zen
  host manifest template (`allowed_extensions`).
- `extension/` — the browser extension, forked from
  [`scottjones/omarchy-webapp-theme`](https://github.com/scottjones/omarchy-webapp-theme)
  with `HOST = "com.noctalia.webapp_theme"` and the `omarchy` identifiers
  renamed to `noctalia`. The toolbar/extension icons (`icon-16/32/48/128.png`)
  are rasterized from the source `extension/icon.svg`.
- `crx/noctalia-webapp-theme.crx` — packed Chromium extension signed with the
  local key `crx/noctalia-webapp-theme.pem` (keep that key private; it pins the
  Chromium extension ID `akladjadkeobifolmfpgpliidmlhmjid`).
- `build-zen.sh` — builds `xpi/noctalia-webapp-theme.xpi` from `extension/` with
  the Firefox/Zen manifest (`background.scripts`, fixed gecko add-on id
  `noctalia-webapp-theme@noctalia.local`, `data_collection_permissions` set to
  none, minimum Firefox 140).
- `xpi/noctalia-webapp-theme.xpi` — packed Firefox/Zen WebExtension.
- `build-store.sh` — builds the store-submission ZIPs under `dist/chrome/` and
  `dist/firefox/` (with the Chrome `key` stripped and the Firefox manifest
  configured for AMO).
- `store/` — listing copy and 1280×800 dark/light screenshots for the browser
  store listings.
- `LICENSE` — MIT license preserving the upstream
  [`scottjones/omarchy-webapp-theme`](https://github.com/scottjones/omarchy-webapp-theme)
  copyright notice.
- `PRIVACY.md` — privacy policy (no data collection or network requests).

## Use as a user template

Add a user template in Noctalia. With the NixOS/home-manager module this looks
like:

```nix
programs.noctalia.settings.theme.templates.user.noctalia-webapp-theme = {
  input_path = "/path/to/noctalia-webapp-theme/theme.json";
  output_path = "$XDG_CACHE_HOME/noctalia/webapp-theme/theme.json";
  post_hook = "bash '/path/to/noctalia-webapp-theme/apply.sh' notify";
};
```

Or merge into `~/.config/noctalia/config.toml`:

```toml
[theme.templates.user.noctalia-webapp-theme]
input_path = "/path/to/noctalia-webapp-theme/theme.json"
output_path = "$XDG_CACHE_HOME/noctalia/webapp-theme/theme.json"
post_hook = "bash '/path/to/noctalia-webapp-theme/apply.sh' notify"
```

If you publish or vendor this directory as a Noctalia community template,
`template.toml` already wires the same thing with `{{ config_dir }}`.

Then apply templates once (or switch palette/mode):

```bash
noctalia msg templates-apply
cat "${XDG_CACHE_HOME:-$HOME/.cache}/noctalia/webapp-theme/theme.json"
```

## Enable the extension and native host

On this machine Chromium is installed with `nix profile add nixpkgs#chromium`,
and Zen lives at `/run/current-system/sw/bin/zen-beta`. Register the native host
for both browsers:

```bash
# Chromium-family profiles + ~/.mozilla/native-messaging-hosts
./apply.sh install akladjadkeobifolmfpgpliidmlhmjid noctalia-webapp-theme@noctalia.local
```

The second argument is optional and defaults to
`noctalia-webapp-theme@noctalia.local`. `./apply.sh uninstall` removes both the
Chromium and Firefox/Zen native-messaging manifests.

### Chromium

The extension is side-loaded as a signed external CRX (Chromium ignores
`--load-extension` in normal launches):

```bash
mkdir -p "$HOME/.config/chromium/External Extensions"
cat > "$HOME/.config/chromium/External Extensions/akladjadkeobifolmfpgpliidmlhmjid.json" <<EOF
{
  "external_crx": "$PWD/crx/noctalia-webapp-theme.crx",
  "external_version": "0.4.10"
}
EOF
```

Restart Chromium fully afterwards; the extension connects to the native host as
soon as its background worker starts, and the host pushes the current palette.

### Zen (Firefox)

The site packs, runtime, options page, and native host are shared with the
Chromium build; `build-zen.sh` only swaps in a Firefox manifest with a fixed
gecko add-on id (`noctalia-webapp-theme@noctalia.local`) and
`background.scripts`. Build the XPI and place it in the Zen profile's
`extensions/` directory (profile path is in `~/.config/zen/profiles.ini`):

```bash
./build-zen.sh
ZP="$HOME/.config/zen/7sro2i25.Default Profile"
cp xpi/noctalia-webapp-theme.xpi "$ZP/extensions/noctalia-webapp-theme@noctalia.local.xpi"
```

Because the XPI is self-signed, Zen/Firefox must allow unsigned profile
extensions. Add these prefs to `$ZP/user.js` (`14` exempts only the profile
scope from auto-disable):

```js
user_pref("xpinstall.signatures.required", false);
user_pref("extensions.autoDisableScopes", 14);
```

Restart Zen fully afterwards. Zen's own UI/tab chrome is still themed by
Noctalia's `zen-browser` template; this extension themes the web apps (including
YouTube) opened inside Zen. A pidfile appearing in
`$XDG_RUNTIME_DIR/noctalia-webapp-theme/` confirms the extension connected to
the native host.

**One-time Firefox/Zen permission grant:** Firefox treats `host_permissions` as
optional (unlike Chromium), and sideloaded XPIs are not prompted at install.
Until those are granted, the content scripts are not injected. The extension
opens its options page on install/update when access is missing; click the
toolbar button if it isn't open, then press **Grant site access** and allow the
prompt. After granting, reload any open web-app tabs. (Chrome/Chromium already
grants host permissions at install, so this section stays hidden there.)

To re-pack the CRX after editing `extension/` (bump `version` in
`extension/manifest.json` and `external_version` in the JSON above so Chromium
picks up the new build, and re-run `./build-zen.sh` for the Zen XPI):

```bash
tmp=$(mktemp -d)
cp -rL extension "$tmp/noctalia-webapp-theme"
python3 - "$tmp/noctalia-webapp-theme/manifest.json" <<'EOF'
import json, sys
from pathlib import Path
p = Path(sys.argv[1])
m = json.loads(p.read_text())
m.pop("key", None)  # Chromium reads the key from the signing pem
p.write_text(json.dumps(m, indent=2) + "\n")
EOF
chromium --headless=new --no-sandbox \
  --pack-extension="$tmp/noctalia-webapp-theme" \
  --pack-extension-key="$PWD/crx/noctalia-webapp-theme.pem"
mv "$tmp/noctalia-webapp-theme.crx" crx/noctalia-webapp-theme.crx
```

The `extension/manifest.json` keeps the public `key` so the unpacked folder also
loads with the same pinned Chromium ID. `build-zen.sh` builds the Firefox/Zen
XPI from the same `extension/` folder, stripping `key` and Chrome-only
content-script flags and writing `browser_specific_settings.gecko.id`.

## Public store packages

Build the store ZIPs with:

```bash
./build-store.sh
```

Outputs:

- `dist/chrome/noctalia-webapp-theme-0.4.10-chrome.zip` — Chrome Web Store
  upload. The manifest `key` is stripped; the Chrome Web Store assigns and
  signs its own item ID, so the store item ID differs from the self-signed CRX
  ID `akladjadkeobifolmfpgpliidmlhmjid`. Register the native host with the
  store item ID instead:

  ```bash
  ./apply.sh install <chrome-web-store-item-id> noctalia-webapp-theme@noctalia.local
  ```

- `dist/firefox/noctalia-webapp-theme-0.4.10-firefox.zip` — Firefox Add-ons
  (AMO) upload. It keeps the fixed Gecko add-on ID
  `noctalia-webapp-theme@noctalia.local` and declares
  `data_collection_permissions.required = ["none"]`.

Listing copy, permission justifications, and screenshot paths live in
[`store/listing.md`](store/listing.md). The privacy policy for both listings is
[`PRIVACY.md`](PRIVACY.md).

## How updates flow

```
Noctalia palette / mode change
  └─ template renders $XDG_CACHE_HOME/noctalia/webapp-theme/theme.json
       └─ post_hook: apply.sh notify → SIGUSR1 every pidfile in
          $XDG_RUNTIME_DIR/noctalia-webapp-theme
            └─ native host re-reads theme.json and pushes it to the extension
                 └─ extension background broadcasts to open web-app tabs
```

`theme.json` is rendered with placeholder tokens left intact if Noctalia is
never asked to render it; the host refuses to emit a file containing `{{`, so a
misconfigured template fails quietly instead of pushing broken JSON.

## Caveats

- `selection_bg` has no terminal-selection variable in Noctalia's template
  vocabulary, so it uses `surface_container_high`; the extension derives
  selected-row tints from the accent anyway.
- Light/dark is decided by the extension from the WCAG luminance of `bg`
  (`terminal_background`), so it switches polarity on Noctalia mode changes
  without needing a separate `{{ mode }}` field.
- Zen's browser chrome/tabs are themed by Noctalia's `zen-browser` template;
  this extension adds the web-app theming layer inside Zen via
  `xpi/noctalia-webapp-theme.xpi` and `~/.mozilla/native-messaging-hosts/`.
- Per-site setup still applies (e.g. WhatsApp “System default”, GitHub “Sync
  with system”, Discord “Sync with computer”).
- DuckDuckGo has two style systems on the same origin: the homepage and
  `duckduckgo.com/?q=...` SERP still use legacy `--sds-color-*` / `--theme-col-*`
  tokens and class branches (`.set-theme--dark`, `.dark-bg`, `.dark-header`),
  while the SERP runtime injects large `<style>` blocks with literal stock
  colors (`#181818`, `#eee`, `#769dff`, …). `duckduckgo.js` pins the polarity
  classes and builds an override sheet that remaps those literal colors onto
  the active Noctalia palette (plus curated base rules for body, header,
  search, results, modules, modals and buttons), so both the homepage and SERP
  follow light/dark switches.
- YouTube 2026 compiles its palette to build-specific hashed `--t*` custom
  properties. The `youtube.js` pack discovers those definitions/usages at
  runtime, maps them onto the active Noctalia surfaces, and pins the page's
  `html[dark]` attribute to the Noctalia light/dark polarity. It also remaps the
  full declarative token set modeled on the Catppuccin YouTube userstyle
  (`--yt-spec-*`, `--yt-sys-color-baseline--*`, search box, live chat,
  SponsorBlock, YouTube Studio `--ytcp-*`, and mobile), covers selector-painted
  components (button shapes, search box, menus/dialogs, switches, player,
  chips, badges, comments, profile cards, Studio and `m.youtube.com`), and
  handles the search box's hard-coded dark/light helper classes. Setting
  YouTube's appearance to “Device theme” is still recommended.
