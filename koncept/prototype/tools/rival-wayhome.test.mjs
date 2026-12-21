// Run the actual account, room, stored-deck and matchmaking handlers in memory.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createOpponents } from './live-opponents.mjs';
import { duelView } from './rival-live.mjs';
import { completedHome } from './wayhome-proof-fixture.mjs';
process.env.RIVAL_DB = ':memory:';
process.env.ANIMYTH_WAY_HOME = '1';
process.env.RIVAL_AI_LIMIT = '100';
const { handle, clock, rollPack } = await import('./rival-server.mjs');
const A = globalThis.Animyth, { battle, wayHome, starterDeck } = A;
const progress = wayHome.sync(await completedHome(A));
const many = Object.fromEntries(A.playable.map(id => [id, { copies:1, finish:'standard' }]));
const classic = { wayHomeVersion: undefined };
const pass = { plays: [], wake:null };
const plays = (...choices) => ({ plays:choices, wake:null });
const play = (id,lane=1,cover) => ({ id,lane, ...(cover !== undefined && { cover }) });
const deck = ['ombi','mossum','tovo','halowl','marn','sunspool','ashwing','brinebud','sundial','silkin','daybreak','canopaw'];
let requests = 0;
function post(user, path, body = {}, status = 200) {
  const request = { headers: { authorization: user ? 'Bearer '+user.id+'.'+user.secret : '',
    'x-forwarded-for': 'home-' + requests++ }, socket:{} };
  const [code, answer] = handle('POST', path, { roomProtocol:2, bridgeVersion:1, wayHomeVersion:1, ...body }, request);
  assert.equal(code, status, path+' '+JSON.stringify(answer.error));
  return JSON.parse(JSON.stringify(answer));
}

const register = deck => ({ deck,build:[],realm:'ember',call:null,name:[3,7] });
function account(ids = deck) {
  const user = post(null, '/account');
  post(user, '/collection', { cards:many, wayHome:progress });
  post(user, '/deck', register(ids));
  return user;
}

// Mirror exactly the cards the other client learns on reveal.
function client(view, plan, answer) {
  const state = structuredClone(view);
  const [own, rival] = state.sides;
  own.deck.splice(0, answer.draws.length, ...answer.draws);
  if (answer.discount) rival.discount = answer.discount;
  answer.bot.plays.forEach(({id},index) => { rival.hand[index] = id; });
  const result = battle.resolveRound(state, [plan,answer.bot]).state;
  if (!(answer.next.overtime && state.round === 6)) {
    const publicFields = ({ sides, outcome }) => ({ outcome, sides:sides.map(({ board, points, traces, wakes, energy }) =>
      ({ board, points, traces, wakes, energy })) });
    assert.deepEqual(publicFields(result), publicFields(answer.next));
    assert.deepEqual(result.sides[0].hand, answer.next.sides[0].hand);
  }
  assert(!answer.next.sides[1].deckPeek);
}

test('A complete offline route fits the 20 KB collection request, including the 150 classic entries', t => {
  const size=ids=>Buffer.byteLength(JSON.stringify({bridgeVersion:1,wayHomeVersion:1,wayHome:progress,
    cards:Object.fromEntries(ids.map(id=>[id,{copies:99,finish:'standard'}]))}));
  const first=size(starterDeck), full=size(A.playable.filter(id=>A.cards[id].wave===1)), all=size(A.playable);
  t.diagnostic('Starter deck '+first+' bytes, full collection '+full+' bytes, redundant 200 entries '+all+' bytes');
  assert.ok(all<20000);
  assert.equal(wayHome.clean(progress).proofs.filter(Boolean).length,30);
});

