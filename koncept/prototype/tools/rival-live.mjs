// Live rival matches: step 3 of the PvP plan. Two players, both here now, each choosing their round at the same time.
// The server holds the one true copy of the match. Each player is sent only what they may know: their own hand and
// deck, the board, and how many cards the rival holds. A rival's cards are shown when the round is decided, not before.
// Nothing a player types ever reaches another player: six fixed emotes, and the two name words they already have.
import { randomBytes } from 'node:crypto';

export const ROUND_MS = 40e3, GRACE_MS = 2500, READY_MS = 45e3, AWAY_MS = 8e3, GONE_MS = 45e3, QUEUE_MS = 6e3, EMOTES = 6, EMOTE_GAP_MS = 2500;
const pass = () => ({ plays: [], wake: null });

export function liveRoutes({ db, now, allowed, tidy, standing, settle: scoreMatch, publicPlayer, battle, seeded, evenBuilds = (a, b) => [a, b], leadFaction = () => null }) {
  db.exec('create table if not exists live (id text primary key, a text not null, b text not null, data text not null, done integer not null default 0, started integer not null)');
  db.exec('create index if not exists live_open on live (done, a, b)');

  // Waiting players and running matches are kept in memory; a match is also written down whenever it changes,
  // so a restart of the server does not end it.
  const queue = new Map(), matches = new Map(), seat = new Map();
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
    const state = structuredClone(match.state), [mine, theirs] = side === 0 ? state.sides : [state.sides[1], state.sides[0]];
    mine.deckName = 'yourDeck'; theirs.deckName = 'Rival';
    theirs.hand = hiddenCards(theirs.hand.length); theirs.deck = hiddenCards(theirs.deck.length);
    return { ...state, sides: [mine, theirs], firstPriority: side === 0 ? state.firstPriority : 1 - state.firstPriority, outcome: state.outcome === null ? null : side === 0 ? state.outcome : 0 - state.outcome, history: [] };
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
      return match.friendly ? { friendly: true, change: 0, me: publicPlayer(player) } : scoreMatch(player, mine, match.players[1 - side]);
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
        if (match.plans[1 - side] || match.bot[1 - side] || time >= deadline) { match.plans[side] = battle.choosePlan(match.state, side); match.changed = true; }
      }
      if (!(match.plans[0] && match.plans[1]) && time < deadline + GRACE_MS) break;
      // Time is up: whoever has not chosen passes the round.
      const plans = match.plans.map(plan => plan ?? pass()), passed = match.plans.map(plan => !plan);
      let next;
      try { next = battle.resolveRound(match.state, plans, false); }
      catch { plans[0] = pass(); plans[1] = pass(); passed[0] = passed[1] = true; next = battle.resolveRound(match.state, plans, false); }
      match.shown = { round: match.state.round, plans, passed };
      match.state = next.state; match.plans = [null, null]; match.startAt = null; match.readyBy = time + READY_MS; match.changed = true;
      if (match.state.outcome !== null) { settle(match); break; }
      if (!(match.bot[0] && match.bot[1])) break;
    }
    if (match.changed) { delete match.changed; if (!match.done) keep(match); }
    return match;
  }
  function sweep() {
    for (const [id, entry] of queue) if (now() - entry.polled > QUEUE_MS) queue.delete(id);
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
    const state = battle.createMatch(randomBytes(1)[0] % 2, {
      deck: JSON.parse(decks[0].deck), foe: JSON.parse(decks[1].deck), random: seeded(randomBytes(4).readUInt32LE(0)), keeper: 1,
      gifts: evenBuilds(JSON.parse(decks[0].build), JSON.parse(decks[1].build)), calls: [decks[0].call, decks[1].call], realms: [rows[0].realm, rows[1].realm], foeName: 'Rival',
    });
    const match = { id, players: [a, b], friendly, state, created: now(), last: [now(), now()], ready: [0, 0], bot: [false, false], plans: [null, null], startAt: null, readyBy: now() + READY_MS,
      shown: null, emotes: [null, null], faces: [face(rows[1], friendly, JSON.parse(decks[1].deck)), face(rows[0], friendly, JSON.parse(decks[0].deck))], results: null, done: false };
    matches.set(id, match); for (const player of [a, b]) { seat.set(player, id); queue.delete(player); }
    keep(match);
    return match;
  }
  // Someone else who is waiting right now: my friend who waits for me, or a stranger of about my strength.
  function meet(player) {
    const mine = queue.get(player.id);
    if (!mine) return null;
    const waiting = [...queue.entries()].filter(([id, entry]) => id !== player.id && now() - entry.polled <= QUEUE_MS && !seat.has(id));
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
    // The round this player is still showing has been decided: here is what the rival played, and the match after it.
    if (match.shown && body?.have === match.shown.round) {
      answer.decided = { round: match.shown.round, bot: match.shown.plans[other], next: view(match, side) };
      if (match.shown.passed[side]) answer.decided.mine = pass();
      if (match.done) answer.decided.result = match.results[side];
    } else if (body?.view) answer.state = view(match, side);
    if (match.done) answer.result = match.results[side];
    return [200, answer];
  }

  return {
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
      const deck = deckOf(player.id);
      queue.set(player.id, { at: now(), polled: now(), friend, strength: deck.strength, rating: player.rating });
      const made = meet(player);
      return made ? tell(made, player, { view: true }) : [200, { waiting: true, waited: 0, friend: Boolean(friend) }];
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
      try { battle.resolveRound(match.state, both(side, plan), false); } catch { return [400, { error: 'plan' }]; }
      // Whoever plans has seen the round begin.
      match.ready[side] = Math.max(match.ready[side], match.state.round);
      match.plans[side] = plan; match.changed = true;
      return tell(match, player, { have: body.round });
    },
    // One of six fixed emotes. No words of a player's own, and not many in a row.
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
      queue.delete(player.id);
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
