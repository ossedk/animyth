// Live rival matches: two players at the same time, each told only what they may know, decided by the server.
import assert from 'node:assert/strict';
import test from 'node:test';
process.env.RIVAL_DB = ':memory:';
const { handle, clock } = await import('./tools/rival-server.mjs');
const { ROUND_MS, GRACE_MS, GONE_MS, AWAY_MS } = await import('./tools/rival-live.mjs');
const { battle, starterDeck, playable, cards } = globalThis.Animyth;

const raw = (path, body = {}, auth = null) => handle('POST', path, body, { headers: { authorization: auth ? `Bearer ${auth.id}.${auth.secret}` : '', 'x-forwarded-for': String(Math.random()) }, socket: {} });
const ask = (path, body, auth) => raw(path, ['/live/room','/live/enter','/live/room-ready','/live/replay'].includes(path) ? {roomProtocol:2,...body} : body, auth);
const ok = (path, body, auth) => { const [status, answer] = ask(path, body, auth); assert.equal(status, 200, `${path} ${JSON.stringify(answer)}`); return answer; };
const otherDeck = playable.filter(id => !starterDeck.includes(id)).slice(0, 12);
function account(deck = starterDeck, extra = {}) {
  const me = ok('/account', {}, null);
  ok('/collection', { cards: Object.fromEntries(deck.map(id => [id, { copies: 1, finish: 'standard' }])) }, me);
  ok('/deck', { deck, build: [], call: null, realm: 'ember', name: [3, 7], portrait: 'tan-braids-brown-ember-rillik', ...extra }, me);
  me.code = ok('/friends', {}, me).code; me.deck = deck;
  return me;
}
const befriend = (a, b) => { ok('/friend/add', { code: b.code }, a); ok('/friend/add', { code: a.code }, b); };
const wait = ms => { clock.shift += ms; };
// The pair is seated the way the game does it: both join, the second one is told the match.
function seated(a, b, friend = false) {
  const first = ok('/live/join', friend ? { friend: b.code } : {}, a);
  assert.equal(first.waiting, true);
  const second = ok('/live/join', friend ? { friend: a.code } : {}, b);
  assert.ok(second.match, 'the second player is seated at once');
  const mine = ok('/live/poll', { view: true }, a);
  assert.equal(mine.match, second.match);
  return { id: second.match, views: [mine.state, second.state], rivals: [mine.rival, second.rival] };
}
// What the game does with a decided round: the rival's cards are put in their hand only now, and the round is played out locally.
function local(view, mine, bot) {
  const state = structuredClone(view), hand = state.sides[1].hand;
  for (const play of bot.plays) { const at = hand.findIndex(card => card?.hidden); if (at >= 0) hand[at] = play.id; else hand.push(play.id); }
  return battle.resolveRound(state, [mine, bot], false).state;
}
const shape = state => JSON.stringify({ round: state.round, outcome: state.outcome, sides: state.sides.map(side => ({ points: side.points, energy: side.energy, wakes: side.wakes, board: side.board, hand: side.hand.length, deck: side.deck.length })) });
// Play one round with both players choosing; returns each player's decided answer.
function round(seat, players, choose = view => battle.choosePlan(view, 0)) {
  const plans = seat.views.map(choose), number = seat.views[0].round;
  const first = ok('/live/plan', { match: seat.id, round: number, plan: plans[0] }, players[0]);
  assert.equal(first.decided, undefined, 'nothing is decided while one player is still choosing');
  const second = ok('/live/plan', { match: seat.id, round: number, plan: plans[1] }, players[1]);
  const decided = [ok('/live/poll', { match: seat.id, have: number }, players[0]).decided, second.decided];
  for (const side of [0, 1]) {
    assert.deepEqual(decided[side].bot, JSON.parse(JSON.stringify(plans[1 - side])), 'each is shown the other one\'s plan');
    const mine = local(seat.views[side], plans[side], decided[side].bot);
    assert.equal(shape(mine), shape(decided[side].next), `the game at seat ${side} and the server agree on round ${number}`);
    seat.views[side] = decided[side].next;
  }
  return decided;
}

test('two friends who wait for each other meet; a friendly live match changes no points', () => {
  const a = account(), b = account(otherDeck); befriend(a, b);
  const waiting = ok('/live/join', { friend: b.code }, a);
  assert.equal(waiting.waiting, true);
  assert.deepEqual(ok('/live/invites', {}, b).codes, [a.code], 'the friend sees who waits for them');
  assert.deepEqual(ok('/live/invites', {}, a).codes, []);
  const joined = ok('/live/join', { friend: a.code }, b), mine = ok('/live/poll', { view: true }, a);
  assert.equal(mine.match, joined.match);
  assert.equal(joined.friendly, true);
  const seat = { id: joined.match, views: [mine.state, joined.state] };
  let decided;
  while (seat.views[0].outcome === null) decided = round(seat, [a, b]);
  assert.equal(seat.views[0].outcome, 0 - seat.views[1].outcome, 'one player\'s win is the other one\'s loss');
  for (const side of [0, 1]) { assert.equal(decided[side].result.friendly, true); assert.equal(decided[side].result.me.points, 0); assert.equal(decided[side].result.me.matches, 0); }
});

test('a code that is not my friend\'s starts nothing', () => {
  const a = account(), stranger = account();
  assert.equal(ask('/live/join', { friend: stranger.code }, a)[0], 404);
});

