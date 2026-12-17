// Options page: one toggle per site pack. State lives in chrome.storage.sync
// as { disabledSites: { <pack id>: true } } — absent/false means enabled, so
// new packs default to on without a migration.
//
// Adding a site pack: add its row here (id must match the pack's
// NoctaliaTheme.register({ id })).
const SITES = [
  { id: "slack", label: "Slack", host: "app.slack.com" },
  { id: "whatsapp", label: "WhatsApp Web", host: "web.whatsapp.com" },
  { id: "github", label: "GitHub", host: "github.com" },
  { id: "linear", label: "Linear", host: "linear.app" },
  { id: "discord", label: "Discord", host: "discord.com" },
  { id: "outlook", label: "Outlook", host: "outlook.office.com" },
  { id: "notion", label: "Notion", host: "app.notion.com" },
  { id: "hey", label: "HEY + Calendar", host: "app.hey.com" },
  { id: "youtube", label: "YouTube", host: "www.youtube.com, studio.youtube.com" },
  { id: "duckduckgo", label: "DuckDuckGo", host: "duckduckgo.com" },
];

const container = document.getElementById("sites");

// Firefox/Zen treat host_permissions as optional, unlike Chrome. Without them
// granted, manifest content scripts are never injected. Request them from a
// user gesture here; Chrome already has them and the section stays hidden.
const grantSection = document.getElementById("grant-access");
const grantButton = document.getElementById("grant-access-button");
const grantStatus = document.getElementById("grant-status");
const hostOrigins = (chrome.runtime.getManifest().host_permissions || []).slice();

function refreshGrant() {
  if (!grantSection || !hostOrigins.length) return;
  if (!chrome.permissions || !chrome.permissions.contains) return;
  chrome.permissions.contains({ origins: hostOrigins }, (granted) => {
    if (chrome.runtime.lastError) return;
    grantSection.hidden = !!granted;
  });
}

if (grantButton && hostOrigins.length) {
  refreshGrant();
  grantButton.addEventListener("click", () => {
    grantStatus.textContent = "";
    chrome.permissions.request({ origins: hostOrigins }, (granted) => {
      const err = chrome.runtime.lastError;
      if (err) {
        grantStatus.textContent = err.message || "Request failed";
        return;
      }
      if (granted) {
        grantStatus.textContent = "Granted — reload your open web-app tabs.";
        setTimeout(() => {
          grantSection.hidden = true;
          grantStatus.textContent = "";
        }, 1800);
      } else {
        grantStatus.textContent = "Permission was not granted.";
      }
    });
  });
}

chrome.storage.sync.get({ disabledSites: {} }, ({ disabledSites }) => {
  for (const site of SITES) {
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = !disabledSites[site.id];
    box.addEventListener("change", () => {
      chrome.storage.sync.get({ disabledSites: {} }, ({ disabledSites }) => {
        if (box.checked) delete disabledSites[site.id];
        else disabledSites[site.id] = true;
        chrome.storage.sync.set({ disabledSites });
      });
    });
    const name = document.createElement("span");
    name.className = "site";
    name.textContent = site.label;
    const host = document.createElement("span");
    host.className = "host";
    host.textContent = site.host;
    label.append(box, name, host);
    container.appendChild(label);
  }
});
