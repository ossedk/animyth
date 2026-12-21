// node tools/wayhome-balance-focus.mjs [deals-per-group=160]
// Each deal has different opponents. Its eight variants change just one
// one-Energy slot. Both seats use the unrestricted battle planner. No
// collection, server, card values or match rules are changed.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
globalThis.AnimythWayHome=true;
require('../cards.js');
require('../battle.js');
const { cards, playable, keepers, starterDeck, battle:B }=globalThis.Animyth;
const count=Number(process.argv[2]??160);
assert(Number.isSafeInteger(count) && count>1);
const candidates=['dewlap','wicket','pennykin'];
const controls=['spriggle','nubbin','pebblo','tinkit'];
const fixed=[...candidates,...controls];
const groups=['starter','curves','shuffled','healing','tide'];
const arms=[...fixed,'original'];
const seed=n=>()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
const pick=(random,items)=>items[Math.floor(random()*items.length)];
const asDeck=cards=>{assert.equal(new Set(cards).size,12);return cards;};
const initial=(group,mode,i)=>seed(Math.imul(1+i,0x9e3779b9)^Math.imul(1+groups.indexOf(group),0x7823892d)^mode);

function curve(random,template,excluded=[]) {
  const available=playable.filter(id=>!excluded.includes(id));
  return template.map(original=>{
    const chosen=pick(random,available.filter(id=>cards[id].cost===cards[original].cost));
    assert(chosen);
    available.splice(available.indexOf(chosen),1);
    return chosen;
  });
}
function deal(group,i) {
  const random=initial(group,65537,i);
  const preset=keepers[i%keepers.length];
  const options={ bridges:true, wayHome:true, tactics:true, keeper:1, random:initial(group,382436,i) };
  let deck,foe,target;
  if (group==='starter') {
    deck=[...starterDeck];
    target=pick(random,deck.filter(id=>cards[id].cost===1));
    foe=preset.deck;
    options.traits=[];
  } else {
    let rest;
    if (group==='healing') {
      rest=['pipple','mossum','fernwick','loftling','skifer','searloom','rillik','agerly','thalmora','heartwood','cindervale'];
      foe=['cindrel','zipzap','scoriax','scuttlejaw','thornip','ashwing','brontik','pyrelisk','surgefin','kilnbat','solfurn','leviarch'];
      options.calls=['restore','twin'];
    } else if (group==='tide') {
      rest=['pipple','askefroe','rillik','skifer','mossum','clapper','ironhide','tuffel','turrum','aegisaur','kazrith'];
      foe=['dribble','ombi','wispin','brazik','scoriax','revling','mortice','bulo','swashle','furnax','aegisaur','leviarch'];
      options.place='tide';
    } else {
      const curveIds=[...preset.deck];
      curveIds.splice(curveIds.findIndex(id=>cards[id].cost===1),1);
      rest=curve(random,curveIds,fixed);
      foe=curve(random,keepers[(i+2)%keepers.length].deck);
    }
    target=pick(random,playable.filter(id=>cards[id].wave===1 && cards[id].cost===1 && !rest.includes(id) && !controls.includes(id)));
    deck=[target,...rest];
  }
  assert(deck.every(id=>!fixed.includes(id)));
  const state=B.createMatch(i,{...options,deck:asDeck(deck),foe:asDeck(foe)});
  const us=state.sides[0];
  const draw=[...us.hand,...us.deck];
  let slot=draw.indexOf(target);
  // One group uses the actual shuffled position, including undrawn cards.
  // Else place the card in a random opening slot. This retains the normal
  // guarantee of at least two playable cards in the first hand.
  if (group!=='shuffled' && slot>=4) {
    const next=Math.floor(random()*4);
    [draw[next],draw[slot]]=[draw[slot],draw[next]];
    slot=next;
  }
  assert.equal(draw[slot],target);
  assert(draw.slice(0,4).filter(id=>cards[id].cost<=2).length>=2);
  return {state,draw,slot};
}

