// Noctalia web-app theming — generic engine runtime (app-agnostic).
//
// Owns the theme channel to the native host (via background.js) and drives
// whichever app pack registered itself with NoctaliaTheme.register(). Only the
// pack matching the current site ever loads (each pack's manifest
// content_scripts entry matches just its own site), so one registry slot is
// enough. An app pack provides any of:
//   cssVars(theme, surfaces)    — declarative tier: return a map of the APP'S
//                                 OWN CSS custom properties → values; the
//                                 engine writes them inline-important on
//                                 <html> and <body> on every theme apply.
//                                 Enough by itself for apps that theme through
//                                 CSS variables.
//   apply(theme, surfaces)      — full tier: arbitrary painting (CSS
//                                 injection, inline overrides, observers)
//   onColorMode(isDark, theme)  — flip the app's own light/dark mode
// This file knows nothing about any specific app; all app-specific DOM work
// lives behind register().

const NoctaliaTheme = {
  _pack: null,
  _lastKey: null, // JSON of the last applied theme; de-dups repeat pushes
  _lastIsDark: null, // last light/dark state; onColorMode fires only on a crossing
  _settings: null, // disabledSites map from the options page; null until loaded
  _pendingTheme: null, // theme held until pack + settings both exist
  current: null, // { theme, surfaces } — app packs read this for re-paints

  register(pack) {
    this._pack = pack;
    // Packs load in a separate content-script entry from the engine, so the
    // initial theme (request-theme response, or even a live push) can land in
    // the gap before the pack registers. When that happens apply() has already
    // run pack-less and armed the de-dup key — replay the theme now so the
    // pack always gets it.
    if (this.current) {
      this._lastKey = null;
      this.apply(this.current.theme);
    } else {
      this._flushPending();
    }
  },

  _flushPending() {
    if (!this._pendingTheme) return;
    const theme = this._pendingTheme;
    this._pendingTheme = null;
    this._lastKey = null;
    this.apply(theme);
  },

  // Re-run the current theme, bypassing the de-dup guard. App packs call this
  // when something has clobbered their paint and they need a fresh apply.
  reapply() {
    if (!this.current) return;
    this._lastKey = null;
    this.apply(this.current.theme);
  },

  apply(theme) {
    if (!theme || !theme.bg) return;
    // Hold the theme until both the pack and the settings have arrived — the
    // pack loads in a separate content-script entry and the settings read is
    // async, so any arrival order is possible.
    if (!this._pack || this._settings === null) {
      this._pendingTheme = theme;
      return;
    }
    if (this._pack.id && this._settings[this._pack.id]) {
      // Site toggled off: keep the theme so a live re-enable can paint it,
      // and produce no side effects — no colorScheme, no shim event, no pack.
      this._pendingTheme = theme;
      return;
    }
    const surfaces = deriveSurfaces(theme);
    if (!surfaces) return;

    // Skip if nothing changed since last apply.
    const key = JSON.stringify(theme);
    if (key === this._lastKey) return;
    this._lastKey = key;
    this.current = { theme, surfaces };

    const isDark = surfaces.isDark;
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    // Mirror the polarity in the DOM so the MAIN-world prefers-color-scheme
    // shim sees it in browsers that block isolated→page CustomEvents
    // (Firefox/Zen). DOM attributes cross worlds everywhere.
    document.documentElement.setAttribute(
      "data-noctalia-color-scheme",
      isDark ? "dark" : "light"
    );

    // Harmless if an app ever adds an OS-sync option.
    document.dispatchEvent(
      new CustomEvent("noctalia:set-color-scheme", { detail: { dark: isDark } })
    );

    // Drive the app's own Color Mode only when the mode crosses light↔dark.
    if (this._lastIsDark !== isDark) {
      this._lastIsDark = isDark;
      // Re-read the last pushed theme before touching the app — guards against
      // acting on a stale in-page value when the user switches noctalia themes
      // just before/during a reload. The native host pushes on noctalia's
      // theme-set hook, so what the service worker holds is already current.
      chrome.runtime.sendMessage({ type: "request-fresh-theme" }, (freshTheme) => {
        if (freshTheme && freshTheme.bg) {
          const freshRgb = hexToRgb(freshTheme.bg);
          if (freshRgb) {
            const freshIsDark = relLuminance(freshRgb) < 0.5;
            if (freshIsDark !== isDark) {
              console.log(
                "[noctalia] stale theme; fresh says",
                freshIsDark ? "dark" : "light",
                "(was",
                isDark ? "dark" : "light",
                ") — re-applying"
              );
              // Re-run with the fresh data; that re-triggers onColorMode.
              this._lastKey = null;
              this._lastIsDark = null;
              this.apply(freshTheme);
              return;
            }
          }
        }
        if (this._pack && this._pack.onColorMode) {
          this._pack.onColorMode(isDark, theme);
        }
      });
    }

    if (this._pack && this._pack.cssVars) {
      // Define the vars with !important on EVERY element, not just the root.
      // Apps commonly (re)define their theme tokens on a wrapper element below
      // <html> (WhatsApp does), which would shadow a root-level value for the
      // whole subtree that matters. An author-!important declaration on each
      // element beats the app's non-important definitions wherever they live,
      // with zero selector knowledge.
      const vars = this._pack.cssVars(theme, surfaces);
      let css = "html, html * {";
      for (const [name, value] of Object.entries(vars || {})) {
        if (value == null) continue;
        css += `${name}: ${value} !important;`;
      }
      css += "}";
      let style = document.getElementById("noctalia-webapp-vars");
      if (!style) {
        style = document.createElement("style");
        style.id = "noctalia-webapp-vars";
        (document.head || document.documentElement).appendChild(style);
      }
      style.textContent = css;
    }
    if (this._pack && this._pack.apply) {
      this._pack.apply(theme, surfaces);
    }
  },
};

