#!/usr/bin/env node
// Generates interface art (frames, panels, backdrops) with Gemini's image model.
//
//   node tools/generate-ui-art.mjs                 generate every piece that has no raw file yet
//   node tools/generate-ui-art.mjs hand-frame      generate (or redo) named pieces
//
// Raw results land in assets/generated/ui/. Pieces painted on a green screen are cut out
// and written to assets/ by tools/cut-ui-art.sh. The key is read like generate-art.mjs does.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const assets = join(root, 'assets');
const raw = join(assets, 'generated', 'ui');
const api = 'https://generativelanguage.googleapis.com/v1beta';
const model = process.env.GEMINI_IMAGE_MODEL ?? 'gemini-3-pro-image';

function key() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  for (const file of [join(root, '../../.env'), join(root, '.env')]) {
    if (!existsSync(file)) continue;
    const line = readFileSync(file, 'utf8').split('\n').find(row => /^\s*GEMINI_API_KEY\s*=/.test(row));
    if (line) return line.split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
  }
  throw new Error('No GEMINI_API_KEY in the environment or .env');
}

const house = 'Art style: premium fantasy collectible card game interface, hand-painted with crisp detail, '
  + 'dark volcanic basalt stone with polished antique gold inlay and faint ember glow in the seams. '
  + 'No text, no letters, no numbers, no symbols, no watermark.';
const screen = 'The object sits on a perfectly flat, uniform pure green chroma key background, colour #00FF00, '
  + 'with no shadow, no gradient and no glow spilling onto the green.';
const flat = 'Viewed perfectly straight-on, orthographic, no perspective, no tilt, no rotation. '
  + 'Perfectly symmetric left to right, with perfectly straight, parallel, ruler-drawn edges.';

