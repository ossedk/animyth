// Private trial protocol, real service, no network or disk database.
import assert from 'node:assert/strict';
import test from 'node:test';
process.env.RIVAL_DB = ':memory:';
process.env.RIVAL_ADMIN_KEY = 'bridge-test-only';
const {handle,clock} = await import('./tools/rival-server.mjs');
const {ROUND_MS,GRACE_MS} = await import('./tools/rival-live.mjs');
const {battle,starterDeck,playable} = globalThis.Animyth;
test('bridge feedback and touch counters reach the admin report without card identities or arbitrary text',()=>{
  const headers = {authorization:'Admin bridge-test-only','x-forwarded-for':'bridge-metrics'};
  const send = (path,body) => handle('POST',path,body,{headers,socket:{}});
  const steps = ['bridge_draw_used','bridge_touch_visible','bridge_unclear','bridge_peek','bridge_seen_mossum','free text'];
  assert.deepEqual(send('/count',{source:'site',steps}),[200,{counted:4}]);
  const [code,report] = send('/admin/stats',{});
  assert.equal(code,200);
  assert.deepEqual(report.counts.map(row=>row.step).sort(),steps.slice(0,4).sort());
});
const away = playable.filter(id=>!starterDeck.includes(id)).slice(0,12);
const pass = {plays:[],wake:null};
const play = (id,lane,destination) => ({plays:[{id,lane,...(destination!=null && {destination})}],wake:null});
let request = 0;
const raw = (user,path,body) => handle('POST',path,{roomProtocol:2,bridgeVersion:1,...body},
  {headers:{authorization:user?'Bearer '+user.id+'.'+user.secret:'','x-forwarded-for':'trial-'+request++},socket:{}});
function post(user,path,body) {
  const [code,response] = raw(user,path,body);
  assert.equal(code,200,path+' '+response.error);
  return response;
}
function account(deck) {
  const user = post(null,'/account');
  post(user,'/collection',{cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))});
  post(user,'/deck',{deck,build:[],realm:'ember',call:null,name:[3,7],portrait:'tan-braids-brown-ember-rillik'});
  return user;
}
function duel(deck=starterDeck,mode='trials') {
  const host=account(deck), guest=account(away);
  const {room:code}=post(host,'/live/room',{mode});
  const {revision}=post(guest,'/live/enter',{code});
  const ready={code,revision,accept:true};
  assert(post(host,'/live/room-ready',ready).waiting);
  const {match,state}=post(guest,'/live/room-ready',ready);
  const poll=(user,body={})=>post(user,'/live/poll',{match,...body});
  const views=[poll(host,{view:true}).state,state];
  function resolve(first=pass,second=pass) {
    const round=views[0].round;
    assert(!post(host,'/live/plan',{match,round,plan:first}).decided);
    const right=post(guest,'/live/plan',{match,round,plan:second});
    const shown=[poll(host,{have:round}).decided,right.decided];
    for (const [i,reveal] of shown.entries()) {
      assert.deepEqual(reveal.bot,i?first:second);
      views[i]=reveal.next;
    }
    return shown;
  }
  return {host,guest,views,poll,resolve,match};
}

test('two capable friends must accept, stale clients cannot join or submit, ordinary rooms stay classic',()=>{
  const host=account(starterDeck),guest=account(away);
  const stale={bridgeVersion:undefined};
  const refused=[409,{error:'room-version'}];
  assert.deepEqual(raw(host,'/live/room',{mode:'trials',...stale}),refused);
  assert.deepEqual(raw(host,'/live/room',{mode:'trials',roomProtocol:undefined}),refused);
  const {room:code}=post(host,'/live/room',{mode:'trials'});
  assert.deepEqual(raw(guest,'/live/enter',{code,...stale}),refused);
  const note=post(guest,'/live/enter',{code});
  assert.equal(note.mode,'trials');
  const ready={code,revision:note.revision,accept:true};
  assert.deepEqual(raw(host,'/live/room-ready',{...ready,...stale}),refused);
  assert.equal(post(guest,'/live/room-ready',ready).friendReady,false);
  const {match,state}=post(host,'/live/room-ready',ready);
  assert.equal(state.bridges,true);
  assert.deepEqual(raw(guest,'/live/poll',{match,view:true,...stale}),refused);
  assert.deepEqual(raw(host,'/live/plan',{match,round:1,plan:pass,...stale}),refused);
  const classic=duel(starterDeck,'duel');
  assert.equal(classic.views[0].bridges,undefined);
  for (let r=1;r<=6;r++) classic.resolve();
  assert.equal(classic.views[1].outcome,0);
});

