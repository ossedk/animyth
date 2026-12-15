// Run from the prototype with Playwright available. Optional arguments output directory and width.
// Based on duel-score-check's visibility rays. No audio or live network.
import {mkdirSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {launch,freshPage} from './isolated-game.mjs';
const out=resolve(process.argv[2]||'../../reports/Animyth-49/kamera');
mkdirSync(out,{recursive:true});
const save=(name,url)=>writeFileSync(join(out,name+'.jpg'),Buffer.from(url.split(',')[1],'base64'));
const browser=await launch();
try {
  for(const [width,height] of [[402,874],[1440,900]]){
    if(process.argv[3]&&Number(process.argv[3])!==width)continue;
    const {page,errors,loads}=await freshPage(browser,width,height,{ember:5,grove:0,bastion:0,lumen:0,veil:0,tide:0});
    await page.click('.world-play');
    await page.waitForSelector('#arenaStage[data-renderer=ready]');
    await page.waitForFunction(()=>window.Animyth?.arena?.film);
    await page.waitForTimeout(1400);
    const views=[];
    for(const realm of ['ember','grove','bastion','lumen','veil','tide']){
      const bridge='/places/'+realm+'-bridge.glb';
      const loading=realm==='ember'||[...loads].some(path=>path.endsWith(bridge))?null:
        page.waitForResponse(r=>new URL(r.url()).pathname.endsWith(bridge)&&r.ok());
      await page.evaluate(id=>Animyth.arena.setPlace(id),realm);
      if(loading)await (await loading).finished();
      await page.waitForTimeout(1500);
      for(const lane of [0,1,2]){
        const {film,...view}=await page.evaluate(async({realm,lane,width})=>{
          const pair=[['pebblo','skimmit'],['mossum','skifer'],['leviarch','aegisaur']][lane];
          const neighbours=[[['forgepup'],['oldbough','bulo'],['tuffel']],[['tuffel'],['lunessa','forgepup'],['rillik']]];
          const blocked=[],offscreen=[];
          let frames=0,rays=0,solidsMin=Infinity,maxProjection=0,damageSamples=0,maxDamageEdge=0;
          // film calls arena.rehearse and then renders 12 timestamps including strike and retreat.
          const plan=await Animyth.arena.film(...pair,{lane,frames:12,cols:width<500?3:4,neighbours,fallen:[lane===2,false],
            onFrame({camera,scene,duel,sightRay,at}){
              if(!duel)return;
              frames++;
              if(lane!==1&&(lane-1)*(camera.position.x-duel.middle.x)>0)
                blocked.push([at.toFixed(2),'camera outside bridge']);
              const skip=new Set(duel.pieces.flatMap(p=>[p.rig.root,p.card.group,p.contact]));
              const solids=[];
              scene.traverseVisible(mesh=>{
                if(mesh.isSprite && mesh.name==='duel-damage' && mesh.material.opacity>.05) {
                  damageSamples++;
                  const center=mesh.position.clone().project(camera);
                  const depth=-mesh.position.clone().applyMatrix4(camera.matrixWorldInverse).z;
                  const edge=Math.abs(center.x)+.5*mesh.scale.x*camera.projectionMatrix.elements[0]/depth;
                  maxDamageEdge=Math.max(maxDamageEdge,edge);
                  if(edge>1)offscreen.push([at.toFixed(2),'damage',edge]);
                }
                if(!mesh.isMesh||mesh.material?.transparent)return;
                for(let obj=mesh;obj;obj=obj.parent)if(skip.has(obj))return;
                solids.push(mesh);
              });
              solidsMin=Math.min(solidsMin,solids.length);
              for(const piece of duel.pieces)for(const lift of [.32,.74]){
                const mark=piece.current.clone();mark.y+=lift;
                const screen=mark.clone().project(camera);
                maxProjection=Math.max(maxProjection,Math.abs(screen.x),Math.abs(screen.y));
                if(Math.abs(screen.x)>1||Math.abs(screen.y)>1||Math.abs(screen.z)>1)
                  offscreen.push([at.toFixed(2),piece.id,lift,screen.toArray()]);
                const ray=mark.clone().sub(camera.position);
                sightRay.camera=camera;sightRay.far=ray.length()-.22;
                sightRay.set(camera.position,ray.normalize());
                const hit=sightRay.intersectObjects(solids,false)[0];rays++;
                if(hit)blocked.push([at.toFixed(2),piece.id,lift,hit.object.name,hit.distance.toFixed(2)]);
              }
            }
          });
          const img=document.getElementById('filmSheet');await img.decode();
          const film=img.src;
          (window.passImages??=[]).push({realm,lane,img});
          img.remove();
          return {realm,lane,pair,film,frames,rays,solidsMin,maxProjection,damageSamples,maxDamageEdge,blocked,offscreen,styles:plan.styles};
        },{realm,lane,width});
        views.push(view);
        save(width+'-'+realm+'-'+lane,film);
        console.log(width,realm,lane,view.frames,view.rays,'blocked',view.blocked.length,'offscreen',view.offscreen.length);
        writeFileSync(join(out,width+'.json'),JSON.stringify({width,height,views,errors,loaded:
          [...loads].filter(p=>p.endsWith('.glb')&&p.includes('/places/')).sort()},null,2)+'\n');
      }
    }
    const overview=await page.evaluate(width=>{
      const cols=width<500?3:4;
      const canvas=document.createElement('canvas'),pen=canvas.getContext('2d');
      const w=width<500?158:360,h=Math.round(w*(passImages[0].img.naturalHeight/(12/cols))/(passImages[0].img.naturalWidth/cols));
      canvas.width=3*w;canvas.height=6*(h+24);
      pen.fillStyle='#14191b';pen.fillRect(0,0,canvas.width,canvas.height);pen.fillStyle='#feefce';pen.font='15px sans-serif';
      passImages.forEach(({realm,lane,img},i)=>{
        const sw=img.naturalWidth/cols,sh=img.naturalHeight/(12/cols),x=lane*w,y=Math.floor(i/3)*(h+24);
        pen.fillText(realm+' · '+['West','Mid','East'][lane],x+7,y+17);
        pen.drawImage(img,(5%cols)*sw,Math.floor(5/cols)*sh,sw,sh,x,y+24,w,h);
      });
      return canvas.toDataURL('image/jpeg',.93);
    },width);
    save('kontakt-'+width,overview);
    await page.close();
    assert.deepEqual(errors,[]);
    assert.equal(views.length,18);
    if(views.some(v=>v.frames<9||v.rays!==v.frames*4||v.blocked.length||v.offscreen.length||!v.solidsMin||!v.damageSamples))process.exitCode=1;
  }
} finally { await browser.close(); }
