/* ============================================================================
 * GALLERY.JS — Xiva naqshlari: galereya kartalari + lightbox + YouTube.
 *
 * - Kartalar `data/items.json` dan yasaladi; `featured: true` birinchi chiqadi.
 * - Har kartada: asosiy rasm + kichik sonli belgi (1/4), nomi, o'lchami,
 *   yog'och/material turi, yasalgan yili, pastida 📞 Qo'ng'iroq + ✈️ Telegram.
 * - Narx ko'rsatilmaydi; kichik izoh «Narxi kelishiladi».
 * - Kartalar sekin silliq paydo bo'ladi (IntersectionObserver + CSS);
 *   `prefers-reduced-motion` da animatsiya o'chadi.
 * - Rasmlar `loading="lazy"`, WebP, `srcset` (400/900/1600).
 * - Lightbox: butun ekranli; zoom (ikki marta bosish, telefonda pinch,
 *   kompyuterda tugma + g'ildirak); oldingi/keyingi (strelkalar, swipe,
 *   klaviatura ← →); yuqori o'ng ✕ (Esc ham); ichida tel + Telegram;
 *   YouTube — oxirgi slayd, faqat bosilganda yuklanadi (embed); `#item=id`.
 * Hamma izoh o'zbek tilida.
 * ==========================================================================*/
'use strict';
(function () {

/* HTML maxsus belgilarni xavfsiz qilish. */
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* Joriy til. */
function lang() { return (window.I18N && window.I18N.state.lang) || 'uz'; }

/* Tarjima. */
function t(key) { return window.I18N ? window.I18N.t(key) : key; }

/* Lokalizatsiya qilingan sarlavha (topilmasa uz). */
function loc(o) {
  if (!o) return '';
  if (typeof o === 'string') return o;
  return o[lang()] || o.uz || o['uz-cyrl'] || '';
}

/* Materialni tarjima qilish. */
function woodLabel(w) { return t('wood_' + w); }

/* Rasm manzillari: kichik/o'rta/katta (400/900/1600). */
function imgSrcSet(name) {
  return 'images/' + name + '.400.webp 400w, images/' + name + '.900.webp 900w, images/' + name + '.1600.webp 1600w';
}
function imgSrc(name) { return 'images/' + name + '.400.webp'; } /* Zaxira kichik. */
function imgFull(name) { return 'images/' + name + '.1600.webp'; } /* Katta. */

/* YouTube video ID sini ajratish (to'liq havola yoki faqat ID). */
function ytId(v) {
  if (!v) return '';
  const s = String(v).trim();
  const m = s.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{6,})/);
  if (m) return m[1];
  return /^[A-Za-z0-9_-]{6,}$/.test(s) ? s : '';
}
/* YouTube oldindan ko'rinish rasmi. */
function ytThumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }

/* Sayt manzili (config.siteUrl yoki joriy sahifa). */
function siteBase() {
  const c = window.CONFIG || {};
  if (c.siteUrl) return c.siteUrl.endsWith('/') ? c.siteUrl : c.siteUrl + '/';
  return location.origin + location.pathname.replace(/[^/]*$/, '');
}

/* Buyum havolasi (#item=id). */
function itemUrl(id) { return siteBase() + '#item=' + encodeURIComponent(id); }

/* Telegram tayyor xabari. */
function telegramMessage(it) {
  const tpl = t('tg_message');
  return tpl
    .replace(/\{title\}/g, loc(it.title))
    .replace(/\{size\}/g, it.size || '')
    .replace(/\{wood\}/g, woodLabel(it.wood))
    .replace(/\{year\}/g, it.year != null ? String(it.year) : '')
    .replace(/\{url\}/g, itemUrl(it.id));
}

/* Telegram havolasi. */
function telegramUrl(it) {
  const user = (window.CONFIG && window.CONFIG.telegram) || '';
  return 'https://t.me/' + encodeURIComponent(user) + '?text=' + encodeURIComponent(telegramMessage(it));
}

/* Qo'ng'iroq havolasi. */
function telUrl() { return 'tel:' + ((window.CONFIG && window.CONFIG.phone) || ''); }