test('Crossings must be won in order. A score or a deck the player does not own cannot advance the path', () => {
  const user=post(null,'/account');
  const submit=wayHome=>post(user,'/collection',{cards:many,wayHome}).owned;
  assert.equal(post(user,'/collection',{cards:many,wayHome:progress,...classic}).owned,150);
  assert.equal(submit({...progress,proofs:[]}),151);
  const lost=structuredClone(progress);
  lost.proofs[0]={rounds:[pass],outcome:1};
  assert.equal(submit(lost),151);
  const invalid=structuredClone(progress);
  invalid.proofs[1].rounds[0][2][0]='marn';
  assert.equal(submit(invalid),153);
  const altered=structuredClone(invalid);
  altered.picks[0][0]=wayHome.options(0)[4];
  assert.equal(submit(altered),153);
  const borrowed=structuredClone(progress);
  borrowed.proofs[2].deck=A.homeChapters.homeDeck(0);
  assert.equal(submit(borrowed),155);
  assert.equal(submit({...progress,proofs:progress.proofs.slice(0,18)}),188);
  const wrongBadge=structuredClone(progress);
  wrongBadge.proofs[18]={rounds:[pass]};
  assert.equal(submit(wrongBadge),199);
  assert.equal(submit(progress),200);
  assert.equal(submit({step:1}),200);
});

test('A mixed owned deck with a Call can win offline and sync its six committed turns', async t => {
  const custom=['tovo',...starterDeck.slice(1)];
  t.mock.method(A.collection,'deck',()=>custom);
  const prior=A.awakener;
  t.after(()=>{ A.awakener=prior; });
  A.awakener={call:()=>'twin'};
  const R=A.homeChapters;
  let record;
  for (let seed=1;seed<100 && !record;seed++) {
    const run=R.create(2,true,false,null,{seed,deck:custom,call:'twin',rounds:[]});
    let state=run.state;
    while (state.outcome===null) {
      const plan=battle.choosePlan(state,0);
      state=battle.resolveRound(state,[plan,(await run.round()).bot],false).state;
      run.adopt(state,plan);
    }
    if (R.solved(2,state)) record=run.home.proof;
  }
  assert.deepEqual(record.deck,custom);
  assert.equal(record.call,'twin');
  const data=wayHome.sync({...progress,step:4,badges:[],proofs:[...progress.proofs.slice(0,2),record]});
  const user=post(null,'/account');
  assert.equal(post(user,'/collection',{cards:{},wayHome:data}).owned,7);
  assert.equal(R.verify(2,wayHome.clean(data).proofs[2],()=>true,()=>false),false);
});

test('Story grants use progress and skip pack rolls. Old clients cannot submit new cards', () => {
  const user = post(null,'/account');
  const top = post(user,'/collection',{ cards:many, wayHome:{ step:1 } });
  assert.equal(top.owned, 151);
  assert.equal(post(user,'/deck', register(deck), 409).error,'cards');
  const full = post(user,'/collection',{ cards:many, wayHome:progress });
  assert.equal(full.owned, 200);
  assert.equal(full.held, 0);
  assert.equal(post(user,'/deck',{ ...register(deck), ...classic },409).error, 'room-version');
  post(user,'/deck',register(deck));
  const owned = { cards:many, since_epic:0, since_legendary:0 };
  for (let i=0; i<100; i++) assert(rollPack(owned, () => .99999).every(({id}) => A.cards[id].wave === 1));
  assert.equal(post(user,'/match',classic,409).error,'room-version');
  assert.equal(post(user,'/live/join',classic,409).error,'room-version');
});

