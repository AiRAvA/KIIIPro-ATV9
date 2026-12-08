const capture = document.querySelector('#capture-dialog');
const fullScreen = document.querySelector('#full-screen');
for (const link of document.querySelectorAll('[data-screen]')) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.querySelector('#capture-title').textContent = link.dataset.title;
    fullScreen.src = link.href;
    fullScreen.alt = link.querySelector('img').alt;
    capture.showModal();
  });
}

const email = document.querySelector('#paypal-email');
const copyStatus = document.querySelector('#copy-status');
document.querySelector('#copy-email').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(email.textContent);
    copyStatus.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = document.execCommand('copy') ? 'Email copied' : 'Email selected for copying';
  }
});
