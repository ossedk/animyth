// Rival matches: the league rules, the hidden strength number, and a whole match decided by the server.
import assert from 'node:assert/strict';
import test from 'node:test';
process.env.RIVAL_DB = ':memory:';
const { handle, score, rate, standing, leagueOf, strength } = await import('./tools/rival-server.mjs');
const { battle, cards, starterDeck, keepers, playable } = globalThis.Animyth;

const ask = (method, path, body = {}, auth = null, address = '1.1.1.1') => handle(method, path, body, { headers: { authorization: auth ? `Bearer ${auth.id}.${auth.secret}` : '', 'x-forwarded-for': address }, socket: {} });
const join = (deck = starterDeck, extra = {}, address) => {
  const [, account] = ask('POST', '/account', {}, null, address ?? String(Math.random()));
  const [status] = ask('POST', '/deck', { deck, build: ['bold', 'mender'], call: 'guard', realm: 'ember', name: [3, 7], portrait: 'tan-braids-brown-ember-rillik', ...extra }, account);
  assert.equal(status, 200);
  return account;
};
// Play a match the way the client does: mirror the state, send a plan, apply the rival's plan the server sends back.
function play(account, choose = (state) => battle.choosePlan(state, 0)) {
  const [status, start] = ask('POST', '/match', {}, account);
  assert.equal(status, 200);
  let state = start.state, last = null;
  for (let round = 0; round < 12 && state.outcome === null; round += 1) {
    const plan = choose(state), [code, answer] = ask('POST', '/round', { match: start.match, plan }, account);
    assert.equal(code, 200, JSON.stringify(answer));
    state = battle.resolveRound(state, [plan, answer.bot], false).state; last = answer;
  }
  assert.equal(state.outcome, last.outcome, 'the client and the server agree on who won');
  return { start, last, state };
}

