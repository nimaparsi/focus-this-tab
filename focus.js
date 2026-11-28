const features = ['recommendations', 'shorts', 'comments'];
const settings = new Map();

function applySettings() {
  const root = document.documentElement;
  if (!root) return;
  const hidden = features.filter(key => settings.get(key) === true);
  const wasExpanded = features.every(key => (root.getAttribute('data-localtab-focus') ?? '').split(' ').includes(key));
  if (hidden.length) root.setAttribute('data-localtab-focus', hidden.join(' '));
  else root.removeAttribute('data-localtab-focus');
  if (wasExpanded !== (hidden.length === features.length) && location.pathname === '/watch') {
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  }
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
