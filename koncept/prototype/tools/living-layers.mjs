// Makes the two living layers for any 2:3 portrait: a depth map and a closed-eyes layer.
//   node tools/living-layers.mjs <portrait.webp> <out-prefix>   →  <out-prefix>-depth.webp, <out-prefix>-blink.webp
// Same recipe as living-assets.mjs, for pictures that are not in the card list (the Awakener portraits).
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const prompts = {
  depth: 'Create an accurate depth map of this exact picture. Same framing and composition, every shape in exactly the same place and size. Pure greyscale: white is nearest to the viewer, black is farthest away. The characters are bright, with their nearest parts (a raised hand, a held card, a nose) brightest; the far background is nearly black. Smooth soft shading only: no outlines, no texture, no details, no text.',
  blink: 'Return this exact picture, unchanged in every detail, composition, colour and lighting, with one single difference: the eyes of the child and of the small creature are now gently closed, the eyelids made of the same skin or material as the face around them. Change nothing else at all.',
};
const run = (command, args) => new Promise(done => spawn(command, args, { stdio: 'ignore' }).on('close', code => done(code === 0)));
export async function layers(portrait, prefix) {
  const stamp = `${process.pid}-${Math.random().toString(36).slice(2, 8)}`, raw = kind => join(tmpdir(), `layer-${stamp}-${kind}.png`);
  const made = await Promise.all(['depth', 'blink'].map(kind => existsSync(`${prefix}-${kind}.webp`) || run('node', ['tools/paint.mjs', raw(kind), '2:3', portrait, prompts[kind]])));
  if (made[0] === true && existsSync(raw('depth'))) spawnSync('magick', [raw('depth'), '-resize', '512x768!', '-colorspace', 'Gray', '-blur', '0x3', '-quality', '86', `${prefix}-depth.webp`]);
  if (made[1] === true && existsSync(raw('blink'))) {
    const mask = raw('mask');
    // Keep the closed-eyes picture only where it really differs from the portrait: the eyes.
    spawnSync('magick', [portrait, '-resize', '640x960!', '(', raw('blink'), '-resize', '640x960!', ')', '-compose', 'difference', '-composite', '-colorspace', 'Gray', '-blur', '0x4', '-threshold', '20%', '-morphology', 'Open', 'Disk:4', '-morphology', 'Dilate', 'Disk:12', '-blur', '0x6', mask]);
    spawnSync('magick', [raw('blink'), '-resize', '640x960!', mask, '-alpha', 'off', '-compose', 'CopyOpacity', '-composite', '-quality', '88', `${prefix}-blink.webp`]);
  }
  for (const kind of ['depth', 'blink', 'mask']) rmSync(raw(kind), { force: true });
  return existsSync(`${prefix}-depth.webp`) && existsSync(`${prefix}-blink.webp`);
}
if (process.argv[1]?.endsWith('living-layers.mjs')) {
  const jobs = process.argv.slice(2);
  if (jobs[0] === '--ready') {
    const { readdirSync } = await import('node:fs');
    const list = readdirSync('assets/awakener/ready').filter(name => name.endsWith('.webp') && !/-(depth|blink)\.webp$/.test(name)).map(name => `assets/awakener/ready/${name.slice(0, -5)}`);
    for (let i = 0; i < list.length; i += 5) console.log((await Promise.all(list.slice(i, i + 5).map(prefix => layers(`${prefix}.webp`, prefix)))).map((ok, n) => `${list[i + n].split('/').pop()}:${ok ? 'ok' : 'FAILED'}`).join(' '));
  } else console.log(await layers(jobs[0], jobs[1]) ? 'ok' : 'FAILED');
}
