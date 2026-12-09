// The first four crossings keep their original blocking. The rest are staged
// against the same card plane with a path, silhouette cue and landing pose per creature.
export const entryProfiles = {
  ombi:   { seconds:2.37, pattern:0, stride:.10, sway:.34, reach:1.23, crossing:.30 },
  tuffel: { seconds:2.37, pattern:0, stride:.055, sway:.14, reach:1.23, crossing:.30 },
  skifer: { seconds:2.48, pattern:1, stride:.027, sway:.11, reach:1.07, crossing:.32 },
  mossum: { seconds:2.40, pattern:2, stride:.158, sway:.43, reach:1.02, crossing:.29 },
  askefroe: {
    seconds:2.35, pattern:3, stride:.21, sway:.28, reach:.89, crossing:.28,
    motion:'hop', beats:5, head:.31, limbs:.50, crouch:.13, bank:.22,
    accent:0xffae51, echo:0xe64a24, trail:.12,
  },
  revling: {
    seconds:2.41, pattern:4, stride:.085, sway:-.52, reach:.96, crossing:.27,
    motion:'swim', beats:2, head:.12, limbs:.54, crouch:.055, bank:.37,
    accent:0x9dffee, echo:0x26a6e2, trail:.25,
  },
  plumm: {
    seconds:2.48, pattern:5, stride:.12, sway:.74, reach:.88, crossing:.32,
    motion:'unfurl', beats:2, head:.21, limbs:.65, crouch:.11, bank:-.47,
    accent:0xd9a5ff, echo:0x8651f5, trail:.27,
  },
  bulo: {
    seconds:2.53, pattern:6, stride:.071, sway:-.27, reach:.93, crossing:.30,
    motion:'roll', beats:2, head:.23, limbs:.70, crouch:.12, bank:1.32,
    accent:0x9ceeff, echo:0x25a3db, trail:.25,
  },
  olumo: {
    seconds:2.45, pattern:7, stride:.19, sway:.35, reach:.96, crossing:.27,
    motion:'glide', beats:3, head:.20, limbs:.89, crouch:.075, bank:.41,
    accent:0xffe691, echo:0xf9a437, trail:.52,
  },
  agerly: {
    seconds:2.57, pattern:8, stride:.047, sway:-.28, reach:.83, crossing:.33,
    motion:'root', beats:2, head:.35, limbs:.67, crouch:.32, bank:-.13,
    accent:0xc9f587, echo:0x65b866, trail:.045,
  },
  vexara: {
    seconds:2.47, pattern:9, stride:.065, sway:.61, reach:.89, crossing:.29,
    motion:'veil', beats:2, head:.19, limbs:.81, crouch:.14, bank:.59,
    accent:0xc9b9ff, echo:0x6a68e8, trail:.33,
  },
  kazrith: {
    seconds:2.65, pattern:10, stride:.054, sway:-.33, reach:1.15, crossing:.31,
    motion:'stomp', beats:2, head:.27, limbs:1.02, crouch:.21, bank:-.21,
    accent:0xffab57, echo:0xf14c24, trail:.10,
  },
};

