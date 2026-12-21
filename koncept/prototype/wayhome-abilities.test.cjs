const test = require('node:test');
const assert = require('node:assert/strict');
globalThis.AnimythWayHome = true;
require('./cards.js');
require('./wayhome-effects.js');
require('./battle.js');
const { cards, battle: B } = globalThis.Animyth;

const play = (id, lane = 1, extra = {}) => ({ id, lane, ...extra });
const pass = {};
const on = (id, lane = 1) => ({ plays: [play(id, lane)] });
const wake = id => ({ wake: id });
const score = r => r.state.history.at(-1);
const phase = (r, name) => r.phases.find(p => p.name === name).state;
const where = (state, id, seat = 0) => B.locate(state.sides[seat], id);
const unit = (state, id, seat) => where(state, id, seat)?.unit;
const at = (r, name, id, seat) => unit(phase(r, name), id, seat);
const hit = (r, lane = 1) => score(r).events.find(e => e.type === 'hit' && e.lane === lane);
const effects = r => score(r).events.flatMap(e => [e, ...e.effects ?? []]);
const effect = (r, id) => effects(r).find(e => e.kind === 'home_' + id);
const ids = (state, lane = 1, seat = 0) => state.sides[seat].board[lane].map(u => u.id);

function match(round = 3, priority = 0, options = {}) {
  const state = B.createMatch((priority + round - 1) % 2, { bridges: true, wayHome: true, traits: [], random: () => .85, ...options });
  assert.equal(state.wayHome, true);
  state.round = round;
  for (const side of state.sides) {
    side.deck = [];
    side.hand = [];
    side.energy = 7;
  }
  return state;
}

// Create standing units through the same gate as a real placement.
function put(state, id, lane = 1, seat = 0, overrides = {}) {
  const draft = structuredClone(state);
  draft.sides[seat].hand = [id];
  draft.sides[seat].energy = 7;
  const u = unit(B.preview(draft, seat, [play(id, lane)]), id, seat);
  delete u.planned;
  Object.assign(u, { entered: 1 }, overrides);
  state.sides[seat].board[lane].push(u);
  B.refresh(state);
  return u;
}

function run(state, ours = pass, theirs = pass) {
  const plans = [ours, theirs], copy = structuredClone(state);
  plans.forEach(({ plays = [] }, i) => { if (plays.length) copy.sides[i].hand = plays.map(p => p.id); });
  const result = B.resolveRound(copy, plans);
  assert.deepEqual(B.resolveRound(JSON.parse(JSON.stringify(copy)), plans, false).state, result.state);
  return result;
}

function trace(state, friend, lane = 1, seat = 0) {
  (state.sides[seat].traces ??= []).push({ lane, id: 'ombi', friend });
}
const cover = (id, lane = 1) => ({ plays: [play(id, lane, { cover: true })] });

test('151 Tovo protects the veteran against a rear hit even with second priority', () => {
  const s = match(5, 1);
  put(s, 'mossum');
  trace(s, 'mossum');
  const r = run(s, cover('tovo'), on('leviarch'));
  assert.equal(at(r, 'reveal', 'mossum').life, cards.mossum.life);
  assert.equal(at(r, 'reveal', 'tovo'), undefined);
  assert.equal(effect(r, 'tovo').target, 'mossum');
  assert.equal(at(run(s, on('tovo'), on('leviarch')), 'reveal', 'mossum').life, cards.mossum.life - 3);
});

test('152 Clapper takes only damage beyond the first two, up to two', () => {
  const s = match();
  put(s, 'skifer');
  put(s, 'clapper');
  const rival = put(s, 'revling', 1, 1);
  for (const n of [1,2,3,4,6]) {
    rival.base = n;
    const r = run(s), absorbed = Math.min(2, Math.max(0, n-2));
    assert.equal(hit(r).damage[0], n-absorbed);
    assert.equal(at(r, 'clash', 'clapper').life, cards.clapper.life-absorbed);
  }
});

test('153 Wicket prevents a swap through the next Tide wash, then expires', () => {
  const s = match(2, 0, { place: 'tide' });
  put(s, 'skifer');
  put(s, 'mortice', 1, 1, { base: 0 });
  const r = run(s, on('wicket'), wake('mortice'));
  assert(!effect(r, 'mortice'));
  assert.deepEqual(ids(r.state), ['skifer', 'wicket']);
  assert.equal(effect(r, 'wicket').target, 'skifer');
  const next = run(s, on('wicket')).state;
  assert(effect(run(next, pass, wake('mortice')), 'mortice'));
});

