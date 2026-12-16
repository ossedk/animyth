import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {DatabaseSync} from 'node:sqlite';
import {activity} from './tools/activity.mjs';
import './cards.js';

test('only allowlisted documents, sources and assets are mirrored into UTC totals',()=>{
  let t=Date.parse('2026-01-03T23:59:58Z');
  const db=new DatabaseSync(':memory:');
  const a=activity(db,()=>t,globalThis.Animyth.cards);
  const get=(site,path,source='')=>a.page({'x-count-site':site,'x-count-path':path,'x-count-from':source,
    referer:'https://test.example/?secret','user-agent':'custom device','x-real-ip':'127.0.0.4'});
  assert.equal(get('site','/index.html','x'),true);
  assert.equal(get('game','/','site'),true);
  assert.equal(get('game','/index.html','site'),true);
  assert.equal(get('game','/arena.bundle.js'),true);
  assert.equal(get('game','/assets/askebroen-tripo.glb'),true);
  assert.equal(get('site','/legends/leviarch/index.html','secret'),true);
  for(const path of ['/tools/','/admin/index.html','/legends/constructor/','/?secret','/unpublished/'])assert.equal(get('site',path),false);
  assert.equal(get('site','/arena.bundle.js'),false);
  assert.equal(get('game','/parents/'),false);
  assert.equal(a.playtest({events:['solo_start','campaign_tide_8_start']}),0);
  assert.equal(a.playtest({events:['story'],user:'secret'}),0);
  assert.equal(a.playtest({events:['solo_start','campaign_tide_1_start']}),2);
  assert.equal(a.playtest({events:['page_home']}),0);
  const now=a.report({});
  const keys=Object.fromEntries(now.hourly.map(r=>[r.key,r.n]));
  assert.deepEqual(keys,{page_home:1,source_x:1,page_legend_leviarch:1,open:2,play:2,ready:1,arena:1,solo_start:1,campaign_tide_1_start:1});
  assert.ok(!/secret|custom device|127\.0/.test(JSON.stringify(now)));
  t+=3000;
  get('site','/');
  assert.deepEqual(a.report({}).hourly.filter(r=>r.key==='page_home').map(r=>r.hour),['2026-01-03T23','2026-01-04T00']);
  t+=61*864e5;a.prune();
  assert.equal(db.prepare('select count(*) n from activity_counts').get().n,0);
  db.close();
});

test('Play only chooses a game and counts requests by type, never raw deck or referral',()=>{
  const db=new DatabaseSync(':memory:');
  const a=activity(db,()=>Date.parse('2026-12-16T16:30:00Z'),globalThis.Animyth.cards);
  const game='https://play.animyth.gg/';
  const deck='?deck='+Object.keys(globalThis.Animyth.cards).slice(0,12).join('.');
  for(const entry of [undefined,'','?next=https://example.com','?from=portal','?challenge=wave-3',
    '?challenge=wave-2&email=private',deck+'&tracking=123',deck+'&call=unknown',deck+'%0aevil'])
    assert.equal(a.play(entry),game);
  const valid=['?challenge=wave-1','?challenge=wave-2',deck,...['gale','twin','guard','restore','crest'].map(c=>deck+'&call='+c)];
  for(const entry of valid)assert.equal(a.play(entry),game+entry);
  const saved=a.report({}).hourly;
  assert.ok(saved.every(r=>r.source==='site'));
  assert.deepEqual(Object.fromEntries(saved.map(r=>[r.key,r.n])),{play_click:17,play_challenge:2,play_deck:6});
  assert.equal(saved.length,3);
  assert.ok(!JSON.stringify(saved).includes(deck));
  db.close();
});
