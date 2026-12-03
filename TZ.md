# Xiva naqshlari — veb-sayt (PWA) texnik topshirigʻi (TZ)

Versiya 1.0 · Loyiha turi: MVP · Joylashtirish: GitHub Pages · Texnologiya: HTML + CSS + JavaScript (backendsiz)

## 1. Loyiha haqida

**Xiva naqshlari** — Sapayevlar sulolasiga tegishli, xonlik davridan beri avloddan-avlodga oʻtib kelayotgan yogʻoch oʻymakorligi ustaxonasi. Ustaxona katta hajmli buyumlar yasaydi: ustun, darvoza, MDF eshiklar, masjid minbarlari va shu kabilar. Zamonaviy usulda — rover (CNC frezer) yordamida taxtaga naqsh oʻyib ishlanadi, naqshlar Xorazm uslubida.

Sayt — **onlayn vitrina-galereya**. Mijoz buyumni koʻradi, yoqsa bevosita ustaga qoʻngʻiroq qiladi yoki Telegramdan yozadi. Savdo, toʻlov, buyurtma formasi **yoʻq**.

## 2. Maqsadlar

1. Ustaxona ishlarini chiroyli, tez ochiladigan galereya koʻrinishida koʻrsatish.
2. Mijozning ustaga murojaatini **bir bosishga** keltirish: qoʻngʻiroq yoki Telegram.
3. Telegram xabarida **qaysi buyum** haqida yozilayotgani avtomatik koʻrsatilishi (usta darrov tushunishi uchun).
4. Telefonga ilova sifatida oʻrnatiladigan (PWA) va internet sust boʻlsa ham ochiladigan sayt.
5. Ustaning oʻzi yangi ish qoʻshishi: faqat `data.json` va rasm papkasini tahrirlash orqali.

## 3. Auditoriya

- Asosiy: Oʻzbekiston ichidagi xalq (uy, hovli, masjid, mehmonxona, idora egalari).
- Qurilmalar: asosan telefon (mobile-first), keyin planshet va kompyuter (kompyuterda ham chiroyli boʻlishi shart).
- Internet tezligi past boʻlishi mumkin (viloyatlar) — rasmlar yengil, lazy-loading va offline kesh kerak.

## 4. Tillar

| Kod | Til |
| --- | --- |
| `uz` | Oʻzbekcha (lotin) — **asosiy/zaxira til** |
| `uz-cyrl` | Ўзбекча (кирилл) |
| `ru` | Русский |
| `en` | English |
| `tr` | Türkçe |

**Avtomatik tanlash qoidasi** (birinchi ochilishda, `navigator.languages` boʻyicha):

1. Oldin foydalanuvchi qoʻlda tanlagan til `localStorage` da saqlangan boʻlsa — oʻsha.
2. Qurilma tili `ru` → rus; `tr` → turk; `en` → ingliz.
3. Qurilma tili `uz` → lotin; agar `uz-Cyrl` boʻlsa → kirill.
4. Boshqa barcha tillar → oʻzbek (lotin).

**Til tugmasi:** sahifa yuqorisidagi (header) tugma. Boshqa joylarga qoʻyilgan til tugmalari boʻlsa, ular HTML izohiga olinib, yashirib qoʻyilishi mumkin boʻlsin (kodda `<!-- TIL TUGMASI: kerak boʻlmasa izohga oling -->` belgisi bilan).

**Texnik yechim:** har til uchun alohida fayl `i18n/uz.json`, `uz-cyrl.json`, `ru.json`, `en.json`, `tr.json`. HTML elementlarda `data-i18n="kalit"` atributi. Til oʻzgarganda sahifa qayta yuklanmaydi. `<html lang>` atributi ham yangilanadi.

Kirill matnlar lotindan tayyorlanadi, lekin **ustaning/siz oʻzingiz tekshirib chiqishingiz** kerak (avtomatik transliteratsiya xatolari uchun).

## 5. Sayt tuzilmasi (bitta sahifali, PWA)

Bosh sahifa ochilishi bilan **darrov galereya** chiqadi. Tartib:

1. **Header** — kichik logotip, «Xiva naqshlari», til tugmasi.
2. **Galereya** (asosiy qism) — buyum kartalari.
3. **Ish jarayoni** — bir nechta rasm va YouTube video (qisqa).
4. **Koʻp soʻraladigan savollar (FAQ)** — 6–8 ta savol, ochiladigan (accordion).
5. **Biz bilan aloqa** — joylashuv xaritasi, telefon, Telegram, Instagram.
6. **Footer** — ustaxona nomi, yil, «Sapayevlar sulolasi».
7. **Suzib yuruvchi tugma** — kun/tun rejimi (floating button).

