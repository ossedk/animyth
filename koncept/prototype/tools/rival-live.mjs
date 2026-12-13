// Live rival matches: step 3 of the PvP plan. Two players, both here now, each choosing their round at the same time.
// The server holds the one true copy of the match. Each player is sent only what they may know: their own hand and
// deck, the board, and how many cards the rival holds. A rival's cards are shown when the round is decided, not before.
// Nothing a player types ever reaches another player: eight fixed emotes, and the two name words they already have.
// Two friends can also meet by a room code one of them reads to the other: to play each other, or to stand together
// against a Warden (see rival-coop.mjs). A room lives in memory only, for a few minutes, and is never written down.
import { randomBytes } from 'node:crypto';
import { coopRules, WARDENS, HOME } from './rival-coop.mjs';

export const ROUND_MS = 40e3, GRACE_MS = 2500, READY_MS = 45e3, AWAY_MS = 8e3, GONE_MS = 45e3, QUEUE_MS = 6e3, EMOTES = 8, EMOTE_GAP_MS = 2500, ROOM_MS = 10 * 60e3, ROOM_LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ROOM_LENGTH = 5;
const pass = () => ({ plays: [], wake: null });

export function liveRoutes({ db, now, allowed, tidy, standing, settle: scoreMatch, publicPlayer, battle, seeded, evenBuilds = (a, b) => [a, b], leadFaction = () => null,
  cards = globalThis.Animyth.cards, playable = globalThis.Animyth.playable, factions = globalThis.Animyth.factions }) {
  const coop = coopRules({ battle, cards, playable, factions });
  db.exec('create table if not exists live (id text primary key, a text not null, b text not null, data text not null, done integer not null default 0, started integer not null)');
  db.exec('create index if not exists live_open on live (done, a, b)');

  // Waiting players and running matches are kept in memory; a match is also written down whenever it changes,
  // so a restart of the server does not end it.
  const queue = new Map(), matches = new Map(), seat = new Map();
  // Open rooms, by their code: who made it, when, and what it is for. Kept in memory only.
  const rooms = new Map();
  const keep = match => db.prepare('insert into live (id, a, b, data, done, started) values (?, ?, ?, ?, ?, ?) on conflict(id) do update set data = excluded.data, done = excluded.done')
    .run(match.id, match.players[0], match.players[1], JSON.stringify(match), match.done ? 1 : 0, match.created);
  for (const row of db.prepare('select data from live where done = 0').all()) {
    const match = JSON.parse(row.data);
    // After a restart everyone gets a fresh moment to come back.
    match.last = [now(), now()]; match.readyBy = now() + READY_MS; match.startAt = null;
    matches.set(match.id, match); for (const id of match.players) seat.set(id, match.id);
  }
  const rowOf = id => db.prepare('select * from players where id = ?').get(id);
  const deckOf = id => db.prepare('select * from decks where player = ?').get(id);

  // ---- What one player may see ----
  // The match as the player at this seat sees it: they are always "you" (side 0). The rival's hand and deck are
  // only counted, never named. The history stays out: each game keeps its own account of the rounds it has shown.
  const hiddenCards = count => Array.from({ length: count }, () => ({ hidden: 1 }));
  function view(match, side) {
    if (match.coop) return teamView(match, side);
    const state = structuredClone(match.state), [mine, theirs] = side === 0 ? state.sides : [state.sides[1], state.sides[0]];
    mine.deckName = 'yourDeck'; theirs.deckName = 'Rival';
    theirs.hand = hiddenCards(theirs.hand.length); theirs.deck = hiddenCards(theirs.deck.length);
    return { ...state, sides: [mine, theirs], firstPriority: side === 0 ? state.firstPriority : 1 - state.firstPriority, outcome: state.outcome === null ? null : side === 0 ? state.outcome : 0 - state.outcome, history: [] };
  }
  // Co-op: the team is always "you". A player sees their own hand, their own cards left, their own energy and
  // Awakening; every legend on the team's bridges is marked as theirs or their friend's. The Warden's hand stays hidden.
  function teamView(match, side) {
    const state = coop.own(match.state, match.coop, side), [mine, theirs] = state.sides;
    mine.deckName = 'yourDeck';
    for (const unit of mine.board.flat()) { unit.mate = unit.owner !== side; delete unit.owner; }
    theirs.hand = hiddenCards(theirs.hand.length); theirs.deck = hiddenCards(theirs.deck.length);
    return { ...state, history: [] };
  }
  const face = (row, friendly, deck = []) => ({ live: true, training: false, friendly, name: row.hidden && !friendly ? null : row.name0 == null ? null : [row.name0, row.name1], look: row.hidden && !friendly ? null : row.look, realm: row.realm, faction: leadFaction(deck), ...standing(row.points) });
  const cleanPlan = plan => {
    if (!plan || !Array.isArray(plan.plays) || plan.plays.length > 12) return null;
    const mine = { plays: plan.plays.map(play => ({ id: String(play?.id), lane: Number(play?.lane) })), wake: typeof plan.wake === 'string' ? plan.wake : null };
    if (Number.isInteger(plan.call)) mine.call = plan.call;
    return mine;
  };
  const both = (side, plan, other = pass()) => side === 0 ? [plan, other] : [other, plan];

  // ---- The end of a match: the same points and strength rules as a match against a stored deck, for both players ----
  function settle(match) {
    const outcome = match.state.outcome, rows = match.players.map(rowOf);
    match.results = rows.map((player, side) => {
      if (!player) return null;
      const mine = side === 0 ? outcome : 0 - outcome;
      // A friendly match changes nothing. An open one is scored by the same function as every other rival match.
      return match.friendly ? { friendly: true, change: 0, me: publicPlayer(player), ...(match.coop ? { coop: true, outcome } : {}) } : scoreMatch(player, mine, match.players[1 - side]);
    });
    match.done = true; match.ended = now();
    keep(match);
  }

  // ---- The clock of a match. Nothing runs on its own: every call from a player, and a slow sweep, moves it on. ----
  function advance(match) {
    for (let turn = 0; turn < 12 && !match.done; turn += 1) {
      const time = now();
      // A player silent for a long while has left: the computer plays the rest for them.
      for (const side of [0, 1]) if (!match.bot[side] && time - match.last[side] > GONE_MS) { match.bot[side] = true; match.changed = true; }
      const here = side => match.bot[side] || match.ready[side] >= match.state.round;
      // The round's clock starts when both have seen the last round play out, or after a fair wait.
      if (match.startAt === null) {
        if (!(here(0) && here(1)) && time < match.readyBy) break;
        match.startAt = time; match.changed = true;
      }
      const deadline = match.startAt + ROUND_MS;
      for (const side of [0, 1]) {
        if (match.plans[side] || !match.bot[side]) continue;
        // The computer answers once the other player has chosen, so it never hurries anyone.
        if (match.plans[1 - side] || match.bot[1 - side] || time >= deadline) { match.plans[side] = match.coop ? coop.choose(match.state, match.coop, side) : battle.choosePlan(match.state, side); match.changed = true; }
      }
      if (!(match.plans[0] && match.plans[1]) && time < deadline + GRACE_MS) break;
      // Time is up: whoever has not chosen passes the round.
      const plans = match.plans.map(plan => plan ?? pass()), passed = match.plans.map(plan => !plan);
      let next;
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
      }
      match.state = next.state; match.plans = [null, null]; match.startAt = null; match.readyBy = time + READY_MS; match.changed = true;
      if (match.state.outcome !== null) { settle(match); break; }
      if (!(match.bot[0] && match.bot[1])) break;
    }
    if (match.changed) { delete match.changed; if (!match.done) keep(match); }
    return match;
  }
  function sweep() {
    for (const [id, entry] of queue) if (now() - entry.polled > QUEUE_MS) queue.delete(id);
    for (const [key, room] of rooms) if (now() - room.at > ROOM_MS || !queue.has(room.host)) rooms.delete(key);
    for (const match of matches.values()) {
      if (!match.done) advance(match);
      // A finished match is kept a short while, so both players can read the result.
      if (match.done && now() - match.ended > 10 * 60e3) { matches.delete(match.id); for (const id of match.players) if (seat.get(id) === match.id) seat.delete(id); }
    }
    db.prepare('delete from live where done = 1 and started < ?').run(now() - 864e5);
  }
  setInterval(sweep, 5000).unref();

  function begin(a, b, friendly) {
    const rows = [a, b].map(rowOf), decks = [a, b].map(deckOf), id = randomBytes(12).toString('base64url');
    const displays = decks.map((deck, side) => deck.display && !rows[side].hidden ? JSON.parse(deck.display) : {});
    const state = battle.createMatch(randomBytes(1)[0] % 2, {
      deck: JSON.parse(decks[0].deck), foe: JSON.parse(decks[1].deck), random: seeded(randomBytes(4).readUInt32LE(0)), keeper: 1,
      gifts: evenBuilds(JSON.parse(decks[0].build), JSON.parse(decks[1].build)), calls: [decks[0].call, decks[1].call], realms: [rows[0].realm, rows[1].realm], foeName: 'Rival',
    });
    const match = { id, players: [a, b], friendly, state, created: now(), last: [now(), now()], ready: [0, 0], bot: [false, false], plans: [null, null], startAt: null, readyBy: now() + READY_MS,
      shown: null, emotes: [null, null], displays, faces: [1, 0].map(side => ({
        ...face(rows[side], friendly, JSON.parse(decks[side].deck)), artifact: displays[side].artifact, sigil: displays[side].sigil,
      })), results: null, done: false };
    matches.set(id, match); for (const player of [a, b]) { seat.set(player, id); queue.delete(player); }
    keep(match);
    return match;
  }
  // Two friends against a Warden. The host's deck and the guest's make one team; nothing is scored.
  function beginCoop(a, b, realm) {
    const rows = [a, b].map(rowOf), decks = [a, b].map(id => JSON.parse(deckOf(id).deck)), id = randomBytes(12).toString('base64url');
    let owned = [];
    try { owned = Object.keys(JSON.parse(db.prepare('select cards from owned where player = ?').get(b)?.cards ?? '{}')); } catch {}
    const made = coop.create({ decks, owned, realm, random: seeded(randomBytes(4).readUInt32LE(0)), index: randomBytes(1)[0] % 2 });
    const warden = { live: true, training: false, friendly: true, coop: true, warden: WARDENS[realm].boss, realm, faction: realm, name: null, look: null };
    const mate = side => ({ ...face(rows[side], true, decks[side]), home: HOME[side] });
    const match = { id, players: [a, b], friendly: true, coop: made.coop, state: made.state, created: now(), last: [now(), now()], ready: [0, 0], bot: [false, false], plans: [null, null], startAt: null, readyBy: now() + READY_MS,
      shown: null, emotes: [null, null], faces: [warden, warden], mates: [mate(1), mate(0)], results: null, done: false };
    matches.set(id, match); for (const player of [a, b]) { seat.set(player, id); queue.delete(player); }
    keep(match);
    return match;
  }
  // A room code: five letters and digits that cannot be mistaken for each other, not in use right now.
  function roomCode() {
    for (let tries = 0; tries < 20; tries += 1) {
      const code = Array.from(randomBytes(ROOM_LENGTH), byte => ROOM_LETTERS[byte % ROOM_LETTERS.length]).join('');
      if (!rooms.has(code)) return code;
    }
    return null;
  }
  const roomOf = id => [...rooms.entries()].find(([, room]) => room.host === id) ?? null;
  const closeRoom = id => { const mine = roomOf(id); if (mine) rooms.delete(mine[0]); };
  const roomNote = (code, room) => ({ waiting: true, waited: now() - room.at, room: code, mode: room.mode, realm: room.realm, left: Math.max(0, ROOM_MS - (now() - room.at)) });
  // Someone else who is waiting right now: my friend who waits for me, or a stranger of about my strength.
  function meet(player) {
    const mine = queue.get(player.id);
    // Whoever waits in a room is found by its code and by nothing else.
    if (!mine || mine.room || mine.replay) return null;
    const waiting = [...queue.entries()].filter(([id, entry]) => id !== player.id && !entry.room && !entry.replay && now() - entry.polled <= QUEUE_MS && !seat.has(id));
    if (mine.friend) {
      const pair = waiting.find(([id, entry]) => id === mine.friend && entry.friend === player.id);
      return pair ? begin(pair[0], player.id, true) : null;
    }
    // The same band as a match against a stored deck; the reach doubles for those who have waited a while.
    const near = waiting.filter(([, entry]) => !entry.friend && Math.abs(entry.strength - mine.strength) <= 6
      && Math.abs(entry.rating - mine.rating) <= (Math.max(now() - mine.at, now() - entry.at) > 15e3 ? 700 : 350))
      .sort((one, two) => Math.abs(one[1].rating - mine.rating) - Math.abs(two[1].rating - mine.rating));
    return near.length ? begin(near[0][0], player.id, false) : null;
  }
  const current = player => { const match = matches.get(seat.get(player.id)); return match && match.players.includes(player.id) ? match : null; };

  // What a player is told on every call while in a match. `have` is the round their game is showing.
  function tell(match, player, body) {
    const side = match.players.indexOf(player.id), other = 1 - side, time = now();
    match.last[side] = time;
    if (Number.isInteger(body?.ready) && body.ready > match.ready[side] && body.ready <= match.state.round) match.ready[side] = body.ready;
    advance(match);
    const answer = { match: match.id, round: match.state.round, over: match.done, friendly: match.friendly, rival: match.faces[side],
      left: match.startAt === null ? null : Math.max(0, match.startAt + ROUND_MS - time), limit: ROUND_MS,
      locked: [Boolean(match.plans[side]), Boolean(match.plans[other])],
      rivalAway: !match.bot[other] && time - match.last[other] > AWAY_MS, rivalGone: match.bot[other], taken: match.bot[side] };
    const emote = match.emotes[other];
    if (emote && time - emote.at < 6000) answer.emote = { id: emote.id, n: emote.n };
    // Co-op: the other player is a friend on my side. What I hold alone, what we share, and who leads this round.
    if (match.coop) answer.coop = { realm: match.coop.realm, home: HOME[side], shared: 1, lead: coop.lead(match.state, match.coop) === side, wakes: match.coop.wakes[side],
      mate: { ...match.mates[side], hand: match.coop.hands[other].length, wakes: match.coop.wakes[other] }, lent: side === 1 ? match.coop.lent : [] };
    // The round this player is still showing has been decided: here is what the rival played, and the match after it.
    if (match.shown && body?.have === match.shown.round && match.coop) {
      // The team's whole plan comes back, with my friend's cards named, so the round can be played out here.
      const shown = match.shown;
      answer.decided = { round: shown.round, bot: shown.foe, mine: shown.team, next: view(match, side),
        team: { cards: shown.played[other], energy: shown.energy, wakes: shown.wakes, woke: shown.waker === null ? null : shown.waker === side ? 'me' : 'mate', kept: shown.kept.includes(side), passed: shown.passed[side], first: shown.first === side } };
      if (match.done) answer.decided.result = match.results[side];
    } else if (match.shown && body?.have === match.shown.round) {
      answer.decided = { round: match.shown.round, bot: match.shown.plans[other], next: view(match, side) };
      if (match.shown.passed[side]) answer.decided.mine = pass();
      if (match.done) answer.decided.result = match.results[side];
    } else if (body?.view) answer.state = view(match, side);
    // Never return the deck snapshot. A reconnect also needs copies that have already fallen.
    const copies = match.displays?.[other]?.copies;
    if (copies && (answer.state || answer.decided)) {
      const shown = match.state.history.flatMap(round => round.events.filter(e => e.type === 'play' && e.side === other));
      const target = answer.decided ?? answer;
      target.copies = Object.fromEntries(shown.map(({ id }) => [id, copies[id]]));
    }
    if (match.done) answer.result = match.results[side];
    return [200, answer];
  }

  return {
    // Both original seats must opt in. Never match a waiting pair against strangers.
    'POST /live/replay': (body, request, player) => {
      const last = current(player);
      if (!last || !last.done || last.id !== body?.match || !last.friendly) return [404, { error: 'closed' }];
      const [a, b] = last.players, other = a === player.id ? b : a;
      if (seat.get(other) !== last.id || !deckOf(a) || !deckOf(b)) return [404, { error: 'closed' }];
      if (!allowed('replay:' + player.id, 12, 600e3)) return [429, { error: 'slow' }];
      const waiting = queue.get(other);
      if (waiting?.replay === last.id && now() - waiting.polled <= QUEUE_MS) {
        const next = last.coop ? beginCoop(a, b, last.faces[0].realm) : begin(a, b, true);
        return tell(next, player, { view: true });
      }
      queue.set(player.id, { at: now(), polled: now(), replay: last.id });
      return [200, { waiting: true }];
    },
    // Wait for a live match: with a friend (their code), or with anyone near my strength.
    'POST /live/join': (body, request, player) => {
      const match = current(player);
      if (match && !match.done) return tell(match, player, { view: true });
      if (!deckOf(player.id)) return [400, { error: 'deck' }];
      if (!allowed('live:' + player.id, 30, 600e3)) return [429, { error: 'slow' }];
      let friend = null;
      if (body?.friend != null) {
        friend = db.prepare('select p.id from friends f join players p on p.id = f.friend where f.player = ? and p.code = ?').get(player.id, tidy(body.friend))?.id ?? null;
        if (!friend) return [404, { error: 'friend' }];
      }
      if (match) seat.delete(player.id);
      closeRoom(player.id);
      const deck = deckOf(player.id);
      queue.set(player.id, { at: now(), polled: now(), friend, strength: deck.strength, rating: player.rating });
      const made = meet(player);
      return made ? tell(made, player, { view: true }) : [200, { waiting: true, waited: 0, friend: Boolean(friend) }];
    },
    // Open a room and wait in it. The answer is a short code to read to a friend: nothing is typed but the code,
    // and nothing about the room is written down. `mode` is 'duel' (play each other) or 'coop' (a Warden, together).
    'POST /live/room': (body, request, player) => {
      const match = current(player);
      if (match && !match.done) return tell(match, player, { view: true });
      if (!deckOf(player.id)) return [400, { error: 'deck' }];
      const mode = body?.mode === 'coop' ? 'coop' : 'duel', realm = mode === 'coop' ? String(body?.realm ?? '') : null;
      if (mode === 'coop' && !Object.hasOwn(WARDENS, realm)) return [400, { error: 'realm' }];
      if (!allowed('room:' + player.id, 12, 600e3)) return [429, { error: 'slow' }];
      if (match) seat.delete(player.id);
      closeRoom(player.id);
      const code = roomCode();
      if (!code) return [503, { error: 'full' }];
      rooms.set(code, { host: player.id, at: now(), mode, realm });
      queue.set(player.id, { at: now(), polled: now(), friend: null, room: code, strength: 0, rating: player.rating });
      return [200, roomNote(code, rooms.get(code))];
    },
    // Enter a friend's room by its code. A wrong code is not told apart from a closed room, and there are few tries.
    'POST /live/enter': (body, request, player) => {
      const match = current(player);
      if (match && !match.done) return tell(match, player, { view: true });
      if (!deckOf(player.id)) return [400, { error: 'deck' }];
      if (!allowed('enter:' + player.id, 10, 600e3)) return [429, { error: 'slow' }];
      const code = tidy(body?.code), room = rooms.get(code);
      if (!room || room.host === player.id || now() - room.at > ROOM_MS || seat.has(room.host) || now() - (queue.get(room.host)?.polled ?? 0) > QUEUE_MS) return [404, { error: 'room' }];
      rooms.delete(code);
      if (match) seat.delete(player.id);
      closeRoom(player.id); queue.delete(player.id);
      const made = room.mode === 'coop' ? beginCoop(room.host, player.id, room.realm) : begin(room.host, player.id, true);
      return tell(made, player, { view: true });
    },
    // The one call a waiting or playing game makes, about once a second.
    'POST /live/poll': (body, request, player) => {
      if (!allowed('poll:' + player.id, 150, 60e3)) return [429, { error: 'slow' }];
      const match = current(player);
      if (match && (!match.done || body?.match === match.id)) return tell(match, player, body);
      const mine = queue.get(player.id);
      // Whoever stopped asking for a while is no longer waiting.
      if (!mine || now() - mine.polled > QUEUE_MS) { queue.delete(player.id); return [200, { idle: true }]; }
      mine.polled = now();
      if (mine.room) {
        const room = rooms.get(mine.room);
        // A room closes by itself after a while: the code would otherwise be guessable for ever.
        if (!room || now() - room.at > ROOM_MS) { rooms.delete(mine.room); queue.delete(player.id); return [200, { idle: true, closed: true }]; }
        return [200, roomNote(mine.room, room)];
      }
      const made = meet(player);
      return made ? tell(made, player, { view: true }) : [200, { waiting: true, waited: now() - mine.at, friend: Boolean(mine.friend) }];
    },
    // My plan for the round. It is kept hidden from the rival until both have chosen, or the time is up.
    'POST /live/plan': (body, request, player) => {
      const match = current(player);
      if (!match || match.id !== body?.match) return [404, { error: 'match' }];
      const side = match.players.indexOf(player.id);
      match.last[side] = now(); advance(match);
      if (match.done || body.round !== match.state.round || match.plans[side] || match.bot[side]) return [409, { error: 'late' }];
      const plan = cleanPlan(body.plan);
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
      if (!match || match.done || match.id !== body?.match) return [404, { error: 'match' }];
      const side = match.players.indexOf(player.id), id = body.emote, last = match.emotes[side];
      if (!Number.isInteger(id) || id < 0 || id >= EMOTES) return [400, { error: 'emote' }];
      if ((last && now() - last.at < EMOTE_GAP_MS) || !allowed('emote:' + player.id, 10, 60e3)) return [429, { error: 'slow' }];
      match.emotes[side] = { id, n: (last?.n ?? 0) + 1, at: now() };
      return [200, { sent: true }];
    },
    // Stop waiting, or leave a match: the computer plays the rest of it for me.
    'POST /live/leave': (body, request, player) => {
      queue.delete(player.id); closeRoom(player.id);
      const match = current(player);
      if (match && !match.done && body?.match === match.id) { match.bot[match.players.indexOf(player.id)] = true; match.changed = true; advance(match); }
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
