import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import './cards.js';
import './battle.js';
import { createOpponents } from './tools/live-opponents.mjs';

const { battle, cards, gifts, calls, outfits, playable, starters } = globalThis.Animyth;
const seeded = seed => () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
const make = () => createOpponents({ ...globalThis.Animyth, seeded });
const { roster, plan, thinkMs } = make();

test('100 stable, distinct rivals use existing Awakener art and legal, realm-led decks', () => {
  const ready = JSON.parse(readFileSync(new URL('./assets/awakener/ready.json', import.meta.url), 'utf8'));
  const portraits = new Set(ready.map(p => [p.skin, p.hair, p.color, p.realm, p.companion].join('-')));
  assert.equal(roster.length, 100);
  assert.deepEqual(make().roster, roster);
  assert.equal(new Set(roster.map(p => p.look)).size, 100);
  assert.equal(new Set(roster.map(p => p.name0 + '-' + p.name1)).size, 100);
  assert.equal(new Set(roster.map(p => [...p.deck].sort().join('.'))).size, 100);
  assert.deepEqual(new Set(roster.flatMap(p => p.deck)), new Set(playable));
  assert.deepEqual(new Set(roster.map(p => p.call)), new Set(Object.keys(calls)));
  assert.ok(new Set(roster.map(p => p.build.join('.'))).size >= 30);
  for (const [index, p] of roster.entries()) {
    assert.equal(p.id, 'ai:' + String(index).padStart(2, '0'));
    assert.equal(p.skill, index % 5);
    assert.equal(Math.floor(p.points / 300), p.skill);
    assert.ok(Number.isFinite(p.rating));
    for (const word of [p.name0, p.name1]) assert.ok(Number.isInteger(word) && word >= 0 && word < 24);
    const [portrait, outfit] = p.look.split('-o-');
    assert.ok(portraits.has(portrait));
    assert.ok(!outfit || Object.hasOwn(outfits, outfit));
    assert.ok(existsSync(new URL('./assets/awakener/ready/' + p.look + '.webp', import.meta.url)), p.look);
    assert.equal(portrait.split('-')[3], p.realm);
    assert.ok(p.deck.includes(portrait.split('-')[4]));
    assert.equal(p.deck.length, 12);
    assert.equal(new Set(p.deck).size, 12);
    assert.ok(p.deck.filter(id => cards[id].cost <= 2).length >= 5);
    const groups = Object.groupBy(p.deck, id => cards[id].faction);
    assert.ok(groups[p.realm].length >= 5);
    for (const [faction, units] of Object.entries(groups)) if (faction !== p.realm) assert.ok(units.length < groups[p.realm].length);
    assert.equal(p.build.length, 3);
    for (const [index, slot] of Object.values(gifts).entries()) assert.ok(Object.hasOwn(slot, p.build[index]));
  }
  for (let skill = 0; skill < 5; skill++) {
    const group = roster.filter(p => p.skill === skill);
    assert.equal(group.length, 20);
    assert.equal(new Set(group.map(p => p.realm)).size, 6);
    assert.equal(new Set(group.map(p => p.style)).size, 6);
  }
  const familiar = skill => roster.filter(p => p.skill === skill).flatMap(p => p.deck).filter(id => starters.includes(id)).length;
  assert.ok(familiar(0) > familiar(4));
});

test('choice and pace never consult either future deck, rival hand, hidden lane trait or pending choices', () => {
  function forbid(object, key) {
    Object.defineProperty(object, key, { get() { throw new Error('consulted private ' + key); } });
  }
  for (const [index, p] of roster.entries()) {
    const side = index % 2, state = battle.createMatch(index, { deck: p.deck, foe: p.deck, random: seeded(index) });
    const move = plan(state, side, p), delay = thinkMs(state, side, p);
    forbid(state, 'history');
    forbid(state, 'plans');
    for (const player of state.sides) forbid(player, 'deck');
    forbid(state.sides[1 - side], 'hand');
    forbid(state.sides[1 - side], 'call');
    for (const trait of state.traits) if (trait.round > state.round) forbid(trait, 'id');
    assert.deepEqual(plan(state, side, p), move);
    assert.equal(thinkMs(state, side, p), delay);
  }
});

test('100 six-round duels, both seats, actual combat rules and no changes until reveal', () => {
  const delays = new Set(), openers = new Set(), wakes = new Set(), usedCalls = new Set();
  for (const [index, p] of roster.entries()) {
    const q = roster[(index + 37) % roster.length];
    let state = battle.createMatch(index, {
      deck: p.deck, foe: q.deck, calls: [p.call, q.call], gifts: [p.build, q.build],
      realms: [p.realm, q.realm], keeper: 1, random: seeded(index * 997 + 3),
    });
    for (let round = 1; round <= 6; round++) {
      assert.equal(state.round, round);
      const before = structuredClone(state);
      const choices = [p, q].map((profile, side) => {
        const delay = thinkMs(state, side, profile);
        assert.ok(delay >= 1800 && delay < 6000);
        delays.add(delay);
        const choice = plan(state, side, profile);
        if (round === 1) openers.add(choice.plays[0].lane);
        if (choice.wake) wakes.add(profile.style);
        if (choice.call != null) usedCalls.add(profile.call);
        return choice;
      });
      assert.deepEqual(state, before);
      state = battle.resolveRound(state, choices, false).state;
    }
    assert.notEqual(state.outcome, null);
  }
  assert.ok(delays.size > 200);
  assert.equal(openers.size, 3);
  assert.equal(wakes.size, 6);
  assert.deepEqual(usedCalls, new Set(Object.keys(calls)));
});

test('with identical draws and timing, a defensive player chooses more health over raw power', () => {
  const state = battle.createMatch(0, { random: seeded(1), stage: { traits: false } });
  state.sides[1].hand = ['rillik', 'revling'];
  const choose = style => plan(state, 1, { ...roster[4], style }).plays[0].id;
  assert.equal(choose('rush'), 'rillik');
  assert.equal(choose('anchor'), 'revling');
});

test('a veteran can move a defender away after Guard secures Crown Stone and win all three bridges', () => {
  const p = roster.find(p => p.style === 'banner' && p.skill === 4);
  const start = battle.createMatch(1, { random: seeded(1), calls: ['guard', 'guard'] });
  start.traits = [{ id: 'echo', round: 3 }, { id: 'kinship', round: 2 }, { id: 'crown', round: 1 }];
  start.sides[0].hand = ['mossum'];
  start.sides[1].hand = ['mothlet', 'lumlet', 'auroram', 'fernwick'];
  start.sides[1].deck = ['zenithar'];
  const state = battle.resolveRound(start, [
    { plays: [{ id: 'mossum', lane: 2 }] },
    { plays: [{ id: 'mothlet', lane: 2 }, { id: 'lumlet', lane: 1 }] },
  ], false).state;
  const move = plan(state, 1, p);
  assert.equal(battle.traitActive(state, 2), 'crown');
  assert.equal(move.call, 2);
  assert.equal(move.plays[0].lane, 0);
  assert.deepEqual(battle.resolveRound(state, [{}, move], false).state.history.at(-1).scored, [0, 4]);
});