test('each player is "you", and the rival\'s hand and deck are never sent', () => {
  const a = account(), b = account(otherDeck); befriend(a, b);
  const first = ok('/live/join', { friend: b.code }, a), second = ask('/live/join', { friend: a.code }, b), mine = ask('/live/poll', { view: true }, a);
  assert.equal(first.waiting, true);
  for (const [answer, me, other] of [[mine[1], a, b], [second[1], b, a]]) {
    const state = answer.state, text = JSON.stringify(answer);
    assert.ok(state.sides[0].hand.every(id => me.deck.includes(id)), 'my own hand is mine');
    assert.equal(state.sides[0].hand.length + state.sides[0].deck.length, 12);
    assert.ok(state.sides[1].hand.every(card => card.hidden) && state.sides[1].deck.every(card => card.hidden), 'the rival\'s cards are only counted');
    assert.equal(state.sides[1].hand.length + state.sides[1].deck.length, 12);
    for (const id of other.deck) assert.ok(!text.includes(`"${id}"`), `${id} of the rival's deck is not in the answer`);
    assert.equal(answer.rival.name.length, 2);
  }
  assert.equal(mine[1].state.firstPriority, 1 - second[1].state.firstPriority);
});

test('a plan stays hidden until both have chosen', () => {
  const artifact = { material:'crystal', shape:'compass', realm:'veil', name:[3,7] };
  const keepsake={motif:'spark',greeting:'leap',realm:'grove',linked:true};
  const copies = Object.fromEntries(starterDeck.map(id => [id, { bond:18, finish:'premium', serial:9000,keepsake:{...keepsake,story:'private',last:{round:2}} }]));
  const a = account(starterDeck, { artifact:{ ...artifact, art:'private' }, sigil:'moon', copies }), b = account(otherDeck); befriend(a, b);
  const seat = seated(a, b, true), plan = battle.choosePlan(seat.views[0], 0);
  assert.equal(seat.rivals[1].sigil, 'moon');
  assert.deepEqual(seat.rivals[1].artifact, artifact, 'only forge presets are shared');
  assert.ok(plan.plays.length, 'the first player has something to play');
  const locked = ok('/live/plan', { match: seat.id, round: 1, plan }, a);
  assert.deepEqual(locked.locked, [true, false]);
  const seen = ask('/live/poll', { match: seat.id, have: 1, view: true }, b)[1], text = JSON.stringify(seen);
  assert.deepEqual(seen.locked, [false, true], 'the rival is told only that I am ready');
  assert.equal(seen.decided, undefined);
  assert.deepEqual(seen.copies, {}, 'even the keys of a cosmetic snapshot could give away the hand');
  for (const play of plan.plays) assert.ok(!text.includes(`"${play.id}"`), 'the card I chose is not shown yet');
  assert.equal(ask('/live/plan', { match: seat.id, round: 1, plan }, a)[0], 409, 'a plan cannot be changed once it is locked');
  const done = ok('/live/plan', { match: seat.id, round: 1, plan: { plays: [], wake: null } }, b);
  assert.deepEqual(done.decided.bot, JSON.parse(JSON.stringify(plan)), 'now the cards are shown');
  assert.equal(done.round, 2);
  const known = Object.fromEntries(plan.plays.map(({id}) => [id, { finish:'standard', bond:18, keepsake }]));
  assert.deepEqual(done.decided.copies, known, 'only played cards, with the finish in the server collection');
  assert.deepEqual(ok('/live/poll', { view:true }, b).copies, known, 'rejoining restores the same visible cards');
});

test('a card that is not in my hand, or a plan for another round, is refused', () => {
  const a = account(), b = account(otherDeck); befriend(a, b);
  const seat = seated(a, b, true);
  assert.equal(ask('/live/plan', { match: seat.id, round: 1, plan: { plays: [{ id: otherDeck[0], lane: 0 }], wake: null } }, a)[0], 400);
  assert.equal(ask('/live/plan', { match: seat.id, round: 2, plan: { plays: [], wake: null } }, a)[0], 409);
  assert.equal(ask('/live/plan', { match: 'nope', round: 1, plan: { plays: [], wake: null } }, a)[0], 404);
});

test('when the forty seconds run out, whoever has not chosen passes', () => {
  const a = account(), b = account();
  const seat = seated(a, b), plan = battle.choosePlan(seat.views[0], 0);
  for (const player of [a, b]) ok('/live/poll', { match: seat.id, have: 1, ready: 1 }, player);
  const started = ok('/live/poll', { match: seat.id, have: 1 }, a);
  assert.ok(started.left > ROUND_MS - 1000 && started.left <= ROUND_MS, 'the clock runs once both are ready');
  ok('/live/plan', { match: seat.id, round: 1, plan }, a);
  wait(ROUND_MS - 3000); ok('/live/poll', { match: seat.id, have: 1 }, b);
  assert.equal(ok('/live/poll', { match: seat.id, have: 1 }, a).decided, undefined, 'not before the time is up');
  wait(3000 + GRACE_MS + 100);
  const late = ask('/live/plan', { match: seat.id, round: 1, plan: battle.choosePlan(seat.views[1], 0) }, b);
  assert.equal(late[0], 409, 'a plan after the time is up is too late');
  const mine = ok('/live/poll', { match: seat.id, have: 1 }, a), theirs = ok('/live/poll', { match: seat.id, have: 1 }, b);
  assert.deepEqual(mine.decided.bot, { plays: [], wake: null });
  assert.deepEqual(theirs.decided.mine, { plays: [], wake: null }, 'the one who ran out of time is told they passed');
  assert.equal(mine.decided.mine, undefined);
  assert.equal(shape(local(seat.views[1], theirs.decided.mine, theirs.decided.bot)), shape(theirs.decided.next));
});

