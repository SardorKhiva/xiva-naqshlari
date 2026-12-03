/* ============================================================================
 * I18N.JS — Xiva naqshlari: ko'p tillilik (5 til), keyin kodni qayta
 * yuklamasdan almashtirish.
 *
 * Tillar: uz (lotin, asosiy/zaxira), uz-cyrl (kirill), ru, en, tr.
 * Har til uchun alohida katalog: i18n/<kod>.json (English kalit -> tarjima).
 * HTML elementlarda `data-i18n="kalit"`; atributlar uchun `data-i18n-attr`.
 *
 * AVTOMATIK TANLASH (birinchi ochilishda, `navigator.languages` bo'yicha):
 *   1) `localStorage` da qo'lda saqlangan til bo'lsa — o'sha.
 *   2) Qurilma tili `ru` -> rus; `tr` -> turk; `en` -> ingliz.
 *   3) Qurilma tili `uz` -> lotin; `uz-Cyrl` -> kirill.
 *   4) Boshqa barcha tillar -> o'zbek (lotin).
 * Til o'zgarganda sahifa QAYTA YUKLANMAYDI; `<html lang>` yangilanadi.
 * Kirill matnlar lotinsiz tayyorlanadi, LEKIN usta o'zi tekshirib chiqishi kerak.
 * Hamma izoh o'zbek tilida.
 * ==========================================================================*/
'use strict';
(function () {

/* Qo'llab-quvvatlanadigan tillar. */
const LANGS = ['uz', 'uz-cyrl', 'ru', 'en', 'tr'];

/* localStorage kaliti (qo'lda tanlangan til). */
const LANG_KEY = 'lang';

/* Asosiy/zaxira til. */
const FALLBACK_LANG = 'uz';

/* Joriy holat. */
const I18N = {
  lang: FALLBACK_LANG,               /* Joriy til kodi. */
  strings: {},                       /* Joriy til katalogi. */
  fallback: {},                      /* Zaxira (uz) katalogi. */
  cache: {},                         /* Yuklangan kataloglar keshi. */
  ready: false                       /* Birinchi yuklash tugadimi. */
};

/* Xavfsiz localStorage. */
const i18nStore = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, /* O'qish. */
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* e'tiborsiz */ } } /* Yozish. */
};

/* Katalogni yuklash (kesh bilan). */
async function loadCatalog(lang) {
  /* Keshda bo'lsa darhol. */
  if (I18N.cache[lang]) return I18N.cache[lang];
  /* i18n/<kod>.json ni olish. */
  const res = await fetch('i18n/' + lang + '.json', { cache: 'no-cache' });
  /* Xato bo'lsa bo'sh obyekt. */
  if (!res.ok) return {};
  /* JSON ni o'qish. */
  const data = await res.json();
  /* Keshga saqlash. */
  I18N.cache[lang] = data;
  /* Qaytarish. */
  return data;
}

/* Tarjima olish: joriy til -> zaxira (uz) -> kalit. */
function t(key) {
  /* Joriy tilda bo'lsa. */
  if (I18N.strings && Object.prototype.hasOwnProperty.call(I18N.strings, key)) return I18N.strings[key];
  /* Zaxira tilda bo'lsa. */
  if (I18N.fallback && Object.prototype.hasOwnProperty.call(I18N.fallback, key)) return I18N.fallback[key];
  /* Topilmasa kalitning o'zi. */
  return key;
}

/* Kalitlarni elementlarga qo'llash. */
function applyTranslations(root) {
  /* Qidirish doirasi. */
  const scope = root || document;
  /* Matn kalitlari. */
  scope.querySelectorAll('[data-i18n]').forEach((el) => {
    /* Kalitni o'qish. */
    const key = el.getAttribute('data-i18n');
    /* Matnni o'rnatish (HTML emas, xavfsiz). */
    el.textContent = t(key);
  });
  /* Atribut kalitlari: `data-i18n-attr="aria-label:kalit,title:kalit2"`. */
  scope.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    /* Vergul bilan ajratilgan juftliklar. */
    el.getAttribute('data-i18n-attr').split(',').forEach((pair) => {
      /* "atribut:kalit" ni ajratish. */
      const parts = pair.split(':');
      /* Ikkalasi bo'lsa. */
      if (parts.length === 2) {
        /* Atribut nomi. */
        const attr = parts[0].trim();
        /* Kalit. */
        const key = parts[1].trim();
        /* Qo'llash. */
        el.setAttribute(attr, t(key));
      }
    });
  });
}

/* Tilni belgilash va qo'llash. */
async function setLang(lang) {
  /* Faqat qo'llab-quvvatlanadigan. */
  const next = LANGS.includes(lang) ? lang : FALLBACK_LANG;
  /* Katalogni yuklash. */
  I18N.strings = await loadCatalog(next);
  /* Zaxira (uz) katalog. */
  if (next !== FALLBACK_LANG) I18N.fallback = await loadCatalog(FALLBACK_LANG);
  else I18N.fallback = I18N.strings;
  /* Joriy til. */
  I18N.lang = next;
  /* Saqlash (qo'lda tanlov). */
  i18nStore.set(LANG_KEY, next);
  /* <html lang> yangilash (uz-cyrl -> uz-Cyrl). */
  document.documentElement.setAttribute('lang', next === 'uz-cyrl' ? 'uz-Cyrl' : next);
  /* Til tanlagichni moslash. */
  const sel = document.getElementById('lang');
  if (sel && sel.value !== next) sel.value = next;
  /* Matnlarni qayta chizish. */
  applyTranslations(document);
  /* Boshqa modullarga xabar (galereya qayta chiziladi). */
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: next } }));
  /* Tayyor. */
  I18N.ready = true;
}

/* Qurilma tilini aniqlaydigan qoidalar (TZ 4-bo'lim). */
function pickLang() {
  /* 1) Oldin qo'lda tanlangan saqlangan til. */
  const saved = i18nStore.get(LANG_KEY);
  /* Saqlangan va ma'lum bo'lsa. */
  if (saved && LANGS.includes(saved)) return saved;
  /* Qurilma tillari ro'yxati (bo'lmasa navigator.language). */
  const prefs = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || FALLBACK_LANG];
  /* Har tilni ko'rib chiqish. */
  for (const raw of prefs) {
    /* Kichik harf va `_` -> `-`. */
    const l = (raw || '').toLowerCase().replace(/_/g, '-');
    /* O'zbek tili. */
    if (l.startsWith('uz')) {
      /* Kirill varianti `uz-Cyrl`. */
      if (l.indexOf('cyrl') !== -1) return 'uz-cyrl';
      /* Aks holda lotin. */
      return 'uz';
    }
    /* Rus. */
    if (l.startsWith('ru')) return 'ru';
    /* Turk. */
    if (l.startsWith('tr')) return 'tr';
    /* Ingliz. */
    if (l.startsWith('en')) return 'en';
  }
  /* 4) Boshqa barcha tillar -> o'zbek (lotin). */
  return FALLBACK_LANG;
}

/* Tashqi API. */
window.I18N = { LANGS, t, setLang, pickLang, applyTranslations, state: I18N };

/* Til tugmasi/tanlagichiga bog'lash. */
function bindLangControl() {
  /* Tanlagich. */
  const sel = document.getElementById('lang');
  /* Bo'lsa, o'zgarishda almashtirish. */
  if (sel) sel.addEventListener('change', (e) => setLang(e.target.value));
}

/* DOM tayyor bo'lganda bog'lash. */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindLangControl);
} else {
  bindLangControl();
}
})();
