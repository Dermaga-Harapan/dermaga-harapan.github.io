#!/bin/sh
# Kembalikan situs ke versi 53 (sebelum gambar Canva). Gambar Canva tetap disimpan di assets/art/canva.
cd "$(dirname "$0")/.." || exit 1
B=_dev/backups/v53-sebelum-canva
mkdir -p _dev/backups/canva-art && cp -R assets/art/canva _dev/backups/canva-art/ 2>/dev/null
rsync -a --exclude '_dev/backups' --exclude '_dev/undo-canva.sh' "$B"/ ./
sh _dev/rebuild.sh 900 >/dev/null && echo "Sudah kembali ke versi sebelum Canva (dibangun ulang sebagai v900)."
