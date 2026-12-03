# PWA — telefon ilovasi sifatida, oflayn ishlash

Sayt **Progressive Web App**: telefonga oʻrnatiladi, internet sust boʻlsa ham ochiladi.
Kutubxonasiz, `manifest.webmanifest` + `sw.js`. GitHub Pages. Hamma izoh oʻzbekcha.

## Manifest (`manifest.webmanifest`)
- `name`, `short_name`, `description`, `lang`, `dir`.
- **`display: standalone`**, `orientation`.
- `background_color`, `theme_color`.
- **Ikonlar 192 va 512 px** + **maskable** ikon + SVG (`assets/icons/`).
- **Nisbiy yo'llar** (GitHub Pages **quyi papka `/REPO/`** muammosi): `start_url: "./"`, `scope: "./"`,
  barcha yo'llar nisbiy. `.nojekyll`.
- **Domen olinganda faqat bitta joy:** `config.js → siteUrl` (+ `index.html` SEO, `robots.txt`,
  `sitemap.xml` manzillari). Boshqa yo'llar nisbiy boʻlgani uchun alohida oʻzgartirish shart emas.

## Service Worker (`sw.js`)
- **Kesh versiyasi: `CACHE_VERSION`.** Yangi versiya chiqqanda oshiring (masalan `xiva-v2`).
- **Sayt qobigʻi (HTML/CSS/JS/shrift/ornament/ikon) — cache-first.** Offline ochiladi.
- **`data/items.json` + `i18n/*` — stale-while-revalidate.** Darhol keshdan, orqa fonda yangilanadi.
- **Rasmlar — cache-on-use**, **chegaralangan hajmda** (`MAX_IMAGES`), ishlatilgan rasm keshlanadi.
- **Oflayn:** galereya + **oldin koʻrilgan rasmlar** internetsiz ochiladi; **qoʻngʻiroq tugmasi ishlaydi**
  (`tel:`, OS hal qiladi). YouTube/xarita keshlanmaydi (tarmoq kerak).
- Faqat `GET`, bir xil manba (origin). `scope` toʻgʻri.

## Yangilanish (TZ 13)
Yangi versiya `install` → `waiting`. Ilova foydalanuvchiga **«Yangilanish mavjud / Yangilash»**
xabarini koʻrsatadi. Bosilganda `postMessage({type:'SKIP_WAITING'})` → `activate` →
`controllerchange` → sahifa yangilanadi. Eski keshlar oʻchiriladi.
**Katta oʻzgarishda `CACHE_VERSION` ni oshiring.** Oddiy oʻzgarishda brauzer bir marta yangilasa koʻrinadi.

## «Ilovani oʻrnatish» (A2HS)
`beforeinstallprompt` ushlanadi; **qulay joyda, bezovta qilmasdan** koʻrsatiladi (pastki xabar).
«Ilovani oʻrnatish» bosilganda `deferredPrompt.prompt()`. `appinstalled` da yashiriladi.

## Oflayn sinov
Oʻrnatib koʻring; bir marta oching; internetni oʻchiring; galereya + oldin koʻrilgan rasm ochilsinmi?
Service Worker konsolda (`Application → Service Workers`).
