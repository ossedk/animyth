import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const flags = readFileSync(new URL('./experiments.js', import.meta.url), 'utf8');

function open({host='play.animyth.gg', portal=false, party=false, search='', profile={}, pending=false, hero=false, intro=false}={}) {
  const events = {}, probes = [];
  const page = {
    URLSearchParams, location:{hostname:host, search},
    Animyth:{
      portal:{active:portal,party}, collection:{read:() => profile},
      ui:{pending:() => pending}, awakener:{get:() => hero}, intro:{seen:() => intro},
    },
    addEventListener:(name,fn) => {events[name]=fn;},
  };
  // Do not let a caught storage exception or an ignored offline request hide
  // a regression. None of the legacy hooks should even attempt these reads.
  for (const key of ['localStorage','sessionStorage','indexedDB','document','navigator','crypto',
    'fetch','performance','matchMedia','setTimeout','setInterval','Image']) {
    Object.defineProperty(page,key,{get(){probes.push(key);throw new Error(key);}});
  }
  runInNewContext(flags,page);
  assert.deepEqual(Object.keys(events),['animyth:boot']);
  events['animyth:boot']();
  return {api:page.Animyth.experiments, probes};
}

for (const portal of [false,true]) {
  const cfg = {portal, host:portal?'example.crazygames.com':'play.animyth.gg'};
  const edition = portal?'portal':'site';
  test(edition+' uses the combined starter flow and ignores trial and attribution overrides', async () => {
    const {api,probes} = open({...cfg,search:'?trial=control&disable=A,B,tide,replay&utm_source=secret'});
    await api.ready;
    for (const flag of ['A','B','tide','replay']) assert.equal(api.enabled(flag),true,flag);
    assert.equal(api.enabled('tactics'),false);
    assert.equal(api.enabled('challenges'),!portal);
    assert.equal(api.enabled('unknown'),false);
    assert.deepEqual(probes,[]);
  });
  test(edition+' preserves a reserved first gift through a battle reload', () => {
    for (const pending of [false,true]) {
      const {api} = open({...cfg,pending,intro:true,profile:{starterOpened:1,firstJourney:'reserved',matches:0}});
      assert(api.enabled('B'));
      assert(api.enabled('A'));
    }
  });
  test(edition+' respects existing progress and explicit save changes', async () => {
    for (const existing of [{profile:{matches:4}},{pending:true},{profile:{starterOpened:1}},
      {profile:{firstJourney:'creator'}},{profile:{firstGift:{shown:false}}},{hero:true},{intro:true}]) {
      const {api} = open({...cfg,...existing});
      assert(!api.enabled('A') && !api.enabled('B'));
      assert(api.enabled('tide') && api.enabled('replay'));
    }
    const {api,probes} = open(cfg);
    await api.exclude();
    assert(!api.enabled('A') && !api.enabled('B'));
    assert(api.enabled('tide') && api.enabled('replay'));
    assert.deepEqual(probes,[]);
  });
  test(edition+' keeps old game screen callbacks inert even with repeated actions and login', async () => {
    const {api,probes} = open(cfg);
    for(let i=0;i<20;i++) {
      api.start();
      for (const mark of ['picked','continue','pack','error','lostGl','restored']) api.mark(mark);
      for (const index of [0,1]) {
        const node={realm:'ember',index};
        api.action(node,true);
        api.result(node,1);
      }
      await api.flush();
    }
    await api.exclude();
    await api.flush();
    assert.deepEqual(probes,[]);
  });
}

test('standalone challenges, playtest entries and portal invitations do not enter the normal starter sequence', () => {
  for (const search of ['?challenge=wave-1','?challenge=wave-2','?fromCrossing=1','?place=tide','?try=bulo','?fullIntro','?warden=ember']) {
    const {api,probes}=open({search});
    assert(!api.enabled('A') && !api.enabled('B'));
    assert.deepEqual(probes,[]);
  }
  assert(!open({party:true,portal:true}).api.enabled('A'));
  assert(open({search:'?challenge=wave-3'}).api.enabled('A'));
});

test('local named previews and independent pause switches stay available', () => {
  for (const host of ['127.0.0.1','localhost','[::1]']) {
    for (const phase of ['','control','A','B','AB','all']) {
      const {api}=open({host,search:'?trial='+phase});
      for (const feature of ['A','B']) assert.equal(api.enabled(feature),[feature,'all','AB'].includes(phase));
      assert.equal(api.enabled('tactics'),phase==='all');
    }
    const features=['A','B','tide','tactics','replay','challenges'];
    for (const flag of features) {
      const {api}=open({host,search:'?trial=all&disable='+flag});
      for (const feature of features) assert.equal(api.enabled(feature),feature!==flag);
    }
  }
});
