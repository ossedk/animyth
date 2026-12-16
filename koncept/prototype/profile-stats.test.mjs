import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {mkdtempSync, rmSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {profileReader, profileStats} from './tools/profile-stats.mjs';

const day = 86_400_000, today = Date.UTC(2026, 11, 16), at = today + day / 2;
const play = (side,owner) => ({type:'play',side,owner,id:'secret-card'});
function setup(t, file = ':memory:') {
  const db = new DatabaseSync(file);
  t.after(() => db.close());
  db.exec(`
    PRAGMA journal_mode=WAL;
    CREATE TABLE players(id TEXT PRIMARY KEY, created INTEGER, matches INTEGER);
    CREATE TABLE live(a TEXT, b TEXT, started INTEGER, pairing TEXT, data TEXT);
    CREATE TABLE matches(player TEXT, started INTEGER, state TEXT);
    CREATE INDEX matches_player ON matches(player, started);
    CREATE TABLE live_ai(id TEXT PRIMARY KEY, matches INTEGER);
    INSERT INTO live_ai VALUES ('computer-opponent', 100);
  `);
  const player = (id, created, matches = 0) => db.prepare('INSERT INTO players VALUES(?,?,?)').run(id,created,matches);
  const live = (a,b,events,options={},start=today) => db.prepare('INSERT INTO live VALUES(?,?,?,?,?)').run(
    a,b,start,options.ai ? 'ai' : options.coop ? 'private' : 'public',
    JSON.stringify({state:{history:[{events}]},bot:[false,false],...options}));
  const deck = (player,started,...events) => db.prepare('INSERT INTO matches VALUES(?,?,?)')
    .run(player, started, JSON.stringify({history:[{events}],overtime:true}));
  return {db,player,deck,live};
}

test('creation windows are cumulative, UTC, independent of the admin sample and free of identifiers', t => {
  const {db,player} = setup(t);
  for (let i=0;i<1001;i++) player('profile-'+i,today,0);
  player('one',at,1);
  player('two',today-1,2);
  player('three',today-6*day,3);
  player('nine',today-6*day-1,9);
  player('ten',today-29*day,10);
  player('eleven',today-29*day-1,11);
  player('future',at+1,99);
  const stats = profileStats(db,at);
  assert.deepEqual(stats.all,{created:1007,one:6,two:5,three:4,ten:2});
  assert.deepEqual(stats.cohorts[1],{since:today,created:1002,one:1,two:0,three:0,ten:0});
  assert.deepEqual(stats.cohorts[7],{since:today-6*day,created:1004,one:3,two:2,three:1,ten:0});
  assert.deepEqual(stats.cohorts[30],{since:today-29*day,created:1006,one:5,two:4,three:3,ten:1});
  assert.equal(stats.today.active,0);
  assert.ok(!JSON.stringify(stats).includes('profile-'));
});

test('one distinct human per period across Live and rival decks, excluding spectators, bot seats, takeovers and passes', t => {
  const {db,player,deck,live} = setup(t);
  for (const id of ['one','teammate','taken','pass','yesterday']) player(id,today-3*day);
  player('new',today);
  live('one','new',[play(0),play(1)]);
  live('one','taken',[play(0),play(1)],{bot:[false,true]});
  live('pass','teammate',[play(0,1),play(1)],{coop:{realm:'tide'}});
  live('pass','computer-opponent',[play(1)],{ai:'computer-opponent'});
  live('pass','gone',[play(1)]);
  live('yesterday','pass',[play(0)],{},today-1);
  deck('one',today,play(0));
  deck('one',today+100,play(0));
  deck('one',today+200,play(1));
  deck('pass',today+300,play(1));
  deck('yesterday',today-1,play(0));
  const stats = profileStats(db,at);
  assert.deepEqual(stats.today,{since:today,active:3,newActive:1,existingActive:2,live:3,deck:1});
  assert.deepEqual(stats.deckPeriods[7],{since:today-6*day,active:2,newActive:2,existingActive:0});
  assert.ok(!JSON.stringify(stats).includes('secret-card'));
  db.exec("DELETE FROM players WHERE id='one'");
  assert.deepEqual(profileStats(db,at).today,{since:today,active:2,newActive:1,existingActive:1,live:2,deck:0});
});

test('deck games use the most recent confirmed play and keep period definitions separate', t => {
  const {db,player,deck} = setup(t);
  for (const id of ['recent','earlier','last','expired']) player(id,today-40*day);
  player('window',today-10*day);
  deck('recent',today-3*day,play(0)); deck('recent',today,play(0));
  deck('earlier',today-6*day,play(0)); deck('earlier',today);
  deck('window',today-6*day,play(0));
  deck('last',today-29*day,play(0));
  deck('expired',today-29*day-1,play(0));
  const {deckPeriods} = profileStats(db,at);
  assert.deepEqual(deckPeriods[1],{since:today,active:1,newActive:0,existingActive:1});
  assert.deepEqual(deckPeriods[7],{since:today-6*day,active:3,newActive:0,existingActive:3});
  assert.deepEqual(deckPeriods[30],{since:today-29*day,active:4,newActive:1,existingActive:3});
});

test('SQLite file uses a shared read-only worker, no analytics tables, and bounds missing and slow reports', async t => {
  const dir = mkdtempSync(join(tmpdir(),'animyth-profile-stats-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const file = join(dir,'test.sqlite'), absent = join(dir,'missing.sqlite');
  const {db,player,deck,live} = setup(t,file);
  player('mine',today,2);
  deck('mine',today,play(0));
  live('mine','computer-opponent',[play(0),play(1)],{ai:'computer-opponent'});
  const before = db.prepare('PRAGMA data_version').get();
  const read = profileReader(file);
  const report = read(at);
  assert.equal(read(at),report);
  assert.deepEqual(await report,profileStats(db,at));
  assert.deepEqual(db.prepare('PRAGMA data_version').get(),before);
  assert.equal(await profileReader(absent)(at),null);
  assert.equal(existsSync(absent),false);
  assert.equal(await profileReader(file,0)(at),null);
});

test('actual authenticated game counts only resolved human cards, including a pass-only player in ranked results only', async t => {
  process.env.RIVAL_DB=':memory:';
  process.env.RIVAL_ADMIN_KEY='check-profile-stats';
  t.mock.timers.enable({apis:['Date'],now:at});
  const {handle}=await import('./tools/rival-server.mjs');
  const send = (path, fields={}, authorization='') => handle('POST',path,fields,{headers:{authorization},socket:{remoteAddress:'local'}});
  const admin = () => send('/admin/stats',{},'Admin check-profile-stats')[1].profileStats;
  assert.equal(send('/admin/stats')[0],401);
  const {cards,playable}=globalThis.Animyth;
  const deck=playable.filter(id=>cards[id].cost===1).slice(0,12);
  const make = () => {
    const [status,{id,secret}]=send('/account');
    assert.equal(status,200);
    const post = (path,fields) => {
      const [code,result]=send(path,fields,'Bearer '+id+'.'+secret);
      assert.equal(code,200,path);
      return result;
    };
    post('/collection',{cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))});
    post('/deck',{deck,realm:'ember',name:[1,2],build:[],call:null});
    return post;
  };
  const first=make(), second=make();
  first('/live/join',{visible:true});
  const {match}=second('/live/join',{visible:true});
  const id=first('/live/poll',{visible:true,view:true}).state.sides[0].hand[0];
  first('/live/plan',{match,round:1,plan:{plays:[{id,lane:1}]}});
  assert.equal(admin().today.active,0);
  second('/live/plan',{match,round:1,plan:{plays:[]}});
  assert.equal(admin().today.active,1);
  for (let round=2;round<=6;round++) {
    for (const post of [first,second]) post('/live/plan',{match,round,plan:{plays:[]}});
  }
  assert.deepEqual(admin().all,{created:2,one:2,two:0,three:0,ten:0});
  const next=first('/match',{});
  first('/round',{match:next.match,plan:{plays:[{id:next.state.sides[0].hand[0],lane:1}]}});
  assert.deepEqual(admin().today,{since:today,active:1,newActive:1,existingActive:0,live:1,deck:1});
});
