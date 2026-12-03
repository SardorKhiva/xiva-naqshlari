# Xiva naqshlari: sayt (PWA)

## GitHub Pages ga joylash
Repozitoriyga hamma fayllarni yuklang → Settings → Pages → Branch: `main`, papka `/ (root)` → Save.
Manzil: `https://sardorkhiva.github.io/xiva-naqshlari/`. `index.html` dagi `og:url`/`og:image` va `config.js` shunga mos. `.nojekyll` Jekyllni o‘chiradi.

## Nimani qayerda tahrirlaysiz
| Nima | Qayerda |
|---|---|
| Telefon, Telegram, Instagram, xarita nuqtasi | `config.js` |
| Yangi buyum | 1) rasmni `originals/` ga tashlang 2) `bash tools/optimize-images.sh` 3) `data/items.json` ga blok nusxalab yozing |
| Buyum nomini tillarda yozish | `title` ichida. Til yozilmasa o‘zbekcha (`uz`) chiqadi |
| Material | `wood`: `elm`, `walnut`, `plane`, `mdf`. Yangisi uchun `i18n.json` da `wood_...` qo‘shing |
| Usta tanlagani | `"featured": true`: galereyada birinchi chiqadi |
| YouTube video | `"youtube": "VIDEO_ID"` (havoladagi `v=` dan keyingi qism) |
| Ish jarayoni rasm/video | `items.json` oxiridagi `process` |
| Matnlar, FAQ, Telegram xabari | `i18n.json` (kirill matnlarni o‘zingiz tekshiring) |
| Til tugmasini yashirish | `index.html` dagi `<select id="lang">` ni izohga oling |
| Ranglar | `css/style.css` boshidagi `:root` va `[data-theme=dark]` |
| Naqsh va logotip | `assets/ornaments/border.svg`, `assets/icon.svg` (shu nomda almashtiring; `icon-192.png`, `icon-512.png` ni ham) |
| Xarita | `config.js` dagi `lat`, `lng` |

## Eslatmalar
- Telegram xabarini mijoz o‘zi «Yuborish» bilan jo‘natadi, bu Telegram cheklovi.
- O‘zgartirish saytda darrov ko‘rinmasa, sahifani bir marta yangilang (PWA keshi). Katta o‘zgarishda `sw.js` dagi `VERSION` ni oshiring.
- Domen olinganda faqat `og:image` manzilini yangilash kifoya, yo‘llar nisbiy.
- Noto Sans/Serif shriftlarini `fonts/` ga qo‘yib `@font-face` bilan ulasangiz, hamma qurilmada bir xil chiqadi.
