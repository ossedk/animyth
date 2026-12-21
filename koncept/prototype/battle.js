(() => {
  const { cards, factions, lanes, traits, starterDeck, keepers, calls = {} } = Animyth;
  if (Animyth.wayHomeEnabled && typeof require === 'function') require('./wayhome-effects.js');
  const energyByRound = [2, 3, 4, 5, 6, 7];
  const overtimeEnergy = [6, 7, 7];
  const callPatience = 0.6;
  const wakePatience = 0.2;
  // Later rounds are worth more, so an early lead can be overturned.
  const laneValues = [1, 1, 2, 2, 3, 3];
  const awakenBonus = 2;
  const awakenings = 2;
  const maxLanes = lanes.length;

  function shuffled(list, random) {
    const copy = [...list];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const pick = Math.floor(random() * (index + 1));
      [copy[index], copy[pick]] = [copy[pick], copy[index]];
    }
    return copy;
  }

  // The opening hand always holds at least two cards that can be played in the first two rounds.
  function dealt(deck, random) {
    const order = shuffled(deck, random);
    for (let slot = 0; slot < 4 && order.slice(0, 4).filter(id => cards[id].cost <= 2).length < 2; slot += 1) {
      if (cards[order[slot]].cost <= 2) continue;
      const cheap = order.findIndex((id, index) => index >= 4 && cards[id].cost <= 2);
      if (cheap === -1) break;
      [order[slot], order[cheap]] = [order[cheap], order[slot]];
    }
    return order;
  }

  function createMatch(matchIndex = 0, options = {}) {
    const { deck = starterDeck, keeper = matchIndex % keepers.length, random = Math.random, gentle = false, lesson = false, stage = {} } = options;
    const bridges = options.bridges === true && !lesson && !options.coop;
    const wayHome = bridges && options.wayHome === true && Animyth.wayHomeEnabled === true;
    // A Warden is a card id, or { id, rule } when it bends one rule of the match.
    const boss = options.boss?.id ?? options.boss ?? null;
    const rule = options.boss?.rule ?? null;
    // The lesson is a new player's first battle: one lane, three rounds, no lane traits and no Awakening.
    // Campaign stages open the rules one at a time: fewer lanes, fewer rounds, no Awakening, no lane traits.
    const traitIds = lesson || stage.traits === false ? [] : options.traits ?? shuffled(Object.keys(traits), random).slice(0, maxLanes);
    const foe = (options.foe ?? keepers[keeper].deck).filter(id => id !== boss);
    const reveals = options.traits ? [1, 2, 3] : shuffled([1, 2, 3], random);
    const firstPriority = matchIndex % 2;
    const state = {
      round: 1,
      firstPriority,
      // Fixed when the match is made, so the computer's coin tosses replay the same from the same seed.
      toss: Math.floor(random() * 2147483647),
      // Only a new solo journey opts in. Existing saves and server games keep their old rules.
      ...(options.tactics === true && { tactics: true }),
      ...(options.relay === true && !lesson && !wayHome && { relay: true }),
      ...(bridges && { bridges }),
      ...(wayHome && { wayHome }),
      ...(options.tide && { tide: structuredClone(options.tide) }),
      outcome: null,
      gentle,
      lesson,
      rounds: lesson ? 3 : stage.rounds ?? energyByRound.length,
      openLanes: lesson ? [1] : stage.lanes ?? null,
      boss, rule,
      // The place the battle is fought in, when it bends a rule (see placeRules).
      place: lesson ? null : options.place ?? null,
      // How many cards the Keeper may play in a round, when a campaign step sets it.
      pace: options.pace ?? null,
      keeper,
      history: [],
      traits: traitIds.map((id, lane) => ({ id, round: reveals[lane] })),
      sides: [deck, foe].map((list, side) => {
        const order = side === 0 && options.order ? [...options.order] : dealt(list, random);
        // The second Ember lesson shows a bonus draw while it can still be spent.
        // Never loan an unowned card or alter the opponent's deal.
        if (side === 0 && bridges && options.teachDraw) {
          const owl = order.indexOf('halowl');
          if (owl >= 4) [order[3], order[owl]] = [order[owl], order[3]];
        }
        // Guarantee the announced opening, leaving the rest of the shuffled pack intact.
        if (side === 1 && options.tide) {
          options.tide.opening.forEach(({ id }, slot) => {
            const at = order.indexOf(id);
            if (at >= 0) [order[slot], order[at]] = [order[at], order[slot]];
          });
        }
        // Lessons and gentle first matches are played without gifts.
        const own = lesson || gentle ? [] : options.gifts?.[side] ?? [], has = id => own.includes(id), opening = has('scout') ? 5 : 4;
        return {
          gifts: own, realm: options.realms?.[side] ?? null,
          // The Awakener's Call: one a match, laid on a bridge with the cards (see callNow).
          call: lesson || gentle || !calls[options.calls?.[side]] ? null : options.calls[side], called: false,
          deckName: side === 0 ? 'yourDeck' : options.foeName ?? keepers[keeper].name,
          deck: order.slice(opening),
          hand: order.slice(0, opening),
          energy: energyByRound[0] + Number(has('kindle')),
          bonusEnergy: 0,
          // Both sides get the same Awakenings. Priority swaps every round, so neither side needs evening out.
          wakes: lesson || stage.wakes === 0 ? 0 : awakenings + Number(has('caller')),
          points: 0,
          board: Array.from({ length: maxLanes }, () => []),
        };
      }),
    };
    // A Warden waits on the bridge before the first card is played, tougher than its card.
    if (boss) {
      const unit = makeUnit(boss, state);
      // Hollowed, its fire burns low: less Power than its card, more Health.
      const shape = wardenRules[rule] ?? wardenRules.ember;
      unit.base = Math.min(unit.base, shape.power);
      unit.life += shape.life;
      unit.maxLife += shape.life;
      unit.boss = true;
      state.sides[1].board[1].push(unit);
      refresh(state);
    }
    return state;
  }

  // Each Warden bends one rule. Power caps and extra Health keep the fight long but winnable.
  const wardenRules = {
    ember: { power: 3, life: 3 },
    // Grove: the Warden regrows 2 Health at the start of each round.
    regrow: { power: 2, life: 0 },
    // Bastion: the lane the Warden guards is worth 2 extra points while it stands.
    gate: { power: 2, life: 0 },
    // Lumen: the Warden's side has 1 extra energy every round.
    noon: { power: 3, life: 0 },
    // Veil: the first time the Warden falls it was only its shadow. It returns next round at half Health.
    shadow: { power: 3, life: 0 },
    // Tide: the Warden gains 1 Power at the start of each round.
    tide: { power: 2, life: 2 },
  };
  const wardenOf = state => state.sides[1].board.flat().find(unit => unit.boss) ?? null;

  function priority(state) {
    const first = (state.firstPriority + state.round - 1) % 2;
    return [first, 1 - first];
  }

  function locate(side, id) {
    for (const [lane, slots] of side.board.entries()) {
      const row = slots.findIndex(unit => unit.id === id);
      if (row !== -1) return { lane, row, unit: slots[row] };
    }
    return null;
  }

  function makeUnit(id, state) {
    const card = state.bridges ? Animyth.bridgeCard(id, true) : cards[id];
    return { id, base: card.power, buff: 0, slow: 0, rod: 0, terrain: 0, edge: 0, aura: 0, life: card.life, maxLife: card.life, awake: false,
      ...(state.wayHome === true && { entered: state.round }) };
  }

  const abilityOf = unit => cards[unit.id].ability;
  const abilityFor = (state, id) => state.bridges ? Animyth.bridgeAbilities[id] ?? cards[id].ability : cards[id].ability;
  // The printed cost still determines terrain and gift effects. Special Delivery
  // adjusts only what the owner pays during this one planning turn.
  const cost = (state, sideIndex, id) => state.bridges && state.sides[sideIndex].discount === id
    ? Math.max(1, cards[id].cost - 1) : cards[id].cost;
  // An Awakener's gifts (cards.js). `realm` is the Awakener's own realm, for the gift that favours it.
  const gifted = (side, id) => Boolean(side.gifts?.includes(id));
  const lastRound = state => state.round === (state.rounds ?? energyByRound.length);

  function traitActive(state, lane) {
    const trait = state.traits?.[lane];
    return trait && state.round >= trait.round ? trait.id : null;
  }

  function advantage(id, enemyId) {
    return factions[cards[id].faction].beats === cards[enemyId].faction;
  }

  // Lane traits, element advantage and auras are recomputed from the board, never stored as buffs.
  function refresh(state) {
    for (const [index, side] of state.sides.entries()) {
      const enemy = state.sides[1 - index];
      for (const [lane, units] of side.board.entries()) {
        const trait = traitActive(state, lane);
        const kin = unit => side.board.flat().some(other => other !== unit && cards[other.id].faction === cards[unit.id].faction);
        for (const [row, unit] of units.entries()) {
          const card = cards[unit.id];
          unit.terrain = trait === 'highground' && row === 0 ? 1
            : trait === 'echo' && unit.awake ? 2
            : trait === 'smallfolk' && card.cost <= 2 ? 1
            : trait === 'giants' && card.cost >= 4 ? 1
            : trait === 'kinship' && kin(unit) ? 1
            : trait === 'lonewolf' && units.length === 1 ? 2 : 0;
          const facing = enemy.board[lane][0];
          unit.edge = row === 0 && facing && advantage(unit.id, facing.id) ? 1 : 0;
          unit.gift = Number(gifted(side, 'vanguard') && lane === 1 && row === 0 && state.round >= 3) + Number(gifted(side, 'stand') && row === 0 && lastRound(state)) + (unit.bold ?? 0)
            // The Moon Court: a legend standing behind another strikes from the shadow.
            + Number(state.place === 'veil' && row === 1);
          unit.aura = units.reduce((total, ally) => total + (ally !== unit && abilityOf(ally)?.id === 'inspire' ? abilityOf(ally).n : 0), 0);
        }
      }
    }
    return state;
  }

  function power(unit, opposingLane) {
    const walls = opposingLane.reduce((total, enemy) => total + Number(abilityOf(enemy)?.id === 'mur'), 0);
    return Math.max(0, unit.base + unit.buff + (unit.terrain ?? 0) + (unit.edge ?? 0) + (unit.aura ?? 0) + (unit.gift ?? 0) - unit.slow - walls);
  }

  function lanePower(state, sideIndex, lane, transfers) {
    const enemies = state.sides[1 - sideIndex].board[lane];
    const side = state.sides[sideIndex], units = side.board[lane];
    // Final Push: in the last round a lane you hold counts 2 more.
    const shared = state.wayHome === true ? (transfers ?? Animyth.wayHomeEffects.score(state, sideIndex))[lane] : 0;
    return units.reduce((total, unit) => total + power(unit, enemies), shared) + (units.length && lastRound(state) && gifted(side, 'tiebreaker') ? 2 : 0);
  }

  function laneValue(state, lane, round = state.round) {
    if (state.overtime && round > energyByRound.length) return 1;
    const trait = state.traits?.[lane];
    const gate = state.rule === 'gate' && state.sides[1].board[lane].some(unit => unit.boss) ? 2 : 0;
    // The Sun Stair: at high noon, the last round, every lane is worth 1 more.
    const noon = Number(state.place === 'lumen' && round === (state.rounds ?? energyByRound.length));
    return laneValues[round - 1] + Number(trait?.id === 'crown' && round >= trait.round) + gate + noon;
  }

  function scoreBonus(state, side, lane) {
    const crown = lastRound(state) && gifted(side, 'crowned') ? (lane === 1 ? 2 : 1) : 0;
    return crown + (side.crest === lane ? calls.crest.n ?? 1 : 0);
  }

  // A scoring ceiling, not a prediction of which bridges can be won in combat.
  function roundStakes(state) {
    const open = state.openLanes ?? lanes.map((_, lane) => lane);
    const side = state.sides[0];
    const values = open.map(lane => laneValue(state, lane));
    const canClaim = side.call === 'crest' && side.crest == null && open.some(lane => canCall(state, 0, lane));
    const ceiling = open.reduce((sum, lane, i) => sum + values[i] + scoreBonus(state, side, lane), canClaim ? calls.crest.n ?? 1 : 0);
    const low = Math.min(...values), high = Math.max(...values);
    return { worth: low === high ? low : `${low}–${high}`, ceiling };
  }

  function canPlay(state, sideIndex, id, lane) {
    const side = state.sides[sideIndex];
    return state.outcome === null && side.hand.includes(id) && cost(state, sideIndex, id) <= side.energy
      && Number.isInteger(lane) && lane >= 0 && lane < maxLanes && side.board[lane].length < 2
      && (!state.openLanes || state.openLanes.includes(lane))
      // Co-op only (off unless a side carries `lanes`): a player on a shared side may play on their own bridges.
      && (!side.lanes || side.lanes.includes(lane));
  }

  function canWake(state, sideIndex, id) {
    const side = state.sides[sideIndex];
    const target = locate(side, id);
    return state.outcome === null && side.wakes > 0 && target !== null && !target.unit.awake && !target.unit.planned;
  }

  // A Call is laid in secret with the cards, once a match, from the round it opens in.
  function canCall(state, sideIndex, lane) {
    const side = state.sides[sideIndex];
    return state.outcome === null && Boolean(side.call) && !side.called && state.round >= calls[side.call].from
      && Number.isInteger(lane) && lane >= 0 && lane < maxLanes && (!state.openLanes || state.openLanes.includes(lane));
  }

  // The Call lands after the cards are shown and awakened, before the legends fight.
  function callNow(state, sideIndex, lane, events, home) {
    const side = state.sides[sideIndex], units = side.board[lane], front = state.sides[1 - sideIndex].board[lane][0];
    const event = { type: 'call', kind: side.call, side: sideIndex, lane, ids: units.map(unit => unit.id) };
    const effects = [];
    home?.stage('call', effects);
    const diff = home?.watch(front ? [...units,front] : units);
    side.called = true;
    switch (side.call) {
      case 'guard': for (const unit of units.slice(0, calls.guard.n ?? 2)) unit.guarded = true; event.ids = units.slice(0, calls.guard.n ?? 2).map(unit => unit.id); break;
      case 'twin': if (units[0]) { units[0].twin = true; units[0].slow -= calls.twin.n ?? 0; } event.ids = units.slice(0, 1).map(unit => unit.id); break;
      case 'restore': for (const unit of units) { unit.maxLife += calls.restore.n ?? 0; } event.amount = units.reduce((total, unit) => total + heal(unit, unit.maxLife, home), 0); break;
      case 'gale': if (front) front.slow += calls.gale.n ?? 2; event.ids = front ? [front.id] : []; break;
      case 'crest': side.crest = lane; break;
    }
    if (home) {
      event.changes = diff();
      home.tag(event);
      if (effects.length) {
        event.effects = effects;
        for (const effect of effects) effect.cause = event.eventId;
      }
    }
    events.push(event);
  }

  const playsOf = plan => plan?.plays ?? (plan?.play ? [plan.play] : []);

  // The footprint belongs to the survivor, not the slot. A ferry, a
  // returning shade or a second casualty must never offer a false rescue.
  function footprints(state) {
    const {events} = state.history.at(-1);
    for (const [seat, side] of state.sides.entries()) {
      const alone = (lane, friend) => friend && side.board[lane].length === 1 &&
        side.board[lane][0].id === friend && side.board[lane][0].life > 0;
      const traces = (side.traces ?? []).filter(t => t.extra && alone(t.lane, t.friend) &&
        !events.some(e => e.type === 'play' && e.side === seat && e.lane === t.lane))
        .map(({extra, ...trace}) => trace);
      for (const hit of events) {
        if (hit.type !== 'hit' || !hit.fallen[seat]) continue;
        const lane = hit.lane, friend = hit.rear?.[seat], id = hit.ids[seat];
        if (alone(lane, friend)) traces.push({ lane, id, friend, ...(id === 'marn' && {strong:true}),
          ...(friend === 'mulberryn' && {extra:true}) });
      }
      side.traces = traces;
    }
  }

  function canCover(state, sideIndex, lane) {
    const side = state.sides[sideIndex], row = side?.board[lane];
    if (state.outcome != null || row?.length !== 1 || row[0].planned || row[0].life <= 0) return false;
    return state.wayHome === true
      ? !!side.traces?.some(t => t.lane === lane && t.friend === row[0].id)
      : sideIndex === 0 && state.relay === true;
  }

  function place(state, sideIndex, { id, lane, cover }) {
    if (cover !== undefined) {
      if (cover !== true || !canCover(state, sideIndex, lane)) throw new Error('Cannot take the front here.');
      if (!state.wayHome) state.relay = false;
    }
    const side = state.sides[sideIndex];
    side.hand.splice(side.hand.indexOf(id), 1);
    side.energy -= cost(state, sideIndex, id);
    const unit = makeUnit(id, state);
    const own = cards[id].faction === side.realm, first = !side.played, final = lastRound(state);
    // Health a gift adds on the way in.
    const more = Number(gifted(side, 'kin') && own) + Number(gifted(side, 'steadfast') && !side.board[lane].length && cards[id].cost >= 3)
      + (gifted(side, 'warded') && first ? 1 : 0) + Number(gifted(side, 'bold') && first) + Number(gifted(side, 'encore') && final);
    // Power a gift adds for as long as the legend stands.
    const edge = Number(gifted(side, 'bold') && first) + Number(gifted(side, 'kin') && own && !side.kin) + 2 * Number(gifted(side, 'encore') && final);
    if (edge) unit.bold = edge;
    if (own) side.kin = true;
    unit.life += more; unit.maxLife += more;
    side.played = true;
    if (cover) side.board[lane].unshift(unit);
    else side.board[lane].push(unit);
    return unit;
  }

  // The board as it will look once this side's planned cards are down. Abilities have not triggered yet.
  function preview(state, sideIndex, plays) {
    const draft = structuredClone(state);
    for (const play of plays) {
      if (!canPlay(draft, sideIndex, play.id, play.lane)) throw new Error('This card cannot be played here.');
      if (play.destination !== undefined && !destinations(state, sideIndex, play).includes(play.destination)) {
        throw new Error('These fronts cannot exchange places.');
      }
      place(draft, sideIndex, play).planned = true;
    }
    return refresh(draft);
  }

  function draw(side) {
    // At the last reveal all choices are committed. A replay only needs to know
    // whether a draw succeeded, never the identity of an unseen card.
    if (side.publicDraws != null) {
      if (side.publicDraws <= 0) return false;
      side.publicDraws -= 1;
      return true;
    }
    const id = side.deck.shift();
    if (id) side.hand.push(id);
    return id;
  }

  function neighbours(lane) {
    return [lane - 1, lane + 1].filter(index => index >= 0 && index < maxLanes);
  }

  // A destination locks two *existing* front positions. A player can also
  // choose to play Swashle without exchanging anything. Never move a Warden.
  function destinations(state, sideIndex, { id, lane, cover }) {
    if (!state.bridges || abilityFor(state, id)?.id !== 'exchange' || cover || !Number.isInteger(lane)) return [];
    const side = state.sides[sideIndex];
    if (side.lanes || !side.board[lane]) return [];
    const eligible = index => {
      const front = side.board[index][0];
      return front?.life > 0 && !front.planned && !front.boss && !front.mate && state.openLanes?.includes(index) !== false;
    };
    const back = side.board[lane][1];
    return eligible(lane) && (!back || (back.planned && back.id === id)) ? neighbours(lane).filter(eligible) : [];
  }

  // Wave only pushes the enemy into a lane where one of your legends waits for it, so it never hands over a free lane.
  function waveDestination(enemyBoard, lane, friendBoard) {
    return enemyBoard[lane].length
      ? neighbours(lane).find(index => enemyBoard[index].length === 0 && (!friendBoard || friendBoard[index].length > 0)) : undefined;
  }

  function weakestNeighbour(state, sideIndex, lane) {
    const [allies, enemies] = [state.sides[sideIndex].board, state.sides[1 - sideIndex].board];
    let best = null;
    let lowest = Infinity;
    for (const index of neighbours(lane)) {
      for (const unit of allies[index]) {
        const strength = power(unit, enemies[index]);
        if (strength < lowest) {
          lowest = strength;
          best = unit;
        }
      }
    }
    return best;
  }

  function heal(unit, amount, home) {
    if (home && (unit.life <= 0 || amount <= 0)) return 0;
    const restored = Math.min(amount, unit.maxLife - unit.life);
    unit.life += restored;
    if (amount > restored) home?.overheal(unit);
    return restored;
  }

  // Both abilities that draw during a reveal use this path. The identity of
  // the new card never belongs to the public log or a reveal animation.
  function bonusDraw(state, event, events, home) {
    const side = state.sides[event.side];
    const drawn = draw(side);
    if (!drawn) return;
    events.push(event);
    home?.extraDraw(event.side, event);
    if (!state.bridges || lastRound(state)) return;
    for (const lane of neighbours(event.lane)) {
      const bird = side.board[lane].find(unit => unit.posted && unit.life > 0);
      if (!bird) continue;
      delete bird.posted;
      // Replaying the rival's turn may draw only a hidden placeholder.
      if (typeof drawn === 'string') side.discount = drawn;
      events.push({ type: 'ability', kind: 'letter', side: event.side, lane, id: bird.id, target: event.id, amount: 1 });
      break;
    }
  }

  function arrive(state, side, lane, unit, events, home) {
    if (!state.bridges || unit.life <= 0) return;
    const host = state.sides[side].board[lane].find(u => u.life > 0 && abilityFor(state, u.id)?.id === 'haven');
    if (!host || events.some(e => e.side === side && e.kind === 'haven' && e.id === host.id)) return;
    const amount = heal(unit, abilityFor(state, host.id).n, home);
    // A healthy arrival still uses the first arrival for this round.
    events.push({ type: 'ability', kind: 'haven', side, id: host.id, lane, target: unit.id, amount });
  }

  function playAbility(state, sideIndex, play, events, reveal) {
    const home = reveal?.home;
    const { id: played, destination } = play;
    const found = locate(state.sides[sideIndex], played);
    if (!found) return;
    const { lane, row, unit } = found;
    const { id: ability, n = 0 } = abilityFor(state, played) ?? {};
    const friend = state.sides[sideIndex];
    const enemy = state.sides[1 - sideIndex];
    const event = { type: 'ability', kind: ability, side: sideIndex, id: played, lane };
    const ally = friend.board[lane].find(other => other !== unit);
    const front = enemy.board[lane][0];
    switch (ability) {
      case 'exchange': {
        // Choosing to hold the lane keeps Breaker's original bonus. A
        // failed rescue does not secretly turn into a different choice.
        if (destination === undefined) {
          if (front?.life > 0) {
            unit.buff += 1;
            events.push({ ...event, kind:'charge', target:front.id, amount:1 });
          }
          break;
        }
        const from = friend.board[lane][0], to = friend.board[destination][0];
        const before = reveal.before.sides[sideIndex].board;
        // A push, a volunteer taking the front, or lethal damage can invalidate
        // the intended rescue. Never silently substitute another front.
        if (row !== 1 || lane !== play.lane || !(from?.life > 0 && to?.life > 0) ||
            from.id !== before[lane][0]?.id || to.id !== before[destination][0]?.id) {
          events.push(event);
          break;
        }
        const origins = home && [friend.board[lane].slice(), friend.board[destination].slice()];
        friend.board[lane][0] = to;
        friend.board[destination][0] = from;
        const swap = { ...event, destination, targets: [from.id, to.id] };
        events.push(swap);
        if (home) {
          home.moved(sideIndex, to, destination, lane, origins[1], swap);
          home.moved(sideIndex, from, lane, destination, origins[0], swap);
        } else {
          arrive(state, sideIndex, lane, to, events);
          arrive(state, sideIndex, destination, from, events);
        }
        break;
      }
      case 'letter':
        unit.posted = true;
        break;
      case 'glimpse':
        if (lastRound(state)) {
          unit.buff += 1;
          events.push({ ...event, kind:'charge', amount:1 });
        } else events.push(event);
        break;
      case 'spark': {
        const hit = neighbours(lane).find(index => {
          const target = enemy.board[index][0];
          return target?.life > 0 && reveal.hurt.has(target);
        });
        if (hit !== undefined) {
          unit.slow -= n;
          events.push({ ...event, amount: n, ...(home && { cause: home.hurtBy.get(enemy.board[hit][0]) }) });
        }
        break;
      }
      case 'reflect': {
        // Only a new gain from another card can be mirrored. Never copy a
        // passive aura, terrain, or a previous mirror.
        const near = neighbours(lane);
        const source = events.findLast(e => e.side === sideIndex && near.includes(e.lane)
          && ['spark', 'charge', 'ambush', 'rally'].includes(e.kind) && e.amount > 0);
        if (source) {
          const amount = Math.min(n, source.amount);
          unit.slow -= amount;
          events.push({ ...event, target: source.id, amount, ...(home && { cause: home.tag(source).eventId }) });
        }
        break;
      }
      case 'mur':
        events.push(event);
        break;
      case 'maske': {
        const target = enemy.board[lane][row];
        if (!target) break;
        unit.base = power(target, friend.board[lane]);
        events.push({ ...event, target: target.id, amount: unit.base });
        break;
      }
      case 'boelge': {
        const room = waveDestination(enemy.board, lane, friend.board);
        if (room === undefined) break;
        if (state.bridges && enemy.board[lane].some(u => u.life > 0 && abilityFor(state, u.id)?.id === 'gateblock')) {
          events.push({ ...event, target: front.id });
          break;
        }
        if (home && !(front.life > 0)) break;
        const origin = home && enemy.board[lane].slice();
        const target = enemy.board[lane].shift();
        enemy.board[room].push(target);
        const push = { ...event, target: target.id, destination: room };
        events.push(push);
        if (home) home.moved(1 - sideIndex, target, lane, room, origin, push);
        else arrive(state, 1 - sideIndex, room, target, events);
        break;
      }
      case 'stjernekort':
        bonusDraw(state, event, events, home);
        break;
      case 'heling': {
        if (!ally) break;
        const amount = heal(ally, 2, home);
        if (amount > 0) events.push({ ...event, target: ally.id, amount });
        break;
      }
      case 'rally':
        if (!ally) break;
        ally.buff += n;
        events.push({ ...event, target: ally.id, amount: n });
        break;
      case 'bolster': {
        if (!ally || (home && !ally.life)) break;
        ally.life += n;
        ally.maxLife += n;
        events.push({ ...event, target: ally.id, amount: n });
        break;
      }
      case 'gateblock':
      case 'chill':
        if (!front) break;
        front.slow += n;
        events.push({ ...event, target: front.id, amount: n });
        break;
      case 'hush': {
        const targets = enemy.board.map(units => units[0]).filter(Boolean);
        for (const target of targets) target.slow += n;
        if (targets.length) events.push({ ...event, amount: n, count: targets.length });
        break;
      }
      case 'charge':
        if (!front) break;
        unit.buff += n;
        events.push({ ...event, target: front.id, amount: n });
        break;
      case 'ambush':
        if (front) break;
        unit.buff += n;
        events.push({ ...event, amount: n });
        break;
      case 'kindle':
        friend.bonusEnergy = (friend.bonusEnergy ?? 0) + n;
        events.push({ ...event, amount: n });
        break;
      case 'arc':
      case 'strike':
      case 'drain': {
        if (!front) break;
        const combo = ability === 'arc' && neighbours(lane).some(index => {
          const target = enemy.board[index][0];
          return target?.life > 0 && target.slow > 0;
        });
        const amount = home ? home.damage(front, n + Number(combo), event) : Math.min(n + Number(combo), front.life);
        if (!home) {
          front.life -= amount;
          if (amount > 0) reveal?.hurt.add(front);
        }
        if (ability === 'drain' && !state.bridges) heal(unit, amount);
        events.push({ ...event, target: front.id, amount, fallen: front.life === 0 });
        break;
      }
      case 'crash': {
        // Tidal Crash: the wave breaks over the whole enemy side of this bridge, front and back.
        const targets = [...enemy.board[lane]];
        for (const target of targets) {
          if (home) { home.damage(target, n, event); continue; }
          target.life = Math.max(0, target.life - n);
          reveal?.hurt.add(target);
        }
        if (targets.length) events.push({ ...event, amount: n, count: targets.length, targets: targets.map(target => target.id), fallen: targets.some(target => target.life === 0) });
        break;
      }
      case 'storm': {
        const targets = enemy.board.map(units => units[0]).filter(Boolean);
        for (const target of targets) {
          if (home) { home.damage(target, n, event); continue; }
          target.life = Math.max(0, target.life - n);
          reveal?.hurt.add(target);
        }
        if (targets.length) events.push({ ...event, amount: n, count: targets.length });
        break;
      }
      case 'emberdust': {
        const target = weakestNeighbour(state, sideIndex, lane);
        if (!target) break;
        const amount = heal(target, 3, home);
        if (amount > 0) events.push({ ...event, target: target.id, amount });
        break;
      }
    }
  }

  function awaken(state, sideIndex, id, events, home) {
    const side = state.sides[sideIndex];
    const { lane, unit } = locate(side, id);
    side.wakes -= 1;
    const powerGain = awakenBonus + Number(gifted(side, 'caller') && !side.woke);
    const lifeGain = awakenBonus + Number(gifted(side, 'wakeful'));
    const grant = () => {
      unit.awake = true;
      unit.buff += powerGain;
      unit.life += lifeGain;
      unit.maxLife += lifeGain;
      if (home) unit.wakePower = powerGain;
    };
    side.woke = true;
    const wake = { type: 'wake', side: sideIndex, id, lane };
    events.push(wake);
    if (home) home.wake(sideIndex, unit, lane, wake, grant);
    else grant();

    const { id: effect, n = 0 } = abilityOf(unit) ?? {};
    const record = home?.observe(id);
    const event = { type: 'ability', kind: effect, side: sideIndex, id, lane };
    const others = side.board.flat().filter(ally => ally !== unit);
    switch (effect) {
      case 'gnist': {
        const target = weakestNeighbour(state, sideIndex, lane);
        if (!target) break;
        target.buff += 1;
        events.push({ ...event, target: target.id, amount: 1 });
        break;
      }
      case 'gloedeboelge': {
        const kin = others.filter(ally => cards[ally.id].faction === cards[id].faction);
        for (const ally of kin) ally.buff += 1;
        if (kin.length) events.push({ ...event, amount: kin.length });
        break;
      }
      case 'frostbite': {
        const target = state.sides[1 - sideIndex].board[lane][0];
        if (!target) break;
        target.slow += 2;
        events.push({ ...event, target: target.id, amount: 2 });
        break;
      }
      case 'echo':
        unit.buff += n;
        events.push({ ...event, amount: n });
        break;
      case 'tempo':
        bonusDraw(state, event, events, home);
        break;
      case 'bloom': {
        const restored = others.reduce((total, ally) => total + heal(ally, n, home), 0);
        if (restored) events.push({ ...event, amount: restored });
        break;
      }
      case 'fortify':
        for (const ally of [unit, ...others]) {
          ally.life += n;
          ally.maxLife += n;
        }
        events.push({ ...event, amount: n });
        break;
    }
    record?.();
  }

  // Last Light: a legend that falls, however it falls, passes its power to the ally beside it.
  function legacy(state, events) {
    for (const [index, side] of state.sides.entries()) {
      for (const [lane, units] of side.board.entries()) {
        for (const unit of units) {
          if (unit.life > 0 || unit.legacy || abilityOf(unit)?.id !== 'lastlight') continue;
          unit.legacy = true;
          const heirs = units.filter(ally => ally !== unit && ally.life > 0);
          for (const ally of heirs) ally.buff += abilityOf(unit).n;
          if (heirs.length) events.push({ type: 'ability', kind: 'lastlight', side: index, id: unit.id, lane, target: heirs[0].id, amount: abilityOf(unit).n });
        }
      }
    }
  }

  function clearFallen(state) {
    if (state.rule === 'shadow' && !state.shadowSpent && state.sides[1].board.flat().some(unit => unit.boss && unit.life <= 0)) state.shadowSpent = 'due';
    for (const side of state.sides) {
      // Night Court: the first time the moon queen falls it was only her shadow; she is owed a return next round.
      for (const [lane, units] of side.board.entries()) for (const unit of units) {
        if (unit.life <= 0 && !unit.boss && !unit.shade && abilityOf(unit)?.id === 'moonshade') (side.returning ??= []).push({ id: unit.id, lane });
      }
      side.board = side.board.map(lane => lane.filter(unit => unit.life > 0));
    }
  }

  function startRound(state, home) {
    state.round += 1;
    const warden = wardenOf(state);
    if (warden && state.rule === 'regrow') heal(warden, 2, home);
    if (warden && state.rule === 'tide') warden.buff += 1;
    if (state.shadowSpent === 'due') {
      // The Warden steps back out of the mist into the emptiest lane.
      state.shadowSpent = true;
      const lane = [1, 0, 2].find(index => state.sides[1].board[index].length < 2);
      if (lane !== undefined) {
        const unit = makeUnit(state.boss, state);
        unit.base = Math.min(unit.base, wardenRules.shadow.power);
        unit.life = Math.ceil(unit.maxLife / 2);
        unit.boss = true;
        state.sides[1].board[lane].unshift(unit);
      }
    }
    for (const side of state.sides) {
      for (const { id, lane } of side.returning ?? []) {
        const home = [lane, 1, 0, 2].find(index => side.board[index].length < 2 && state.openLanes?.includes(index) !== false);
        if (home === undefined) continue;
        const unit = makeUnit(id, state);
        unit.life = Math.ceil(unit.maxLife / 2);
        unit.shade = true;
        side.board[home].push(unit);
      }
      side.returning = [];
    }
    for (const [index, side] of state.sides.entries()) {
      const base = state.overtime ? overtimeEnergy[state.round - energyByRound.length - 1] : energyByRound[state.round - 1];
      side.energy = base + (side.bonusEnergy ?? 0) + Number(index === 1 && state.rule === 'noon') + Number(gifted(side, 'rally') && lastRound(state));
      if (gifted(side, 'mender')) {
        const hurt = side.board.flat().filter(unit => unit.life < unit.maxLife).sort((a, b) => (b.maxLife - b.life) - (a.maxLife - a.life))[0];
        if (hurt) heal(hurt, 2, home);
      }
      side.bonusEnergy = 0;
      draw(side);
      // The last two rounds hold half the points, so round 5 deals a second card: the ending is played with a hand.
      if (state.round === 5 && !state.lesson) draw(side);
      // Last Rally: two more cards for the last round.
      if (gifted(side, 'rally') && lastRound(state)) { draw(side); draw(side); }
      for (const [lane, units] of side.board.entries()) {
        for (const unit of units) {
          if (abilityOf(unit)?.id === 'rod' && unit.rod < 2) {
            unit.rod += 1;
            unit.buff += 1;
          }
          if (traitActive(state, lane) === 'spring') heal(unit, 2, home);
          // The Rootway: everything grows. A legend that lived through the round gains 1 Health.
          if (state.place === 'grove') { unit.maxLife += 1; unit.life += 1; unit.grown = (unit.grown ?? 0) + 1; }
        }
      }
      // The Reef Gate: each round the tide washes one lane, west to east, and the legends there swap front and back.
      if (state.place === 'tide') {
        const washed = (state.round - 2) % maxLanes;
        if (!home || home.canTurn(side.board[washed], washed)) side.board[washed].reverse();
        state.washed = washed;
      }
    }
    if (state.wayHome) footprints(state);
    home?.roundStart();
    refresh(state);
  }

  function validate(state, plans) {
    for (const [side, plan] of plans.entries()) {
      const plays = playsOf(plan);
      if (new Set(plays.map(play => play.id)).size !== plays.length) throw new Error('This card cannot be played here.');
      preview(state, side, plays);
      if (plan.wake && !canWake(state, side, plan.wake)) throw new Error('This card cannot be awakened this round.');
      if (plan.call != null && !canCall(state, side, plan.call)) throw new Error('The Call cannot be used here.');
    }
  }

  // `advance` false stops after the score, before the next round starts: the computer's look-ahead must not see
  // the lane trait the next round reveals.
  function resolveRound(state, plans, capture = true, advance = true) {
    if (state.outcome !== null) throw new Error('The match is over.');
    validate(state, plans);

    const next = structuredClone(state);
    const order = priority(state);
    const phases = [];
    const roundEvents = [];
    const home = state.wayHome === true ? Animyth.wayHomeEffects.begin(next, state,
      { neighbours, heal, bonusDraw, welcome: arrive, lastRound }) : null;
    const record = (name, events, snapshot) => {
      refresh(next);
      if (home) for (const event of events) home.tag(event);
      roundEvents.push(...events);
      if (capture) phases.push({ name, state: snapshot ?? structuredClone(next), events });
    };

    const plays = [];
    // Keep reveal-only bookkeeping out of snapshots, server saves and replays.
    const reveal = state.bridges || home ? { before: state, hurt: home?.hurtBy ?? new WeakSet(), home } : null;
    for (const [index, plan] of plans.entries()) {
      for (const play of playsOf(plan)) {
        place(next, index, play);
        plays.push({ type: 'play', side: index, id: play.id, lane: play.lane,
          ...(play.cover && { protectedId: next.sides[index].board[play.lane][1].id }) });
      }
      if (state.bridges) {
        delete next.sides[index].discount;
        delete next.sides[index].peek;
        delete next.sides[index].seen;
      }
    }
    refresh(next);
    home?.placements(plays);
    for (const side of order) {
      for (const play of playsOf(plans[side])) {
        if (home) home.reveal(side, play, () => playAbility(next, side, play, plays, reveal));
        else playAbility(next, side, play, plays, reveal);
        refresh(next);
      }
    }
    legacy(next, plays);
    clearFallen(next);
    home?.endReveal();
    record('reveal', plays);

    const wakes = [];
    home?.stage('awaken', wakes);
    for (const side of order) {
      if (plans[side].wake && locate(next.sides[side], plans[side].wake)) {
        awaken(next, side, plans[side].wake, wakes, home);
        if (home) {
          legacy(next, wakes);
          clearFallen(next);
          refresh(next);
        }
      }
    }
    home?.follow();
    record('awaken', wakes);

    const called = [];
    for (const side of order) if (plans[side].call != null) callNow(next, side, plans[side].call, called, home);
    record('call', called);

    const hits = [];
    for (let lane = 0; lane < maxLanes; lane += 1) {
      const [friends, enemies] = next.sides.map(side => side.board[lane]);
      if (!friends.length || !enemies.length) continue;
      const [a, b] = [friends[0], enemies[0]];
      const ash = Number(traitActive(next, lane) === 'ashfall');
      const hurt = (strength, target) => strength > 0
        ? Math.max(0, strength + ash - (abilityOf(target)?.id === 'bulwark' ? abilityOf(target).n : 0) - Number(next.place === 'bastion')) : 0;
      // Twin Strike: the legend strikes twice. Guard: a guarded legend cannot fall; it is left with 1 Health.
      const hit = { type: 'hit', lane, ids: [a.id, b.id] };
      const damage = home ? home.clash(hit, [friends, enemies], hurt)
        : [hurt(power(b, friends), a) * (b.twin ? 2 : 1), hurt(power(a, enemies), b) * (a.twin ? 2 : 1)];
      const lifeBefore = [a.life, b.life];
      a.life = Math.max(a.guarded ? Math.min(1, a.life) : 0, a.life - damage[0]);
      b.life = Math.max(b.guarded ? Math.min(1, b.life) : 0, b.life - damage[1]);
      // What is left of a twin strike after the front legend falls carries on to the one behind it.
      const through = [a.twin && enemies[1] ? Math.max(0, damage[1] - lifeBefore[1]) : 0, b.twin && friends[1] ? Math.max(0, damage[0] - lifeBefore[0]) : 0];
      Object.assign(hit, { damage, lifeBefore, fallen: [a.life === 0, b.life === 0] });
      if (home) hit.changes = [a,b].map((target, i) => ({ target: target.id, field: 'life', before: lifeBefore[i],
        after: target.life, delta: target.life-lifeBefore[i], source: hit.ids[1-i] }));
      // Keep the real result for presentation, including Guard and overkill.
      function carry(side, targets) {
        const [front, rear] = targets;
        if (!rear || front.guarded || !through[side] || (home && front.id === 'rivetusk')) return;
        const before = rear.life;
        rear.life = Math.max(rear.guarded ? 1 : 0, before - through[side]);
        (hit.carry ??= [null,null])[side] = { id:rear.id, damage:before-rear.life, fallen:rear.life===0 };
        if (home) hit.changes.push({ target: rear.id, field: 'life', before, after: rear.life,
          delta: rear.life-before, source: hit.ids[side] });
      }
      if (through[0]) carry(0, enemies);
      if (through[1]) carry(1, friends);
      if (a.twin || b.twin) hit.twin = [Boolean(a.twin), Boolean(b.twin)];
      if (a.guarded || b.guarded) hit.guarded = [Boolean(a.guarded), Boolean(b.guarded)];
      if (home) hit.rear = [friends[1]?.id ?? null, enemies[1]?.id ?? null];
      hits.push(hit);
    }
    record('clash', hits);

    const legacies = [];
    home?.afterClash(legacies);
    // Drain used to heal the newly played card while it was still at full
    // health. Carry only the actual damage dealt and never revive a casualty.
    if (state.bridges) for (const effect of plays) {
      if (effect.kind !== 'drain' || !effect.amount) continue;
      const { unit, lane } = locate(next.sides[effect.side], effect.id) ?? {};
      if (!unit || unit.life <= 0) continue;
      const amount = heal(unit, effect.amount, home);
      if (amount) legacies.push({ type: 'ability', kind: 'drainHeal', side: effect.side, id: effect.id, lane, amount,
        ...(home && { cause: effect.eventId, changes: [{ target: unit.id, field: 'life', before: unit.life-amount, after: unit.life, delta: amount }] }) });
    }
    legacy(next, legacies);
    clearFallen(next);
    refresh(next);
    const scored = [0, 0];
    const transfers = [];
    if (home) for (const seat of order) transfers[seat] = home.score(seat);
    const results = lanes.map((_, lane) => {
      const totals = [lanePower(next, 0, lane, transfers[0]), lanePower(next, 1, lane, transfers[1])];
      const winner = Math.sign(totals[0] - totals[1]);
      const value = laneValue(next, lane);
      // Crowned: in the last round every lane you win is worth 1 more, and the middle lane 2 more.
      // Crest: from the round it is called, the bridge is worth more to its caller every time they win it.
      const victor = winner === 0 ? null : next.sides[winner === 1 ? 0 : 1];
      const gain = winner === 0 ? 0 : value + scoreBonus(next, victor, lane);
      if (winner !== 0) scored[winner === 1 ? 0 : 1] += gain;
      return { winner, totals, value: winner === 0 ? value : gain };
    });
    next.sides.forEach((side, index) => { side.points += scored[index]; });
    // Keep the board as scored for the recap, before ferries, draws and healing.
    const scoring = home && capture ? structuredClone(next) : null;
    home?.afterScore(results);
    record('score', legacies, scoring);
    next.history.push({ round: state.round, events: roundEvents, scored, lanes: results });

    for (const side of next.sides) {
      for (const unit of side.board.flat()) { unit.slow = 0; delete unit.guarded; delete unit.twin; }
    }
    if (lastRound(state) || (state.overtime && scored[0] !== scored[1])) {
      if (home) for (const side of next.sides) side.traces = [];
      next.outcome = Math.sign(next.sides[0].points - next.sides[1].points);
      if (state.overtime && !next.outcome) {
        // Use the totals at scoring time, before round-only bonuses vanish.
        next.outcome = Math.sign(results.reduce((net, { totals }) => net + totals[0] - totals[1], 0));
        next.powerTiebreak = true;
      }
    } else if (advance) {
      home?.stage('start', roundEvents);
      startRound(next, home);
      // The fixed match toss makes restoring a turn idempotent. Inspect the
      // completed hand after normal draws, never a pending plan or the deck.
      if (state.bridges) for (const event of plays) {
        if (event.kind !== 'glimpse') continue;
        const rival = next.sides[1 - event.side];
        if (!rival.hand.length) continue;
        const card = rival.hand[drawEqual(next, event.side, 8, rival.hand.length)];
        if (typeof card === 'string') next.sides[event.side].peek = card;
        rival.seen = true;
      }
    }
    return { state: next, phases };
  }

  // The bot looks only at the board it can see. The other side's uncommitted plan is never an input.
  function evaluate(state, sideIndex, plan) {
    const plans = sideIndex === 0 ? [plan, {}] : [{}, plan];
    const simulated = resolveRound(state, plans, false, false).state;
    const mine = simulated.sides[sideIndex];
    const theirs = simulated.sides[1 - sideIndex];
    const boardValue = simulated.sides.map((team, index) => team.board.reduce((sum, units, lane) =>
      sum + lanePower(simulated, index, lane) + units.reduce((life, unit) => life + unit.life * 0.32, 0), 0));
    const spent = playsOf(plan).reduce((total, play) => total + cost(state, sideIndex, play.id), 0);
    // Only a glimpse can warn the Keeper of a possible front-and-back hit.
    // A modest preference to split up still permits the other player to bluff.
    const seen = state.bridges && state.sides[sideIndex].peek;
    const exposed = seen && cards[seen].cost <= theirs.energy && abilityFor(state, seen)?.id === 'crash'
      ? mine.board.filter(units => units.length === 2).length : 0;
    // Break otherwise equal board choices in favour of a real chain. This
    // uses only public reveal effects, never which card a draw would give.
    const links = state.bridges ? simulated.history.at(-1).events.filter(e => e.side === sideIndex &&
      (e.kind === 'letter' || e.kind === 'spark' || e.kind === 'reflect' || (e.kind === 'arc' && e.amount > 1))).length : 0;
    return (mine.points - theirs.points) * 2.2 + (boardValue[sideIndex] - boardValue[1 - sideIndex]) * 0.62
      + spent * 0.18 + (mine.hand.length - theirs.hand.length) * 0.4 - exposed * 0.8
      + links * 0.01
      // An Awakening is worth more the earlier it lands; the computer only keeps one back a little, for a better target.
      - (plan.wake ? ((state.rounds ?? energyByRound.length) - state.round) * wakePatience : 0)
      // A Call comes once: the computer keeps it until it is worth more than waiting.
      - (plan.call != null && !lastRound(state) ? ((state.rounds ?? energyByRound.length) - state.round) * callPatience : 0);
  }

  // Separate deterministic draws for each side, round and decision, including repeated
  // choices within a round. This does not consume any random numbers from the deal.
  function drawEqual(state, side, decision, length) {
    let value = state.toss ^ Math.imul(1 + side + 2 * state.round + 16 * decision, 0x9e3779b9);
    value = Math.imul(value ^ (value >>> 16), 0x7feb352d);
    value = Math.imul(value ^ (value >>> 15), 0x846ca68b);
    return ((value ^ (value >>> 16)) >>> 0) % length;
  }

  // A greedy choice may have already put the payoff first. Also test its
  // trigger immediately before it. Never reorder the front and back of a
  // lane, or enumerate every permutation of a hand on a phone.
  const triggers = {
    spark: ['strike','arc','drain','crash','storm'],
    reflect: ['spark','charge','ambush','rally'],
    arc: ['chill','hush','gateblock'],
    stjernekort: ['letter'],
  };
  function playOrders(state, plays, play) {
    const orders = [[...plays, play]];
    if (state.wayHome === true) {
      // Try each insertion without reversing a bridge's front and back.
      // At most six spaces are available, even in a discounted hand.
      for (let i = plays.length - 1; i >= 0 && plays[i].lane !== play.lane; i--) {
        orders.push([...plays.slice(0, i), play, ...plays.slice(i)]);
      }
      return orders;
    }
    if (!state.bridges || !plays.length) return orders;
    const kind = abilityFor(state, play.id)?.id;
    for (let i=plays.length-1; i>=0; i--) {
      if (plays[i].lane === play.lane) break;
      if (Math.abs(plays[i].lane-play.lane) !== 1) continue;
      const payoff = abilityFor(state, plays[i].id)?.id;
      if (triggers[payoff]?.includes(kind)) orders.push([...plays.slice(0,i), play, ...plays.slice(i)]);
    }
    // A three-bridge chain (for example strike → spark → reflect) may
    // require moving *two* earlier choices, with its middle link in lane 1.
    if (plays.length === 2 && new Set(orders[0].map(p => p.lane)).size === 3) {
      const sorted = [...orders[0]].sort((a,b) => a.lane - b.lane);
      const setsUp = (a,b) => triggers[abilityFor(state,b.id)?.id]?.includes(abilityFor(state,a.id)?.id);
      for (const chain of [sorted,[...sorted].reverse()]) {
        if (setsUp(chain[0],chain[1]) && setsUp(chain[1],chain[2]) &&
            !orders.some(order => order.every((p,i) => p === chain[i]))) orders.push(chain);
      }
    }
    return orders;
  }

  function choosePlan(state, sideIndex) {
    if (state.gentle && sideIndex === 1 && state.round === 1) return { plays: [], wake: null };
    if (sideIndex === 1 && state.tide) {
      const lead = state.tide.opening[state.round - 1];
      if (lead && canPlay(state, 1, lead.id, lead.lane)) return { plays: [{ ...lead }], wake: null };
    }
    if (state.bridges) {
      // Simulated draws can change hand size, but do not reveal future cards.
      state = { ...state, history: [], sides: state.sides.map((side, i) => {
        if (i === sideIndex) return { ...side, deck: Array(side.deck.length).fill(true) };
        const { hand, deck, discount, peek, deckPeek, ...publicSide } = side;
        return { ...publicSide, hand: [], deck: [] };
      }) };
      if (state.wayHome === true) {
        // Lenslet cannot give a simulator advance knowledge of a hidden rule.
        state.traits = state.traits.map(t => t?.round > state.round ? { round: t.round, id: null } : t);
      }
    } else if (state.tactics) {
      // Only our hand is known. Discard history too, so simulations don't copy whole matches.
      state = { ...state, history: [], sides: state.sides.map((side, i) =>
        i === sideIndex ? side : { ...side, hand: [], deck: [] }) };
    }
    // First match: the Keeper plays one card a round and never awakens.
    const soft = state.gentle && sideIndex === 1;
    // The first Keeper never plays more than two cards a round.
    const novice = sideIndex === 1 && state.keeper === 0;
    const plan = { plays: [], wake: null };
    let best = evaluate(state, sideIndex, plan);
    for (;;) {
      const draft = preview(state, sideIndex, plan.plays);
      const picks = [];
      for (const id of draft.sides[sideIndex].hand) {
        for (let lane = 0; lane < maxLanes; lane += 1) {
          if (!canPlay(draft, sideIndex, id, lane)) continue;
          const options = [{ id, lane }];
          if (state.wayHome === true && canCover(draft, sideIndex, lane)) options.push({ id, lane, cover: true });
          if (state.bridges && abilityFor(state, id)?.id === 'exchange') {
            for (const destination of destinations(draft, sideIndex, { id, lane })) options.push({ id, lane, destination });
          }
          for (const play of options) for (const plays of playOrders(state, plan.plays, play)) {
            const score = evaluate(state, sideIndex, { plays, wake: null });
            if (score > best) { best = score; picks.length = 0; }
            else if (!state.tactics || score !== best || !picks.length) continue;
            picks.push(plays);
          }
        }
      }
      if (!picks.length) break;
      plan.plays = picks.length === 1 ? picks[0] : picks[drawEqual(state, sideIndex, plan.plays.length, picks.length)];
      // A pace of 1.5 means one card in odd rounds and two in even rounds.
      const pace = sideIndex === 1 && state.pace ? Math.floor(state.pace) + Number(state.pace % 1 > 0 && state.round % 2 === 0) : novice ? 2 : Infinity;
      if (soft || plan.plays.length >= pace) break;
    }
    const wakes = [];
    for (const unit of soft ? [] : state.sides[sideIndex].board.flat()) {
      if (!canWake(state, sideIndex, unit.id)) continue;
      const score = evaluate(state, sideIndex, { ...plan, wake: unit.id });
      if (score > best) { best = score; wakes.length = 0; }
      else if (!state.tactics || score !== best || !wakes.length) continue;
      wakes.push(unit.id);
    }
    if (wakes.length) plan.wake = wakes.length === 1 ? wakes[0] : wakes[drawEqual(state, sideIndex, 6, wakes.length)];
    // The Call goes to the bridge where it changes most. Between two near-equal bridges the pick is a coin toss,
    // so a child cannot learn the computer's habit by heart.
    const bridges = lanes.map((_, lane) => lane).filter(lane => canCall(state, sideIndex, lane))
      .map(lane => ({ lane, score: evaluate(state, sideIndex, { ...plan, call: lane }) })).filter(option => option.score > best).sort((a, b) => b.score - a.score);
    if (bridges.length && state.tactics) {
      const tied = bridges.filter(option => option.score === bridges[0].score);
      plan.call = tied[drawEqual(state, sideIndex, 7, tied.length)].lane;
    } else if (bridges.length) plan.call = (bridges[1] && bridges[0].score - bridges[1].score < 0.5 && state.callToss !== false && ((state.toss ?? 0) >>> (state.round % 31)) % 2 === 1 ? bridges[1] : bridges[0]).lane;
    return plan;
  }

  // The lesson Keeper is scripted and sees the player's plan. It only sends a legend that falls this round
  // without scoring, so its side of the board is always empty afterwards and the lesson cannot be lost.
  function lessonPlan(state, seen = {}) {
    const pass = { plays: [], wake: null };
    if (state.round === 1) return pass;
    const mine = { plays: playsOf(seen), wake: seen.wake ?? null };
    let best = null;
    for (const id of state.sides[1].hand) {
      for (const lane of state.openLanes ?? lanes.map((_, index) => index)) {
        if (!canPlay(state, 1, id, lane)) continue;
        const after = resolveRound(state, [mine, { plays: [{ id, lane }], wake: null }], false).state;
        const round = after.history.at(-1);
        if (round.scored[1] || !round.scored[0] || after.sides[1].board.flat().length) continue;
        const score = cards[id].power * 2 + cards[id].life + (after.sides[0].board[lane].length ? 3 : 0);
        if (!best || score > best.score) best = { score, play: { id, lane } };
      }
    }
    return best ? { plays: [best.play], wake: null } : pass;
  }

  // Describe a resolved turn without changing its tape or inferring the other
  // hand. Use the scoring snapshot, before a new round can move or heal anyone.
  function highlight(record, before, scored) {
    const {events,lanes,round}=record;
    const friends=scored.sides[0].board, lead=before[0]-before[1];
    const after=scored.sides.map(s=>s.points);
    const living=id=>friends.findIndex(row=>row.some(u=>u.id===id && u.life>0));
    if (lead<0 && after[0]>after[1]) {
      const winners=lanes.flatMap((lane,i)=>lane.winner===1 && friends[i].length ? [i] : []);
      winners.sort((a,b)=>lanes[b].value-lanes[a].value);
      return {kind:'comeback',heroes:winners.slice(0,2).map(i=>friends[i][0].id),round,after,deficit:-lead};
    }
    const guard=events.find(e=>e.side===0 && e.type==='play' && e.protectedId && living(e.protectedId)===e.lane &&
      events.some(hit=>hit.type==='hit' && hit.lane===e.lane && hit.ids[0]===e.id && hit.damage[0]>0));
    if (guard) return {kind:'relay',heroes:[guard.id,guard.protectedId],lane:guard.lane,round};
    const pair=events.find(e=>e.side===0 && e.type==='ability' && ['gnist','rally','bolster','heling'].includes(e.kind)
      && e.target && e.target!==e.id && e.amount>0 && living(e.id)>=0 && lanes[living(e.target)]?.winner===1);
    if (pair) return {kind:'together',heroes:[pair.id,pair.target],lane:living(pair.target),round};
    return null;
  }

  // The host deals once from both original, server-held deck snapshots. A client
  // replaying round six receives its new hand through the normal live state update.
  function openOvertime(state, decks, random) {
    if (!state.bridges || state.overtime || state.outcome !== 0 || state.round !== energyByRound.length || !lastRound(state))
      throw new Error('Overtime requires a tied six-round Bridge trial.');
    const sides = state.sides.map(({ deckName, realm, points }, seat) => {
      // Unlike the opening deal, this draw has no preference for low-cost cards.
      const order = shuffled(decks[seat], random);
      return {
        deckName, realm, points, gifts: [], call: null, called: false,
        hand: order.slice(0, 4), deck: order.slice(4), energy: overtimeEnergy[0],
        bonusEnergy: 0, wakes: 1, board: Array.from({ length: maxLanes }, () => []),
      };
    });
    // Keep the score, history and alternating initiative. Never reuse a wire
    // round number: delayed plans and acknowledgments from round 1 are stale.
    return { ...state, overtime: true, round: state.round + 1, rounds: state.round + overtimeEnergy.length,
      outcome: null, traits: [], sides };
  }

  Animyth.battle = {
    ability: abilityFor, cost, destinations, canCover,
    openOvertime,
    highlight,
    createMatch, canPlay, canWake, canCall, lanePower, laneValue, roundStakes, power, locate, priority, resolveRound, preview, refresh, advantage, traitActive,
    chooseBot: (state, seen) => state.lesson ? lessonPlan(state, seen) : choosePlan(state, 1), lessonPlan, choosePlan, waveDestination, awakenBonus, awakenings, energyByRound, laneValues,
  };
})();
