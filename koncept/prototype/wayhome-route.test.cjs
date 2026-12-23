const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const {join} = require('node:path');
const saved = new Map();
globalThis.localStorage = {getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)};
globalThis.AnimythWayHome = true;
for (const name of ['cards','battle','wayhome','collection','journey','deck-tools','wayhome-chapters','wayhome-combos','legend-lines','lore']) require('./'+name);
const {wayHome:H, homeChapters:R, battle:B, cards, collection:C, playable} = Animyth;
const random = n => () => ((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
Animyth.campaign={ended:()=>true};
function start() { saved.clear(); C.homeAction({type:'begin'}); }
const solutions = [
  [['skifer',1,true]], [['clapper',1,true]], null,
  [['scoriax',0],['pyrrit',1]], [['scoriax',0],['pyrrit',1],['mirrow',2]], null,
  [['agerly',1]], [['cindervale',2]], null,
  [['prismill',0]], [['prismill',2]], null,
  [['silkin',2]], [['silkin',2]], null,
  [['skifflet',1]], [['skifflet',1]], null
];
function finish(index, practice=false) {
  const run=R.create(index,false,practice), {state}=run, {foe}=R.exercise(index);
  const plays = solutions[index].map(([id,lane,cover])=>({id,lane,...(cover && {cover:true})}));
  const next = B.resolveRound(state,[{plays},foe]).state;
  assert.ok(R.solved(index,next),'stage '+index);
  run.adopt(next,{plays});
  R.settle(run.home,next);
  return next;
}
test('A complete path, 18 crossings, 18 choices, 12 return challenges and exactly 50 earned cards',async()=>{
  start();
  assert.equal(H.earned(C.read().wayHome).length,1);
  const rng=Math.random;
  try {
    for(let i=0;i<18;i++) {
      const realm=Math.floor(i/3);
      if (i%3!==2) finish(i);
      else {
        const deck=R.homeDeck(realm);
        assert.equal(new Set(deck).size,12);
        assert.ok(deck.every(id=>cards[id]));
        for (let seed=1;seed<25;seed++) {
          Math.random=random(seed);
          const run=R.create(i);
          let state=run.state;
          while(state.outcome===null) {
            const bot=(await run.round()).bot;
            const plan=B.choosePlan(state,0);
            state=B.resolveRound(state,[plan,bot]).state;
            run.adopt(state,plan);
          }
          assert.equal(state.history.length,6);
          R.settle(run.home,state);
          if(state.outcome===1)break;
        }
      }
      assert.equal(C.read().wayHome.step,i+2,'stage '+i);
      assert.equal(R.films().length,realm,'film waits for choice '+(i+1));
      const card=H.options(realm)[i%3];
      C.homeAction({type:'choose',index:realm,card});
      C.homeAction({type:'choose',index:realm,card});
      assert.equal(C.read().cards[card].copies,1);
      if (i%3===2) {
        assert.equal(R.films().length,realm+1);
        assert.equal(R.films().at(-1).title,R.chapters[realm].title);
        finish(i-2);finish(i-1);finish(i-1);
        assert.equal(C.read().wayHome.badges[realm],3);
        assert.equal(H.earned(C.read().wayHome).length,1+8*(realm+1));
      }
    }
  } finally {Math.random=rng;}
  assert.equal(C.read().wayHome.rescue,'mossum');
  assert.equal(C.read().cards.marn,undefined);
  assert.equal(R.films().length,6);
  C.homeAction({type:'finish',card:'clapper'});
  C.homeAction({type:'finish',card:'wicket'});
  const data=C.read();
  assert.equal(data.wayHome.companion,'clapper');
  assert.deepEqual(R.films().map(f=>f.id),[...H.realms,'haven'].map(id=>'home-'+id));
  assert.equal(R.films().at(-1).title,'A little room');
  assert.deepEqual(C.read(),data);
  assert.equal(data.wayHome.proofs.filter(Boolean).length,30);
  assert.deepEqual(H.clean(H.sync(data.wayHome)),data.wayHome);
  assert.deepEqual(Object.keys(data.cards).sort(),playable.slice(150).sort());
  assert.ok(Object.values(data.cards).every(a=>a.copies===1));
  assert.equal(data.matches,0);
  assert.equal(data.packs,0);
});
test('A saved route shows films only after the third choice and the final mend',t=>{
  const prior=H.clean({step:19,companion:'clapper',picks:H.groups.map((_,i)=>H.options(i).slice(0,3))});
  assert.equal(R.films(prior).length,7);
  assert.equal(R.films({...prior,companion:null}).length,6);
  assert.equal(R.films(H.clean({step:19,companion:'clapper'})).length,0);
  assert.equal(R.films(H.clean({...prior,step:3})).length,0);
  assert.equal(R.films(H.clean({...prior,step:4})).length,1);
  t.mock.method(Animyth.campaign,'ended',()=>false);
  assert.equal(R.films(prior).length,0);
});
test('Practice does not write any rewards, Bond, chapter progress or rank',()=>{
  saved.clear();
  const prior=C.read();
  finish(0,true);
  assert.deepEqual(C.read(),prior);
});
test('The setup is a playable earned footprint, survive behind or lead with Shaleback',()=>{
  const {state,foe}=R.exercise(0);
  assert.equal(B.canCover(state,0,1),true);
  const totals=cover=>B.resolveRound(state,[{plays:[{id:'skifer',lane:1,...(cover&&{cover})}]},foe]).state.history.at(-1).scored;
  assert.deepEqual(totals(true),[2,0]);assert.deepEqual(totals(false),[0,2]);
  assert.equal(state.history.length,0);
});
test('A bad move remains replayable without granting the next choice',()=>{
  start();
  const {state,foe}=R.exercise(0);
  const report=R.settle({index:0,loan:true},B.resolveRound(state,[{},foe]).state);
  assert.match(report,/Shaleback/);
  assert.deepEqual(H.earned(C.read().wayHome),['tovo']);
  C.homeAction({type:'choose',index:3,card:'prismill'});
  C.homeAction({type:'finish',card:'clapper'});
  C.homeAction({type:'clear',index:10});
  assert.deepEqual(H.earned(C.read().wayHome),['tovo']);
});
test('Campaign save back-compatibility and privacy for classic 0, 30, 149 and 150 collections',()=>{
  for (const n of [0,30,149,150]) {
    const ids=playable.slice(0,n),deck=n?ids.slice(0,12):[];
    const profile={deck,cards:Object.fromEntries(ids.map(id=>[id,{copies:2,finish:'standard'}])),packs:7,marks:1,starterOpened:6};
    saved.set('animyth.collection.v3',JSON.stringify(profile));
    const data=C.homeAction({type:'begin'});
    assert.deepEqual(data.deck,deck);assert.equal(data.packs,7);assert.equal(data.marks,1);
    assert.deepEqual(Object.keys(data.cards),[...ids,'tovo']);
    assert.ok(ids.every(id=>data.cards[id].copies===2));
    assert.deepEqual(C.read(),data);
  }
});
test('Numbers, friendships, story and gameplay text all resolve, including reward 200',()=>{
  assert.equal(playable.length,200);
  assert.equal(new Set(playable.slice(150).map(id=>cards[id].ability.id)).size,50);
  const levels={};
  for (const [i,id] of playable.entries()) {
    if(i<150) { assert.equal(cards[id].wave,1);continue; }
    assert.equal(cards[id].number,i+1);
    const entry=AnimythHomeText[id];
    assert.equal(entry.story.length,3);assert.equal(entry.memories.length,3);
    assert.equal(AnimythHomeText[entry.friend].friend,id);
    assert.ok(Animyth.crossings[id].text);
    assert.ok(entry.lifeName && entry.lifeLine && cards[id].ability.brief);
    assert.doesNotMatch(R.story(id),/undefined/);
    levels[cards[id].rarity]=(levels[cards[id].rarity]??0)+1;
    for(const path of [cards[id].art,'thumbs/'+id+'.webp','audio/strikes/'+id+'.mp3']) assert.ok(fs.statSync(join(__dirname,'assets',path)).size>500);
  }
  assert.deepEqual(levels,{common:20,rare:15,epic:10,legendary:5});
});
test('The fifth Tide turn offers both the ferry after scoring and the gentle Wake before it',()=>{
  const {state,foe}=R.exercise(16);
  assert.equal(B.canWake(state,0,'moorla'),true);
  for (const [action,to] of [[{wake:'moorla'},2],[{plays:[{id:'skifflet',lane:1}]},0]]) {
    const next=B.resolveRound(state,[action,foe]).state;
    assert.equal(R.solved(16,next),true);
    assert.ok(next.sides[0].board[to].some(u=>u.id==='skifer'));
  }
  assert.equal(R.solved(16,B.resolveRound(state,[{},foe]).state),false);
});
test('Three full loan decks can be played from a fresh collection without affecting its rewards',async()=>{
  saved.clear();
  const prior=C.read();
  for (const [n,loan] of R.loans.entries()) {
    const deck=loan.ids.split(' ');
    assert.equal(new Set(deck).size,12);
    const run=R.create(2,false,true,n);
    let s=run.state;
    assert.deepEqual([...s.sides[0].hand,...s.sides[0].deck].sort(),deck.sort());
    while (s.outcome===null) {
      s=B.resolveRound(s,[B.choosePlan(s,0),(await run.round()).bot],false).state;
      run.adopt(s);
    }
    assert.equal(s.history.length,6);
    R.settle(run.home,s);
    assert.deepEqual(C.read(),prior);
  }
});
test('A six-round crossing restores the exact next hand and board without storing a score or reading a party deck',async()=>{
  start();
  for(let n=0;n<2;n++){ finish(n); C.homeAction({type:'choose',index:0,card:H.options(0)[n]}); }
  const key='animyth.crossing.v1';
  const run=R.create(2,false,false,2);
  let state=run.state;
  for(let i=0;i<5;i++){
    const plan=B.choosePlan(state,0);
    state=B.resolveRound(state,[plan,(await run.round()).bot],false).state;
    run.adopt(state,plan);
    assert.deepEqual(R.resume(2).state,state);
    assert.equal(R.resume(5),null);
    assert.ok(!saved.get(key).includes('points'));
  }
  const mark=JSON.parse(saved.get(key));
  saved.set(key,JSON.stringify({...mark,rounds:[{plays:[{id:'bogus',lane:1}]}]}));
  assert.equal(R.resume(2),null);
  saved.set(key,JSON.stringify(mark));
  const resumed=R.resume(2),plan=B.choosePlan(state,0);
  resumed.adopt(B.resolveRound(state,[plan,(await resumed.round()).bot],false).state,plan);
  assert.equal(saved.has(key),false);
});

async function playTurn(run,plan=B.choosePlan(run.state,0)){
  const next=B.resolveRound(run.state,[plan,(await run.round()).bot],false).state;
  run.adopt(next,plan);
  return next;
}
function startBastionBattle(){
  start();
  for(let n=0;n<2;n++){ finish(n); C.homeAction({type:'choose',index:0,card:H.options(0)[n]}); }
}
test('Bastion retries the failed 2–2 but a protected 0–0 earns the first choice exactly once',async()=>{
  start();
  const before=C.read();
  let run=R.create(0);
  const first=structuredClone(run.state);
  for (const move of [{id:'skifer',lane:0},{id:'skifer',lane:2},{id:'tovo',lane:1,cover:true}]) {
    const next=await playTurn(run,{plays:[move]});
    assert.equal(next.outcome,0);
    R.settle(run.home,next);
    assert.equal(run.home.success,!!move.cover);
    assert.equal(run.home.proof.rounds.length,1);
    if (!move.cover) {
      assert.deepEqual(C.read(),before);
      run=run.restart();
      assert.deepEqual(run.state,first);
      assert.equal(run.home.success,undefined);
      assert.equal(run.home.proof,undefined);
    } else {
      const earned=C.read();
      assert.equal(earned.wayHome.step,2);
      assert.equal(earned.wayHome.proofs[0].rounds.length,1);
      assert.ok(R.verify(0,earned.wayHome.proofs[0],()=>true,()=>true));
      R.settle(run.home,next);
      assert.deepEqual(C.read(),earned);
    }
  }
});
test('A 16–16 crossing rematch starts at round one with an empty proof and no reward',async t=>{
  startBastionBattle();
  const before=C.read();
  t.mock.method(Math,'random',()=>47/4294967296);
  const run=R.create(2);
  for(let n=0;n<6;n++) await playTurn(run);
  assert.deepEqual(run.state.sides.map(s=>s.points),[16,16]);
  assert.equal(run.state.outcome,0);
  R.settle(run.home,run.state);
  assert.equal(run.home.success,false);
  const fresh=run.restart();
  assert.equal(fresh.state.round,1);
  assert.equal(fresh.state.outcome,null);
  assert.deepEqual(fresh.state.history,[]);
  assert.deepEqual(fresh.state.sides.map(s=>s.points),[0,0]);
  assert.equal(fresh.home.proof,undefined);
  assert.equal(R.resume(2),null);
  assert.deepEqual(C.read(),before);
});
test('Restart replaces a resumed crossing at round three without losing the combination deck',async()=>{
  startBastionBattle();
  const run=R.create(2,false,false,1);
  await playTurn(run);
  await playTurn(run);
  const resumed=R.resume(2);
  assert.equal(resumed.state.round,3);
  const practice=R.create(0,false,true);
  practice.home.invite=true;
  assert.equal(practice.restart().home.invite,true);
  assert.deepEqual(R.resume(2).state,resumed.state);
  const fresh=resumed.restart();
  assert.equal(R.resume(2),null);
  assert.equal(fresh.state.round,1);
  assert.equal(fresh.home.hint,R.loans[1].tip);
  await playTurn(fresh);
  assert.deepEqual(R.resume(2).state,fresh.state);
  assert.equal(JSON.parse(saved.get('animyth.crossing.v1')).rounds.length,1);
});