function sample({state,draw,slot},seat,arm) {
  const id=arm==='original'?draw[slot]:arm;
  const order=draw.with(slot,id);
  let s=structuredClone(state);
  s.sides[0].hand=order.slice(0,4);
  s.sides[0].deck=order.slice(4);
  if(seat) s.sides.reverse();
  const flags={played:false,trigger:false,used:false};
  let coin=false;
  while (s.outcome===null) {
    const plans=[B.choosePlan(s,0),B.choosePlan(s,1)], plan=plans[seat];
    if (plan.plays.some(p=>p.id===id)) flags.played=true;
    // The energy from the previous round made this exact plan possible.
    if (coin && plan.plays.reduce((sum,p)=>sum+B.cost(s,seat,p.id),0)===s.sides[seat].energy) flags.used=true;
    const next=B.resolveRound(s,plans,false).state;
    const events=next.history.at(-1).events;
    coin=false;
    for (const e of events) if (e.side===seat && e.kind==='home_'+id) {
      flags.trigger=true;
      if (id==='pennykin') coin=true;
      if (id==='dewlap' && e.changes.some(c=>c.field==='drop' && c.delta===-1)) flags.used=true;
      if (id==='wicket') {
        // Count only an actual two-unit reverse opportunity. The matched
        // Pebblo control is the definitive check for downstream changes.
        const row=next.sides[seat].board[e.lane];
        const washed=next.round>s.round && next.washed===e.lane && row.length===2 && row[0].id===e.target;
        const faced=events.some(b=>b.side===1-seat && b.type==='wake' && b.id==='mortice' && b.lane===e.lane) &&
          events.some(b=>b.type==='hit' && b.lane===e.lane && b.rear[seat] && b.ids[seat]===e.target);
        if(washed||faced) flags.used=true;
      }
    }
    s=next;
  }
  const margin=s.sides[seat].points-s.sides[1-seat].points;
  return {margin,score:Math.sign(margin)*.5+.5,...flags};
}

// Average the two seats within each deal before estimating uncertainty.
// A split verdict counts half a win. Report unadjusted, exploratory 95%
// normal intervals on paired deal differences, never eight independent arms.
const rounded=x=>Number(x.toFixed(4));
const sum=(values)=>values.reduce((a,b)=>a+b,0);
const average=values=>sum(values)/values.length;
function estimate(values) {
  const mean=average(values);
  const half=1.96*Math.sqrt(sum(values.map(x=>(x-mean)**2))/(values.length*(values.length-1)));
  return [mean,mean-half,mean+half].map(rounded);
}
function report(deals) {
  const armsSummary={};
  for (const arm of arms) {
    const all=deals.flatMap(d=>d[arm]);
    const stats={wins:all.filter(r=>r.score===1).length,losses:all.filter(r=>r.score===0).length,
      score:rounded(average(all.map(r=>r.score))),margin:rounded(average(all.map(r=>r.margin)))};
    if(candidates.includes(arm)) {
      for (const field of ['played','trigger','used']) stats[field]=all.filter(r=>r[field]).length;
      const against=arm==='dewlap'?['original','spriggle','nubbin']:['original','pebblo','tinkit'];
      stats.paired=Object.fromEntries(against.map(control=>{
        const differences=k=>deals.map(d=>average([0,1].map(seat=>d[arm][seat][k]-d[control][seat][k])));
        return [control,{score:estimate(differences('score')),margin:estimate(differences('margin'))}];
      }));
    }
    armsSummary[arm]=stats;
  }
  return {deals:deals.length,gamesPerArm:2*deals.length,arms:armsSummary};
}
const results={games:count*groups.length*arms.length*2,
  printed:Object.fromEntries(fixed.map(id=>[id,[cards[id].power,cards[id].life]]))};
const grouped=[];
for (const group of groups) {
  const deals=[];
  for(let i=0;i<count;i++) {
    const fixedDeal=deal(group,i);
    deals.push(Object.fromEntries(arms.map(arm=>[arm,[0,1].map(seat=>sample(fixedDeal,seat,arm))])));
  }
  grouped.push(deals);
  results[group]=report(deals);
}
results.general=report(grouped.slice(0,3).flat());
console.log(JSON.stringify(results,null,2));
