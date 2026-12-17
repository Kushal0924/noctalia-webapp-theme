# Privacy Policy

**Noctalia Web App Theme** does not collect, store, transmit, sell, or share
any personal or browsing data.

## How the extension works

- The extension waits for the currently active Noctalia palette to be pushed
  to it by a local native-messaging host (`com.noctalia.webapp_theme`).
- The palette is kept in the browser's local extension storage and used only
  to generate CSS that restyles supported websites inside the browser.
- The native host does nothing except read the locally rendered Noctalia
  palette file and stream it to the extension over the local browser
  native-messaging channel. It makes no network requests.
- The extension does not make network requests, does not use analytics or
  telemetry, does not inject ads, and does not read or modify page data other
  than applying styles and, where required by a site pack, toggling the site's
  own light/dark appearance controls.

## Permissions

Site access is used solely to inject the theming CSS into the supported web
apps listed in the extension manifest. The `nativeMessaging` permission is
used only to talk to the local Noctalia palette host.

## Contact

Questions about this policy can be opened as an issue at
<https://github.com/Kushal0924/noctalia-webapp-theme/issues>.