test('a player who drops out for a moment comes back into the same round', () => {
  const a = account(), b = account();
  const seat = seated(a, b);
  round(seat, [a, b]);
  for (const player of [a, b]) ok('/live/poll', { match: seat.id, have: 2, ready: 2 }, player);
  wait(AWAY_MS + 2000);
  const alone = ok('/live/poll', { match: seat.id, have: 2 }, a);
  assert.equal(alone.rivalAway, true, 'the one who stayed is told the rival is away');
  assert.equal(alone.rivalGone, false);
  const back = ok('/live/poll', { match: seat.id, view: true }, b);
  assert.equal(back.round, 2); assert.equal(back.taken, false);
  assert.equal(shape(back.state), shape(seat.views[1]), 'the match is where they left it');
  assert.ok(back.left > 0, 'and the round is still open');
  assert.equal(ok('/live/poll', { match: seat.id, have: 2 }, a).rivalAway, false);
  round(seat, [a, b]);
});

test('a player who does not come back is played by the computer, and the match still counts for both', () => {
  const a = account(), b = account();
  const seat = seated(a, b);
  round(seat, [a, b]);
  wait(GONE_MS + 1000);
  let answer = ok('/live/poll', { match: seat.id, have: seat.views[0].round, ready: seat.views[0].round }, a);
  assert.equal(answer.rivalGone, true);
  for (let turn = 0; turn < 8 && !answer.over; turn += 1) {
    const plan = battle.choosePlan(seat.views[0], 0);
    answer = ok('/live/plan', { match: seat.id, round: seat.views[0].round, plan }, a);
    assert.ok(answer.decided, 'the computer answers as soon as I have chosen');
    assert.equal(shape(local(seat.views[0], plan, answer.decided.bot)), shape(answer.decided.next));
    seat.views[0] = answer.decided.next;
  }
  assert.equal(answer.over, true);
  const mine = answer.decided.result, theirs = ok('/live/poll', { match: seat.id }, b);
  assert.equal(theirs.taken, true); assert.equal(theirs.over, true);
  assert.equal(mine.me.matches, 1); assert.equal(theirs.result.me.matches, 1);
  assert.equal(mine.me.week, 1); assert.equal(theirs.result.me.week, 1);
  const outcome = seat.views[0].outcome;
  assert.equal(mine.me.wins, outcome === 1 ? 1 : 0); assert.equal(theirs.result.me.wins, outcome === -1 ? 1 : 0);
  assert.equal(mine.change, outcome === 1 ? 10 : 0); assert.equal(theirs.result.change, outcome === -1 ? 10 : 0);
  assert.ok(ok('/live/join', {}, a).waiting, 'afterwards both are free to play again');
  ok('/live/leave', {}, a);
});

test('leaving a match hands my side to the computer at once', () => {
  const a = account(), b = account();
  const seat = seated(a, b);
  ok('/live/leave', { match: seat.id }, b);
  assert.equal(ok('/live/poll', { match: seat.id, have: 1 }, a).rivalGone, true);
  let answer;
  for (let turn = 0; turn < 8 && !answer?.over; turn += 1) { answer = ok('/live/plan', { match: seat.id, round: seat.views[0].round, plan: { plays: [], wake: null } }, a); seat.views[0] = answer.decided.next; }
  assert.equal(answer.over, true);
});

test('eight fixed emotes, not many in a row, and never a word of a player\'s own', () => {
  const a = account(), b = account();
  const seat = seated(a, b);
  ok('/live/emote', { match: seat.id, emote: 2 }, a);
  assert.deepEqual(ok('/live/poll', { match: seat.id, have: 1 }, b).emote, { id: 2, n: 1 });
  assert.equal(ok('/live/poll', { match: seat.id, have: 1 }, a).emote, undefined, 'my own emote is not sent back to me');
  assert.equal(ask('/live/emote', { match: seat.id, emote: 3 }, a)[0], 429, 'too soon after the last one');
  for (const bad of [8, -1, 'hello', 1.5, null, { text: 'hi' }]) assert.equal(ask('/live/emote', { match: seat.id, emote: bad }, b)[0], 400);
  wait(7000);
  for (const player of [a, b]) assert.equal(ok('/live/poll', { match: seat.id, have: 1 }, player).emote, undefined, 'an emote fades');
  let sent = 0;
  for (let turn = 0; turn < 14; turn += 1) { wait(2600); for (const player of [a, b]) ok('/live/poll', { match: seat.id, have: 1 }, player); if (ask('/live/emote', { match: seat.id, emote: turn % 6 }, a)[0] === 200) sent += 1; }
  assert.ok(sent <= 10, `at most ten in a minute (${sent})`);
  ok('/live/leave', { match: seat.id }, a); ok('/live/leave', { match: seat.id }, b);
});

