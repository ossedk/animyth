const test = require('node:test');
const assert = require('node:assert/strict');
const {random, file, sample} = require('./tools/solo-rounds.cjs');
const {battle:B, replay:R, keepsakes:K} = Animyth;
const fixed = require('node:fs').readFileSync(file,'utf8').trim().split('\n').map(line=>JSON.parse(line));
const data = new Map([['animyth.collection','unmodified']]);
globalThis.localStorage = {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
globalThis.fetch = () => { throw Error('A replay must stay offline'); };
const key='animyth-local.keepsakes.v1';
test('the 100 public fixtures agree on outcomes, points, board, life, traces, and legal alternatives', () => {
  const snapshot = JSON.stringify(fixed);
  let alternatives=0,turns=0;
  assert.equal(fixed.length,100);
  for(const [i,tape] of fixed.entries()) {
    assert.deepEqual(tape,sample(i));
    const {state} = R.play(tape);
    assert.deepEqual(state.history[0],tape.result.trace);
    assert.deepEqual(state.sides.map(s=>s.points),tape.result.points);
    assert.equal(state.outcome,tape.result.outcome);
    for(const move of tape.moves) {
      const alt=R.play(tape,move);
      const events=alt.state.history[0].events.filter(e=>e.type==='play' && e.side===1);
      assert.deepEqual(events.map(({id,lane})=>({id,lane})),tape.plans[1].plays);
      alternatives++;
    }
    const turn=R.turn(tape);
    if(turn) {
      assert.notEqual(turn.original.state.outcome,turn.alternative.state.outcome);
      assert.deepEqual(turn.original,R.play(tape));
      turns++;
    } else assert(tape.moves.every(move => R.play(tape,move).state.outcome===state.outcome));
  }
  assert.equal(snapshot,JSON.stringify(fixed));
  assert.equal(data.size,1);
  assert(!/"(hand|deck|deckName|profile|seed|toss|room|history)"/.test(snapshot));
  console.log({alternatives,turns});
});
test('rejects unfinished rounds, rivals, hidden fields, invalid choices and mismatches. Stale versions yield a still',()=>{
  const s=B.createMatch(1,{random:random(42)});
  assert.equal(R.capture(s,[{},{}],s,{solo:true}),null);
  const old={...fixed[0],version:99};
  assert.deepEqual(R.still(old).points,old.result.points);
  for(const t of [null,old,{...old,version:null},{...fixed[0],room:'private'}]) {
    assert.equal(R.play(t),null);
    assert.equal(R.turn(t),null);
    assert.equal(R.before(t),null);
    assert.deepEqual(K.record(t),[]);
  }
  for(const change of [t=>t.result.points[0]++,t=>t.start.sides[1].hand=['calderon'],t=>t.result.trace.events.pop(),t=>t.moves.push({to:9})]) {
    const tape=structuredClone(fixed[0]);
    change(tape);assert.equal(R.turn(tape),null);assert.equal(R.play(tape),null);
  }
  const tape=fixed[0],s0=R.before(tape),end=R.play(tape).state;
  assert.equal(R.capture(s0,tape.plans,end),null);
  Animyth.rivalRun={live:true};
  assert.equal(R.capture(s0,tape.plans,end,{solo:true}),null);
  assert.deepEqual(K.record(tape),[]);
  delete Animyth.rivalRun;
  end.sides[1].points++;
  assert.equal(R.capture(s0,tape.plans,end,{solo:true}),null);
});
function scene(card,kind,i,negative=false) {
  const lane=i%3,near=lane===0?1:lane-1;
  const start=B.createMatch(i,{stage:{rounds:3,traits:false},random:random(i+10),calls:['guard',null]});
  const play=(id,lane)=>({plays:[{id,lane}]});
  const first=kind==='rally'?'skifer':card;
  start.sides[0].hand=[first,'revling','rillik'].filter((id,i,all)=>all.indexOf(id)===i);
  start.sides[1].hand=['askefroe','spriggle'];
  for(const s of start.sides)s.deck=s.deck.filter(id=>!s.hand.includes(id));
  let s=B.resolveRound(start,[{},{}],false).state;
  s=B.resolveRound(s,[kind==='held'?{}:play(first,lane),{}],false).state;
  const a=kind==='held'?{...play(card,lane),call:lane}
    :kind==='root'?{wake:'mossum'}
    :kind==='gnist'?{...play('revling',near), wake:negative?null:'ombi'}
    :play('rillik',negative?near:lane);
  const b=negative?{}:kind==='held'?play('askefroe',lane):kind==='root'?play('spriggle',lane):{};
  const final=B.resolveRound(s,[a,b],false).state;
  const tape=R.capture(s,[a,b],final,{solo:true});
  assert(tape);
  return tape;
}
test('six companion memories × five legal cases, 30 near misses, duplicate tabs, cap, deletion and stale versions',()=>{
  K.clear();
  let added=0, missed=0;
  const cases=[['ombi','held'],['mossum','held'],['rillik','held'],['mossum','root'],['ombi','gnist'],['rillik','rally']];
  for(const [card,kind] of cases) for(let i=0;i<5;i++){
    const tape=scene(card,kind,i);
    const fresh=K.record(tape);
    assert.equal(fresh.length,1,card+' '+kind+' '+i);
    assert.equal(fresh[0].card,card);
    assert(fresh[0].id.endsWith('-'+kind));
    assert.deepEqual(K.record(structuredClone(tape)),[]);
    added++;
    assert.deepEqual(K.record(scene(card,kind,i,true)),[]);
    missed++;
  }
  assert.equal(added,30);assert.equal(missed,30);
  const all=K.list();assert.equal(all.length,30);
  for(const item of all.slice(-3))assert(K.pin(item.id));
  assert.equal(K.pin(all[0].id),false);
  assert.equal(K.list('rillik').length,10);
  assert.equal(K.record(scene('ombi','held',5)).length,1);
  assert.equal(K.list().length,30);
  assert.deepEqual(K.list().filter(m=>m.pinned).map(m=>m.id),all.slice(-3).map(m=>m.id));
  assert(K.remove(all.at(-1).id));
  const raw=JSON.parse(data.get(key));
  raw[0].tape.version=42;
  data.set(key,JSON.stringify(raw));
  const stale=K.list()[0];
  assert(stale.stale);assert(R.still(stale.tape));assert.equal(R.play(stale.tape),null);
  assert(K.clear());assert.deepEqual(K.list(),[]);
  assert.deepEqual([...data],[['animyth.collection','unmodified']]);
});
