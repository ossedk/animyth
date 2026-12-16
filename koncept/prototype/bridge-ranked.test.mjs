import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {createOpponents} from './tools/live-opponents.mjs';

const directory=mkdtempSync(join(tmpdir(),'animyth-ranked-'));
process.env.RIVAL_DB=join(directory,'test.sqlite');
process.env.RIVAL_AI_LIMIT='100';
const {handle,clock}=await import('./tools/rival-server.mjs');
const db=new DatabaseSync(process.env.RIVAL_DB);
after(()=>{db.close();rmSync(directory,{recursive:true,force:true});});
const {battle,starterDeck}=globalThis.Animyth;
const pass={plays:[],wake:null};
const legacy={bridgeVersion:undefined};
let seq=0;
function post(player,path,body={},expected=200) {
  const [status,data]=handle('POST',path,{aiVersion:1,roomProtocol:2,bridgeVersion:1,...body},
    {headers:{authorization:player?'Bearer '+player.id+'.'+player.secret:'','x-forwarded-for':'rank-'+seq++},socket:{}});
  assert.equal(status,expected,path+' '+(data.error??''));
  return data;
}
function make(){
  const p=post(null,'/account');
  post(p,'/collection',{cards:Object.fromEntries(starterDeck.map(id=>[id,{copies:1,finish:'standard'}]))});
  post(p,'/deck',{deck:starterDeck,build:[],realm:'ember',call:null,name:[3,7],portrait:'tan-braids-brown-ember-rillik'});
  p.code=post(p,'/friends').code;
  return p;
}
function paired(first={},second={},friends=false) {
  const a=make(),b=make();
  if (friends) {
    post(a,'/friend/add',{code:b.code});post(b,'/friend/add',{code:a.code});
  }
  assert(post(a,'/live/join',{...first,friend:friends?b.code:null}).waiting);
  if (!friends) clock.shift+=5000;
  const seat=post(b,'/live/join',{...second,friend:friends?a.code:null});
  const match=seat.match;
  assert(match && !seat.rival.ai);
  const poll=(p,more={})=>post(p,'/live/poll',{match,view:true,...more});
  assert.equal(poll(a,first).match,match);
  const play=(p,round,plan=pass,status=200)=>post(p,'/live/plan',{match,round,plan},status);
  return {a,b,match,poll,play};
}

test('match the waiting person even with different versions, never switch a deal on reconnect',()=>{
  for (const [left,right] of [[legacy,{}],[{},legacy],[legacy,legacy]]) {
    const {a,b,poll,play}=paired(left,right);
    assert(!poll(a).state.bridges && !poll(b).state.bridges);
    for(let n=1;n<=6;n++) { play(a,n);play(b,n); }
    assert.equal(poll(a).state.outcome,0);
    assert.equal(poll(b).state.round,6);
  }
});

test('direct friends get new abilities and overtime without affecting either league',()=>{
  const {a,b,poll,play,match}=paired({},{},true);
  assert(poll(a).friendly && poll(b).state.bridges);
  for(let n=1;n<=9;n++) { play(a,n);play(b,n); }
  assert.equal(poll(a).state.outcome,0);
  for (const p of [a,b]) assert.equal(post(p,'/me').me.matches,0);
  assert(post(b,'/live/replay',{match}).waiting);
  const again=post(a,'/live/replay',{match});
  assert(again.friendly && again.state.bridges && !again.state.overtime);
});

test('public overtime survives a rolled back standings write. Delayed requests cannot deal or score twice',()=>{
  const {a,b,match,poll,play}=paired();
  assert(poll(a).state.bridges && !poll(a).friendly);
  assert.equal(post(a,'/live/poll',{match,...legacy},409).error,'room-version');
  for(let n=1;n<=6;n++) { play(a,n);play(b,n); }
  for(const p of [a,b]){
    const view=poll(p).state, [mine,theirs]=view.sides;
    assert.equal(view.round,7);
    assert(view.overtime && mine.hand.length===4 && mine.hand.every(id=>starterDeck.includes(id)));
    assert([...theirs.hand,...mine.deck,...theirs.deck].every(c=>c.hidden));
    assert.deepEqual(poll(p).state.sides[0].hand,mine.hand);
    assert.equal(post(p,'/me').me.matches,0);
    play(p,6,pass,409);
  }
  const id=poll(a).state.sides[0].hand[0];
  play(a,7,{plays:[{id,lane:1,destination:0}]},400);
  play(a,7,{plays:[{id,lane:1}]});
  db.exec("create trigger fail_score before update of done on live when new.done=1 begin select raise(abort,'test rollback'); end;");
  assert.throws(()=>play(b,7),/test rollback/);
  for(const p of [a,b]) assert.equal(db.prepare('select matches from players where id=?').get(p.id).matches,0);
  db.exec('drop trigger fail_score');
  assert.equal(poll(a).state.outcome,1);
  assert.equal(poll(b).state.outcome,-1);
  for(const p of [a,b]){
    play(p,7,pass,409);
    assert(poll(p).over);
    const {me}=post(p,'/me');
    assert.equal(me.matches,1);
    assert.equal(me.deckRecord.matches,1);
  }
});

test('every live opponent can play a full bridge match and an overtime deal using only visible cards',()=>{
  const seeded=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const {roster,plan}=createOpponents({...globalThis.Animyth,seeded});
  for(const [index,p] of roster.entries()){
    const q=roster[(index+31)%roster.length], random=seeded(index*811+42);
    const decks=[p.deck,q.deck];
    const start=battle.createMatch(index,{bridges:true,deck:p.deck,foe:q.deck,gifts:[p.build,q.build],
      calls:[p.call,q.call],realms:[p.realm,q.realm],keeper:1,random});
    let view=start,tie=start;
    for(let round=1;round<=6;round++){
      const choices=[p,q].map((r,side)=>plan(view,side,r));
      view=battle.resolveRound(view,choices,false).state;
      tie=battle.resolveRound(tie,[pass,pass],false).state;
    }
    assert.notEqual(view.outcome,null);
    view=battle.openOvertime(tie,decks,random);
    for(let round=7;round<=9 && view.outcome===null;round++){
      const choices=[p,q].map((r,side)=>{
        const publicView=structuredClone(view);
        for(const s of publicView.sides) Object.defineProperty(s,'deck',{get(){assert.fail('future deck');}});
        for(const key of ['hand','discount','peek']) Object.defineProperty(publicView.sides[1-side],key,{get(){assert.fail('private hand');}});
        return plan(publicView,side,r);
      });
      view=battle.resolveRound(view,choices,false).state;
    }
    assert.notEqual(view.outcome,null);
  }
});
