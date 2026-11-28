const features = ['recommendations', 'shorts', 'comments'];
const settings = new Map();

function applySettings() {
  const root = document.documentElement;
  if (!root) return;
  const hidden = features.filter(key => settings.get(key) === true);
  if (hidden.length) root.setAttribute('data-localtab-focus', hidden.join(' '));
  else root.removeAttribute('data-localtab-focus');
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  for (const key of features) {
    if (Object.hasOwn(changes, key)) settings.set(key, changes[key].newValue);
  }
  applySettings();
});

if (!document.documentElement) {
  document.addEventListener('DOMContentLoaded', applySettings, { once: true });
}

chrome.storage.local.get(features).then(saved => {
  for (const key of features) {
    // A storage event may arrive while the initial read is pending.
    if (!settings.has(key)) settings.set(key, saved[key]);
  }
  applySettings();
}).catch(() => {});
