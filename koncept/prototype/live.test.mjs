// Live rival matches: two players at the same time, each told only what they may know, decided by the server.
import assert from 'node:assert/strict';
import test from 'node:test';
process.env.RIVAL_DB = ':memory:';
const { handle, clock } = await import('./tools/rival-server.mjs');
const { ROUND_MS, GRACE_MS, GONE_MS, AWAY_MS } = await import('./tools/rival-live.mjs');
const { battle, starterDeck, playable, cards } = globalThis.Animyth;

const ask = (path, body = {}, auth = null) => handle('POST', path, body, { headers: { authorization: auth ? `Bearer ${auth.id}.${auth.secret}` : '', 'x-forwarded-for': String(Math.random()) }, socket: {} });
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
  const a = account(), b = account(otherDeck); befriend(a, b);
  const seat = seated(a, b, true), plan = battle.choosePlan(seat.views[0], 0);
  assert.ok(plan.plays.length, 'the first player has something to play');
  const locked = ok('/live/plan', { match: seat.id, round: 1, plan }, a);
  assert.deepEqual(locked.locked, [true, false]);
  const seen = ask('/live/poll', { match: seat.id, have: 1, view: true }, b)[1], text = JSON.stringify(seen);
  assert.deepEqual(seen.locked, [false, true], 'the rival is told only that I am ready');
  assert.equal(seen.decided, undefined);
  for (const play of plan.plays) assert.ok(!text.includes(`"${play.id}"`), 'the card I chose is not shown yet');
  assert.equal(ask('/live/plan', { match: seat.id, round: 1, plan }, a)[0], 409, 'a plan cannot be changed once it is locked');
  const done = ok('/live/plan', { match: seat.id, round: 1, plan: { plays: [], wake: null } }, b);
  assert.deepEqual(done.decided.bot, JSON.parse(JSON.stringify(plan)), 'now the cards are shown');
  assert.equal(done.round, 2);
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

test('six fixed emotes, not many in a row, and never a word of a player\'s own', () => {
  const a = account(), b = account();
  const seat = seated(a, b);
  ok('/live/emote', { match: seat.id, emote: 2 }, a);
  assert.deepEqual(ok('/live/poll', { match: seat.id, have: 1 }, b).emote, { id: 2, n: 1 });
  assert.equal(ok('/live/poll', { match: seat.id, have: 1 }, a).emote, undefined, 'my own emote is not sent back to me');
  assert.equal(ask('/live/emote', { match: seat.id, emote: 3 }, a)[0], 429, 'too soon after the last one');
  for (const bad of [6, -1, 'hello', 1.5, null, { text: 'hi' }]) assert.equal(ask('/live/emote', { match: seat.id, emote: bad }, b)[0], 400);
  wait(7000);
  for (const player of [a, b]) assert.equal(ok('/live/poll', { match: seat.id, have: 1 }, player).emote, undefined, 'an emote fades');
  let sent = 0;
  for (let turn = 0; turn < 14; turn += 1) { wait(2600); for (const player of [a, b]) ok('/live/poll', { match: seat.id, have: 1 }, player); if (ask('/live/emote', { match: seat.id, emote: turn % 6 }, a)[0] === 200) sent += 1; }
  assert.ok(sent <= 10, `at most ten in a minute (${sent})`);
  ok('/live/leave', { match: seat.id }, a); ok('/live/leave', { match: seat.id }, b);
});

test('an open live match pairs players of like strength, and a hidden player stays hidden', () => {
  const strong = playable.filter(id => cards[id].rarity === 'epic' || cards[id].rarity === 'legendary').slice(0, 12);
  const a = account(), far = account(strong), b = account(starterDeck, { hidden: true });
  assert.equal(ok('/live/join', {}, a).waiting, true);
  assert.equal(ok('/live/join', {}, far).waiting, true, 'a much stronger collection is not seated with a starter deck');
  const joined = ok('/live/join', {}, b), mine = ok('/live/poll', { view: true }, a);
  assert.equal(joined.match, mine.match);
  assert.equal(joined.friendly, false);
  assert.equal(mine.rival.name, null, 'a hidden rival has no name and no look'); assert.equal(mine.rival.look, null);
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
