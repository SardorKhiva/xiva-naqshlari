# Xiva naqshlari — sayt (PWA)

**Xiva naqshlari** — Sapayevlar sulolasiga tegishli, xonlik davridan beri avloddan-avlodga
oʻtib kelayotgan yogʻoch oʻymakorligi ustaxonasi. Ustaxona katta hajmli buyumlar yasaydi:
ustun, darvoza, MDF eshiklar, masjid minbarlari va shu kabilar. Zamonaviy usulda — **rover
(CNC frezer)** yordamida taxtaga naqsh oʻyib ishlanadi, naqshlar **Xorazm uslubida**.

Bu sayt — **onlayn vitrina-galereya**. Mijoz buyumni koʻradi, yoqsa **bevosita ustaga
qoʻngʻiroq qiladi** yoki **Telegramdan yozadi**. Savdo, toʻlov, buyurtma formasi **yoʻq**.

Texnik topshiriq: [`TZ.md`](TZ.md) · Versiya 1.0 · **HTML + CSS + JavaScript (backendsiz)** ·
Joylashtirish: **GitHub Pages** · Texnologiya: **kutubxona/frameworksiz** vanilla.

---

## Tezkor boshlash

1. Hamma faylni GitHub repozitoriysiga yuklang.
2. **Settings → Pages → Branch: `main`, papka `/ (root)` → Save.**
   Manzil: `https://<USERNAME>.github.io/<REPO>/`. (`.nojekyll` Jekyllni oʻchiradi.)
3. `config.js` da **kontaktlarni** toʻldiring (`TAHRIR:` belgilari), `config.js → siteUrl` ni
   oʻz manzilingizga, `index.html`/`sitemap.xml`/`robots.txt` SEO manzillarini moslang.
4. **Yangi buyum qoʻshing**: [`docs/YANGI-ISH-QOSHISH.md`](docs/YANGI-ISH-QOSHISH.md).

Mahalliy sinov (ixtiyoriy): `python3 -m http.server` yoki `npx serve`, keyin `http://localhost:8000`.

## Fayl tuzilmasi (TZ 16-boʻlim)

```
xiva-naqshlari/
├─ index.html                 Bitta sahifa; bo'limlar tartibi (TZ 5-bo'lim)
├─ manifest.webmanifest       PWA manifest (nisbiy yo'llar, maskable ikon)
├─ sw.js                      Service Worker (offline, kesh, yangilanish)
├─ config.js                  TAHRIR: telefon, Telegram, Instagram, xarita, manzil, siteUrl
├─ css/style.css              Kun/tun, responsive, naqsh; hamma rang o'zgaruvchida
├─ js/
│  ├─ app.js                  asosiy mantiq; aloqa; SW; A2HS
│  ├─ i18n.js                 5 til; avtomatik tanlash; reloadsiz almashish
│  ├─ gallery.js              galereya + lightbox + YouTube (click-to-load)
│  └─ theme.js                kun/tun rejimi
├─ i18n/  uz uz-cyrl ru en tr .json   kalit -> tarjima
├─ data/items.json            barcha buyumlar (TAHRIR: faqat shu fayl + rasm)
├─ images/                    tayyorlangan WebP (name.400/900/1600.webp)
├─ originals/                 og'ir original rasmlar (GitHub'ga yuklanmaydi)
├─ assets/ornaments/          SVG naqshlar + 3 logotip varianti (currentColor)
├─ assets/icons/              PWA ikonlar (192/512, maskable, apple, favicon)
├─ fonts/                     Noto Sans + Noto Serif (offline; lotin+kirill+turk)
├─ tools/optimize-images.*    rasm tayyorlash (Node; Windows/Linux/Termux)
├─ docs/                      qo'llanmalar (o'zbekcha)
├─ robots.txt  sitemap.xml    SEO
├─ package.json               npm script (optimize-images)
├─ LICENSE  README.md  TZ.md
```

## Nimani qayerda tahrirlaysiz (TAHRIR)

Batafsil: [`docs/TAHRIR.md`](docs/TAHRIR.md). Qisqa:

| Nima | Qayerda |
|---|---|
| Sayt manzili (domen) | `config.js → siteUrl` (**bitta joy**; boshqalari nisbiy) |
| Telefon | `config.js → phone`, `phoneText` |
| Telegram | `config.js → telegram` (username, `@`siz) |
| Instagram | `config.js → instagram` |
| Manzil | `config.js → address` |
| Xarita nuqtasi | `config.js → lat`, `lng` |
| Ish vaqti | `config.js → workhours` |
| Yangi buyum | `originals/` + `node tools/optimize-images.js` + `data/items.json` |
| Buyum sarlavhasi tillarda | `data/items.json → title.{uz,uz-cyrl,ru,en,tr}` |
| Material | `wood`: `elm`, `walnut`, `plane`, `mdf`; tarjima `i18n/*.json → wood_*` |
| Usta tanlagani | `"featured": true` |
| YouTube video | `"youtube": "VIDEO_ID"` yoki toʻliq havola |
| Ish jarayoni | `data/items.json → process` |
| Matnlar, FAQ, Telegram xabari | `i18n/<til>.json` (`q1..q8/a1..a8`, `tg_message`) |
| FAQ soni | `index.html` `<details>` + `i18n` kalitlari |
| Til tugmasini yashirish | `index.html`: `<!-- TIL TUGMASI: kerak boʻlmasa izohga oling -->` |
| Ranglar | `css/style.css` `:root` (kun) + `[data-theme="dark"]` (tun) |
| Naqsh va logotip | `assets/ornaments/*.svg` (shu nomda almashtiring; `currentColor`) |
| Ikonlar | `assets/icons/*`, manifest |
| Kesh versiyasi | `sw.js → CACHE_VERSION` |
| Statistika | `index.html` izohga olingan blok |

