# animyth

A web-first collectible card game with a 3D battle board.

## Run it

Serve this folder with any static web server and open `koncept/prototype/`:

```bash
python3 -m http.server 8765
```

Then visit `http://localhost:8765/koncept/prototype/`.

## Tests

```bash
node --test koncept/prototype/battle.test.cjs koncept/prototype/collection.test.cjs koncept/prototype/duel-rules.test.cjs koncept/prototype/deck-tools.test.cjs
```

## Rebuild the 3D board

After changing `koncept/prototype/arena.mjs`:

```bash
npx esbuild koncept/prototype/arena.mjs --bundle --minify --format=iife --alias:three=./koncept/showcase/vendor/three/build/three.module.min.js --legal-comments=inline --outfile=koncept/prototype/arena.bundle.js
```
