// Isolated player-study build. Local files only. No account services, submissions
// or network measurements. Restart for each participant. A new port isolates their progress.
// node tools/field-trial.mjs [--tour] for the observer or the playable tour. Ctrl+C to end.
import {once} from 'node:events';
import {createServer} from 'node:http';
import {existsSync,realpathSync,statSync,createReadStream,readFileSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css',
 '.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.json':'application/json','.svg':'image/svg+xml',
 '.glb':'model/gltf-binary','.wasm':'application/wasm','.woff2':'font/woff2','.vtt':'text/vtt','.mp4':'video/mp4',
 '.ogg':'audio/ogg','.mp3':'audio/mpeg','.wav':'audio/wav'};
const template=readFileSync(join(base,'index.html'),'utf8');
const controls=new Set(['index.html',...Array.from(template.matchAll(/(?:href|src)="([^"?]+\.(?:css|js))(?:\?[^"]*)?"/g),m=>m[1]),
 'arena.bundle.js','globe.bundle.js','site/wardrobe.bundle.js','vendor/basis/basis_transcoder.js','vendor/basis/basis_transcoder.wasm']);

// This bootstrap lives only in the isolated local HTML. Use the same Tide
// checkpoint as tide-voyage.mjs. Never replace an existing profile.
function prepare(tide){
  const media=HTMLMediaElement.prototype;
  const play=media.play;
  const muted=Object.getOwnPropertyDescriptor(media,'muted');
  if(muted?.configurable && muted.set)Object.defineProperty(media,'muted',{...muted,set(){muted.set.call(this,true);}});
  media.play=function(){this.muted=true;return play.call(this);};
  if(window.AudioNode){
    const connect=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(node,...rest){
      return node===this.context.destination?node:connect.call(this,node,...rest);
    };
  }
  window.addEventListener('animyth:boot',()=>{
    if(window.Animyth?.soundscape?.on())Animyth.soundscape.muteToggle();
  },{once:true});
  if(!tide || localStorage.getItem('animyth.collection.v3') || localStorage.getItem('animyth.campaign.v1')) return;
  localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:29,wins:23,packs:2}));
  for(const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])localStorage.setItem('animyth.'+key+'.v1','1');
  localStorage.setItem('animyth.campaign.v1',JSON.stringify({ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:0}));
}
async function instance(mode,menu=''){
  const html=Buffer.from(menu||template.replace('</head>',()=>`<script>(${prepare})(${mode==='tide'})</script></head>`));
  let address;
  const server=createServer((req,res)=>{
    if(!['GET','HEAD'].includes(req.method)||req.headers.host!==address.host)return res.writeHead(403).end();
    let path;
    try {path=new URL(req.url,address).pathname.slice(1)||'index.html';}catch{return res.writeHead(400).end();}
    const study=mode==='study' && path==='observer', file=resolve(base,study?'tools/observer.html':path);
    if(!study&&!path.startsWith('assets/')&&(!controls.has(path)||(menu && path!=='index.html')))return res.writeHead(404).end();
    const mime=types[extname(file)];
    if(!mime||!existsSync(file)||!realpathSync(file).startsWith(base)||!statSync(file).isFile())return res.writeHead(404).end();
    res.setHeader('content-type',mime);
    res.setHeader('content-security-policy',"default-src 'self' data: blob:; connect-src 'self' blob: data:; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; form-action 'none'");
    res.setHeader('referrer-policy','no-referrer');res.setHeader('cache-control','no-store');
    if(path==='index.html'){
      res.writeHead(200,{'content-length':html.length});
      return res.end(req.method==='HEAD'?undefined:html);
    }
    const size=statSync(file).size;
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range??'');
    const start=range?+range[1]:0,end=Math.min(range?.[2]?+range[2]:size-1,size-1);
    if(start>end)return res.writeHead(416,{'content-range':'bytes */'+size}).end();
    if(range)res.setHeader('content-range',`bytes ${start}-${end}/${size}`);
    res.writeHead(range?206:200,{'content-length':end-start+1,'accept-ranges':'bytes'});
    if(req.method==='HEAD')return res.end();
    const stream=createReadStream(file,{start,end});res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());stream.pipe(res);
  });
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  address=new URL('http://127.0.0.1:'+server.address().port+'/');
  return address.href;
}
if(process.argv.includes('--tour')){
  let menu=readFileSync(join(base,'tools/tour.html'),'utf8');
  for(const mode of ['start','crossing','tide','original','study']){
     menu=menu.replaceAll('{{'+mode+'}}',await instance(mode));
  }
  console.log('Animyth · '+await instance('menu',menu));
}else console.log('Animyth · '+await instance('study')+'observer');
