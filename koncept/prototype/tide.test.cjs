const test = require('node:test');
const assert = require('node:assert/strict');
const storage = new Map(), campaignKey='animyth.campaign.v1', soloKey='animyth.solo.v1';
globalThis.localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
const {random} = require('./tools/solo-rounds.cjs');
require('./campaign.js'); require('./collection.js'); require('./journey.js'); require('./tide.js');
const {campaign:C,battle:B,tide:T,journey:J,cards,starterDeck:deck}=Animyth;
let enabled=true;
Animyth.experiments={enabled:()=>enabled};
const indices=[0,1,3,4,5,6];
function start(index=0, extra={}) {
  storage.clear();enabled=true;
  storage.set(campaignKey,JSON.stringify({ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:index,...extra}));
}
function options(rules) {
  return {...rules,deck,keeper:0,place:'tide',realms:['ember','tide'],gifts:[['kindle','kin','tiebreaker'],['caller','mender','stand']],calls:['guard','twin']};
}
test('Both routes, all three companions, 30 deals each, different opening plans and legal campaigns',()=>{
  const results={};
  for(const pal of ['ombi','mossum','rillik']) for (const route of ['reef','channel']) {
    Animyth.intro={companion:()=>pal};
    const choices=new Set(), leads=new Set();
    for(const index of indices) {
      const match=T.rules(index,route);
      const foe=match.foe;
      assert.equal(foe.length,12);assert.equal(new Set(foe).size,12);
      assert(foe.every(id=>Object.hasOwn(cards,id)));
      choices.add([...foe].sort().join(','));leads.add(JSON.stringify(match.tide.opening));
      const key=index===1||index===3 ? index+'-'+route : String(index);
      const counts=results[key]??={games:0,wins:0,draws:0,westEast:0,bossDown:0};
      for (let j=0;j<30;j++) {
        const offset=['ombi','mossum','rillik'].indexOf(pal);
        const seed=821+(offset*30+j)*7919;
        let s=B.createMatch(j,{...options(match),tactics:true,random:random(seed)});
        // Guarantee each of the three companion openings, preserving a random remainder.
        const mine=s.sides[0], draw=[...mine.hand,...mine.deck].filter(id=>id!==pal);
        mine.hand=[pal,...draw.slice(0,3)]; mine.deck=draw.slice(3);
        while(s.outcome===null) {
          const bot=B.chooseBot(s);
          if(s.round<3)assert.deepEqual(bot.plays,[match.tide.opening[s.round-1]]);
          s=B.resolveRound(s,[B.choosePlan(s,0),bot],false).state;
        }
        counts.games++; counts.wins+=Number(s.outcome===1); counts.draws+=Number(s.outcome===0);
        if(s.outcome===1 && index===6) {
          const stood=s.sides[1].board.flat().some(u=>u.boss);
          if(!stood)counts.bossDown++;
          if(stood && s.history.some(r=>r.lanes[0].winner===1&&r.lanes[2].winner===1))counts.westEast++;
        }
      }
    }
    assert.equal(choices.size,6);assert.equal(leads.size,6);
  }
  console.log(results);
  for(const c of Object.values(results)) assert(c.wins>0 && c.wins<c.games);
});
test('Both crossings persist through interruption. Loss does not cost a boat and healing needs no special move.',()=>{
  for(const route of ['channel','reef']) {
    start();
    for(let i=0;i<7;i++){
      const here=C.node();
      assert.equal(here.index,i);assert.equal(here.realm,'tide');
      if(i===1) {
        assert(C.chooseTide(route==='channel'?'reef':'channel'));
        assert.equal(T.boatCount(C.progress()),1);
        assert(C.chooseTide(route));
      }
      const step=C.node(), prev=T.boatCount(C.progress());
      if(i===2) {
        assert(step.lines.join(' ').includes('bowl')); assert(step.lines.join(' ').includes('Skimmit'));
        C.clear(step);assert.equal(T.boatCount(C.progress()),prev);continue;
      }
      const config=options(step.match());
      let s=J.start(0,config,step);
      const plan=B.choosePlan(s,0);
      s=B.resolveRound(s,[plan,B.chooseBot(s)],false).state;
      J.advance(plan,s);
      enabled=false;
      const restored=J.restore(options(C.node().match()),C.node());
      assert.deepEqual(restored.state,s);
      enabled=true;
      assert.equal(T.boatCount(C.progress()),prev);
      while(s.outcome===null)s=B.resolveRound(s,[B.choosePlan(s,0),B.chooseBot(s)],false).state;
      J.finish();
      // Only a real win may enter the next step. A retry leaves the beacon alone.
      for (let k=0;s.outcome!==1 && k<50;k++) {
        assert.equal(T.boatCount(C.progress()),prev);
        s=B.createMatch(k,{...config,tactics:true,random:random(821+k*7919)});
        while(s.outcome===null)s=B.resolveRound(s,[B.choosePlan(s,0),B.chooseBot(s)],false).state;
      }
      assert.equal(s.outcome,1);
      C.clear(step,s);
      assert.equal(C.clear(step,s),null);
      assert.equal(T.boatCount(C.progress()),prev+1);
      if(i>=1)assert.equal(C.progress().tideRoute,route);
    }
    assert(C.healed('tide'));assert(C.node().ending);assert(!C.chooseTide('reef'));
    C.clear(C.node());assert(C.ended());assert.equal(C.node(),null);
  }
});
test('Previously healed Tide stays healed. A checkpoint from the original version keeps the original bot and foe.',()=>{
  start(7,{ended:true});
  assert.equal(C.node(),null);assert(C.healed('tide'));assert.equal(T.boatCount(C.progress()),6);
  start(1); enabled=false;
  const step=C.node();
  let s=J.start(1,options(step.match()),step);
  const a=B.choosePlan(s,0);
  s=B.resolveRound(s,[a,B.chooseBot(s)],false).state;
  J.advance(a,s);
  const old=JSON.parse(storage.get(soloKey));
  for (const field of ['version','route','place','tactics','relay'])delete old[field];
  delete s.relay; // This position predates the campaign front swap.
  storage.set(soloKey,JSON.stringify(old));
  enabled=true;
  assert.deepEqual(J.restore(options(C.node().match()),C.node()).state,s);
  J.finish();
});
test('The loaned trial has three distinct outcomes and no save writes',()=>{
  start(5);
  const before=[...storage];
  assert.deepEqual([0,1,2].map(T.lesson).map(r=>r.points),[[0,1],[1,1],[2,1]]);
  assert.deepEqual([...storage],before);
});
