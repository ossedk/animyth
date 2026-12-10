// How much does each Awakener gift shift a match? Usage: node tools/gift-sim.cjs [matches per gift]
// The same deck on both sides, both played by the strong computer player; only one side has the gift.
// The number is the change in win margin in percentage points. All gifts should land within a few points of each other.
const path = require('node:path'), root = path.join(__dirname, '..');
require(root + '/cards.js'); require(root + '/battle.js');
const { battle, gifts, calls, starterDeck, keepers, cards } = Animyth;
function rng(seed) { let v = seed; return () => ((v = (v * 1664525 + 1013904223) % 4294967296) / 4294967296); }
const decks = [starterDeck, keepers[2].deck, keepers[4 % keepers.length].deck];
function play(i, build, call = null) {
  const deck = decks[i % decks.length];
  let s = battle.createMatch(i, { random: rng(1000 + i), deck, foe: deck, keeper: 3 % keepers.length, gifts: [build, []], calls: [call, null], realms: [cards[deck[0]].faction, null] });
  for (let guard = 0; s.outcome === null && guard < 12; guard++) s = battle.resolveRound(s, [battle.choosePlan(s, 0), battle.choosePlan(s, 1)], false).state;
  return s.outcome;
}
const N = Number(process.argv[2] ?? 600), only = process.argv.slice(3);
const margin = (build, call) => { let m = 0; for (let i = 0; i < N; i++) m += play(i, build, call); return m / N * 100; };
const base = margin([]), rows = [];
for (const [slot, set] of Object.entries(gifts)) for (const id of Object.keys(set)) if (!only.length || only.includes(id)) rows.push([slot, id, margin([id]) - base]);
if (require.main === module) for (const [slot, id, edge] of rows) console.log(slot.padEnd(6), id.padEnd(11), (edge >= 0 ? '+' : '') + edge.toFixed(1));
const callRows = only.length && !only.some(id => calls[id]) ? [] : Object.keys(calls).filter(id => !only.length || only.includes(id)).map(id => ['call', id, margin([], id) - base]);
if (require.main === module) for (const [slot, id, edge] of callRows) console.log(slot.padEnd(6), id.padEnd(11), (edge >= 0 ? '+' : '') + edge.toFixed(1));
const edges = rows.map(row => row[2]);
if (require.main === module && edges.length) console.log('spread', (Math.max(...edges) - Math.min(...edges)).toFixed(1));
module.exports = { rows, callRows };
