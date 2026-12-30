#!/bin/sh
# assemble les images rendues et la bande son
cd "$(dirname "$0")"
rm -rf travail/tout; mkdir -p travail/tout; n=0
for p in 01 02 03 04 05 06 07 08 09 10; do
  for f in travail/rendu$p/*.png; do ln -s "$PWD/$f" travail/tout/$(printf %04d $n).png; n=$((n+1)); done
done
echo "$n images"
python3 mix.py son/bande.wav
ffmpeg -v error -y -framerate 24 -i travail/tout/%04d.png -i son/bande.wav -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p \
  -af "alimiter=limit=0.7:level=false" -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest drocolor-brouillon-v2-voix.mp4
