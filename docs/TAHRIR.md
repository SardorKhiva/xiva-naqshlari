# TAHRIR belgilari — har tahrirlanadigan joy

Kod ichida har tahrirlash joyi **`TAHRIR:`** belgisi bilan izohlangan. `grep -R "TAHRIR" .` orqali toping.
Kod mantig'iga tegmasdan sozlash kifoya. (Hamma izoh oʻzbekcha.)

## `config.js` (bitta joyda kontakt)
- `siteUrl` — **sayt manzili**; domen olinganda **faqat shu bitta** oʻzgaradi (qolganlari nisbiy).
- `phone` (`tel:`, +998…), `phoneText` (koʻrinadigan).
- `telegram` (username, `@`siz; usta profili), `instagram`, `address`.
- `lat`, `lng` (xarita nuqtasi; Google Maps'dan koordinata).
- `workhours` (ixtiyoriy ish vaqti).
- `analytics` + `index.html` izohga olingan statistika bloki.

## `data/items.json`
- Buyumlar `items[]`; `featured`; `title.*`; `size`; `wood`; `year`; `images[]`; `youtube`.
- `process.photos`, `process.youtube`. Qoʻllanma: [`YANGI-ISH-QOSHISH.md`](YANGI-ISH-QOSHISH.md).

## `i18n/<til>.json`
- Barcha matn, FAQ, `tg_message`, `wood_*`, sarlavhalar, aria. [`TILLAR.md`](TILLAR.md).

## `index.html`
- `<!-- TIL TUGMASI: kerak boʻlmasa izohga oling -->` — til tugmasini yashirish.
- `TAHRIR:` logotip, FAQ, «Biz haqimizda», statistika, SEO/OG manzillari.
- FAQ `<details>` soni + `i18n` kalitlari.

## `css/style.css`
- `:root` (kun) va `[data-theme="dark"]` (tun) **hamma rang**; `--r`, `--gold`, `--ac`, `--ac-2`.
- Shrift, breakpoint, animatsiya (`prefers-reduced-motion` hurmat qilinadi).

## `assets/ornaments/`
- SVG naqshlar + 3 logotip varianti. **Shu nomda oʻz faylingiz bilan almashtiring.**
- Rang **`currentColor`** orqali; `viewBox`. Har fayl izohli. (Logotip tanlash — usta bilan kelishing.)

## `assets/icons/`
- `icon.svg`, `icon-maskable.svg`, PNG 192/512 (+maskable), apple, favicon. Shu nomda almashtiring.
- Maskable: toʻliq boʻyashgan kvadrat, markaziy xavfsiz zona.

## `sw.js`
- `CACHE_VERSION`, `MAX_IMAGES`. [`PWA.md`](PWA.md).

## `manifest.webmanifest`
- Nom, rang, ikon. Nisbiy. `scope`/`start_url`.

## `tools/optimize-images.js`
- `SIZES`, `QUALITY`, `SOURCE_EXT`, `originals/`, `images/`. Oʻzbekcha izohli. [`RASMLAR.md`](RASMLAR.md).

## SEO
- `index.html` title/description/OG/JSON-LD; `sitemap.xml`; `robots.txt`. Manzillar `config.js → siteUrl` bilan mos.

---

## Boshlash uchun kerakli maʼlumotlar (TZ 20-boʻlim) — foydalanuvchi toʻldiradi
- [ ] Ustaning telefon raqami (`+998…`) — `config.js phone`
- [ ] Telegram username — `config.js telegram`
- [ ] Instagram profil — `config.js instagram`
- [ ] GitHub username + repo nomi (havolalar) — `siteUrl`, SEO
- [ ] Ustaxona manzili + koordinata/Google Maps havolasi — `address`, `lat`, `lng`
- [ ] Birinchi 8–12 buyumning **rasmlari + nomi, oʻlchami, materiali, yili**
- [ ] Ish jarayoni rasmlari + YouTube havolalari
- [ ] Eski surat (ustaxona/usta) — «Biz haqimizda»
- [ ] Usta bilan logotip va ranglarni kelishish (3 SVG variant + `:root` ranglar)
- [ ] (TZ: namuna FAQ matnlarini foydalanuvchi yozadi/tahrirlaydi)
