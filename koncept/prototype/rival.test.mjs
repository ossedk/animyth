// Rival matches: the league rules, the hidden strength number, and a whole match decided by the server.
import assert from 'node:assert/strict';
import test from 'node:test';
process.env.RIVAL_DB = ':memory:';
process.env.RIVAL_ADMIN_KEY = 'test-key-for-the-panel';
const { handle, score, rate, standing, leagueOf, strength, clock, limits, rollPack, chapterOutfits, PIECES, nameWords, publicCache, evenBuilds, leadFaction } = await import('./tools/rival-server.mjs');
const { battle, cards, starterDeck, keepers, playable } = globalThis.Animyth;

const ask = (method, path, body = {}, auth = null, address = '1.1.1.1') => handle(method, path, body, { headers: { authorization: auth ? `Bearer ${auth.id}.${auth.secret}` : '', 'x-forwarded-for': address }, socket: {} });
const join = (deck = starterDeck, extra = {}, address) => {
  const [, account] = ask('POST', '/account', {}, null, address ?? String(Math.random()));
  // The game sends what it owns before it stores a deck.
  ask('POST', '/collection', { cards: Object.fromEntries(deck.map(id => [id, { copies: 1, finish: 'standard' }])) }, account);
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

// ---- The collection and the prizes ----
const deckBody = deck => ({ deck, build: [], call: 'guard', realm: 'ember', name: [1, 2], portrait: 'tan-braids-brown-ember-rillik' });
const notStarter = playable.filter(id => !globalThis.Animyth.starters.includes(id));
test('a deck with a legend the server has not seen the player own is refused, and named', () => {
  const [, account] = ask('POST', '/account', {}, null, 'own-1');
  assert.equal(ask('POST', '/deck', deckBody(starterDeck), account)[0], 200, 'the starter legends belong to everyone');
  const deck = [...starterDeck.slice(0, 11), notStarter[0]];
  const [status, answer] = ask('POST', '/deck', deckBody(deck), account);
  assert.equal(status, 409); assert.deepEqual(answer.missing, [notStarter[0]]);
  ask('POST', '/collection', { cards: { [notStarter[0]]: { copies: 1, finish: 'gold' } } }, account);
  assert.equal(ask('POST', '/deck', deckBody(deck), account)[0], 200);
});
test('after the first import a device can only top up a little each day, and never with finer finishes', () => {
  const [, account] = ask('POST', '/account', {}, null, 'own-2');
  ask('POST', '/collection', { cards: {} }, account);
  const all = Object.fromEntries(notStarter.map(id => [id, { copies: 9, finish: 'premium' }]));
  const [, answer] = ask('POST', '/collection', { cards: all }, account);
  assert.ok(answer.held > 0, 'the rest is held back');
  const [, again] = ask('POST', '/collection', { cards: all }, account);
  assert.equal(again.owned, answer.owned, 'asking again the same day adds nothing');
  assert.ok(answer.owned <= limits.cardsADay);
  assert.equal(ask('POST', '/collection', { cards: 'x' }, account)[0], 400);
});
test('the server decides what is in a pack: five legends, the same when asked twice, owned once opened', () => {
  const [, account] = ask('POST', '/account', {}, null, 'pack-1');
  ask('POST', '/collection', { cards: {} }, account);
  const [, first] = ask('POST', '/packs/seal', { count: 2 }, account), [, second] = ask('POST', '/packs/seal', { count: 2 }, account);
  assert.equal(first.packs.length, 2); assert.deepEqual(second, first, 'asking again cannot reroll a pack');
  for (const pack of first.packs) { assert.equal(pack.pulls.length, 5); for (const pull of pack.pulls) assert.ok(playable.includes(pull.id)); }
  const rare = first.packs[0].pulls.find(pull => !globalThis.Animyth.starters.includes(pull.id));
  assert.equal(ask('POST', '/packs/open', { id: first.packs[0].id }, account)[0], 200);
  assert.equal(ask('POST', '/packs/open', { id: first.packs[0].id }, account)[0], 404, 'a pack opens once');
  const [, thief] = ask('POST', '/account', {}, null, 'pack-2');
  assert.equal(ask('POST', '/packs/open', { id: first.packs[1].id }, thief)[0], 404, "nobody opens another player's pack");
  if (rare) assert.equal(ask('POST', '/deck', deckBody([...starterDeck.filter(id => id !== rare.id).slice(0, 11), rare.id]), account)[0], 200);
  const [, many] = ask('POST', '/packs/seal', { count: 99 }, account);
  assert.ok(many.packs.length <= 6);
});
test('packs follow the published pity: a legendary at the latest every thirtieth pack', () => {
  const mine = { cards: {}, since_epic: 0, since_legendary: 29 };
  assert.equal(cards[rollPack(mine, () => 0.5).at(-1).id].rarity, 'legendary');
  assert.equal(mine.since_legendary, 0);
});
test('three matches in a week earn one piece of the chapter outfit, three pieces the outfit, and a finished chapter a card to choose', () => {
  clock.shift = 0;
  const me = join(starterDeck, {}, 'prize-1');
  let last;
  for (let week = 0; week < 3; week += 1) {
    for (let match = 0; match < 3; match += 1) last = play(me).last;
    assert.equal(last.result.prize.piece, week + 1); assert.equal(last.result.prize.outfit, chapterOutfits[1]);
    const mine = ask('POST', '/me', {}, me)[1].me;
    assert.equal(mine.pieces.length, week + 1);
    assert.equal(play(me).last.result.prize, null, 'a fourth match the same week earns no second piece');
    clock.shift += 7 * 864e5;
  }
  assert.equal(last.result.prize.complete, true);
  let mine = ask('POST', '/me', {}, me)[1].me;
  assert.deepEqual(mine.outfits, [chapterOutfits[1]]); assert.equal(mine.pick, null, 'nothing to choose while the chapter runs');
  clock.shift += 8 * 7 * 864e5;
  mine = ask('POST', '/me', {}, me)[1].me;
  assert.equal(mine.pick.options.length, 3); assert.equal(new Set(mine.pick.options).size, 3);
  assert.deepEqual(ask('POST', '/me', {}, me)[1].me.pick, mine.pick, 'the three stay the same');
  assert.equal(ask('POST', '/pick', { chapter: mine.pick.chapter, id: 'not-a-card' }, me)[0], 400);
  const [status, picked] = ask('POST', '/pick', { chapter: mine.pick.chapter, id: mine.pick.options[1] }, me);
  assert.equal(status, 200); assert.equal(picked.card.id, mine.pick.options[1]); assert.equal(picked.me.pick, null);
  assert.equal(ask('POST', '/pick', { chapter: mine.pick.chapter, id: mine.pick.options[0] }, me)[0], 400, 'only one');
  assert.deepEqual(picked.me.outfits, [chapterOutfits[1]], 'the outfit stays after the chapter');
  clock.shift = 0;
});

// ---- Friends, the board and the save code ----
test('a stored rival deck reveals the played copies and ignores invalid gear', () => {
  const me = join(), copies = Object.fromEntries(starterDeck.map(id => [id, { bond:12 }]));
  const pal = join(starterDeck, { copies, artifact:{ realm:'ember', material:'gold', shape:'owl', name:[-1,0] } });
  const { code } = ask('POST', '/friends', {}, pal)[1];
  ask('POST', '/friend/add', { code }, me);
  const start = ask('POST', '/friend/match', { code }, me)[1];
  assert.equal(start.rival.artifact, null);
  assert.equal(start.copies, undefined);
  const shown = ask('POST', '/round', { match:start.match, plan:{ plays:[], wake:null } }, me)[1];
  assert.ok(shown.bot.plays.length);
  assert.deepEqual(shown.copies, Object.fromEntries(shown.bot.plays.map(({id}) => [id, { bond:12, finish:'standard' }])));
});

test('a friend is added by a six-character code, and a friendly match changes nothing', () => {
  const me = join(starterDeck, {}, 'friend-1'), pal = join(starterDeck, { name: [4, 4], hidden: true }, 'friend-2');
  const mine = ask('POST', '/friends', {}, me)[1], theirs = ask('POST', '/friends', {}, pal)[1];
  assert.match(mine.code, /^[A-HJKMNP-Z2-9]{6}$/); assert.notEqual(mine.code, theirs.code);
  assert.equal(ask('POST', '/friends', {}, me)[1].code, mine.code, 'the code stays the same');
  assert.equal(ask('POST', '/friend/add', { code: 'ZZZZZZ' }, me)[0], 404);
  assert.equal(ask('POST', '/friend/add', { code: mine.code }, me)[0], 404, 'not yourself');
  const [status, list] = ask('POST', '/friend/add', { code: ` ${theirs.code.toLowerCase().slice(0, 3)}-${theirs.code.slice(3)} ` }, me);
  assert.equal(status, 200); assert.equal(list.friends[0].name, null, 'a code does not override hidden appearance'); assert.equal(list.friends[0].look,null);
  assert.equal(ask('POST', '/friends', {}, pal)[1].friends.length, 0, 'it is one-way');
  const before = ask('POST', '/me', {}, me)[1].me;
  const [code, begun] = ask('POST', '/friend/match', { code: theirs.code }, me);
  assert.equal(code, 200); assert.equal(begun.rival.friendly, true); assert.equal(begun.rival.name,null); assert.equal(begun.rival.look,null);
  let state = begun.state, last;
  while (state.outcome === null) { const plan = battle.choosePlan(state, 0); last = ask('POST', '/round', { match: begun.match, plan }, me)[1]; state = battle.resolveRound(state, [plan, last.bot], false).state; }
  assert.equal(last.result.friendly, true);
  const after = ask('POST', '/me', {}, me)[1].me;
  assert.deepEqual([after.points, after.matches, after.week, after.wins], [before.points, before.matches, before.week, before.wins]);
  assert.equal(ask('POST', '/me', {}, pal)[1].me.defended, 0);
  assert.equal(ask('POST', '/friend/match', { code: mine.code }, pal)[0], 404, 'only against someone you added');
  ask('POST', '/hide', {hidden:false}, pal);
  assert.deepEqual(ask('POST','/friends',{},me)[1].friends[0].name,[4,4]);
  assert.equal(ask('POST', '/friend/remove', { code: theirs.code }, me)[1].friends.length, 0);
});
test('the board shows my league only, hides those who asked, and marks me', () => {
  const me = join(starterDeck, { name: [6, 6] }, 'board-1'), shy = join(starterDeck, { name: [7, 7], hidden: true }, 'board-2');
  play(me); play(shy);
  const [status, board] = ask('POST', '/board', {}, me);
  assert.equal(status, 200); assert.equal(board.league, 0);
  assert.equal(board.rows.filter(row => row.me).length, 1); assert.ok(board.rows.length <= 40);
  assert.ok(board.rows.every(row => row.points < 300));
  assert.ok(!board.rows.some(row => !row.me && row.name && row.name[0] === 7 && row.name[1] === 7), 'a hidden player has no name on the board');
  for (let index = 1; index < board.rows.length; index += 1) assert.ok(board.rows[index - 1].points >= board.rows[index].points);
});
test('a save is only kept for a player who asked for a save code, and the code signs in another device', () => {
  const me = join(starterDeck, {}, 'save-1'), data = { 'animyth.collection.v3': '{"packs":2}', 'animyth.awakener.v1': '{}' };
  assert.equal(ask('POST', '/save/put', { data, base: 0 }, me)[0], 403, 'nothing is saved unasked');
  const [, made] = ask('POST', '/save/code', {}, me);
  assert.match(made.code, /^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  assert.equal(ask('POST', '/save/put', { data: { other: 'x' }, base: 0 }, me)[0], 400);
  assert.equal(ask('POST', '/save/put', { data: { 'animyth.big': 'x'.repeat(1_900_000) }, base: 0 }, me)[0], 413);
  assert.equal(ask('POST', '/save/put', { data, base: 0 }, me)[1].version, 1);
  assert.equal(ask('POST', '/login', { code: 'AAAA-BBBB-CCCC' }, null, 'save-2')[0], 404);
  const [status, device] = ask('POST', '/login', { code: made.code.toLowerCase().replaceAll('-', ' ') }, null, 'save-2');
  assert.equal(status, 200); assert.equal(device.id, me.id); assert.notEqual(device.secret, me.secret); assert.deepEqual(device.data, data);
  const second = { id: device.id, secret: device.secret };
  assert.equal(ask('POST', '/me', {}, second)[0], 200, 'the second device is the same player');
  assert.equal(ask('POST', '/save/put', { data: { ...data, 'animyth.x': '1' }, base: 1 }, second)[1].version, 2);
  const [late, answer] = ask('POST', '/save/put', { data, base: 1 }, me);
  assert.equal(late, 409); assert.equal(answer.version, 2, 'a device that is behind is told so');
  assert.equal(ask('POST', '/save/get', {}, me)[1].data['animyth.x'], '1');
  assert.equal(ask('POST', '/save/get', { only: 'version' }, me)[1].data, undefined);
  // Wrong codes are limited for each address.
  for (let tries = 0; tries < 8; tries += 1) ask('POST', '/login', { code: 'AAAA-BBBB-CCCC' }, null, 'save-3');
  assert.equal(ask('POST', '/login', { code: made.code }, null, 'save-3')[0], 429);
  // Stopping removes the save and signs the other device out.
  assert.equal(ask('POST', '/save/stop', {}, me)[0], 200);
  assert.equal(ask('POST', '/me', {}, second)[0], 401);
  assert.equal(ask('POST', '/login', { code: made.code }, null, 'save-4')[0], 404);
  assert.equal(ask('POST', '/save/get', {}, me)[1].version, 0);
});
test('forgetting a player removes their save, devices and friendships', () => {
  const me = join(starterDeck, {}, 'gone-1'), pal = join(starterDeck, {}, 'gone-2');
  const code = ask('POST', '/friends', {}, me)[1].code;
  ask('POST', '/friend/add', { code }, pal); ask('POST', '/save/code', {}, me); ask('POST', '/save/put', { data: { 'animyth.a': '1' }, base: 0 }, me);
  assert.equal(ask('POST', '/forget', {}, me)[0], 200);
  assert.equal(ask('POST', '/friends', {}, pal)[1].friends.length, 0);
});

// ---- The public Arena page ----
test('the public Arena page answers without an account, and everything else still asks for one', () => {
  for (const path of ['/public/season', '/public/board', '/public/decks']) assert.equal(ask('POST', path, { league: 0 }, null, 'pub-0')[0], 200, path);
  assert.equal(ask('POST', '/public/board', { league: 7 }, null, 'pub-0')[0], 400);
  assert.equal(ask('POST', '/public/board', {}, null, 'pub-0')[0], 400);
  assert.equal(ask('POST', '/public/nothing', {}, null, 'pub-0')[0], 404);
  for (const path of ['/me', '/board', '/friends', '/public-name']) assert.equal(ask('POST', path, {}, null, 'pub-0')[0], 401, path);
  const [, season] = ask('POST', '/public/season', {}, null, 'pub-0');
  assert.equal(season.leagues.length, 5); assert.equal(new Date(season.weekEnds).getUTCDay(), 1); assert.ok(season.weekEnds > Date.now());
  assert.equal(season.chapterOutfit, chapterOutfits[season.chapter]);
});
test('a name and hero show on the Arena page only for a player who turned it on, and never while hidden', () => {
  // Twelve epic legends in Spark league, with a name nobody else in these tests has.
  const deck = playable.filter(id => cards[id].rarity === 'epic').slice(1, 13);
  const me = join(deck, { name: [11, 13], portrait: 'olive-scarf-black-veil-ombi', realm: 'veil' }, 'pub-1');
  play(me);
  const mine = () => { publicCache.clear(); return ask('POST', '/public/board', { league: 0 }, null, 'pub-1')[1].rows; };
  const named = rows => rows.filter(row => row.name === 'Shadowwatcher');
  assert.equal(`${nameWords[0][11]}${nameWords[1][13]}`, 'Shadowwatcher');
  assert.equal(ask('POST', '/me', {}, me)[1].me.publicName, false, 'off by default');
  assert.equal(named(mine()).length, 0); assert.ok(mine().every(row => row.name === null && row.look === null));
  assert.deepEqual(ask('POST', '/public-name', { on: true }, me)[1], { publicName: true });
  assert.equal(ask('POST', '/me', {}, me)[1].me.publicName, true);
  assert.equal(ask('POST', '/board', {}, me)[1].publicName, true);
  const [row] = named(mine());
  assert.ok(row); assert.equal(row.look, 'olive-scarf-black-veil-ombi'); assert.equal(typeof row.rank, 'number');
  ask('POST', '/hide', { hidden: true }, me);
  assert.equal(named(mine()).length, 0, 'hiding wins over the Arena page');
  ask('POST', '/hide', { hidden: false }, me); ask('POST', '/public-name', { on: false }, me);
  assert.equal(named(mine()).length, 0);
  // Decks: the stored deck shows, with no owner, and the same twelve legends are merged.
  publicCache.clear();
  const [, decks] = ask('POST', '/public/decks', {}, null, 'pub-1'), [, spark] = ask('POST', '/public/decks', { league: 0 }, null, 'pub-1');
  assert.ok(decks.decks.length <= 12 && spark.decks.length >= 1);
  assert.ok(spark.decks.some(entry => [...entry.cards].sort().join() === [...deck].sort().join()));
  assert.equal(new Set(spark.decks.map(entry => [...entry.cards].sort().join())).size, spark.decks.length, 'one entry per card set');
  assert.ok(spark.decks.every(entry => entry.league === 0 && entry.cards.length === 12));
});
test('public answers never carry strength numbers, ids, codes, secrets or times', () => {
  const me = join(starterDeck, { name: [2, 2] }, 'pub-2'); play(me); ask('POST', '/public-name', { on: true }, me);
  ask('POST', '/friends', {}, me);
  publicCache.clear();
  const forbidden = /"(rating|rd|vol|id|player|code|login|secret|seen|created|updated|made|started|hidden|public_name|name0|name1|me)"/;
  for (const [path, body] of [['/public/season', {}], ['/public/board', { league: 0 }], ['/public/decks', {}], ['/public/decks', { league: 0 }]]) {
    const text = JSON.stringify(ask('POST', path, body, null, 'pub-2')[1]);
    assert.doesNotMatch(text, forbidden, path);
    assert.ok(!text.includes(me.id) && !text.includes(me.secret), path);
  }
});
test('the name words match the ones the game shows', async () => {
  const { readFile } = await import('node:fs/promises');
  const source = await readFile(new URL('./awakener.js', import.meta.url), 'utf8');
  const list = name => JSON.parse(source.match(new RegExp(`const ${name} = (\\[[^\\]]*\\]);`))[1].replaceAll("'", '"'));
  assert.deepEqual([list('firsts'), list('seconds')], nameWords);
});

// ---- Packs counted by the server, the chapter's Call, and a parent's e-mail ----
const more = await import('./tools/rival-server.mjs');
test('the server keeps the pack count: a few at once, then only as fast as a game can be played', () => {
  const me = join(), seal = body => ask('POST', '/packs/seal', body, me)[1];
  // The first time, the packs the game holds are taken as they are.
  let answer = seal({ count: 2, earned: 40, have: 2 });
  assert.equal(answer.packs.length, 2); assert.equal(answer.held, 2);
  for (const pack of answer.packs) ask('POST', '/packs/open', { id: pack.id }, me);
  // A jump of twenty is not believed in one go: nothing right away, and after a while only a few at once.
  assert.equal(seal({ count: 6, earned: 60, have: 20 }).packs.length, 0);
  clock.shift += 30 * 60e3;
  answer = seal({ count: 6, earned: 60, have: 20 });
  assert.equal(answer.packs.length, more.limits.packsAtOnce, 'only a few new packs at once');
  for (const pack of answer.packs) ask('POST', '/packs/open', { id: pack.id }, me);
  assert.equal(seal({ count: 6, earned: 60, have: 17 }).packs.length, 0, 'nothing more right away');
  // Time passes: one more for every two minutes.
  clock.shift += 4 * 60e3;
  answer = seal({ count: 6, earned: 60, have: 17 });
  assert.equal(answer.packs.length, 2);
  clock.shift += 24 * 3600e3;
  // An older game sends only how many it holds; it is counted the same careful way.
  const old = join(); assert.equal(ask('POST', '/packs/seal', { count: 3 }, old)[1].packs.length, 3);
  assert.equal(ask('POST', '/packs/seal', { count: 3 }, old)[1].packs.length, 3, 'the same three wait until opened');
});
test('ten matches in a chapter open its Call, win or lose, and not before', () => {
  const me = join(), meNow = () => ask('GET', '/me', {}, me)[1].me, giveUp = () => ({ plays: [], wake: null });
  assert.deepEqual(meNow().calls, []); assert.deepEqual(meNow().callProgress, { id: 'crest', played: 0, needed: more.CALL_MATCHES });
  // Before it is open, a deck sent with the Call is stored with Guard.
  ask('POST', '/deck', { deck: starterDeck, build: [], call: 'crest', realm: 'ember', name: [3, 7] }, me);
  assert.equal(ask('POST', '/match', {}, me)[1].state.sides[0].call, 'guard');
  let last = null;
  for (let match = 0; match < more.CALL_MATCHES; match += 1) {
    clock.shift += 11 * 60e3;
    assert.equal(meNow().callProgress.played, match);
    last = play(me, giveUp).last;
  }
  assert.equal(last.result.call, 'crest', 'the tenth match opens it, even though every match was lost');
  assert.deepEqual(meNow().calls, ['crest']); assert.equal(meNow().callProgress, null);
  ask('POST', '/deck', { deck: starterDeck, build: [], call: 'crest', realm: 'ember', name: [3, 7] }, me);
  clock.shift += 11 * 60e3;
  assert.equal(ask('POST', '/match', {}, me)[1].state.sides[0].call, 'crest');
  // When the chapter is over, the Call is open to everyone.
  clock.shift += 8 * 7 * 864e5;
  assert.deepEqual(ask('GET', '/me', {}, join())[1].me.calls, ['crest']);
  clock.shift -= 8 * 7 * 864e5;
});
test('Crest makes the bridge worth one more to its caller each time they win it, for the rest of the match', () => {
  const state = battle.createMatch(0, { deck: starterDeck, foe: starterDeck, random: () => 0.4, calls: ['crest', null] });
  let now = battle.resolveRound(state, [battle.choosePlan(state, 0), { plays: [] }], false).state;
  const before = now.sides[0].points, lane = now.sides[0].board.findIndex(units => units.length);
  assert.ok(lane >= 0 && battle.canCall(now, 0, lane));
  const plain = battle.resolveRound(now, [{ plays: [] }, { plays: [] }], false).state, called = battle.resolveRound(now, [{ plays: [], call: lane }, { plays: [] }], false).state;
  assert.equal(called.sides[0].points - before, plain.sides[0].points - before + Animyth.calls.crest.n);
  assert.equal(called.sides[0].crest, lane, 'it stays on the bridge');
  const [later, laterPlain] = [called, plain].map(from => battle.resolveRound(from, [{ plays: [] }, { plays: [] }], false).state);
  assert.equal(later.sides[0].points - called.sides[0].points, laterPlain.sides[0].points - plain.sides[0].points + Animyth.calls.crest.n, 'and pays again the next round');
  assert.equal(later.sides[1].points, laterPlain.sides[1].points, 'the other side gains nothing from it');
  // Called on a bridge the other side wins, it gives nothing to anyone.
  const empty = [0, 1, 2].find(index => !now.sides[0].board[index].length && battle.canCall(now, 0, index));
  if (empty !== undefined) assert.equal(battle.resolveRound(now, [{ plays: [], call: empty }, { plays: [] }], false).state.sides[0].points, plain.sides[0].points);
});
test('a parent\'s e-mail: confirmed by a link, a lost code is replaced by mail, and the address itself is never stored', () => {
  const sent = []; more.mail.send = (to, subject, text) => sent.push({ to, subject, text });
  const site = (path, body, address = 'p' + Math.random()) => ask('POST', path, body, null, address);
  const me = join(), code = ask('POST', '/save/code', {}, me)[1].code;
  assert.equal(site('/parent/add', { email: 'not an address', code })[0], 400);
  assert.equal(site('/parent/add', { email: 'Parent@Example.org', code: 'AAAA-BBBB-CCCC' })[0], 404, 'a wrong save code connects nothing');
  assert.deepEqual(site('/parent/add', { email: ' Parent@Example.org ', code }), [200, { sent: true }]);
  assert.equal(sent.length, 1); assert.equal(sent[0].to, 'parent@example.org');
  assert.equal(ask('POST', '/save/get', { only: 'version' }, me)[1].parent, false, 'not connected until the link is opened');
  // A lost-code request before confirming sends nothing, and answers just the same.
  assert.deepEqual(site('/parent/lost', { email: 'parent@example.org' }), [200, { sent: true }]); assert.equal(sent.length, 1);
  const token = /confirm=([\w-]+)/.exec(sent[0].text)[1];
  assert.equal(site('/parent/confirm', { token: 'wrong' })[0], 404);
  assert.deepEqual(site('/parent/confirm', { token }), [200, { confirmed: true }]);
  assert.equal(site('/parent/confirm', { token })[0], 404, 'a link works once');
  assert.equal(ask('POST', '/save/get', { only: 'version' }, me)[1].parent, true);
  // An address nobody connected gets no mail, and the answer does not tell.
  assert.deepEqual(site('/parent/lost', { email: 'someone@else.org' }), [200, { sent: true }]); assert.equal(sent.length, 1);
  // The lost code: a new one comes by mail; the old one stops working, the new one signs in.
  assert.deepEqual(site('/parent/lost', { email: 'PARENT@example.org' }), [200, { sent: true }]);
  assert.equal(sent.length, 2);
  const fresh = /: ([A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4})/.exec(sent[1].text)[1];
  assert.notEqual(fresh, code);
  assert.equal(ask('POST', '/login', { code }, null, 'a1')[0], 404);
  assert.equal(ask('POST', '/login', { code: fresh }, null, 'a2')[0], 200);
  assert.ok(sent[1].text.includes('Riverseeker'), 'the mail names the save by its two name words only');
  // No more than three mails an hour to one address.
  site('/parent/lost', { email: 'parent@example.org' });
  assert.equal(site('/parent/lost', { email: 'parent@example.org' })[0], 429);
  clock.shift += 3601e3;
  // Removing takes a link too, so nobody else can do it.
  const mails = sent.length;
  assert.deepEqual(site('/parent/remove', { email: 'parent@example.org' }), [200, { sent: true }]); assert.equal(sent.length, mails + 1);
  assert.equal(ask('POST', '/save/get', { only: 'version' }, me)[1].parent, true);
  assert.deepEqual(site('/parent/confirm', { token: /confirm=([\w-]+)/.exec(sent.at(-1).text)[1] }), [200, { removed: true }]);
  assert.equal(ask('POST', '/save/get', { only: 'version' }, me)[1].parent, false);
  clock.shift += 3601e3;
  const quiet = sent.length; site('/parent/lost', { email: 'parent@example.org' }); assert.equal(sent.length, quiet, 'a removed address gets nothing');
});

test('two players meet on equal footing: a gift counts only in a slot both have filled', () => {
  assert.deepEqual(evenBuilds(['bold', 'mender', 'crowned'], ['scout']), [['bold'], ['scout']]);
  assert.deepEqual(evenBuilds(['bold', 'mender'], ['kin', 'stand']), [['mender'], ['kin']]);
  assert.deepEqual(evenBuilds([], ['kin']), [[], []]);
  assert.deepEqual(evenBuilds(['bold', 'kin', 'encore'], ['warded', 'vanguard', 'rally']), [['bold', 'kin', 'encore'], ['warded', 'vanguard', 'rally']]);
});

test('a rival is shown with the element its deck plays most', () => {
  const deck = playable.filter(id => cards[id].faction === 'tide').slice(0, 8).concat(playable.filter(id => cards[id].faction === 'grove').slice(0, 4));
  assert.equal(leadFaction(deck), 'tide');
  const a = join(deck), b = join(starterDeck);
  const [status, begun] = ask('POST', '/match', {}, b);
  assert.equal(status, 200);
  if (!begun.rival.training) assert.ok(begun.rival.faction, 'a found rival carries its element');
  assert.ok(['ember', 'tide', 'grove', 'veil', 'bastion', 'lumen'].includes(begun.rival.faction));
  void a;
});

test('playtest counters are separate from legacy stats and accept only named events', () => {
  const sent = body => handle('POST','/count',body,{headers:{'x-forwarded-for':'9.9.9.1'},socket:{}});
  assert.equal(sent({source:'portal',steps:['visit']})[0],400);
  assert.equal(sent({cohort:{events:[]}})[0],400);
  assert.equal(sent({events:['legends','<script>']})[0],400);
  assert.equal(sent({events:['story'],id:'x'})[0],400);
  assert.equal(sent({events:Array(13).fill('pack')})[0],400);
  assert.equal(sent({events:['legends','campaign_tide_7_win','legends']})[1].counted,3);
  // The panel: closed without the key, and with it the figures carry no secret, id or address.
  const panel = key => handle('POST', '/admin/stats', {}, { headers: { authorization: `Admin ${key}`, 'x-forwarded-for': '9.9.9.5' }, socket: {} });
  assert.equal(panel('wrong')[0], 401);
  assert.equal(panel('')[0], 401);
  const [status, stats] = panel('test-key-for-the-panel');
  assert.equal(status, 200);
  assert.deepEqual(stats.counts,[]);
  const counted=Object.fromEntries(stats.activity.hourly.filter(r=>r.source==='game').map(r=>[r.key,r.n]));
  assert.deepEqual(counted,{legends:2,campaign_tide_7_win:1});
  assert.ok(stats.totals.players >= 1 && stats.players.length >= 1);
  assert.ok(!/secret|"id"|9\.9\.9|1\.1\.1/.test(JSON.stringify(stats)), 'no secret, id or address in the panel');
});

test('diagnostics use the gateway source, filter before limiting, and minimise portal data', () => {
  const report = (body, source, address='unit') => handle('POST','/trail',body,{headers:{
    'x-animyth-source':source,'x-forwarded-for':address,'user-agent':'Mozilla/5.0 (Windows NT 10.0)'
  }});
  const stats = reports => handle('POST','/admin/stats',{reports},{headers:{
    authorization:'Admin test-key-for-the-panel','x-forwarded-for':'diagnostics'
  }})[1];
  const sample = {kind:'crash',source:'site',device:{form:'mobile',w:402},version:'test',lasted:10,
    trail:[[1,'boot','private'],[2,'error','TypeError @ app.js:81']]};
  assert.equal(report(sample,'portal')[0],200);
  assert.equal(report({...sample,kind:'other'},'portal')[0],400);
  assert.equal(report({...sample,kind:'lost',device:{form:'tablet'}},'portal')[0],200);
  for (let i=0;i<62;i++) assert.equal(report({...sample,source:'portal',kind:'error',device:{}},'site','site'+i)[0],200);
  const all=stats({});
  assert.equal(all.trails.length,60);
  assert.equal(all.reportCounts.site,62);
  assert.equal(all.reportCounts.portal,2);
  assert.equal(all.trails[0].form,'unknown');
  const filtered=stats({source:'portal',form:'unknown',kind:'crash'});
  assert.equal(filtered.trails.length,1);
  assert.equal(filtered.trails[0].source,'portal');
  assert.equal(filtered.trails[0].form,'unknown');
  assert.equal(filtered.trails[0].screen,'');
  assert.deepEqual(filtered.trails[0].last,['crash']);
  assert.equal(filtered.trails[0].browser,'');
  // The CrazyGames package joins scripts into portal-N-hash.js. The place of a fault must survive, a free name must not.
  const placed = note => { report({kind:'error',version:'compat-1',trail:[[0,'error',note]]},'portal','placed'); return stats({source:'portal',kind:'error'}).trails[0].last[0]; };
  assert.equal(placed('TypeError @ portal-2-0a1b2c3d4e5f.js:927'),'error TypeError @ portal-2-0a1b2c3d4e5f.js:927');
  assert.equal(placed('TypeError @ highlight.js:12'),'error TypeError @ highlight.js:12');
  assert.equal(placed('TypeError @ portal-secret.js:1'),'error Error');
  assert.equal(stats({form:'tablet'}).reportCounts.lost,0);
  assert.equal(stats({form:'unknown'}).reportCounts.lost,1);
  assert.equal(all.trails[0].browser,'');
  assert.equal(all.trails[0].lasted,0);
  assert.deepEqual(all.trails[0].last,['error TypeError @ app.js:81']);
  assert.ok(!JSON.stringify(all.trails).includes('private'));
  assert.equal(stats({since:all.at+60000}).trails.length,0);
  for (const [platform, expected] of [['mobile','mobile'],['browser-name','unknown']]) {
    const headers={'x-fault-platform':platform, 'x-forwarded-for':'gate-'+platform};
    assert.equal(handle('POST','/trail',{...sample,kind:'error'}, {headers})[0],200);
    const latest=stats({}).trails[0];
    assert.equal(latest.form,expected);
    assert.equal(latest.browser,'');
  }
});
