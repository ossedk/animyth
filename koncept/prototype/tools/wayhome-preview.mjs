// Local, isolated build of both entry points. Run with node tools/wayhome-preview.mjs.
// No writes to the site, shared player data, portal or production services.
import {createServer} from 'node:http';
import {execFileSync} from 'node:child_process';
import {createReadStream,readFileSync,realpathSync,statSync} from 'node:fs';
import {extname,join,resolve,sep} from 'node:path';
const game=resolve(import.meta.dirname,'..');
const base=Number(process.env.WAYHOME_PORT || 8910);
const address=port=>'http://127.0.0.1:'+port;
process.env.ANIMYTH_WAY_HOME='1';
process.env.ANIMYTH_PREVIEW_PLAY_URL=address(base)+'/';
process.env.RIVAL_DB=':memory:';
process.env.RIVAL_MAIL='off';
const result=execFileSync(process.execPath,[join(game,'tools/build-site.mjs'),'--preview'],{encoding:'utf8',cwd:game});
const site=realpathSync(result.match(/^Preview directory (.*)$/m)[1]);
const {handle}=await import('./rival-server.mjs');
const mime={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',json:'application/json',wasm:'application/wasm',svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',woff2:'font/woff2',woff:'font/woff',ttf:'font/ttf',glb:'model/gltf-binary',mp3:'audio/mpeg',ogg:'audio/ogg',wav:'audio/wav',mp4:'video/mp4',webm:'video/webm',vtt:'text/vtt',ico:'image/x-icon'};
const publicAsset=realpathSync(join(game,'assets'))+sep;
// This script exists only in the local server's response, never in the release.
// The separate chapter profile avoids editing even the ordinary local game.
function init(chapter) {
  globalThis.AnimythWayHome=true;
  localStorage.setItem('animyth.rival.base','/rival');
  if (chapter && !localStorage.getItem('animyth.collection.v3')) {
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:48,wins:42}));
    for (const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+k+'.v1','1');
    localStorage.setItem('animyth.campaign.v1',JSON.stringify({ended:true,ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,place:'bastion'}));
  }
  window.addEventListener('animyth:boot',()=>{
    if(Animyth.soundscape?.on())document.getElementById('sound').click();
    if(chapter && !Animyth.homeChapters.invited())Animyth.homeChapters.open();
  },{once:true});
}
async function serve(req,res,port,root) {
  const close=code=>{res.writeHead(code);res.end();};
  if(req.headers.host!=='127.0.0.1:'+port)return close(400);
  const url=new URL(req.url,address(port)), file=decodeURIComponent(url.pathname.slice(1))+(url.pathname.endsWith('/')?'index.html':'');
  if(req.method==='POST' && root===game && file.startsWith('rival/') && req.headers.origin===address(port)){
    if(/^rival\/(admin|parent|save|trail|count)\b/.test(file))return close(404);
    const data=[];let total=0;
    for await(const part of req){if((total+=part.length)>20000)return close(413);data.push(part);}
    const [code,body]=await handle('POST','/'+file.slice(6),JSON.parse(Buffer.concat(data).toString()||'{}'),req);
    res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});return res.end(JSON.stringify(body));
  }
  if(!['GET','HEAD'].includes(req.method) || file.split('/').some(s=>s.startsWith('.')))return close(404);
  const type=mime[extname(file).slice(1)];
  if(!type || /^(?:tools|assets\/(?:generated|awakener\/cache))\//.test(file))return close(404);
  const path=realpathSync(join(root,file));
  if(!path.startsWith(root+sep) && !path.startsWith(publicAsset))return close(404);
  const info=statSync(path);if(!info.isFile())return close(404);
  res.setHeader('content-type',type);res.setHeader('cache-control','no-store');
  if(root===game && file==='index.html'){
    const script='<script>('+String(init)+')('+(port===base+2)+')</script>';
    return res.end(readFileSync(path,'utf8').replace('</head>',script+'</head>'));
  }
  const bytes=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range??'');
  const start=bytes?Number(bytes[1]):0, end=bytes?.[2]?Math.min(info.size-1,Number(bytes[2])):info.size-1;
  if(start>end)return close(416);
  res.setHeader('accept-ranges','bytes');res.setHeader('content-length',end-start+1);
  if(bytes){res.setHeader('content-range','bytes '+start+'-'+end+'/'+info.size);res.statusCode=206}
  if(req.method==='HEAD')return res.end();
  const stream=createReadStream(path,{start,end});
  stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
}
for(const [i,root] of [game,site,game].entries()){
  const port=base+i;
  createServer((req,res)=>{serve(req,res,port,root).catch(()=>{if(!res.headersSent)res.writeHead(404);res.end()})})
    .listen(port,'127.0.0.1',()=>console.log(['Game','Website','After Haven'][i],address(port)+(i===1?'/#tactics':'/')));
}
