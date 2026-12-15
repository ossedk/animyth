const test = require('node:test');
const assert = require('node:assert/strict');
require('./cards.js');
require('./battle.js');
require('./replay.js');
const { battle:B, cards:C, replay:R } = Animyth;

const play = (id, lane, destination) => ({ id, lane, ...(destination !== undefined && { destination }) });
const reveal = (s, mine, theirs = []) => B.resolveRound(s, [{ plays:mine }, { plays:theirs }]);
const events = r => r.state.history.at(-1).events;
const effect = (r, kind) => events(r).find(e => e.kind === kind);
const scored = r => r.state.history.at(-1).scored;
const atReveal = r => r.phases[0].state.sides;

function match(mine = [], theirs = [], round = 6, options = {}) {
  const s = B.createMatch(0, { bridges:true, traits:[], random:() => .91, ...options });
  s.round = round;
  s.sides.forEach((v, i) => { v.hand = i ? theirs : mine; v.deck = []; v.energy = B.energyByRound[round-1]; });
  return s;
}

// Create standing units through the same gate as a real player, skipping their earlier round.
function put(s, side, id, lane, life = C[id].life) {
  const draft = structuredClone(s);
  draft.sides[side].hand = [id];
  draft.sides[side].energy = 7;
  const unit = B.preview(draft, side, [play(id,lane)]).sides[side].board[lane].at(-1);
  delete unit.planned;
  unit.life = life;
  s.sides[side].board[lane].push(unit);
  B.refresh(s);
  return unit;
}

test('new rules are explicit. Old saves, lessons and co-op retain the printed faces', () => {
  const tests = [{bridges:false}, {lesson:true}, {coop:true}];
  for (const options of tests) {
    const s = match(['pyrrit'], [], 2, options);
    assert(!s.bridges);
    assert.equal(B.ability(s,'gatelin').id,'chill');
    assert.equal(B.preview(s,0,[play('pyrrit',1)]).sides[0].board[1][0].base,3);
  }
  assert.equal(B.ability(match(),'gatelin').id,'gateblock');
  assert.equal(B.ability(match(),'pipple').id,'chill');
  assert.equal(C.pyrrit.power,3);
});

test('draw lesson: deal Halowl if owned. Never give one away or alter the rival deal', () => {
  const order = ['pebblo','pipple','cindrel','zipzap','skifer','halowl'];
  const deal = (teachDraw,ids) => B.createMatch(1,{ bridges:true, teachDraw, order:ids, random:()=>.42 });
  const a = deal(true,order), b = deal(false,order);
  assert.deepEqual(a.sides[1],b.sides[1]);
  assert.deepEqual(a.sides[0].hand,[...order.slice(0,3),'halowl']);
  assert.deepEqual(a.sides[0].deck,['skifer','zipzap']);
  assert.deepEqual(deal(true,order.slice(0,-1)),deal(false,order.slice(0,-1)));
});

test('Cindrel → Pyrrit → Mirrow: three orders produce three distinct scores, buffs last only this round', () => {
  const mine = ['cindrel','pyrrit','mirrow'], foe = ['revling','skifer','mossum'];
  const s = match(mine,foe);
  const run = order => reveal(s,order.map(i=>play(mine[i],i)),foe.map((id,i)=>play(id,i)));
  const chain = run([0,1,2]);
  assert.deepEqual(scored(chain),[6,3]);
  assert.deepEqual(scored(run([0,2,1])),[3,3]);
  assert.deepEqual(scored(run([1,0,2])),[0,3]);
  assert.equal(effect(chain,'reflect').target,'pyrrit');
  assert.equal(effect(chain,'spark').amount,2);
  assert.equal(atReveal(chain)[0].board[1][0].base,2);
  assert(chain.state.sides[0].board.flat().every(u=>u.slow===0));
  assert.equal(s.sides[0].hand.length,3);
});

test('Spark ignores previous wounds, lethal hits and hits on the far side of the board', () => {
  const s = match(['pyrrit','cindrel']);
  const target = put(s,1,'revling',0,2);
  assert(!effect(reveal(s,[play('pyrrit',1)]),'spark'));
  assert(!effect(reveal(s,[play('cindrel',0),play('pyrrit',2)]),'spark'));
  target.life=1;
  assert(!effect(reveal(s,[play('cindrel',0),play('pyrrit',1)]),'spark'));
});

