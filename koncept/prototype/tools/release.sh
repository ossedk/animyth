#!/bin/sh
# Builds the folder a game portal gets: the game as it is served, without raw art, tools, tests and working pages.
# Run from anywhere: sh koncept/prototype/tools/release.sh [target folder]   (default: koncept/release)
cd "$(dirname "$0")/.." || exit 1
out="${1:-../release}"
rm -rf "$out" && mkdir -p "$out/prototype" || exit 1
rsync -a --exclude 'assets/generated' --exclude 'tools' --exclude '*.test.cjs' --exclude '*.md' \
  --exclude 'rig-compare.html' --exclude 'rig-gallery.html' --exclude 'duel.html' --exclude 'duel.bundle.js' --exclude 'duel.css' \
  --exclude '*.mjs' --exclude 'art-prompts.txt' --exclude '.DS_Store' ./ "$out/prototype/"
du -sh "$out" | awk '{print "release folder: " $1}'
find "$out" -type f | wc -l | awk '{print "files: " $1}'