Toifalarga boʻlish, blog, sharhlar, buyurtma formasi — MVPda **yoʻq**. Sayt ichma-ich boʻlmaydi.

## 6. Galereya

### 6.1 Joylashuv

- Adaptiv, zamonaviy **masonry/grid** koʻrinish: telefonda 1–2 ustun, planshetda 2–3, kompyuterda 3–4.
- Kartalar sekin silliq paydo boʻladi (IntersectionObserver + CSS). `prefers-reduced-motion` yoqilgan boʻlsa animatsiya oʻchadi.
- Rasmlar `loading="lazy"`, WebP, `srcset` bilan (kichik/oʻrta/katta).

### 6.2 Buyum kartasi

Har kartada:

- Asosiy rasm (bir nechta rasm boʻlsa, kartada kichik sonli belgi: 1/4).
- **Nomi**, **oʻlchami**, **yogʻoch/material turi** (qaragʻach, yongʻoq, chinor, MDF), **yasalgan yili**.
- Tagida ikkita tugma yonma-yon:
  - 📞 **Qoʻngʻiroq** — `<a href="tel:+998XXXXXXXXX">` (bosilsa toʻgʻridan-toʻgʻri qoʻngʻiroq).
  - ✈️ **Telegram** — buyum maʼlumotli tayyor xabar bilan (6-boʻlimga qarang).
- Narx koʻrsatilmaydi (mijoz bilan kelishiladi). Kartada kichik izoh: «Narxi kelishiladi» (tilga qarab).

### 6.3 Lightbox (kattalashtirilgan koʻrinish)

- Kartani bossa — butun ekranli oynacha ochiladi.
- **Zoom**: ikki marta bosish va telefonda ikki barmoq (pinch) bilan; kompyuterda tugma va sichqoncha g'ildiragi.
- **Oldingi / keyingi** tugmalari (strelkalar), telefonda surish (swipe), kompyuterda klaviatura ← →.
- **Yuqori oʻng burchakdagi ✕ tugma** — oynachani yopib, galereyaga qaytaradi (Esc ham ishlaydi).
- Oynachada ham tel va Telegram tugmalari boʻladi.
- Buyumda YouTube video boʻlsa — rasmlar qatorida oxirgi slayd sifatida chiqadi.
- Oynacha ochilganda URL oxiriga `#item=darvoza-001` qoʻshiladi (havola ulashish uchun, 6-boʻlimga qarang).

### 6.4 YouTube video

- Embed **faqat bosilganda yuklanadi** (oldin YouTube ning kichik rasmi koʻrsatiladi) — sahifa tez ochilishi uchun.
- `data.json` da faqat YouTube video ID yoki toʻliq havola yoziladi.

## 7. Telegram orqali yozish (asosiy funksiya)

Tugma bosilganda Telegram ochiladi va usta profiliga yoziladigan xabar **tayyor** holda chiqadi:

```
Assalomu alaykum! Saytdagi «Naqshli darvoza» (320×210 sm, yongʻoq, 2024) buyumi qiziqtirdi.
Havola: https://USERNAME.github.io/REPO/#item=darvoza-001
```

Texnik amalga oshirish:

- Havola: `https://t.me/USTA_USERNAME?text=<URL-kodlangan xabar>`.
- Xabar shabloni har til uchun `i18n/*.json` da (`tg_message`), buyum maʼlumotlari (`{title}`, `{size}`, `{wood}`, `{year}`, `{url}`) avtomatik qoʻyiladi.
- Havola sayt manzili + `#item=<id>`: usta bossa, sayt aynan oʻsha buyumni oʻz lightboxida ochadi.

**Muhim cheklov:** Telegram xabarni mijoz oʻzi «Yuborish» tugmasi bilan joʻnatadi. Mijoz xabarni oʻchirib yuborishi yoki umuman yubormasligi mumkin. Telegram buni avtomatik (mijoz bosmasdan) yuborishga ruxsat bermaydi.

**Instagram:** Instagram ham tayyor matn bilan ochishni qoʻllab-quvvatlamaydi. Shuning uchun Instagram tugmasi faqat «Aloqa» boʻlimida (profilga havola, `ig.me/m/USERNAME`). Ixtiyoriy variant: bosilganda xabar matni avtomatik nusxalanib (clipboard), Instagram ochiladi va mijoz «qoʻyish» (paste) qiladi.

