/* ============================================================================
 * APP.JS — Xiva naqshlari: asosiy mantiq (kutubxonasiz, vanilla JS).
 *
 * Vazifalar:
 *   - Konfiguratsiya, i18n, galereya, ish jarayoni, aloqa, FAQ ulanadi.
 *   - Til o'zgarganda (`langchange`) hamma narsa qayta chiziladi (reloadsiz).
 *   - ALOQA ma'lumotlari config.js dan; xarita embed; yo'lni ochish tugmalari.
 *   - Service Worker ro'yxatdan o'tkaziladi + "Yangilash" xabari.
 *   - «Ilovani oʻrnatish» (A2HS) qulay joyda, bezovta qilmasdan.
 * Hamma izoh o'zbek tilida.
 * ==========================================================================*/
'use strict';
(function () {

/* Konfiguratsiya (config.js). */
const C = window.CONFIG || {};

/* HTML xavfsiz. */
const esc = (window.Gallery && window.Gallery.esc) ? window.Gallery.esc : (s) =>
  String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Tarjima. */
const t = (key) => (window.I18N ? window.I18N.t(key) : key);

/* Joriy yuklangan ma'lumotlar. */
let DATA = { items: [], process: { photos: [], youtube: [] } };

/* ---- ALOQA bo'limi ---- */
function renderContact() {
  const mount = document.getElementById('contact-body');
  if (!mount) return;
  /* Xarita koordinatasi. */
  const q = C.lat + ',' + C.lng;
  /* Telegram. */
  const tg = 'https://t.me/' + encodeURIComponent(C.telegram || '');
  /* Instagram profil + xabar (ig.me). */
  const igProfile = 'https://instagram.com/' + encodeURIComponent(C.instagram || '');
  const igMessage = 'https://ig.me/m/' + encodeURIComponent(C.instagram || '');
  /* Yo'lni ochish. */
  const routeGoogle = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q);
  const routeYandex = 'https://yandex.com/maps/?rtext=~' + encodeURIComponent(q);
  /* Xarita embed. */
  const mapSrc = 'https://www.google.com/maps?q=' + encodeURIComponent(q) + '&output=embed';

  /* Ma'lumotlar + tugmalar. */
  mount.innerHTML =
    '<ul class="contact-list">' +
      (C.address ? '<li><strong>' + esc(t('address')) + ':</strong> ' + esc(C.address) + '</li>' : '') +
      '<li><strong>' + esc(t('phone_label')) + ':</strong> <a href="tel:' + esc(C.phone) + '">' + esc(C.phoneText || C.phone) + '</a></li>' +
      '<li><strong>' + esc(t('telegram_label')) + ':</strong> <a target="_blank" rel="noopener" href="' + esc(tg) + '">@' + esc(C.telegram) + '</a></li>' +
      '<li><strong>' + esc(t('instagram_label')) + ':</strong> <a target="_blank" rel="noopener" href="' + esc(igProfile) + '">@' + esc(C.instagram) + '</a></li>' +
      (C.workhours ? '<li><strong>' + esc(t('workhours_label')) + ':</strong> ' + esc(C.workhours) + '</li>' : '') +
    '</ul>' +
    '<div class="btns">' +
      '<a class="btn" href="tel:' + esc(C.phone) + '">📞 ' + esc(t('call_btn')) + '</a>' +
      '<a class="btn tg" target="_blank" rel="noopener" href="' + esc(tg) + '">✈️ ' + esc(t('telegram_btn')) + '</a>' +
      /* TAHRIR: Instagram — profilga havola; bosilganda ham xabar oynasi. */
      '<a class="btn ig" target="_blank" rel="noopener" href="' + esc(igMessage) + '">📸 ' + esc(t('instagram_btn')) + '</a>' +
    '</div>';

  /* Xarita. */
  const map = document.getElementById('map');
  if (map) {
    map.setAttribute('title', t('map_title'));
    if (map.getAttribute('src') !== mapSrc) map.setAttribute('src', mapSrc);
  }
  /* Yo'lni ochish tugmalari. */
  const routes = document.getElementById('routes');
  if (routes) {
    routes.innerHTML =
      '<a class="btn alt" target="_blank" rel="noopener" href="' + esc(routeGoogle) + '">' + esc(t('route')) + ' · ' + esc(t('route_google')) + '</a>' +
      '<a class="btn alt" target="_blank" rel="noopener" href="' + esc(routeYandex) + '">' + esc(t('route')) + ' · ' + esc(t('route_yandex')) + '</a>';
  }
}

/* ---- Hamma narsani chizish ---- */
function renderAll() {
  window.Gallery.renderGallery(DATA.items, '#gallery');
  window.Gallery.renderProcess(DATA.process, '#process-grid');
  renderContact();
}

/* ---- Footer yil ---- */
function renderFooter() {
  const year = document.getElementById('footer-year');
  if (year) year.textContent = String(new Date().getFullYear());
}

/* ============================================================================
 * Service Worker + «Yangilash» + «Ilovani oʻrnatish»
 * ==========================================================================*/
function setupServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  /* Sahifa yuklangandan keyin ro'yxatdan o'tkazish. */
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then((reg) => {
      /* Kutayotgan yangilanish bor bo'lsa. */
      if (reg.waiting) showUpdateToast(reg.waiting);
      /* Yangi versiya topilganda. */
      reg.addEventListener('updatefound', () => {
        const sw = reg.installing;
        if (!sw) return;
        sw.addEventListener('statechange', () => {
          /* O'rnatilgan + oldin controller bo'lsa -> yangilanish. */
          if (sw.state === 'installed' && navigator.serviceWorker.controller) showUpdateToast(sw);
        });
      });
    }).catch((err) => console.warn('Service Worker ro‘yxatdan o‘tmadi:', err));
  });
  /* Controller almashganda sahifani yangilash. */
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return; refreshing = true; window.location.reload();
  });
  /* SW dan kelgan xabarlar. */
  navigator.serviceWorker.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'CACHE_UPDATED') { /* kesh yangilandi */ }
  });
}