test('154 Pennykin banks exactly one narrow loss, even across a restored round', () => {
  const s = match(2);
  put(s, 'pennykin', 1, 0, { base: 0 });
  const rival = put(s, 'skifer', 1, 1, { base: 1 });
  const r = run(s);
  assert.equal(r.state.sides[0].energy, B.energyByRound[2]+1);
  assert.equal(run(r.state).state.sides[0].energy, B.energyByRound[3]);
  rival.base = 2;
  assert(!effect(run(s), 'pennykin'));
});

test('155 Mortice turns both enemy rows, only if occupied', () => {
  const s = match();
  put(s, 'mortice');
  put(s, 'revling', 1, 1);
  assert(!effect(run(s, wake('mortice')), 'mortice'));
  put(s, 'skifer', 1, 1);
  assert.deepEqual(ids(phase(run(s, wake('mortice')), 'awaken'), 1, 1), ['skifer', 'revling']);
});

test('156 Plumbob measures printed attack even after a buff and a power loss, scores stay normal', () => {
  const s = match();
  put(s, 'skifer', 1, 0, { buff: 3 });
  put(s, 'revling', 1, 1, { slow: 2 });
  const r = run(s, on('plumbob'));
  assert.deepEqual(hit(r).damage, [cards.revling.power, cards.skifer.power]);
  assert.deepEqual(score(r).lanes[1].totals, [5+cards.plumbob.power, 1]);
});

test('157 Rivetusk stops Twin Strike overflow when defeated in front', () => {
  const s = match(6, 0, { calls: [null, 'twin'] });
  put(s, 'rivetusk', 1, 0, { life: 1 });
  put(s, 'halowl');
  put(s, 'revling', 1, 1);
  const r = run(s, pass, { call: 1 });
  assert.equal(at(r, 'clash', 'halowl').life, cards.halowl.life);
  assert(!hit(r).carry);
  assert(effect(r, 'rivetusk').amount > 0);
});

test('158 Cairnox counts at most five Health from the rear and keeps higher Power', () => {
  const s = match();
  put(s, 'skifer');
  const ox = put(s, 'cairnox');
  assert.equal(score(run(s)).lanes[1].totals[0], cards.skifer.power+5);
  ox.buff = 4;
  assert.equal(score(run(s)).lanes[1].totals[0], cards.skifer.power+cards.cairnox.power+4);
});

test('159 Archonel distributes only the Wake Health the outer fronts can accept', () => {
  const s = match();
  put(s, 'archonel');
  put(s, 'skifer', 2);
  let r = run(s, wake('archonel'));
  assert.equal(at(r, 'awaken', 'archonel').life, cards.archonel.life + 1);
  assert.equal(at(r, 'awaken', 'skifer').maxLife, cards.skifer.life + 1);
  put(s, 'revling', 0);
  r = run(s, wake('archonel'));
  assert.equal(at(r, 'awaken', 'archonel').maxLife, cards.archonel.life);
  assert.equal(at(r, 'awaken', 'archonel').buff, 2);
  assert.equal(at(r, 'awaken', 'revling').life, cards.revling.life + 1);
});

test('160 Snuffin saves one spare Energy on placement only', () => {
  const s = match(1);
  const r = run(s, on('snuffin'));
  assert.equal(r.state.sides[0].energy, 4);
  assert.equal(run(r.state).state.sides[0].energy, 4);
  s.sides[0].energy = 1;
  assert(!effect(run(s, on('snuffin')), 'snuffin'));
});

test('161 Kettlekit cleanses at most two and chills only if it removed Power loss', () => {
  const s = match(3, 1);
  put(s, 'skifer');
  const r = run(s, on('kettlekit'), on('glacielle'));
  assert.equal(at(r, 'reveal', 'skifer').slow, 1);
  assert.equal(at(r, 'reveal', 'glacielle', 1).slow, 1);
  s.firstPriority = 0;
  assert(!effect(run(s, on('kettlekit'), on('glacielle')), 'kettlekit'));
});

