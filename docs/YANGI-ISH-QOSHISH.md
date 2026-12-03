# Yangi ish (buyum) qanday qoʻshiladi

Saytning asosiy ishi — ustaxona ishlarini galereya koʻrinishida koʻrsatish.
**Yangi ish qoʻshish uchun kodni oʻzgartirish shart emas.** Faqat bitta JSON blok +
rasmlar kifoya. (Hamma izoh oʻzbekcha.)

## Qadamlar

### 1. Rasmlarni `originals/` ga tashlang
Telefondan olingan ogʻir original rasmlar (3–8 MB ham boʻlishi mumkin) shu papkaga.
`originals/` papkasi **GitHub'ga yuklanmaydi** (`.gitignore`).

**Nomlar tartibda boʻlsin.** Buyum `id` si + rasm raqami:
```
originals/
  darvoza-002-1.jpg
  darvoza-002-2.jpg
  darvoza-002-3.jpg
```
Natija `images/darvoza-002-1.400.webp`, `…900.webp`, `…1600.webp`, … boʻladi.
Buyum rasmi `images.json` da **kengaytmasiz, hajmsiz** nom bilan yoziladi.

### 2. Rasmlarni tayyorlang (bitta buyruq)
```sh
node tools/optimize-images.js      # yoki: npm run optimize-images
```
Har rasmdan **400 / 900 / 1600 px WebP (~80%)** `images/` ga joylanadi. Skript chiqarishidagi
nomni `items.json` ga yozasiz. Batafsil: [`RASMLAR.md`](RASMLAR.md).

### 3. `data/items.json` ga bitta blok nusxalab yozing
```json
{
  "id": "darvoza-002",
  "featured": false,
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
  "images": ["darvoza-002-1", "darvoza-002-2", "darvoza-002-3"],
  "youtube": "VIDEO_ID"
}
```

### 4. Saqlang → sayt yangilanadi
Kodni buzmang. `data/items.json` saqlangandan keyin kartani koʻring.

## Maydonlar tushuntirishi

| Maydon | Talab | Izoh |
|---|---|---|
| `id` | shart, unikal | `darvoza-002`. `#item=darvoza-002` havolasi shu bilan ishlaydi. |
| `featured` | `true`/`false` | `true` — «ustaning tanlagani»: galereyada **birinchi** chiqadi + nishon. |
| `title` | shart | Har til kaliti. Yozilmagan til **`uz`** (oʻzbekcha lotin) chiqadi. |
| `size` | matn | Oʻlcham. Masalan `320 × 210 sm`. (Raqam lokalizatsiya qilinmaydi.) |
| `wood` | `elm` / `walnut` / `plane` / `mdf` | Material. Tarjima `i18n/*.json → wood_*`. Yangi material uchun `wood_...` kalitini qoʻshing. |
| `year` | son | Yasalgan yili. |
| `images` | roʻyxat | Kengaytmasiz nomlar. Birinchisi karta rasmi. Soni `1/4` belgisiga taʼsir qiladi. |
| `youtube` | boʻsh yoki ID/havola | Boʻlsa, lightboxda **oxirgi slayd**; faqat bosilganda yuklanadi. |

`title` tillari: `uz`, `uz-cyrl`, `ru`, `en`, `tr`. **Kirillni oʻzingiz tekshirib chiqing.**

## Ish jarayoni (process)
`data/items.json` oxiridagi `process`:
```json
"process": { "photos": ["process-1", "process-2", "process-3", "process-4"], "youtube": "" }
```
- 4–6 rasm + 1–2 YouTube (click-to-load). `youtube` bitta havola yoki `["id1","id2"]` boʻlishi mumkin.
- Rasmlarni `originals/` ga tashlab, `optimize-images.js`, keyin shu nomlarni yozing.
- Qisqa matn `i18n/*.json → process_text` (2–3 gap).

## YouTube video
`youtube` ga **faqat Video ID** yoki toʻliq havola (`https://youtu.be/ID`, `https://www.youtube.com/watch?v=ID`).
Sayt ID ni ajratadi; **embed faqat bosilganda** yuklanadi (`youtube-nocookie`).

## Tekshirish
Sahifani yangilang. Karta chiqadimi? Sarlavha tillarda toʻgʻrimi? Karta rasmi `images/<nom>.400.webp` mavjudmi?
Brauzer konsolida xato bormi? `data/items.json` **toʻgʻri JSON** ekanini tekshiring (vergul, qoʻshtirnoq).
