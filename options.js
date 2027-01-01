for (const el of document.querySelectorAll('[data-text]')) {
  el.textContent = chrome.i18n.getMessage(el.dataset.text);
}

// The defaults are the same as in content.js.
chrome.storage.local.get({ hideOwned: true, hideFamily: true }).then((settings) => {
  for (const [name, value] of Object.entries(settings)) {
    const input = document.querySelector(`[name=${name}]`);
    input.checked = value;
    input.addEventListener('change', () => chrome.storage.local.set({ [name]: input.checked }));
  }
});