test('162 Scuttlejaw hits the back only after earlier friendly damage to this front', () => {
  const s = match();
  put(s, 'revling', 1, 1, { life: 4 });
  put(s, 'skifer', 1, 1);
  const plays = [play('cindrel'), play('scuttlejaw')];
  assert.equal(at(run(s, { plays }), 'reveal', 'skifer', 1).life, cards.skifer.life-2);
  assert(!effect(run(s, { plays: plays.reverse() }), 'scuttlejaw'));
});

test('163 Sparrax sends only non-Wake power to the weakest adjacent front', () => {
  const s = match();
  put(s, 'mossum', 1, 0, { awake: true, buff: 4, wakePower: 3 });
  put(s, 'skifer', 0);
  put(s, 'revling', 2);
  const r = run(s, on('sparrax'));
  assert.equal(at(r, 'reveal', 'mossum').buff, 3);
  assert.equal(at(r, 'reveal', 'skifer').buff, 1);
  assert.equal(at(r, 'reveal', 'revling').buff, 0);
});

test('164 Flintail needs the immediately preceding hit on exactly one outer front', () => {
  const s = match();
  put(s, 'revling', 0, 1);
  put(s, 'skifer', 2, 1);
  const r = run(s, { plays: [play('cindrel', 0), play('flintail')] });
  assert.equal(at(r, 'reveal', 'skifer', 1).life, cards.skifer.life-1);
  assert(!effect(run(s, { plays: [play('cindrel', 0), play('ombi'), play('flintail')] }), 'flintail'));
});

test('165 Searloom pays its own life for the survivor at exactly one', () => {
  const s = match();
  put(s, 'skifer');
  const spider = put(s, 'searloom');
  put(s, 'revling', 1, 1, { base: 5 });
  const r = run(s);
  assert.equal(at(r, 'clash', 'skifer').life, 1);
  assert.equal(at(r, 'score', 'skifer').life, 3);
  assert.equal(at(r, 'score', 'searloom').life, cards.searloom.life-1);
  spider.life = 1;
  assert(!effect(run(s), 'searloom'));
});

test('166 Kilnbat pays one future Energy once and removes lethal back rows before Calls', () => {
  const s = match();
  put(s, 'kilnbat');
  for (const lane of [0,2]) put(s, lane ? 'revling' : 'mossum', lane, 1);
  assert(!effect(run(s, wake('kilnbat')), 'kilnbat'));
  put(s, 'skifer', 0, 1, { life: 1 });
  put(s, 'tuffel', 2, 1);
  const r = run(s, wake('kilnbat'));
  assert.equal(at(r, 'awaken', 'skifer', 1), undefined);
  assert.equal(at(r, 'awaken', 'tuffel', 1).life, cards.tuffel.life-1);
  assert.equal(r.state.sides[0].energy, B.energyByRound[3]-1);
  s.round = 6;
  assert(!effect(run(s, wake('kilnbat')), 'kilnbat'));
});

test('167 Orryx waits for a real opponent and fires its stored blow just once', () => {
  const s = match(1);
  put(s, 'orryx');
  const empty = run(s).state;
  assert(!unit(empty, 'orryx').spent);
  put(empty, 'skifer', 1, 1, { base: 0, life: 20, maxLife: 20 });
  const first = run(empty), second = run(first.state), third = run(second.state);
  assert.deepEqual([first,second,third].map(r => hit(r).damage[1]), [0,cards.orryx.power+3,cards.orryx.power]);
});

test('168 Dewlap stores just one spare heal. A blocked hit cannot power Pyrrit', () => {
  const s = match();
  put(s, 'dewlap');
  put(s, 'thalmora', 0);
  const a = run(s, wake('thalmora'));
  assert(unit(a.state, 'dewlap').drop);
  const b = run(a.state, pass, { plays: [play('cindrel'), play('pyrrit', 0)] });
  assert.equal(at(b, 'reveal', 'dewlap').life, cards.dewlap.life);
  assert.equal(at(b, 'reveal', 'pyrrit', 1).slow, 0);
  assert(!at(b, 'reveal', 'dewlap').drop);
});

test('169 Burrby follows Bulo’s target into a free slot after direct moves', () => {
  const s = match();
  put(s, 'mossum');
  put(s, 'burrby');
  put(s, 'revling', 0, 1);
  const r = run(s, pass, on('bulo'));
  assert.deepEqual(ids(phase(r, 'reveal'), 0), ['mossum','burrby']);
  assert(at(r, 'reveal', 'burrby').spent);
  const t = match();
  put(t, 'mossum');
  put(t, 'burrby');
  put(t, 'skifer', 0);
  const swap = run(t, { plays: [play('swashle', 0, { destination: 1 })] });
  assert.deepEqual(ids(phase(swap, 'reveal'), 0), ['mossum','swashle']);
  assert(!effect(swap, 'burrby'));
});