const pieces = {
  'hand-frame': {
    aspect: '2:3',
    prompt: `Game interface asset: one empty playing card frame that fills the whole image edge to edge. ${flat} `
      + 'A slim border of dark basalt with a clean gold inlay line runs around the card, with small chamfered corners. '
      + 'Across the top is a dark stone name banner about one eighth of the card height; at its left end sits an octagonal '
      + 'gold-rimmed socket with a dark empty face. Across the bottom is a dark stone stats plate about one seventh of the '
      + 'card height, with a thin gold rim and an empty dark face. Between banner and plate is one large rectangular art window. '
      + 'The art window is filled with flat pure green #00FF00, and the area outside the card is the same green. '
      + `The banner, socket and plate faces are plain dark stone, completely empty. ${house} ${screen}`,
  },
  'deck-stack': {
    aspect: '1:1',
    prompt: 'Game interface asset: a neat tall stack of about twenty identical playing cards seen from a three-quarter top view, '
      + 'centred, the whole stack visible with margin around it. The top card shows the card back: dark basalt with a gold inlay '
      + 'border and a single glowing golden flame emblem in the centre. The card edges form clean even layers. '
      + `${house} ${screen}`,
  },
  'panel-frame': {
    aspect: '4:3',
    prompt: `Game interface asset: one empty rectangular panel frame that fills the whole image edge to edge. ${flat} `
      + 'An even border of dark basalt blocks with a clean continuous gold inlay line on its inner edge and small chamfered corners. '
      + 'The border is the same thickness on all four sides, about one fourteenth of the image width. '
      + 'The inside of the frame is one plain, flat, very dark charcoal slate surface, completely empty and evenly lit. '
      + `The area outside the frame is flat pure green #00FF00. ${house} ${screen}`,
  },
  // Reference paintings for the planned 3D world-globe intro (concept only, not shipped assets).
  'globe-hero': {
    aspect: '16:9',
    reference: 'legends-atlas-chamber-2k.webp',
    prompt: 'Concept art for the opening screen of a premium fantasy creature-collecting game. One breathtaking small planet, the world '
      + 'of Kalyra, floats in the centre of a dark vaulted stone observatory, lit from within and ringed by drifting golden motes. '
      + 'Its continents follow the shapes of the carved map relief on the wall of the reference image. Six clearly different realms '
      + 'are visible on the globe: a glowing volcanic ember land with lava rivers, a turquoise tide archipelago with reefs and '
      + 'waterfalls spilling off the edge of the sea, a deep green grove of giant trees, a violet moonlit veil land under drifting mist, '
      + 'a grey mountain bastion with fortress walls, and a pale golden lumen land of crystal spires that shine upward. Thin luminous '
      + 'clouds, a soft atmosphere rim, tiny lights of settlements, real sculpted relief so mountains stand up from the surface. '
      + 'Cinematic, hand-painted, ultra detailed, rich colour, dramatic rim light. No text, no letters, no interface, no watermark.',
  },
  'globe-map': {
    aspect: '16:9',
    reference: 'legends-atlas-chamber-2k.webp',
    prompt: 'A complete illustrated world map of the fantasy world of Kalyra, flat top-down view filling the whole image, painted as a '
      + 'richly detailed relief map. Use the continent shapes from the carved wall relief in the reference image and complete them '
      + 'into a whole world with ocean between. Six realms, each with its own colour, terrain and landmarks: a volcanic ember realm '
      + 'with lava rivers and obsidian peaks; a tide realm of turquoise islands, reefs and whirlpools; a grove realm of giant ancient '
      + 'trees and mossy hills; a veil realm of violet night forest, mist and moonlit lakes; a bastion realm of grey mountains, walls '
      + 'and stone citadels; a lumen realm of pale gold dunes and shining crystal spires. Small creature dens, nests and paths are '
      + 'hinted across every realm. Deep teal ocean with currents and sea monsters hinted. Hand-painted, ultra detailed, sculpted '
      + 'relief lighting from the upper left. No text, no letters, no labels, no compass, no border, no watermark.',
  },
  'globe-closeup': {
    aspect: '16:9',
    prompt: 'Concept art, close orbital view of a small fantasy planet: the camera skims low over the curved horizon so the surface '
      + 'fills the lower two thirds and space with stars and a thin glowing atmosphere fills the top. Below is the border between a '
      + 'deep green grove realm of giant trees and a turquoise tide realm of islands and reefs. Tiny cute stylised creatures can be '
      + 'seen living there: a mossy acorn-helmet forest sprite on a branch village, otter-like water spirits around a glowing lagoon, '
      + 'nests, lanterns, rope bridges, waterfalls. Miniature diorama feeling with tilt-shift depth, warm lights, drifting clouds '
      + 'casting shadows. Hand-painted, cinematic, ultra detailed, rich colour. No text, no letters, no interface, no watermark.',
  },
  'globe-realms': {
    aspect: '16:9',
    prompt: 'Concept sheet of six small landmark dioramas for a fantasy world globe, arranged in a neat three by two grid on a dark slate '
      + 'background, each a little floating chunk of terrain: one, a volcano forge with lava falls (ember); two, a coral lighthouse '
      + 'reef with a great wave (tide); three, a colossal hollow tree village (grove); four, a moon temple in violet mist (veil); '
      + 'five, a mountain citadel with a great gate (bastion); six, a tower of golden crystal shining a beam upward (lumen). '
      + 'Consistent hand-painted style, ultra detailed, each lit by its own glow. No text, no letters, no numbers, no watermark.',
  },
  // Wrap-around surface for the 3D globe: land in a band around the equator, open ocean on every edge.
  'globe-surface': {
    aspect: '21:9',
    reference: 'generated/ui/globe-map-ref.webp',
    prompt: 'Paint a new, wider world map of the same fantasy world in exactly the same hand-painted relief style and colours as the '
      + 'reference map, as a seamless wrap-around texture for a globe. Flat top-down view, the image is completely filled with deep '
      + 'teal ocean from edge to edge. Six continents are spread evenly from left to right across the whole width, each about the '
      + 'same size, separated by ocean: one, a volcanic ember continent with lava rivers and black peaks; two, a tide realm that is a '
      + 'bright turquoise shallow sea full of small islands, coral reefs and a whirlpool; three, a grove continent of giant ancient '
      + 'trees and green hills; four, a bastion continent of grey snowy mountains ringed by a great stone wall with citadels; five, '
      + 'a lumen continent of pale golden dunes with huge shining crystal spires; six, a veil continent of violet night forest, '
      + 'purple mist and moonlit lakes. Small islands are scattered between them. Important: the far left edge and the far right '
      + 'edge are plain open ocean of the same colour so the image tiles seamlessly, and the top sixth and bottom sixth of the image '
      + 'are plain open ocean with nothing but a few tiny ice floes. Sculpted relief lighting from the upper left, ultra detailed. '
      + 'No text, no letters, no labels, no compass, no border, no frame, no watermark.',
  },
  // Single landmark studies for image-to-3D: the whole object, nothing behind it.
  'landmark-grove': {
    aspect: '1:1',
    prompt: 'One single 3D game asset on a plain flat light grey studio background: a colossal ancient hollow tree with a huge, full, '
      + 'round, bushy green leaf canopy that is completely visible with clear empty space above it and on every side. A tiny village '
      + 'lives in the tree: little wooden houses with warm glowing windows, rope bridges, lanterns and a spiral stair around the thick '
      + 'gnarled trunk, big roots gripping a small round floating chunk of grassy earth. Three-quarter view from slightly above, the '
      + 'entire object centred and fully inside the frame, nothing cropped. Stylised hand-painted fantasy collectible game style, '
      + 'chunky readable shapes, soft even lighting, no cast shadow on the background. No other objects, no backdrop, no frame, no text.',
  },
  'landmark-veil': {
    aspect: '1:1',
    prompt: 'One single 3D game asset on a plain flat light grey studio background: a small round moon temple shrine of violet-blue '
      + 'stone, a ring of free-standing columns and arches that is open on all sides so you can see through it, a crescent moon '
      + 'sculpture on top, a softly glowing pale orb on a pedestal in the middle, wisps of pale mist curling around the base, blue '
      + 'glowing flowers, all standing on a small round floating chunk of dark purple rock. Three-quarter view from slightly above, '
      + 'the entire object centred and fully inside the frame with empty space on every side, nothing cropped. Stylised hand-painted '
      + 'fantasy collectible game style, chunky readable shapes, soft even lighting, no cast shadow on the background. No wall behind '
      + 'it, no other objects, no backdrop, no frame, no text.',
  },
  // Campaign voices and the first story beat of the Ember realm.
  'voice-rival': {
    aspect: '1:1',
    prompt: 'Head and shoulders portrait of a confident, friendly ten year old adventurer with a cheeky half smile, short windswept dark hair with one silver streak, '
      + 'warm brown skin, a travel-worn teal scarf and a leather satchel strap, a single softly glowing blank card held up between two fingers beside the face. '
      + 'Dark blurred volcanic stone hall behind with warm torch light. Centered, face fills most of the square. Painterly cinematic storybook illustration for a family fantasy game, the same sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'voice-ani': {
    aspect: '1:1',
    prompt: 'A small living fantasy trading card standing upright like a friendly little character, centered: dark stone frame with gold inlay, one large round curious '
      + 'golden eye in the middle of its blank face, the top right corner folded down like a dog-eared page, two tiny stubby arms of light, floating slightly above the ground '
      + 'with a soft warm glow. Cute, kind, helpful mascot. Dark blurred volcanic stone hall behind with warm torch light. Painterly cinematic storybook illustration for a family fantasy game, the same sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'story-ember': {
    aspect: '16:9', reference: 'intro/asleep.webp',
    prompt: 'Inside a great dark volcanic forge hall with rivers of softly glowing lava, a huge friendly ember dragon made of dark basalt and glowing cracks sleeps curled around a cold '
      + 'forge, turned half to grey stone, its glow almost out. Above it in the vaulted ceiling is a perfectly round empty hole of nothing where the stars should be, no monster, no face. '
      + 'In the foreground a tiny ember fox cub with a flame tail looks up at the sleeping dragon, its small flame the only bright warm light. The lower third of the image is calmer and darker so a caption can sit over it. Painterly cinematic storybook illustration for a family fantasy game, the same sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'story-grove': {
    aspect: '16:9', reference: 'cindervale.webp',
    prompt: 'Deep inside a forest of giant ancient trees with small lantern villages in the branches, the creature from the reference image, much larger, sleeps perched on a huge mossy root, wings folded, half turned to grey bark, its warm glow almost out. Above it is a perfectly round empty hole of flat nothing cut out of the scene, no monster, no face, no eye. In the foreground a few tiny seedling creatures hold up one small lantern toward it, the only warm light. Painterly cinematic storybook illustration for a family fantasy game, sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'story-bastion': {
    aspect: '16:9', reference: 'aegisaur.webp',
    prompt: 'In a vast mountain citadel courtyard of pale stone walls and snow, the creature from the reference image, enormous, sleeps lying across a great closed gate as if it were part of the wall, half turned to plain grey stone. Above it is a perfectly round empty hole of flat nothing cut out of the scene, no monster, no face, no eye. In the foreground a tiny round stone creature stands at its foot holding one small lantern, the only warm light. Painterly cinematic storybook illustration for a family fantasy game, sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'story-lumen': {
    aspect: '16:9', reference: 'prismane.webp',
    prompt: 'On pale golden dunes among tall singing crystals at dusk, the creature from the reference image, large, sleeps kneeling among the crystals, its colours drained to pale grey, the crystals around it dark. Above it is a perfectly round empty hole of flat nothing cut out of the scene, no monster, no face, no eye. In the foreground one tiny glowing lantern-bellied creature floats toward it, the only bright warm light, and the nearest crystal catches a first faint rainbow. Painterly cinematic storybook illustration for a family fantasy game, sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'story-veil': {
    aspect: '16:9', reference: 'lunessa.webp',
    prompt: "By a still moonlit lake wrapped in violet mist, the creature from the reference image, tall and regal, sleeps seated on a throne of pale stone at the water's edge, half faded into mist, the moon behind it dim. Above it is a perfectly round empty hole of flat nothing cut out of the scene, no monster, no face, no eye. In the foreground a tiny shadow kitten with bright eyes holds a small lantern at the foot of the throne, the only warm light. Painterly cinematic storybook illustration for a family fantasy game, sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.",
  },
  'story-tide': {
    aspect: '16:9', reference: 'bulo.webp',
    prompt: 'In a shallow turquoise sea of coral reefs and unlit lantern boats, the creature from the reference image, as big as an island, sleeps half sunk beside a slow dark whirlpool, the little island on its back grey and bare. Above it is a perfectly round empty hole of flat nothing cut out of the scene, no monster, no face, no eye. In the foreground a tiny otter creature on a floating plank holds up a small lantern, the only warm light. Painterly cinematic storybook illustration for a family fantasy game, sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'story-ending': {
    aspect: '16:9', reference: 'world/hero.webp',
    prompt: 'The same small fantasy world globe as the reference, whole and glowing at dawn, every one of its six realms lit with warm lantern light. Beside the globe, where a round hole of nothing used to be, there is now a small, shy, softly glowing round shape like a little moon made of pale light, with no face, held gently in a ring of tiny cute creatures of fire, water, forest, stone, light and shadow who have gathered around it with lanterns. A child seen from behind with a teal scarf holds a glowing card up toward it. Hopeful, tender. Painterly cinematic storybook illustration for a family fantasy game, sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  // The four story panels a new player sees before the globe.
  'intro-1': {
    aspect: '16:9', reference: 'world/hero.webp',
    prompt: 'The same small fantasy world globe as the reference, whole and glowing, floating in a warm starry sky, wrapped in thin '
      + 'golden threads of light like lines of a story that bind its six realms together: volcano realm, turquoise reef realm, giant '
      + 'tree realm, mountain citadel realm, golden crystal dune realm and violet moon realm. Tiny happy cute creatures are visible on '
      + 'every realm, waving lanterns. Peaceful dawn light. Painterly cinematic storybook illustration for a family fantasy game, the same sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'intro-2': {
    aspect: '16:9', reference: 'world/hero.webp',
    prompt: 'The same small fantasy world globe as the reference, at the moment it breaks: a perfectly black, empty, silent hole in the '
      + 'sky beside it, a round void with no detail at all, pulls the golden threads apart. The globe cracks into six drifting pieces, '
      + 'one per realm, with glowing gold light in the cracks, and the colours near the hole fade to grey. Dramatic but not scary, '
      + 'no monster, no face, only the empty hole. Painterly cinematic storybook illustration for a family fantasy game, the same sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'intro-3': {
    aspect: '16:9',
    prompt: 'Dozens of softly glowing fantasy trading cards drifting down like falling leaves through a dim misty sky above broken '
      + 'floating islands. Inside each card a small cute fantasy creature sleeps curled up, eyes closed, lit from within: a little '
      + 'ember fox cub with a flame tail, a mossy acorn-helmet forest sprite, a small otter-like water spirit, a tiny stone golem, '
      + 'a little owl of light. The cards have dark stone frames with gold inlay and blank faces without any writing. Gentle, quiet, '
      + 'magical, a feeling of waiting. Painterly cinematic storybook illustration for a family fantasy game, the same sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'intro-4': {
    aspect: '16:9',
    prompt: 'Close view over the shoulder of a child, about nine years old, seen from behind with no face visible, holding up one '
      + 'glowing fantasy card in both hands. A small cute ember fox cub with a flame tail and big amber eyes is stepping out of the '
      + 'card frame into the real air, alive, in a burst of golden sparks, looking back at the child happily. Far behind them the '
      + 'cracked world globe hangs in the sky with one piece starting to glow and mend. Hopeful sunrise. Painterly cinematic storybook illustration for a family fantasy game, the same sculpted hand-painted diorama look, warm gold rim light, rich colour, soft depth of field, wonder rather than fear, suitable for a seven year old. The lower third of the image is calmer and darker so a caption can sit over it. No text, no letters, no numbers, no interface, no frame, no watermark.',
  },
  'atlas-chamber': {
    aspect: '16:9',
    reference: 'legends-atlas-chamber.webp',
    prompt: 'Repaint this exact scene at far higher detail and sharpness. Keep the composition, camera, layout, colours and every '
      + 'object in the same place: the vaulted stone archive hall, the carved map relief on the back wall, the braziers on the left '
      + 'and the blue waterfall arch on the right. The middle of the image stays calm and dark because interface panels sit over it. '
      + 'Cinematic lighting, rich stone texture, no characters. No text, no letters, no interface elements, no frames, no watermark.',
  },
};

// Distant horizons for the battle arena, one per realm. Each follows the layout of the Ash Chamber's skyline:
// landmarks on a ridge across the middle, open sky above, and the lower third lost in soft mist so it fades into the ravine.
const horizon = (what, light) => ({
  aspect: '21:9',
  reference: 'askekammeret-skyline.webp',
  prompt: 'Matte painting for the far background of a premium fantasy game battle arena, extremely wide panorama. Keep exactly the '
    + 'composition and painting style of the reference image: a chain of distant landmarks on misty ridges across the middle band, '
    + 'the tallest right of centre, a broad sky with layered clouds above, and the whole lower third dissolving into soft even mist '
    + 'with no detail, so the bottom edge is one calm colour. The left and right edges are calm and darker. '
    + `Replace the ruined blue city with this place: ${what} Light and colour: ${light} `
    + 'Atmospheric perspective, hand-painted, ultra detailed, cinematic depth, slightly dark overall so it sits behind a lit foreground. '
    + 'No creatures, no people, no text, no letters, no interface, no watermark, no border.',
});
Object.assign(pieces, {
  'skyline-grove': horizon('a primeval forest realm of colossal ancient trees as tall as mountains, a hollow world-tree with tiny warm '
    + 'windows, rope bridges and hanging gardens between trunks, mossy stone arches, waterfalls threading through the canopy.',
    'deep emerald and moss green dusk with warm golden shafts of light breaking through leaves, pale green mist, drifting fireflies.'),
  'skyline-bastion': horizon('a mountain fortress realm: grey snow-dusted peaks crowned with huge curtain walls, a great citadel with a '
    + 'monumental gate, watchtowers, aqueducts and banners, beacon fires on the battlements.',
    'cold steel blue and slate grey under a high pale winter sky, a band of pale dawn light behind the citadel, drifting snow haze.'),
  'skyline-lumen': horizon('a realm of light: tall golden crystal spires and slender observatory towers on pale dunes and mesas, '
    + 'one great tower sending a soft beam into the sky, floating shards of crystal, arched sun-bridges.',
    'warm gold, amber and ivory against a deep indigo evening sky with the first stars, luminous pale gold mist.'),
  'skyline-veil': horizon('a moonlit realm of secrets: a crescent-crowned moon temple on a crag, twisted violet night forest, '
    + 'tall thin towers with lantern windows, hanging bridges vanishing into fog, a huge pale moon low behind thin cloud.',
    'deep violet, plum and midnight blue with rose-pink moonlight on the edges, lilac mist, a few tiny pink lantern lights.'),
  'skyline-tide': horizon('a sea realm: a tall coral lighthouse on a reef, turquoise islands with domed shell-roofed towers, '
    + 'sea arches, great waterfalls pouring from the island edges, a distant standing wave and sea spray.',
    'teal, turquoise and deep sea blue under a bright stormy sky with shafts of aqua light, pale sea-foam mist.'),
});

async function generate(name) {
  const piece = pieces[name];
  const parts = [{ text: piece.prompt }];
  if (piece.reference) {
    parts.push({ inline_data: { mime_type: 'image/webp', data: readFileSync(join(assets, piece.reference)).toString('base64') } });
  }
  const response = await fetch(`${api}/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': key(), 'content-type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: piece.aspect, imageSize: '2K' } },
    }),
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${response.status} ${json.error?.message ?? response.statusText}`);
  const part = json.candidates?.[0]?.content?.parts?.find(item => item.inlineData ?? item.inline_data);
  const image = part?.inlineData ?? part?.inline_data;
  if (!image) throw new Error(`no image returned (${json.candidates?.[0]?.finishReason ?? 'unknown reason'})`);
  const extension = (image.mimeType ?? image.mime_type ?? 'image/png').split('/')[1];
  const file = join(raw, `${name}.${extension}`);
  writeFileSync(file, Buffer.from(image.data, 'base64'));
  return file;
}


// Teaching pictures for the "How to play" popup and the lesson cards in the card guide. The reference picture is
// the game's own battle board, so every scene is recognisably the place the child is playing in.
const teach = (scene) => ({
  aspect: '16:9', reference: 'landing-board-wide.webp',
  prompt: 'Painted teaching illustration for a fantasy card battle game for families. Use the attached picture as the exact look of the '
    + 'battle board: three old stone bridges side by side across a misty ravine inside a torch-lit ruined chamber, the same stone, colours and light. '
    + scene + ' Rich hand-painted game key art, warm torch light against cool blue mist, crisp detail, clear and readable at a small size, '
    + 'one single clear idea, friendly and exciting for a seven-year-old. No text, no letters, no numbers, no interface, no watermark.',
});
Object.assign(pieces, {
  'teach-play': teach('Seen from above at a three-quarter angle. A glowing golden-framed creature card is being placed onto the near end of the middle bridge, '
    + 'leaving a curved trail of golden light behind it, and a softly glowing rectangular space on the bridge shows where it will land. A small fox cub of living ember peeks out of the card art.'),
  'teach-awaken': teach('Close on the middle bridge. A small cute ember fox creature stands on the bridge and is awakening: it rears up proudly while a ring of golden light bursts '
    + 'upward around it, sparks and golden feathers of light spiral into the air, its eyes shine, it looks suddenly stronger and bigger.'),
  'teach-fight': teach('Close on the middle bridge from the side. Two small creatures clash in the middle of the bridge at the same instant: an ember fox cub leaping from the left '
    + 'with a streak of fire, and a blue water otter leaping from the right with a splash of water. A bright star-shaped impact flash where they meet. Dynamic, not scary, no blood.'),
  'teach-score': teach('Seen from above at a three-quarter angle. All three bridges are visible. Tall glowing golden banners with a simple crown shape stand on the left bridge and the middle bridge '
    + 'beside small proud creatures, showing those two bridges are won; a plain blue banner stands on the right bridge beside another creature. Golden light rises from the two won bridges.'),
  'teach-collect': teach('Close, at the near edge of the board. A dark stone and gold card pack has just burst open in a spray of golden light, and five creature cards fan out above it in an arc; '
    + 'the last card on the right glows much brighter than the others with rainbow shimmer. The bridges are softly out of focus behind.'),
  'lesson-card': { aspect: '3:2', reference: 'duel-ombi-art.webp', prompt: 'Painted illustration for a game tutorial tile. One large fantasy collectible card stands upright, tilted slightly, showing the creature from the attached picture in its art window. '
    + 'Four small circles of golden light float around the card with thin golden lines pointing at its corners and bottom edge, like a teacher pointing out the parts of the card. Dark navy stone background with warm glow. '
    + 'No text, no letters, no numbers, no watermark. Rich hand-painted game art, crisp, readable at a small size.' },
  'lesson-shine': { aspect: '3:2', reference: 'duel-ombi-art.webp', prompt: 'Painted illustration for a game tutorial tile. Three copies of the same fantasy collectible card fan out, showing the creature from the attached picture: the first plain, '
    + 'the second with a rainbow holographic foil sheen, the third solid shining gold. Four cut gemstones lie in front: grey, blue, purple and golden orange. Dark navy stone background, sparkles. '
    + 'No text, no letters, no numbers, no watermark. Rich hand-painted game art, crisp, readable at a small size.' },
  'lesson-ring': { aspect: '3:2', prompt: 'Painted illustration for a game tutorial tile. Six glowing round emblems arranged evenly in a ring on dark navy stone, joined by curved golden arrows that all point clockwise from one to the next: '
    + 'an orange flame, a green leaf, a grey stone shield, a golden sun, a violet crescent moon and a teal water wave. Each emblem glows in its own colour. Centred, symmetric. '
    + 'No text, no letters, no numbers, no watermark. Rich hand-painted game art, crisp, readable at a small size.' },
  'lesson-awakening': { aspect: '3:2', reference: 'duel-ombi-art.webp', prompt: 'Painted illustration for a game tutorial tile. The creature from the attached picture bursts awake out of a glowing playing card lying on dark stone: '
    + 'a pillar of golden light, sparks and feathers of light around it, joyful and powerful. Dark navy background with warm ember glow. '
    + 'No text, no letters, no numbers, no watermark. Rich hand-painted game art, crisp, readable at a small size.' },
});


// Wide header paintings for the chapters of the card guide.
const chapter = (scene, reference) => ({
  aspect: '21:9', ...(reference ? { reference } : {}),
  prompt: 'Wide header painting for a chapter of a fantasy card game guide, for families. ' + scene
    + ' Setting: a dark navy stone vault with antique gold inlay, warm ember glow from below and soft blue light from above. '
    + 'The subject sits in the middle third; the left and right edges fade into calm dark stone so the picture can be cropped narrower. '
    + 'Rich hand-painted game key art, crisp detail, readable at a small size. No text, no letters, no numbers, no interface, no watermark.',
});
Object.assign(pieces, {
  'chapter-rarity': chapter('Four cut gemstones stand in a row on four low stone pedestals, each bigger and brighter than the one before, from left to right: '
    + 'a small round pale grey stone, a blue gem cut with two points, a violet gem cut with three points, and a large golden-orange gem cut with four points that blazes with light and throws rays.'),
  'chapter-finish': chapter('The same collectible creature card shown four times in a row, standing upright, showing the creature from the attached picture: '
    + 'first a plain card; second with a rainbow holographic foil sheen; third in solid shining gold; fourth alive, the creature leaning out of the frame in three dimensions with light pouring from the card.', 'duel-ombi-art.webp'),
  'chapter-packs': chapter('A dark stone and gold card pack has burst open in a fountain of golden light and five creature cards rise from it in a wide arc, face forward; '
    + 'the last card on the right glows far brighter than the rest with rainbow shimmer. Three small round golden tokens lie on the stone in front of the pack.'),
  'chapter-words': chapter('A great old book lies open on a stone lectern, and out of its pages rise six simple glowing golden symbols in a gentle arc: an arrow, two chevrons, a shield, a circular arrow, a crescent moon and a small star. '
    + 'A tiny ember fox cub sits beside the book looking up at them in wonder. The pages show only soft glowing lines, no writing.'),
  'chapter-parents': chapter('A cosy evening scene: a parent and a child of about seven sit close together on a sofa under a blanket, both smiling at a tablet the child is holding, '
    + 'its warm light on their faces; a small friendly ember fox cub made of soft light sits on the arm of the sofa beside them. A lamp, a window with a starry sky. Gentle and safe.'),
});


// Studies for image-to-3D of the Rootway's own structures (the Grove realm's battle place).
const study = what => ({
  aspect: '1:1',
  prompt: 'One single 3D game asset on a plain flat light grey studio background: ' + what
    + ' Three-quarter view from slightly above, the entire object centred and fully inside the frame with clear empty space on every side, nothing cropped. '
    + 'Stylised hand-painted fantasy game style with realistic weathered materials, chunky readable shapes, rich bark, moss and stone detail, soft even lighting, '
    + 'no cast shadow on the background. No creatures, no people, no other objects, no ground plane, no backdrop, no frame, no text.',
});
Object.assign(pieces, {
  'grove-bridge': study('one long, straight, narrow footbridge, about three times as long as it is wide. The walkway on top is perfectly flat and level from end to end, '
    + 'paved with large worn mossy flagstones. Along both long sides runs a low railing woven of thick twisted living tree roots, knee high, with a few small leaves and tiny white flowers. '
    + 'Underneath, colossal gnarled ancient roots grow down from the deck as three tall arches and thick pillars that hold the bridge up, with hanging moss and ferns. '
    + 'Both short ends of the bridge are open and cut clean. No lamps.'),
  'grove-gate': study('a monumental forest gateway. Two colossal ancient tree trunks stand on old carved mossy stone footings, and their huge roots and branches weave together overhead '
    + 'into one tall pointed arch crowned with a dense round canopy of green leaves. The opening under the arch is large, completely empty and see-through. '
    + 'Low broken mossy stone walls wrapped in roots run out to the left and to the right of the trunks, and three wide worn stone steps lead up to the opening. '
    + 'Carved spiral leaf patterns in the stone, small ferns, a few pale mushrooms on the bark.'),
  'grove-lantern': study('a forest lantern post, waist high. A short thick twisted living root grows straight up out of a small round mossy stone base and curls over at the top like a shepherd\'s crook. '
    + 'From the curl hangs one large round seed pod lantern on a short vine: a cage of woven twigs around a softly glowing warm golden-green core. A few leaves and one small fern at the base.'),
});


// More of the Rootway: what stands around the bridges, and the ground itself.
Object.assign(pieces, {
  'grove-tree': study('one colossal ancient forest tree, far taller than a house. An enormously thick gnarled trunk with deep bark furrows, a dark hollow at its foot, '
    + 'huge roots spreading wide over mossy boulders, heavy twisting branches carrying a broad dense canopy of deep green leaves. A spiral of small glowing golden-green lanterns hangs along the trunk, '
    + 'shelf mushrooms and hanging moss on the bark.'),
  'grove-mushrooms': study('a cluster of five giant fantasy mushrooms of different heights growing from one mossy rock with ferns, the tallest as tall as a person. '
    + 'Thick pale stems, wide teal-green caps with softly glowing pale golden spots and softly glowing gills underneath.'),
  'grove-roots': study('a great low tangle of colossal ancient tree roots rising out of the ground as two thick arches that cross each other, wrapped around three big mossy boulders, '
    + 'with ferns, small white flowers and patches of bright moss. Wider than it is tall.'),
  'grove-ground': { aspect: '1:1', prompt: 'Seamless tileable top-down game texture of an ancient forest floor: flat worn mossy stone slabs almost swallowed by thick deep green moss, thin winding tree roots, '
    + 'small ferns, fallen leaves and a few tiny pale flowers. Even flat lighting, no strong shadows, no perspective, viewed exactly from straight above, uniform detail across the whole image so it tiles. '
    + 'Hand-painted fantasy game style, rich detail. No text, no border, no objects standing up.' },
});

mkdirSync(raw, { recursive: true });
const named = process.argv.slice(2);
const todo = named.length ? named : Object.keys(pieces).filter(name => !['png', 'jpeg', 'webp'].some(ext => existsSync(join(raw, `${name}.${ext}`))));
const results = await Promise.allSettled(todo.map(async name => {
  if (!pieces[name]) throw new Error(`unknown piece "${name}"`);
  return generate(name);
}));
results.forEach((result, index) => console.log(todo[index], result.status === 'fulfilled' ? '→ ' + result.value : 'FAILED: ' + result.reason.message));