test('Trial rooms require matching versions. Plans keep real footprints private until lock. Reconnect and rematch agree', t => {
  const host=account(), guest=account(starterDeck);
  const original = battle.createMatch;
  t.mock.method(battle, 'createMatch', (n, opts) => {
    const state = original(n, { ...opts, order:opts.deck, traits:[] });
    state.sides[1].hand = opts.foe.slice(0,4);
    state.sides[1].deck = opts.foe.slice(4);
    return state;
  });
  const {room:code,wayHomeVersion} = post(host,'/live/room',{mode:'trials'});
  assert.equal(wayHomeVersion, 1);
  post(guest,'/live/enter',{code,...classic},409);
  const { revision } = post(guest,'/live/enter',{code});
  const ready = { code,revision,accept:true };
  post(guest,'/live/room-ready',{...ready,...classic},409);
  post(host,'/live/room-ready',ready);
  const { match } = post(guest,'/live/room-ready',ready);
  const poll = (user, body={}) => post(user,'/live/poll',{match,view:true,...body});
  const send = (user,round,plan,status=200) => post(user,'/live/plan',{match,round,plan},status);
  let views = [host,guest].map(user => poll(user).state);
  const step = (a=pass,b=pass) => {
    const round=views[0].round;
    const plans=[a,b];
    send(host,round,a);
    const pending = poll(guest);
    assert.deepEqual(pending.locked,[false,true]);
    assert(!pending.decided);
    const other=send(guest,round,b).decided;
    const shown=[poll(host,{have:round}).decided,other];
    shown.forEach((answer,i) => {
      assert.deepEqual(answer.bot,plans[1-i]);
      client(views[i], plans[i], answer);
      views[i]=answer.next;
    });
  };
  post(host,'/live/poll',{match,...classic},409);
  post(guest,'/live/plan',{match,round:1,plan:pass,...classic},409);
  send(host,1,plays(play('tovo',1,true)),400);
  step();
  step(plays(play('ombi'),play('mossum')),plays(play('askefroe')));
  assert(battle.canCover(views[1],1,1));
  assert(battle.canCover(views[0],0,1));
  send(host,3,plays(play('tovo',1,1)),400);
  step(plays(play('tovo',1,true)));
  const tape = poll(guest).state.history;
  assert.equal(tape.at(-1).events.find(e=>e.id==='tovo').protectedId,'mossum');
  assert.equal(tape.at(-1).events.find(e=>e.id==='tovo').side,1);
  assert(tape.flatMap(r=>r.events).every(e=>e.eventId && e.phase));
  while (views[0].outcome === null) step();
  post(host,'/live/replay',{match,...classic},409);
  assert(post(host,'/live/replay',{match}).waiting);
  const again=post(guest,'/live/replay',{match});
  assert(again.state.wayHome);
  assert(!again.state.sides.some(s=>s.traces?.length));
});

test('Sunspool never discloses a private card through live views, public history or a restored opponent', t => {
  const ids = ['sunspool','halowl','skifer','tovo','revling','mossum','clapper','marn', ...deck.slice(-4)];
  const host = account(ids), guest = account(starterDeck);
  const make = battle.createMatch;
  t.mock.method(battle,'createMatch',(n,opts)=>make(n,{...opts, order:opts.deck, traits:[]}));
  const { room:code } = post(host,'/live/room',{mode:'trials'});
  const { revision }=post(guest,'/live/enter',{code});
  const ready={code,revision,accept:true};
  post(host,'/live/room-ready',ready);
  const {match}=post(guest,'/live/room-ready',ready);
  const round = (round,id,lane) => {
    post(host,'/live/plan',{match,round,plan:plays(play(id,lane))});
    const answer=post(guest,'/live/plan',{match,round,plan:pass});
    assert(!JSON.stringify(answer).includes('marn'));
  };
  round(1,'sunspool',1);
  round(2,'halowl',0);
  const owner=post(host,'/live/poll',{match,view:true}).state;
  assert.equal(owner.sides[0].deckPeek,'marn');
  assert(!JSON.stringify(owner.history).includes('marn'));
  assert(!JSON.stringify(post(guest,'/live/poll',{match,view:true})).includes('marn'));
});

