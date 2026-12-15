import {test} from 'node:test';
import assert from 'node:assert/strict';
import {islands,locations,reached,paint,crossing} from './world-life.mjs';
import './cards.js';
import './campaign.js';

const {campaign}=Animyth;
// A lightweight canvas recorder. Browser tests exercise real WebGL, visual
// comparison and the no-WebGL canvas on the same geographic coordinates.
function record(saved,visit='',shown=0) {
  const ops=[];
  const ctx=new Proxy({canvas:{width:1024},createRadialGradient:()=>({addColorStop(){}})},{
    get(target,key){return target[key]??((...args)=>ops.push([key,...args]));}
  });
  paint(ctx,saved,visit,shown);
  return ops.filter(o=>o[0]==='translate').map(o=>o.slice(1));
}

test('All 42 milestones land in the painted strip, in the order of the real campaign',()=>{
  assert.deepEqual(Object.keys(islands).sort(),[...campaign.order].sort());
  for(const id of campaign.order) {
    const sites=locations(id,{});
    assert.equal(sites.length,campaign.paths[id].length);
    assert.equal(new Set(sites.map(p=>p.join())).size,7);
    for(const [x,y] of sites)assert(x>0 && x<2048 && y>256 && y<768);
    for(let n=0;n<=7;n++){
      const saved=Object.freeze({[id]:n});
      assert.deepEqual(record(saved),sites.slice(0,n));
      assert.deepEqual(record(saved,id,7),sites.slice(0,n));
    }
  }
});
test('Viewing the past never changes another realm or the save',()=>{
  const saved=Object.freeze({ember:7,grove:4,routes:Object.freeze({ember:'bridges'})});
  assert.deepEqual(record(saved,'grove',0),locations('ember',saved));
  assert.deepEqual(record(saved,'grove',3),[...locations('ember',saved),...locations('grove',saved).slice(0,3)]);
  assert.equal(saved.grove,4);
  assert.deepEqual(record(saved),record(saved,'grove',4));
});
test('A marked route needs an actual recorded win. Older saves never invent a route',()=>{
  for(const id of campaign.order) {
    for(const route of ['card','bridges',undefined,'bad']) {
      const saved={routes:{[id]:route}};
      assert.equal(crossing(saved,id,6),'');
      assert.equal(crossing(saved,id,7),['card','bridges'].includes(route)?route:'');
    }
    for(const value of [-1,undefined,null,'2',NaN])assert.equal(reached({[id]:value},id),0);
    assert.equal(reached({[id]:56},id),7);
  }
  assert.notDeepEqual(locations('tide',{tideRoute:'channel'})[1],locations('tide',{tideRoute:'reef'})[1]);
});