test('Arc needs a weakened living front next door and caps damage at remaining health', () => {
  const s = match(['pipple','zipzap']);
  put(s,1,'skifer',0);
  const target = put(s,1,'revling',1);
  const chain = [play('pipple',0),play('zipzap',1)];
  assert.equal(effect(reveal(s,chain),'arc').amount,2);
  assert.equal(effect(reveal(s,[...chain].reverse()),'arc').amount,1);
  target.life=1;
  assert.equal(effect(reveal(s,chain),'arc').amount,1);
});

function rescue() {
  const s = match(['swashle'],['slagmaw','cindrel']);
  put(s,0,'aegisaur',0);
  put(s,0,'harbrook',0);
  put(s,0,'pebblo',1,1);
  return s;
}

test('Crosscurrent swaps only veteran fronts; the rescue takes the wounded unit to Harbrook', () => {
  const s = rescue(), swap = play('swashle',1,0);
  assert.deepEqual(B.destinations(s,0,swap),[0]);
  assert.deepEqual(B.destinations(B.preview(s,0,[swap]),0,swap),[0]);
  const r = reveal(s,[swap],[play('slagmaw',1)]);
  assert.deepEqual(effect(r,'exchange').targets,['pebblo','aegisaur']);
  assert.deepEqual(atReveal(r)[0].board.map(row=>row.map(u=>u.id)),[['pebblo','harbrook'],['aegisaur','swashle'],[]]);
  assert.equal(atReveal(r)[0].board[0][0].life,3);
  assert.deepEqual(scored(r),[6,0]);
  assert.equal(events(r).filter(e=>e.type==='play').length,2);
  const failed = reveal(s,[swap],[play('cindrel',1)]);
  assert(!effect(failed,'exchange').targets);
  assert(!effect(failed,'charge'));
  assert(!effect(failed,'haven'));
  assert.equal(atReveal(failed)[0].board[0][0].id,'aegisaur');
  assert(!effect(reveal(s,[play('swashle',1)]),'exchange'));
  const stay = reveal(s,[play('swashle',1)],[play('slagmaw',1)]);
  assert.equal(effect(stay,'charge').target,'slagmaw');
  assert.equal(atReveal(stay)[0].board[1][1].buff,1);
  assert(!effect(reveal(s,[play('swashle',1)]),'charge'));
  assert(!effect(r,'charge'));
});

test('Save Pebblo lesson: staying ties the middle at five, swapping wins both bridges', () => {
  const s = rescue();
  s.sides[1].hand = ['prismane'];
  const rival = [play('prismane',1)];
  const stay = reveal(s,[play('swashle',1)],rival);
  const rescuePlay = reveal(s,[play('swashle',1,0)],rival);
  assert.deepEqual(stay.state.history.at(-1).lanes[1].totals,[5,5]);
  assert.deepEqual(scored(stay),[3,0]);
  assert.deepEqual(scored(rescuePlay),[6,0]);
  assert.equal(effect(rescuePlay,'haven').amount,2);
});

test('Crosscurrent rejects bogus orders and cannot move bosses, new fronts, locked lanes or co-op partners', () => {
  const s = rescue();
  for (const v of ['0',false,null,1,2,1.5,-1,3]) assert.throws(()=>B.preview(s,0,[play('swashle',1,v)]));
  s.sides[0].hand.push('pipple');
  assert.throws(()=>B.preview(s,0,[play('pipple',1,0)]));
  assert.throws(()=>B.preview(s,0,[play('pipple',2),play('swashle',1,2)]));
  for (const flag of ['boss','mate','planned']) {
    const front = s.sides[0].board[0][0];
    front[flag]=true;
    assert.throws(()=>B.preview(s,0,[play('swashle',1,0)]));
    delete front[flag];
  }
  s.openLanes=[1,2];
  assert.throws(()=>B.preview(s,0,[play('swashle',1,0)]));
  s.openLanes=null;
  s.sides[0].lanes=[0,1,2];
  assert.throws(()=>B.preview(s,0,[play('swashle',1,0)]));
});

