#!/usr/bin/env bash
# tts.sh <edge-tts binary> <out_dir> — records every narration segment in scripts.json
# with Microsoft's Kuwaiti female voice (ar-KW-NouraNeural), one file per segment: <key>_<n>.mp3
set -euo pipefail
EDGE="$1"; OUT="$2"; HERE="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$OUT"
python3 -c "
import json
d=json.load(open('$HERE/scripts.json'))
for k,v in d.items():
  for i,s in enumerate(v['segs']): print(k+'_'+str(i)+'\t'+s['say'])
" | while IFS=$'\t' read -r id text; do
  [ -s "$OUT/$id.mp3" ] && continue
  for try in 1 2 3; do
    "$EDGE" --proxy "${HTTPS_PROXY:-}" --voice ar-KW-NouraNeural --rate=-5% --text "$text" --write-media "$OUT/$id.mp3" 2>/dev/null && [ -s "$OUT/$id.mp3" ] && break
    sleep 3
  done
  echo "$id $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/$id.mp3")"
done
