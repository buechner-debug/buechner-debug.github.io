import '../css/fonts.css';
import '../css/site.css';

import { init as initI18n, getDict } from './i18n.js';
import { init as initFlow } from './flow.js';

function initCopy() {
  const btn = document.getElementById('copy');
  const mail = document.querySelector('.mail');
  if (!btn || !mail) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(mail.textContent.trim());
    } catch {
      const range = document.createRange();
      range.selectNodeContents(mail);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      return;
    }
    const { copy, copied } = getDict().contact;
    btn.textContent = copied;
    setTimeout(() => { btn.textContent = getDict().contact.copy ?? copy; }, 1800);
  });
}

initI18n();
initFlow();
initCopy();
