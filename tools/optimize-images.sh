#!/usr/bin/env sh
# tools/optimize-images.sh — rasm tayyorlash (Linux/Termux wrapper).
# Asosiy skript Node.js: tools/optimize-images.js. Node o'rnatilgan bo'lishi shart.
set -eu
cd "$(dirname "$0")/.."
exec node tools/optimize-images.js "$@"