test('an open live match pairs players of like strength, and a hidden player stays hidden', () => {
  const strong = playable.filter(id => cards[id].rarity === 'epic' || cards[id].rarity === 'legendary').slice(0, 12);
  const a = account(), far = account(strong), b = account(starterDeck, { hidden: true, artifact:{ material:'gold', shape:'owl', realm:'ember', name:[0,1] } });
  assert.equal(ok('/live/join', {}, a).waiting, true);
  assert.equal(ok('/live/join', {}, far).waiting, true, 'a much stronger collection is not seated with a starter deck');
  const joined = ok('/live/join', {}, b), mine = ok('/live/poll', { view: true }, a);
  assert.equal(joined.match, mine.match);
  assert.equal(joined.friendly, false);
  assert.equal(mine.rival.name, null, 'a hidden rival has no name and no look'); assert.equal(mine.rival.look, null);
  assert.equal(mine.rival.artifact, undefined); assert.equal(mine.copies, undefined);
  assert.deepEqual(joined.rival.name, [3, 7]);
  assert.equal(ok('/live/poll', {}, far).waiting, true);
  wait(7000);
  assert.equal(ok('/live/poll', {}, far).idle, true, 'whoever stops asking is no longer waiting');
  for (const player of [a, b]) ok('/live/leave', { match: joined.match }, player);
});

test('a whole open live match: both seats agree with the server every round, and both are scored', () => {
  const a = account(), b = account();
  const seat = seated(a, b);
  let decided;
  while (seat.views[0].outcome === null) decided = round(seat, [a, b]);
  const outcome = seat.views[0].outcome, results = decided.map(answer => answer.result);
  assert.equal(seat.views[1].outcome, 0 - outcome);
  assert.equal(results[0].me.matches, 1); assert.equal(results[1].me.matches, 1);
  assert.equal(results[0].change, outcome === 1 ? 10 : 0); assert.equal(results[1].change, outcome === -1 ? 10 : 0);
  assert.equal(results[0].me.points + results[1].me.points, outcome === 0 ? 0 : 10);
  assert.equal(ok('/me', {}, a).me.matches, 1);
});

// ---- Rooms: two friends meet by a short code, with no friend list ----
const { ROOM_MS, ROOM_LETTERS, ROOM_LENGTH, EMOTES } = await import('./tools/rival-live.mjs');
const { HOME, WARDENS, LOANS } = await import('./tools/rival-coop.mjs');
test('two unmarked clients can still duel and face a Warden with their own decks, including replay', () => {
  for(const mode of ['duel','coop']) {
    const a=account(), b=account();
    const old=(path,body,user)=>{
      const [status,data]=raw('/live/'+path,body,user);
      assert.equal(status,200);
      return data;
    };
    const host=old('room',{mode,realm:'ember'},a);
    assert.equal(host.roomProtocol,1);
    const joined=old('enter',{code:host.room},b), match=joined.match;
    assert(match && joined.state);
    assert.equal(old('poll',{view:true},a).match,match);
    if(mode==='coop'){
      assert(!joined.coop.role && !joined.rival.loan);
      assert.equal(joined.coop.lent.length,12);
    }
    for(let n=1;n<=6;n++){
      const move={match,round:n,plan:{plays:[],wake:null}};
      old('plan',move,a);
      if(old('plan',move,b).over)break;
    }
    assert(old('replay',{match},a).waiting);
    assert.equal(ask('/live/replay',{match},b)[1].error,'room-version');
    const again=old('replay',{match},b);
    assert(again.match && again.match!==match && !again.rival.loan);
  }
});
test('mixed room clients cannot consume a seat, downgrade a reviewed deal or auto-start while a legacy host is gone', () => {
  const a=account(), b=account();
  const host=ok('/live/room',{mode:'coop',realm:'grove'},a);
  const code=host.room;
  assert.equal(host.roomProtocol,2);
  assert.deepEqual(raw('/live/enter',{code},b),[409,{error:'room-version'}]);
  assert.equal(raw('/live/enter',{code,roomProtocol:3},b)[0],409);
  const still=ok('/live/poll',{room:code},a);
  assert(still.versionMismatch && !still.paired && !still.match);
  const guest=ok('/live/enter',{code},b);
  assert(guest.paired && !guest.accepted && !guest.match);
  assert.equal(raw('/live/room-ready',{code,revision:guest.revision,role:guest.role,accept:true},b)[0],409);
  ok('/live/leave',{room:code},b);
  const legacy=raw('/live/room',{mode:'duel'},a)[1];
  assert.equal(ask('/live/enter',{code:legacy.room},b)[1].error,'room-version');
  wait(7000);
  assert.equal(raw('/live/enter',{code:legacy.room},b)[0],404);
  assert.equal(raw('/live/poll',{view:true},a)[1].room,legacy.room);
  assert(raw('/live/enter',{code:legacy.room},b)[1].match);
});

function agree(note, player, update = {accept:true}) {
  return ok('/live/room-ready', { code:note.room, role:note.role, revision:note.revision, ...update }, player);
}
function review(code, host, guest) {
  const theirs = ok('/live/enter', {code}, guest);
  const mine = ok('/live/poll', {}, host);
  assert(theirs.paired && mine.paired && !theirs.match && !mine.match);
  assert(agree(mine, host).waiting);
  return agree(theirs, guest);
}

