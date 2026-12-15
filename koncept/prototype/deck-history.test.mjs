// A disposable pre-migration history, both scoring paths, and an outfit-free chapter.
import assert from 'node:assert/strict';
import test, { after } from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const dir = mkdtempSync(join(tmpdir(), 'animyth-history-'));
process.env.RIVAL_DB = join(dir, 'test.sqlite');
process.env.RIVAL_MAIL = 'off';
const {handle, clock} = await import('./tools/rival-server.mjs');
const db = new DatabaseSync(process.env.RIVAL_DB);
after(() => { db.close(); rmSync(dir, {recursive:true}); });
const {starterDeck:A, playable, cards} = globalThis.Animyth;
const B=playable.filter(id=>!A.includes(id)).slice(0,12);
const pass={plays:[],wake:null};
const setDate = value => { clock.shift=Date.parse(value)-Date.now(); };
let seq=0;
function post(path, user, body={}) {
  const [status,data]=handle('POST',path,body,{headers:{authorization:user?'Bearer '+user.id+'.'+user.secret:'','x-forwarded-for':'test-'+seq++}, socket:{}});
  assert.equal(status,200,path+' '+JSON.stringify(data?.error));
  return data;
}
function equip(user,deck) {
  return post('/deck',user,{deck,build:[],call:null,realm:'ember',name:[3,7],portrait:'tan-braids-brown-ember-rillik'}).me;
}
function account() {
  const user=post('/account');
  post('/collection',user,{cards:Object.fromEntries([...A,...B].map(id=>[id,{copies:1,finish:'standard'}]))});
  equip(user,A);
  return user;
}
function finish(user,match=post('/match',user).match) {
  for(let i=0;i<6;i++) {
    const data=post('/round',user,{match,plan:pass});
    if(data.result) return data.result;
  }
  assert.fail('Match did not finish in six rounds');
}
const key=ids=>[...ids].sort().join('.');
const entry=deck=>post('/public/decks').decks.find(d=>key(d.cards)===key(deck));
test('deck versions use the starting twelve in both scoring paths, and preserve unknown history',()=>{
  setDate('2026-12-14T12:00Z');
  const user=account();
  db.prepare('update players set matches=10, wins=7 where id=?').run(user.id);
  for(let i=0;i<3;i++) finish(user);
  const a=entry(A);
  assert.equal(a.matches,3);
  assert.deepEqual(equip(user,B).earlierRecord,{matches:10,wins:7});
  assert.equal(entry(B).matches,0);
  assert.equal(entry(B).wins,0);
  assert.equal(equip(user,[...A].reverse()).deckRecord.matches,3);
  const {match}=post('/match',user);
  equip(user,B);
  const done=finish(user,match);
  assert.equal(done.me.deckRecord.matches,0);
  assert.equal(equip(user,A).deckRecord.matches,4);
  const guest=account();
  // Four passes in a row can move the host outside the immediate rating band.
  db.prepare('update players set rating=(select rating from players where id=?) where id=?').run(user.id,guest.id);
  post('/live/join',user);
  const live=post('/live/join',guest);
  assert(live.match);
  equip(user,B);
  for(let round=1;round<=6;round++) {
    post('/live/plan',user,{match:live.match,round,plan:pass});
    if(post('/live/plan',guest,{match:live.match,round,plan:pass}).over) break;
  }
  assert.equal(post('/me',user).me.deckRecord.matches,0);
  assert.equal(post('/me',guest).me.deckRecord.matches,1);
  assert.equal(equip(user,A).deckRecord.matches,5);
  assert.equal(entry(A).matches,6);
  assert.equal(post('/me',user).me.matches,15);
  post('/forget',user);
  assert.equal(entry(A).matches,1, 'cached public records drop a forgotten account immediately');
  assert.equal(db.prepare('select count(*) n from deck_scores where player=?').get(user.id).n,0);
});
test('website season cache stops at the UTC chapter boundary',()=>{
  setDate('2027-03-28T23:59:55Z');
  assert.equal(post('/public/season').chapterOutfit,'stormfeather');
  setDate('2027-03-29T00:00:01Z');
  const current=post('/public/season');
  assert.equal(current.chapter,3);
  assert.equal(current.chapterOutfit,null);
});
test('chapter III without an outfit retains previous outfits and earns only real foil tiers',()=>{
  for(const [points,tier] of [[0,'rare'],[700,'epic'],[1300,'legendary']]) {
    setDate('2027-03-29T12:00Z');
    const user=account();
    db.prepare('update players set points=? where id=?').run(points,user.id);
    for(const week of ['2026-12-07','2026-12-14','2026-12-21']) {
      db.prepare("insert into prizes (player,kind,chapter,week,league,made) values (?,'piece',1,?,0,?)").run(user.id,week,Date.parse(week));
    }
    const before=post('/me',user).me;
    assert.equal(before.chapter,3);
    assert.deepEqual(before.outfits,['wavecrest']);
    assert.equal(before.chapterOutfit,null);
    assert.equal(before.projectedRarity,tier);
    assert.equal(before.pickRarity,null);
    post('/pick',user,{chapter:1,id:before.pick.options[0]});
    let last;
    for(let i=0;i<3;i++) last=finish(user);
    assert.equal(last.weekDone,true);
    assert.equal(last.prize,null);
    assert.equal(last.me.pickRarity,tier);
    assert.deepEqual(last.me.pieces,[]);
    assert.deepEqual(last.me.outfits,['wavecrest']);
    setDate('2027-05-24T12:00Z');
    const {pick}=post('/me',user).me;
    assert.equal(pick.chapter,3);
    assert.equal(new Set(pick.options).size,3);
    assert(pick.options.every(id=>cards[id].rarity===tier));
    assert.deepEqual(post('/pick',user,{chapter:3,id:pick.options[0]}).card,{id:pick.options[0],finish:'foil'});
  }
});
