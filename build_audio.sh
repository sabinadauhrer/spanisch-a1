#!/bin/zsh
# Erzeugt audio/*.m4a mit der macOS-Stimme Mónica (es_ES). Nur fehlende Dateien werden neu gemacht.
cd "${0:A:h}"
node build_audio.js
TMP=$(mktemp -d)
[ -f audio/silence.m4a ] || { ffmpeg -loglevel error -f lavfi -i anullsrc=r=22050:cl=mono -t 0.2 -c:a aac -b:a 24k audio/silence.m4a; }
while IFS=$'\t' read -r h t; do
  [ -f "audio/$h.m4a" ] && continue
  say -v "Mónica" -r 165 -o "$TMP/a.aiff" -- "$t" && afconvert -f m4af -d aac -b 32000 "$TMP/a.aiff" "audio/$h.m4a"
done < audio/list.tsv
rm -rf "$TMP"
ls audio/*.m4a | wc -l