test('A co-op loan never imports Way Home cards. Public queues do not mix the versions', () => {
  const a=account(), b=account(), c=account(starterDeck);
  const {room:code}=post(a,'/live/room',{ mode:'coop',realm:'tide' });
  const entry=post(b,'/live/enter',{code});
  assert(Object.values(entry.loans).flat().every(({id})=>A.cards[id].wave===1));
  const ready={code,revision:entry.revision,accept:true};
  const host=post(a,'/live/poll',{room:code});
  post(a,'/live/room-ready',{...ready,role:host.role});
  const loan=post(b,'/live/room-ready',{...ready,role:entry.role});
  assert(!loan.state.wayHome);
  const d=account(starterDeck), e=account(starterDeck);
  assert(post(c,'/live/join',classic).waiting);
  assert(post(d,'/live/join').waiting);
  const deal=post(e,'/live/join');
  assert(deal.state.wayHome);
  assert(post(c,'/live/poll',{...classic,view:true}).waiting);
  post(c,'/live/leave',classic);
});

test('A stored friendly deck uses the same rule version for plan validation, retries and overtime', () => {
  const a=account(), b=account();
  const {code}=post(b,'/friends');
  post(a,'/friend/add',{code});
  post(a,'/friend/match',{code,...classic},409);
  const {match,state}=post(a,'/friend/match',{code});
  assert(state.wayHome);
  const send=(round,plan,extra={},status=200)=>post(a,'/round',{match,round,plan,...extra},status);
  send(1,pass,classic,409);
  let view=state;
  while (view.outcome===null) {
    const plan=battle.choosePlan(view,0);
    const answer=send(view.round,plan);
    assert.deepEqual(answer,send(view.round,pass));
    client(view,plan,answer);
    view=answer.next;
  }
});

test('Automatic opponents and old opponents stay in their requested pools', () => {
  for (const home of [true,false]) {
    const user=account(home?deck:starterDeck);
    const query={aiVersion:1,view:true,...(home?{}:classic)};
    assert(post(user,'/live/join',query).waiting);
    clock.shift+=5000;
    const {match,state,rival}=post(user,'/live/poll',query);
    assert(rival.ai);
    assert.equal(Boolean(state.wayHome),home);
    let view=state;
    while (view.outcome===null) {
      const round=view.round;
      post(user,'/live/poll',{...query,match,ready:round,have:round});
      const plan=battle.choosePlan(view,0);
      clock.shift+=6000;
      const {decided}=post(user,'/live/plan',{...query,match,round,plan});
      client(view,plan,decided);
      if (!home) assert(decided.bot.plays.every(({id})=>A.cards[id].wave===1));
      view=decided.next;
    }
  }
});

test('All 100 expanded house decks play six rounds from both client seats, including concealed future cards', () => {
  const seeded = seed => () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const { roster, plan } = createOpponents({ ...A, seeded });
  const received = new Set();
  for (const [i,a] of roster.entries()) {
    const b = roster[(i+37)%roster.length], random=seeded(i*377+567);
    let state=battle.createMatch(i,{deck:a.deck,foe:b.deck,keeper:1,bridges:true,wayHome:true,random,
      gifts:[a.build,b.build],calls:[a.call,b.call],realms:[a.realm,b.realm]});
    while (state.outcome===null) {
      const input=structuredClone(state);
      for (const side of input.sides) Object.defineProperty(side,'deck',{get(){assert.fail('future order read');}});
      const plans=[a,b].map((p,j)=>plan(input,j,p));
      for (const p of plans) for (const {id} of p.plays) received.add(id);
      const next=battle.resolveRound(state,plans,false).state;
      for (const seat of [0,1]) {
        const mine=state.sides[seat],foe=state.sides[1-seat];
        const draws=mine.deck.slice(0,mine.deck.length-next.sides[seat].deck.length);
        const bot=plans[1-seat], discount=bot.plays.some(p=>p.id===foe.discount)?foe.discount:null;
        client(duelView(state,seat),plans[seat],{bot,draws,discount,next:duelView(next,seat)});
      }
      state=next;
    }
  }
  assert([...received].filter(id=>A.cards[id].wave===2).length>=30);
});
