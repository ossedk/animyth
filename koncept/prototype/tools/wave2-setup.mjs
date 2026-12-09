#!/usr/bin/env node
// Writes the rig set-up (tools/wave2-rig.json) and the battle profiles (roster-wave2.mjs) for every legend
// that has a raw model in assets/tripo-raw/legends/. Hand-tuned values go in `tuned` below and win.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
createRequire(import.meta.url)(join(root, 'cards.js'));
const { cards, factions } = globalThis.Animyth;
const ledger = JSON.parse(readFileSync(join(root, 'tools/model-build.json'), 'utf8')).legends;

const height = { common: 1.12, rare: 1.28, epic: 1.45, legendary: 1.65 };
const size = { common: .92, rare: 1, epic: 1.06, legendary: 1.12 };
const kinds = { biped: 'biped', quad: 'quad', floater: 'winged', serpent: 'blob', swimmer: 'blob', rooted: 'blob' };
// Loose plinths, rocks and shards that came along from the card picture.
const plinth = ['flarrow', 'bastior', 'wispin', 'noxlet', 'gearling', 'glintor', 'hushwing', 'beamish', 'mothlet', 'pyrrit', 'ondeel', 'inkmaw'];
const tuned = existsSync(join(root, 'tools/wave2-tuned.json')) ? JSON.parse(readFileSync(join(root, 'tools/wave2-tuned.json'), 'utf8')) : {};

const rigs = {}, moves = {};
for (const id of Object.keys(ledger)) {
  const card = cards[id], kind = tuned[id]?.kind ?? kinds[card.archetype];
  const options = kind === 'quad' ? { tail: true, head: [.45, .85] } : {};
  if (plinth.includes(id)) options.drop_low = { flarrow: .6, bastior: .45 }[id] ?? .3;
  const fused = { noxlet: .19, hushwing: .125, glintor: .17, beamish: .33, scoriax: .125, ondeel: .1 }[id];
  if (fused) options.cut_low = fused;
  rigs[id] = [kind, tuned[id]?.height ?? height[card.rarity], { ...options, ...tuned[id]?.options }];
  const quick = card.cost <= 2, heavy = card.cost >= 4;
  const pace = Number(Math.max(.7, 1.5 - card.cost * .13).toFixed(2));
  const base = {
    biped: { reach: .34, leap: heavy ? .10 : .16, profile: heavy ? 'ram' : 'jab' },
    quad: { reach: quick ? .40 : .34, leap: quick ? .26 : .14, profile: quick ? 'dash' : 'ram', limb: .5 },
    floater: { reach: .32, leap: .30, profile: quick ? 'dive' : 'sweep', hover: .15 },
    serpent: { reach: .34, leap: .12, profile: 'sweep' },
    swimmer: { reach: .36, leap: .22, profile: 'dash', hover: .12 },
    rooted: { reach: .31, leap: .06, profile: 'ram' },
  }[card.archetype];
  moves[id] = { hue: Number.parseInt(factions[card.faction].color.slice(1), 16), ...base, scale: size[card.rarity], pace, ...tuned[id]?.move };
}
writeFileSync(join(root, 'tools/wave2-rig.json'), JSON.stringify(rigs, null, 1));
const line = ([id, m]) => `  ${id}: { hue:0x${m.hue.toString(16).padStart(6, '0')}, reach:${m.reach}, leap:${m.leap}, profile:'${m.profile}', scale:${m.scale}, pace:${m.pace}${m.hover ? `, hover:${m.hover}` : ''}${m.limb ? `, limb:${m.limb}` : ''} },`;
writeFileSync(join(root, 'roster-wave2.mjs'), `// Written by tools/wave2-setup.mjs. Battle profiles for the wave-2 legends; tune in tools/wave2-tuned.json.\nexport const wave2 = {\n${Object.entries(moves).map(line).join('\n')}\n};\n`);
console.log(Object.keys(rigs).length, 'legends');
