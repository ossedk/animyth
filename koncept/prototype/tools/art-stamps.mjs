// Writes art-stamps.js: a short fingerprint of every card picture, so a repainted card gets a new address.
// The web cache in front of the game keeps a picture for hours under the same address; with the fingerprint in the
// address (rillik.webp?v=1a2b3c4d) a new painting shows at once, and an unchanged one stays cached.
//   node tools/art-stamps.mjs        (run after new card art or living portraits; tools/build.sh runs it too)
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = join(dirname(fileURLToPath(import.meta.url)), '..'), assets = join(here, 'assets');
export const fingerprint = file => createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8);

// The card paintings sit at the top of assets/, the depth and blink pictures of living cards in assets/living/.
const stamps = {};
for (const folder of ['', 'living']) {
  const dir = join(assets, folder);
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir).filter(name => name.endsWith('.webp')).sort()) stamps[folder ? `${folder}/${name}` : name] = fingerprint(join(dir, name));
}
writeFileSync(join(here, 'art-stamps.js'), `// Written by tools/art-stamps.mjs. A fingerprint for each card picture in assets/, so a repainted card gets a new address.
globalThis.AnimythStamps = ${JSON.stringify(stamps, null, 0).replace(/,"/g, ',\n  "').replace(/^\{/, '{\n  ').replace(/\}$/, ',\n}')};
// The address of a picture in assets/, with its fingerprint when there is one.
globalThis.AnimythStamp = path => globalThis.AnimythStamps[path] ? \`\${path}?v=\${globalThis.AnimythStamps[path]}\` : path;
`);
console.log(`art stamps: ${Object.keys(stamps).length} pictures`);
