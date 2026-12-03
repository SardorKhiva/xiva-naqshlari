# Tillar (i18n) — 5 til, reloadsiz almashish

**Tillar:** `uz` (oʻzbekcha lotin, **asosiy/zaxira**), `uz-cyrl` (ўзбекча кирилл), `ru`, `en`, `tr`.
Vanilla JS, kutubxona yoʻq. Har til uchun alohida fayl: `i18n/<kod>.json` (English kalit → tarjima).
HTML elementlarda `data-i18n="kalit"`. Til oʻzgarganda **sahifa qayta yuklanmaydi**; `<html lang>` yangilanadi.

## Avtomatik tanlash (birinchi ochilishda, `navigator.languages` boʻyicha)
1. **Oldin foydalanuvchi qoʻlda tanlagan til** `localStorage` da saqlangan boʻlsa — oʻsha.
2. Qurilma tili **`ru` → rus; `tr` → turk; `en` → ingliz.**
3. Qurilma tili **`uz` → lotin; `uz-Cyrl` → kirill.**
4. **Boshqa barcha tillar → oʻzbek (lotin).**

## Til tugmasi
Header'da til tanlagich. Boshqa joylarga qoʻyilgan til tugmalari boʻlsa, izohga olinadi.
**Yashirish:** `index.html` dagi `<!-- TIL TUGMASI: kerak boʻlmasa izohga oling -->` belgisi bilan
`<div class="lang">…</div>` blokini izohga oling.

## Qanday tahrirlash
- **Matnlarni oʻzgartirish:** `i18n/<til>.json` dagi kalit qiymatini. Kalit oʻzgartirsangiz,
  `index.html`/JS dagi `data-i18n` va `t('kalit')` larni ham moslang.
- **FAQ:** `q1..q8 / a1..a8` kalitlari (`index.html` `<details>` + `i18n`). Yangi savol qoʻshish:
  `<details>` nusxalang + `i18n` kalitini qoʻshing. 6–8 ta savol.
- **Telegram xabari:** `tg_message` kaliti har tilda. Joy tutgichlar: `{title} {size} {wood} {year} {url}`.
- **Material tarjimasi:** `wood_elm`, `wood_walnut`, `wood_plane`, `wood_mdf`.
- **Buyum sarlavhasi:** `data/items.json → title.<til>`. Fallback `uz`.
- **`.desktop`** tarjimasi Omarchy'ga tegishli emas (bu veb-sayt).

## Kirill (uz-cyrl)
Kirill matnlar lotinsiz tayyorlanadi, **LEKIN usta oʻzi tekshirib chiqishi kerak** —
avtomatik transliteratsiya xatolari boʻlishi mumkin. Barcha `uz-cyrl.json` kalitlarini koʻrib chiqing.

## Raqamlar/sanalar
Eski brauzer uchun oddiy koʻrsatiladi; `<html lang>` toʻgʻri. (`Qt.locale` kabi narsalar — bu veb-sayt, aloqasi yoʻq.)

## Eski telefon
Android 8+, iOS 14+. Zamonaviy `fetch`, `Promise`, `CustomEvent`, `IntersectionObserver` zaxira bilan.
