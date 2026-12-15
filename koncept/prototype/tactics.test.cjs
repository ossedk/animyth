const test = require('node:test');
const assert = require('node:assert/strict');
const {random} = require('./tools/solo-rounds.cjs');
const {battle:B, starterDeck:deck} = Animyth;
function hidden(s,side) {
  const other = structuredClone(s);
  other.sides[1-side].hand = ['calderon','nihilune','revling'];
  other.sides[1-side].deck = ['yggrum'];
  return other;
}
test('900 genuine three-way ties repeat for both sides without consulting the other hand', () => {
  const totals=[0,0,0];
  for (let i=0;i<900;i++) {
    const s = B.createMatch(i,{keeper:3, tactics:true, stage:{traits:false}, random:random(31+7919*i)});
    const side=i%2;
    s.sides[side].hand=['skifer'];
    const choice=B.choosePlan(s,side);
    totals[choice.plays[0].lane]++;
    assert.deepEqual(B.choosePlan(hidden(s,side),side),choice);
    assert.deepEqual(B.choosePlan(s,side),choice);
  }
  console.log('Three-way ties',totals);
  assert(totals.every(n => n/900 >= .28 && n/900 <= .39));
});
test('30 tactical traps, then reflected. Keep the one high-value lane even against fake hidden threats',()=>{
  for (let i=0;i<30;i++) {
    for (const lane of [i%3,2-i%3]) {
      const s=B.createMatch(i,{keeper:3,tactics:true,random:random(100+i*7919)});
      s.sides[1].hand=[['revling','askefroe','skifer','mossum','pipple'][i%5]];
      s.traits=[0,1,2].map(j=>({id:j===lane?'crown':'spring',round:1}));
      const wanted={plays:[{id:s.sides[1].hand[0],lane}],wake:null};
      assert.deepEqual(B.chooseBot(s,{plays:[{id:'revling',lane}]}),wanted);
      assert.deepEqual(B.chooseBot(hidden(s,1),{plays:[{id:'calderon',lane}]}),wanted);
    }
  }
});
test('600 paired mirror matches. The old policy is unchanged. The trial is deterministic under hidden-hand swaps.',()=>{
  const results=[];
  for(const tactics of [false,true]) {
    const summary={tactics,same:0,open:[0,0,0],outcomes:[0,0,0],reversals:0};
    for(let i=0;i<600;i++){
      let s=B.createMatch(i,{deck,foe:deck,keeper:3,tactics,random:random(700011+i*7919),
        gifts:[['kindle','kin','tiebreaker'],['kindle','kin','tiebreaker']],calls:['guard','guard'],realms:['ember','ember']});
      while (s.outcome===null) {
        const a=B.choosePlan(s,0),b=B.chooseBot(s);
        if(tactics) assert.deepEqual(B.chooseBot(hidden(s,1),a),b);
        if(s.round===1) {
          summary.same+=Number(a.plays[0].lane===b.plays[0].lane);
          summary.open[b.plays[0].lane]++;
        }
        const lead=s.sides[0].points-s.sides[1].points;
        s=B.resolveRound(s,[a,b],false).state;
        if(s.outcome!==null && lead*s.outcome<0)summary.reversals++;
        s.history=[];
      }
      summary.outcomes[s.outcome+1]++;
    }
    console.log(summary);
    results.push(summary);
  }
  assert.equal(results[0].same,590);
  assert.equal(results[0].open[0],409);
  assert(results[1].same < results[0].same);
});