test('170 Loftling must still be in the rear after the next Tide wash', () => {
  const s = match(2);
  put(s, 'skifer', 1, 0, { life: 3 });
  put(s, 'loftling');
  assert.equal(unit(run(s).state, 'skifer').life, 4);
  s.place = 'tide';
  assert.equal(unit(run(s).state, 'skifer').life, 3);
});

test('171 Bramblet cushions both fronts if its friend falls on reveal', () => {
  const s = match();
  put(s, 'vulkit', 1, 0, { life: 1 });
  put(s, 'bramblet');
  put(s, 'revling', 1, 1);
  const r = run(s, pass, on('cindrel'));
  assert.deepEqual(hit(r).damage, [1, cards.bramblet.power + cards.vulkit.ability.n - 2]);
  assert(!effect(run(s), 'bramblet'));
});

test('172 Fiddlefern exchanges permanent allied Power only, up to two', () => {
  const s = match();
  put(s, 'fiddlefern', 1, 0, { buff: 3 });
  const fern = at(run(s, wake('fiddlefern')), 'awaken', 'fiddlefern');
  assert.equal(fern.life, cards.fiddlefern.life+4);
  assert.equal(fern.maxLife, cards.fiddlefern.life+4);
  assert.equal(fern.buff, 3);
});

test('173 Mulberryn keeps a real footprint exactly one extra round', () => {
  const s = match(1);
  put(s, 'ombi');
  put(s, 'mulberryn');
  put(s, 'askefroe', 1, 1);
  const first = run(s).state, second = run(first).state, third = run(second).state;
  assert.equal(first.sides[0].traces[0].friend, 'mulberryn');
  assert(B.canCover(second, 0, 1));
  assert(!B.canCover(third, 0, 1));
});

test('174 Ringrove counts only complete rounds and caps healing at three', () => {
  const s = match(5);
  const old = put(s, 'skifer', 1, 0, { entered: 1, life: 1 });
  assert.equal(at(run(s, on('ringrove')), 'reveal', 'skifer').life, 4);
  old.entered = 4;
  assert.equal(at(run(s, on('ringrove')), 'reveal', 'skifer').life, 2);
  old.entered = 5;
  assert(!effect(run(s, on('ringrove')), 'ringrove'));
});

test('175 Canopaw transfers from the middle only with all three bridges occupied', () => {
  const s = match();
  put(s, 'canopaw');
  put(s, 'skifer', 0);
  assert(!effect(run(s), 'canopaw'));
  put(s, 'revling', 2);
  const totals = score(run(s)).lanes.map(lane => lane.totals[0]);
  assert.deepEqual(totals, [cards.skifer.power+1,cards.canopaw.power-1,cards.revling.power+1]);
});

test('176 Lenslet advances a hidden rule once and shares it with both fronts', () => {
  const s = match(1, 0, { traits: ['crown','highground','giants'] });
  const r = run(s, on('lenslet'), on('revling'));
  for (const [i,id] of ['lenslet','revling'].entries()) assert.equal(at(r, 'reveal', id, i).terrain, 1);
  assert.equal(phase(r, 'reveal').traits[1].round, 1);
  assert(!effect(run(s, on('lenslet', 0)), 'lenslet'));
  assert.equal(run(s, on('lenslet', 2)).state.traits[2].round, 2);
});

test('177 Filament checks the next adjacent reveal at printed cost', () => {
  const s = match();
  const start = [play('filament', 0), play('revling', 2)];
  const r = run(s, { plays: [...start, play('ombi')] });
  assert.equal(at(r, 'reveal', 'ombi').slow, -1);
  assert.equal(unit(r.state, 'ombi').slow, 0);
  s.sides[0].discount = 'skifer';
  assert(!effect(run(s, { plays: [...start, play('skifer'), play('ombi')] }), 'filament'));
});

