// The Way Home. A round owns its trigger data. Only counters that affect a later
// choice are kept on a unit, so simulations, restores and public replays agree.
(() => {
  const A = globalThis.Animyth;
  const { cards } = A;
  const outer = [0, 2];
  const live = unit => unit?.life > 0;
  const has = (unit, id) => live(unit) && unit.id === id;
  const change = (target, field, before, after) => ({ target, field, before, after, delta: after - before });

  // Read every transfer from the same board. In particular a point sent by
  // Silkin cannot become the point Canopaw needs to feed the outer bridges.
  function score(state, seat, emit) {
    const { power } = A.battle;
    const board = state.sides[seat].board, rival = state.sides[1-seat].board;
    const extra = [0, 0, 0];
    board.forEach((row, lane) => row.forEach((unit, index) => {
      const printed = power(unit, rival[lane]);
      let value = printed;
      const ink = state.darkWater?.[lane];
      if (ink && index === 1) {
        value = Math.max(0, value - unit.base);
        extra[lane] += value - printed;
        emit?.(ink.seat, 'sablefin', lane, { target: unit.id, amount: printed - value,
          changes: [change(unit.id, 'scorePower', printed, value)] });
      }
      if (unit.id === 'cairnox' && index === 1) {
        const larger = Math.max(value, Math.min(5, unit.life));
        if (larger > value) {
          extra[lane] += larger - value;
          emit?.(seat, unit.id, lane, { amount: larger - value, changes: [change(unit.id, 'scorePower', value, larger)] });
        }
      }
      if (unit.id === 'silkin' && lane !== 1 && board[1].length && value > 0) {
        const amount = Math.min(2, value);
        extra[lane] -= amount;
        extra[1] += amount;
        emit?.(seat, unit.id, lane, { destination: 1, amount, changes: [change(unit.id, 'scorePower', value, value - amount),
          change(1, 'incomingPower', 0, amount)] });
      }
      if (unit.id === 'canopaw' && lane === 1 && board.every(list => list.length) && value > 0) {
        extra[1] -= 1;
        for (const to of outer) extra[to] += 1;
        emit?.(seat, unit.id, lane, { amount: 1, changes: [change(unit.id, 'scorePower', value, value - 1),
          ...outer.map(to => change(to, 'incomingPower', 0, 1))] });
      }
    }));
    return extra;
  }

  function begin(state, before, { neighbours, heal, bonusDraw, welcome, lastRound }) {
    const { locate, power, priority, traitActive } = A.battle;
    const { sides } = state, order = priority(state);
    const moves = [new Set(), new Set()], falls = [new Set(), new Set()];
    const reveals = [[], []], followers = [], handoffs = [], delayed = [];
    const histories = new Map(), loss = new Map(), savedBase = new Map(), copied = new Map();
    const shelter = new Map(), stitch = new Set(), locked = new Map(), weighed = new Set();
    const soft = new Set(), roost = new Set(), invitations = new Set(), peeks = new Set();
    const open = lane => !state.openLanes || state.openLanes.includes(lane);
    let events, phase, current;
    const sequences = new Map();
    const threads = [];
    const stage = (name, list) => { phase = name; events = list; current = null; };

    // The event id is independent of hidden hands, deck identities and
    // animation capture. Cross-references record which play made a combo work.
    function tag(event, origin = current?.event) {
      if (event.eventId) return event;
      // Priority is shared by the host and the two mirrored local seats.
      const owner = event.side == null ? 'both' : order.indexOf(event.side);
      const stem = [state.round,phase,owner].join('.');
      const sequence = (sequences.get(stem) ?? 0) + 1;
      sequences.set(stem, sequence);
      event.eventId = stem + '.' + sequence;
      event.phase = phase;
      event.source = event.id ?? event.kind ?? event.ids;
      event.cause ??= origin?.eventId ?? (event.kind ?? event.type);
      if (!event.target && !event.targets && event.kind !== 'exchange') {
        const targets = new Set(event.changes?.map(c => c.target).filter(id => cards[id]));
        event.targets = event.ids ?? (targets.size ? [...targets] : [event.id]);
      }
      return event;
    }
    function emit(side, id, lane, detail = {}) {
      const event = tag({ type: 'ability', kind: 'home_' + id, side, id, lane, ...detail });
      events.push(event);
      return event;
    }
    function modify(unit, field, value) {
      const item = change(unit.id, field, unit[field], value);
      unit[field] = value;
      return item;
    }
    const addLife = (unit, n) => [modify(unit, 'life', unit.life + n), modify(unit, 'maxLife', unit.maxLife + n)];

    // Measure legacy effects here instead of changing the public log of
    // existing matches. Never snapshot hands, future cards or private peeks.
    const fields = ['life','maxLife','base','buff','slow','guarded','twin','awake'];
    function watch(units) {
      const old = units.map(unit => ({ ...unit }));
      return () => units.flatMap((unit,i) => fields.flatMap(field => {
        const from = Number(old[i][field] ?? 0), to = Number(unit[field] ?? 0);
        return from === to ? [] : [change(unit.id, field, from, to)];
      }));
    }
    function observe(id) {
      const start = events.length;
      const diff = watch(sides.flatMap(s => s.board.flat()));
      return () => {
        const own = events.slice(start).find(e => e.id === id && e.type === 'ability');
        if (!own) return;
        if (!own.changes) own.changes = diff();
        tag(own);
      };
    }

    function placements(list) {
      stage('reveal', list);
      // Placement precedes both teams' reveals, even when Tovo reveals last.
      for (const event of list) {
        const { side, id, lane, protectedId } = event;
        const { unit, row } = locate(sides[side], id);
        const trace = before.sides[side].traces?.find(t => t.lane === lane);
        event.changes = [change(id, 'row', -1, row)];
        histories.set(unit, { event: tag(event), side, lane, outerHits: new Set() });
        if (protectedId && trace?.friend === protectedId) {
          if (id === 'tovo') shelter.set(sides[side].board[lane][1], unit);
          if (trace.strong) stitch.add(unit);
        }
      }
      for (const side of sides) delete side.deckPeek;
    }

    function overheal(unit) {
      if (!live(unit)) return;
      for (const [seat, side] of sides.entries()) {
        const lane = side.board.findIndex(list => list.includes(unit));
        if (lane < 0) continue;
        const dew = side.board[lane].find(u => has(u, 'dewlap') && !u.spent);
        if (!dew) return;
        dew.drop = dew.spent = true;
        emit(seat, dew.id, lane, { target: unit.id, amount: 1, changes: [change(dew.id, 'drop', 0, 1)] });
        return;
      }
    }

    function extraDraw(seat, event) {
      const side = sides[seat], worm = locate(side, 'sunspool');
      if (!live(worm?.unit) || worm.unit.spent) return;
      worm.unit.spent = true;
      // The public event is identical when playing with hidden cards. Never
      // put the face of an unseen card on a unit, event or replay.
      if ((side.publicDraws ?? side.deck.length) < 1) return;
      peeks.add(seat);
      if (lastRound(state) && typeof side.deck[0] === 'string') side.deckPeek = side.deck[0];
      emit(seat, worm.unit.id, worm.lane, { cause: tag(event).eventId, target: event.id, amount: 1,
        changes: [change(worm.unit.id, 'peek', 0, 1)] });
    }

    // One entry point for all reveal damage, including legacy multi-target
    // attacks. An absorbed hit cannot arm Spark Trail or After You.
    const hurtBy = new Map();
    function damage(victim, amount, source) {
      const seat = 1 - source.side, side = sides[seat];
      const lane = side.board.findIndex(list => list.includes(victim));
      const row = side.board[lane];
      let target = victim;
      const guard = shelter.get(victim);
      if (!source.target && !source.targets) source.targets = [];
      if (source.targets && !source.targets.includes(victim.id)) source.targets.push(victim.id);
      tag(source);
      if (live(victim) && amount && live(guard) && row[0] === guard) {
        target = guard;
        shelter.delete(victim);
        emit(seat, guard.id, lane, { cause: source.eventId, target: victim.id, amount,
          changes: [change(victim.id, 'damage', amount, 0), change(guard.id, 'redirectedDamage', 0, amount)] });
      }
      const dew = row.find(u => has(u, 'dewlap') && u.drop);
      if (live(target) && amount && dew) {
        amount -= 1;
        delete dew.drop;
        emit(seat, dew.id, lane, { cause: source.eventId, target: target.id, amount: 1, changes: [change(dew.id, 'drop', 1, 0)] });
      }
      const dealt = Math.max(0, Math.min(amount, target.life));
      (source.changes ??= []).push(modify(target, 'life', target.life - dealt));
      if (dealt > 0) {
        hurtBy.set(target, source.eventId);
        loss.set(target, (loss.get(target) ?? 0) + dealt);
        if (row[0] === target) {
          if (lane !== 1) current.outerHits.add(lane);
          if (!target.life) {
            falls[seat].add(lane);
            if (has(row[1], 'bramblet')) {
              soft.add(lane);
              emit(seat, row[1].id, lane, { cause: source.eventId, amount: 2, changes: [change(lane, 'prevention', 0, 2)] });
            }
          }
        }
      }
      return dealt;
    }

    // A follower is queued once, after the direct moves of this phase.
    // Moving a follower never recursively enqueues another one.
    function moved(seat, unit, from, to, origin, event, follow = false) {
      const row = sides[seat].board[to];
      tag(event);
      (event.changes ??= []).push(change(unit.id, 'lane', from, to));
      moves[seat].add(unit);
      if (current && current.side !== seat && event.kind === 'boelge') current.push = to;
      if (!follow) {
        const burr = origin.find(u => u !== unit && has(u, 'burrby') && !u.spent);
        if (burr) {
          burr.spent = true;
          followers.push({ seat, burr, from, to, cause: event.eventId });
        }
      }
      const bud = sides[1-seat].board[to].find(u => has(u, 'brinebud') && !u.spent);
      if (bud) {
        bud.spent = true;
        emit(1-seat, bud.id, to, { cause: event.eventId, target: unit.id, amount: 2, changes: [modify(unit, 'slow', unit.slow + 2)] });
      }
      const host = row.find(u => has(u, 'harbrook'));
      if (host && !invitations.has(host)) {
        invitations.add(host);
        welcome(state, seat, to, unit, events, home);
      }
    }
    function move(seat, unit, to, id, lane, front = false, cause) {
      const board = sides[seat].board, from = board.findIndex(row => row.includes(unit));
      if (to == null || from < 0 || from === to || !open(to) || board[to].length >= 2 || !live(unit) || unit.boss) return false;
      const origin = board[from].slice();
      board[from].splice(origin.indexOf(unit), 1);
      if (front) board[to].unshift(unit);
      else board[to].push(unit);
      const event = emit(seat, id, lane, { target: unit.id, destination: to, ...(cause && { cause }) });
      moved(seat, unit, from, to, origin, event, id === 'burrby');
      return true;
    }
    function follow() {
      for (const { seat, burr, from, to, cause } of followers.splice(0)) {
        if (sides[seat].board[from].includes(burr)) move(seat, burr, to, burr.id, from, false, cause);
      }
    }

    function reveal(seat, play, original) {
      const side = sides[seat], enemy = sides[1-seat].board;
      const found = locate(side, play.id);
      if (!found) return;
      const { unit, lane, row } = found;
      const { id } = unit;
      const prior = reveals[seat], previous = prior.at(-1);
      const here = side.board[lane], ally = here[1-row], front = enemy[lane][0];
      current = histories.get(unit);
      current.lane = lane;
      const thread = threads[seat];
      if (thread && Math.abs(thread.lane - lane) === 1) {
        threads[seat] = null;
        if (live(unit) && cards[id].cost < cards.filament.cost) {
          emit(seat, 'filament', thread.lane, { cause: thread.event.eventId, target: id,
            amount: 1, changes: [modify(unit, 'slow', unit.slow - 1)] });
        }
      }
      const effect = detail => emit(seat, id, lane, detail);
      const impact = (victim, n, cause) => {
        if (!live(victim)) return;
        const event = effect({ target: victim.id, ...(cause && { cause }) });
        event.amount = damage(victim, n, event);
        event.fallen = !victim.life;
      };
      if (live(unit)) switch (id) {
        case 'wicket':
          if (live(here[0])) {
            locked.set(here[0], lane);
            effect({ target: here[0].id, changes: [change(here[0].id, 'rowLocked', 0, 1)] });
          }
          break;
        case 'plumbob':
          weighed.add(lane);
          effect({ targets: [here[0], front].filter(live).map(u => u.id), changes: [change(lane, 'printedAttack', 0, 1)] });
          break;
        case 'kettlekit': {
          if (!live(ally) || ally.slow <= 0) break;
          const amount = Math.min(2, ally.slow);
          const changes = [modify(ally, 'slow', ally.slow - amount)];
          if (live(front)) changes.push(modify(front, 'slow', front.slow + 1));
          effect({ target: ally.id, amount, changes });
          break;
        }
        case 'scuttlejaw':
          if (hurtBy.has(front)) impact(enemy[lane][1], 2, hurtBy.get(front));
          break;
        case 'sparrax': {
          const amount = live(ally) ? Math.min(2, ally.buff - (ally.wakePower ?? (ally.awake ? 2 : 0))) : 0;
          if (amount <= 0) break;
          const to = neighbours(lane).filter(i => live(side.board[i][0])).sort((a,b) =>
            power(side.board[a][0], enemy[a]) - power(side.board[b][0], enemy[b]))[0];
          if (to == null) break;
          const target = side.board[to][0];
          effect({ target: target.id, destination: to, amount, changes: [
            modify(ally, 'buff', ally.buff - amount), modify(target, 'buff', target.buff + amount)] });
          break;
        }
        case 'flintail':
          if (previous?.outerHits.size === 1) impact(enemy[2 - [...previous.outerHits][0]][0], 1, previous.event.eventId);
          break;
        case 'ringrove':
        case 'sundial': {
          if (!live(ally) || (id === 'sundial' && order[1] !== seat)) break;
          const requested = id === 'ringrove' ? Math.min(3, state.round - (ally.entered ?? state.round)) : Math.min(2, loss.get(ally) ?? 0);
          const restored = heal(ally, requested, home);
          if (restored) effect({ target: ally.id, amount: restored, changes: [change(ally.id, 'life', ally.life - restored, ally.life)],
            ...(id === 'sundial' && { cause: hurtBy.get(ally) }) });
          break;
        }
        case 'lenslet': {
          const trait = state.traits[lane];
          if (trait && !traitActive(state, lane) && trait.round === before.traits[lane].round) {
            trait.round--;
            effect({ amount: 1, changes: [change(lane, 'round', trait.round + 1, trait.round)] });
          }
          break;
        }
        case 'filament':
          threads[seat] = current;
          break;
        case 'prismill': {
          const middle = traitActive(state, 1);
          if (lane === 1 || !middle || !traitActive(state, lane) || copied.has(lane)) break;
          copied.set(lane, state.traits[lane].id);
          state.traits[lane].id = middle;
          effect({ from: copied.get(lane), to: middle });
          break;
        }
        case 'choriel':
          if (prior.length === 2 && new Set([lane, ...prior.map(r => r.lane)]).size === 3) {
            const targets = prior.map(r => locate(side, r.event.id)?.unit).filter(live);
            if (targets.length) effect({ targets: targets.map(u => u.id), amount: 1, changes: targets.flatMap(u => addLife(u, 1)) });
          }
          break;
        case 'sootveil': {
          if (row !== 1 || !live(ally) || !before.sides[seat].traces?.some(t => t.lane === lane && t.friend === ally.id)) break;
          const amount = Math.min(ally.slow, power(unit, enemy[lane]));
          if (amount > 0) effect({ target: ally.id, amount, changes: [
            modify(ally, 'slow', ally.slow - amount), modify(unit, 'slow', unit.slow + amount)] });
          break;
        }
        case 'quillow': {
          const back = enemy[lane][1];
          if (live(ally) && live(back) && back.base > ally.base) {
            savedBase.set(ally, ally.base);
            effect({ target: ally.id, amount: back.base, changes: [modify(ally, 'base', back.base)] });
          }
          break;
        }
        case 'hushkin':
          if (row === 1 && live(ally) && prior.some(r => r.lane === lane && r.event.id === ally.id)) {
            handoffs.push({ seat, unit, ally, lane });
          }
          break;
        case 'reedpip': {
          if (lane !== 1 || here.length !== 1) break;
          for (const from of outer) {
            const friend = side.board[from][0];
            if (side.board[from].length !== 1 || !side.traces?.some(t => t.lane === from && t.friend === friend.id)) continue;
            if (move(seat, friend, lane, id, lane)) {
              side.traces = side.traces.filter(t => t.lane !== from);
              break;
            }
          }
          break;
        }
        case 'dabbin':
          if (!enemy[lane].length) impact(neighbours(lane).map(i => enemy[i][0]).find(live), 1);
          break;
        case 'slipwake':
          if (previous?.push != null) move(seat, unit, previous.push, id, lane, false, previous.event.eventId);
          break;
        default: {
          const record = observe(id);
          original();
          record();
        }
      }
      prior.push(current);
      current = null;
    }

    function endReveal() {
      for (const seat of order) {
        const board = sides[seat].board;
        const hare = board[1].find(u => has(u, 'veloura'));
        if (!hare) continue;
        const to = outer.find(i => falls[seat].has(i) && board[i].length < 2 && locked.get(board[i][0]) !== i);
        move(seat, hare, to, hare.id, 1, true);
      }
      follow();
    }

    const canTurn = (row, lane) => row.length === 2 && row.every(live) && locked.get(row[0]) !== lane;
    const turn = row => row.reverse().map((unit, i) => change(unit.id, 'row', 1-i, i));
    function wake(seat, unit, lane, source, grant) {
      const { id } = unit, side = sides[seat], board = side.board, enemy = sides[1-seat].board;
      current = { side: seat, event: tag(source, null) };
      if (id === 'daybreak' && lane === 1) {
        delayed.push({ seat, unit, grant, source });
        return;
      }
      const diff = watch([unit]);
      grant();
      source.changes = diff();
      const effect = detail => emit(seat, id, lane, detail);
      switch (id) {
        case 'mortice':
          if (canTurn(enemy[lane], lane)) {
            effect({ targets: enemy[lane].map(u => u.id), changes: turn(enemy[lane]) });
          }
          break;
        case 'archonel': {
          if (lane !== 1) break;
          const targets = outer.map(i => board[i][0]).filter(live);
          if (targets.length) effect({ targets: targets.map(u => u.id), amount: 1,
            changes: [...addLife(unit, -targets.length), ...targets.flatMap(target => addLife(target, 1))] });
          break;
        }
        case 'kilnbat': {
          const targets = enemy.map(row => row[1]).filter(live);
          if (lastRound(state) || !targets.length) break;
          side.bonusEnergy--;
          effect({ amount: 1, targets: targets.map(u => u.id), changes: [
            change(unit.id, 'bonusEnergy', side.bonusEnergy+1, side.bonusEnergy),
            ...targets.map(target => modify(target, 'life', target.life - 1))] });
          break;
        }
        case 'fiddlefern': {
          // Fiddlefern has no self-generated buff. Terrain, gifts and allied
          // auras never enter buff, and the complete Wake grant stays put.
          const amount = Math.min(2, unit.buff - unit.wakePower);
          if (amount > 0) effect({ amount, changes: [modify(unit, 'buff', unit.buff-amount), ...addLife(unit, amount)] });
          break;
        }
        case 'sablefin':
          (state.darkWater ??= {})[lane] = { seat };
          break;
        case 'moonstitch': {
          const [a,b] = outer.map(i => board[i][1]);
          if (!live(a) || !live(b) || a.boss || b.boss) break;
          const [west,east] = outer.map(i => board[i].slice());
          board[0][1] = b;
          board[2][1] = a;
          const event = effect({ targets: [a.id,b.id] });
          moved(seat, a, 0, 2, west, event);
          moved(seat, b, 2, 0, east, event);
          break;
        }
        case 'moorla': {
          if (board[lane].length !== 1) break;
          const target = neighbours(lane).map(i => board[i][0]).filter(u => live(u) && !u.boss && u.life < u.maxLife)
            .sort((a,b) => a.life - b.life)[0];
          if (target) move(seat, target, lane, id, lane);
          break;
        }
      }
    }

    // Only actual hits go into the arena's clash list. Keep the modifiers
    // nested on their hit so it always has one attacking pair per bridge.
    function clash(hit, rows, hurt) {
      const { lane } = hit;
      stage('clash', []);
      current = { event: tag(hit) };
      const attack = rows.map(([unit, rear], seat) => {
        const foe = rows[1-seat];
        let value = power(unit, foe);
        if (has(rear, 'talora') && cards[foe[0].id].faction === 'veil' && !unit.edge) {
          value += 1;
          emit(seat, rear.id, lane, { target: unit.id, amount: 1, changes: [change(unit.id, 'attack', value-1, value)] });
        }
        if (unit.id === 'orryx' && (!unit.spent || unit.charged)) {
          const next = unit.charged ? value + 3 : 0;
          if (!unit.spent) unit.charged = unit.spent = true;
          else delete unit.charged;
          emit(seat, unit.id, lane, { amount: next, changes: [change(unit.id, 'attack', value, next)] });
          value = next;
        }
        return weighed.has(lane) ? A.bridgeCard(unit.id, state.bridges).power : value;
      });
      const damage = rows.map(([unit, rear], seat) => {
        const opponent = rows[1-seat][0];
        let amount = hurt(attack[1-seat], unit) * (opponent.twin ? 2 : 1);
        if (soft.has(lane)) amount = Math.max(0, amount - 2);
        if (stitch.has(unit) && amount) {
          const saved = Math.min(2, amount);
          emit(seat, 'marn', lane, { target: unit.id, amount: saved, changes: [change(unit.id, 'damage', amount, amount-saved)] });
          amount -= saved;
        }
        if (has(rear, 'clapper') && amount > 2) {
          const share = Math.min(2, amount - 2);
          emit(seat, rear.id, lane, { target: unit.id, amount: share, changes: [change(unit.id, 'damage', amount, amount-share),
            modify(rear, 'life', Math.max(rear.guarded ? 1 : 0, rear.life-share))] });
          amount -= share;
        }
        if (unit.id === 'rivetusk' && rear && !unit.guarded && opponent.twin && amount > unit.life) {
          emit(seat, unit.id, lane, { target: rear.id, amount: amount-unit.life,
            changes: [change(rear.id, 'damage', amount-unit.life, 0)] });
        }
        return amount;
      });
      if (events.length) hit.effects = events;
      return damage;
    }

    function afterClash(list) {
      stage('score', list);
      for (const { seat, unit, grant, source } of delayed) {
        if (!live(unit)) continue;
        const diff = watch([unit]);
        grant();
        const targets = outer.map(i => sides[seat].board[i][0]).filter(live);
        emit(seat, unit.id, 1, { cause: source.eventId, amount: 1, targets: targets.map(u => u.id),
          changes: [...diff(), ...targets.map(u => modify(u, 'buff', u.buff + 1))] });
      }
      for (const { seat, unit, ally, lane } of handoffs) {
        const row = sides[seat].board[lane];
        if (row[0] === ally && row[1] === unit && canTurn(row, lane)) {
          emit(seat, unit.id, lane, { target: ally.id, changes: turn(row) });
        }
      }
      for (const seat of order) {
        const thread = locate(sides[seat], 'searloom');
        if (!thread || thread.unit.life < 2) continue;
        const friend = sides[seat].board[thread.lane][1-thread.row];
        if (friend?.life !== 1) continue;
        const amount = heal(friend, 2, home);
        emit(seat, thread.unit.id, thread.lane, { target: friend.id, amount, changes: [
          modify(thread.unit, 'life', thread.unit.life-1), change(friend.id, 'life', 1, friend.life)] });
      }
    }

    function afterScore(results) {
      // Snapshot who qualified at scoring. Movement cannot make a second
      // Mimble or Skifflet trigger, or change any of the three results.
      for (const seat of order) {
        const side = sides[seat], board = side.board;
        const waiting = board.flatMap((row, lane) => row.map((unit, index) => ({ unit, lane, ally: row[1-index] })));
        for (const { unit, lane, ally } of waiting) {
          const { id } = unit;
          if (id === 'loftling' && board[lane][1] === unit) roost.add(unit);
          if (!lastRound(state)) {
            const { totals } = results[lane];
            const penny = id === 'pennykin' && !unit.spent && totals[1-seat]-totals[seat] === 1;
            const ember = id === 'snuffin' && histories.has(unit) && side.energy > 0;
            if (penny || ember) {
              if (penny) unit.spent = true;
              side.bonusEnergy++;
              emit(seat, id, lane, { amount: 1, changes: [change(id, 'bonusEnergy', side.bonusEnergy-1, side.bonusEnergy)] });
            }
          }
          if (id === 'mimble' && !ally && !results[lane].winner) {
            move(seat, unit, neighbours(lane).find(i => open(i) && !board[i].length), id, lane);
          }
          if (id === 'skifflet' && !unit.spent && ally && ally.life < ally.maxLife && board[lane].includes(ally)) {
            const to = neighbours(lane).find(i => open(i) && board[i].length < 2);
            if (move(seat, ally, to, id, lane)) unit.spent = true;
          }
        }
      }
      follow();
      for (const seat of order) {
        const side = sides[seat], moved = moves[seat];
        const fin = locate(side, 'tollfin');
        if (fin && moved.has(fin.unit) && !fin.unit.spent && !lastRound(state) && (side.publicDraws ?? side.deck.length)) {
          fin.unit.spent = true;
          bonusDraw(state, tag({ type: 'ability', kind: 'home_tollfin', id: fin.unit.id, side: seat, lane: fin.lane, amount: 1,
            changes: [change(fin.unit.id, 'draws', 0, 1)] }), events, home);
        }
        const shell = locate(side, 'deepchorus');
        if (shell && moved.size >= 2) {
          const targets = [...moved].filter(live);
          const changes = targets.map(u => {
            const amount = heal(u, 1, home);
            return change(u.id, 'life', u.life-amount, u.life);
          });
          if (targets.length) emit(seat, shell.unit.id, shell.lane, { targets: targets.map(u => u.id), amount: 1, changes });
        }
      }
      for (const [unit, base] of savedBase) unit.base = base;
      for (const [lane, id] of copied) state.traits[lane].id = id;
      delete state.darkWater;
    }

    function roundStart() {
      // Resolve the private peek after all scheduled draws, when the
      // owner next sees the planning screen. A hidden slot has no face.
      for (const seat of peeks) {
        const side = sides[seat];
        if (typeof side.deck[0] === 'string') side.deckPeek = side.deck[0];
      }
      for (const seat of order) {
        for (const trace of sides[seat].traces) {
          if (!trace.strong && !trace.extra) continue;
          const hit = state.history.at(-1).events.find(e => e.type === 'hit' && e.lane === trace.lane && e.fallen[seat]);
          if (!hit) continue;
          for (const id of [trace.strong && 'marn', trace.extra && 'mulberryn'].filter(Boolean)) {
            const field = id === 'marn' ? 'prevention' : 'extraRound';
            const amount = id === 'marn' ? 2 : 1;
            emit(seat, id, trace.lane, { cause: hit.eventId, target: trace.friend, amount,
              changes: [change(trace.friend, field, 0, amount)] });
          }
        }
        const bird = locate(sides[seat], 'loftling');
        if (bird?.row !== 1 || !roost.has(bird.unit)) continue;
        const target = sides[seat].board[bird.lane][0];
        const amount = heal(target, 1, home);
        if (amount) emit(seat, bird.unit.id, bird.lane, { target: target.id, amount, changes: [change(target.id, 'life', target.life-amount, target.life)] });
      }
    }

    const home = { stage, tag, watch, observe, placements, damage, hurtBy, reveal, moved, follow, endReveal, extraDraw,
      wake, clash, afterClash, afterScore, overheal, roundStart, canTurn, score: seat => score(state, seat, emit) };
    return home;
  }

  A.wayHomeEffects = { begin, score };
})();
