import de from './locales/de.js';
import en from './locales/en.js';

const dictionaries = { de, en };
const STORE_KEY = 'lang';
let current = 'de';

const resolve = (obj, path) => path.split('.').reduce((acc, key) => acc?.[key], obj);

function remember(lang) {
  try { localStorage.setItem(STORE_KEY, lang); } catch { /* storage unavailable */ }
}

function stored() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl in dictionaries) return fromUrl;
  try { return localStorage.getItem(STORE_KEY); } catch { return null; }
}

function apply(lang) {
  current = lang;
  const dict = dictionaries[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = resolve(dict, el.dataset.i18n);
    if (typeof val === 'string') el.textContent = val;
  });
  document.documentElement.lang = lang;
  if (document.body.dataset.page === 'home') document.title = dict.meta.title;
  const btn = document.getElementById('lang');
  if (btn) {
    btn.textContent = lang === 'de' ? 'EN' : 'DE';
    btn.setAttribute('aria-label', lang === 'de' ? 'EN – English' : 'DE – Deutsch');
    btn.lang = lang === 'de' ? 'en' : 'de';
  }
  document.dispatchEvent(new CustomEvent('langchange', { detail: dict }));
}

export function init() {
  const btn = document.getElementById('lang');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const next = current === 'de' ? 'en' : 'de';
    remember(next);
    apply(next);
  });
  if (stored() === 'en') apply('en');
}

export const getDict = () => dictionaries[current];
export const getLang = () => current;
