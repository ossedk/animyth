// Co-op against a Warden: two friends on one side of the bridges, the computer's Warden on the other.
// The battle engine knows two sides and nothing more, so the team is one side to it. Everything that makes it two
// players is kept here, beside the match, and is plain data:
//   - each player has their own hand, their own cards left in the deck, the round's full energy, and one Awakening;
//   - each holds a bridge of their own (the host the west one, the guest the east one) and they share the middle
//     bridge, one place each, so two plans made at the same time can never want the same place;
//   - a draw is shared: when the engine draws for the team, both players draw that many from their own cards;
//   - the Warden's side gets half as much energy again and one more card a round, because it faces two.
// New rooms offer two complete, complementary loan decks. Neither changes either collection.
export const LOANS = {
  shield: ['pebblo', 'spriggle', 'cobbit', 'mossum', 'skifer', 'bulwink', 'tuffel', 'briarback', 'ironhide', 'agerly', 'wardstone', 'oldbough'],
  spark: ['ombi', 'cindrel', 'pipple', 'rillik', 'flarrow', 'revling', 'ashwing', 'tindertusk', 'swashle', 'pyrelisk', 'surgefin', 'embermane'],
};
// Nothing here is random on its own: the same decks, realm and seed always make the same match.

// The six Wardens, as the campaign fights them: the legend, the rule it bends, and the traits of its bridges.
export const WARDENS = {
  ember: { boss: 'kazrith', rule: null, traits: ['ashfall', 'highground', 'smallfolk'] },
  grove: { boss: 'cindervale', rule: 'regrow', traits: ['spring', 'kinship', 'giants'] },
  bastion: { boss: 'aegisaur', rule: 'gate', traits: ['highground', 'crown', 'lonewolf'] },
  lumen: { boss: 'prismane', rule: 'noon', traits: ['echo', 'crown', 'smallfolk'] },
  veil: { boss: 'lunessa', rule: 'shadow', traits: ['lonewolf', 'echo', 'ashfall'] },
  tide: { boss: 'bulo', rule: 'tide', traits: ['spring', 'smallfolk', 'crown'] },
};
// How much the Warden's side gets for facing two: its energy is multiplied (and rounded), it draws more cards a
// round, and it may open with a bigger hand. Measured with tools/coop-sim.mjs over 60 matches a Warden: with these
// numbers two players who spread their cards out win 42 to 82 in a hundred, and two strong computer players 57 to 95.
export const WARDEN_ENERGY = 1.5, WARDEN_DRAWS = 1, WARDEN_OPENING = 0;
// The bridge each player holds alone, and the one they share.
export const HOME = [0, 2], SHARED = 1;
const pass = () => ({ plays: [], wake: null });

