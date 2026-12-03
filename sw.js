/* Service Worker: oflayn ishlash. Rasmlar: avval kesh. Qolganlari: avval tarmoq (tahrir darrov ko‘rinadi), oflaynda kesh */
const VERSION = 'v2';   // TAHRIR: keshni butunlay yangilash kerak bo‘lsa v3, v4... qiling
const SHELL = ['./', 'index.html', 'css/style.css', 'js/app.js', 'config.js', 'i18n.json', 'data/items.json',
  'manifest.webmanifest', 'assets/icon.svg', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/ornaments/border.svg'];
const save = (e, r) => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; };
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // YouTube va xarita keshlanmaydi
  const m = {ignoreSearch: true};
  e.respondWith(u.pathname.includes('/images/')
    ? caches.match(e.request, m).then(h => h || fetch(e.request).then(r => save(e, r)))
    : fetch(e.request).then(r => save(e, r)).catch(() => caches.match(e.request, m)));
});
