@echo off
REM tools/optimize-images.bat — rasm tayyorlash (Windows wrapper).
REM Asosiy skript Node.js: tools/optimize-images.js. Node o'rnatilgan bo'lishi shart.
cd /d "%~dp0.."
node tools\optimize-images.js %*
