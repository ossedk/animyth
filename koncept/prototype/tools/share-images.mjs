// Pictures for link previews (Open Graph / social cards): 1200×630, one per page of the site and one per legend.
// Each is the realm's painting, softened and darkened, with the legend's card on the left and the Animyth wordmark on the right.
// Run after new art: node tools/share-images.mjs   (needs ffmpeg; skips pictures that already exist unless --all)
import { existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = join(dirname(fileURLToPath(import.meta.url)), '..');
process.env.ANIMYTH_WAY_HOME ??= '1';
globalThis.window = globalThis;
createRequire(import.meta.url)(join(here, 'cards.js'));
const { cards } = globalThis.Animyth;
const out = join(here, 'assets', 'share'), all = process.argv.includes('--all');
mkdirSync(join(out, 'legends'), { recursive: true });
const asset = path => join(here, 'assets', path);
const wordmark = asset('brand/wordmark-560.webp');

// back: the painting behind; card: the picture in the gold frame (or none); file: where it goes.
function make({ back, card, file, cardHeight = 540 }) {
  if (!all && existsSync(file)) return false;
  const inputs = ['-i', back, ...(card ? ['-i', card] : []), '-i', wordmark];
  const bg = '[0]scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630,gblur=sigma=5,eq=brightness=-0.08:saturation=1.15,vignette=PI/4.5[bg]';
  const graph = card
    ? `${bg};[1]scale=-1:${cardHeight},pad=iw+8:ih+8:4:4:color=0xE7B96F[c];[2]scale=480:-1[w];[bg][c]overlay=110:(H-h)/2[a];[a][w]overlay=650:(H-h)/2`
    : `${bg};[1]scale=760:-1[w];[bg][w]overlay=(W-w)/2:(H-h)/2`;
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...inputs, '-filter_complex', graph, '-frames:v', '1', '-q:v', '4', file]);
  return true;
}

let made = 0;
const hero = 'awakener/ready/tan-braids-brown-ember-rillik';
made += make({ back: asset('world/hero.webp'), file: join(out, 'home.jpg') });
made += make({ back: asset('world/hero.webp'), card: asset('kazrith.webp'), file: join(out, 'legends.jpg') });
made += make({ back: asset('story/veil.webp'), card: asset(`${hero}.webp`), file: join(out, 'awakener.jpg') });
made += make({ back: asset('story/tide.webp'), card: asset(`${hero}-o-wavecrest.webp`), file: join(out, 'arena.jpg') });
made += make({ back: asset('story/grove.webp'), file: join(out, 'parents.jpg') });
for (const [id, card] of Object.entries(cards)) {
  const art = /\.webp$/.test(card.art ?? '') && existsSync(asset(card.art)) ? card.art : `${id}.webp`;
  if (!existsSync(asset(art))) continue;
  made += make({ back: asset(`story/${card.faction}.webp`), card: asset(art), file: join(out, 'legends', `${id}.jpg`) });
}
console.log(`share pictures: ${made} made in assets/share`);
