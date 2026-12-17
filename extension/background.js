const HOST = "com.noctalia.webapp_theme";

// Every site a pack supports, straight from the manifest's content-script
// matches — adding a pack never touches this file.
const MATCH_PATTERNS = [
  ...new Set(chrome.runtime.getManifest().content_scripts.flatMap((cs) => cs.matches)),
];
// Bare hostnames for the cheap onUpdated filter ("*://*.slack.com/*" → slack.com).
const MATCH_HOSTS = [
  ...new Set(
    MATCH_PATTERNS.map((p) =>
      p.replace(/^\*:\/\//, "").replace(/\/.*$/, "").replace(/^\*\./, "")
    )
  ),
];

function isThemedUrl(url) {
  try {
    const host = new URL(url).hostname;
    return MATCH_HOSTS.some((h) => host === h || host.endsWith("." + h));
  } catch (_) {
    return false;
  }
}

function ignoreLastError() {
  // Reading lastError silences the "unchecked runtime.lastError" warning when
  // a tab navigated away or has no content script; works in Chrome and Firefox.
  void (chrome.runtime.lastError || null);
}

function sendToTab(tabId, message) {
  try {
    chrome.tabs.sendMessage(tabId, message, ignoreLastError);
  } catch (_) {
    // Tab closed between query and send; ignore.
  }
}

let port = null;
let reconnectTimer = null;

function connect() {
  // The background context can reach this from three directions at once: the
  // module-level call below, onInstalled, and onStartup. Without this guard each
  // one opens its own port, and every port spawns a separate long-lived native
  // host — so the theme-set hook then signals N hosts and every theme change
  // gets broadcast to the same tabs N times.
  if (port) return;
  try {
    port = chrome.runtime.connectNative(HOST);
    console.log("[noctalia] native port connected");
  } catch (e) {
    console.warn("[noctalia] connectNative threw:", e);
    scheduleReconnect();
    return;
  }

  port.onMessage.addListener((theme) => {
    if (!theme || theme.error) {
      console.warn("[noctalia] native host error:", theme && theme.error);
      return;
    }
    console.log("[noctalia] theme pushed by native host:", theme.theme_name, theme.bg);
    chrome.storage.local.set({ theme });
    broadcast(theme);
  });

  port.onDisconnect.addListener(() => {
    const err = chrome.runtime.lastError;
    console.warn("[noctalia] native host disconnected:", err && err.message);
    port = null;
    scheduleReconnect();
  });

  // No request needed: the host is push-only. It emits the current theme as soon
  // as it starts, then again on every theme change (driven by noctalia's
  // theme-set hook). We never write to the port.
}

function scheduleReconnect() {
  if (reconnectTimer) return;
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    connect();
  }, 3000);
}

function broadcast(theme) {
  chrome.tabs.query({ url: MATCH_PATTERNS }, (tabs) => {
    if (!tabs) return;
    console.log("[noctalia] broadcasting theme to", tabs.length, "themed tab(s)");
    for (const t of tabs) {
      if (t.id != null) sendToTab(t.id, { type: "noctalia-theme", theme });
    }
  });
}

function getStoredTheme(sendResponse) {
  chrome.storage.local.get("theme", (data) => {
    sendResponse((data && data.theme) || null);
  });
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === "request-theme") {
    getStoredTheme(sendResponse);
    return true;
  }
  // Kept for content.js, which asks for a guaranteed-current theme right before
  // driving Slack's Color Mode radio. Storage is already current: noctalia fires
  // its theme-set hook after the new theme's files are final, the host pushes
  // immediately, and we write storage on that push — all before the content
  // script gets the broadcast that makes it ask. So there's nothing else to fetch.
  if (msg && msg.type === "request-fresh-theme") {
    getStoredTheme(sendResponse);
    return true;
  }
});

chrome.tabs.onUpdated.addListener((tabId, info, tab) => {
  if (info.status !== "complete") return;
  if (!tab.url || !isThemedUrl(tab.url)) return;
  chrome.storage.local.get("theme", (data) => {
    const theme = data && data.theme;
    if (theme) sendToTab(tabId, { type: "noctalia-theme", theme });
  });
});

function openOptionsIfSiteAccessMissing() {
  // Firefox/Zen make host_permissions optional and sideloaded installs never
  // prompt, so surface the options page where the grant button lives.
  if (!chrome.permissions || !chrome.permissions.contains) return;
  const origins = chrome.runtime.getManifest().host_permissions || [];
  if (!origins.length) return;
  chrome.permissions.contains({ origins }, (granted) => {
    if (chrome.runtime.lastError || granted) return;
    try {
      chrome.runtime.openOptionsPage();
    } catch (_) {}
  });
}

if (chrome.action && chrome.action.onClicked) {
  chrome.action.onClicked.addListener(() => {
    try {
      chrome.runtime.openOptionsPage();
    } catch (_) {}
  });
}

chrome.runtime.onInstalled.addListener((details) => {
  connect();
  if (details && (details.reason === "install" || details.reason === "update")) {
    openOptionsIfSiteAccessMissing();
  }
});
chrome.runtime.onStartup.addListener(connect);

// Because the persistent native-messaging port keeps this background context
// alive, Chrome defers external_crx updates until idle/restart unless we reload
// on onUpdateAvailable. Reloading closes the port (so the old host exits
// cleanly) and boots the new version immediately.
if (chrome.runtime.onUpdateAvailable) {
  chrome.runtime.onUpdateAvailable.addListener(() => {
    if (chrome.runtime.reload) chrome.runtime.reload();
  });
}

connect();
