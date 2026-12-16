import assert from 'node:assert/strict';
import test from 'node:test';
process.env.RIVAL_DB = ':memory:';
const { handle } = await import('./tools/rival-server.mjs');
const { battle, starterDeck, playable } = globalThis.Animyth;
const deck = ['flarrow', 'halowl', 'swashle', 'gloamer', ...starterDeck.filter(id => id !== 'halowl').slice(-8)];
const away = playable.filter(id => !deck.includes(id)).slice(0, 12);
const pass = { plays: [], wake: null };
const play = (id, lane, destination) => ({ plays: [{ id, lane, ...(destination != null && { destination }) }], wake: null });
let request = 0;
const raw = (user, path, body) => handle('POST', path, { bridgeVersion: 1, ...body },
  { headers: { authorization: user ? 'Bearer ' + user.id + '.' + user.secret : '', 'x-forwarded-for': 'stored-' + request++ }, socket: {} });
function post(user, path, body = {}) {
  const [code, response] = raw(user, path, body);
  assert.equal(code, 200, path + ' ' + response.error);
  return JSON.parse(JSON.stringify(response));
}
const store = (user, deck) => post(user, '/deck', { deck, build: [], realm: 'ember', call: 'guard', name: [3, 7] });
function join(ids = deck) {
  const account = post(null, '/account');
  post(account, '/collection', { cards: Object.fromEntries([...deck, ...away, ...ids].map(id => [id, { copies: 1 }])) });
  store(account, ids);
  return account;
}
function masked(view) {
  const [me, foe] = view.sides;
  assert(view.bridges);
  assert([...me.deck, ...foe.deck, ...foe.hand].every(c => c.hidden === 1));
  assert.equal(foe.peek, undefined);
  assert.equal(foe.discount, undefined);
  assert.deepEqual(view.history, []);
}

test('real stored AI plays to a single ranked result, private draws and plans replay on the client', () => {
  const user = join();
  const { match, state, rival } = post(user, '/match');
  assert(rival.training);
  let view = state;
  masked(view);
  while (view.outcome === null) {
    const body = { match, round: view.round, plan: battle.choosePlan(view, 0) };
    const answer = post(user, '/round', body);
    masked(answer.next);
    assert.deepEqual(post(user, '/round', { ...body, plan: pass }), answer);
    assert.deepEqual(answer.mine, body.plan);
    const [mine, foe] = view.sides;
    mine.deck.splice(0, answer.draws.length, ...answer.draws);
    if (answer.discount) foe.discount = answer.discount;
    answer.bot.plays.forEach(({ id }, index) => { foe.hand[index] = id; });
    const local = battle.resolveRound(view, [answer.mine, answer.bot]).state;
    if (!(answer.next.overtime && view.round === 6)) {
      assert.deepEqual(local.sides.map(s => s.board), answer.next.sides.map(s => s.board));
      assert.deepEqual(local.sides[0].hand, answer.next.sides[0].hand);
      assert.equal(local.outcome, answer.next.outcome);
    }
    view = answer.next;
  }
  const me = post(user, '/me').me;
  assert.deepEqual([me.matches, me.week, me.deckRecord.matches], [1, 1, 1]);
});