test('Bulo can bring Harbrook to safety. Gatelin protects allies and weakens the enemy front', () => {
  const s = match(['gatelin'],['bulo']);
  put(s,0,'harbrook',1,1);
  put(s,1,'pebblo',0);
  const r = reveal(s,[],[play('bulo',1)]);
  assert.equal(effect(r,'boelge').destination,0);
  assert.equal(effect(r,'haven').target,'harbrook');
  assert.equal(atReveal(r)[0].board[0][0].life,3);
  const blocked = reveal(s,[play('gatelin',1)],[play('bulo',1)]);
  assert.equal(effect(blocked,'boelge').destination,undefined);
  assert.equal(effect(blocked,'gateblock').amount,2);
  assert.equal(atReveal(blocked)[0].board[1][0].id,'harbrook');
  assert(!effect(blocked,'haven'));
});

test('Gloamer grants one private card from the next hand, once. No leakage into events or history', () => {
  for (const i of [0,1]) {
    const s = match([],[],3);
    s.sides[i].hand=['gloamer'];
    s.sides[1-i].deck=['leviarch','revling'];
    const plans = [{},{}];
    plans[i]={plays:[play('gloamer',1)]};
    const r = B.resolveRound(s,plans);
    assert.equal(r.state.sides[i].peek,'leviarch');
    assert.equal(r.state.sides[1-i].seen,true);
    assert(!r.state.sides[1-i].peek);
    assert(!JSON.stringify(r.state.history).includes('leviarch'));
    assert.deepEqual(B.resolveRound(s,plans,false).state,r.state);
    const next = reveal(r.state,[]).state;
    assert(next.sides.every(v=>!v.peek && !v.seen));
    s.sides[1-i].deck=[];
    assert(!B.resolveRound(s,plans).state.sides[i].peek);
    s.round=6;
    const final = B.resolveRound(s,plans);
    assert(!effect(final,'glimpse'));
    assert.equal(effect(final,'charge').amount,1);
    assert.equal(atReveal(final)[i].board[1][0].buff,1);
  }
});

test('Flarrow discounts only the first bonus draw after delivery, only for the next turn', () => {
  const s = match(['flarrow','halowl','olumo'],[],5);
  s.sides[0].deck=['leviarch','skifer','pipple'];
  const plays = [play('flarrow',1),play('halowl',0),play('olumo',2)];
  // The actual six-energy budget permits delivery followed by one owl.
  const r = reveal(s,plays.slice(0,2));
  assert.equal(effect(r,'letter').target,'halowl');
  const next = r.state;
  assert.deepEqual(next.sides[0].hand,['olumo','leviarch','skifer']);
  assert.equal(next.sides[0].discount,'leviarch');
  assert(!JSON.stringify(next.history).includes('leviarch'));
  assert.equal(B.cost(next,0,'leviarch'),5);
  assert.equal(B.cost(next,0,'skifer'),2);
  next.sides[0].energy=5;
  assert(B.canPlay(next,0,'leviarch',0));
  assert.equal(B.preview(next,0,[play('leviarch',0)]).sides[0].energy,0);
  assert(!reveal(next,[]).state.sides[0].discount);
  assert(!reveal(s,plays.slice(0,2).reverse()).state.sides[0].discount);
  assert(!reveal(s,[play('flarrow',0),play('halowl',2)]).state.sides[0].discount);
  s.sides[0].deck=[];
  const empty = reveal(s,plays.slice(0,2));
  assert(!effect(empty,'letter'));
  assert(!effect(empty,'stjernekort'));
  assert(B.locate(empty.state.sides[0],'flarrow').unit.posted);
});

test('a later awakening also delivers. A second draw is not cheaper and no card costs less than one', () => {
  const s = match(['flarrow','halowl'],[],3);
  s.sides[0].deck=['skifer','cindrel','leviarch','revling'];
  put(s,0,'lapwyn',0);
  const first = reveal(s,[play('flarrow',1)]).state;
  const r = B.resolveRound(first,[{plays:[play('halowl',2)],wake:'lapwyn'},{}]);
  assert.equal(r.state.sides[0].discount,'cindrel');
  assert.equal(B.cost(r.state,0,'cindrel'),1);
  assert.equal(B.cost(r.state,0,'leviarch'),6);
  assert.equal(events(r).filter(e=>e.kind==='letter').length,1);
  const wakeOnly = B.resolveRound(first,[{wake:'lapwyn'},{}]);
  assert.equal(effect(wakeOnly,'letter').target,'lapwyn');
  assert.equal(wakeOnly.state.sides[0].discount,'cindrel');
});