test('178 Sundial reverses only this reveal’s actual loss when second, never revives', () => {
  const s = match(3, 1);
  const target = put(s, 'skifer', 1, 0, { life: 3 });
  assert.equal(at(run(s, on('sundial'), on('cindrel')), 'reveal', 'skifer').life, 3);
  target.life = 1;
  assert.equal(at(run(s, on('sundial'), on('cindrel')), 'reveal', 'skifer'), undefined);
  s.firstPriority = 0;
  target.life = 3;
  assert.equal(at(run(s, on('sundial'), on('cindrel')), 'reveal', 'skifer').life, 2);
});

test('179 Prismill borrows Crown Stone for one round, never replacing a hidden rule', () => {
  const s = match(3, 0, { traits: ['giants','crown','highground'] });
  const r = run(s, on('prismill', 0));
  assert.equal(score(r).lanes[0].value, 3);
  assert.equal(r.state.traits[0].id, 'giants');
  s.round = 2;
  assert(!effect(run(s, on('prismill', 2)), 'prismill'));
});

test('180 Sunspool gives only the owner the next deck face, only once, never in the log', () => {
  for (const seat of [0,1]) {
    const s = match();
    put(s, 'sunspool', 1, seat);
    s.sides[seat].deck = ['mossum','leviarch','revling','skifer'];
    const r = run(s, ...[0,1].map(i => i === seat ? on('halowl', 0) : pass));
    assert.equal(r.state.sides[seat].deckPeek, 'revling');
    assert.equal(r.state.sides[seat].deck[0], 'revling');
    assert(!r.state.sides[1-seat].deckPeek);
    assert(!JSON.stringify(score(r)).includes('leviarch'));
    assert(!JSON.stringify(score(r)).includes('revling'));
    const next = run(r.state, ...[0,1].map(i => i === seat ? on('olumo', 2) : pass));
    assert(!next.state.sides[seat].deckPeek);
    assert(!effect(next, 'sunspool'));
  }
});

test('181 Choriel rewards both earlier reveals only on three separate bridges', () => {
  const s = match();
  const plays = [play('cindrel',2), play('ombi',0), play('choriel')];
  const r = run(s, { plays });
  for (const id of ['cindrel','ombi']) {
    assert.equal(at(r, 'reveal', id).life, cards[id].life+1);
    assert.equal(at(r, 'reveal', id).maxLife, cards[id].life+1);
  }
  plays[1].lane = 2;
  assert(!effect(run(s, { plays }), 'choriel'));
});

test('182 Talora gives a single clash advantage against Veil, never doubles Lumen', () => {
  for (const id of ['skifer','halowl']) {
    const s = match();
    put(s, id);
    put(s, 'talora');
    put(s, 'vexara', 1, 1);
    const r = run(s);
    assert.equal(hit(r).damage[1], cards[id].power+1);
    assert.equal(Boolean(effect(r, 'talora')), id === 'skifer');
  }
});

test('183 Daybreak delays its Wake to the score and must survive for the outer allies', () => {
  const s = match();
  put(s, 'daybreak');
  put(s, 'skifer', 0);
  put(s, 'revling', 2);
  const r = run(s, wake('daybreak'));
  assert.equal(at(r, 'awaken', 'daybreak').buff, 0);
  assert.equal(at(r, 'clash', 'daybreak').life, cards.daybreak.life);
  assert.equal(at(r, 'score', 'daybreak').life, cards.daybreak.life+2);
  assert.equal(unit(r.state, 'revling').buff, 1);
  assert.equal(unit(r.state, 'skifer').buff, 1);
  put(s, 'kazrith', 1, 1);
  const lethal = run(s, wake('daybreak'));
  assert(!unit(lethal.state, 'daybreak'));
  assert.equal(unit(lethal.state, 'revling').buff, 0);
});

test('184 Sootveil takes temporary Power loss only when placed behind the trace survivor', () => {
  const s = match(3, 1);
  put(s, 'skifer');
  assert(!effect(run(s, on('sootveil'), on('vexara')), 'sootveil'));
  trace(s, 'skifer');
  const r = run(s, on('sootveil'), on('vexara'));
  assert.equal(at(r, 'reveal', 'skifer').slow, 0);
  assert.equal(at(r, 'reveal', 'sootveil').slow, 2);
  assert.equal(unit(r.state, 'sootveil').slow, 0);
});