export function coopRules({ battle, cards, playable, factions, tune = {} }) {
  // Co-op has a shared middle bridge and keeps its original rules and pool.
  playable = playable.filter(id => cards[id].wave === 1);
  const ENERGY = tune.energy ?? WARDEN_ENERGY, DRAWS = tune.draws ?? WARDEN_DRAWS, OPENING = tune.opening ?? WARDEN_OPENING;
  const bosses = Object.values(WARDENS).map(warden => warden.boss);
  const cheapFirst = (a, b) => cards[a].cost - cards[b].cost;
  const ofRealm = realm => playable.filter(id => cards[id].faction === realm);
  // The Warden's following, the same way the campaign builds it, and long enough for a side that draws twice.
  function wardenDeck(realm) {
    const own = ofRealm(realm).filter(id => id !== WARDENS[realm].boss);
    const next = ofRealm(factions[realm].beats).filter(id => !bosses.includes(id)).sort(cheapFirst);
    const rest = playable.filter(id => !own.includes(id) && !next.includes(id) && !bosses.includes(id)).sort(cheapFirst);
    return [...own, ...next, ...rest].slice(0, 16);
  }
  // Only for the old unmarked client pair and the original simulator. Reviewed loan decks bypass this.
  const rank = { common: 0, rare: 1, epic: 2, legendary: 3 };
  function withoutTwins(host, guest, owned = []) {
    const taken = new Set([...host, ...guest]), lent = [];
    const deck = guest.map(id => {
      if (!host.includes(id)) return id;
      const fits = other => !taken.has(other) && !bosses.includes(other) && (rank[cards[other].rarity] ?? 0) <= (rank[cards[id].rarity] ?? 0);
      const near = list => list.filter(fits).sort((a, b) => Math.abs(cards[a].cost - cards[id].cost) - Math.abs(cards[b].cost - cards[id].cost) || (a < b ? -1 : 1))[0];
      const mine = near(owned.filter(other => playable.includes(other))), other = mine ?? near(playable.filter(pick => cards[pick].faction === cards[id].faction)) ?? near(playable);
      if (!other) return id;
      taken.add(other); lent.push({ from: id, to: other, own: Boolean(mine) });
      return other;
    });
    return { deck, lent };
  }

  // A new co-op match. `decks` are the host's and the guest's, `random` a seeded generator.
  function create({ decks, owned = [], realm, random, index = 0, roles = null }) {
    if (decks.some(deck => deck.some(id => !playable.includes(id)))) throw new Error('Unsupported co-op deck');
    const warden = WARDENS[realm];
    if (!warden) throw new Error('No such Warden.');
    if (roles && (roles.length !== 2 || roles[0] === roles[1] ||
      roles.some((key, side) => !Object.hasOwn(LOANS, key) || [...decks[side]].sort().join() !== [...LOANS[key]].sort().join()) ||
      new Set(decks.flat()).size !== 24)) throw new Error('Unconfirmed team decks');
    const { deck: guest, lent } = roles ? { deck: decks[1], lent: [] } : withoutTwins(decks[0], decks[1], owned);
    // Each player's cards are shuffled and dealt by the engine's own rule (two playable cards in the first four).
    const orders = roles ? decks : [decks[0], guest].map(deck => { const dealt = battle.createMatch(0, { deck, random, gifts: [[], []] }).sides[0]; return [...dealt.hand, ...dealt.deck]; });
    const state = battle.createMatch(index, {
      deck: [...decks[0], ...guest], order: [...orders[0]], foe: wardenDeck(realm), random, keeper: 1, place: realm,
      boss: warden.rule ? { id: warden.boss, rule: warden.rule } : warden.boss, traits: warden.traits,
      gifts: [[], []], calls: [null, null], realms: [null, realm], foeName: cards[warden.boss].name,
    });
    const hands = orders.map(order => order.slice(0, 4)), rest = orders.map(order => order.slice(4)), deck = [], tags = [];
    // The team's deck is the two decks laid card for card, each card still knowing whose it is.
    for (let at = 0; at < Math.max(rest[0].length, rest[1].length); at += 1) for (const who of [0, 1]) if (rest[who][at]) { deck.push(rest[who][at]); tags.push(who); }
    const [team, foe] = state.sides;
    team.deck = deck; team.hand = [...hands[0], ...hands[1]];
    for (let more = 0; more < OPENING; more += 1) { const id = foe.deck.shift(); if (id) foe.hand.push(id); }
    const coop = { realm, hands, tags, wakes: [1, 1], energy: team.energy, lent, roles, first: index % 2 };
    team.energy = coop.energy * 2; foe.energy = Math.round(foe.energy * ENERGY);
    return { state, coop };
  }
  // Who lays their cards first this round. It swaps every round.
  const lead = (state, coop) => (state.round + coop.first) % 2;
  // The match as one player holds it: their own hand, energy and Awakening on the team's board.
  function own(state, coop, who) {
    const mine = structuredClone(state), team = mine.sides[0];
    team.hand = [...coop.hands[who]]; team.deck = state.sides[0].deck.filter((id, at) => coop.tags[at] === who);
    team.energy = coop.energy; team.wakes = Math.min(team.wakes, coop.wakes[who]); team.call = null;
    // Their own bridge, and the shared one while they have no legend of their own standing there.
    team.lanes = state.sides[0].board[SHARED].some(unit => unit.owner === who) ? [HOME[who]] : [HOME[who], SHARED];
    return mine;
  }
  // The places a player may still fill: their own bridge, and one place on the shared one.
  const held = (state, who) => state.sides[0].board[SHARED].filter(unit => unit.owner === who).length;
  function fits(state, who, plays) {
    let shared = held(state, who);
    return plays.every(play => play.lane === HOME[who] || (play.lane === SHARED && (shared += 1) <= 1));
  }
  // Is this plan one this player may make, on their own?
  function allowed(state, coop, who, plan) {
    if (plan?.call != null || !fits(state, who, plan?.plays ?? [])) return false;
    try { battle.resolveRound(own(state, coop, who), [plan, pass()], false, false); return true; } catch { return false; }
  }
  // The computer's plan for a player who is away: the engine's own choice, made with that player's cards and places only.
  function choose(state, coop, who) {
    const view = own(state, coop, who);
    const plan = battle.choosePlan(view, 0), plays = [];
    for (const play of plan.plays ?? []) if (fits(state, who, [...plays, play])) plays.push(play);
    const mine = { plays, wake: plan.wake ?? null };
    return allowed(state, coop, who, mine) ? mine : pass();
  }

  // The two plans become the team's one. The leader's cards go down first, so on the shared bridge the leader's
  // legend stands in front. One legend is awakened a round: the leader's choice, or the other's if the leader made
  // none; a player whose Awakening had to wait keeps it.
  function merge(state, coop, plans) {
    const first = lead(state, coop), order = [first, 1 - first], plays = [], played = [[], []];
    for (const who of order) for (const play of plans[who]?.plays ?? []) { plays.push({ id: play.id, lane: play.lane }); played[who].push(play.id); }
    const waker = order.find(who => plans[who]?.wake && coop.wakes[who] > 0 && battle.canWake(state, 0, plans[who].wake));
    const kept = order.filter(who => plans[who]?.wake && who !== waker);
    return { plan: { plays, wake: waker === undefined ? null : plans[waker].wake }, played, waker: waker ?? null, kept, first };
  }
  // One round: both players' plans (already allowed, or a pass), and the Warden's own. Returns the next state and
  // the next co-op record, with what the round did to each player. Nothing given to it is changed.
  function resolve(state, coop, plans) {
    const merged = merge(state, coop, plans), foe = battle.choosePlan(state, 1);
    const next = battle.resolveRound(state, [merged.plan, foe], false).state, after = structuredClone(coop), team = next.sides[0];
    for (const who of [0, 1]) for (const id of merged.played[who]) {
      after.hands[who].splice(after.hands[who].indexOf(id), 1);
      // A legend on the board remembers whose it is.
      const stands = battle.locate(team, id);
      if (stands) stands.unit.owner = who;
    }
    // A fallen teammate must still be credited to the right seat on a later reconnect.
    for (const event of next.history.at(-1).events)
      if (event.type==='play' && event.side===0) event.owner=merged.played.findIndex(ids=>ids.includes(event.id));
    if (merged.waker !== null) after.wakes[merged.waker] -= 1;
    // What the engine drew for the team came off the top of the shared deck: each card goes to its owner.
    const drawn = state.sides[0].deck.length - team.deck.length, got = [0, 0];
    for (let at = 0; at < drawn; at += 1) { const who = after.tags[at]; after.hands[who].push(state.sides[0].deck[at]); got[who] += 1; }
    after.tags.splice(0, drawn);
    // A draw is shared: each player draws as many as the team drew, from their own cards.
    for (const who of [0, 1]) while (got[who] < drawn) {
      const at = after.tags.indexOf(who);
      if (at === -1) break;
      after.hands[who].push(team.deck.splice(at, 1)[0]); after.tags.splice(at, 1); got[who] += 1;
    }
    team.hand = [...after.hands[0], ...after.hands[1]];
    if (next.outcome === null) {
      after.energy = team.energy; team.energy = after.energy * 2;
      next.sides[1].energy = Math.round(next.sides[1].energy * ENERGY);
      for (let more = 0; more < DRAWS; more += 1) { const id = next.sides[1].deck.shift(); if (id) next.sides[1].hand.push(id); }
    }
    return { state: next, coop: after, team: merged.plan, foe, played: merged.played, waker: merged.waker, kept: merged.kept, first: merged.first, drew: got };
  }
  return { create, own, allowed, choose, merge, resolve, lead, fits, wardenDeck, withoutTwins };
}
