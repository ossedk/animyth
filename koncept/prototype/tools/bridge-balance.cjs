// Paired six-round trials. Run with "node tools/bridge-balance.cjs > results.json".
// No portal calls, live players or substitutions in production code.
const assert = require('node:assert/strict');
require('../cards.js');
require('../battle.js');
const { cards, playable, battle, bridgeAbilities, keepers, calls } = Animyth;
const count = Number(process.argv[2] ?? 256);
assert(Number.isInteger(count) && count > 1);
const seeded = seed => () => (seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296;
const pilots = Object.keys(bridgeAbilities);
const round = value => Math.round(value * 100) / 100;
// Deliberate partner decks, with a specific counter to challenge Gatelin.
// Keep this separate from isolated random testing, where nobody has any
// other revised cards (including Drain).
const partners = {
  swashle:['harbrook','aegisaur','pebblo'], harbrook:['swashle','aegisaur','pebblo'],
  gatelin:['zipzap','skifer'], pyrrit:['cindrel','zipzap','mirrow'],
  mirrow:['cindrel','pyrrit','zipzap'], zipzap:['pipple','gatelin'],
  gloamer:['zipzap','swashle'], flarrow:['halowl','olumo','lapwyn'],
};
const counters = {gatelin:['bulo'],gloamer:['leviarch']};
function build(seed, pilot, combined) {
  const rand = seeded(seed);
  const pick = list => list[Math.floor(rand()*list.length)];
  const pool = playable.filter(id => !pilots.includes(id) && (combined || cards[id].ability?.id !== 'drain'));
  function deck(fixed) {
    // Match the cost distribution to an existing Keeper, replacing slots
    // of equal cost when possible. All decks contain 12 distinct cards.
    const curve = pick(keepers).deck.map(id=>cards[id].cost);
    for(const id of fixed) {
      const slot = curve.indexOf(cards[id].cost);
      curve.splice(slot < 0 ? curve.length - 1 : slot, 1);
    }
    const ids = [...fixed];
    for(const cost of curve) ids.push(pick(pool.filter(id=>!ids.includes(id) && cards[id].cost === cost)));
    assert(ids.every(id=>cards[id]) && ids.length === 12 && new Set(ids).size === 12);
    return ids;
  }
  return {
    deck:deck([pilot,...(combined ? partners[pilot] : [])]),
    foe:deck(combined ? counters[pilot] ?? [] : []),
    calls:rand() < .5 ? [] : [pick(Object.keys(calls)),pick(Object.keys(calls))],
    tactics:true,keeper:1,random:rand,
  };
}

function group() {
  return {games:0,wins:0,ties:0,losses:0,firstSeatWins:0,priorityWins:0,played:0,triggered:0,boosted:0,
    bonusDraws:0,finalDraws:0,spentNextRound:0,peeks:0,discounts:0,discountsSpent:0,healedByDrain:0,
    overtime:0,extraRounds:0,otTies:0};
}
function game(seed,pilot,combined,seat,bridges,t) {
  const options = build(seed,pilot,combined);
  let s = battle.createMatch(seed % 2, {...options, bridges});
  if (seat) s.sides.reverse();
  let played = false, activated = false, boosted = false;
  let previous = [[],[]];
  while(s.outcome == null) {
    const plans = [0,1].map(i=>battle.choosePlan(s,i));
    for (const [i,plan] of plans.entries()) {
      if(i===seat && plan.plays.some(p=>p.id === pilot)) played = true;
      for(const {id} of plan.plays){
        if(previous[i].includes(id)) t.spentNextRound++;
        if(s.sides[i].discount === id && battle.cost(s,i,id)<cards[id].cost) t.discountsSpent++;
      }
    }
    const next = battle.resolveRound(s,plans,false).state;
    const draws = [0,0];
    for (const e of next.history.at(-1).events) {
      if(e.kind==='tempo'||e.kind==='stjernekort'){
        draws[e.side]++; t.bonusDraws++;
        if(s.round===s.rounds) t.finalDraws++;
      }
      if(e.kind==='drainHeal') t.healedByDrain += e.amount;
      if(e.type==='ability' && e.id===pilot && e.side===seat) {
        if(e.kind===bridgeAbilities[pilot].id && (e.kind!=='exchange' || e.targets)) activated = true;
        if(e.kind==='arc' && e.amount>1 || e.kind==='haven' && e.amount>0) boosted = true;
      }
      if(pilot==='gatelin' && e.kind==='boelge' && e.side!==seat && e.destination===undefined) boosted = true;
    }
    previous=draws.map((n,i)=>s.sides[i].deck.slice(0,n));
    for (const side of next.sides) {
      if(side.peek) t.peeks++;
      if(side.discount) t.discounts++;
    }
    s = next;
  }
  t.games++; t.played+=+played; t.triggered+=+activated; t.boosted+=+boosted;
  const result = seat ? -s.outcome : s.outcome;
  if (result === 1) t.wins++;
  else if (result === -1) t.losses++;
  else t.ties++;
  t.firstSeatWins += +(s.outcome===1);
  t.priorityWins += +(s.outcome === (s.firstPriority ? -1 : 1));
  if (bridges && !result) {
    t.overtime++;
    const decks = [options.deck,options.foe];
    s = battle.openOvertime(s,seat ? decks.reverse() : decks,options.random);
    while(s.outcome == null){
      s = battle.resolveRound(s,[0,1].map(i=>battle.choosePlan(s,i)),false).state;
      t.extraRounds++;
    }
    t.otTies += +(s.outcome===0);
  }
  return (result+1)/2;
}

function finish(t) {
  return {...t,winPct:round(100*t.wins/t.games),tiePct:round(100*t.ties/t.games),
    pointsPct:round(100*(t.wins+.5*t.ties)/t.games),seat0Pct:round(100*(t.firstSeatWins+.5*t.ties)/t.games),
    priorityPct:round(100*(t.priorityWins+.5*t.ties)/t.games)};
}
function batch(combined) {
  const totals=[group(),group()];
  const rows = pilots.map((pilot,index) => {
    const stats = [group(),group()];
    const deltas = [];
    for(let i=0;i<count;i++) {
      const seed = 120001 + 99991*(i+index*count);
      const scores = [false,true].map((bridges,j)=>[0,1].reduce((sum,seat)=>
        sum+game(seed,pilot,combined,seat,bridges,stats[j])*.5,0));
      deltas.push(100*(scores[1]-scores[0]));
    }
    for (const [j,g] of stats.entries()) for(const key of Object.keys(g)) totals[j][key]+=g[key];
    const delta = deltas.reduce((a,b)=>a+b)/count;
    const se = Math.sqrt(deltas.reduce((sum,d)=>sum+(d-delta)**2,0)/(count*(count-1)));
    return {pilot,before:finish(stats[0]),after:finish(stats[1]),deltaPointsPct:round(delta),
      paired95Pct:[round(delta-1.96*se),round(delta+1.96*se)]};
  });
  return {before:finish(totals[0]),after:finish(totals[1]),rows};
}
console.log(JSON.stringify({seedsPerPilot:count,isolated:batch(false),partners:batch(true)},null,2));