// Per-site enable/disable from the options page. The read is async — apply()
// pends until it lands. On a live disable we stop repainting and drop the var
// sheet immediately; inline styles a full-tier pack already painted stay until
// the next tab load. A live re-enable repaints from the pended theme.
try {
  chrome.storage.sync.get({ disabledSites: {} }, (data) => {
    NoctaliaTheme._settings = (data && data.disabledSites) || {};
    NoctaliaTheme._flushPending();
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.theme && changes.theme.newValue) {
      NoctaliaTheme.apply(changes.theme.newValue);
      return;
    }
    if (area !== "sync" || !changes.disabledSites) return;
    NoctaliaTheme._settings = changes.disabledSites.newValue || {};
    const pack = NoctaliaTheme._pack;
    if (pack && pack.id && NoctaliaTheme._settings[pack.id]) {
      const vars = document.getElementById("noctalia-webapp-vars");
      if (vars) vars.remove();
      document.documentElement.style.removeProperty("color-scheme");
      document.documentElement.removeAttribute("data-noctalia-color-scheme");
      if (NoctaliaTheme.current) NoctaliaTheme._pendingTheme = NoctaliaTheme.current.theme;
      NoctaliaTheme.current = null;
      NoctaliaTheme._lastKey = null;
      NoctaliaTheme._lastIsDark = null;
    } else {
      NoctaliaTheme._flushPending();
    }
  });
} catch (_) {
  // No storage access (shouldn't happen) — fail open so theming still works.
  NoctaliaTheme._settings = {};
}

// Themes arrive two ways: pushed live by background.js on an noctalia theme-set,
// and fetched once on load. Both funnel through NoctaliaTheme.apply(), which
// pends them until the pack and settings are in.
chrome.runtime.onMessage.addListener((msg) => {
  if (msg && msg.type === "noctalia-theme") NoctaliaTheme.apply(msg.theme);
});
chrome.runtime.sendMessage({ type: "request-theme" }, (theme) => {
  if (theme) NoctaliaTheme.apply(theme);
});
