// Fixed, opt-in interactions only. A dedicated disposable DB lets the tests check non-persistence too.
import assert from 'node:assert/strict';
import test, { after } from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const dir = mkdtempSync(join(tmpdir(), 'animyth-friends-'));
process.env.RIVAL_DB = join(dir,'local.sqlite');
process.env.RIVAL_MAIL = 'off';
const {handle, clock} = await import('./tools/rival-server.mjs');
const db = new DatabaseSync(process.env.RIVAL_DB,{readOnly:true});
after(()=>{db.close();rmSync(dir,{recursive:true});});
const {starterDeck:deck,playable,cards}=globalThis.Animyth;
const [outside,missing]=playable.filter(id=>!deck.includes(id));
const pass={plays:[],wake:null};
let ip=1;
function send(path,user,body={},expected=200) {
  const [status,data]=handle('POST',path,body,{headers:{authorization:user?'Bearer '+user.id+'.'+user.secret:'','x-forwarded-for':'test-'+ip++},socket:{}});
  assert.equal(status,expected,path+' '+(data?.error??''));
  return data;
}
function account(hidden=false) {
  const user=send('/account');
  send('/collection',user,{cards:Object.fromEntries([...deck,outside].map(id=>[id,{copies:1,finish:id===outside?'foil':'standard'}]))});
  send('/deck',user,{deck,build:[],realm:'ember',name:[3,7],hidden,portrait:'tan-braids-brown-ember-rillik'});
  return user;
}
const v2={roomProtocol:2};
const on={celebrate:true};
function enter(a,b,shareA=on,shareB=on,mode='duel'){
  const {room:code}=send('/live/room',a,{...v2,mode,realm:'grove'});
  const guest=send('/live/enter',b,{...v2,code});
  const host=send('/live/poll',a,{room:code});
  const ready=(u,n,what)=>send('/live/room-ready',u,{...v2,code,revision:n.revision,role:n.role,accept:true,...what});
  const half=ready(a,host,shareA);
  assert(!half.match && !half.mascot && !half.celebration);
  const guestView=send('/live/poll',b,{room:code});
  assert(!guestView.mascot && !Object.hasOwn(guestView,'myMascot'));
  if (shareA.mascot===outside) assert.equal(send('/live/poll',a,{room:code}).myMascot,outside);
  const theirs=ready(b,guest,shareB);
  const ours=send('/live/poll',a,{view:true});
  assert(ours.match && ours.match===theirs.match);
  return {a,b,ours,theirs,match:ours.match};
}
function turn({a,b,match},round,left=pass,right=pass) {
  const first=send('/live/plan',a,{match,round,plan:left});
  assert(!first.decided && !first.celebration);
  const second=send('/live/plan',b,{match,round,plan:right});
  assert(second.decided);
  return [send('/live/poll',a,{match,have:round}),second];
}
const offer=(mascot)=>({...on,mascot,finish:'premium',edition:'founder',serial:1,bond:99999,caption:'free text',picture:'untrusted'});
const star=(user,match,status=200)=>send('/live/emote',user,{match,star:true,caption:'ignored'},status);
const read=(user,match,status=200)=>send('/live/poll',user,{match,celebration:true},status);
const record=match=>db.prepare('select data from live where id=?').get(match).data;