test('a room code is short, has no look-alike characters, and seats two friends who are not on each other\'s list', () => {
  const a = account(), b = account(otherDeck);
  const room = ok('/live/room', { mode: 'duel' }, a);
  assert.equal(room.waiting, true); assert.equal(room.mode, 'duel');
  assert.equal(room.room.length, ROOM_LENGTH);
  assert.ok([...room.room].every(letter => ROOM_LETTERS.includes(letter)));
  assert.ok(!/[01OIL]/.test(ROOM_LETTERS), 'no 0, O, 1, I or L');
  assert.equal(ok('/live/poll', { view: true }, a).room, room.room, 'the host keeps the code while waiting');
  // Typed in small letters, with a space and a dash: it is the same code.
  const typed = `${room.room.slice(0, 2).toLowerCase()} -${room.room.slice(2).toLowerCase()}`;
  const joined = review(typed, a, b), mine = ok('/live/poll', { view: true }, a);
  assert.ok(joined.match); assert.equal(mine.match, joined.match);
  assert.equal(joined.friendly, true, 'a room match is friendly'); assert.equal(joined.coop, undefined);
  assert.deepEqual(joined.rival.name, [3, 7], 'only the two name words, as numbers');
  assert.equal(ask('/live/enter', { code: room.room }, account())[0], 404, 'a used code is gone');
  // The whole match plays like any live match, and scores nothing.
  const seat = { id: joined.match, views: [mine.state, joined.state] };
  let decided;
  while (seat.views[0].outcome === null) decided = round(seat, [a, b]);
  assert.equal(decided[0].result.friendly, true); assert.equal(decided[0].result.change, 0);
  assert.equal(ok('/me', {}, a).me.matches, 0); assert.equal(ok('/me', {}, b).me.points, 0);
  const stranger = account();
  assert.equal(ask('/live/replay', { match: seat.id }, stranger)[0], 404);
  assert.equal(ok('/live/replay', { match: seat.id }, a).waiting, true);
  assert.equal(ok('/live/join', {}, stranger).waiting, true);
  assert.equal(ok('/live/poll', { view: true }, a).waiting, true);
  const next = ok('/live/replay', { match: seat.id }, b);
  assert.ok(next.friendly && next.match !== seat.id);
  assert.equal(ok('/live/poll', { view: true }, a).match, next.match);
  assert.equal(ask('/live/replay', { match: seat.id }, a)[0], 404);
  ok('/live/leave', {}, stranger);
  for (const player of [a, b]) ok('/live/leave', { match: next.match }, player);
});

test('a room closes by itself, cannot be entered by its host, and wrong codes run out', () => {
  const a = account(), b = account(), c = account();
  const room = ok('/live/room', {}, a);
  assert.equal(ask('/live/enter', { code: room.room }, a)[0], 404, 'not my own room');
  assert.equal(ask('/live/enter', { code: 'ZZZZZ' === room.room ? 'YYYYY' : 'ZZZZZ' }, b)[0], 404);
  assert.equal(ask('/live/enter', { code: '' }, b)[0], 404);
  assert.equal(ask('/live/enter', { code: { text: 'hello' } }, b)[0], 404);
  // A second room from the same host replaces the first.
  ok('/live/poll', {}, a);
  const again = ok('/live/room', { mode: 'duel' }, a);
  assert.notEqual(again.room, undefined);
  if (again.room !== room.room) assert.equal(ask('/live/enter', { code: room.room }, b)[0], 404, 'the old code no longer works');
  // A trip to the share sheet outlasts the public heartbeat.
  wait(7000);
  assert.equal(ok('/live/enter', {code:again.room}, b).waiting, true);
  // A room that is kept open still ends after ten minutes.
  const long = ok('/live/room', {}, a);
  for (let passed = 0; passed < ROOM_MS + 5000; passed += 4000) { wait(4000); ok('/live/poll', {}, a); if (passed > ROOM_MS) break; }
  assert.equal(ask('/live/enter', { code: long.room }, b)[0], 404, 'the code has run out');
  assert.equal(ok('/live/poll', {}, a).idle, true);
  // Guessing is slow: ten tries in ten minutes.
  let refused = 0;
  for (let tries = 0; tries < 14; tries += 1) refused += ask('/live/enter', { code: 'QQQQQ' }, c)[0] === 429;
  assert.ok(refused >= 4, `tries run out (${refused})`);
  // Leaving closes my room.
  const last = ok('/live/room', {}, a); ok('/live/leave', {}, a);
  assert.equal(ask('/live/enter', { code: last.room }, b)[0], 404);
});

test('whoever waits in a room is never seated with a stranger', () => {
  const a = account(), b = account();
  ok('/live/room', {}, a);
  assert.equal(ok('/live/join', {}, b).waiting, true, 'the open queue does not see the room');
  assert.equal(ok('/live/poll', {}, a).match, undefined);
  ok('/live/leave', {}, a); ok('/live/leave', {}, b);
});

// ---- Co-op: the same code, two friends on one side, a Warden on the other ----
// What the game does with a decided co-op round: my friend's cards and the team's energy are put on my side only now.
function localTeam(view, decided) {
  const state = structuredClone(view), [team, foe] = state.sides;
  team.hand.push(...decided.team.cards); team.energy = decided.team.energy; team.wakes = decided.team.wakes; delete team.lanes;
  for (const play of decided.bot.plays ?? []) { const at = foe.hand.findIndex(card => card?.hidden); if (at >= 0) foe.hand[at] = play.id; else foe.hand.push(play.id); }
  return battle.resolveRound(state, [decided.mine, decided.bot], false).state;
}
const field = state => JSON.stringify({ round: state.round, outcome: state.outcome, sides: state.sides.map(side => ({ points: side.points, board: side.board.map(lane => lane.map(unit => [unit.id, unit.life, unit.awake ?? false])) })) });
function coopSeat(a, b, realm = 'grove') {
  const room = ok('/live/room', { mode: 'coop', realm }, a);
  assert.equal(room.mode, 'coop'); assert.equal(room.realm, realm);
  const joined = review(room.room, a, b), mine = ok('/live/poll', { view: true }, a);
  assert.equal(mine.match, joined.match);
  return { id: joined.match, answers: [mine, joined], views: [mine.state, joined.state] };
}

