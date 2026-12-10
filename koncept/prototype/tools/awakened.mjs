// Paints the Awakened form of a hero portrait: the same child and companion, transformed by their realm's light.
//   node tools/awakened.mjs <portrait.webp> [more.webp ...]   →  <portrait>-awake.webp plus its -awake-depth and -awake-blink layers
// The realm is read from the file name (skin-hair-colour-realm-companion). Run from prototype/.
import { spawn } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import sharp from 'sharp';
import { layers } from './living-layers.mjs';
const realms = {
  ember: ['molten orange and gold fire', 'armour-like regalia of glowing ember plates and a mantle of living flame', 'a ring of fire'],
  tide: ['luminous turquoise and pearl water', 'flowing regalia of shining sea-silk, pearls and coral, with ribbons of water circling them', 'a ring of water and sea spray'],
  grove: ['bright leaf-green and golden sunlight', 'regalia of living leaves, blossoms and golden bark, with glowing vines growing along the sleeves', 'a ring of leaves and blossoms'],
  veil: ['violet moonlight and silver stars', 'a starry regalia of deep violet, with a mantle like the night sky and a crescent moon crest', 'a ring of stars and a crescent moon'],
  bastion: ['bright steel-blue and silver light', 'shining silver and blue regalia with noble shoulder plates and a glowing shield crest', 'a ring of shining shields of light'],
  lumen: ['pure white-gold radiance', 'radiant white and gold regalia set with glowing crystals, with wings of light just hinted behind the shoulders', 'a halo of crystal light'],
};
export const awakenedPrompt = (realm, covered = false) => { const [light, regalia, ring] = realms[realm]; return `This exact picture, with this exact same child and this exact same small companion creature: the same face, the same face shape, the same eyes, nose and smile, the same skin tone, the same hair style and hair colour, the same age, and the same creature design. Keep the same framing and pose: waist-up, looking at the viewer, one hand holding the stone-framed card, the creature on the shoulder. `
  + `Now show their Awakened form. The child's eyes shine with a soft glint of ${light}, with the irises and pupils still clearly visible, warm and friendly, never blank or white. If the child wears a headscarf or a hood, they still wear exactly the same headscarf or hood, covering the hair completely just as before, with no loose hair showing anywhere. ${covered ? 'Their headscarf is exactly the same one, neat and smooth, covering the head completely; there is no hair anywhere in the picture, not a single strand. The edge of the headscarf catches the light.' : 'Their hair is lifted as if by a warm wind of magic, with a few strands shining.'} Their clothes have transformed into ${regalia}. Behind their head and shoulders shines ${ring}. The companion creature keeps exactly its own colours, design and size; it only gains a soft glowing outline and bright eyes, and looks proud. The card in their hand blazes with light. `
  + `The background is the same place at its most magical, with beams of ${light} and drifting sparks. Same rendering style as the picture: richly detailed, stylised, painterly 3D look, cinematic rim light. Vertical 2:3 portrait, the child's face in the upper middle, nothing important at the very edges. Friendly, heroic and wholesome, suitable for young children; the child still looks like a happy child, not older. No text, no letters, no numbers, no frame, no border, no watermark.`; };
const run = (command, args) => new Promise(done => spawn(command, args, { stdio: 'ignore' }).on('close', code => done(code === 0)));
export async function awakened(portrait, out = portrait.replace(/\.webp$/, '-awake.webp'), realm = portrait.split('/').pop().split('-')[3], covered = portrait.split('/').pop().split('-')[1] === 'scarf') {
  if (!realms[realm]) return false;
  if (!existsSync(out)) {
    const raw = out.replace(/\.webp$/, '.raw.png');
    const ok = await run('node', ['tools/paint.mjs', raw, '2:3', portrait, awakenedPrompt(realm, covered)])
      && await sharp(raw).resize(640, 960, { fit: 'cover' }).webp({ quality: 84 }).toFile(out).then(() => true, () => false);
    rmSync(raw, { force: true });
    if (!ok) return false;
  }
  return layers(out, out.replace(/\.webp$/, ''));
}
if (process.argv[1]?.endsWith('awakened.mjs')) {
  const list = process.argv.slice(2);
  for (let i = 0; i < list.length; i += 4) console.log((await Promise.all(list.slice(i, i + 4).map(file => awakened(file)))).map((ok, n) => `${list[i + n].split('/').pop()}:${ok ? 'ok' : 'FAILED'}`).join('  '));
}