test('a guest sees only an opted-in, held legend and its collection finish, even outside the deck',()=>{
  const {theirs,ours,match}=enter(account(),account(),offer(outside),offer(missing));
  assert.deepEqual(theirs.celebration,{mascot:{id:outside,finish:'foil'}});
  assert.deepEqual(ours.celebration,{mascot:null});
  assert(!deck.includes(outside));
  assert(theirs.state.sides[1].hand.every(c=>c.hidden));
  assert.doesNotMatch(record(match),/celebration|mascot|free text|untrusted/);
});
test('a skipped, disabled, old or hidden peer prevents both players from exchanging stars and mascots',()=>{
  for(const [hidden,setting] of [[false,{}],[false,{celebrate:false}],[true,on],[false,{celebrate:1}]]){
    const game=enter(account(),account(hidden),offer(outside),setting);
    assert(!game.ours.celebration && !game.theirs.celebration);
    for(let n=1;n<=6;n++) turn(game,n);
    star(game.a,game.match,404);
    read(game.b,game.match,404);
  }
  for(const bad of [{id:outside}, ['ombi'], '__proto__', 'constructor', '<svg>', missing]) {
    const game=enter(account(),account(),offer(bad));
    assert.deepEqual(game.theirs.celebration,{mascot:null});
  }
});
test('the same resolved clash on both screens uses real damage after guard and overkill, only one star each',()=>{
  const game=enter(account(),account(),offer('ombi'),offer('mossum'));
  const {match,a,b}=game;
  star(a,match,404); read(a,match,404);
  const plan=view=>({plays:[{id:view.hand.find(id=>cards[id].cost<=view.energy),lane:1}],wake:null});
  const cardsPlayed=[game.ours,game.theirs].map(x=>plan(x.state.sides[0]));
  turn(game,1,...cardsPlayed);
  const views=[a,b].map(user=>send('/live/poll',user,{match,view:true}));
  for (const [side,reply] of views.entries()) {
    assert.deepEqual(reply.ownedPlays,[cardsPlayed[side].plays[0].id]);
    const [revealed]=reply.state.history;
    assert.equal(reply.state.history.length,1);
    assert.equal(revealed.events.find(e=>e.type==='play' && e.side===0).id,reply.ownedPlays[0]);
    assert.deepEqual(revealed.events.find(e=>e.type==='hit').ids,[reply.ownedPlays[0],views[1-side].ownedPlays[0]]);
    assert.deepEqual(revealed.scored,[...views[1-side].state.history[0].scored].reverse());
    assert.equal(revealed.lanes[1].winner,0-views[1-side].state.history[0].lanes[1].winner);
    assert.doesNotMatch(JSON.stringify(revealed),/hand|deck|secret|plans|owner|copies/);
    assert(reply.state.sides[1].hand.every(c=>c.hidden));
  }
  let result;
  for(let n=2;n<=6;n++) result=turn(game,n);
  const moment=result[0].celebration.moment;
  assert.deepEqual(result[1].celebration.moment,moment);
  assert.deepEqual([...moment.ids].sort(),cardsPlayed.map(p=>p.plays[0].id).sort());
  assert(['last-heart','clash'].includes(moment.kind));
  const history=JSON.parse(record(match)).state.history;
  const hit=history[moment.round-1].events.find(e=>e.type==='hit' && e.lane===moment.lane);
  const losses=hit.damage.map((d,i)=>Math.min(d,hit.lifeBefore[i]-Number(!!hit.guarded?.[i])));
  if(moment.kind==='last-heart') assert(losses.some((d,i)=>hit.lifeBefore[i]-d===1 && d>0));
  else assert.equal(moment.points,Math.max(...losses));
  assert.equal(read(a,match).celebration.sent,false);
  assert.deepEqual(star(a,match),{sent:true});
  assert.deepEqual(star(a,match),{sent:true});
  const celebration=read(b,match).celebration;
  assert(celebration.received && !celebration.sent && !celebration.again);
  assert(!JSON.stringify(celebration).includes('ignored'));
  star(account(),match,404); star(b,'not-their-match',404);
  star(b,match);
  assert(read(a,match).celebration.received);
  send('/live/replay',b,{...v2,match,...on});
  assert(read(a,match).celebration.again);
  const second=send('/live/replay',a,{...v2,match,...on});
  assert(second.match && second.match!==match);
  assert.deepEqual(second.celebration,{mascot:null});
  star(a,match,404); read(b,match,404);
  assert.doesNotMatch(record(match),/mascot|celebration|stars|ignored/);
  for(const user of [a,b]) assert.equal(send('/me',user).me.matches,0);
});
test('a loan mascot gets a round and a lane only after both players reveal the card',()=>{
  const a=account(), b=account();
  const {room:code}=send('/live/room',a,{...v2,mode:'coop',realm:'grove'});
  const guest=send('/live/enter',b,{...v2,code}), host=send('/live/poll',a,{room:code});
  const offerCard=host.loans[host.role].slice(0,4).find(c=>c.cost<=2);
  assert(offerCard);
  send('/collection',a,{cards:{[offerCard.id]:{copies:1,finish:'premium'}}});
  const ready=(p,n,choice)=>send('/live/room-ready',p,{...v2,code,revision:n.revision,role:n.role,accept:true,...choice});
  ready(a,host,offer(offerCard.id));
  const {match,celebration}=ready(b,guest,on);
  assert.deepEqual(celebration.mascot,{id:offerCard.id,finish:'standard'});
  const [ours,theirs]=turn({a,b,match},1,{plays:[{id:offerCard.id,lane:0}],wake:null});
  assert.deepEqual(theirs.celebration.mascot.played,{round:1,lane:0});
  assert(!ours.celebration.mascot);
  assert.deepEqual(send('/live/poll',a,{match,view:true}).ownedPlays,[offerCard.id]);
  assert.deepEqual(send('/live/poll',b,{match,view:true}).ownedPlays,[]);
  for(let n=2;n<=6;n++)turn({a,b,match},n);
  assert(read(b,match).celebration.here);
  clock.shift+=91_000;
  star(b,match,404);
  assert(read(a,match).celebration.ended);
});
test('public games never share, and no reaction is invented for a computer substitute',()=>{
  const a=account(),b=account();
  send('/live/join',a,offer(outside));
  const open=send('/live/join',b,offer(outside));
  assert(!open.celebration);
  const game=enter(account(),account(),offer(outside),offer(outside));
  send('/live/leave',game.b,{match:game.match});
  for(let n=1;n<=6;n++) send('/live/plan',game.a,{match:game.match,round:n,plan:pass});
  star(game.a,game.match,404);
  read(game.a,game.match,404);
});
test('a hidden name and look stay private in duels, team rooms and after changing settings',()=>{
  for (const mode of ['duel','coop']) {
    const peer=answer=>answer.coop?.mate ?? answer.rival;
    const game=enter(account(),account(true),on,on,mode);
    assert.equal(peer(game.ours).name,null);
    assert.equal(peer(game.ours).look,null);
    assert.deepEqual(peer(game.theirs).name,[3,7]);
    send('/hide',game.a,{hidden:true});
    const reply=send('/live/poll',game.b,{match:game.match,view:true});
    assert.equal(peer(reply).name,null);
    assert.equal(peer(reply).look,null);
    const stale=send('/deck',game.a,{name:[3,7],realm:'ember',build:[],deck,hidden:false});
    assert.equal(stale.me.hidden,true);
    assert.equal(send('/hide',game.a,{hidden:false}).hidden,false);
  }
});
test('a returning player sees only completed rounds, even when their first plan is locked',()=>{
  const game=enter(account(),account());
  const {a,b,match}=game;
  const mine=game.ours.state.sides[0], id=mine.hand.find(id=>cards[id].cost<=mine.energy);
  const plan={plays:[{id,lane:1}],wake:null};
  send('/live/plan',a,{match,plan,round:1});
  for (const user of [a,b]) {
    const view=send('/live/poll',user,{match,view:true});
    assert.deepEqual(view.state.history,[]);
    assert(!view.ownedPlays && !view.decided && !view.plan);
    assert.equal(view.locked[0],user===a);
  }
  send('/live/plan',b,{match,plan:pass,round:1});
  assert.deepEqual(send('/live/poll',a,{match,have:1,restore:true}).decided.mine,plan);
});
