// Public live rivals search for a human first. A house rival may fill an empty seat after five seconds.
// The server holds the one true copy of the match. Each player is sent only what they may know: their own hand and
// deck, the board, and how many cards the rival holds. A rival's cards are shown when the round is decided, not before.
// Nothing a player types ever reaches another player: eight fixed emotes, and the two name words they already have.
// Two friends can also meet by a room code one of them reads to the other: to play each other, or to stand together
// against a Warden (see rival-coop.mjs). A room lives in memory only, for a few minutes, and is never written down.
import { randomBytes, randomInt } from 'node:crypto';
import { coopRules, WARDENS, HOME, LOANS } from './rival-coop.mjs';
import { WAIT_FOR_HUMAN } from './live-pool.mjs';

export const ROUND_MS = 40e3, GRACE_MS = 2500, READY_MS = 45e3, AWAY_MS = 8e3, GONE_MS = 45e3, QUEUE_MS = 6e3, EMOTES = 8, EMOTE_GAP_MS = 2500, ROOM_MS = 10 * 60e3, ROOM_LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ROOM_LENGTH = 5;
export const deckVersion = ids => [...ids].sort().join('.');
const pass = () => ({ plays: [], wake: null });
// Only the old embedded build has no protocol marker. Unknown versions never fall back to instant start.
const protocolOf = body => body?.roomProtocol === undefined ? 1 : body.roomProtocol === 2 ? 2 : 0;
const bridgeClient = body => body?.bridgeVersion === 1;
export const wayHomeClient = body => body?.wayHomeVersion === 1 && bridgeClient(body) && globalThis.Animyth?.wayHomeEnabled === true;
export const compatibleDeck = (deck, home) => deck.every(id => {
  const card = globalThis.Animyth.cards[id];
  return card?.wave === 1 || (home && card?.wave === 2);
});
const compatible = (state, body) => (!state.bridges || bridgeClient(body)) && (!state.wayHome || wayHomeClient(body));
const updateRoomClient = () => [409, {error:'room-version'}];

const hiddenCards = count => Array.from({ length: count }, () => ({ hidden: 1 }));
export function duelView(source, side) {
  const state = structuredClone({...source,history:[]}), [mine, theirs] = side === 0 ? state.sides : [state.sides[1], state.sides[0]];
  mine.deckName = 'yourDeck'; theirs.deckName = 'Rival';
  theirs.hand = hiddenCards(theirs.hand.length); theirs.deck = hiddenCards(theirs.deck.length);
  delete theirs.peek;
  delete theirs.deckPeek;
  delete theirs.discount;
  // Neither seat learns its future order. Send earned draws only after both plans lock.
  if (state.bridges) mine.deck = hiddenCards(mine.deck.length);
  return { ...state, sides: [mine, theirs], firstPriority: side === 0 ? state.firstPriority : 1 - state.firstPriority, outcome: state.outcome === null ? null : side === 0 ? state.outcome : 0 - state.outcome, history: [] };
}

export const cleanPlan = (plan, bridges, wayHome = false) => {
  if (!plan || !Array.isArray(plan.plays) || plan.plays.length > 12) return null;
  const mine = { plays: [], wake: typeof plan.wake === 'string' ? plan.wake : null };
  for (const play of plan.plays) {
    const clean = { id: String(play?.id), lane: Number(play?.lane) };
    if (play?.cover !== undefined) {
      if (!wayHome || play.cover !== true || !Number.isInteger(play.lane)) return null;
      clean.cover = true;
    }
    if (play?.destination !== undefined) {
      if (!bridges || !Number.isInteger(play.destination)) return null;
      clean.destination = play.destination;
    }
    mine.plays.push(clean);
  }
  if (Number.isInteger(plan.call)) mine.call = plan.call;
  return mine;
};

