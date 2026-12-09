#!/bin/zsh
# Cuts the green-screen UI art from tools/generate-ui-art.mjs into alpha webp
# assets. Usage: zsh tools/cut-ui-art.sh   (run from the prototype folder)
set -e
src=assets/generated/ui
t=$(mktemp -d)
key() { # key <in> <out> <max height>
  magick "$1" -channel R -separate +channel $t/r.png
  magick "$1" -channel G -separate +channel $t/g.png
  magick "$1" -channel B -separate +channel $t/b.png
  magick $t/r.png $t/b.png -compose lighten -composite $t/m.png            # max(R,B)
  magick $t/g.png $t/m.png -compose minus-src -composite -level 6%,38% -negate $t/a.png  # 1 - (G - max)
  magick $t/g.png $t/m.png -compose darken -composite $t/g2.png            # despill
  magick $t/r.png $t/g2.png $t/b.png -combine -colorspace sRGB $t/a.png -alpha off \
    -compose copy-opacity -composite -trim +repage -resize "x$3>" \
    -quality 90 -define webp:alpha-quality=95 "$2"
}
key $src/hand-frame.jpeg assets/hand-frame.webp 1080
key $src/deck-stack.jpeg assets/deck-stack.webp 720
key $src/panel-frame.jpeg assets/panel-frame.webp 900
magick $src/atlas-chamber.jpeg -resize 2560x -quality 84 assets/legends-atlas-chamber-2k.webp
rm -r $t
magick identify assets/hand-frame.webp assets/deck-stack.webp assets/panel-frame.webp