## 8. Maʼlumotlar tuzilmasi

Barcha buyumlar `data/items.json` da. Yangi ish qoʻshish = shu faylga bitta blok yozish + rasmlarni papkaga tashlash.

```json
{
  "id": "darvoza-001",
  "featured": true,
  "title": {
    "uz": "Naqshli darvoza",
    "uz-cyrl": "Нақшли дарвоза",
    "ru": "Резные ворота",
    "en": "Carved gate",
    "tr": "Oymalı kapı"
  },
  "size": "320 × 210 sm",
  "wood": "walnut",
  "year": 2024,
  "images": ["darvoza-001-1", "darvoza-001-2"],
  "youtube": "VIDEO_ID"
}
```

- `wood` qiymatlari: `elm` (qaragʻach), `walnut` (yongʻoq), `plane` (chinor), `mdf` — tarjimasi `i18n` faylida.
- `featured: true` — «ustaning tanlagani»: galereyada birinchi chiqadi, kartada kichik nishon bilan.
- Aloqa maʼlumotlari (telefon, Telegram, Instagram, koordinatalar) bitta joyda: `config.js`.

## 9. Dizayn

### 9.1 Uslub

Zamonaviy va barqaror (PWA ilovaga mos), toza. Xorazm naqqoshligi **aksent** sifatida: ramkalar, ajratgichlar, fon naqshi, logotip. Haddan tashqari bezak yoʻq.

### 9.2 Ranglar (boshlangʻich taklif; keyin ustaga koʻrsatib oʻzgartiriladi)

| Vazifa | Kun rejimi | Tun rejimi |
| --- | --- | --- |
| Fon | Qum-krem `#F6EEDC` | Toʻq koʻk `#0F1C26` |
| Matn | Toʻq jigarrang `#2B1D14` | Iliq oq `#F1E8D6` |
| Asosiy aksent | Xiva firuzasi `#1F8A9E` | `#3DB5C8` |
| Ikkilamchi | Yogʻoch jigarrang `#8A5A2F` | `#C08A55` |
| Zargarlik oltin | `#C89B3C` | `#D9B25B` |

Barcha ranglar CSS oʻzgaruvchilarda (`:root` va `[data-theme="dark"]`), bir joydan oʻzgartiriladi.

### 9.3 Kun/tun rejimi

- Suzib yuruvchi dumaloq tugma (pastki oʻng burchak).
- Birinchi ochilishda qurilma sozlamasi (`prefers-color-scheme`), keyin foydalanuvchi tanlovi `localStorage` da saqlanadi.

### 9.4 Shrift

Oʻqilishi oson: **Noto Sans** (matn) va **Noto Serif** (sarlavhalar). Lotin, kirill va turk harflarini toʻliq qoʻllaydi. Shriftlar loyiha ichida (`fonts/`) saqlanadi — offline ishlashi uchun Google Fonts dan emas.

### 9.5 SVG naqshlar

Qoʻlda chizilgan, yengil SVG: islimiy (oʻsimliksimon), girih (geometrik) va qoʻchqor shoxi elementlari aralash. Ishlatiladigan joylar: header chizigʻi, bo'lim ajratgichlari, fon naqshi (past shaffoflikda), logotip belgisi, yuklanish animatsiyasi.

SVG fayllari `assets/ornaments/` papkasida. Kodda har biri izoh bilan belgilanadi: «Boshqa rasm qoʻyish uchun shu faylni oʻz faylingiz bilan bir xil nom bilan almashtiring» va rang `currentColor` orqali boshqariladi.

### 9.6 Animatsiyalar (faqat CSS/JS, yengil)

- Ochilganda naqsh chiziqlari «chizilib» chiqadi (SVG `stroke-dashoffset`).
- Kartalar sekin paydo boʻladi; header ostida yengil parallax.
- Animatsiyalar PWA tezligiga zarar bermasligi shart; sust qurilmada va `prefers-reduced-motion` da oʻchadi.

### 9.7 Logotip

Men 2–3 ta SVG variantini taklif qilaman (Xorazm naqshi + «Xiva naqshlari» yozuvi). Ustaning fikri bilan bittasi tanlanadi. Eski surat (ustaxona yoki usta) «Biz haqimizda» qismida kichik blok sifatida ishlatiladi.

