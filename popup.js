const switches = [...document.querySelectorAll('input[role="switch"]')];
const status = document.querySelector('#status');
const privacy = document.querySelector('#privacy');

document.querySelector('#privacy-button').addEventListener('click', () => privacy.showModal());

function pageState(hidden) {
  if (!['www.youtube.com', 'youtube.com'].includes(location.hostname)) return null;
  const root = document.documentElement;
  if (hidden !== undefined) {
    if (hidden.length) root.setAttribute('data-localtab-focus', hidden.join(' '));
    else root.removeAttribute('data-localtab-focus');
  }
  return {
    hidden: (root.getAttribute('data-localtab-focus') ?? '').split(' '),
    stylesheet: getComputedStyle(root).getPropertyValue('--localtab-focus-css').trim() === 'ready'
  };
}

async function update(tabId, hidden) {
  for (const control of switches) control.disabled = true;
  try {
    const [page] = await chrome.scripting.executeScript({
      target: { tabId },
      func: pageState
    });
    if (!page?.documentId || !page.result) throw new Error('YouTube page unavailable');

    let result = page.result;
    if (hidden !== undefined) {
      const target = { tabId, documentIds: [page.documentId] };
      if (hidden.length && !result.stylesheet) {
        await chrome.scripting.insertCSS({ target, files: ['focus.css'], origin: 'USER' });
      }
      const [updated] = await chrome.scripting.executeScript({ target, func: pageState, args: [hidden] });
      if (!updated?.result) throw new Error('YouTube page unavailable');
      result = updated.result;
    }

    for (const control of switches) {
      control.checked = result.hidden.includes(control.id);
      control.disabled = false;
    }
    status.textContent = 'Applies to this YouTube tab until you reload.';
  } catch {
    status.textContent = 'Open YouTube on desktop to use these controls.';
  }
}

(async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = tab?.url && new URL(tab.url);
    if (!Number.isInteger(tab?.id) || url?.protocol !== 'https:' ||
        !['www.youtube.com', 'youtube.com'].includes(url.hostname)) throw new Error('Not a YouTube tab');
    for (const control of switches) {
      control.addEventListener('change', () => {
        const hidden = switches.filter(item => item.checked).map(item => item.id);
        update(tab.id, hidden);
      });
    }
    await update(tab.id);
  } catch {
    status.textContent = 'Open YouTube on desktop to use these controls.';
  }
})();
