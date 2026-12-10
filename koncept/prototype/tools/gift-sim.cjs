const root = process.argv[2];
require(root + '/cards.js'); require(root + '/battle.js');
const { battle, gifts, starterDeck, keepers } = Animyth;
function rng(seed) { let v = seed; return () => ((v = (v * 1664525 + 1013904223) % 4294967296) / 4294967296); }
function play(i, g0, g1) {
  let s = battle.createMatch(i, { random: rng(1000 + i), deck: starterDeck, foe: starterDeck, keeper: 3 % keepers.length, gifts: [g0, g1], realms: ['ember', 'ember'] });
  for (let guard = 0; s.outcome === null && guard < 12; guard++) s = battle.resolveRound(s, [battle.choosePlan(s, 0), battle.choosePlan(s, 1)], false).state;
  return s.outcome;
}
const N = 600, rows = [];
const base = (() => { let w = 0, l = 0; for (let i = 0; i < N; i++) { const o = play(i, [], []); if (o > 0) w++; else if (o < 0) l++; } return { w, l }; })();
console.log('no gifts: win', (base.w / N * 100).toFixed(1), 'loss', (base.l / N * 100).toFixed(1));
for (const [slot, set] of Object.entries(gifts)) for (const id of Object.keys(set)) {
  let w = 0, l = 0;
  for (let i = 0; i < N; i++) { const o = play(i, [id], []); if (o > 0) w++; else if (o < 0) l++; }
  rows.push([slot, id, ((w - l) / N * 100) - ((base.w - base.l) / N * 100)]);
}
rows.sort((a, b) => b[2] - a[2]);
for (const [slot, id, edge] of rows) console.log(slot.padEnd(6), id.padEnd(11), (edge >= 0 ? '+' : '') + edge.toFixed(1));