test('Drain restores real health after the clash only when the drainer survived', () => {
  const s = match(['abyssoth'],['pebblo']);
  const r = reveal(s,[play('abyssoth',1)],[play('pebblo',1)]);
  const life = name => r.phases.find(p=>p.name===name).state.sides[0].board[1][0].life;
  assert.equal(life('clash'),4);
  assert.equal(life('score'),6);
  assert.equal(effect(r,'drainHeal').amount,2);
  const lethal = reveal(match(['ondeel'],['slagmaw']),[play('ondeel',1)],[play('slagmaw',1)]);
  assert(!effect(lethal,'drainHeal'));
  assert.equal(lethal.state.sides[0].board[1].length,0);
  delete s.bridges;
  const old = reveal(s,[play('abyssoth',1)],[play('pebblo',1)]);
  assert.equal(old.state.sides[0].board[1][0].life,4);
});

test('solo replay keeps the optional swap and actual discount paid, never a private hand or peek', () => {
  const s = rescue();
  s.sides[0].discount='swashle';
  s.sides[0].energy=2;
  s.sides[0].peek='leviarch';
  s.sides[1].hand.push('leviarch');
  s.sides[1].discount='leviarch';
  const plans = [{plays:[play('swashle',1,0)]},{plays:[play('slagmaw',1)]}];
  const end = B.resolveRound(s,plans).state;
  const tape = R.capture(s,plans,end,{solo:true});
  assert(tape);
  assert(!JSON.stringify(tape).includes('leviarch'));
  assert.equal(tape.start.sides[0].discountIndex,0);
  assert.equal(tape.start.sides[1].discountIndex,undefined);
  assert.deepEqual(R.play(tape).state.history,end.history);
  tape.plans[0].plays[0].destination=2;
  assert.equal(R.play(tape),null);
});

test('a Keeper can choose the rescue but cannot use the rival hand, hidden discount, peek or either deck', () => {
  const s = rescue();
  put(s,1,'slagmaw',1);
  s.sides[0].wakes=0;
  const plan = B.choosePlan(s,0);
  assert.deepEqual(plan.plays,[play('swashle',1,0)]);
  s.sides[1].hand=['leviarch'];
  s.sides[1].discount='leviarch';
  s.sides[1].peek='swashle';
  s.sides[1].deck=['skifer'];
  s.sides[0].deck=['pipple'];
  assert.deepEqual(B.choosePlan(s,0),plan);
});

test('Keeper reorders all three links without looking at the rival’s plan', () => {
  const s = match(['pyrrit','cindrel','mirrow'],[],4);
  ['revling','skifer','mossum'].forEach((id,lane)=>put(s,1,id,lane));
  const plan = B.choosePlan(s,0);
  assert.deepEqual(plan.plays.map(p=>p.id),['cindrel','pyrrit','mirrow']);
  const r = B.resolveRound(s,[plan,{}]);
  assert.equal(effect(r,'reflect').target,'pyrrit');
});

test('mixed six-round games survive JSON restoration and reproduce the public finale', () => {
  const decks = [
    ['swashle','harbrook','aegisaur','pebblo','bulo','gatelin','pipple','zipzap','lapwyn','scoriax','flarrow','halowl'],
    ['gloamer','cindrel','pyrrit','mirrow','pipple','zipzap','olumo','wispin','flarrow','skifer','abyssoth','leviarch']
  ];
  for (let i=0; i<24; i++) {
    let seed = 8723*i + 309;
    const random = () => (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
    let s = B.createMatch(i,{deck:decks[i%2],foe:decks[1-i%2],random,bridges:true,tactics:true,keeper:1});
    while (s.outcome === null) {
      const plans = [0,1].map(side=>B.choosePlan(s,side));
      const next = B.resolveRound(s,plans,false).state;
      const restored = B.resolveRound(JSON.parse(JSON.stringify(s)),plans,false).state;
      assert.deepEqual(restored,next);
      if (next.outcome !== null) {
        const tape = R.capture(s,plans,next,{solo:true});
        assert(tape);
        assert.deepEqual(R.play(tape).state.history[0],next.history.at(-1));
      }
      s=next;
    }
  }
});
