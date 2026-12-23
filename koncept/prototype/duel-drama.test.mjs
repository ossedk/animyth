import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {composeDuel,storyOf,strikeOrder,stakesOf,shotOf,moodOf,runningOrder,tableOf,stories,shots,stakeOrder} from './duel-drama.mjs';

// Every outcome two legends can have against each other, with and without Guard.
const outcomes=[];
for(const la of [1,2,3,5,8])for(const lb of [1,2,3,5,8])for(const da of [0,1,2,4,9])for(const db of [0,1,2,4,9]){
  if(!da&&!db)continue;
  for(const guarded of [[false,false],[true,false]]){
    const life=[la,lb],damage=[da,db];
    outcomes.push({lane:0,ids:['a','b'],damage,lifeBefore:life,guarded,fallen:life.map((n,i)=>damage[i]>=n&&!guarded[i])});
  }
}
const bodies=[];
for(const a of [0,.5,1])for(const b of [0,1])for(const ra of [false,true])for(const rb of [false,true])bodies.push([{mass:a,ranged:ra},{mass:b,ranged:rb}]);

test('a legend that falls always lands its own blow first',()=>{
  for(const hit of outcomes)for(const story of stories)for(const stakes of stakeOrder){
    const plan=composeDuel(hit,bodies[3],{story,stakes});
    for(const side of [0,1])if(hit.fallen[side]){
      assert.ok(plan.falls[side]>=plan.contacts[1-side]-1e-9);
      if(plan.contacts[side]!==undefined)assert.ok(plan.falls[side]>=plan.contacts[side]-1e-9,JSON.stringify(hit));
    } else assert.equal(plan.falls[side],undefined);
  }
});

test('blows come one at a time, inside the duel, and every part has room',()=>{
  for(const hit of outcomes)for(const fighters of bodies)for(const stakes of stakeOrder)for(const story of stories){
    const plan=composeDuel(hit,fighters,{story,stakes});
    assert.deepEqual([...plan.order].sort(),[0,1].filter(side=>hit.damage[1-side]>0));
    for(const side of plan.order){
      const beat=plan.beats[side];
      assert.ok(beat.windUp>=.12&&beat.travel>0&&beat.after>=.36);
      assert.ok(plan.starts[side]>=0);
      assert.ok(Math.abs(plan.starts[side]+beat.windUp+beat.travel-plan.contacts[side])<1e-9);
      assert.ok(plan.contacts[side]+.49<plan.length);
    }
    if(plan.order.length===2)assert.ok(plan.contacts[plan.order[1]]-plan.contacts[plan.order[0]]>=.22);
    if(plan.falls.filter(at=>at!==undefined).length===2)assert.ok(Math.abs(plan.falls[0]-plan.falls[1])>=.099);
    for(const at of plan.falls)if(at!==undefined)assert.ok(plan.length-at>=.49);
    if(plan.lock)assert.ok(plan.lock.at>=plan.walk&&plan.lock.until<=Math.min(...plan.order.map(s=>plan.starts[s]))+.001);
  }
});

test('the first blow moves with weight and stakes, and length follows what is at stake',()=>{
  const hit={lane:0,ids:['a','b'],damage:[2,3],lifeBefore:[6,3],guarded:[],fallen:[false,true]};
  const seen=new Set();let shortest=9,longest=0;
  for(const stakes of stakeOrder){
    const sizes=bodies.flatMap(fighters=>stories.filter(s=>s!=='survive').map(story=>composeDuel(hit,fighters,{story,stakes})));
    const mean=sizes.reduce((sum,p)=>sum+p.length,0)/sizes.length;
    assert.ok(mean>shortest||shortest===9);shortest=mean;
    for(const p of sizes){seen.add(p.first.toFixed(2));longest=Math.max(longest,p.length);assert.ok(p.first>=.55&&p.first<=2.1);}
  }
  assert.ok(seen.size>12);
  assert.ok(longest<=4.1,'leaves room for the held breath inside four and a half seconds: '+longest);
});

test('no two duels in a row are told or filmed alike',()=>{
  for(const hit of outcomes)for(const previous of stories)assert.notEqual(storyOf(hit,previous),previous,JSON.stringify(hit));
  for(const kind of ['ram','dive','cast','jab','blink','core'])for(const previous of shots)for(let n=0;n<5;n++){
    const shot=shotOf(kind,previous,n);
    assert.ok(shots.includes(shot));assert.notEqual(shot,previous);
  }
  assert.equal(shotOf('slam'),'low');assert.equal(shotOf('volley'),'wide');
});

test('each course is told for the outcome it was made for',()=>{
  const make=(damage,lifeBefore,guarded=[])=>({lane:0,ids:['a','b'],damage,lifeBefore,guarded,fallen:lifeBefore.map((n,i)=>damage[i]>=n&&!guarded[i])});
  assert.equal(storyOf(make([1,6],[6,3])),'overpower');
  assert.equal(storyOf(make([1,2],[6,7])),'exchange');
  assert.equal(storyOf(make([4,4],[3,3])),'last');
  assert.equal(storyOf(make([2,4],[3,3])),'survive');
  assert.equal(storyOf(make([3,3],[5,3])),'lock');
  const held=make([2,1],[3,5]),plan=composeDuel(held,bodies[0],{story:'survive',stakes:'normal'});
  assert.deepEqual(strikeOrder(held),[1,0]);
  assert.equal(plan.kneel.side,0);
  assert.ok(plan.kneel.at>plan.contacts[1]&&plan.kneel.until<plan.contacts[0]);
  assert.equal(moodOf(make([2,4],[3,3]),0),'spent');
  assert.equal(moodOf(make([1,4],[6,3]),0),'triumph');
  assert.equal(moodOf(make([3,4],[6,3]),0),'relief');
});

test('stakes read the bridge, the rarity and the standing',()=>{
  const hit={lane:1,ids:['a','b'],damage:[1,1],lifeBefore:[5,5],fallen:[false,false]};
  assert.equal(stakesOf(hit,['common','rare']),'small');
  assert.equal(stakesOf({...hit,damage:[1,5],fallen:[false,true]},['common','rare']),'normal');
  assert.equal(stakesOf({...hit,damage:[1,5],fallen:[false,true]},['common','rare'],{table:{taken:[false,true,false]}}),'big');
  assert.equal(stakesOf({...hit,damage:[1,5],fallen:[false,true]},['common','legendary']),'big');
  assert.equal(stakesOf(hit,['common','rare'],{decision:{lane:1}}),'deciding');
  assert.equal(stakesOf({...hit,damage:[1,5],fallen:[false,true]},['legendary','legendary'],{table:{settled:true}}),'small');
  const lanes=[{lane:0},{lane:1},{lane:2}],weights=['deciding','small','big'];
  assert.deepEqual(runningOrder(lanes,h=>weights[h.lane]).map(h=>h.lane),[1,2,0]);
  assert.deepEqual(tableOf({round:6,rounds:6,lead:-9,reach:7,worth:'2–3'}),{taken:undefined,final:true,settled:true,close:false});
  assert.equal(tableOf({round:6,rounds:6,lead:3,reach:7,worth:'2–3'}).close,true);
  assert.equal(tableOf({round:3,rounds:6,lead:30,reach:7,worth:1}).settled,false);
});