test('the two lowest leagues never lose points, and a win streak pays more there', () => {
  let me = { points: 0, streak: 0, shield: 0 };
  me = score(me, false); assert.equal(me.points, 0);
  me = score(me, true); assert.equal(me.change, 10);
  me = score(me, true); assert.equal(me.change, 13);
  me = score(me, true); assert.equal(me.change, 16);
  assert.equal(score({ points: 590, streak: 0, shield: 0 }, false).change, 0);
});
test('higher leagues cost points for a loss, but never below the league floor or under the shield', () => {
  assert.equal(score({ points: 650, streak: 0, shield: 0 }, false).change, -4);
  assert.equal(score({ points: 602, streak: 0, shield: 0 }, false).points, 600);
  assert.equal(score({ points: 950, streak: 0, shield: 0 }, false).change, -6);
  assert.equal(score({ points: 1300, streak: 0, shield: 0 }, false).change, -8);
  assert.equal(score({ points: 1203, streak: 0, shield: 0 }, false).points, 1200);
  assert.equal(score({ points: 950, streak: 5, shield: 0 }, true).change, 10, 'no streak bonus in Radiant');
  const up = score({ points: 595, streak: 0, shield: 0 }, true);
  assert.equal(up.promoted, true); assert.equal(up.shield, 3);
  assert.equal(score({ points: 640, streak: 0, shield: 2 }, false).change, 0);
  assert.equal(standing(640).leagueName, 'Blaze'); assert.equal(standing(640).tier, 1); assert.equal(leagueOf(5000), 4);
});
test('the hidden strength number rises with a win, falls with a loss, and grows surer', () => {
  const fresh = { rating: 1500, rd: 350, vol: 0.06 }, foe = { rating: 1500, rd: 200 };
  const won = rate(fresh, foe, 1), lost = rate(fresh, foe, 0);
  assert.ok(won.rating > 1500 && lost.rating < 1500 && won.rd < 350);
  assert.ok(rate(fresh, { rating: 1900, rd: 60 }, 1).rating > won.rating, 'beating a stronger rival counts for more');
});
test('with nobody else around, the rival is a training rival and says so', () => {
  const me = join();
  const { start, last } = play(me);
  assert.equal(start.rival.training, true);
  assert.ok(start.rival.keeper);
  assert.ok([1, 0, -1].includes(last.outcome));
  assert.equal(last.result.me.matches, 1);
  assert.equal(last.result.me.week, 1);
});
test('a second player meets the first player\'s stored deck, and never themselves', () => {
  const rares = playable.filter(id => cards[id].rarity === 'epic').slice(0, 12);
  const other = join(rares, { name: [5, 9], portrait: 'olive-scarf-black-veil-ombi', realm: 'veil' });
  const me = join(rares);
  for (let turn = 0; turn < 3; turn += 1) {
    const { start } = play(me);
    assert.equal(start.rival.training, false);
    assert.deepEqual(start.rival.name, [5, 9]);
    assert.equal(start.rival.look, 'olive-scarf-black-veil-ombi');
    assert.deepEqual(start.state.sides[1].hand.concat(start.state.sides[1].deck).sort(), [...rares].sort());
  }
  const [, mine] = ask('GET', '/me', {}, me);
  assert.equal(mine.me.matches, 3); assert.equal(mine.me.week, 3);
  assert.ok(other);
});
test('a rival who hid themselves is shown without name or look', () => {
  // Twelve legendary legends: a collection band these two have to themselves.
  const grand = playable.filter(id => cards[id].rarity === 'legendary').slice(0, 12);
  const hidden = join(grand, { hidden: true });
  const me = join(grand, { name: [1, 1] });
  let sawHidden = false;
  for (let turn = 0; turn < 3 && !sawHidden; turn += 1) { const { start } = play(me); if (!start.rival.training && start.rival.name === null) { sawHidden = true; assert.equal(start.rival.look, null); } }
  assert.ok(sawHidden && hidden);
});
test('the server refuses a plan the rules do not allow, and a match that is not yours', () => {
  const me = join(), thief = join();
  const [, start] = ask('POST', '/match', {}, me);
  const notInHand = playable.find(id => !start.state.sides[0].hand.includes(id) && !start.state.sides[0].deck.includes(id));
  assert.equal(ask('POST', '/round', { match: start.match, plan: { plays: [{ id: notInHand, lane: 0 }], wake: null } }, me)[0], 400);
  assert.equal(ask('POST', '/round', { match: start.match, plan: { plays: start.state.sides[0].hand.map(id => ({ id, lane: 0 })), wake: null } }, me)[0], 400, 'more than the Energy allows');
  assert.equal(ask('POST', '/round', { match: start.match, plan: { plays: [], wake: null } }, thief)[0], 404);
  assert.equal(ask('POST', '/round', { match: start.match, plan: { plays: [], wake: null } }, me)[0], 200);
});
test('a deck must be twelve different playable legends, and the look carries no free text', () => {
  const [, account] = ask('POST', '/account');
  const good = { deck: starterDeck, realm: 'ember', name: [1, 2] };
  assert.equal(ask('POST', '/deck', { ...good, deck: starterDeck.slice(0, 11) }, account)[0], 400);
  assert.equal(ask('POST', '/deck', { ...good, deck: [...starterDeck.slice(0, 11), starterDeck[0]] }, account)[0], 400);
  assert.equal(ask('POST', '/deck', { ...good, deck: [...starterDeck.slice(0, 11), 'nobody'] }, account)[0], 400);
  assert.equal(ask('POST', '/deck', { ...good, name: ['Real Name', 2] }, account)[0], 400);
  assert.equal(ask('POST', '/deck', { ...good, name: [1, 99] }, account)[0], 400);
  assert.equal(ask('POST', '/deck', { ...good, build: ['bold', 'kindle'] }, account)[0], 400, 'two gifts from one slot');
  const [status, saved] = ask('POST', '/deck', { ...good, portrait: 'data:image/png;base64,AAAA' }, account);
  assert.equal(status, 200); assert.equal(saved.me.leagueName, 'Spark');
  assert.equal(strength(starterDeck) > 0, true);
});
test('without an account nothing answers, and forgetting an account removes it', () => {
  assert.equal(ask('GET', '/me')[0], 401);
  assert.equal(ask('GET', '/me', {}, { id: 'nobody', secret: 'x' })[0], 401);
  const me = join();
  assert.equal(ask('POST', '/forget', {}, me)[0], 200);
  assert.equal(ask('GET', '/me', {}, me)[0], 401);
});
test('new accounts from one address are limited', () => {
  const codes = Array.from({ length: 8 }, () => ask('POST', '/account', {}, null, '9.9.9.9')[0]);
  assert.deepEqual(codes.slice(0, 6), Array(6).fill(200)); assert.equal(codes[7], 429);
});