/* «Yangilash» xabari. */
function showUpdateToast(sw) {
  const toast = document.getElementById('toast-update');
  if (!toast) return;
  toast.hidden = false;
  const btn = document.getElementById('update-reload');
  if (btn && !btn.__bound) {
    btn.__bound = true;
    btn.addEventListener('click', () => { sw.postMessage({ type: 'SKIP_WAITING' }); });
  }
}

/* «Ilovani oʻrnatish» (A2HS) — qulay joyda, bezovta qilmasdan. */
let deferredPrompt = null;
function setupInstall() {
  const toast = document.getElementById('toast-install');
  const installBtn = document.getElementById('install-app');
  const dismissBtn = document.getElementById('install-dismiss');
  /* Brauzer o'rnatishni taklif qilganda. */
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();                  /* Brauzer o'zi ko'rsatmasin. */
    deferredPrompt = e;                  /* Saqlab, keyinroq so'raymiz. */
    if (toast) toast.hidden = false;     /* Bizning qulay tugma. */
  });
  /* O'rnatish tugmasi. */
  if (installBtn) installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();             /* Brauzer dialogini ko'rsatish. */
    await deferredPrompt.userChoice;     /* Foydalanuvchi tanlovi. */
    deferredPrompt = null;               /* Tozalash. */
    if (toast) toast.hidden = true;      /* Xabarni yopish. */
  });
  /* Yopish. */
  if (dismissBtn) dismissBtn.addEventListener('click', () => { if (toast) toast.hidden = true; });
  /* O'rnatilgandan keyin yashirish. */
  window.addEventListener('appinstalled', () => { if (toast) toast.hidden = true; });
}

/* ---- Ishga tushirish ---- */
function init() {
  /* Galereya hodisalari. */
  window.Gallery.bindGallery('#gallery');
  /* Footer. */
  renderFooter();
  /* Ma'lumotlarni yuklash. */
  fetch('data/items.json', { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error('items.json'); return r.json(); })
    .then((d) => {
      DATA = { items: d.items || [], process: d.process || { photos: [], youtube: [] } };
      renderAll();
      /* Tilni belgilash (saqlangan yoki qurilmadan). */
      return window.I18N.setLang(window.I18N.pickLang());
    })
    .then(() => {
      /* Chizilgandan keyin hash bo'yicha ochish. */
      window.Gallery.openFromHash();
    })
    .catch((e) => console.error('Ma‘lumotlarni yuklab bo‘lmadi:', e));

  /* Til o'zgarganda qayta chizish. */
  document.addEventListener('langchange', renderAll);
  /* Hash o'zgarganda lightbox. */
  window.addEventListener('hashchange', () => window.Gallery.openFromHash());

  /* Service Worker + o'rnatish. */
  setupServiceWorker();
  setupInstall();
}

/* DOM tayyor. */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
})();
