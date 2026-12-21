// House rivals are fixed game characters, never player accounts. Each five consecutive
// seats start in different leagues, so reducing the pool doesn't remove one league first.
// These are the game's existing ready portraits. No player look or saved deck is read.
const portraits = [
  'brown-puffs-black-ember-ombi', 'olive-long-blue-tide-rillik', 'tan-curly-chestnut-grove-mossum',
  'beige-long-silver-veil-rillik', 'olive-short-brown-bastion-mossum', 'tan-ponytail-blond-lumen-ombi',
  'beige-short-copper-ember-ombi', 'ebony-short-black-tide-rillik', 'ebony-braids-black-grove-mossum',
  'brown-curly-rose-veil-mossum', 'porcelain-braids-blond-bastion-ombi', 'brown-scarf-black-lumen-rillik',
  'tan-braids-brown-ember-rillik', 'porcelain-ponytail-blond-tide-mossum', 'porcelain-bun-copper-grove-ombi',
  'olive-scarf-black-veil-ombi', 'ebony-bun-silver-bastion-rillik', 'beige-curly-chestnut-lumen-mossum',
];

// Each style has an Energy curve, a set of synergies, preferred gifts and a tempo.
// A style affects decisions as well as which cards are in the deck.
const styles = {
  rush: { costs: [1,1,1,2,2,2,2,3,3,3,4,5], abilities: ['ambush','kindle','charge','strike'],
    build: ['kindle','kin','tiebreaker'], calls: ['twin','crest'], pace: 0 },
  anchor: { costs: [1,1,2,2,2,3,3,3,4,4,5,6], abilities: ['mur','fortify','bulwark','rod','bloom'],
    build: ['warded','mender','stand'], calls: ['guard','restore'], pace: 420 },
  trickster: { costs: [1,1,2,2,2,2,3,3,4,4,4,5], abilities: ['boelge','maske','chill','strike','drain'],
    build: ['scout','vanguard','encore'], calls: ['gale','twin'], pace: 720 },
  awaken: { costs: [1,1,2,2,2,2,3,3,3,4,4,5], abilities: ['echo','tempo','frostbite','gnist','gloedeboelge'],
    build: ['caller','wakeful','crowned'], calls: ['restore','guard'], pace: 230 },
  reserve: { costs: [1,1,2,2,2,3,3,4,4,5,5,6], abilities: ['kindle','stjernekort','storm','crash','hush'],
    build: ['scout','steadfast','rally'], calls: ['gale','guard'], pace: 980 },
  banner: { costs: [1,1,1,2,2,2,3,3,4,4,5,5], abilities: ['rally','bolster','inspire','lastlight','heling'],
    build: ['bold','kin','crowned'], calls: ['crest','twin'], pace: 510 },
};

// Only information a player could see. Even a simulation that draws a card cannot
// inspect the next card in either deck. No unrevealed trait, history or pending plan.
function visible(state, side) {
  const { round, rounds, firstPriority, outcome, openLanes, place, bridges, overtime } = state;
  return { round, rounds, firstPriority, outcome, openLanes, place, bridges, overtime, history: [],
    ...(state.wayHome === true && { wayHome: true }),
    traits: state.traits.map(trait => trait && trait.round <= round ? trait : null),
    sides: state.sides.map((player, seat) => {
      const { board, energy, gifts, realm, points, wakes, played, kin, woke, crest } = player;
      return { board, energy, gifts, realm, points, wakes, played, kin, woke, crest, deck: [],
        ...(state.wayHome === true && { traces: player.traces ?? [], bonusEnergy: player.bonusEnergy ?? 0 }),
        ...(bridges && seat === side && { discount: player.discount, peek: player.peek }),
        hand: seat === side ? player.hand : [], call: seat === side ? player.call : null, called: player.called };
    }) };
}

