#!/usr/bin/env bash
# Rasm optimallashtirish: originals/ dagi rasmlar → images/ (1600px) va images/thumbs/ (600px), WebP.
# Ishlatish:  bash tools/optimize-images.sh   (ImageMagick kerak: apt install imagemagick / Termux: pkg install imagemagick)
set -e; cd "$(dirname "$0")/.."; mkdir -p images/thumbs
IM=$(command -v magick || echo convert)
for f in originals/*; do
  case "$f" in *.jpg|*.jpeg|*.png|*.JPG|*.JPEG|*.PNG|*.heic|*.HEIC) ;; *) continue ;; esac
  n="$(basename "${f%.*}")"
  $IM "$f" -auto-orient -resize '1600x1600>' -quality 80 "images/$n.webp"
  $IM "$f" -auto-orient -resize '600x600>' -quality 78 "images/thumbs/$n.webp"
  echo "OK: $n.webp  → items.json da \"$n.webp\" deb yozing"
done