test('185 Silkin sends at most two of its own Power to an occupied middle', () => {
  const s = match();
  put(s, 'silkin', 0);
  assert(!effect(run(s), 'silkin'));
  put(s, 'canopaw');
  put(s, 'skifer', 2);
  assert.deepEqual(score(run(s)).lanes.map(l => l.totals[0]), [cards.silkin.power-1, cards.canopaw.power+1, 3]);
  unit(s, 'silkin').base = 0;
  assert.equal(score(run(s)).lanes[0].totals[0], 1);
});

test('186 Mimble leaves a solo tie west first, without changing scored lanes', () => {
  const s = match();
  put(s, 'mimble', 1, 0, { base: 0 });
  const r = run(s);
  assert.equal(where(phase(r, 'score'), 'mimble').lane, 1);
  assert.equal(where(r.state, 'mimble').lane, 0);
  put(s, 'skifer', 0);
  assert.equal(where(run(s).state, 'mimble').lane, 2);
});

test('187 Quillow copies enemy back base for one round, leaving buffs alone', () => {
  const s = match();
  put(s, 'skifer', 1, 0, { buff: 1 });
  put(s, 'revling', 1, 1);
  put(s, 'kazrith', 1, 1, { buff: 3 });
  const r = run(s, on('quillow'));
  assert.equal(hit(r).damage[1], cards.kazrith.power+1);
  assert.equal(unit(r.state, 'skifer').base, cards.skifer.power);
});

test('188 Hushkin waits for its partner to survive and requires a prior play here', () => {
  const s = match();
  const plays = [play('skifer'), play('hushkin')];
  const r = run(s, { plays });
  assert.deepEqual(ids(phase(r, 'clash')), ['skifer','hushkin']);
  assert.deepEqual(ids(phase(r, 'score')), ['hushkin','skifer']);
  assert(!effect(run(s, { plays }, on('kazrith')), 'hushkin'));
  put(s, 'skifer');
  assert(!effect(run(s, on('hushkin')), 'hushkin'));
});

test('189 Sablefin removes both rear bases at score, preserving their buffs', () => {
  const s = match();
  put(s, 'skifer', 1, 0, { base: 0 });
  put(s, 'sablefin');
  put(s, 'revling', 1, 1, { base: 0 });
  put(s, 'kazrith', 1, 1, { buff: 3 });
  const r = run(s, wake('sablefin'));
  assert.deepEqual(score(r).lanes[1].totals, [2,3]);
  assert(!r.state.darkWater);
  assert.equal(B.lanePower(r.state, 1, 1), cards.kazrith.power+3);
});

test('190 Veloura fills a fallen outer front, ahead of the promoted survivor, west first', () => {
  const s = match();
  put(s, 'veloura');
  put(s, 'ombi', 0, 0, { life: 1 });
  put(s, 'revling', 0);
  put(s, 'mossum', 2, 0, { life: 1 });
  const r = run(s, pass, on('calderon'));
  assert.deepEqual(ids(phase(r, 'reveal'), 0), ['veloura','revling']);
  assert.deepEqual(ids(phase(r, 'reveal'), 1), []);
});

test('191 Moonstitch exchanges outer rear units without repeating their plays', () => {
  const s = match();
  put(s, 'moonstitch');
  put(s, 'skifer', 0);
  put(s, 'halowl', 0);
  put(s, 'revling', 2);
  assert(!effect(run(s, wake('moonstitch')), 'moonstitch'));
  put(s, 'brazik', 2);
  const r = run(s, wake('moonstitch'));
  assert.deepEqual(ids(phase(r, 'awaken'), 0), ['skifer','brazik']);
  assert.deepEqual(ids(phase(r, 'awaken'), 2), ['revling','halowl']);
  assert.equal(r.state.sides[0].energy, B.energyByRound[3]);
  assert(!effects(r).some(e => e.type === 'play'));
});

test('192 Skifflet ferries a wounded ally to the western opening and triggers Harbrook', () => {
  const s = match();
  put(s, 'skifflet');
  put(s, 'revling', 1, 0, { life: 2 });
  put(s, 'harbrook', 0);
  const r = run(s);
  assert.deepEqual(ids(r.state, 0), ['harbrook','revling']);
  assert.equal(unit(r.state, 'revling').life, 4);
  assert(unit(r.state, 'skifflet').spent);
});

