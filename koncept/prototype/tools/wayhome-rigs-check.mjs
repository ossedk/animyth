// Run from prototype using the same Playwright environment as first-clash-check.
// Default checks all 50. --available checks files present during production.
// --raw shows four uncorrected views before fitting. --out=/tmp/dir saves batches.
// --sheets --out=/tmp/dir saves a separate pose and silhouette study per actor.
// This isolated viewer never requests audio or any resource outside koncept.
import {existsSync,statSync,readFileSync,mkdirSync,writeFileSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {strict as assert} from 'node:assert';
import {launch,origin} from './isolated-game.mjs';
import {homeMoves} from '../way-home-moves.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
const options=process.argv.slice(2);
const raw=options.includes('--raw'),available=options.includes('--available');
const sheets=options.includes('--sheets') && !raw;
const out=options.find(v=>v.startsWith('--out='))?.slice(6);
if(out)mkdirSync(out,{recursive:true});
const files=id=>resolve(root,'prototype/assets/'+id+'-tripo.glb');
const all=options.includes('--legacy') ? Object.keys((await import('../roster-moves.mjs')).fighters).filter(id=>!homeMoves[id]) : Object.keys(homeMoves);
const ids=all.filter(id=>!available||existsSync(files(id)));
assert.ok(ids.length,'No rigs available');
for(const id of ids){
  const file=readFileSync(files(id));
  assert.equal(file.toString('ascii',0,4),'glTF',id);
  const info=JSON.parse(file.toString('utf8',20,20+file.readUInt32LE(12)));
  if(homeMoves[id])assert.match(info.asset.generator,/Tripo/i,id+' missing Tripo source');
  assert.ok(info.meshes.length>0,id);
}
const browser=await launch();
try{
  const page=await browser.newPage({serviceWorkers:'block'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.route('**/*',route=>{
    const url=new URL(route.request().url()),path=resolve(root,'.'+url.pathname);
    if(url.protocol==='blob:'&&url.origin===origin)return route.continue();
    if(url.origin!==origin||route.request().method()!=='GET'||url.pathname.includes('/audio/'))return route.abort();
    if(url.pathname==='/prototype/rig-check')return route.fulfill({contentType:'text/html',body:`
      <script type="importmap">{"imports":{"three":"../showcase/vendor/three/build/three.module.min.js"}}</script>
      <script>globalThis.AnimythWayHome=true</script>
      <script src="wayhome-assets.js"></script><script src="wayhome-cards.js"></script>
      <script src="wayhome-text.js"></script><script src="cards.js"></script>`});
    if(!existsSync(path)||!realpathSync(path).startsWith(root)||!statSync(path).isFile())return route.abort();
    return route.fulfill({path,...(path.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });
  await page.goto(origin+'/prototype/rig-check');
  await page.evaluate(async({raw,available,sheets})=>{
    const T=await import('three'), models=await import('./legend-models.mjs');
    const {fighters}=await import('./roster-moves.mjs');
    const {score}=await import('./combat-score.mjs');
    const {entryProfiles}=await import('./card-entrances.mjs');
    const {readAnatomy,contactPoint}=await import('./clash-detail.mjs');
    const base='../showcase/vendor/three/addons/';
    const {GLTFLoader}=await import(base+'loaders/GLTFLoader.js');
    const {MeshoptDecoder}=await import(base+'libs/meshopt_decoder.module.js');
    const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const cell=142,renderer=new T.WebGLRenderer({antialias:true,alpha:true});
    renderer.setSize(cell,cell);
    renderer.toneMapping=T.ACESFilmicToneMapping;
    const lens=new T.OrthographicCamera(-1.32,1.32,2.14,-.5,.01,20);
    lens.position.set(0,.15,6); lens.lookAt(0,0,0);
    const scene=new T.Scene(),sun=new T.DirectionalLight(0xffefd7,3.8);
    sun.position.set(2,4,3);
    scene.add(sun,new T.HemisphereLight(0xffffff,0x93a4be,1.8));
    const cols=raw ? 4 : sheets ? 14 : 8;
    const silhouettes=new T.MeshBasicMaterial({color:0xf9e8cc});
    const sheet=document.createElement('canvas'),pen=sheet.getContext('2d',{willReadFrequently:true});
    sheet.width=cell*cols; sheet.height=cell*(sheets?1:8);
    window.inspectBatch=async ids=>{
      scene.overrideMaterial=null;
      lens.zoom=1;
      lens.position.set(0,.15,6);
      lens.updateProjectionMatrix();
      pen.clearRect(0,0,sheet.width,sheet.height);
      for(const [row,id] of ids.entries()){
        const fighter=fighters[id];
        // Only --available is allowed to exercise an as-yet unlisted GLB.
        if(available)AnimythHomeAssets[id]={...AnimythHomeAssets[id],model:true};
        let rig;
        if(raw){
          const {scene:mesh}=await loader.loadAsync('assets/'+id+'-tripo.glb');
          const root=new T.Group(); root.add(mesh); root.scale.setScalar(1.43);
          rig={root,pose(){}};
        }else{
          await models.loadLegendModels([id]);
          if(!models.legendReady(id))throw Error(id+' was not registered');
          rig=models.buildLegendModel(id);
          rig.root.scale.setScalar(rig.scale);
        }
        scene.add(rig.root);
        const box=new T.Box3().setFromObject(rig.root);
        const anatomy=rig.anatomy=readAnatomy(rig.root,box.max.y-box.min.y);
        const actor={current:new T.Vector3(),rig},other={current:new T.Vector3(.2,.02,1.2)};
        // The original introductory cast lands on its idle pose. Only the
        // later profiles include articulated entry beats.
        const arrival=entryProfiles[id]?.beats ? 'enter' : 'idle';
        const actions=['idle','idle','attack','attack','hit','wake','cheer','fall','idle','attack',arrival,'idle','idle','idle'];
        const labels=['Rest','Profile','Wind-up','Contact','Defence','Awaken','Victory','Fall','Gaze','Recovery','Landing','72 px','90 px','Detail'];
        const changes=new Set();
        for(let i=0;i<cols;i++){
          const action=actions[i];
          rig.root.rotation.y=raw?i*Math.PI/2:[0,1.57,.82,.82,-.8,.4,-.54,1,0,.4,.15,.4,.4,.3][i];
          rig.pose({t:.1+i*.11,action,progress:[0,0,.37,.59,.22,.56,.34,.49,0,.81,.65,0,0,0][i],charged:false,look:i===8 ? .35:0,tilt:i===8 ? .07:0,
            facing:1,hand:score[id].side,style:fighter.profile,power:.78});
          rig.root.updateMatrixWorld(true);
          let pose='';
          rig.root.traverse(n=>{
            if(!n.matrixWorld.elements.every(Number.isFinite))throw Error(id+' invalid '+action);
            if(n.isBone)pose+=n.quaternion.toArray().map(x=>x.toFixed(3)).join();
          });
          changes.add(pose);
          for(const [a,b] of [[actor,other],[other,actor]]){
            if(!contactPoint(a,b,{}).toArray().every(Number.isFinite))throw Error(id+' invalid joint');
          }
          if(i===11 || i===12){
            scene.overrideMaterial=silhouettes;
            const size=new T.Box3().setFromObject(rig.root).getSize(new T.Vector3());
            lens.zoom=2.64/Math.max(size.x,size.y)*(i===11?72:90)/cell;
            lens.updateProjectionMatrix();
          }else if(i===13){
            scene.overrideMaterial=null;
            const subject=(anatomy.head??anatomy.chest)?.getWorldPosition(new T.Vector3())??box.getCenter(new T.Vector3());
            lens.position.set(subject.x,subject.y-.72,6);
            lens.zoom=2.64/Math.max(.7,anatomy.height*.78);
            lens.updateProjectionMatrix();
          }
          renderer.render(scene,lens);
          pen.drawImage(renderer.domElement,i*cell,row*cell);
          const pixels=pen.getImageData(i*cell,row*cell,cell,cell).data;
          let count=0;
          for(let offset=3;offset<pixels.length;offset+=4)if(pixels[offset]>90)count++;
          if(count<110)throw Error(id+' empty frame '+action);
          if(sheets){
            pen.fillStyle='#ffe1a0';pen.font='12px sans-serif';pen.fillText(labels[i],i*cell+5,cell-7);
          }
        }
        if(!raw && changes.size<4)throw Error(id+' static rig');
        pen.fillStyle='#ffe1a0';pen.font='13px sans-serif';pen.fillText(id,4,row*cell+14);
        rig.root.removeFromParent();
        rig.root.traverse(n=>{n.skeleton?.dispose();n.material?.dispose();});
        models.restLegends([]);
      }
      pen.globalCompositeOperation='destination-over';
      pen.fillStyle='#26323d';pen.fillRect(0,0,sheet.width,sheet.height);
      pen.globalCompositeOperation='source-over';
      return sheet.toDataURL('image/jpeg',.91);
    };
  },{raw,available,sheets});
  const step=sheets?1:8;
  for(let i=0;i<ids.length;i+=step){
    const sheet=await page.evaluate(ids=>inspectBatch(ids),ids.slice(i,i+step));
    if(out)writeFileSync(resolve(out,(sheets ? ids[i] : (raw?'raw-':'poses-')+String(i).padStart(3,'0'))+'.jpg'),Buffer.from(sheet.split(',')[1],'base64'));
    console.log(ids.slice(i,i+step).join(', '));
    assert.deepEqual(errors,[]);
  }
  console.log('PASS',ids.length,raw?'original model sheets':'animated models, joints and render checks');
}finally{await browser.close()}
