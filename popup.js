const switches = [...document.querySelectorAll('input[role="switch"]')];
const status = document.querySelector('#status');
const privacy = document.querySelector('#privacy');
const updated = new Set();

document.querySelector('#privacy-button').addEventListener('click', () => privacy.showModal());

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  for (const control of switches) {
    if (!Object.hasOwn(changes, control.id)) continue;
    updated.add(control.id);
    control.checked = changes[control.id].newValue === true;
  }
});

for (const control of switches) {
  control.addEventListener('change', async () => {
    const checked = control.checked;
    control.disabled = true;
    try {
      await chrome.storage.local.set({ [control.id]: checked });
      status.textContent = 'Saved on this device.';
    } catch {
      try {
        const values = await chrome.storage.local.get(control.id);
        control.checked = values[control.id] === true;
      } catch {
        control.checked = !checked;
      }
      status.textContent = 'Couldn’t save that setting. Try again.';
    } finally {
      control.disabled = false;
    }
  });
}

chrome.storage.local.get(switches.map(control => control.id)).then(values => {
  for (const control of switches) {
    if (!updated.has(control.id)) control.checked = values[control.id] === true;
    control.disabled = false;
  }
  status.textContent = 'Applies to desktop YouTube.';
}).catch(() => {
  status.textContent = 'Couldn’t load your settings. Reopen this popup to retry.';
});
