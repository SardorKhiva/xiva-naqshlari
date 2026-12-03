#!/usr/bin/env node
/* ============================================================================
 * tools/optimize-images.js — Xiva naqshlari rasm tayyorlash skripti.
 * ----------------------------------------------------------------------------
 * MAQSAD: telefondan olingan og'ir original rasmlar (3–8 MB) saytni sekinlashtiradi.
 * Shu skript `originals/` papkasidagi har rasmdan avtomatik 3 o'lcham
 * **400, 900, 1600 px** kenglikda **WebP** formatida (sifat ~80%) yaratib,
 * `images/` ga joylaydi. Sahifa buni `srcset` orqali ishlatadi.
 *
 * ISHLATISH (bitta buyruq, Windows/Linux/Termux):
 *   1) Original rasmlarni `originals/` papkasiga tashlang
 *      (.jpg .jpeg .png .webp .heic .HEIC .tif .tiff — nomlari `darvoza-001-1` kabi tartibda).
 *   2) Quyidagilardan bittasini ishga tushiring:
 *         node tools/optimize-images.js        (Node.js kerak)
 *      YOKI shu nomli `tools/optimize-images.sh` (Linux/Termux) / `.bat` (Windows).
 *   3) Chiqqan nomni `data/items.json` ga yozing (kengaytmasiz, hajmsiz):
 *         "images": ["darvoza-001-1", "darvoza-001-2"]
 *
 * VOSITA: Node.js. Rasm konvertori avtomatik aniqlanadi — birining biri yetarli:
 *   - `sharp` (npm install sharp) — agar o'rnatilgan bo'lsa ustuvor;
 *   - ImageMagick (`magick` yoki `convert`);  - FFmpeg (`ffmpeg`).
 * Hech qaysi topilmasa aniq xato chiqaradi.
 *
 * ORIGINALLAR: `originals/` papkasi GitHub'ga yuklanmaydi (.gitignore).
 * Hamma izoh o'zbek tilida. TAHRIR belgilari — o'zgartirish joyi.
 * ==========================================================================*/
'use strict';

/* Tizim modullari. */
const fs = require('fs');                 /* Fayl tizimi. */
const path = require('path');             /* Yo'llar. */
const { spawnSync } = require('child_process'); /* Boshqa dasturlarni chaqirish. */

/* TAHRIR: o'lchamlar va sifat. */
const SIZES = [400, 900, 1600];           /* Kichik/o'rta/katta kenglik (px). */
const QUALITY = 80;                       /* WebP sifati (~80%). */

/* TAHRIR: qabul qilinadigan manba kengaytmalari. */
const SOURCE_EXT = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif', '.tif', '.tiff', '.bmp', '.gif'];

/* Loyiha ildizi (skript tools/ ichida). */
const ROOT = path.resolve(__dirname, '..');
const ORIGINALS = path.join(ROOT, 'originals');  /* Original papka. */
const OUTPUT = path.join(ROOT, 'images');        /* Chiqish papka. */

/* Bajaruvchi dastur topiladimi. */
function hasBin(name) {
  const cmd = process.platform === 'win32' ? 'where' : 'which';
  const r = spawnSync(cmd, [name], { stdio: 'ignore' });
  return r.status === 0;
}

/* Konvertor backendini tanlash. */
function pickBackend() {
  /* 1) sharp (Node kutubxona) — agar o'rnatilgan. */
  try { const sharp = require('sharp'); return { kind: 'sharp', sharp }; } catch (e) { /* yo'q */ }
  /* 2) ImageMagick 7 (magick). */
  if (hasBin('magick')) return { kind: 'magick', bin: 'magick' };
  /* 3) ImageMagick 6 (convert). */
  if (hasBin('convert')) return { kind: 'convert', bin: 'convert' };
  /* 4) FFmpeg. */
  if (hasBin('ffmpeg')) return { kind: 'ffmpeg', bin: 'ffmpeg' };
  /* Hech narsa yo'q. */
  return null;
}

/* Bitta rasmni bitta o'lchamga aylantirish (sharp emas backendlar). */
function convertWithBin(bin, kind, input, output, size) {
  let args;
  if (kind === 'ffmpeg') {
    /* FFmpeg: kenglikni `size`, balandlikni avtomatik; aspect saqlanadi. */
    args = ['-y', '-i', input, '-vf', 'scale=' + size + ':-1', '-quality', String(QUALITY), output];
  } else {
    /* ImageMagick: `WxW>` faqat katta bo'lsa kichraytiradi. */
    args = [input, '-auto-orient', '-resize', size + 'x' + size + '>', '-quality', String(QUALITY), output];
    /* ImageMagick 6 `convert` da dastur nomi argument emas. */
    if (kind === 'convert') args = args; /* `convert` ni dastur nomi sifatida chaqiramiz. */
  }
  const r = spawnSync(bin, args, { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('Konvertatsiya xatosi: ' + input);
}

/* sharp bilan bitta rasmni 3 o'lchamga. */
async function convertWithSharp(sharp, input, baseOut, name) {
  for (const size of SIZES) {
    const output = baseOut + '.' + size + '.webp';
    await sharp(input)
      .rotate()                              /* EXIF auto-orient. */
      .resize({ width: size, withoutEnlargement: true }) /* Kattalashtirmaslik. */
      .webp({ quality: QUALITY })            /* WebP. */
      .toFile(output);
  }
}

/* Asosiy. */
async function main() {
  console.log('Xiva naqshlari — rasm tayyorlash...');
  /* originals/ mavjudmi. */
  if (!fs.existsSync(ORIGINALS)) {
    console.error('XATO: `originals/` papkasi topilmadi. Original rasmlarni shu papkaga tashlang.');
    process.exit(1);
  }
  /* images/ yaratish. */
  fs.mkdirSync(OUTPUT, { recursive: true });
  /* Backend. */
  const backend = pickBackend();
  if (!backend) {
    console.error('XATO: rasm konvertori topilmadi. `npm install sharp` yoki ImageMagick/FFmpeg o\'rnating.');
    process.exit(1);
  }
  console.log('Konvertor: ' + backend.kind);
  /* originals/ dagi fayllar. */
  const files = fs.readdirSync(ORIGINALS)
    .filter((f) => SOURCE_EXT.includes(path.extname(f).toLowerCase()))
    .sort();                                 /* Tartiblangan nomlar. */
  if (!files.length) {
    console.log('originals/ da rasm topilmadi. (.jpg/.png/.webp/.heic...)');
    return;
  }
  /* Har rasm. */
  let done = 0;
  for (const file of files) {
    const input = path.join(ORIGINALS, file);
    const name = path.basename(file, path.extname(file));  /* Kengaytmasiz nom. */
    const baseOut = path.join(OUTPUT, name);
    /* sharp. */
    if (backend.kind === 'sharp') {
      await convertWithSharp(backend.sharp, input, baseOut, name);
    } else {
      /* Har o'lcham. */
      for (const size of SIZES) {
        const output = baseOut + '.' + size + '.webp';
        convertWithBin(backend.bin, backend.kind, input, output, size);
      }
    }
    done++;
    /* Foydalanuvchiga xabar. */
    console.log('OK: ' + name + ' -> ' + SIZES.map((s) => name + '.' + s + '.webp').join(', ') +
      '\n    items.json ga yozing: "' + name + '"');
  }
  console.log('\nTayyor: ' + done + ' ta rasm. 3 o\'lcham (400/900/1600) WebP images/ ga joylandi.');
}

/* Xatolarni ushlash. */
main().catch((e) => { console.error('XATO:', e.message || e); process.exit(1); });