// Every other legend steps out of its card in its element's own manner. The numbers start from the hand-staged
// entrances above and are varied by the legend's name, so no two walk on in quite the same way.
const manners = {
  hop:    { seconds:2.35, stride:.21,  sway:.28,  reach:.89,  crossing:.28, beats:5, head:.31, limbs:.50,  crouch:.13,  bank:.22,  trail:.12 },
  swim:   { seconds:2.41, stride:.085, sway:-.52, reach:.96,  crossing:.27, beats:2, head:.12, limbs:.54,  crouch:.055, bank:.37,  trail:.25 },
  unfurl: { seconds:2.48, stride:.12,  sway:.74,  reach:.88,  crossing:.32, beats:2, head:.21, limbs:.65,  crouch:.11,  bank:-.47, trail:.27 },
  roll:   { seconds:2.53, stride:.071, sway:-.27, reach:.93,  crossing:.30, beats:2, head:.23, limbs:.70,  crouch:.12,  bank:.62,  trail:.25 },
  glide:  { seconds:2.45, stride:.19,  sway:.35,  reach:.96,  crossing:.27, beats:3, head:.20, limbs:.89,  crouch:.075, bank:.41,  trail:.52 },
  root:   { seconds:2.57, stride:.047, sway:-.28, reach:.83,  crossing:.33, beats:2, head:.35, limbs:.67,  crouch:.32,  bank:-.13, trail:.045 },
  veil:   { seconds:2.47, stride:.065, sway:.61,  reach:.89,  crossing:.29, beats:2, head:.19, limbs:.81,  crouch:.14,  bank:.59,  trail:.33 },
  stomp:  { seconds:2.65, stride:.054, sway:-.33, reach:1.15, crossing:.31, beats:2, head:.27, limbs:1.02, crouch:.21,  bank:-.21, trail:.10 },
};
// [light legends, heavy legends], the card-gate patterns they open, and the two colours of their trail.
const elements = {
  ember:   { motion:['hop','stomp'],   pattern:[3,10], accent:0xffae51, echo:0xe64a24 },
  tide:    { motion:['swim','roll'],   pattern:[4,6],  accent:0x9dffee, echo:0x26a6e2 },
  grove:   { motion:['unfurl','root'], pattern:[2,8],  accent:0xc9f587, echo:0x65b866 },
  veil:    { motion:['veil','unfurl'], pattern:[9,5],  accent:0xd9a5ff, echo:0x8651f5 },
  bastion: { motion:['roll','stomp'],  pattern:[1,6],  accent:0xd6e9ff, echo:0x6f9bc4 },
  lumen:   { motion:['glide','hop'],   pattern:[7,3],  accent:0xffe691, echo:0xf9a437 },
};
function seeded(id) {
  let seed = 2166136261;
  for (const letter of id) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619) >>> 0;
  return () => { seed = Math.imul(seed ^ (seed >>> 15), 2246822507) >>> 0; seed = Math.imul(seed ^ (seed >>> 13), 3266489909) >>> 0; return ((seed ^= seed >>> 16) >>> 0) / 4294967296; };
}
for (const [id, card] of Object.entries(globalThis.Animyth?.cards ?? {})) {
  const element = elements[card.faction];
  if (entryProfiles[id] || !element) continue;
  const random = seeded(id), heavy = card.cost >= 4 ? 1 : 0, motion = element.motion[heavy], base = manners[motion];
  const vary = (value, by = .14) => +(value * (1 + (random() * 2 - 1) * by)).toFixed(3);
  const side = random() < .5 ? -1 : 1;
  entryProfiles[id] = {
    // `auto` marks a generated entrance: the legend keeps its own strike from roster-moves.
    auto: true, motion, pattern: element.pattern[heavy], beats: base.beats,
    seconds: +(base.seconds + (heavy ? .08 : -.06) + (random() - .5) * .1).toFixed(2),
    stride: vary(base.stride), sway: vary(Math.abs(base.sway)) * side, reach: vary(base.reach, .07), crossing: vary(base.crossing, .06),
    head: vary(base.head), limbs: vary(base.limbs), crouch: vary(base.crouch), bank: vary(Math.abs(base.bank)) * side, trail: vary(base.trail),
    accent: element.accent, echo: element.echo,
  };
}

export function entrancePose(profile, progress, facing) {
  const phase = progress * Math.PI;
  const envelope = Math.sin(phase);
  const reach = Math.sin(Math.min(1,progress * 1.65) * Math.PI);
  const rhythm = Math.sin(phase * profile.beats) * envelope;
  const fold = reach * profile.crouch;
  const open = envelope * profile.limbs;
  return { fold, open, rhythm, turn:profile.bank * facing * reach, head:reach * profile.head };
}
