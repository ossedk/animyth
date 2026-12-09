const assert = require('node:assert/strict');
const test = require('node:test');
require('./duel-rules.js');

const { create, apply, canUse, reply, other } = globalThis.AnimythDuel;

test('awakening unlocks in round two and applies once to the chosen legend', () => {
  const opening = create();
  assert.equal(canUse(opening, 'ombi', 'wake'), false);
  const mid = { ...opening, turn: 2 };
  const raised = apply(mid, 'ombi', 'wake').next;
  assert.equal(raised.units.ombi.maximum, opening.units.ombi.maximum + 3);
  assert.equal(raised.units.ombi.life, opening.units.ombi.life + 3);
  assert.equal(canUse(raised, 'ombi', 'wake'), false);
  assert.equal(apply(raised, 'ombi', 'attack').damage, apply(mid, 'ombi', 'attack').damage + 2);
  assert.equal(mid.units.ombi.awake, false);
});

test('shield absorbs one hit and grants one counterattack', () => {
  const before = create('tuffel');
  const defending = apply(before, 'tuffel', 'guard').next;
  const hit = apply(defending, 'ombi', 'attack');
  assert.equal(hit.guarded, true);
  assert.equal(hit.damage, 2);
  assert.equal(hit.next.units.tuffel.shield, false);
  const counter = apply(hit.next, 'tuffel', 'attack');
  assert.equal(counter.damage, 7);
  assert.equal(counter.next.units.tuffel.counter, false);
  assert.equal(apply(counter.next, 'tuffel', 'attack').damage, 5);
});

test('both playable legends can finish and win against the built-in opponent', () => {
  for (const id of ['ombi', 'tuffel']) {
    let duel = create(id);
    for (let turn = 1; turn <= 10 && !duel.winner; turn++) {
      duel.turn = turn;
      duel = apply(duel, id, canUse(duel, id, 'wake') ? 'wake' : 'attack').next;
      if (!duel.winner) duel = apply(duel, other(id), reply(duel, other(id))).next;
    }
    assert.equal(duel.winner, id);
    assert.equal(duel.units[other(id)].life, 0);
    assert.throws(() => apply(duel, id, 'attack'), /tilgængelig/);
  }
});