/* Qo'ng'iroq + Telegram tugmalari (karta va lightbox uchun). */
function actionsHtml(it) {
  return '<a class="btn" href="' + esc(telUrl()) + '">📞 ' + esc(t('call')) + '</a>' +
    '<a class="btn tg" target="_blank" rel="noopener" href="' + esc(telegramUrl(it)) + '">✈️ ' + esc(t('telegram')) + '</a>';
}

/* Bitta karta HTML. */
function cardHtml(it) {
  /* Rasm soni (YouTube oxirgi slayd sifatida lightboxda, karta belgisiga kirmaydi). */
  const count = (it.images && it.images.length) || 1;
  /* Karta. */
  return '<article class="card" data-id="' + esc(it.id) + '">' +
    /* Rasm (fokuslanadigan, klaviatura bilan ochiladi). */
    '<div class="card-media" role="button" tabindex="0" aria-label="' + esc(loc(it.title)) + '" data-open="' + esc(it.id) + '">' +
      '<img src="' + esc(imgSrc(it.images[0])) + '" srcset="' + esc(imgSrcSet(it.images[0])) + '" ' +
      'sizes="(min-width:72rem) 25vw, (min-width:48rem) 33vw, (min-width:30rem) 50vw, 100vw" ' +
      'alt="' + esc(loc(it.title)) + '" loading="lazy" decoding="async" width="400" height="500">' +
      /* Kichik sonli belgi 1/4. */
      (count > 1 ? '<span class="badge-count" aria-label="' + esc(t('item_photos')) + '">1/' + count + '</span>' : '') +
      /* Usta tanlagani nishoni. */
      (it.featured ? '<span class="badge-featured">★ ' + esc(t('featured')) + '</span>' : '') +
    '</div>' +
    /* Ma'lumot. */
    '<div class="card-info"><h3>' + esc(loc(it.title)) + '</h3>' +
      '<div class="meta">' + esc(it.size || '') + (it.wood ? ' · ' + esc(woodLabel(it.wood)) : '') + (it.year != null ? ' · ' + esc(String(it.year)) : '') + '</div>' +
      '<div class="price">' + esc(t('price')) + '</div></div>' +
    /* Tugmalar. */
    '<div class="btns">' + actionsHtml(it) + '</div>' +
  '</article>';
}

/* ---- IntersectionObserver: kartalarni sekin ko'rsatish ---- */
let revealObserver = null;
function observeCards(root) {
  const cards = (root || document).querySelectorAll('.card');
  /* Kamroq harakat yoki observer yo'q -> darhol ko'rsatish. */
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduced) {
    cards.forEach((c) => c.classList.add('in'));
    return;
  }
  /* Observer yaratish. */
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  }
  /* Har kartani kuzatish. */
  cards.forEach((c) => revealObserver.observe(c));
}

/* ---- Galereyani chizish ---- */
let currentItems = [];                 /* Joriy buyumlar (lightbox uchun). */
function renderGallery(items, mountSelector) {
  /* Featured birinchi (barqaror tartib). */
  const list = (items || []).slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  currentItems = list;
  /* Mount. */
  const mount = document.querySelector(mountSelector || '#gallery');
  if (!mount) return;
  /* HTML. */
  mount.innerHTML = list.map(cardHtml).join('');
  /* Reveal. */
  observeCards(mount);
}

/* ============================================================================
 * LIGHTBOX
 * ==========================================================================*/
const LB = {
  item: null, slides: [], idx: 0,     /* Joriy buyum/slaydlar/indeks. */
  zoom: 1, panX: 0, panY: 0,          /* Zoom holati. */
  root: null, stage: null, imgEl: null,/* Elementlar. */
  lastFocus: null                     /* Fokusni qaytarish uchun. */
};
const MIN_ZOOM = 1, MAX_ZOOM = 5;      /* Zoom chegaralari. */

/* Zoom transform qo'llash. */
function applyZoom() {
  if (!LB.imgEl) return;
  LB.imgEl.style.transform = 'translate(' + LB.panX + 'px,' + LB.panY + 'px) scale(' + LB.zoom + ')';
  if (LB.stage) LB.stage.classList.toggle('zoomed', LB.zoom > 1);
}
/* Zoomni qayta tiklash. */
function resetZoom() { LB.zoom = 1; LB.panX = 0; LB.panY = 0; applyZoom(); }
/* Zoomni chegarada ushlab turish. */
function clampZoom(z) { return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z)); }