test('193 Reedpip brings the lone west survivor home and extinguishes its trace', () => {
  const s = match();
  put(s, 'revling', 0);
  put(s, 'mossum', 2);
  trace(s, 'revling', 0);
  trace(s, 'mossum', 2);
  const r = run(s, on('reedpip'));
  assert.deepEqual(ids(phase(r, 'reveal')), ['reedpip','revling']);
  assert(!phase(r, 'reveal').sides[0].traces.some(t => t.lane === 0));
  put(s, 'skifer');
  assert(!effect(run(s, on('reedpip')), 'reedpip'));
});

test('194 Brinebud weakens the first enemy moved in, for this round only', () => {
  const s = match();
  put(s, 'brinebud', 0);
  put(s, 'skifer', 1, 1);
  const r = run(s, on('bulo'));
  assert.equal(at(r, 'reveal', 'skifer', 1).slow, 2);
  assert.equal(unit(r.state, 'skifer', 1).slow, 0);
  assert(at(r, 'reveal', 'brinebud').spent);
});

test('195 Dabbin skips a pebble west first only from an empty opposing bridge', () => {
  const s = match();
  put(s, 'skifer', 0, 1);
  put(s, 'revling', 2, 1);
  const r = run(s, on('dabbin'));
  assert.equal(at(r, 'reveal', 'skifer', 1).life, cards.skifer.life-1);
  assert.equal(at(r, 'reveal', 'revling', 1).life, cards.revling.life);
  assert(!effect(run(s, on('dabbin'), on('ombi')), 'dabbin'));
});

test('196 Slipwake follows a successful push and stays put if Gatelin blocks it', () => {
  const s = match();
  put(s, 'revling', 0);
  put(s, 'skifer', 1, 1);
  const order = { plays: [play('bulo'),play('slipwake', 2)] };
  assert.deepEqual(ids(phase(run(s, order), 'reveal'), 0), ['revling','slipwake']);
  assert.deepEqual(ids(phase(run(s, order, on('gatelin')), 'reveal'), 2), ['slipwake']);
});

test('197 Tollfin draws once on survival following a move, never in the finale', () => {
  const s = match();
  put(s, 'tollfin');
  put(s, 'skifer', 0);
  s.sides[0].deck = ['mossum','revling','kazrith'];
  const swap = { plays: [play('swashle', 1, { destination: 0 })] };
  const r = run(s, swap);
  assert.deepEqual(r.state.sides[0].hand, ['mossum','revling']);
  assert(unit(r.state, 'tollfin').spent);
  assert(!JSON.stringify(score(r)).includes('mossum'));
  assert(!effect(run(s, swap, on('kazrith', 0)), 'tollfin'));
  s.round = 6;
  assert(!effect(run(s, swap), 'tollfin'));
});

test('198 Moorla chooses the weakest wounded neighbouring front, west in a tie', () => {
  const s = match();
  put(s, 'moorla');
  put(s, 'skifer', 0, 0, { life: 2 });
  const east = put(s, 'revling', 2, 0, { life: 1 });
  assert.deepEqual(ids(phase(run(s, wake('moorla')), 'awaken')), ['moorla','revling']);
  east.life = 2;
  assert.deepEqual(ids(phase(run(s, wake('moorla')), 'awaken')), ['moorla','skifer']);
});

test('199 Deepchorus heals the two moved survivors, never a stationary ally', () => {
  const s = match();
  put(s, 'deepchorus', 2, 0, { life: 2 });
  put(s, 'skifer', 0, 0, { life: 2 });
  put(s, 'revling', 1, 0, { life: 2 });
  const r = run(s, { plays: [play('swashle', 1, { destination: 0 })] });
  assert.equal(unit(r.state, 'skifer').life, 3);
  assert.equal(unit(r.state, 'revling').life, 3);
  assert.equal(unit(r.state, 'deepchorus').life, 2);
  assert(!effect(run(s, on('swashle')), 'deepchorus'));
});

test('200 Marn reinforces a real footprint and protects only the new volunteer', () => {
  const s = match(2);
  put(s, 'marn', 1, 0, { life: 1 });
  put(s, 'mossum');
  put(s, 'revling', 1, 1);
  const next = run(s).state;
  assert(next.sides[0].traces[0].strong);
  const r = run(next, cover('skifer'));
  assert.equal(hit(r).damage[0], cards.revling.power-2);
  assert.equal(effect(r, 'marn').target, 'skifer');
  assert(!effect(run(next, on('skifer')), 'marn'));
});

