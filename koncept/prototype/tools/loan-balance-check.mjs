// Paired simulation. Keep the two deals, starting priority and Warden seed fixed across strategies and role swaps.
import assert from 'node:assert/strict';
import { LOANS, HOME, WARDENS, coopRules } from './rival-coop.mjs';
import '../cards.js';
import '../battle.js';
const {battle, cards} = globalThis.Animyth;
const rules = coopRules(globalThis.Animyth);
const seeded = seed => () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296);
const samples = 100;
function deal(role, seed) {
  const {hand,deck} = battle.createMatch(0,{deck:[...LOANS[role]],random:seeded(seed),gifts:[[],[]]}).sides[0];
  return [...hand,...deck];
}
function simple(state,team,side,style) {
  const view=rules.own(state,team,side), hand=view.sides[0].hand;
  const plan={plays:[],wake:null};
  // Keep the first card and lane choice identical. The only changes are whether the player spends remaining
  // energy and whether they awaken one legend on/after round 3. No access to hidden cards.
  for(const id of hand) {
    const draft=battle.preview(view,0,plan.plays);
    const lane=[HOME[side],1].find(l=>battle.canPlay(draft,0,id,l)&&rules.fits(view,side,[...plan.plays,{id,lane:l}]));
    if (lane!==undefined) plan.plays.push({id,lane});
    if (style==='single' && plan.plays.length) break;
  }
  if(style==='wake' && state.round>=3) {
    const target=view.sides[0].board.flat().find(unit=>battle.canWake(view,0,unit.id));
    if(target) plan.wake=target.id;
  }
  assert(rules.allowed(state,team,side,plan));
  return plan;
}
const results=[];
for(const realm of Object.keys(WARDENS)) {
  for(const roles of [['shield','spark'],['spark','shield']]) for(const style of ['single','multi','wake']) {
    let wins=0, draws=0, rounds=0;
    for(let i=0;i<samples;i++){
      const decks=roles.map(role=>deal(role,7331+i*113+(role==='shield'?0:41)));
      let {state,coop}=rules.create({decks,roles,realm,random:seeded(91234+i*29),index:i%2});
      assert.deepEqual(coop.lent,[]);
      for(let turn=0;turn<6&&state.outcome===null;turn++) {
        const plans=[0,1].map(side=>simple(state,coop,side,style));
        const next=rules.resolve(state,coop,plans);
        assert.equal(next.team.plays.length,plans[0].plays.length+plans[1].plays.length);
        state=next.state; coop=next.coop; rounds++;
      }
      assert.notEqual(state.outcome,null);
      if(state.outcome===1) wins++;
      if(state.outcome===0) draws++;
    }
    results.push({realm,west:roles[0],style,wins,draws,rounds});
  }
}
console.log(JSON.stringify({samples,results},null,2));