## Tillar (TZ 4-boʻlim)

`uz` (lotin, **asosiy/zaxira**) · `uz-cyrl` (kirill) · `ru` · `en` · `tr`.
**Avtomatik tanlash** (`navigator.languages`): saqlangan tanlov → `ru/tr/en` → `uz` (+`uz-Cyrl`→kirill) → aks holda `uz`.
Til tugmasi header'da; tanlov `localStorage` da; **sahifa qayta yuklanmaydi**; `<html lang>` yangilanadi.
Kirill matnlar lotinsiz tayyorlangan, **lekin usta oʻzi tekshirib chiqishi kerak**. Batafsil: [`docs/TILLAR.md`](docs/TILLAR.md).

## Kun / tun rejimi

Suzib yuruvchi dumaloq tugma (pastki oʻng). Birinchi ochilishda `prefers-color-scheme`,
keyin tanlov `localStorage`. Hamma rang `css/style.css` `:root` / `[data-theme="dark"]`.

## PWA (TZ 13-boʻlim)

- Manifest: nom, `display: standalone`, rang, ikon **192/512** + **maskable**; **nisbiy yo'llar**
  (GitHub Pages `/REPO/`); `scope`/`start_url`; domen olinganda faqat `config.js → siteUrl` + SEO qatorlar.
- Service Worker: qobiq **cache-first**; `items.json`+i18n **stale-while-revalidate**;
  rasm **cache-on-use**, chegaralangan; **oflayn** galereya + oldin koʻrilgan rasm; **qoʻngʻiroq** ishlaydi.
- **Yangilanish**: `CACHE_VERSION`; yangi versiya → **«Yangilash»**; **«Ilovani oʻrnatish»** (A2HS).
- Batafsil: [`docs/PWA.md`](docs/PWA.md).

## Rasm tayyorlash (TZ 14-boʻlim)

```sh
# originals/ ga original rasmlarni tashlang, keyin bitta buyruq:
node tools/optimize-images.js      # yoki: npm run optimize-images
# Windows: tools\optimize-images.bat   Linux/Termux: sh tools/optimize-images.sh
```
Har rasmdan **400/900/1600 px WebP (~80%)**; `name.N.webp`. Node + (`sharp` | ImageMagick | FFmpeg).
Batafsil: [`docs/RASMLAR.md`](docs/RASMLAR.md).

## SEO (TZ 15-boʻlim)

Sarlavha, tavsif, **Open Graph** rasm, `sitemap.xml`, `robots.txt`, **JSON-LD `LocalBusiness`**.
Statistika (ixtiyoriy, cookiesiz): **Cloudflare Web Analytics** / **GoatCounter** — izohga olingan blok.
Saytdan tashqari: **Google Business Profile** va **Yandex Business** da roʻyxatdan oʻting.

## Telegram orqali yozish (asosiy funksiya; TZ 7-boʻlim)

`https://t.me/<USERNAME>?text=<URL-kodlangan xabar>`. Xabar shabloni `i18n/*.json → tg_message`;
`{title}`,`{size}`,`{wood}`,`{year}`,`{url}`. Havola: `<siteUrl>#item=<id>` — usta bossa, aynan shu
buyum ochiladi. **Mijoz xabarni oʻzi «Yuborish» bilan joʻnatadi** (Telegram avtomatik yubormaydi).
Instagram tayyor matn qoʻllab-quvvatlamaydi — faqat aloqa profili (`ig.me/m/<USER>`).

## Qoʻngʻiroq

Har kartada va lightboxda 📞 `tel:+998…`. Aloqa boʻlimida ham. Oflaynda ishlaydi.

## Talablar

Vanilla HTML/CSS/JS, kutubxona yoʻq · PWA · GitHub Pages · mobile-first responsive (1-2/2-3/3-4 ustun) ·
`prefers-reduced-motion` · `prefers-color-scheme` · a11y (`alt`, `aria-label`, klaviatura, fokus) ·
eski telefon (**Android 8+, iOS 14+**) · **barcha matn/izoh oʻzbekcha** · `TAHRIR:` belgilari ·
har tahrirlash joyi izohlangan.

## Litsenziya

MIT — [`LICENSE`](LICENSE).
