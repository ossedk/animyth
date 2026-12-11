// How hard is each Warden for two players? Usage: node tools/coop-sim.mjs [matches per Warden]
// Three pairs: two strong computer players, two children who spread their cards out, and two who pile into one lane.
import { createRequire } from 'node:module';
import { coopRules, WARDENS } from './rival-coop.mjs';
const require = createRequire(import.meta.url);
require('../cards.js'); require('../battle.js');
const { battle, cards, playable, factions, starterDeck, keepers } = globalThis.Animyth;
// COOP_E, COOP_D and COOP_O try other numbers for the Warden's energy, draws and opening hand.
const env = name => process.env[name] === undefined ? undefined : Number(process.env[name]);
const rules = coopRules({ battle, cards, playable, factions, tune: { energy: env('COOP_E'), draws: env('COOP_D'), opening: env('COOP_O') } });
const seeded = seed => { let value = seed >>> 0; return () => ((value = (value * 1664525 + 1013904223) % 4294967296) / 4294967296); };
const N = Number(process.argv[2] ?? 150);
const HOME = [0, 2];
const spread = (view, who) => {
  const plan = { plays: [], wake: null }, hand = [...view.sides[0].hand].sort((a, b) => cards[b].cost - cards[a].cost || cards[b].power - cards[a].power);
  for (const id of hand) {
    const draft = battle.preview(view, 0, plan.plays), lanes = [HOME[who], 1].filter(lane => battle.canPlay(draft, 0, id, lane) && rules.fits(view, who, [...plan.plays, { id, lane }]));
    if (!lanes.length) continue;
    const score = lane => { const gap = battle.lanePower(draft, 0, lane) - battle.lanePower(draft, 1, lane), after = gap + cards[id].power; return after > 0 && gap <= 0 ? 3 : after > 0 ? 1 : after === 0 ? 2 : -Math.abs(after) / 10; };
    plan.plays.push({ id, lane: lanes.sort((a, b) => score(b) - score(a))[0] });
  }
  if (view.round >= 3) { const unit = view.sides[0].board.flat().find(unit => battle.canWake(view, 0, unit.id)); if (unit) plan.wake = unit.id; }
  return plan;
};
const pile = (view, who) => {
  const plan = { plays: [], wake: null }, hand = [...view.sides[0].hand].sort((a, b) => cards[b].cost - cards[a].cost);
  for (const id of hand) { const draft = battle.preview(view, 0, plan.plays), lane = [1, HOME[who]].find(lane => battle.canPlay(draft, 0, id, lane) && rules.fits(view, who, [...plan.plays, { id, lane }])); if (lane !== undefined) plan.plays.push({ id, lane }); }
  return plan;
};
// A first-time player: one card a round, on the first bridge that takes it.
const one = (view, who) => { const id = view.sides[0].hand.find(card => [HOME[who], 1].some(lane => battle.canPlay(view, 0, card, lane))); return { plays: id ? [{ id, lane: [HOME[who], 1].find(lane => battle.canPlay(view, 0, id, lane)) }] : [], wake: null }; };
const pairs = { ai: null, spread, pile, one };
const decks = [starterDeck, keepers[2].deck, playable.filter(id => !starterDeck.includes(id) && cards[id].rarity !== 'legendary').slice(0, 12)];
for (const realm of Object.keys(WARDENS)) {
  const row = { realm };
  for (const [name, policy] of Object.entries(pairs)) {
    let wins = 0, points = 0;
    for (let i = 0; i < N; i += 1) {
      let { state, coop } = rules.create({ decks: [decks[i % 3], decks[(i + 1) % 3]], realm, random: seeded(77 + i * 13), index: i });
      for (let guard = 0; state.outcome === null && guard < 12; guard += 1) {
        const plans = [0, 1].map(who => policy ? policy(rules.own(state, coop, who), who) : rules.choose(state, coop, who));
        const round = rules.resolve(state, coop, plans);
        state = round.state; coop = round.coop;
      }
      wins += state.outcome === 1; points += state.sides[0].points - state.sides[1].points;
    }
    row[name] = Math.round(wins / N * 100); row[name + 'Gap'] = Math.round(points / N);
  }
  console.log(JSON.stringify(row));
}
