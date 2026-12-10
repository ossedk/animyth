// Makes the two living layers for any 2:3 portrait: a depth map and a closed-eyes layer.
//   node tools/living-layers.mjs <portrait.webp> <out-prefix>   →  <out-prefix>-depth.webp, <out-prefix>-blink.webp
// Same recipe as living-assets.mjs, for pictures that are not in the card list (the Awakener portraits).
import { spawn } from 'node:child_process';
import sharp from 'sharp';
import { existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const prompts = {
  depth: 'Create an accurate depth map of this exact picture. Same framing and composition, every shape in exactly the same place and size. Pure greyscale: white is nearest to the viewer, black is farthest away. The characters are bright, with their nearest parts (a raised hand, a held card, a nose) brightest; the far background is nearly black. Smooth soft shading only: no outlines, no texture, no details, no text.',
  blink: 'Return this exact picture, unchanged in every detail, composition, colour and lighting, with one single difference: the eyes of the child and of the small creature are now gently closed, the eyelids made of the same skin or material as the face around them. Change nothing else at all.',
};
// Grows (grow true) or shrinks the white of a black-and-white, one-channel picture by a round brush.
function spread(pixels, { width, height }, radius, grow) {
  const brush = [], out = Buffer.alloc(pixels.length), seek = grow ? 255 : 0;
  for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) if (dx * dx + dy * dy <= radius * radius + radius) brush.push([dx, dy]);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    let found = false;
    for (const [dx, dy] of brush) {
      const xx = x + dx, yy = y + dy;
      if (xx >= 0 && xx < width && yy >= 0 && yy < height && (pixels[yy * width + xx] > 127) === grow) { found = true; break; }
    }
    out[y * width + x] = found ? seek : 255 - seek;
  }
  return out;
}
const run = (command, args) => new Promise(done => spawn(command, args, { stdio: 'ignore' }).on('close', code => done(code === 0)));
export async function layers(portrait, prefix) {
  const stamp = `${process.pid}-${Math.random().toString(36).slice(2, 8)}`, raw = kind => join(tmpdir(), `layer-${stamp}-${kind}.png`);
  const made = await Promise.all(['depth', 'blink'].map(kind => existsSync(`${prefix}-${kind}.webp`) || run('node', ['tools/paint.mjs', raw(kind), '2:3', portrait, prompts[kind]])));
  if (made[0] === true && existsSync(raw('depth'))) await sharp(raw('depth')).resize(512, 768, { fit: 'fill' }).greyscale().blur(3).webp({ quality: 86 }).toFile(`${prefix}-depth.webp`);
  if (made[1] === true && existsSync(raw('blink'))) {
    // Keep the closed-eyes picture only where it really differs from the portrait: the eyes.
    const size = { width: 640, height: 960 }, fit = { ...size, fit: 'fill' }, grey = { raw: { ...size, channels: 1 } };
    const closed = await sharp(raw('blink')).resize(fit).removeAlpha().png().toBuffer();
    // One change per pass, and always back to a single channel: sharp orders its own steps and widens grey to RGB.
    const step = async (buffer, change) => change(sharp(buffer, grey)).extractChannel(0).raw().toBuffer();
    let mask = await sharp(await sharp(portrait).resize(fit).removeAlpha().composite([{ input: closed, blend: 'difference' }]).png().toBuffer()).greyscale().extractChannel(0).raw().toBuffer();
    mask = await step(await step(mask, image => image.blur(4)), image => image.threshold(51));
    // Drop specks, then grow what is left so the whole eyelid is covered.
    mask = spread(spread(spread(mask, size, 4, false), size, 4, true), size, 12, true);
    mask = await step(mask, image => image.blur(6));
    await sharp(closed).joinChannel(mask, grey).webp({ quality: 88 }).toFile(`${prefix}-blink.webp`);
  }
  for (const kind of ['depth', 'blink']) rmSync(raw(kind), { force: true });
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