test('co-op: each friend holds their own hand and bridge, and the Warden stands on the middle one', () => {
  const a = account(), b = account(otherDeck);
  assert.equal(ask('/live/room', { mode: 'coop', realm: 'nowhere' }, a)[0], 400);
  assert.equal(ask('/live/room', { mode: 'coop' }, a)[0], 400);
  const seat = coopSeat(a, b, 'grove');
  for (const side of [0, 1]) {
    const answer = seat.answers[side], view = seat.views[side], [team, foe] = view.sides;
    assert.equal(answer.friendly, true);
    assert.equal(answer.rival.coop, true); assert.equal(answer.rival.warden, WARDENS.grove.boss); assert.equal(answer.rival.name, null);
    assert.equal(answer.coop.home, HOME[side]); assert.equal(answer.coop.shared, 1); assert.equal(answer.coop.wakes, 1);
    assert.deepEqual(answer.coop.mate.name, [3, 7], 'my friend is two name words, as numbers');
    assert.equal(answer.coop.mate.hand, 4);
    assert.equal(team.hand.length, 4, 'my own four cards');
    assert.ok(team.hand.every(id => LOANS[answer.coop.role].includes(id)), 'and only mine');
    assert.equal(team.energy, battle.energyByRound[0], 'the round\'s full energy for each');
    assert.equal(team.wakes, 1, 'one Awakening each');
    assert.deepEqual(team.lanes, [HOME[side], 1]);
    assert.ok(foe.hand.every(card => card.hidden) && foe.deck.every(card => card.hidden), 'the Warden\'s cards are hidden');
    assert.equal(foe.board[1][0].id, WARDENS.grove.boss); assert.equal(foe.board[1][0].boss, true);
    assert.equal(view.rule, 'regrow');
  }
  assert.notEqual(seat.answers[0].coop.lead, seat.answers[1].coop.lead, 'one of the two leads the round');
  // A plan on my friend's bridge, two legends on the shared one, a card I do not hold, or a Call: none is taken.
  const [mine] = seat.views, cheap = mine.sides[0].hand.filter(id => cards[id].cost <= 1);
  const any = mine.sides[0].hand.find(id => cards[id].cost <= mine.sides[0].energy);
  const refuse = plan => assert.equal(ask('/live/plan', { match: seat.id, round: 1, plan }, a)[0], 400, JSON.stringify(plan));
  refuse({ plays: [{ id: any, lane: HOME[1] }], wake: null });
  refuse({ plays: [{ id: seat.views[1].sides[0].hand[0], lane: HOME[0] }], wake: null });
  refuse({ plays: [], wake: null, call: 0 });
  if (cheap.length >= 2) refuse({ plays: [{ id: cheap[0], lane: 1 }, { id: cheap[1], lane: 1 }], wake: null });
  ok('/live/plan', { match: seat.id, round: 1, plan: { plays: [{ id: any, lane: HOME[0] }], wake: null } }, a);
  for (const player of [a, b]) ok('/live/leave', { match: seat.id }, player);
});

test('a whole co-op match: both screens agree with the server every round, and nothing is scored', () => {
  for (const realm of Object.keys(WARDENS)) {
    const a = account(), b = account(otherDeck), seat = coopSeat(a, b, realm);
    let last, rounds = 0, held = [0, 0];
    while (seat.views[0].outcome === null) {
      const number = seat.views[0].round;
      const plans = seat.views.map(view => { const plan = battle.choosePlan(view, 0); return { plays: plan.plays ?? [], wake: plan.wake ?? null }; });
      // A view lets each player plan only what the server will take, except a second card on the shared bridge.
      for (const [side, plan] of plans.entries()) { let shared = 0; plan.plays = plan.plays.filter(play => play.lane !== 1 || (shared += 1) <= 1); }
      const first = ok('/live/plan', { match: seat.id, round: number, plan: plans[0] }, a);
      assert.equal(first.decided, undefined);
      const second = ok('/live/plan', { match: seat.id, round: number, plan: plans[1] }, b);
      const decided = [ok('/live/poll', { match: seat.id, have: number }, a).decided, second.decided];
      for (const side of [0, 1]) {
        assert.deepEqual(decided[side].team.cards, JSON.parse(JSON.stringify(plans[1 - side].plays.map(play => play.id))), 'my friend\'s cards are named only now');
        assert.equal(decided[side].mine.plays.length, plans[0].plays.length + plans[1].plays.length, 'every planned card is played');
        assert.equal(field(localTeam(seat.views[side], decided[side])), field(decided[side].next), `${realm}: seat ${side} and the server agree on round ${number}`);
        if (decided[side].team.kept) held[side] += 1;
        seat.views[side] = decided[side].next;
      }
      const [x, y] = seat.views;
      assert.equal(JSON.stringify(x.sides[0].board.flat().map(unit => unit.id)), JSON.stringify(y.sides[0].board.flat().map(unit => unit.id)), 'one board for both');
      for (const unit of x.sides[0].board.flat()) assert.equal(unit.mate, !y.sides[0].board.flat().find(other => other.id === unit.id).mate, 'each legend is mine or my friend\'s');
      for (const [side, view] of seat.views.entries()) {
        assert.ok(view.sides[0].hand.every(id => LOANS[seat.answers[side].coop.role].includes(id)), 'a hand holds only its owner\'s cards');
        assert.ok(view.sides[0].board[HOME[1 - side]].every(unit => unit.mate), 'my friend\'s bridge holds only their legends');
        assert.ok(view.sides[0].board[1].filter(unit => !unit.mate).length <= 1, 'one place each on the shared bridge');
      }
      last = decided; rounds += 1;
    }
    assert.ok(rounds >= 4 && rounds <= 6);
    for (const side of [0, 1]) {
      assert.equal(last[side].result.friendly, true); assert.equal(last[side].result.coop, true); assert.equal(last[side].result.change, 0);
      assert.equal(last[side].result.outcome, seat.views[0].outcome, 'the team wins or loses together');
    }
    assert.equal(seat.views[0].outcome, seat.views[1].outcome);
    assert.equal(ok('/me', {}, a).me.matches, 0); assert.equal(ok('/me', {}, b).me.matches, 0);
  }
});

