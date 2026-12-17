# Store listing copy

## Name
Noctalia Web App Theme

## Summary (132 chars max)
Make supported web apps follow your Noctalia palette, light/dark mode, and accent color.

## Detailed description
Make Slack, WhatsApp Web, GitHub, Linear, Discord, Outlook, Notion, HEY,
YouTube, and DuckDuckGo follow your active Noctalia desktop theme.

The extension listens for the palette rendered by the Noctalia Web App Theme
template on your local machine and applies it to supported web apps: surfaces,
text, borders, accent colors, and light/dark polarity update when you switch
your Noctalia theme or mode.

Features
- Matches supported web apps to your active Noctalia palette, including
  custom and community palettes.
- Follows light/dark mode changes automatically.
- Declarative packs for Slack, WhatsApp Web, GitHub, Linear, Discord, Outlook,
  Notion, and HEY; runtime packs for YouTube and DuckDuckGo.
- Per-site enable/disable toggles in the extension options.
- No account, no analytics, no telemetry, and no network requests.

Requirements
- Noctalia shell on Linux (the Noctalia Web App Theme template).
- The local native-messaging host (`com.noctalia.webapp_theme`) installed from
  the Noctalia template or the GitHub repository. Without the host, the
  extension has no palette to apply.

Setup
1. Install this extension.
2. Install the Noctalia Web App Theme template and native host. Follow the
   setup instructions at:
   https://github.com/Kushal0924/noctalia-webapp-theme
3. On Firefox/Zen, open the extension options and click "Grant site access"
   if prompted.
4. Open a supported site. Some sites need their own appearance setting set to
   "System" or "Sync with system"; see the repository README for per-site
   notes.

Privacy
This extension does not collect, store, transmit, sell, or share any personal
or browsing data. The palette comes from a local file over the browser's
local native-messaging channel and is used only to generate CSS inside your
browser. Privacy policy:
https://github.com/Kushal0924/noctalia-webapp-theme/blob/main/PRIVACY.md

License / attribution
MIT licensed. Forked from omarchy-webapp-theme by Scott Jones:
https://github.com/scottjones/omarchy-webapp-theme

## Suggested store metadata
- Chrome Web Store category: Productivity
- Firefox Add-ons (AMO) category: Appearance
- Language: English
- Homepage: https://github.com/Kushal0924/noctalia-webapp-theme
- Support: https://github.com/Kushal0924/noctalia-webapp-theme/issues
- Privacy policy: https://github.com/Kushal0924/noctalia-webapp-theme/blob/main/PRIVACY.md
- License: MIT

## Permission justifications (Chrome Web Store / AMO reviewer notes)
- `nativeMessaging`: Connects to the locally installed
  `com.noctalia.webapp_theme` native host to receive the active palette from
  the Noctalia desktop shell. It does not contact any server.
- `storage`: Stores the most recent palette locally and the per-site
  enable/disable preferences. Preferences use `chrome.storage.sync` (browser
  account sync), palette uses `chrome.storage.local`. No data is sent to the
  developer.
- Host permissions for supported sites: Injects the theme CSS/content scripts
  into the listed web apps only. No page content is read or transmitted.
- Remote code: No. All code is shipped in the extension package.
- Data collection: None. `data_collection_permissions` declares
  `required: ["none"]` in the Firefox build.

## Screenshots (1280×800)
- `store/screenshots/duckduckgo-dark.png` — DuckDuckGo homepage, dark palette
- `store/screenshots/duckduckgo-light.png` — DuckDuckGo homepage, light palette

## Icon
- `extension/icon-128.png` (128×128)
