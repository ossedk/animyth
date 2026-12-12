#!/bin/sh
# Builds the folder a game portal gets: the game as it is served, without raw art, tools, tests and working pages.
# Run from anywhere: sh koncept/prototype/tools/release.sh [target folder]   (default: koncept/release)
cd "$(dirname "$0")/.." || exit 1
out="${1:-../release}"
rm -rf "$out" && mkdir -p "$out/prototype" || exit 1
rsync -a --exclude 'assets/generated' --exclude '*.k1.glb' --exclude '/admin' --exclude 'vendor/basis' --exclude 'tools' --exclude '*.test.cjs' --exclude '*.md' \
  --exclude 'rig-compare.html' --exclude 'rig-gallery.html' --exclude 'duel.html' --exclude 'duel.bundle.js' --exclude 'duel.css' \
  --exclude '*.mjs' --exclude 'art-prompts.txt' --exclude '.DS_Store' --exclude '/site' --exclude 'assets/film' --exclude 'assets/gameplay' --exclude 'assets/share' --exclude 'robots.txt' --exclude 'sitemap.xml' --exclude 'assets/audio/tales' --exclude 'assets/thumbs' --exclude 'assets/awakener/forge' --exclude 'assets/awakener/ready/*-o-*' --exclude 'assets/awakener/cache' --exclude '.gitignore' --exclude 'rival.sqlite*' ./ "$out/prototype/"
mkdir -p "$out/prototype/site"
cp site/studio.css site/studio.js site/wardrobe.bundle.js "$out/prototype/site/" || exit 1
# The packed creature pictures (*.k1.glb) are left out: with them the folder would pass a portal's size limit. legend-models.mjs does not ask for them there.
# The outfit and artifact pictures stay on our own server and are fetched from there (awakener.js, farArt): the same files, not smaller ones.
# The portal's own script goes first in the head; portal.js then reports loading, play and mute to it.
sed -i '' 's|  <link rel="icon"|  <script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>\
  <link rel="icon"|' "$out/prototype/index.html"
grep -c 'crazygames-sdk-v3.js' "$out/prototype/index.html" | awk '{print "portal script tags: " $1}'
du -sh "$out" | awk '{print "release folder: " $1}'
find "$out" -type f | wc -l | awk '{print "files: " $1}'
