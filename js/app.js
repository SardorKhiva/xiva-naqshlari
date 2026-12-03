/* Xiva naqshlari: asosiy kod (kutubxonasiz, vanilla JS) */
'use strict';
const C = window.CONFIG;                       // config.js: telefon, Telegram, Instagram, xarita
const LANGS = ['uz', 'uz-cyrl', 'ru', 'en', 'tr'];
let T = {}, D = {items: [], process: {}}, L = 'uz', slides = [], idx = 0, item = null;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));  // HTML atribut/matn uchun xavfsiz
const ls = {                                   // localStorage xato bersa ham sayt ishlayveradi
  g: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  s: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};
const t = k => (T[L] && T[L][k]) || (T.uz && T.uz[k]) || k;   // tarjima (topilmasa o‘zbekcha)
const loc = o => (o && (o[L] || o.uz)) || '';                  // {uz:'..', ru:'..'} dan joriy til

/* 1) KUN/TUN rejimi: saqlangan tanlov, bo‘lmasa qurilma sozlamasi */
const setTheme = v => { document.documentElement.dataset.theme = v; ls.s('theme', v); };
setTheme(ls.g('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

/* 2) TIL: saqlangan tanlov, keyin qurilma tili (ru/tr/en/uz), aks holda o‘zbekcha */
function pickLang() {
  const s = ls.g('lang'); if (LANGS.includes(s)) return s;
  for (const n of (navigator.languages || [navigator.language || 'uz'])) {
    const l = n.toLowerCase();
    if (l.startsWith('ru')) return 'ru';
    if (l.startsWith('tr')) return 'tr';
    if (l.startsWith('en')) return 'en';
    if (l.startsWith('uz')) return l.includes('cyrl') ? 'uz-cyrl' : 'uz';
  }
  return 'uz';
}
function setLang(l) {
  L = l; ls.s('lang', l); $('#lang').value = l;
  document.documentElement.lang = l === 'uz-cyrl' ? 'uz-Cyrl' : l;
  document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  renderGallery(); renderProcess(); renderContact();
}

/* 3) Tel va Telegram tugmalari. Telegram xabariga buyum nomi, o‘lchami va havolasi qo‘shiladi */
function actions(it) {
  const url = location.origin + location.pathname + '#item=' + it.id;   // usta bossa, aynan shu buyum ochiladi
  const msg = t('tg_msg').replace('{title}', loc(it.title)).replace('{size}', it.size)
    .replace('{wood}', t('wood_' + it.wood)).replace('{year}', it.year).replace('{url}', url);
  return `<a class="btn" href="tel:${esc(C.phone)}">📞 ${esc(t('call'))}</a>` +
    `<a class="btn tg" target="_blank" rel="noopener" href="https://t.me/${esc(C.telegram)}?text=${encodeURIComponent(msg)}">✈ ${esc(t('tg'))}</a>`;
}

/* 4) GALEREYA: "featured" (usta tanlagan) buyumlar birinchi */
function renderGallery() {
  const list = [...D.items].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  $('#gallery').innerHTML = list.map(it => `<article class="card">${it.featured ? '<span class="star">★</span>' : ''}
    <img src="images/thumbs/${esc(it.images[0])}" alt="${esc(loc(it.title))}" loading="lazy" data-id="${esc(it.id)}">
    <div class="info"><h3>${esc(loc(it.title))}</h3><div class="meta">${esc(it.size)}, ${esc(t('wood_' + it.wood))}, ${esc(it.year)}</div>
    <div class="price">${esc(t('price'))}</div></div><div class="btns">${actions(it)}</div></article>`).join('');
}
$('#gallery').onclick = e => { if (e.target.dataset.id) openLb(e.target.dataset.id); };

/* 5) LIGHTBOX: rasmni bossangiz zoom bo‘ladi; surib (yoki strelkalar bilan) keyingisiga o‘tiladi */
function openLb(id, i = 0) {
  item = D.items.find(x => x.id === id); if (!item) return;
  slides = item.images.map(f => ({src: 'images/' + f})); if (item.youtube) slides.push({yt: item.youtube});
  idx = i; $('#lb').hidden = false; document.body.style.overflow = 'hidden';
  history.replaceState(null, '', '#item=' + id); show();
}
function show() {
  const s = slides[idx]; $('#lbs').classList.remove('z');
  $('#lbs').innerHTML = s.yt
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(s.yt)}" allowfullscreen title="Video"></iframe>`
    : `<img src="${esc(s.src)}" alt="${esc(loc(item.title))}">`;
  $('#lba').innerHTML = actions(item);
  $('#lbp').hidden = $('#lbn').hidden = slides.length < 2;
}
const go = d => { idx = (idx + d + slides.length) % slides.length; show(); };
function closeLb() {
  $('#lb').hidden = true; $('#lbs').innerHTML = ''; document.body.style.overflow = '';
  history.replaceState(null, '', location.pathname + location.search);
}
$('#lbx').onclick = closeLb; $('#lbp').onclick = () => go(-1); $('#lbn').onclick = () => go(1);
$('#lbs').onclick = e => { if (e.target.tagName === 'IMG') $('#lbs').classList.toggle('z'); };
let x0 = 0;
$('#lbs').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive: true});
$('#lbs').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 60 && !$('#lbs').classList.contains('z')) go(dx < 0 ? 1 : -1);
});
document.addEventListener('keydown', e => {
  if ($('#lb').hidden) return;
  if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1);
});
function openFromHash() {                      // #item=darvoza-001 havolasi bilan kirilsa, shu buyum ochiladi
  const m = location.hash.match(/^#item=(.+)$/); if (m) openLb(decodeURIComponent(m[1]));
}
addEventListener('hashchange', openFromHash);

/* 6) ISH JARAYONI (data/items.json ichidagi "process") va ALOQA */
function renderProcess() {
  const p = D.process || {};
  $('#process').innerHTML = (p.photos || []).map(f => `<img src="images/thumbs/${esc(f)}" alt="" loading="lazy">`).join('') +
    (p.youtube ? `<iframe class="yt" loading="lazy" allowfullscreen title="Video" src="https://www.youtube-nocookie.com/embed/${esc(p.youtube)}"></iframe>` : '');
}
function renderContact() {
  const q = C.lat + ',' + C.lng;
  $('#cbtns').innerHTML = `<a class="btn" href="tel:${esc(C.phone)}">📞 ${esc(C.phoneText)}</a>` +
    `<a class="btn tg" target="_blank" rel="noopener" href="https://t.me/${esc(C.telegram)}">✈ Telegram</a>` +
    `<a class="btn ig" target="_blank" rel="noopener" href="https://instagram.com/${esc(C.instagram)}">Instagram</a>` +
    `<a class="btn alt" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${esc(q)}">${esc(t('route'))}</a>`;
  if (!$('#map').getAttribute('src')) $('#map').src = 'https://www.google.com/maps?q=' + q + '&output=embed';
}

/* 7) Ishga tushirish */
Promise.all([fetch('i18n.json').then(r => r.json()), fetch('data/items.json').then(r => r.json())]).then(([i, d]) => {
  T = i; D = d; $('#lang').onchange = e => setLang(e.target.value);
  setLang(pickLang()); openFromHash();
}).catch(e => console.error('Ma‘lumotlarni yuklab bo‘lmadi:', e));
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
