# Rasm tayyorlash skripti (`tools/optimize-images.*`)

## Muammo
Telefondan olingan original rasmlar (3–8 MB) saytni sekinlashtiradi. Sayt kichik, lazy-loaded
WebP rasmlarni, `srcset` ni va oflayn keshni ishlatadi. Shu skript shu tayyorlanishni **avtomatik** qiladi.

## Nima qiladi
1. **Originalni `originals/` ga tashlang.** (`.jpg .jpeg .png .webp .heic .heif .tif .tiff .bmp .gif`.)
2. **Bitta buyruq** ishga tushiriladi (**Windows, Linux yoki Termux**).
3. Har rasmdan avtomatik **3 oʻlcham: 400, 900, 1600 px** kenglikda **WebP** (~80% sifat) yaratadi.
4. `images/` ga **`<nom>.<oʻlcham>.webp`** (`darvoza-001-1.400.webp`, `.900.`, `.1600.`) joylaydi.
5. Nomlar **tartibda**; natija nomi `items.json` ga **kengaytmasiz** yoziladi: `"images": ["darvoza-001-1"]`.

## Bitta buyruq
```sh
node tools/optimize-images.js      # Linux/Termux/Windows (Node.js)
npm run optimize-images            # npm orqali
sh tools/optimize-images.sh        # Linux/Termux wrapper
tools\optimize-images.bat          # Windows wrapper
```
**Originalni `originals/` da nomi bilan saqlang** (`darvoza-001-1.jpg`). `originals/` **GitHub'ga yuklanmaydi**.

## Vosita (qaysi biri qulay boʻlsa)
Node.js + quyidagilardan **bittasi** (avtomatik aniqlanadi):
- **`sharp`** — `npm install sharp` (eng tez; boʻlsa ustuvor);
- **ImageMagick** — `magick` (v7) yoki `convert` (v6);
- **FFmpeg** — `ffmpeg`.
Hech qaysi topilmasa aniq xato chiqaradi. Sahifa uchun tayyorlangan WebP `images/` ga tushadi.

## Sahifa bilan bogʻlanish
- Karta: `src="images/<nom>.400.webp"`, `srcset` `400w/900w/1600w`, `sizes`, `loading="lazy"`, `decoding="async"`.
- Lightbox: katta `1600`. Ish jarayoni: kichik.
- **Skript toʻliq oʻzbekcha izohlar bilan.** `TAHRIR:` oʻlcham/sifat joylari.
