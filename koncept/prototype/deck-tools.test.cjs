const assert = require('node:assert/strict');
const test = require('node:test');
require('./cards.js');
require('./deck-tools.js');

const { cards, playable, starterDeck, deckTools } = Animyth;

test('a share code brings back the same deck', () => {
  const code = deckTools.encode(starterDeck);
  assert.match(code, /^AM2-/);
  // A code from before the full set opened (one character per card, starter cards only) still works.
  assert.deepEqual(deckTools.decode('AM1-' + starterDeck.map(id => Animyth.starters.indexOf(id).toString(36)).join('')), starterDeck);
  assert.deepEqual(deckTools.decode(code), starterDeck);
  const short = starterDeck.slice(0, 3);
  const url = 'http://localhost/?wayhome=1&deck=' + deckTools.encode(short) + '&trial=4#cards';
  assert.deepEqual(deckTools.decode(url), short);
  assert.equal(deckTools.decode('nonsense'), null);
});

test('Finish my deck fills to twelve and keeps the player\'s picks', () => {
  const picks = playable.slice(0, 4);
  const full = deckTools.finish(picks, playable);
  assert.equal(full.length, deckTools.SIZE);
  assert.equal(new Set(full).size, deckTools.SIZE);
  assert.deepEqual(full.slice(0, 4), picks);
  assert.ok(full.every(id => playable.includes(id)));
});

test('the cost curve counts every card once', () => {
  const bars = deckTools.curve(starterDeck);
  assert.equal(Object.values(bars).reduce((sum, count) => sum + count, 0), starterDeck.length);
  assert.ok(Array.isArray(deckTools.hints(starterDeck)));
});