## 10. Ish jarayoni boʻlimi

- 4–6 ta rasm (yogʻoch tanlash, rover bilan oʻyish, jilolash, yigʻish).
- 1–2 ta YouTube video (bosganda yuklanadi).
- Qisqa matn (2–3 gap). Tarix va falsafaga chuqur kirilmaydi.

## 11. Koʻp soʻraladigan savollar (namuna matnlarni men yozaman)

Masalan: buyurtma qanday beriladi; muddat qancha; oʻlchamni kim oladi; qaysi yogʻochlar bor; MDF eshikka naqsh oʻyiladimi; viloyatlarga yetkazib berish bormi; narx qanday aniqlanadi. Matnlar `i18n` fayllarida, keyin oʻzingiz tahrirlaysiz.

## 12. Aloqa va joylashuv

- Joylashuv xaritasi: Google Maps **embed** (iframe), pastida «Yoʻlni ochish» tugmalari (Google Maps va Yandex Maps). Xarita nima uchun kerak: mijozlar katta buyum koʻrgani yoki buyurtmani olgani ustaxonaga keladi, manzilni topish oson boʻlishi kerak.
- Koordinatalar va manzil matni `config.js` da; kodda qanday oʻzgartirish izohlangan.
- Tugmalar: 📞 telefon (`tel:`), ✈️ Telegram, 📸 Instagram.
- Ish vaqti (agar kerak boʻlsa) `config.js` da.
- Buyurtma formasi **yoʻq** (GitHub Pages serverga ega emas; sizning ish jarayoningizga qoʻngʻiroq/Telegram yetarli).

## 13. PWA talablari

- `manifest.webmanifest`: nomi, qisqa nomi, `display: standalone`, rang mavzusi, ikonlar 192 va 512 px, **maskable** ikon.
- **Service Worker**: sayt qobigʻi (HTML/CSS/JS/shrift/ornamentlar) — *cache-first*; `items.json` va i18n — *stale-while-revalidate*; rasmlar — ishlatilganda keshlanadi (chegaralangan hajmda).
- Offline rejim: galereya va oldin koʻrilgan rasmlar internetsiz ochiladi; qoʻngʻiroq tugmasi ishlaydi.
- Yangilanish: kesh versiyasi (`CACHE_VERSION`); yangi versiya chiqsa, foydalanuvchiga «Yangilash» xabari.
- **GitHub Pages quyi papka** (`/REPO/`) muammosi: barcha yoʻllar nisbiy; `scope` va `start_url` toʻgʻri sozlanadi. Domen olingandan keyin faqat bir joyni oʻzgartirish kifoya.
- «Ilovani oʻrnatish» taklifi (A2HS) qulay joyda, bezovta qilmasdan.

## 14. Rasmlarni tayyorlash skripti (38-savolga javob)

Original rasmlar (telefondan, 3–8 MB) saytga qoʻyilsa, sayt sekin ochiladi. Shuning uchun kichik yordamchi skript yozaman:

1. Originallarni `originals/` papkasiga tashlaysiz.
2. Bitta buyruq ishga tushiriladi (Windows, Linux yoki Termux da).
3. Skript har rasmdan avtomatik 3 oʻlcham (400, 900, 1600 px) **WebP** formatida yaratadi va `images/` ga joylaydi (sifati \~80%).
4. Nomlar `darvoza-001-1`, `darvoza-001-2` kabi tartibda boʻladi, shuni `items.json` ga yozasiz.

Vosita: Node.js (`sharp`) yoki ImageMagick/FFmpeg — qaysi biri sizga qulay boʻlsa. Skript toʻliq oʻzbekcha izohlar bilan yoziladi.

## 15. SEO va statistika

- Sarlavha, tavsif, Open Graph rasm (Telegramda havola chiroyli koʻrinishi uchun), `sitemap.xml`, `robots.txt`, JSON-LD (`LocalBusiness`).
- **GitHub Pages statistika bera oladi**, lekin faqat brauzer tomonidagi vositalar orqali. Tavsiyam: **Cloudflare Web Analytics** yoki **GoatCounter** (bepul, cookiesiz, sodda). Google Analytics ham ulash mumkin. Skript kodda alohida blokda, kerak boʻlmasa izohga olinadi.
- Mahalliy qidiruv uchun eng muhimi: **Google Business Profile** va **Yandex Business** da ustaxonani roʻyxatdan oʻtkazish (saytdan tashqari ish).
- Instagram reklamalari uchun saytga UTM havolalar ishlatish mumkin (`?utm_source=instagram`).