test('one secret overtime deal waits for readiness, end on the first lead then rematch',()=>{
  const {host,guest,views,poll,resolve,match}=duel();
  const initial=battle.priority(views[0]);
  for (let round=1;round<6;round++) resolve();
  const sixth=battle.priority(views[0]);
  const shown=resolve();
  assert.deepEqual(battle.priority(views[0]),initial);
  assert.notDeepEqual(initial,sixth);
  assert(!shown[0].result);
  for (const [index,view] of views.entries()) {
    assert.deepEqual([view.round,view.rounds,view.overtime,view.outcome],[7,9,true,null]);
    assert.deepEqual(view.traits,[]);
    const [mine,enemy]=view.sides;
    for (const side of view.sides) {
      assert.deepEqual([side.hand.length,side.deck.length,side.energy,side.wakes,side.call],[4,8,6,1,null]);
      assert.deepEqual(side.board,[[],[],[]]);
      assert.deepEqual(side.gifts,[]);
    }
    assert(mine.hand.every(id=>(index?away:starterDeck).includes(id)));
    assert([...mine.deck,...enemy.hand,...enemy.deck].every(value=>value.hidden));
    assert.deepEqual(battle.roundStakes(view),{worth:1,ceiling:3});
    assert.deepEqual(poll(index?guest:host,{have:6}).decided,shown[index]);
  }
  assert.equal(poll(host,{ready:7}).left,null);
  assert.equal(poll(guest,{ready:6}).left,null);
  assert.equal(raw(host,'/live/plan',{match,round:1,plan:pass})[0],409);
  assert(Math.abs(poll(guest,{ready:7}).left-ROUND_MS)<100);
  const restored=poll(host,{view:true}).state;
  assert.deepEqual(restored.sides,views[0].sides);
  assert.deepEqual(restored.history.map(r=>r.round),[1,2,3,4,5,6]);
  const final=resolve(play(views[0].sides[0].hand[0],1));
  assert.deepEqual(views.map(view=>view.outcome),[1,-1]);
  for (const move of final) assert(move.result.friendly && move.result.change===0);
  assert.equal(raw(host,'/live/plan',{match,round:7,plan:pass})[0],409);
  assert.deepEqual(poll(host,{have:7}).decided.result,final[0].result);
  assert.equal(raw(guest,'/live/replay',{match,bridgeVersion:0})[0],409);
  assert(post(guest,'/live/replay',{match}).waiting);
  const again=post(host,'/live/replay',{match});
  assert.notEqual(again.match,match);
  assert(again.state.bridges && !again.state.overtime && again.state.round===1);
});

test('deadline passes both sides once, draws one at a time and allows a true draw',()=>{
  const {host,guest,poll,views,resolve}=duel();
  for (let round=1;round<=6;round++) resolve();
  poll(host,{ready:7});
  poll(guest,{ready:7});
  clock.shift += ROUND_MS + GRACE_MS + 5;
  for (const [i,user] of [host,guest].entries()) {
    const {mine,next}=poll(user,{have:7}).decided;
    assert.deepEqual(mine,pass);
    views[i]=next;
    assert.deepEqual([next.round,next.sides[0].energy,next.sides[0].hand.length],[8,7,5]);
  }
  resolve();
  assert.deepEqual([views[0].round,views[0].sides[0].energy,views[0].sides[0].hand.length],[9,7,6]);
  resolve();
  assert(views.every(v=>v.powerTiebreak && v.outcome===0));
  assert.equal(poll(guest,{view:true}).state.history.length,9);
});

test('forget pending returns, Gifts and Calls, then break a final bridge tie using Power',()=>{
  let state=battle.createMatch(0,{bridges:true,deck:starterDeck,foe:starterDeck});
  for (let turn=1;turn<=6;turn++) state=battle.resolveRound(state,[pass,pass],false).state;
  Object.assign(state.sides[0],{returning:[{id:'lunessa',lane:1}],peek:'pipple',discount:'cindrel',gifts:['crowned'],call:'crest',crest:0});
  state=battle.openOvertime(state,[starterDeck,starterDeck],()=>0.999);
  for (const name of ['returning','peek','discount','crest']) assert(!Object.hasOwn(state.sides[0],name));
  for (let turn=7;turn<=8;turn++) state=battle.resolveRound(state,[pass,pass],false).state;
  const final=battle.resolveRound(state,[play('askefroe',0),play('pipple',2)]).state;
  assert.equal(final.outcome,1);
  assert.equal(final.powerTiebreak,true);
  assert.deepEqual(final.history.at(-1).scored,[1,1]);
  assert.throws(()=>battle.openOvertime(final,[starterDeck,starterDeck],Math.random));
});

test('protect the peek and discount, disclose only actual plays and swaps',t=>{
  // Deterministic host order. Plans, validation and projections use the actual service.
  const create=battle.createMatch;
  t.mock.method(battle,'createMatch',(first,opts)=>create(first,{...opts,order:opts.deck,traits:[]}));
  const deck=['flarrow','halowl','swashle','gloamer','askefroe','kazrith','mossum','pipple','skifer','rillik','ombi','bulo'];
  const {host,guest,match,poll,views,resolve}=duel(deck);
  resolve(play('flarrow',0));
  const [ours,theirs]=resolve(play('halowl',1));
  assert.equal(ours.next.sides[0].discount,'kazrith');
  assert(ours.draws.includes('kazrith'));
  assert(!JSON.stringify(theirs).includes('kazrith'));
  assert(!JSON.stringify(poll(guest,{view:true})).includes('kazrith'));
  assert.equal(resolve(play('kazrith',2))[1].discount,'kazrith');
  assert.equal(raw(host,'/live/plan',{match,round:4,plan:play('swashle',0,2)})[0],400);
  resolve(play('swashle',0,1));
  assert.deepEqual(views[1].sides[1].board.map(lane=>lane[0]?.id),['halowl','flarrow','kazrith']);
  resolve(play('gloamer',1));
  assert(views[1].sides[0].hand.includes(views[0].sides[0].peek));
  assert.equal(views[1].sides[0].seen,true);
  assert.equal(views[1].sides[1].peek,undefined);
  assert.equal(poll(host,{view:true}).state.sides[0].peek,views[0].sides[0].peek);
  assert(!JSON.stringify(poll(guest,{view:true})).includes('"peek"'));
});
