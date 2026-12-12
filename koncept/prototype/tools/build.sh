#!/bin/sh
# Rebuilds the script bundles the pages load, and the fingerprints of the card pictures. Run from anywhere: sh koncept/prototype/tools/build.sh
cd "$(dirname "$0")/../../.." || exit 1
node koncept/prototype/tools/art-stamps.mjs || exit 1
for name in arena:arena globe:globe; do
  npx --yes esbuild "koncept/prototype/${name%%:*}.mjs" --bundle --minify --format=iife \
    --alias:three=./koncept/showcase/vendor/three/build/three.module.min.js --legal-comments=inline \
    --outfile="koncept/prototype/${name##*:}.bundle.js" || exit 1
done
npx --yes esbuild "koncept/prototype/site/stage.mjs" --bundle --minify --format=iife --global-name=KalyraStage \
  --alias:three=./koncept/showcase/vendor/three/build/three.module.min.js --legal-comments=inline \
  --outfile="koncept/prototype/site/stage.bundle.js" || exit 1
npx --yes esbuild "koncept/prototype/site/wardrobe.mjs" --bundle --minify --format=iife --global-name=AnimythFigure --supported:template-literal=false --alias:three=./koncept/showcase/vendor/three/build/three.module.min.js --legal-comments=inline --outfile="koncept/prototype/site/wardrobe.bundle.js"