test('stored friend respects exchanges, delivered bonus draws, secret peeks and version gates', t => {
  const mine = join(), pal = join(away);
  const { code } = post(pal, '/friends');
  post(mine, '/friend/add', { code });
  const make = battle.createMatch;
  t.mock.method(battle, 'createMatch', (n, opts) => make(n, { ...opts, order: deck, traits: [] }));
  t.mock.method(battle, 'choosePlan', () => pass);
  const { match, state, rival } = post(mine, '/friend/match', { code });
  assert(rival.friendly);
  masked(state);
  const turn = (round, plan = pass) => post(mine, '/round', { match, round, plan });
  assert.equal(raw(mine, '/round', { match, round: 1, plan: pass, bridgeVersion: undefined })[0], 409);
  assert.equal(raw(pal, '/round', { match, round: 1, plan: pass })[0], 404);
  assert.equal(raw(mine, '/round', { match, round: 2, plan: pass })[0], 409);
  assert.equal(raw(mine, '/round', { match, round: 1, plan: play('flarrow', 0, '1') })[0], 400);
  turn(1, play('flarrow', 0));
  const second = turn(2, play('halowl', 1));
  assert.deepEqual(second.draws, deck.slice(5, 7));
  assert.equal(second.next.sides[0].discount, deck[5]);
  assert.equal(raw(mine, '/round', { match, round: 3, plan: play('swashle', 1, 2) })[0], 400);
  const third = turn(3, play('swashle', 1, 0));
  assert.equal(third.mine.plays[0].destination, 0);
  assert.equal(third.next.sides[0].board[0][0].id, 'halowl');
  const fourth = turn(4, play('gloamer', 2));
  masked(fourth.next);
  assert(away.includes(fourth.next.sides[0].peek));
  assert.equal(turn(5).next.sides[0].peek, undefined);
  assert(turn(6).result.friendly);
  assert.equal(post(mine, '/me').me.matches, 0);
  assert.equal(post(pal, '/me').me.matches, 0);
});

test('overtime uses original decks after edits, replays a lost reply and scores only the final lead', t => {
  const user = join();
  t.mock.method(battle, 'choosePlan', () => pass);
  const { match } = post(user, '/match');
  store(user, away);
  const turn = (round, plan = pass) => post(user, '/round', { match, round, plan });
  for (let round = 1; round <= 5; round++) turn(round);
  const sixth = turn(6);
  assert.deepEqual(turn(6), sixth);
  assert.equal(post(user, '/me').me.matches, 0);
  assert.equal(sixth.result, undefined);
  const ot = sixth.next;
  masked(ot);
  assert.deepEqual([ot.round, ot.rounds, ot.outcome, ot.overtime], [7, 9, null, true]);
  assert(ot.sides[0].hand.every(id => deck.includes(id)));
  assert.deepEqual(ot.sides.map(s => [s.hand.length, s.deck.length]), [[4, 8], [4, 8]]);
  turn(7);
  turn(8);
  const end = turn(9, play(ot.sides[0].hand[0], 1));
  assert.deepEqual(turn(9), end);
  assert.equal(end.outcome, 1);
  const me = post(user, '/me').me;
  assert.deepEqual([me.wins, me.week, me.matches, me.deckRecord.matches], [1, 1, 1, 0]);
  store(user, deck);
  assert.equal(post(user, '/me').me.deckRecord.matches, 1);
});

test('enemy discounts stay private unless spent, and their Eavesdrop only reports that a card was seen', t => {
  const user = join(away), pal = join();
  const { code } = post(pal, '/friends');
  post(user, '/friend/add', { code });
  const make = battle.createMatch;
  t.mock.method(battle, 'createMatch', (n, opts) => make(n, { ...opts, random: () => 0.999, traits: [] }));
  const discounted = deck[5];
  for (const spend of [false, true]) {
    const { match } = post(user, '/friend/match', { code });
    const bot = t.mock.method(battle, 'choosePlan', ({ round }) => {
      if (round === 1) return play('flarrow', 0);
      if (round === 2) return play('halowl', 1);
      if (round !== 3) return pass;
      const plan = play('gloamer', 2);
      if (spend) plan.plays.push({ id: discounted, lane: 0 });
      return plan;
    });
    const turn = round => post(user, '/round', { match, round, plan: pass });
    turn(1);
    const second = turn(2);
    masked(second.next);
    assert(!JSON.stringify(second).includes('"' + discounted + '"'));
    const third = turn(3);
    masked(third.next);
    assert.equal(third.next.sides[0].seen, true);
    assert.equal(third.discount, spend ? discounted : undefined);
    assert.equal(third.bot.plays.length, spend ? 2 : 1);
    if (!spend) assert(!JSON.stringify(third).includes('"' + discounted + '"'));
    const fourth = turn(4);
    assert.equal(fourth.next.sides[0].seen, undefined);
    assert.equal(fourth.discount, undefined);
    bot.mock.restore();
  }
});
