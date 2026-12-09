// What an Awakener can look like, and the one prompt that paints them. Shared by the painter server and the
// ready-made gallery. A portrait is built from these menu choices only: never from a photo, never from typed text.
export const options = {
  skin: { porcelain: 'fair porcelain', beige: 'warm beige', tan: 'golden tan', olive: 'olive brown', brown: 'deep brown', ebony: 'dark ebony' },
  hair: { short: 'short tousled hair', curly: 'a mop of loose curls', long: 'long straight hair', braids: 'two long braids', ponytail: 'a high ponytail', puffs: 'coily hair in two round puffs', bun: 'hair tied in a top bun', scarf: 'hair covered by a neatly wrapped headscarf in the cloak\'s colour' },
  color: { black: 'black', brown: 'dark brown', chestnut: 'chestnut', blond: 'golden blond', copper: 'copper red', silver: 'silver white', blue: 'ocean blue', rose: 'rose pink' },
  realm: {
    ember: ['an ember-orange and charcoal traveller\'s cloak with a glowing coal clasp', 'volcanic ruins lit by warm lava glow and drifting sparks'],
    tide: ['a teal and pearl sea-cloak with a spiral shell clasp', 'a coral shore with turquoise waterfalls and sea mist'],
    grove: ['a leaf-green cloak stitched with leaves and a wooden acorn clasp', 'a sunlit ancient forest with huge mossy roots and floating pollen'],
    veil: ['a violet hooded cloak scattered with tiny stars and a crescent moon clasp', 'misty moonlit ruins wrapped in soft purple fog'],
    bastion: ['a steel-blue mantle with silver shoulder plates and a small shield clasp', 'the walls and banners of a mountain fortress under a clear cold sky'],
    lumen: ['a pale gold and white robe with a shining crystal clasp', 'bright crystal spires at dawn with rays of golden light'],
  },
  companion: { ombi: 'ombi', mossum: 'mossum', rillik: 'rillik' },
};
export const valid = choice => Object.keys(options).every(key => Object.hasOwn(options[key], choice?.[key]));
export const keyOf = choice => Object.keys(options).map(key => choice[key]).join('-');
export function prompt(choice) {
  const [cloak, place] = options.realm[choice.realm];
  const hair = choice.hair === 'scarf' ? options.hair.scarf : `${options.color[choice.color]} ${options.hair[choice.hair]}`;
  return `Card illustration for a premium fantasy collectible card game, in exactly the rendering style of the reference creature image: richly detailed, stylised, painterly 3D look, cinematic rim light, vivid but tasteful colour. `
    + `A young hero, a child about ten years old, with ${options.skin[choice.skin]} skin, ${hair}, big expressive eyes and a friendly, brave smile, wearing ${cloak}. `
    + `Waist-up, turned slightly, looking at the viewer, one hand raised holding a softly glowing stone-framed card. `
    + `Their companion, the exact same creature as in the reference image (same design, colours and proportions, small), perches happily on their shoulder, looking at the viewer too. `
    + `Background: ${place}, softly out of focus. Vertical 2:3 portrait, the hero's face in the upper middle of the picture, nothing important at the very edges. `
    + `Wholesome and heroic, suitable for young children. No text, no letters, no numbers, no frame, no border, no watermark.`;
}
