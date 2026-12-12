#!/bin/zsh
# Cuts the Today popup art from tools/today-art.mjs into game assets: alpha webp medallions, mark and pack, and the banner.
# Usage: zsh tools/cut-today-art.sh   (run from the prototype folder)
set -e
src=assets/generated/ui/today
mkdir -p assets/today
t=$(mktemp -d)
key() { # key <in> <out> <max height>, the same green key as tools/cut-arena-art.sh
  magick "$1" -channel R -separate +channel $t/r.png
  magick "$1" -channel G -separate +channel $t/g.png
  magick "$1" -channel B -separate +channel $t/b.png
  magick $t/r.png $t/b.png -compose lighten -composite $t/m.png
  magick $t/g.png $t/m.png -compose minus-src -composite -level 6%,38% -negate $t/a.png
  magick $t/g.png $t/m.png -compose darken -composite $t/g2.png
  magick $t/r.png $t/g2.png $t/b.png -combine -colorspace sRGB $t/a.png -alpha off \
    -compose copy-opacity -composite -compose over -trim +repage -resize "x$3>" \
    -gravity center -background none -extent "%[fx:max(w,h)]x%[fx:max(w,h)]" \
    -quality 88 -define webp:alpha-quality=95 "$2"
}
for q in battles win lanes wake realm wide; do key $src/quest-$q.jpeg assets/today/quest-$q.webp 200; done
key $src/mark.jpeg assets/today/mark.webp 128
key $src/pack.jpeg assets/today/pack.webp 220
magick $src/banner.jpeg -resize 1680x -quality 80 assets/today/banner.webp
for r in ember tide grove bastion lumen veil; do magick $src/expedition-$r.jpeg -resize 1200x -quality 78 assets/today/expedition-$r.webp; done
rm -r $t
magick identify assets/today/*
