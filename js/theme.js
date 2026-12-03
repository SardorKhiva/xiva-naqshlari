/* ============================================================================
 * THEME.JS — Xiva naqshlari: kun / tun rejimi.
 * Suzib yuruvchi dumaloq tugma (#theme, pastki o'ng burchak).
 * Birinchi ochilishda qurilma sozlamasi (prefers-color-scheme),
 * keyin foydalanuvchi tanlovi `localStorage` da saqlanadi.
 * Hamma izoh o'zbek tilida.
 * ==========================================================================*/
'use strict';
(function () {

/* Saqlash kaliti va rejim nomlari. */
const THEME_KEY = 'theme';            /* localStorage kaliti. */
const THEME_LIGHT = 'light';          /* Kun rejimi. */
const THEME_DARK = 'dark';            /* Tun rejimi. */

/* Xavfsiz localStorage (maxfiy rejim yoki to'lgan bo'lsa ham ishlaydi). */
const themeStore = {
  /* Qiymatni o'qish; xato bo'lsa null. */
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  /* Qiymatni yozish; xato bo'lsa jim o'tkazib yuborish. */
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* e'tiborsiz */ } }
};

/* Rejimni <html data-theme="..."> ga qo'yish va tugmani yangilash. */
function applyTheme(mode) {
  /* Faqat ma'lum qiymatlar; aks holda kun. */
  const value = mode === THEME_DARK ? THEME_DARK : THEME_LIGHT;
  /* Butun sahifaga qo'llash. */
  document.documentElement.setAttribute('data-theme', value);
  /* Tugmani topish. */
  const btn = document.getElementById('theme');
  /* Mavjud bo'lsa: aria-pressed va belgi yangilanadi. */
  if (btn) {
    btn.setAttribute('aria-pressed', value === THEME_DARK ? 'true' : 'false');
    /* Ko'rinadigan belgi: kun -> tun, tun -> kun. */
    btn.textContent = value === THEME_DARK ? '☀' : '☾';
  }
  /* Brauzer/OS mavzusiga xabar (meta theme-color). */
  const meta = document.querySelector('meta[name="theme-color"]');
  /* theme-color ni rejimga moslash. */
  if (meta) meta.setAttribute('content', value === THEME_DARK ? '#0F1C26' : '#1F8A9E');
}

/* Dastlabki rejimni aniqlash: saqlangan tanlov, bo'lmasa qurilma. */
function initialTheme() {
  /* Oldin saqlangan? */
  const saved = themeStore.get(THEME_KEY);
  /* Saqlangan bo'lsa o'shani. */
  if (saved === THEME_DARK || saved === THEME_LIGHT) return saved;
  /* matchMedia mavjud bo'lsa qurilma sozlamasi. */
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return THEME_DARK;
  /* Aks holda kun. */
  return THEME_LIGHT;
}

/* Rejimni almashtirish va saqlash. */
function toggleTheme() {
  /* Joriy rejim. */
  const current = document.documentElement.getAttribute('data-theme') === THEME_DARK ? THEME_DARK : THEME_LIGHT;
  /* Teskarisiga. */
  const next = current === THEME_DARK ? THEME_LIGHT : THEME_DARK;
  /* Qo'llash. */
  applyTheme(next);
  /* Saqlash. */
  themeStore.set(THEME_KEY, next);
}

/* Sahifa yuklanganda ishga tushirish. */
function initTheme() {
  /* Boshlang'ich rejim. */
  applyTheme(initialTheme());
  /* Tugmani topish. */
  const btn = document.getElementById('theme');
  /* Bosilganda almashtirish. */
  if (btn) btn.addEventListener('click', toggleTheme);
  /* Foydalanuvchi hali tanlamagan bo'lsa, qurilma o'zgarishiga ergashish. */
  if (window.matchMedia) {
    /* Tun/kun o'zgarishini tinglash. */
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    /* O'zgarish ishlov beruvchisi. */
    const onChange = (e) => {
      /* Faqat foydalanuvchi qo'lda tanlamagan bo'lsa. */
      if (!themeStore.get(THEME_KEY)) applyTheme(e.matches ? THEME_DARK : THEME_LIGHT);
    };
    /* Yangi brauzerlar. */
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    /* Eski brauzerlar (Android 8+, iOS 14+). */
    else if (mq.addListener) mq.addListener(onChange);
  }
}

/* DOM tayyor bo'lganda. */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTheme);
} else {
  initTheme();
}
})();