test('Play again in co-op offers the next hands for review before either player accepts the deal', () => {
  const a = account(), b = account(otherDeck), seat = coopSeat(a, b, 'grove');
  const pass = { plays: [], wake: null };
  for (let turn = 1; turn <= 6; turn++) {
    ok('/live/plan', {match:seat.id, round:turn, plan:pass}, a);
    if (ok('/live/plan', {match:seat.id, round:turn, plan:pass}, b).over) break;
  }
  assert.equal(ok('/live/replay', {match:seat.id}, b).waiting,true);
  const mine = ok('/live/replay', {match:seat.id}, a);
  const guest = ok('/live/poll', {view:true}, b);
  assert(mine.paired && guest.paired && !mine.match && !guest.match);
  assert.equal(mine.role,seat.answers[0].coop.role);
  assert.equal(guest.role,seat.answers[1].coop.role);
  assert.equal(guest.room,mine.room);
  assert.equal(ask('/live/replay', {match:seat.id}, b)[0],404);
  assert(agree(guest,b).waiting);
  const next=agree(mine,a);
  assert(next.match && next.match!==seat.id);
  assert.deepEqual(next.state.sides[0].hand,mine.loans[mine.role].slice(0,4).map(c=>c.id));
  const other = ok('/live/poll', {view:true}, b);
  assert.equal(other.match,next.match);
  assert.deepEqual(other.state.sides[0].hand,guest.loans[guest.role].slice(0,4).map(c=>c.id));
});

test('co-op: a friend who leaves is played by the computer, with their own cards, and emotes reach the friend', () => {
  const a = account(), b = account(otherDeck), seat = coopSeat(a, b, 'tide');
  ok('/live/emote', { match: seat.id, emote: EMOTES - 1 }, a);
  assert.deepEqual(ok('/live/poll', { match: seat.id, have: 1 }, b).emote, { id: EMOTES - 1, n: 1 });
  ok('/live/leave', { match: seat.id }, b);
  let view = seat.views[0], rounds = 0;
  while (view.outcome === null && rounds < 8) {
    const plan = battle.choosePlan(view, 0); let shared = 0;
    const answer = ok('/live/plan', { match: seat.id, round: view.round, plan: { plays: (plan.plays ?? []).filter(play => play.lane !== 1 || (shared += 1) <= 1), wake: plan.wake ?? null } }, a);
    assert.ok(answer.decided, 'the round is decided at once: the computer chose for my friend');
    assert.ok(answer.decided.team.cards.every(id => LOANS[seat.answers[1].coop.role].includes(id)));
    assert.equal(field(localTeam(view, answer.decided)), field(answer.decided.next));
    view = answer.decided.next; rounds += 1;
  }
  assert.notEqual(view.outcome, null);
});

test('private invitations survive a share-sheet pause, with consent required after everyone returns', () => {
  for (const delay of [5, 7, 60, 599]) {
    const a=account(), b=account(), c=account();
    const {room:code} = ok('/live/room', {mode:'coop',realm:'grove'}, a);
    wait(delay * 1000);
    const guest = ok('/live/enter', {code}, b);
    assert(guest.paired && guest.waiting && !guest.match && !guest.accepted);
    assert.equal(ask('/live/enter', {code}, c)[0],404, 'no third seat');
    assert.equal(ask('/live/room-ready', {code, accept:true, revision:1, role:guest.role}, c)[0],404);
    assert.equal(agree(guest,b).accepted,true);
    wait(AWAY_MS + 100);
    const host = ok('/live/poll',{},a);
    assert(host.paired && !host.friendReady && !host.here, 'guest went away and consent expired');
    assert.equal(agree(host,a).waiting,true);
    const back = ok('/live/poll',{},b);
    assert(back.friendReady && !back.accepted);
    const game = agree(back,b);
    assert.equal(ok('/live/poll',{view:true},a).match,game.match);
    for (const user of [a,b]) ok('/live/leave',{match:game.match},user);
  }
  const a=account(), b=account();
  const first = ok('/live/room',{},a);
  wait(601000);
  assert.deepEqual(ask('/live/enter',{code:first.room},b),[404,{error:'expired'}]);
  assert.equal(ok('/live/poll',{room:first.room},a).reason,'expired');
  const second=ok('/live/room',{},a);
  ok('/live/leave',{room:second.room},a);
  assert.deepEqual(ask('/live/enter',{code:second.room},b),[404,{error:'cancelled'}]);
  ok('/live/join',{},a); wait(7000);
  assert.equal(ok('/live/poll',{},a).idle,true, 'the public queue still drops a silent player');
});

