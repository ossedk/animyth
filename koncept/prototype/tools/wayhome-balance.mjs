// Run from the prototype with node tools/wayhome-balance.mjs. No files,
// players, database or network. --pairs, --footprints and --openings can
// also run separately. These are bot diagnostics, not human win rates.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { duelView } from './rival-live.mjs';
const require = createRequire(import.meta.url);
globalThis.AnimythWayHome = true;
require('../cards.js');
require('../battle.js');
const { cards, playable, keepers, starterDeck, battle: B } = globalThis.Animyth;
const old = playable.filter(id => cards[id].wave === 1), additions = playable.filter(id => cards[id].wave === 2);
assert.equal(old.length, 150);
assert.equal(additions.length, 50);
const seed = n => () => ((n = (Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
const option = { bridges:true, wayHome:true, tactics:true, traits:[] };
const interested = name => process.argv.length === 2 || process.argv.includes('--'+name);
const resolve = (s,p) => B.resolveRound(s,p,false).state;
const choose = s => [B.choosePlan(s,0),B.choosePlan(s,1)];
const margin = (s,seat) => s.sides[seat].points-s.sides[1-seat].points;
const counts = () => ({ frontBetter:0, behindBetter:0, equal:0 });
function compare(tally,a,b) {
  tally[a===b ? 'equal' : a>b ? 'frontBetter' : 'behindBetter']++;
}
function curve(random, ids, template) {
  const available=[...ids];
  return template.map(original => {
    const pool=available.filter(id => cards[id].cost===cards[original].cost);
    const chosen=pool[Math.floor(random()*pool.length)];
    available.splice(available.indexOf(chosen),1);
    return chosen;
  });
}

// Use the report's seeds, deck curves, energy, gifts, Calls and trait settings.
// Change only the selected seat's front choice, preserving all other orders.
// On later turns both bots replan from the resulting board independently.
function footprints(pool) {
  const result = { games:200, gamesWithChoice:0, fallen:0, playable:0, placed:0, covered:0,
    exchangeInstead:0, savedFriend:0, lostFriend:0, immediate:counts(), twoRoundsLater:counts(), twoRoundsAvailable:0 };
  for (let i=0; i<result.games; i++) {
    const random=seed(127301+i), keeper=keepers[i%keepers.length];
    const hand = () => curve(random,pool,keeper.deck);
    const deck=pool ? hand() : starterDeck, foe=pool ? hand() : keeper.deck;
    let s=B.createMatch(i,{...option,random,deck,foe}), opportunity=false;
    while (s.outcome===null) {
      const plans=choose(s), next=resolve(s,plans);
      if (s.round>1) for (const [seat,side] of s.sides.entries()) {
        for (const e of s.history.at(-1).events) if (e.type==='hit' && e.fallen[seat]) result.fallen++;
        for (const {lane,friend} of side.traces) {
          if (!B.canCover(s,seat,lane) || !side.hand.some(id=>B.canPlay(s,seat,id,lane))) continue;
          opportunity=true;
          result.playable++;
          const pick=plans[seat].plays.find(p=>p.lane===lane);
          if (!pick) continue;
          if (pick.destination!==undefined) { result.exchangeInstead++; continue; }
          result.placed++;
          if (pick.cover) result.covered++;
          const opposite = structuredClone(plans);
          const change = opposite[seat].plays.find(p=>p.lane===lane);
          if (pick.cover) delete change.cover;
          else change.cover=true;
          const other=resolve(s,opposite);
          let [front,behind] = pick.cover ? [next,other] : [other,next];
          compare(result.immediate,margin(front,seat),margin(behind,seat));
          const lives = view => !!B.locate(view.sides[seat],friend);
          if (lives(front) && !lives(behind)) result.savedFriend++;
          if (!lives(front) && lives(behind)) result.lostFriend++;
          if (s.round+2<=s.rounds) {
            for (let step=0;step<2;step++) {
              front=resolve(front,choose(front));
              behind=resolve(behind,choose(behind));
            }
            result.twoRoundsAvailable++;
            compare(result.twoRoundsLater,margin(front,seat),margin(behind,seat));
          }
        }
      }
      s=next;
    }
    if (opportunity) result.gamesWithChoice++;
  }
  return result;
}

// Both cards start in a real opening hand. Cheap pairs share the earliest
// affordable turn. Costly pairs take rounds five and six. Same-lane and
// neighbouring cases, both orders, same draws and mirrored client seats.
function combinations() {
  const checks={ oldNew:0,newNew:0,twoTurnPairs:0,orders:0,clientRounds:0,actualPlays:0 };
  const full = ids => [...new Set([...ids,...starterDeck])].slice(0,12);
  const own = (s,seat) => ({points:s.sides[seat].points, board:s.sides[seat].board,
    traces:s.sides[seat].traces, energy:s.sides[seat].energy, wakes:s.sides[seat].wakes });
  function check(before,plans) {
    const next=resolve(before,plans);
    for (const [seat,plan] of plans.entries()) {
      const view=duelView(before,seat);
      const foe=plans[1-seat];
      const concealed = (side,visible) => side.deck.concat(side.hand).filter(id=>!visible.has(id));
      const shown=new Set([...plans.flatMap(p=>p.plays.map(x=>x.id)),...before.sides.flatMap(s=>s.board.flat().map(u=>u.id))]);
      const text=JSON.stringify(next.history.at(-1));
      for (const id of concealed(before.sides[seat],shown)) assert(!text.includes('"'+id+'"'), 'private id in history: '+id);
      for (const [i,{id}] of foe.plays.entries()) view.sides[1].hand[i]=id;
      if (foe.plays.some(p=>p.id===before.sides[1-seat].discount)) view.sides[1].discount=before.sides[1-seat].discount;
      const playback=B.resolveRound(JSON.parse(JSON.stringify(view)),[plan,foe]).state;
      assert.deepEqual(own(playback,0),own(next,seat));
      assert.deepEqual(own(playback,1),own(next,1-seat));
      assert.equal(playback.outcome, next.outcome===null ? null : (seat ? 0-next.outcome : next.outcome));
      checks.clientRounds++;
    }
    assert.equal(next.history.at(-1).events.filter(e=>e.type==='play').length, plans.reduce((n,p)=>n+p.plays.length,0));
    return next;
  }
  for (const [i,a] of additions.entries()) for (const b of [...old,...additions.slice(i+1)]) {
    const cost=cards[a].cost+cards[b].cost;
    const spread=cost>7;
    checks[cards[b].wave===1?'oldNew':'newNew']++;
    if (spread) checks.twoTurnPairs++;
    const deck=full([a,b]);
    const opening=B.createMatch(i, { ...option, deck, order:deck, foe:starterDeck, random:seed(430+i) });
    const pass={plays:[]};
    let setup=opening;
    const start=spread ? 5 : Math.max(1,cost-1);
    while (setup.round<start) setup=resolve(setup,[pass,pass]);
    const targets=setup.sides[1].hand.filter(id=>B.canPlay(setup,1,id,1));
    const reply={plays:[{id:targets[0],lane:1}]};
    for (const [first,second] of [[a,b],[b,a]]) {
      const lead={id:first,lane:1}, tail={id:second,lane:first===a ? 1 : 0};
      if (!spread) check(setup,[{plays:[lead,tail]},reply]);
      else {
        const s=check(setup,[{plays:[lead]},reply]);
        const follow={plays:[tail]};
        if (B.canWake(s,0,first)) follow.wake=first;
        check(s,[follow,pass]);
      }
      checks.orders++;
      checks.actualPlays+=2;
    }
  }
  assert.equal(checks.oldNew,7500);
  assert.equal(checks.newNew,1225);
  return checks;
}

// Pair each cheap card with a random original of equal cost in the same
// opening slot. The other eleven cards are identical. Exchange the seats
// and repeat the same hand and initial priority to average initiative.
// Both seats use the unrestricted Keeper (no novice cap).
function openings() {
  const table=[];
  const samples=Number(process.env.WAYHOME_OPENINGS ?? 40);
  assert(Number.isSafeInteger(samples) && samples>0);
  for (const id of additions.filter(id=>cards[id].cost<=2)) {
    const groups=[];
    for (const group of ['starter','curves']) {
      const stats = { group,games:0,wins:0,draws:0,losses:0,played:0,margin:0 };
      for (let i=0; i<samples; i++) {
        const random=seed(10524+Math.imul(i,1234567));
        const deck=group==='starter' ? [...starterDeck] : curve(random,old,keepers[i%keepers.length].deck);
        const choices=deck.filter(card=>cards[card].cost===cards[id].cost);
        if (!choices.length) continue;
        const replace=choices[Math.floor(random()*choices.length)];
        const rest=deck.filter(id=>id!==replace);
        // Vary the opening without losing the normal second cheap card.
        for (let j=rest.length-1;j>0;j--) {
          const pick=Math.floor(random()*(j+1));
          [rest[j],rest[pick]]=[rest[pick],rest[j]];
        }
        if (rest.slice(0,3).every(id=>cards[id].cost>2)) {
          const cheap=rest.findIndex(id=>cards[id].cost<=2);
          [rest[0],rest[cheap]]=[rest[cheap],rest[0]];
        }
        const ordered=[replace,...rest];
        const hands=[ordered,ordered.with(0,id)];
        for (const seat of [0,1]) {
          const order=hands[1-seat],foe=hands[seat];
          let s=B.createMatch(i,{...option,keeper:1,deck:order,order,foe,random:seed(Math.imul(i+43,352813)),
            traits:group==='starter' ? [] : undefined});
          s.sides[1].hand=foe.slice(0,4);
          s.sides[1].deck=foe.slice(4);
          let used=false;
          while (s.outcome===null) {
            const p=choose(s);
            if (p[seat].plays.some(play=>play.id===id)) used=true;
            s=resolve(s,p);
          }
          stats.games++;
          if (used) stats.played++;
          const difference=margin(s,seat);
          stats[difference>0?'wins':difference<0?'losses':'draws']++;
          stats.margin+=difference;
        }
      }
      groups.push({ ...stats, winShare:stats.wins/stats.games, averageMargin:stats.margin/stats.games });
    }
    table.push({ id, groups });
  }
  return { samples, games:table.flatMap(t=>t.groups).reduce((sum,g)=>sum+g.games,0),
    review:table.filter(t=>t.groups.every(g=>g.winShare>.55)).map(t=>t.id), table };
}

const report={};
if (interested('footprints')) report.footprints={starter:footprints(null), original:footprints(old), expanded:footprints(playable)};
if (interested('pairs')) report.pairs=combinations();
if (interested('openings')) report.openings=openings();
console.log(JSON.stringify(report,null,2));
