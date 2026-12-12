#!/bin/zsh
# Cuts the Rival Arena art from tools/arena-art.mjs into game assets: alpha webp crests and webp chapter banners.
# Usage: zsh tools/cut-arena-art.sh   (run from the prototype folder)
set -e
src=assets/generated/ui/arena
mkdir -p assets/arena
t=$(mktemp -d)
key() { # key <in> <out> <max height>, the same green key as tools/cut-ui-art.sh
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
for league in spark kindle blaze radiant legend; do key $src/crest-$league.jpeg assets/arena/crest-$league.webp 320; done
for n in 1 2; do magick $src/chapter-$n.jpeg -resize 1680x -quality 80 assets/arena/chapter-$n.webp; done
rm -r $t
magick identify assets/arena/*
magick assets/generated/ui/arena/site-hero.jpeg -resize 2400x -quality 80 assets/arena/site-hero.webp && magick assets/generated/ui/arena/site-hero.jpeg -resize 1200x -quality 78 assets/arena/site-hero-1200.webp