export function createOpponents({ cards, playable, battle, factions, gifts, calls, seeded, starters }) {
  const starter = new Set(starters);
  const byCost = Map.groupBy(playable, id => cards[id].cost);
  const appearances = new Map(), slots = [gifts.dawn, gifts.heart, gifts.dusk];
  function makeProfile(index) {
    const skill = index % 5, row = Math.floor(index / 5);
    const portrait = portraits[index % portraits.length], [, , , realm, companion] = portrait.split('-');
    const style = Object.keys(styles)[(skill + row + Math.floor(row / 6)) % 6], habits = styles[style];
    const random = seeded(Math.imul(index + 1, 0x9e3779b9));
    const pick = list => list[Math.floor(random() * list.length)];
    const support = pick(Object.keys(factions).filter(f => f !== realm));
    // One of each cost in the home realm, the companion in their portrait, and a
    // supporting cast biased toward the style. Newer rivals lean on starter cards.
    // The small novelty bonus also gives less common legends a chance in the roster.
    const deck = [companion], costs = [...habits.costs];
    const counts = { [cards[companion].faction]: 1 };
    costs.splice(costs.indexOf(cards[companion].cost), 1);
    const home = new Set(cards[companion].faction === realm ? [cards[companion].cost] : []);
    for (const cost of costs) {
      const pool = byCost.get(cost).filter(id => !deck.includes(id)
        && (cards[id].faction === realm || (counts[cards[id].faction] ?? 0) < 4));
      const score = id => {
        const { faction, ability } = cards[id];
        const bias = faction === realm && !home.has(cost) ? 10 : faction === support ? 1 : 0;
        return bias + 2.5 / (1 + (appearances.get(id) ?? 0)) + Number(habits.abilities.includes(ability?.id)) * 1.2
          + Number(starter.has(id)) * (4 - skill) * 0.5 + random() * 2;
      };
      const [[choice]] = pool.map(id => [id, score(id)]).sort((a, b) => b[1] - a[1]);
      deck.push(choice);
      counts[cards[choice].faction] = (counts[cards[choice].faction] ?? 0) + 1;
      if (cards[choice].faction === realm) home.add(cost);
    }
    for (const id of deck) appearances.set(id, (appearances.get(id) ?? 0) + 1);
    // At 18 portraits × 5 leagues the combinations would start to repeat.
    const outfit = index >= portraits.length * 5 ? 'wavecrest' : [null, support, 'dragonscale', 'stormfeather', 'starborn'][skill];
    // Veterans build around their own realm and the final two turns more often.
    const build = habits.build.map((gift, i) => {
      if (random() < skill * 0.15) return pick([['bold','caller','kindle'], ['kin','mender'], ['crowned','tiebreaker']][i]);
      return random() < 0.72 ? gift : pick(Object.keys(slots[i]));
    });
    const call = pick(habits.calls.filter(id => calls[id] && (skill > 0 || !calls[id].chapter)));
    const tierProgress = (row * 7 + skill * 3) % 20;
    return { id: 'ai:' + String(index).padStart(2, '0'), skill, style, realm, deck, build, call,
      name0: index % 24, name1: (index * 7 + Math.floor(index / 24) * 5 + 2) % 24,
      look: outfit ? portrait + '-o-' + outfit : portrait,
      points: skill * 300 + tierProgress * 15, rating: 1280 + skill * 100 + tierProgress * 4 };
  }
  const roster = Array.from({ length: 100 }, (_, i) => makeProfile(i));

  // The match toss is fixed at deal time. Retrying or reloading a turn cannot
  // change the opponent's choice or push its deadline further into the future.
  function draw(state, side, profile) {
    const seat = Number(profile.id.slice(3));
    return seeded(state.toss ^ Math.imul(1 + seat + 100 * side + 200 * state.round, 0x9e3779b9));
  }
  function thinkMs(state, side, profile) {
    const random = draw(state, side, profile);
    const occupied = state.sides[side].board.filter(row => row.length).length;
    return 1800 + styles[profile.style].pace + 190 * occupied + Math.floor(random() * 1700 + random() * 900);
  }

  function plan(state, side, profile) {
    const { skill, style } = profile, random = draw(state, side, profile);
    const seen = visible(state, side), me = seen.sides[side], foe = seen.sides[1 - side];
    const remaining = seen.overtime ? 0 : seen.rounds - seen.round, noise = [4, 2.25, 1.2, 0.55, 0.25][skill];
    const move = { plays: [], wake: null };
    // Reuse the server's own clash, score, Wake and Call resolution. Stop before
    // the next round starts. Stronger rivals favour the actual score over style,
    // especially near the end. No profile gets extra power, energy or draws.
    function evaluate(candidate) {
      const plans = side === 0 ? [candidate, {}] : [{}, candidate];
      const after = battle.resolveRound(seen, plans, false, false).state;
      function value(seat) {
        const team = after.sides[seat];
        let score = team.points * (1.45 + 0.35 * skill + (remaining ? 0 : 2));
        for (const [lane, units] of team.board.entries()) {
          if (!units.length) continue;
          const power = battle.lanePower(after, seat, lane);
          const health = units.reduce((sum, unit) => sum + unit.life, 0);
          score += remaining ? power * 0.55 + health * (style === 'anchor' ? 0.35 : 0.18) : power * 0.18;
          if (style === 'rush') score += 1.15;
          if (style === 'banner' && units.length === 2) score += 1.1;
        }
        return score;
      }
      let total = value(side) - value(1 - side);
      if (seen.overtime && after.outcome) total += (side === 0 ? 1 : -1) * after.outcome * 30;
      for (const { id, lane } of candidate.plays) {
        if (style === 'trickster' && foe.board[lane].length) total += 0.85;
        if (style === 'reserve') total += cards[id].cost * 0.25;
      }
      if (candidate.wake) total -= remaining * (style === 'awaken' ? 0 : 0.24);
      if (candidate.call != null) total -= remaining * (style === 'reserve' ? 0.85 : 0.5);
      return total;
    }

    // A bounded greedy search, never an exhaustive enumeration of all permutations.
    // Compare each alternative to the current plan; don't spend a resource to no effect.
    let best = evaluate(move);
    function improve(candidates) {
      let chosen, high = -Infinity;
      for (const candidate of candidates) {
        const score = evaluate(candidate);
        if (score <= best) continue;
        const preference = score + random() * noise;
        if (preference > high) { chosen = { score, candidate }; high = preference; }
      }
      if (!chosen) return false;
      best = chosen.score;
      Object.assign(move, chosen.candidate);
      return true;
    }
    const lanes = me.board.map((_, i) => i);
    // Swashle may swap only two fronts already in play when the round started.
    function placements(id, lane) {
      const play = { id, lane };
      if (seen.wayHome && battle.canCover(seen, side, lane)) {
        return [play, { ...play, cover: true }, ...battle.destinations(seen, side, play).map(destination => ({ ...play, destination }))];
      }
      return seen.bridges ? [play, ...battle.destinations(seen, side, play).map(destination => ({ ...play, destination }))] : [play];
    }
    for (;;) {
      const draft = move.plays.length ? battle.preview(seen, side, move.plays) : seen;
      const next = [];
      for (const id of draft.sides[side].hand) for (const lane of lanes) {
        if (battle.canPlay(draft, side, id, lane)) {
          for (const play of placements(id, lane)) {
            next.push({ ...move, plays: [...move.plays, play] });
            if (seen.wayHome) for (let i=move.plays.length-1; i>=0 && move.plays[i].lane!==lane; i--) {
              next.push({ ...move, plays: move.plays.toSpliced(i, 0, play) });
            }
          }
        }
      }
      if (!improve(next)) break;
    }
    improve(me.board.flat().filter(unit => battle.canWake(seen, side, unit.id)).map(unit => ({ ...move, wake: unit.id })));
    improve(lanes.filter(lane => battle.canCall(seen, side, lane)).map(call => ({ ...move, call })));
    // Experienced rivals recheck placements once their Call and Awakening are known.
    // A bridge rescued by Guard might now free up a defender to score elsewhere.
    // Only the highest tier also tests replacing a play with another affordable card.
    if (skill >= 3) for (const [index, play] of move.plays.entries()) {
      const others = move.plays.filter((_, i) => i !== index);
      const draft = battle.preview(seen, side, others), alternatives = [];
      function consider(id, lane) {
        if (battle.canPlay(draft, side, id, lane)) {
          for (const choice of placements(id, lane)) alternatives.push({ ...move, plays: move.plays.with(index, choice) });
        }
      }
      for (const lane of lanes) if (lane !== play.lane) consider(play.id, lane);
      if (skill === 4) for (const id of draft.sides[side].hand) if (id !== play.id) consider(id, play.lane);
      improve(alternatives);
    }
    return move;
  }
  return { roster, plan, thinkMs };
}
