#!/usr/bin/env bash
# make_site.sh — builds a standalone website copy of the interactive book in ../docs
# (for GitHub Pages: Settings → Pages → Branch = this branch, folder = /docs).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; OUT="$HERE/../docs"
rm -rf "$OUT"; mkdir -p "$OUT/assets/teach" "$OUT/assets/story" "$OUT/assets/voice" "$OUT/assets/cond" "$OUT/assets/ic" "$OUT/assets/min"
{
  echo '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'
  echo '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
  echo '<meta name="description" content="كتاب تفاعلي لمادة الدستور وحقوق الإنسان - الصف الثاني عشر">'
  echo '<style>[hidden]{display:none!important}:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}img{max-width:100%}</style>'
  echo '</head><body>'
  grep -v 'rel="artifact-thumbnail"' "$HERE/index.html" | grep -v 'name="claude:viewport-fit-sides"'
  echo '</body></html>'
} > "$OUT/index.html"
cp "$HERE"/assets/*.jpg "$HERE"/assets/*.png "$HERE"/assets/*.woff2 "$HERE/assets/intro.mp4" "$OUT/assets/"
cp "$HERE"/assets/voice/*.mp3 "$OUT/assets/voice/"
cp "$HERE"/assets/story/*.jpg "$OUT/assets/story/"
cp "$HERE"/assets/cond/*.jpg "$OUT/assets/cond/"
cp "$HERE"/assets/ic/*.jpg "$OUT/assets/ic/"
cp "$HERE"/assets/min/*.jpg "$OUT/assets/min/"
cp "$HERE"/assets/teach/*.mp4 "$OUT/assets/teach/"
touch "$OUT/.nojekyll"
du -sh "$OUT"