test('a guest can decline, swap requests revoke earlier consent, and a hidden player cannot start a Warden battle', () => {
  const a=account(), b=account();
  const {room:code} = ok('/live/room',{mode:'coop', realm:'tide'},a);
  const old = ok('/live/enter',{code},b);
  assert.equal(agree(old,b).accepted,true);
  const host = ok('/live/poll',{},a);
  const swapped = agree(host,a,{swap:true});
  assert.equal(swapped.role,old.role);
  assert(!swapped.accepted && !swapped.friendReady);
  const stale = agree(old,b);
  assert(stale.changed && !stale.accepted);
  assert(agree(swapped,a).accepted);
  ok('/live/poll',{visible:false},a);
  const guest = ok('/live/poll',{},b);
  assert(!guest.here && !guest.friendReady);
  assert(agree(guest,b).waiting);
  ok('/live/leave',{room:code},b);
  assert.equal(ok('/live/poll',{room:code},a).reason,'cancelled');
  assert.equal(ask('/live/room-ready',{code,role:swapped.role,revision:swapped.revision,accept:true},a)[0],404);
  assert.equal(ok('/me',{},a).me.matches,0);
  const next=ok('/live/room',{},a);
  assert.equal(ok('/live/leave',{room:code},a).left,false, 'late cancel cannot close the next room');
  assert.equal(ok('/live/poll',{},a).room,next.room);
  ok('/live/leave',{room:next.room},a);
});

test('the first hand, costs and every drawn card match the agreed loans across 100 games per seat and role', () => {
  const realms=Object.keys(WARDENS);
  assert.equal(new Set(Object.values(LOANS).flat()).size,24);
  for(const deck of Object.values(LOANS)) assert.deepEqual(deck.map(id=>cards[id].cost), [1,1,1,2,2,2,3,3,3,4,4,5]);
  let played=0, resolved=0;
  for(let i=0;i<100;i++) for(const swap of [false,true]) {
    const players=[account(),account()];
    const {room:code}=ok('/live/room',{mode:'coop',realm:realms[i%realms.length]},players[0]);
    const preview=ok('/live/enter',{code},players[1]);
    if(swap) agree(preview,players[1],{swap:true});
    const offers=players.map(p=>ok('/live/poll',{room:code},p));
    assert.deepEqual(offers[0].loans,offers[1].loans);
    assert.deepEqual(offers.map(x=>x.role),swap?['spark','shield']:['shield','spark']);
    assert.equal(agree(offers[0],players[0]).waiting,true);
    const joined=agree(offers[1],players[1]);
    const views=players.map((user,side)=>{
      const offer=offers[side], loan=offer.loans[offer.role];
      const answer=ok('/live/poll',{view:true},user);
      assert.equal(answer.match,joined.match);
      assert.equal(answer.coop.role,offer.role);
      assert.deepEqual(answer.coop.lent,[]);
      assert.deepEqual(loan.map(x=>x.id).sort(),[...LOANS[offer.role]].sort());
      assert(loan.every(({id,cost})=>cards[id].cost===cost));
      const mine=answer.state.sides[0];
      assert.deepEqual(mine.hand,loan.slice(0,4).map(x=>x.id));
      assert.deepEqual(mine.deck,loan.slice(4).map(x=>x.id));
      return answer.state;
    });
    for(let round=1;round<=6;round++) {
      const plans=views.map((view,side)=>{
        const mine=view.sides[0];
        assert(mine.hand.every(id=>LOANS[offers[side].role].includes(id)));
        const plan=battle.choosePlan(view,0);
        let shared=mine.board[1].filter(u=>!u.mate).length;
        return {plays:plan.plays.filter(p=>p.lane!==1||++shared<=1),wake:plan.wake??null};
      });
      const order=i%2?[1,0]:[0,1];
      for(const side of order) ok('/live/plan',{match:joined.match,round,plan:plans[side]},players[side]);
      for(const side of order) {
        const {decided}=ok('/live/poll',{match:joined.match,have:round},players[side]);
        assert.equal(decided.mine.plays.length,plans[0].plays.length+plans[1].plays.length);
        assert.equal(field(localTeam(views[side],decided)),field(decided.next));
        views[side]=decided.next;
        if(decided.result) assert(decided.result.coop && decided.result.change===0);
      }
      resolved++;
      assert.equal(views[0].outcome,views[1].outcome);
      if(views[0].outcome!==null) break;
    }
    assert.notEqual(views[0].outcome,null);
    for(const user of players) {
      const {me}=ok('/me',{},user);
      assert.equal(me.matches,0); assert.equal(me.week,0); assert.equal(me.deckRecord.matches,0);
      assert.equal(me.points,0); assert.equal(me.pickRarity,null);
    }
    played++;
  }
  assert.equal(played,200);
  assert(resolved>=800);
});