/* Lightboxni ochish. */
function openLightbox(id, startIndex) {
  /* Buyumni topish. */
  const it = currentItems.find((x) => x.id === id);
  if (!it) return;
  LB.item = it;
  /* Slaydlar: rasmlar + oxirida YouTube (bo'lsa). */
  LB.slides = (it.images || []).map((name) => ({ type: 'image', name }));
  const vid = ytId(it.youtube);
  if (vid) LB.slides.push({ type: 'youtube', id: vid });
  /* Agar bo'sh bo'lsa, bitta rasm fallback. */
  if (!LB.slides.length) LB.slides = [{ type: 'image', name: '' }];
  /* Boshlang'ich indeks. */
  LB.idx = startIndex || 0;
  /* Elementlar. */
  LB.root = document.getElementById('lb');
  LB.stage = document.getElementById('lb-stage');
  /* Oxirgi fokusni eslab qolish. */
  LB.lastFocus = document.activeElement;
  /* Ochish. */
  LB.root.hidden = false;
  document.body.style.overflow = 'hidden';
  /* URL ga #item=id qo'shish (havola ulashish uchun). */
  history.replaceState(null, '', basePath() + '#item=' + encodeURIComponent(id));
  /* Chizish. */
  showSlide();
  /* Fokusni ✕ ga. */
  const closeBtn = document.getElementById('lbx');
  if (closeBtn) closeBtn.focus();
}

/* Joriy sahifa yo'li (# dan oldin). */
function basePath() { return location.href.split('#')[0]; }

/* Slaydni chizish. */
function showSlide() {
  const s = LB.slides[LB.idx];
  const stage = LB.stage;
  /* Zoomni tiklash. */
  resetZoom();
  /* Slayd raqamini yangilash (ko'rsatilmaydi, lekin a11y uchun). */
  stage.setAttribute('aria-label', (LB.idx + 1) + ' / ' + LB.slides.length);
  /* Strelkalarni yashirish (1 slayd). */
  const prev = document.getElementById('lbp'), next = document.getElementById('lbn');
  if (prev) prev.hidden = LB.slides.length < 2;
  if (next) next.hidden = LB.slides.length < 2;
  /* Kontent. */
  if (s.type === 'youtube') {
    /* YouTube slaydi — click-to-load qilamiz. */
    stage.innerHTML = youTubeFacadeHtml(s.id, loc(LB.item.title), true);
  } else {
    /* Rasm slaydi. */
    const full = s.name ? imgFull(s.name) : '';
    stage.innerHTML = '<img src="' + esc(full) + '" alt="' + esc(loc(LB.item.title)) + '" draggable="false">';
  }
  /* Rasm elementini eslab qolish. */
  LB.imgEl = stage.querySelector('img');
  /* Zoom tugmalarini yangilash. */
  applyZoom();
  /* Aloqa tugmalari. */
  const lba = document.getElementById('lba');
  if (lba && LB.item) lba.innerHTML = actionsHtml(LB.item);
}

/* YouTube facade HTML (faqat bosilganda iframe yuklanadi). */
function youTubeFacadeHtml(id, title, inLightbox) {
  return '<button type="button" class="yt-facade" data-yt="' + esc(id) + '" aria-label="' + esc(t('yt_play')) + '">' +
    '<img src="' + esc(ytThumb(id)) + '" alt="" loading="lazy">' +
    '<span class="yt-play" aria-hidden="true"><span>▶</span></span>' +
  '</button>';
}