## 16. Fayl tuzilmasi

```
xiva-naqshlari/
├─ index.html
├─ manifest.webmanifest
├─ sw.js
├─ config.js            ← telefon, Telegram, Instagram, xarita
├─ css/style.css
├─ js/
│  ├─ app.js            ← asosiy mantiq
│  ├─ i18n.js           ← tillar
│  ├─ gallery.js        ← galereya + lightbox
│  └─ theme.js          ← kun/tun
├─ i18n/ (uz, uz-cyrl, ru, en, tr .json)
├─ data/items.json
├─ images/              ← WebP rasmlar
├─ originals/           ← ogʻir original rasmlar (GitHubga yuklanmaydi)
├─ assets/ornaments/    ← SVG naqshlar, logotip
├─ assets/icons/        ← PWA ikonlar
├─ fonts/
└─ tools/optimize-images.*   ← rasm skripti
```

## 17. Kod yozish talablari

- Toza HTML/CSS/vanilla JS (kutubxona va framework yoʻq, shunda PWA va GitHub Pages barqaror ishlaydi).
- Kodda **toʻliq hujjatlashtirish va izohlar oʻzbek tilida**.
- Har tahrir qilinadigan joy (`TAHRIR:` belgisi) — telefon raqami, rasm almashtirish, tilni yashirish, xarita, statistika.
- Eski telefon brauzerlari (Android 8+, iOS 14+) qoʻllab-quvvatlanadi.
- Mobile-first, keyin planshet va desktop uchun `@media` qoidalari.
- Qulaylik (a11y): rasmlarga `alt`, tugmalarga `aria-label`, klaviatura bilan boshqarish.

## 18. Qabul mezonlari

1. Sayt ochilishi bilan galereya koʻrinadi; birinchi ekran 2 soniyadan tez chiqadi (4G da).
2. Til qurilmadan avtomatik tanlanadi; qoʻlda oʻzgartirish saqlanadi.
3. Har kartadagi 📞 tugma raqamni telefon ilovasida ochadi.
4. ✈️ tugma Telegramni buyum nomi, oʻlchami va havolasi bilan tayyor xabar holida ochadi.
5. Lightbox: zoom, oldingi/keyingi, yuqori oʻng ✕ ishlaydi.
6. Kun/tun tugmasi ishlaydi va saqlanadi.
7. PWA: telefonga oʻrnatiladi, internetsiz galereya ochiladi.
8. `items.json` ga yangi blok qoʻshilsa, kodga tegmasdan yangi kartochka chiqadi.
9. Lighthouse (mobile): Performance ≥ 85, PWA va Accessibility ≥ 90.

## 19. Bosqichlar (MVP)

1. **Asos**: tuzilma, dizayn tizimi, til va tema, SVG naqshlar, logotip taklifi.
2. **Galereya**: kartalar, lightbox, YouTube, Telegram/tel tugmalari, hash havolalar.
3. **Boʻlimlar**: jarayon, FAQ, aloqa va xarita.
4. **PWA va SEO**: manifest, service worker, ikonlar, Open Graph, statistika.
5. **Rasm skripti va qoʻllanma**: «yangi ish qanday qoʻshiladi» yoʻriqnomasi.
6. **Keyinroq (MVP dan keyin)**: toifalar, domen, hamda talab boʻyicha qoʻshimchalar.

## 20. Boshlash uchun kerakli maʼlumotlar

- [ ] Ustaning telefon raqami (`+998…`)
- [ ] Telegram username (usta xabar oladigan profil)
- [ ] Instagram profil
- [ ] GitHub username va repozitoriy nomi (havolalar uchun)
- [ ] Ustaxona manzili va xaritadagi nuqta (koordinata yoki Google Maps havolasi)
- [ ] Birinchi 8–12 ta buyumning rasmlari + nomi, oʻlchami, materiali, yili
- [ ] Ish jarayoni rasmlari va YouTube havolalari
- [ ] Eski surat (ustaxona/usta)
- [ ] Usta bilan logotip va ranglarni kelishish

## 21. Keyingi bosqichga qoldirilganlar

Toifalarga boʻlish, sharhlar, blog, tarix boʻlimi, onlayn doʻkon/toʻlov (alohida loyiha), oʻz domeni va pullik hosting.
