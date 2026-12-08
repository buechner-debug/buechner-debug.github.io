import de from './locales/de.js';
import en from './locales/en.js';

const dictionaries = { de, en };
let current = 'de';

const resolve = (obj, path) => path.split('.').reduce((acc, key) => acc?.[key], obj);

function apply(lang) {
  current = lang;
  const dict = dictionaries[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = resolve(dict, el.dataset.i18n);
    if (typeof val === 'string') el.textContent = val;
  });
  document.documentElement.lang = lang;
  const btn = document.getElementById('lang');
  if (btn) {
    btn.textContent = lang === 'de' ? 'EN' : 'DE';
    btn.setAttribute('aria-label', lang === 'de' ? 'Switch to English' : 'Auf Deutsch umschalten');
  }
  document.dispatchEvent(new CustomEvent('langchange', { detail: dict }));
}

export function init() {
  document.getElementById('lang')?.addEventListener('click', () => apply(current === 'de' ? 'en' : 'de'));
}

export const getDict = () => dictionaries[current];
export const getLang = () => current;