test('The Keeper chooses cover on a dangerous front and declines it on a safe bridge', () => {
  const s = match(3);
  s.openLanes = [1];
  s.sides[0].hand = ['skifer'];
  s.sides[0].wakes = 0;
  put(s,'mossum',1,0,{buff:1,rod:1});
  trace(s,'mossum');
  put(s,'pearlback',1,1);
  assert.deepEqual(B.choosePlan(s,0).plays,cover('skifer').plays);
  s.sides[1].board[1] = [];
  put(s,'revling',1,1);
  assert.deepEqual(B.choosePlan(s,0).plays,on('skifer').plays);
});

test('The original Mossum rescue remains a tactical choice with and without Cindrel', () => {
  const s = match(2);
  const position = run(s, {plays:[play('ombi'),play('mossum')]}, on('askefroe')).state;
  for (const [counter, back, front] of [[false,[2,4],[6,4]], [true,[2,6],[6,6]]]) {
    const reply = {plays:[play('pearlback'), ...(counter?[play('cindrel')]:[])]};
    assert.deepEqual(score(run(position,on('skifer'),reply)).lanes[1].totals,back);
    assert.deepEqual(score(run(position,cover('skifer'),reply)).lanes[1].totals,front);
  }
});

test('A mirrored reveal retains the same linked damage, spark and reflection event IDs', () => {
  const s = match(6);
  const chain = {plays:[play('scoriax',0),play('pyrrit'),play('mirrow',2)]};
  const reply = {plays:[play('revling',0),play('skifer'),play('mossum',2)]};
  const original = run(s,chain,reply);
  const mirrored = run(match(6,1),reply,chain);
  for (const kind of ['drain','spark','reflect']) {
    const lookup = r => effects(r).find(e=>e.kind === kind);
    const a=lookup(original), b=lookup(mirrored);
    assert.equal(a.eventId,b.eventId);
    assert.equal(a.cause,b.cause);
    assert.equal(a.phase,'reveal');
    assert.equal(a.source,a.id);
    assert(a.changes.length);
    assert.deepEqual(a.changes,b.changes);
  }
  const link = kind => effects(original).find(e=>e.kind===kind);
  assert.equal(link('spark').cause,link('drain').eventId);
  assert.equal(link('reflect').cause,link('spark').eventId);
});

test('Guard caps actual harm after Twin Strike and Clapper. No double fall can create a footprint', () => {
  const s = match(5,0,{calls:['guard','twin']});
  put(s,'skifer',1,0,{life:2});
  put(s,'clapper',1,0,{life:1});
  put(s,'kazrith',1,1);
  const protectedRun = run(s,{call:1},{call:1});
  assert.equal(hit(protectedRun).changes[0].delta,-1);
  assert.equal(at(protectedRun,'clash','clapper').life,1);
  const bothFall = run(s,pass,{call:1});
  assert.deepEqual(ids(bothFall.state),[]);
  assert.deepEqual(bothFall.state.sides[0].traces,[]);
});

test('Sunspool stays available after an empty draw and never peeks at a second bonus draw', () => {
  const s = match(3);
  put(s,'sunspool');
  const empty = run(s,on('halowl',0));
  assert(!effect(empty,'sunspool'));
  assert(!unit(empty.state,'sunspool').spent);
  s.sides[0].deck = ['mossum','pipple','revling','kazrith'];
  const r = run(s,{plays:[play('halowl',0),play('olumo',2)]});
  assert.deepEqual(r.state.sides[0].hand,['mossum','pipple','revling']);
  assert.equal(r.state.sides[0].deckPeek,'kazrith');
  assert.equal(effects(r).filter(e=>e.kind==='home_sunspool').length,1);
});

test('A final-round public solo replay reproduces a Marn footprint without hand or peek data', () => {
  require('./replay.js');
  const {replay} = Animyth;
  const s = match(6);
  put(s,'mossum');
  put(s,'revling',1,1);
  s.sides[0].traces=[{lane:1,id:'marn',friend:'mossum',strong:true}];
  s.sides[0].hand=['tovo','kazrith'];
  s.sides[0].deckPeek='kazrith';
  const plans = [cover('tovo'),pass];
  const end = B.resolveRound(s,plans).state;
  const tape = replay.capture(s,plans,end,{solo:true});
  assert(tape);
  assert(!JSON.stringify(tape).includes('kazrith'));
  assert.deepEqual(replay.play(tape).state.history,end.history);
});