/* YouTube facade ni iframe ga almashtirish. */
function activateYouTube(btn) {
  const id = btn.getAttribute('data-yt');
  const title = t('yt_title');
  const iframe = document.createElement('iframe');
  iframe.className = 'yt-iframe';        /* Sinf. */
  iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
  iframe.title = title;
  iframe.setAttribute('allow', 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture');
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('loading', 'lazy');
  iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  /* Tugmani iframe bilan almashtirish. */
  btn.replaceWith(iframe);
}

/* Lightboxni yopish. */
function closeLightbox() {
  const root = document.getElementById('lb');
  root.hidden = true;
  LB.stage.innerHTML = '';
  document.body.style.overflow = '';
  /* URL ni tozalash (#item ni olib tashlash). */
  history.replaceState(null, '', basePath());
  /* Fokusni qaytarish. */
  if (LB.lastFocus && LB.lastFocus.focus) LB.lastFocus.focus();
  LB.item = null;
}

/* Oldingi/keyingi. */
function go(delta) {
  if (LB.slides.length < 2) return;
  LB.idx = (LB.idx + delta + LB.slides.length) % LB.slides.length;
  showSlide();
}

/* ---- Lightbox hodisalarini bog'lash ---- */
function bindLightbox() {
  const root = document.getElementById('lb');
  const stage = document.getElementById('lb-stage');
  if (!root || !stage) return;

  /* ✕ yopish. */
  document.getElementById('lbx').addEventListener('click', closeLightbox);
  /* Strelkalar. */
  document.getElementById('lbp').addEventListener('click', () => go(-1));
  document.getElementById('lbn').addEventListener('click', () => go(1));
  /* Zoom tugmalari (kompyuterda tugma bilan zoom; g'ildirak/pinch ham bor). */
  const zin = document.getElementById('lbzin'), zout = document.getElementById('lbzout');
  if (zin) zin.addEventListener('click', () => zoomBy(1.2));
  if (zout) zout.addEventListener('click', () => zoomBy(1 / 1.2));

  /* YouTube facade bosilganda iframe (event delegation). */
  stage.addEventListener('click', (e) => {
    const yt = e.target.closest('.yt-facade');
    if (yt) { activateYouTube(yt); return; }
  });

  /* Klaviatura. */
  document.addEventListener('keydown', (e) => {
    if (root.hidden) return;
    if (e.key === 'Escape') { closeLightbox(); }
    else if (e.key === 'ArrowLeft') { go(-1); }
    else if (e.key === 'ArrowRight') { go(1); }
    /* Zoom klaviatura: + / - / 0. */
    else if (e.key === '+' || e.key === '=') { zoomBy(1.2); }
    else if (e.key === '-' || e.key === '_') { zoomBy(1 / 1.2); }
    else if (e.key === '0') { resetZoom(); }
  });

  /* ---- Sichqoncha: ikki marta bosish zoom ---- */
  stage.addEventListener('dblclick', (e) => {
    if (e.target.tagName !== 'IMG') return;
    if (LB.zoom > 1) resetZoom(); else setZoom(2, e.clientX, e.clientY);
  });

  /* ---- Sichqoncha g'ildiragi zoom ---- */
  stage.addEventListener('wheel', (e) => {
    if (e.target.tagName !== 'IMG') return;
    e.preventDefault();
    zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY);
  }, { passive: false });

  /* ---- Sichqoncha bilan sudrab ko'chirish (zoom paytida) ---- */
  let mDrag = false, mx = 0, my = 0;
  stage.addEventListener('mousedown', (e) => {
    if (e.target.tagName !== 'IMG' || LB.zoom <= 1) return;
    mDrag = true; mx = e.clientX; my = e.clientY; e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => {
    if (!mDrag) return;
    LB.panX += e.clientX - mx; LB.panY += e.clientY - my; mx = e.clientX; my = e.clientY; applyZoom();
  });
  window.addEventListener('mouseup', () => { mDrag = false; });

  /* ---- Sensorli: swipe + pinch + pan ---- */
  let touchStartX = 0, touchStartY = 0, startDist = 0, startZoom = 1, pinching = false, panStartX = 0, panStartY = 0, panBaseX = 0, panBaseY = 0, moved = false;
  /* Ikki barmoq masofasi. */
  const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);

  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      /* Pinch boshlanishi. */
      pinching = true; startDist = dist(e.touches[0], e.touches[1]); startZoom = LB.zoom;
    } else if (e.touches.length === 1) {
      /* Bitta barmoq. */
      touchStartX = e.touches[0].clientX; touchStartY = e.touches[0].clientY; moved = false;
      panStartX = e.touches[0].clientX; panStartY = e.touches[0].clientY; panBaseX = LB.panX; panBaseY = LB.panY;
    }
  }, { passive: true });

  stage.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && pinching) {
      /* Pinch zoom. */
      e.preventDefault();
      const d = dist(e.touches[0], e.touches[1]);
      LB.zoom = clampZoom(startZoom * (d / startDist)); applyZoom();
    } else if (e.touches.length === 1) {
      if (LB.zoom > 1) {
        /* Zoom paytida pan. */
        e.preventDefault();
        LB.panX = panBaseX + (e.touches[0].clientX - panStartX);
        LB.panY = panBaseY + (e.touches[0].clientY - panStartY); applyZoom();
      }
      /* Surilgani belgisi. */
      if (Math.abs(e.touches[0].clientX - touchStartX) > 10 || Math.abs(e.touches[0].clientY - touchStartY) > 10) moved = true;
    }
  }, { passive: false });

  stage.addEventListener('touchend', (e) => {
    /* Pinch tugadi. */
    if (pinching) { pinching = false; return; }
    /* Swipe (zoom emas, harakat bo'lsa, bir barmoq). */
    if (LB.zoom <= 1 && moved && e.changedTouches.length === 1) {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      /* Gorizontal surish ustun. */
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}

/* Zoom biroz. */
function zoomBy(factor, cx, cy) { setZoom(LB.zoom * factor, cx, cy); }
/* Zoomni o'rnatish (markaz atrofida). */
function setZoom(z, cx, cy) {
  const prev = LB.zoom;
  LB.zoom = clampZoom(z);
  /* Zoom markaziga pan moslash (agar koordinata berilgan bo'lsa). */
  if (cx != null && cy != null && LB.stage && LB.imgEl) {
    const rect = LB.stage.getBoundingClientRect();
    const ox = cx - rect.left - rect.width / 2 - LB.panX;
    const oy = cy - rect.top - rect.height / 2 - LB.panY;
    const k = LB.zoom / prev;
    LB.panX -= ox * (k - 1);
    LB.panY -= oy * (k - 1);
  }
  /* Agar zoom 1 ga qaytsa pan tozalansin. */
  if (LB.zoom <= 1) { LB.panX = 0; LB.panY = 0; }
  applyZoom();
}

/* ---- Karta ochish hodisalari ---- */
function bindGallery(mountSelector) {
  const mount = document.querySelector(mountSelector || '#gallery');
  if (!mount) return;
  /* Bosish. */
  mount.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open]');
    /* Tugma/link ichida bo'lsa (tel/telegram) ochilmasin. */
    if (e.target.closest('a')) return;
    if (opener) openLightbox(opener.getAttribute('data-open'));
  });
  /* Klaviatura (Enter/Space). */
  mount.addEventListener('keydown', (e) => {
    const opener = e.target.closest('[data-open]');
    if (opener && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openLightbox(opener.getAttribute('data-open')); }
  });
}

