/* ============================================================================
 * SW.JS — Xiva naqshlari Service Worker. Oflayn ishlash + yangilanish.
 *
 * Strategiyalar:
 *   - Sayt qobig'i (HTML/CSS/JS/shrift/ornament/ikon) — CACHE-FIRST.
 *   - `data/items.json` + `i18n/*` — STALE-WHILE-REVALIDATE.
 *   - Rasmlar — ishlatilganda keshlanadi (CACHE-ON-USE), CHEGARALANGAN hajmda.
 *   - Oflayn: galereya + oldin ko'rilgan rasmlar internetsiz ochiladi;
 *     qo'ng'iroq tugmasi (`tel:`) baribir ishlaydi (OS hal qiladi).
 *   - Yangilanish: kesh versiyasi (CACHE_VERSION); yangi versiya kelsa ilova
 *     foydalanuvchiga «Yangilash» xabarini ko'rsatadi (app.js), bosilganda
 *     `SKIP_WAITING` -> activate -> sahifa yangilanadi.
 *   - GitHub Pages quyi papka: barcha yo'llar NISBIY (scope/start_url to'g'ri).
 * Kutubxonasiz. Hamma izoh o'zbek tilida.
 * ==========================================================================*/
'use strict';

/* TAHRIR: kesh versiyasi. Yangi versiya chiqqanda oshiring (masalan 'xiva-v2'). */
const CACHE_VERSION = 'xiva-v1';

/* Alohida kesh nomlari. */
const SHELL_CACHE = CACHE_VERSION + '-shell';   /* Qobiq. */
const DATA_CACHE = CACHE_VERSION + '-data';     /* items.json + i18n. */
const IMAGE_CACHE = CACHE_VERSION + '-images';  /* Rasmlar. */

/* TAHRIR: rasm keshining maksimal hajmi (chegaralangan). */
const MAX_IMAGES = 120;

/* Nisbiy scope (GitHub Pages /REPO/ uchun). */
const BASE = new URL('./', self.location).pathname;

/* Sayt qobig'i (oldindan keshlanadi). Nisbiy yo'llar. */
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'js/app.js',
  'js/i18n.js',
  'js/gallery.js',
  'js/theme.js',
  'config.js',
  'data/items.json',
  'i18n/uz.json',
  'i18n/uz-cyrl.json',
  'i18n/ru.json',
  'i18n/en.json',
  'i18n/tr.json',
  /* Shriftlar. */
  'fonts/NotoSans-Regular.ttf',
  'fonts/NotoSans-Bold.ttf',
  'fonts/NotoSerif-Regular.ttf',
  'fonts/NotoSerif-Bold.ttf',
  /* Ornamentlar. */
  'assets/ornaments/border.svg',
  'assets/ornaments/islimiy.svg',
  'assets/ornaments/girih.svg',
  'assets/ornaments/qochqor.svg',
  'assets/ornaments/bg-pattern.svg',
  'assets/ornaments/loader.svg',
  /* Ikonlar. */
  'assets/icons/icon.svg',
  'assets/icons/icon-maskable.svg',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-192.png',
  'assets/icons/icon-maskable-512.png',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/favicon-32.png'
];

/* Stale-while-revalidate qo'llanadigan yo'llar. */
const SWR = [/\/data\/items\.json$/, /\/i18n\/[^/]+\.json$/];

/* ---- O'rnatish: qobiqni keshga yozish ---- */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL.map((p) => new Request(p, { cache: 'reload' }))))
      .catch((err) => console.warn('Qobiq keshlanmadi:', err))
      /* Faollashguncha kutamiz; skipWaiting FAQAT foydalanuvchi bosganda. */
  );
});

/* ---- Faollashish: eski keshlarni tozalash ---- */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k !== SHELL_CACHE && k !== DATA_CACHE && k !== IMAGE_CACHE)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* ---- Cache-first (qobiq) ---- */
async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;
  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(request, res.clone());
    return res;
  } catch (e) {
    /* Oflayn: keshda yo'q bo'lsa navigatsiya uchun index.html. */
    if (request.mode === 'navigate') {
      const fallback = await caches.match(new URL('index.html', new URL(BASE, self.location)).pathname, { ignoreSearch: true });
      if (fallback) return fallback;
    }
    throw e;
  }
}

/* ---- Stale-while-revalidate ---- */
async function staleWhileRevalidate(request) {
  const cache = await caches.open(DATA_CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  /* Tarmoq so'rovi boshlanadi; muvaffaqiyatsiz bo'lsa null. */
  const network = fetch(request)
    .then((res) => { if (res && res.ok) cache.put(request, res.clone()); return res; })
    .catch(() => null);
  /* Keshda bo'lsa darhol qaytaramiz; orqa fonda `network` keshni yangilaydi. */
  if (cached) return cached;
  /* Keshda bo'lmasa tarmoqni kutamiz. */
  const res = await network;
  return res || new Response('', { status: 504 });
}

/* ---- Rasm cache-on-use, chegaralangan ---- */
async function cacheImage(request) {
  const cache = await caches.open(IMAGE_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const res = await fetch(request);
  if (res && res.ok) {
    cache.put(request, res.clone());
    trimCache(IMAGE_CACHE, MAX_IMAGES);   /* Ortiqcha eski rasmlarni o'chirish. */
  }
  return res;
}

/* Keshni chegaralash. */
async function trimCache(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  while (keys.length > max) {
    await cache.delete(keys.shift());
  }
}

/* ---- Fetch tutish ---- */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  /* Faqat GET va bir xil manba. YouTube/xarita keshlanmaydi. */
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* Rasmlar. */
  if (url.pathname.includes('/images/')) {
    event.respondWith(cacheImage(req).catch(() => caches.match(req)).then((r) => r || new Response('', { status: 504 })));
    return;
  }
  /* Stale-while-revalidate. */
  if (SWR.some((re) => re.test(url.pathname))) {
    event.respondWith(staleWhileRevalidate(req));
    return;
  }
  /* Qobiq cache-first. */
  event.respondWith(cacheFirst(req, SHELL_CACHE));
});

/* ---- Ilovadan kelgan buyruqlar ---- */
self.addEventListener('message', (event) => {
  /* «Yangilash» bosilganda kutayotgan SW ni faollashtirish. */
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