export function liveRoutes({ db, now, allowed, tidy, standing, settle: scoreMatch, publicPlayer, battle, seeded, pool, refreshBoards, metric = () => {}, evenBuilds = (a, b) => [a, b], leadFaction = () => null,
  cards = globalThis.Animyth.cards, playable = globalThis.Animyth.playable, factions = globalThis.Animyth.factions }) {
  const coop = coopRules({ battle, cards, playable, factions });

  // Waiting players and running matches are kept in memory; a match is also written down whenever it changes,
  // so a restart of the server does not end it.
  const queue = new Map(), matches = new Map(), seat = new Map();
  // Only authenticated clients can refresh presence. Never infer it from seats,
  // saved games or standings, which can include AI and disconnected players.
  const online = new Map(), privateOnline = new Map(), presenceMs = 20_000;
  function prunePresence(time) {
    // Refreshing moves an account to the end, so only expired entries are scanned.
    for (const group of [online, privateOnline]) {
      for (const [id, at] of group) {
        if (time - at < presenceMs) break;
        group.delete(id);
      }
    }
  }
  function seen(id, time, group = online) {
    group.delete(id);
    group.set(id, time);
  }
  // These gauges are calculated on the server at read time. Private polls must
  // never contribute to the public matchmaking presence shown to players.
  function liveSummary() {
    const time = now();
    prunePresence(time);
    let queued = 0, running = 0;
    for (const entry of queue.values()) {
      if (!entry.friend && !entry.room && !entry.replay && !entry.paused && time - entry.polled <= QUEUE_MS) queued++;
    }
    for (const match of matches.values()) if (!match.done) running++;
    return { online: new Set([...online.keys(), ...privateOnline.keys()]).size, queued, running };
  }

  // Aggregate at the transition, never on a client retry, replay or mirrored
  // result. Only counters and fixed catalogue keys leave this module.
  function count(key, amount = 1) {
    try { metric('live_' + key, amount); } catch { /* Reporting cannot interrupt a match. */ }
  }
  function started(match) {
    count(match.coop ? 'coop' : match.friendly ? 'friend' : match.ai ? 'ai' : 'human');
    for (const [side, id] of match.players.entries()) {
      if (id === match.ai) continue;
      // The public opponent/teammate view already contains the deck's main
      // element. We never need the deck signature or a custom deck name.
      const element = (match.coop ? match.mates : match.faces)[1 - side].faction;
      if (Object.hasOwn(factions,element)) count('deck_' + element);
      if (match.friendly) continue;
      const entry = queue.get(id);
      if (!entry) continue;
      const ms = Math.max(0, match.created - entry.at);
      count('wait_n');
      if (ms > 0) count('wait_ms', ms);
      if (ms < WAIT_FOR_HUMAN) count('wait_fast');
      if (ms >= 10_000) count('wait_slow');
    }
  }
  function recordFinish(match, abandoned) {
    if (abandoned) { count('abandoned'); return; }
    count('complete');
    const elapsed = match.ended - match.created;
    if (elapsed > 0) count('duration_ms', elapsed);
    const result = (kind, realm, outcome) => {
      if (Object.hasOwn(WARDENS, realm))
        count(kind + '_' + realm + '_' + (outcome === 1 ? 'win' : outcome === -1 ? 'loss' : 'draw'));
    };
    const { outcome, sides } = match.state;
    if (match.coop) result('warden', match.coop.realm, outcome);
    else {
      // One perspective per human seat, classified by their opponent's realm.
      result('vs', sides[1].realm, outcome);
      if (!match.ai) result('vs', sides[0].realm, -outcome);
    }
  }
  const activeMatches = new WeakSet();
  function resolved(match, events, overtime) {
    if (match.bot.every(Boolean)) return;
    count('rounds');
    if (overtime) count('overtime');
    // A selected Wake may be lost before reveal. Count only effects that
    // actually fired. After takeover a joint team effect has no certain owner.
    for (const event of events) {
      if (match.coop ? event.side !== 0 || match.bot.some(Boolean)
        : match.bot[event.side] || (match.ai && event.side === 1)) continue;
      if (event.type === 'wake' || event.type === 'call') count(event.type);
      if (event.type === 'ability' && event.kind && event.kind !== 'drainHeal')
        count('ability_' + event.kind.toLowerCase());
    }
    for (const side of [0, 1]) {
      if (match.bot[side] || (match.ai && side === 1)) continue;
      const plan = match.shown.plans[side];
      // A client pass (including an empty plan) is not a missed server deadline.
      if (!match.plans[side]) count('timeout');
      if (plan.plays.length && !activeMatches.has(match)) {
        activeMatches.add(match);
        count('active');
      }
      if (plan.plays.length >= 2) count('multi');
      const elements = [];
      for (const {id} of plan.plays) {
        if (!Object.hasOwn(cards, id)) continue;
        count('card_' + id);
        elements.push(cards[id].faction);
      }
      // A pair is a co-occurrence in one player's resolved turn. Count each
      // combination once, even if a third card shares one of those elements.
      elements.sort();
      const pairs = new Set();
      for (let i = 0; i < elements.length; i++) {
        for (let j = i + 1; j < elements.length; j++) pairs.add(elements[i] + '_' + elements[j]);
      }
      for (const pair of pairs) count('pair_' + pair);
    }
  }
  // Observe gaps only after the seat has actually contacted this process.
  // A slow first load or a restart is not, on its own, a reconnection.
  const gaps = new WeakMap();
  function contact(match, side, time, active) {
    if (!match.done && !match.bot[side] && !(match.ai && side === 1)) {
      let state = gaps.get(match);
      if (!state) gaps.set(match, state = []);
      if (state[side] === 'here' && time - match.last[side] > AWAY_MS) {
        state[side] = 'away';
        count('away');
      }
      if (active) {
        if (state[side] === 'away') count('reconnect');
        state[side] = 'here';
      }
    }
    if (active) match.last[side] = time;
  }
  // Open rooms, by their code: who made it, when, and what it is for. Kept in memory only.
  const rooms = new Map(), membership = new Map(), closed = new Map();

  // Per-match only. Never serialize a choice, an acknowledgement, or an emote preference in the database.
  const gatherings = new WeakMap();
  const cheersWindow = 90_000;
  function invitation(player, body, allowMascot = false, wayHome = false) {
    if (body?.celebrate !== true || player.hidden) return null;
    const id = allowMascot && body.mascot;
    if (typeof id !== 'string' || !playable.includes(id) || !compatibleDeck([id],wayHome)) return { mascot:null };
    // A mascot may be any owned legend, including one outside the deck. Never consult the hand, or
    // echo an edition, bond, picture, name, rarity or finish provided with the invitation.
    const holding = JSON.parse(db.prepare('select cards from owned where player = ?').get(player.id)?.cards ?? '{}')[id];
    if (!holding?.copies) return { mascot:null };
    const finish = ['premium','gold','foil'].includes(holding.finish) ? holding.finish : 'standard';
    return { mascot: { id, finish } };
  }
  function gather(match, invitationA, invitationB) {
    if (match.friendly && invitationA && invitationB && !match.players.some(id=>rowOf(id)?.hidden)) {
      gatherings.set(match, { mascots:[invitationA.mascot,invitationB.mascot], stars:[false,false] });
    }
    return match;
  }
  // Score one shared memory directly from the resolved round. Prefer a shared bridge, then a close
  // clash, then a real play. The chooser never sees private hands or pending decisions.
  function rememberPlay(match) {
    const party = gatherings.get(match);
    if (!party) return;
    if (match.bot.some(Boolean)) { gatherings.delete(match); return; }
    const {round,events,lanes} = match.state.history.at(-1);
    function consider(weight, moment) {
      if (weight >= (party.weight ?? -1)) { party.weight=weight; party.moment={ round, ...moment }; }
    }
    if (match.coop && lanes[1].winner===1) {
      const pair = match.state.sides[0].board[1];
      if (pair.some(unit=>unit.owner===0) && pair.some(unit=>unit.owner===1))
        consider(300 + lanes[1].value, {kind:'together',ids:pair.map(unit=>unit.id),lane:1,points:lanes[1].value});
    }
    for (const event of events) {
      if (event.type==='play' && (!match.coop || event.side===0))
        consider(1,{kind:'play',ids:[event.id],lane:event.lane});
      if (event.type==='wake' && (!match.coop || event.side===0))
        consider(30,{kind:'wake',ids:[event.id],lane:event.lane});
      if (event.type!=='hit') continue;
      const lost = event.lifeBefore.map((life,i)=>Math.min(life-Number(Boolean(event.guarded?.[i])),event.damage[i]));
      // In co-op tell the players' side of the story. The Warden is never the hero of their moment.
      const edge = lost.findIndex((damage,i)=>(!match.coop || i===0) && damage>0 && event.lifeBefore[i]-damage===1);
      const first=match.coop ? 0 : edge>=0 ? edge : lost[0]>lost[1] ? 1 : 0;
      const ids=[event.ids[first],event.ids[1-first]];
      consider((edge<0 ? 50 : 150)+Math.min(49,match.coop ? lost[1] : lost[0]+lost[1]),
        {kind:edge<0?'clash':'last-heart',ids,lane:event.lane,points:lost[1-first]});
    }
    party.mascots.forEach((star,side)=>{
      if (!star || star.played) return;
      const play=match.shown.plans[side].plays.find(p=>p.id===star.id);
      if (play) star.played={round,lane:play.lane};
    });
  }
  function celebration(match, side) {
    const party=gatherings.get(match), other=1-side;
    if (!party) return null;
    const reply = { mascot:party.mascots[other] };
    if (!match.done) return reply;
    const waiting = queue.get(match.players[other]);
    const ended = now()-match.ended >= cheersWindow;
    const here = !ended && seat.get(match.players[other]) === match.id;
    return { ...reply, moment:party.moment, sent:party.stars[side], received:party.stars[other],
      ended, here, again:here && waiting?.replay===match.id && now()-waiting.polled<=QUEUE_MS };
  }
  const save = db.prepare('insert into live (id, a, b, data, done, started, pairing) values (?, ?, ?, ?, ?, ?, ?) on conflict(id) do update set data = excluded.data, done = excluded.done');
  const keep = match => save.run(match.id, match.players[0], match.players[1], JSON.stringify(match), match.done ? 1 : 0,
    match.created, match.friendly ? 'private' : match.ai ? 'ai' : 'public');
  for (const row of db.prepare('select data from live where done = 0').all()) {
    const match = JSON.parse(row.data);
    // A restart with the expansion switched off must not replay newer
    // cards under older rules. Leave the persisted match intact.
    if (match.state.wayHome && !globalThis.Animyth.wayHomeEnabled) continue;
    // Reconstruct from public rounds rather than persisting a tracking flag.
    // A previous takeover is ambiguous, so prefer missing a start to recounting it.
    if (match.state.history?.some(r => r.events?.some(e => e.type === 'play'
      && (e.side === 0 || (!match.coop && !match.ai))))) activeMatches.add(match);
    // After a restart everyone gets a fresh moment to come back.
    match.last = [now(), now()]; match.readyBy = now() + READY_MS; match.startAt = null;
    matches.set(match.id, match); for (const id of match.players) if (id !== match.ai) seat.set(id, match.id);
  }
  const rowOf = id => db.prepare('select * from players where id = ?').get(id);
  const deckOf = id => db.prepare('select * from decks where player = ?').get(id);
  const validDeck = (id, wayHome) => {
    const row = deckOf(id);
    return !!row && compatibleDeck(JSON.parse(row.deck), wayHome);
  };

  // ---- What one player may see ----
  // The match as the player at this seat sees it: they are always "you" (side 0). The rival's hand and deck are
  // only counted, never named. Only a reconnect gets the public rounds. No phases, saved plans or draws.
  function revealedRounds(match, side) {
    const flip = side===1 && !match.coop;
    const pair = values => flip ? [values[1],values[0]] : [...values];
    const owned = new Set();
    function eventForSeat(event) {
      const {type, lane} = event;
      // Extend the explicit public projection only with engine-generated
      // history. Card faces learned from private draws stay on the owner.
      const extra = {};
      if (match.state.wayHome) {
        for (const key of ['eventId','phase','cause','source','from','to']) {
          if (event[key] !== undefined) extra[key] = event[key];
        }
        if (event.changes) extra.changes = event.changes.map(({target,field,before,after,delta,source}) =>
          ({ target, field, before, after, delta, ...(source && { source }) }));
        if (event.effects) extra.effects = event.effects.map(eventForSeat).filter(Boolean);
      }
      if (type==='hit') {
        const hit = { type, lane, ...extra };
        for (const key of ['ids','damage','lifeBefore','fallen','twin','guarded'])
          if (event[key]) hit[key] = pair(event[key]);
        if (match.state.wayHome) {
          if (event.rear) hit.rear = pair(event.rear);
          hit.targets = hit.source = hit.ids;
          if (flip && hit.changes) hit.changes = [...hit.changes.slice(0,2).reverse(), ...hit.changes.slice(2).reverse()];
        }
        if (event.carry) hit.carry = pair(event.carry).map(c=>c && ({id:c.id,damage:c.damage,fallen:c.fallen}));
        return hit;
      }
      if (!['play','ability','wake','call'].includes(type)) return null;
      const item = { type, lane, side:flip ? 1-event.side : event.side, ...extra };
      for (const key of ['id','kind','target','amount','count','destination','fallen','protectedId'])
        if (event[key]!==undefined) item[key] = event[key];
      for (const key of ['ids','targets']) if (event[key]) item[key]=[...event[key]];
      if (type==='play' && item.side===0) {
        // Old saves may predate ownership on play events. Loan roles have disjoint decks. For
        // earlier co-op saves never award another player's play on an uncertain attribution.
        const role=match.coop?.roles?.[side];
        if (!match.coop || event.owner===side || (event.owner==null && role && LOANS[role]?.includes(item.id)))
          owned.add(item.id);
      }
      return item;
    }
    const history=match.state.history.map(({round,events,scored,lanes})=>({
      round, events:events.map(eventForSeat).filter(Boolean), scored:pair(scored),
      lanes:lanes.map(({winner,totals,value})=>({winner:flip ? 0-winner : winner, totals:pair(totals), value}))
    }));
    return {history,ownedPlays:[...owned]};
  }
  function view(match, side) {
    return match.coop ? teamView(match, side) : duelView(match.state, side);
  }
  // Co-op: the team is always "you". A player sees their own hand, their own cards left, their own energy and
  // Awakening; every legend on the team's bridges is marked as theirs or their friend's. The Warden's hand stays hidden.
  function teamView(match, side) {
    const state = coop.own({...match.state,history:[]}, match.coop, side), [mine, theirs] = state.sides;
    mine.deckName = 'yourDeck';
    for (const unit of mine.board.flat()) { unit.mate = unit.owner !== side; delete unit.owner; }
    theirs.hand = hiddenCards(theirs.hand.length); theirs.deck = hiddenCards(theirs.deck.length);
    return { ...state, history: [] };
  }
  const face = (row, friendly, deck = []) => ({ live: true, training: false, friendly, name: row.hidden || row.name0 == null ? null : [row.name0, row.name1], look: row.hidden ? null : row.look, realm: row.realm, faction: leadFaction(deck), ...standing(row.points) });
  const both = (side, plan, other = pass()) => side === 0 ? [plan, other] : [other, plan];

  // ---- The end of a match: the same points and strength rules as a match against a stored deck, for both players ----
  function settle(match) {
    if (match.ai) {
      // One durable commit for both standings and the seat release, including a process restart.
      // An abandoned fallback cannot play itself to farm wins, weekly pieces or a board position.
      const human = rowOf(match.players[0]), outcome = match.state.outcome;
      const abandoned = match.bot[0] || !match.state.history.some(r=>r.events.some(e=>e.type==='play' && e.side===0));
      db.exec('begin immediate');
      try {
        let result = null;
        if (human && !abandoned) {
          result = scoreMatch(human, outcome, null, match.versions[0], {rating:match.aiRating,rd:100});
          pool.record(match.ai, -outcome);
        }
        const finished = {...match, done:true, ended:now(), results:[result,null]};
        keep(finished);
        db.exec('commit');
        Object.assign(match,finished);
        recordFinish(match, abandoned);
        refreshBoards();
      } catch (error) {
        db.exec('rollback');
        throw error;
      }
      return;
    }
    const outcome = match.state.outcome, rows = match.players.map(rowOf);
    // Both seats and the finished match commit together. Rate both against the same pre-match snapshot.
    db.exec('begin immediate');
    try {
      const results = rows.map((player, side) => {
        if (!player) return null;
        const mine = side === 0 ? outcome : 0 - outcome;
        return match.friendly ? { friendly: true, change: 0, me: publicPlayer(player), ...(match.coop ? { coop: true, outcome } : {}) }
          : scoreMatch(player, mine, match.players[1 - side], match.versions?.[side], rows[1 - side]);
      });
      const finished = { ...match, results, done: true, ended: now() };
      keep(finished);
      db.exec('commit');
      Object.assign(match, finished);
      recordFinish(match, match.bot.some(Boolean));
    } catch (error) {
      db.exec('rollback');
      throw error;
    }
  }

  // ---- The clock of a match. Nothing runs on its own: every call from a player, and a slow sweep, moves it on. ----
  function advance(match) {
    if (!match.done && match.state.outcome !== null) settle(match); // Retry a rolled-back settlement without another round.
    for (let turn = 0; turn < 12 && !match.done; turn += 1) {
      const time = now();
      // A player silent for a long while has left: the computer plays the rest for them.
      for (const side of [0, 1]) {
        contact(match, side, time, false);
        if (!(match.ai && side===1) && !match.bot[side] && time - match.last[side] > GONE_MS) {
          match.bot[side] = true; match.changed = true; count('disconnect');
        }
      }
      if (match.ai && match.bot[0]) { settle(match); break; }
      const here = side => (match.ai && side===1) || match.bot[side] || match.ready[side] >= match.state.round;
      // The round's clock starts when both have seen the last round play out, or after a fair wait.
      if (match.startAt === null) {
        if (!(here(0) && here(1)) && time < match.readyBy) break;
        match.startAt = time; match.changed = true;
        if (match.ai) match.thinkUntil = time + pool.thinkMs(match.state, match.ai);
      }
      const deadline = match.startAt + ROUND_MS;
      // An original computer seat is distinct from a disconnected player. The clock
      // and choice are independent of when (or what) the other seat submits.
      if (match.ai && !match.plans[1] && time >= match.thinkUntil) {
        match.plans[1] = pool.plan(match.state, match.ai);
        match.changed = true;
      }
      for (const side of [0, 1]) {
        if (match.plans[side] || !match.bot[side]) continue;
        // The computer answers once the other player has chosen, so it never hurries anyone.
        if (match.plans[1 - side] || match.bot[1 - side] || time >= deadline) { match.plans[side] = match.coop ? coop.choose(match.state, match.coop, side) : battle.choosePlan(match.state, side); match.changed = true; }
      }
      if (!(match.plans[0] && match.plans[1]) && time < deadline + GRACE_MS) break;
      // Time is up: whoever has not chosen passes the round.
      const plans = match.plans.map(plan => plan ?? pass()), passed = match.plans.map(plan => !plan);
      let next, overtime = false;
      if (match.coop) {
        // Co-op: the two plans become the team's one, and the Warden answers. What each player needs to play the
        // round out on their own screen is kept until both have seen it.
        try { next = coop.resolve(match.state, match.coop, plans); }
        catch { plans[0] = pass(); plans[1] = pass(); passed[0] = passed[1] = true; next = coop.resolve(match.state, match.coop, plans); }
        match.shown = { round: match.state.round, plans, passed, team: next.team, foe: next.foe, played: next.played, waker: next.waker, kept: next.kept, first: next.first,
          energy: match.state.sides[0].energy, wakes: match.state.sides[0].wakes };
        match.coop = next.coop;
      } else {
        try { next = battle.resolveRound(match.state, plans, false); }
        catch { plans[0] = pass(); plans[1] = pass(); passed[0] = passed[1] = true; next = battle.resolveRound(match.state, plans, false); }
        match.shown = { round: match.state.round, plans, passed };
        if (match.state.bridges) {
          match.shown.draws = match.state.sides.map((s, i) => s.deck.slice(0, s.deck.length - next.state.sides[i].deck.length));
          // A discounted play has to validate on the other client. Never disclose an unplayed discount.
          match.shown.discounts = match.state.sides.map((s, i) => plans[i].plays.some(p => p.id === s.discount) ? s.discount : null);
          if (match.state.round === 6 && next.state.outcome === 0) {
            const decks = match.versions.map(version => version.split('.'));
            next.state = battle.openOvertime(next.state, decks, () => randomInt(2 ** 32) / 2 ** 32);
            overtime = true;
          }
        }
      }
      resolved(match, next.state.history.at(-1).events, overtime);
      match.state = next.state; match.plans = [null, null]; match.startAt = null; match.readyBy = time + READY_MS; match.changed = true;
      rememberPlay(match);
      if (match.state.outcome !== null) { settle(match); break; }
      if (!(match.bot[0] && match.bot[1])) break;
    }
    if (match.changed) { delete match.changed; if (!match.done) keep(match); }
    return match;
  }
  function sweep() {
    prunePresence(now());
    for (const [id, entry] of queue) if (now() - entry.polled > QUEUE_MS) queue.delete(id);
    for (const room of rooms.values()) if (now() >= room.until) endRoom(room, 'expired');
    for (const [key, note] of closed) if (now() >= note.until) closed.delete(key);
    for (const match of matches.values()) {
      if (!match.done) advance(match);
      // A finished match is kept a short while, so both players can read the result.
      if (match.done && now() - match.ended > 10 * 60e3) { matches.delete(match.id); for (const id of match.players) if (seat.get(id) === match.id) seat.delete(id); }
    }
    db.prepare('delete from live where done = 1 and started < ?').run(now() - 864e5);
  }
  setInterval(sweep, 5000).unref();

  function begin(a, b, friendly, ai = null, bridges = false, wayHome = false) {
    const rows = [rowOf(a), ai ?? rowOf(b)], home = deckOf(a), id = randomBytes(12).toString('base64url');
    const decks = [home, ai ? {deck:JSON.stringify(ai.deck), build:JSON.stringify(ai.build), call:home.call ? ai.call : null} : deckOf(b)];
    const displays = decks.map((deck, side) => deck.display && !rows[side].hidden ? JSON.parse(deck.display) : {});
    const state = battle.createMatch(randomBytes(1)[0] % 2, {
      bridges: bridges === true, wayHome,
      deck: JSON.parse(decks[0].deck), foe: JSON.parse(decks[1].deck), random: bridges ? () => randomInt(2 ** 32) / 2 ** 32 : seeded(randomBytes(4).readUInt32LE(0)), keeper: 1,
      gifts: evenBuilds(JSON.parse(decks[0].build), JSON.parse(decks[1].build)), calls: [decks[0].call, decks[1].call], realms: [rows[0].realm, rows[1].realm], foeName: 'Rival',
    });
    const match = { id, players: [a, b], friendly, versions: decks.map(d => deckVersion(JSON.parse(d.deck))), state, created: now(), last: [now(), now()], ready: [0, 0], bot: [false, false], plans: [null, null], startAt: null, readyBy: now() + READY_MS,
      shown: null, emotes: [null, null], displays, faces: [1, 0].map(side => ({
        ...face(rows[side], friendly, JSON.parse(decks[side].deck)), artifact: displays[side].artifact, sigil: displays[side].sigil,
      })), results: null, done: false };
    if (ai) {
      match.ai = ai.id;
      match.aiRating = ai.rating;
      match.faces[0].ai = true;
    }
    keep(match);
    started(match);
    if (!friendly && !ai) pool.paired();
    matches.set(id, match);
    for (const player of ai ? [a] : [a,b]) { seat.set(player, id); queue.delete(player); }
    return match;
  }
  // Deal before consent. Both previews and the actual match use the same orders, including after a role swap.
  function loanOrders() {
    return Object.fromEntries(Object.entries(LOANS).map(([role, deck]) => {
      const dealt = battle.createMatch(0, { deck: [...deck], random: seeded(randomBytes(4).readUInt32LE(0)), gifts: [[], []] }).sides[0];
      return [role, [...dealt.hand, ...dealt.deck]];
    }));
  }
  function beginCoop(a, b, realm, roles, orders) {
    const rows = [a, b].map(rowOf), id = randomBytes(12).toString('base64url');
    const decks = roles ? roles.map(role => orders[role]) : [a,b].map(player=>JSON.parse(deckOf(player).deck));
    const owned = roles ? [] : Object.keys(JSON.parse(db.prepare('select cards from owned where player = ?').get(b)?.cards ?? '{}'));
    const made = coop.create({ decks, roles, owned, realm, random: seeded(randomBytes(4).readUInt32LE(0)), index: randomBytes(1)[0] % 2 });
    // Older servers restore faces verbatim but do not know the new role field. Keep a loan marker
    // on the Warden so a returning client still treats this battle as practice during rollback.
    const warden = { live: true, training: false, friendly: true, coop: true, loan: Boolean(roles), warden: WARDENS[realm].boss, realm, faction: realm, name: null, look: null };
    const mate = side => ({ ...face(rows[side], true, decks[side]), home: HOME[side] });
    const match = { id, players: [a, b], friendly: true, coop: made.coop, state: made.state, created: now(), last: [now(), now()], ready: [0, 0], bot: [false, false], plans: [null, null], startAt: null, readyBy: now() + READY_MS,
      shown: null, emotes: [null, null], faces: [warden, warden], mates: [mate(1), mate(0)], results: null, done: false };
    matches.set(id, match); for (const player of [a, b]) { seat.set(player, id); queue.delete(player); }
    keep(match);
    started(match);
    return match;
  }
  // A room code: five letters and digits that cannot be mistaken for each other, not in use right now.
  function roomCode() {
    for (let tries = 0; tries < 20; tries += 1) {
      const code = Array.from(randomBytes(ROOM_LENGTH), byte => ROOM_LETTERS[byte % ROOM_LETTERS.length]).join('');
      if (!rooms.has(code) && !closed.has(code)) return code;
    }
    return null;
  }
  // The ten-minute invitation is independent of matchmaking heartbeats. Consent, unlike membership,
  // lapses when a player leaves the screen. A late arrival still gets two minutes to review the deal.
  function openRoom(host, mode, realm, roomProtocol, wayHome = false) {
    const code = roomCode();
    if (!code) return null;
    const time = now();
    const room = { code, players: [host], at: time, until: time + ROOM_MS, mode, realm, roomProtocol, wayHome,
      ready: [false, false], last: [time, 0], revision: 1 };
    queue.delete(host); seat.delete(host);
    rooms.set(code, room); membership.set(host, code);
    return room;
  }
  function admit(room, guest, roles = Object.keys(LOANS)) {
    seat.delete(guest); queue.delete(guest);
    room.players.push(guest); membership.set(guest, room.code);
    room.until = Math.max(room.until, now() + 120e3);
    if (room.mode === 'coop') { room.roles = [...roles]; room.orders = loanOrders(); }
  }
  function endRoom(room, reason) {
    rooms.delete(room.code);
    for (const id of room.players) membership.delete(id);
    if (reason) closed.set(room.code, { reason, until: now() + ROOM_MS });
  }
  function closeRoom(id) {
    const room = rooms.get(membership.get(id));
    if (room) endRoom(room, 'cancelled');
  }
  function validRoom(code) {
    const room = rooms.get(code);
    if (room && now() >= room.until) { endRoom(room, 'expired'); return null; }
    return room;
  }
  function roomNote(room, id, visible = true) {
    const side = room.players.indexOf(id), other = 1 - side, time = now();
    for (const i of [0, 1]) if (time - room.last[i] > AWAY_MS) room.ready[i] = false;
    if (visible) room.last[side] = time;
    else { room.ready[side] = false; room.last[side] = 0; }
    const note = { waiting: true, waited: time - room.at, room: room.code, mode: room.mode, realm: room.realm,
      ...(room.wayHome && { wayHomeVersion: 1 }),
      roomProtocol: room.roomProtocol, celebrate: room.roomProtocol===2, versionMismatch: !room.players[1] && time < room.mismatchUntil,
      left: Math.max(0, room.until - time), paired: room.players.length === 2, host: side === 0, revision: room.revision,
      here: time - room.last[other] <= AWAY_MS, accepted: room.ready[side], friendReady: room.ready[other] };
    // Only the owner can restore their selected mascot on reconnect. A friend's choice stays
    // private until the match has begun with both sides willing to exchange reactions.
    if (note.accepted && room.invites?.[side]) note.myMascot = room.invites[side].mascot?.id ?? null;
    if (note.paired && room.roles) {
      note.role = room.roles[side]; note.home = HOME[side];
      note.loans = Object.fromEntries(Object.entries(room.orders).map(([role, deck]) => [role, deck.map(id => ({ id, cost: cards[id].cost }))]));
    }
    return note;
  }
  // Someone else who is waiting right now: my friend who waits for me, or a stranger of about my strength.
  function meet(player, canStartAI = false) {
    const mine = queue.get(player.id);
    // Whoever waits in a room is found by its code and by nothing else.
    if (!mine || mine.room || mine.replay) return null;
    const time = now();
    if (mine.paused) return null;
    const waiting = [...queue.entries()].filter(([id, entry]) => id !== player.id && !entry.paused && !entry.room && !entry.replay &&
      entry.wayHome === mine.wayHome && time - entry.polled <= QUEUE_MS && !seat.has(id));
    if (mine.friend) {
      const pair = waiting.find(([id, entry]) => id === mine.friend && entry.friend === player.id);
      return pair && validDeck(pair[0], mine.wayHome)
        ? gather(begin(pair[0], player.id, true, null, mine.bridges && pair[1].bridges, mine.wayHome),pair[1].invite,mine.invite) : null;
    }
    // At the deadline widen the skill band before considering a house rival.
    // A human arriving on the boundary can claim the waiting seat on that very join.
    const due = entry => entry.allowAI && time - entry.at >= WAIT_FOR_HUMAN;
    let best, distance = Infinity;
    for (const [id, entry] of waiting) {
      if (entry.friend) continue;
      const gap = Math.abs(entry.strength - mine.strength), diff = Math.abs(entry.rating - mine.rating);
      if (!due(mine) && !due(entry) && (gap>6 || diff>(time-Math.min(entry.at,mine.at)>15e3 ? 700 : 350))) continue;
      const cost = gap * 15 + diff;
      if (cost < distance && validDeck(id, mine.wayHome)) { best = id; distance = cost; }
    }
    // A compatible human always takes priority. Agree on the rules once, before dealing.
    if (best) return begin(best, player.id, false, null, mine.bridges && queue.get(best).bridges, mine.wayHome);
    if (!canStartAI || !due(mine)) return null;
    const ai = pool.pick(player, mine.strength, mine.wayHome);
    return ai ? begin(player.id, ai.id, false, ai, mine.bridges, mine.wayHome) : null;
  }
  function waitingForMatch(entry) {
    const waited = now() - entry.at;
    return [200, {waiting:true, waited, friend:Boolean(entry.friend),
      ...(entry.allowAI ? {aiAfterMs:pool.limit() && waited < WAIT_FOR_HUMAN ? WAIT_FOR_HUMAN-waited : null} : {})}];
  }
  const current = player => { const match = matches.get(seat.get(player.id)); return match && match.players.includes(player.id) ? match : null; };

  // Recheck the other seat for matches opened before a privacy change or a server update.
  const privacy=db.prepare('select hidden from players where id=?');
  // What a player is told on every call while in a match. `have` is the round their game is showing.
  function tell(match, player, body) {
    const side = match.players.indexOf(player.id), other = 1 - side, time = now();
    contact(match, side, time, true);
    if (Number.isInteger(body?.ready) && body.ready > match.ready[side] && body.ready <= match.state.round) match.ready[side] = body.ready;
    advance(match);
    const answer = { match: match.id, round: match.state.round, over: match.done, friendly: match.friendly, rival: match.faces[side],
      left: match.startAt === null ? null : Math.max(0, match.startAt + ROUND_MS - time), limit: ROUND_MS,
      locked: [Boolean(match.plans[side]), Boolean(match.plans[other])],
      rivalAway: !match.bot[other] && time - match.last[other] > AWAY_MS, rivalGone: match.bot[other], taken: match.bot[side] };
    if (match.ai) { answer.rivalAway = false; answer.rivalGone = false; }
    const privatePeer = !match.ai && privacy.get(match.players[other])?.hidden !== 0;
    if (privatePeer) {
      if (!match.coop) answer.rival={...answer.rival,name:null,look:null,artifact:undefined,sigil:undefined};
      if (gatherings.delete(match)) answer.celebration=null;
    }
    const emote = match.emotes[other];
    if (emote && time - emote.at < 6000) answer.emote = { id: emote.id, n: emote.n };
    // Co-op: the other player is a friend on my side. What I hold alone, what we share, and who leads this round.
    if (match.coop) answer.coop = { role: match.coop.roles?.[side], realm: match.coop.realm, home: HOME[side], shared: 1, lead: coop.lead(match.state, match.coop) === side, wakes: match.coop.wakes[side],
      mate: { ...match.mates[side], ...(privatePeer?{name:null,look:null}:{}), hand: match.coop.hands[other].length, wakes: match.coop.wakes[other] }, lent: side === 1 ? match.coop.lent : [] };
    // The round this player is still showing has been decided: here is what the rival played, and the match after it.
    if (match.shown && body?.have === match.shown.round && match.coop) {
      // The team's whole plan comes back, with my friend's cards named, so the round can be played out here.
      const shown = match.shown;
      answer.decided = { round: shown.round, bot: shown.foe, mine: shown.team, next: view(match, side),
        team: { cards: shown.played[other], energy: shown.energy, wakes: shown.wakes, woke: shown.waker === null ? null : shown.waker === side ? 'me' : 'mate', kept: shown.kept.includes(side), passed: shown.passed[side], first: shown.first === side } };
      if (match.done) answer.decided.result = match.results[side];
    } else if (match.shown && body?.have === match.shown.round) {
      answer.decided = { round: match.shown.round, bot: match.shown.plans[other], next: view(match, side) };
      if (match.shown.draws) answer.decided.draws = match.shown.draws[side];
      if (match.shown.discounts?.[other]) answer.decided.discount = match.shown.discounts[other];
      if (match.shown.passed[side] || body.restore) answer.decided.mine = match.shown.plans[side];
      if (match.done) answer.decided.result = match.results[side];
    } else if (body?.view) {
      answer.state = view(match, side);
      if (match.state.history.length) {
        const {history,ownedPlays}=revealedRounds(match,side);
        answer.state.history=history; answer.ownedPlays=ownedPlays;
      }
    }
    // Never return the deck snapshot. A reconnect also needs copies that have already fallen.
    const copies = match.displays?.[other]?.copies;
    if (!privatePeer && copies && (answer.state || answer.decided)) {
      const shown = match.state.history.flatMap(round => round.events.filter(e => e.type === 'play' && e.side === other));
      const target = answer.decided ?? answer;
      target.copies = Object.fromEntries(shown.map(({ id }) => [id, copies[id]]));
    }
    if (match.friendly && (answer.state || answer.decided || answer.over) && (gatherings.has(match) || match.bot.some(Boolean)))
      answer.celebration = celebration(match,side);
    if (match.done) answer.result = match.results[side];
    return [200, answer];
  }

  return {
    liveSummary,
    forgetLive(id) {
      online.delete(id);
      privateOnline.delete(id);
      queue.delete(id);
      closeRoom(id);
      const match = current({id});
      if (match?.ai) matches.delete(match.id);
      seat.delete(id);
    },
    // A visible Live Match button is a heartbeat, not a request to join a queue.
    'POST /live/presence': (body, request, player) => {
      if (!allowed('presence:' + player.id, 24, 60e3)) return [429, { error: 'slow' }];
      const time = now();
      prunePresence(time);
      if (body?.visible === true) seen(player.id, time);
      return [200, { online: online.size, decks: pool.rotation().size }];
    },
    // Both original seats must opt in. Never match a waiting pair against strangers.
    'POST /live/replay': (body, request, player) => {
      const last = current(player);
      if (!last || !last.done || last.id !== body?.match || !last.friendly) return [404, { error: 'closed' }];
      const [a, b] = last.players, other = a === player.id ? b : a;
      if (seat.get(other) !== last.id || !deckOf(a) || !deckOf(b)) return [404, { error: 'closed' }];
      if (!allowed('replay:' + player.id, 12, 600e3)) return [429, { error: 'slow' }];
      if (membership.has(other) || membership.has(player.id)) return [404, { error: 'closed' }];
      const proto = protocolOf(body);
      if (!proto || (last.coop?.roles && proto !== 2) || (last.state.bridges && proto !== 2) || !compatible(last.state,body)) return updateRoomClient();
      if ((!last.coop || proto === 1) && ![a,b].every(id => validDeck(id,last.state.wayHome))) return updateRoomClient();
      const waiting = queue.get(other);
      if (waiting?.replay === last.id && now() - waiting.polled <= QUEUE_MS) {
        if (waiting.proto !== proto) return updateRoomClient();
        // A fresh deal needs fresh consent even when both friends chose Play again.
        if (last.coop) {
          if (proto === 1) {
            const made = beginCoop(a, b, last.faces[0].realm, null);
            count('rematch');
            return tell(made, player, { view: true });
          }
          const room = openRoom(a, 'coop', last.faces[0].realm, proto);
          if (!room) return [503, { error: 'full' }];
          room.replay = true;
          admit(room, b, last.coop.roles ?? Object.keys(LOANS));
          return [200, roomNote(room, player.id)];
        }
        // A duel rematch never reuses a previous choice.
        const made = gather(begin(a,b,true,null,last.state.bridges,last.state.wayHome),waiting.invite,invitation(player,body));
        count('rematch');
        return tell(made,player,{view:true});
      }
      queue.set(player.id, { at: now(), polled: now(), replay: last.id, proto, wayHome: last.state.wayHome, invite: invitation(player,body) });
      return [200, { waiting: true }];
    },
    // Wait for a live match: with a friend (their code), or with anyone near my strength.
    'POST /live/join': (body, request, player) => {
      const match = current(player);
      if (match && !match.done && !compatible(match.state,body)) return updateRoomClient();
      if (match && !match.done) return tell(match, player, { view: true });
      if (!deckOf(player.id)) return [400, { error: 'deck' }];
      const wayHome = wayHomeClient(body);
      if ((body?.wayHomeVersion !== undefined && !wayHome) || !validDeck(player.id,wayHome)) return updateRoomClient();
      if (!allowed('live:' + player.id, 30, 600e3)) return [429, { error: 'slow' }];
      let friend = null;
      if (body?.friend != null) {
        friend = db.prepare('select p.id from friends f join players p on p.id = f.friend where f.player = ? and p.code = ?').get(player.id, tidy(body.friend))?.id ?? null;
        if (!friend) return [404, { error: 'friend' }];
        const other = queue.get(friend);
        if (other?.friend === player.id && now() - other.polled <= QUEUE_MS && other.wayHome !== wayHome) return updateRoomClient();
      }
      if (match) seat.delete(player.id);
      closeRoom(player.id);
      const deck = deckOf(player.id);
      const allowAI = !friend && body?.aiVersion === 1;
      const previous = queue.get(player.id), time = now();
      if (!friend && body?.visible === true) seen(player.id, time);
      const retry = previous?.allowAI && previous.wayHome === wayHome && allowAI && time - previous.polled <= QUEUE_MS;
      queue.set(player.id, { at: retry ? previous.at : time, polled: time, friend, bridges: bridgeClient(body), wayHome, allowAI, paused:allowAI && body?.visible===false, strength: deck.strength, rating: player.rating,
        invite: friend ? invitation(player,body) : null });
      const made = meet(player);
      return made ? tell(made, player, { view: true }) : waitingForMatch(queue.get(player.id));
    },
    // Open a room and wait in it. The answer is a short code to read to a friend: nothing is typed but the code,
    // and nothing about the room is written down. Trial rules require both friends on a capable build.
    'POST /live/room': (body, request, player) => {
      const match = current(player);
      if (match && !match.done && !compatible(match.state,body)) return updateRoomClient();
      if (match && !match.done) return tell(match, player, { view: true });
      if (!deckOf(player.id)) return [400, { error: 'deck' }];
      const mode = ['coop','trials'].includes(body?.mode) ? body.mode : 'duel', realm = mode === 'coop' ? String(body?.realm ?? '') : null;
      if (mode === 'coop' && !Object.hasOwn(WARDENS, realm)) return [400, { error: 'realm' }];
      if (!allowed('room:' + player.id, 12, 600e3)) return [429, { error: 'slow' }];
      const proto = protocolOf(body);
      if (!proto || (mode === 'trials' && (proto !== 2 || !bridgeClient(body)))) return updateRoomClient();
      const wayHome = mode === 'trials' && wayHomeClient(body);
      if (mode === 'trials' && body?.wayHomeVersion !== undefined && !wayHome) return updateRoomClient();
      if ((mode !== 'coop' || proto === 1) && !validDeck(player.id,wayHome)) return updateRoomClient();
      closeRoom(player.id);
      const room = openRoom(player.id, mode, realm, proto, wayHome);
      if (!room) return [503, { error: 'full' }];
      return [200, roomNote(room, player.id)];
    },
    // Protocol 2 reserves a seat. Only a pair of existing unmarked clients can start on entry.
    'POST /live/enter': (body, request, player) => {
      const match = current(player);
      if (match && !match.done && !compatible(match.state,body)) return updateRoomClient();
      if (match && !match.done) return tell(match, player, { view: true });
      if (!deckOf(player.id)) return [400, { error: 'deck' }];
      if (!allowed('enter:' + player.id, 10, 600e3)) return [429, { error: 'slow' }];
      const code = tidy(body?.code), room = validRoom(code);
      if (!room || room.players[0] === player.id || room.players[1] && room.players[1] !== player.id) return [404, { error: closed.get(code)?.reason ?? 'room' }];
      if (protocolOf(body) !== room.roomProtocol ||
          (room.mode === 'trials' && (!bridgeClient(body) || room.wayHome !== wayHomeClient(body))) ||
          ((room.mode !== 'coop' || room.roomProtocol === 1) && !validDeck(player.id,room.wayHome))) {
        room.mismatchUntil = now() + 15000;
        return updateRoomClient();
      }
      if (room.roomProtocol === 1) {
        const host = room.players[0];
        // Old clients cannot signal readiness. Require their original active host heartbeat.
        if (now() - room.last[0] > QUEUE_MS || !deckOf(host)) return [404, { error:'room' }];
        if (!validDeck(host,false)) return updateRoomClient();
        closeRoom(player.id);
        const made = room.mode === 'coop' ? beginCoop(host, player.id, room.realm, null) : begin(host, player.id, true);
        endRoom(room);
        return tell(made, player, { view:true });
      }
      if (!room.players[1]) {
        closeRoom(player.id);
        admit(room, player.id);
      }
      return [200, roomNote(room, player.id)];
    },
    'POST /live/room-ready': (body, request, player) => {
      if (!allowed('room-ready:' + player.id, 30, 60e3)) return [429, { error: 'slow' }];
      const code = tidy(body?.code), room = validRoom(code);
      if (!room || membership.get(player.id) !== code || room.players.length !== 2) return [404, { error: closed.get(code)?.reason ?? 'room' }];
      if (room.roomProtocol !== 2 || protocolOf(body) !== 2 ||
          (room.mode === 'trials' && (!bridgeClient(body) || room.wayHome !== wayHomeClient(body)))) return updateRoomClient();
      const side = room.players.indexOf(player.id), note = roomNote(room, player.id);
      if (body.revision !== room.revision || body.role !== note.role) return [200, { ...note, changed: true }];
      if (body.swap === true && room.roles) {
        room.roles.reverse(); room.revision += 1; room.ready.fill(false);
      } else room.ready[side] = body.accept === true;
      room.invites ??= [null,null];
      room.invites[side] = room.ready[side] ? invitation(player,body,true,room.wayHome) : null;
      if (!room.ready.every(Boolean)) return [200, roomNote(room, player.id)];
      const [a, b] = room.players;
      if (!deckOf(a) || !deckOf(b)) { endRoom(room, 'cancelled'); return [404, { error: 'cancelled' }]; }
      if (!room.roles && ![a,b].every(id => validDeck(id,room.wayHome))) { room.ready.fill(false); return updateRoomClient(); }
      const made = room.roles ? beginCoop(a, b, room.realm, room.roles, room.orders) : begin(a, b, true, null, room.mode === 'trials', room.wayHome);
      if (room.replay) count('rematch');
      gather(made, ...room.invites);
      endRoom(room);
      return tell(made, player, { view: true });
    },
    // The one call a waiting or playing game makes, about once a second.
    'POST /live/poll': (body, request, player) => {
      if (!allowed('poll:' + player.id, 150, 60e3)) return [429, { error: 'slow' }];
      const match = current(player);
      if (body?.celebration === true) {
        if (!match?.done || match.id!==body.match || !gatherings.has(match)) return [404,{error:'closed'}];
        const side=match.players.indexOf(player.id);
        if (player.hidden || privacy.get(match.players[1-side])?.hidden!==0) {
          gatherings.delete(match);
          return [200,{match:match.id,celebration:null}];
        }
        return [200,{match:match.id,celebration:celebration(match,side)}];
      }
      if (match && (!match.done || body?.match === match.id)) {
        if (!compatible(match.state,body)) return updateRoomClient();
        if (!match.done && body?.visible === true) seen(player.id, now(), match.friendly ? privateOnline : online);
        return tell(match, player, body);
      }
      const code = membership.get(player.id) ?? tidy(body?.room), room = validRoom(code);
      if (room?.mode === 'trials' && room.players.includes(player.id) &&
          (!bridgeClient(body) || room.wayHome !== wayHomeClient(body))) return updateRoomClient();
      if (room?.players.includes(player.id)) {
        if (body?.visible === true) seen(player.id, now(), privateOnline);
        return [200, roomNote(room, player.id, body?.visible !== false)];
      }
      if (code && closed.has(code)) return [200, { idle: true, closed: true, reason: closed.get(code).reason }];
      const mine = queue.get(player.id);
      // Whoever stopped asking for a while is no longer waiting.
      if (!mine || now() - mine.polled > QUEUE_MS) { queue.delete(player.id); return [200, { idle: true }]; }
      if (!compatible(mine,body) || (!mine.replay && (!validDeck(player.id,mine.wayHome) || mine.wayHome !== wayHomeClient(body)))) return updateRoomClient();
      mine.polled = now();
      if (!mine.friend && !mine.room && !mine.replay && body?.visible === true) seen(player.id, mine.polled);
      // A background tab cannot reserve a public opponent while its player is away.
      if (mine.allowAI) mine.paused = body?.visible === false;
      const made = meet(player, body?.aiVersion === 1 && body?.visible !== false);
      return made ? tell(made, player, { view: true }) : waitingForMatch(mine);
    },
    // My plan for the round. It is kept hidden from the rival until both have chosen, or the time is up.
    'POST /live/plan': (body, request, player) => {
      const match = current(player);
      if (!match || match.id !== body?.match) return [404, { error: 'match' }];
      if (!compatible(match.state,body)) return updateRoomClient();
      const side = match.players.indexOf(player.id);
      contact(match, side, now(), true); advance(match);
      if (match.done || body.round !== match.state.round || match.plans[side] || match.bot[side]) return [409, { error: 'late' }];
      const plan = cleanPlan(body.plan, match.state.bridges, match.state.wayHome);
      if (!plan) return [400, { error: 'plan' }];
      if (match.coop) { if (!coop.allowed(match.state, match.coop, side, plan)) return [400, { error: 'plan' }]; }
      else try { battle.resolveRound(match.state, both(side, plan), false); } catch { return [400, { error: 'plan' }]; }
      // Whoever plans has seen the round begin.
      match.ready[side] = Math.max(match.ready[side], match.state.round);
      match.plans[side] = plan; match.changed = true;
      return tell(match, player, { have: body.round });
    },
    // One of eight fixed emotes. No words of a player's own, and not many in a row.
    'POST /live/emote': (body, request, player) => {
      const match = current(player);
      if (body?.star===true) {
        if (!match?.done || match.id!==body.match || !gatherings.has(match)) return [404,{error:'closed'}];
        const side=match.players.indexOf(player.id);
        if (player.hidden || privacy.get(match.players[1-side])?.hidden !== 0 || !celebration(match,side).here) return [404,{error:'closed'}];
        if (!allowed('star:'+player.id,10,60e3)) return [429,{error:'slow'}];
        // Retries deliver the same single star, never a stream of reactions.
        gatherings.get(match).stars[side]=true;
        return [200,{sent:true}];
      }
      if (!match || match.done || match.ai || match.id !== body?.match) return [404, { error: 'match' }];
      const side = match.players.indexOf(player.id), id = body.emote, last = match.emotes[side];
      if (!Number.isInteger(id) || id < 0 || id >= EMOTES) return [400, { error: 'emote' }];
      if ((last && now() - last.at < EMOTE_GAP_MS) || !allowed('emote:' + player.id, 10, 60e3)) return [429, { error: 'slow' }];
      match.emotes[side] = { id, n: (last?.n ?? 0) + 1, at: now() };
      return [200, { sent: true }];
    },
    // Stop waiting, or leave a match: the computer plays the rest of it for me.
    'POST /live/leave': (body, request, player) => {
      if (body?.room && membership.get(player.id) !== tidy(body.room)) return [200, { left: false }];
      queue.delete(player.id); closeRoom(player.id);
      const match = current(player);
      // Cancel can cross the poll that assigns a house rival. The waiting screen has no
      // match id yet. Only release an unstarted AI match here, never a duel in progress.
      const pendingAI = match?.ai && !body?.match && !body?.room && !match.ready[0]
        && match.state.round===1 && match.startAt===null;
      if (match && !match.done && (body?.match === match.id || pendingAI)) {
        const side = match.players.indexOf(player.id);
        if (!match.bot[side]) count('leave');
        match.bot[side] = true;
        match.changed = true;
        advance(match);
      }
      if (match?.done) seat.delete(player.id);
      return [200, { left: true }];
    },
    // Which of my friends are waiting for me right now.
    'POST /live/invites': (body, request, player) => {
      if (!allowed('invites:' + player.id, 40, 60e3)) return [429, { error: 'slow' }];
      const mine = db.prepare('select p.id, p.code from friends f join players p on p.id = f.friend where f.player = ?').all(player.id);
      return [200, { codes: mine.filter(friend => { const entry = queue.get(friend.id); return entry && entry.friend === player.id && now() - entry.polled <= QUEUE_MS; }).map(friend => friend.code) }];
    },
  };
}