/* #item=id havolasi bilan kirilsa ochish. */
function openFromHash() {
  const m = location.hash.match(/^#item=(.+)$/);
  if (m) openLightbox(decodeURIComponent(m[1]));
}

/* ============================================================================
 * ISH JARAYONI (process) — 4-6 rasm + 1-2 YouTube (click-to-load).
 * ==========================================================================*/
function renderProcess(process, mountSelector) {
  const mount = document.querySelector(mountSelector || '#process-grid');
  if (!mount) return;
  const p = process || {};
  /* Rasmlar. */
  let html = (p.photos || []).map((name) =>
    '<img src="' + esc(imgSrc(name)) + '" srcset="' + esc(imgSrcSet(name)) + '" sizes="(min-width:48rem) 25vw, 50vw" alt="" loading="lazy" decoding="async" width="400" height="400">'
  ).join('');
  /* YouTube(lar). */
  const vids = Array.isArray(p.youtube) ? p.youtube : (p.youtube ? [p.youtube] : []);
  vids.forEach((v) => { const id = ytId(v); if (id) html += youTubeFacadeHtml(id, t('process_title'), false); });
  mount.innerHTML = html;
  /* YouTube click-to-load (event delegation). */
  if (!mount.__ytBound) {
    mount.addEventListener('click', (e) => { const yt = e.target.closest('.yt-facade'); if (yt) activateYouTube(yt); });
    mount.__ytBound = true;
  }
}

/* Tashqi API. */
window.Gallery = {
  renderGallery, renderProcess, openLightbox, closeLightbox,
  bindGallery, bindLightbox, openFromHash, currentItems,
  /* Til o'zgarganda qayta chizish uchun. */
  esc, loc, t
};

/* Lightboxni bir marta bog'lash. */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindLightbox);
} else {
  bindLightbox();
}
})();
