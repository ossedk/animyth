// Run from prototype with ffmpeg, the signed-off chapter takes and Kalyra's original music masters.
// The offline masters live in ../story-films/kalyra/audio (music-1.mp3 through music-4.mp3).
// Example: node tools/cut-story.mjs opening veil
// Ember, Veil and Haven follow the chosen first friend. No player save or game engine is used on the site.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';
globalThis.Animyth = {};
createRequire(import.meta.url)('../chapter-score.js');
const lines = new Map([...Animyth.chapterScore].map(([text,[id,ms,shot]])=>[Number(id),{text,id,ms,shot}]));
// Preserve the original short edits for comparison. The longer films that ship
// are mastered in ../story-films/seven-lights (see README.md and publish.py).
const dir = '../story-films/chapters/legacy-edits';
const work = mkdtempSync(join(tmpdir(),'animyth-'));
const ff = (...args) => execFileSync('ffmpeg',['-hide_banner','-v','error','-y',...args.map(String)],{stdio:'inherit'});
// A number selects a recorded line and its corresponding shot. Where a character
// speaks twice in the same take, keep the shot running across both captions.
// Tuples are [shot, line numbers, source in, source out, optional sound cue].
const films = {
  ember: [3,65, 'wait', 1.7, [
    4, 0, 3, 5, 6, ['listen',[7],0,5,'reply'], ['wait',[8]], 12, 13, 14, ['home',[15,16]] ]],
  grove: [4,2, 'door', 4.1, [
    17, ['bud',[18],0,3.3], 19, 24, ['letter',[21,22]], 23, ['friends',[25],1,6,'early'], 27, 31, 32, 33 ]],
  bastion: [2,35, 'keeper', 1.9, [
    34, 35, ['name',[36,37]], ['threshold',[38],0,6,'knock'], 39, 40, 41, 42,
    ['hinge',[45,46]], 48, ['welcome',[49],0,6,'reply'], ['keeper',[50],3] ]],
  lumen: [3,9, 'stripe', 3.2, [
    55, 53, ['silver',[56,57]], ['hush',[58,59],0,6,'quiet'], ['give',[61,62]], 63, 64, 66, 67, ['hush',[68],2.2] ]],
  veil: [1,30, 'call', 1.6, [
    ['key',[69,70]], 71, 72, 73, 74, 75, ['call',[76],0,4.7,'quiet'], 77, ['laugh',[78],0,5.6,'early'], 79, ['unwritten',[80],0,3.1], 81, ['unwritten',[82],3.1], 84, 85 ]],
  tide: [4,46, 'bulo', 2.2, [
    86, 87, 88, 89, 90, 91, 92, 93, ['fifth',[94,95]], 96, 97, 98, 100, ['bell',[101],0,6,'bell'], ['shore',[102],0,3.8] ]],
  haven: [4,62, 'seven', 4.3, [
    ['shore',[119],3.65], 120, 121, 122, ['hollow',[123],2.2,4.6], 124, 125,
    ['found',[126]], ['answer-ombi',[127],0,6,'answer'], 128 ]],
};
const seconds = file => Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',file]));
const pad = n => String(n).padStart(3,'0');
const timestamp = t => new Date(Math.round(t*1000)).toISOString().slice(11,23);
const frameRate = 24;
const shotPath = shot => shot==='found' ? 'assets/intro/film/found-wide.mp4' : 'assets/story/film/hd/'+shot+'.mp4';
function makeChapter(name,[score,offset,cover,posterTime,edits],friend) {
  // Select matching dialogue as well as the character acting in that shot.
  const path = {ombi:[14,77],mossum:[117,118],rillik:[115,116]}[friend];
  const alternate = friend!=='ombi';
  const sources=[], filters=[], audio=[], shots=[], captions=[];
  function input(src,...options) {
    sources.push([...options,'-i',src]);
    return sources.length-1;
  }
  function layer(stream,fx) {
    const id = 'a'+audio.length;
    filters.push('['+stream+']'+fx+'['+id+']');
    audio.push('['+id+']');
  }
  function chime(kind,at) {
    const bell=kind==='bell';
    const beats=bell?[0,.03,.06,.09]:kind==='early'?[0,.17,.35]:kind==='quiet'?[0,.31]:[0,.31,.89];
    beats.forEach((delay,i)=>{
      const hz=bell?[196,392,588,784][i]:[330,330,494][i], length=bell?2.3:i===2?.73:.17;
      const signal=input('sine=f='+hz+':d='+length,'-f','lavfi');
      layer(signal+':a','afade=in:d=0.005,afade=out:st=0.01:d='+(length-.01)+',volume='+(bell?.32:.61)+',adelay='+Math.round((at+delay)*1000)+':all=1');
    });
  }
  let frames=0;
  for(const [i,edit] of edits.entries()) {
    const n = edit===14 ? path[0] : edit===77 ? path[1] : edit;
    const [shot,ids,start=0,end,cue] = typeof n==='number' ? [lines.get(n).shot,[n]] :
      n[0]==='answer-ombi' ? ['answer-'+friend,...n.slice(1)] : n;
    const source=shotPath(shot), t=frames/frameRate;
    let at=t+(i===0?.52:.16);
    for(const n of ids){
      const {id,text,ms}=lines.get(n);
      const voice=input('assets/audio/chapters/'+id+'.mp3');
      layer(voice+':a','adelay='+Math.round(1000*at)+':all=1');
      captions.push([at,at+ms/1000+.1,text]);
      at+=ms/1000+.28;
    }
    const last=i===edits.length-1;
    const count=Math.ceil((at-t+(last?1.45:.11))*frameRate);
    const length=count/frameRate;
    const available=Math.min(seconds(source),end??Infinity)-start;
    const clip=input(source,'-ss',start,'-t',Math.min(available,length));
    const stretch=Math.max(1,length/available);
    const key='v'+i;
    filters.push(`[${clip}:v]setpts=(PTS-STARTPTS)*${stretch},fps=24,scale=1152:576:force_original_aspect_ratio=increase:flags=lanczos,crop=1152:576,setsar=1,tpad=stop_mode=clone:stop_duration=0.25,trim=end_frame=${count},setpts=PTS-STARTPTS[${key}]`);
    shots.push('['+key+']');
    if(cue) chime(cue,t+(cue==='bell'?3.02:cue==='answer'?1.65:cue==='quiet'?1.3:.24));
    frames+=count;
  }
  const total=frames/frameRate;
  const music=input('../story-films/kalyra/audio/music-'+score+'.mp3','-ss',Math.min(offset,119-total),'-t',total);
  const air=input('assets/audio/realm-'+(name==='haven'?'tide':name)+'.mp3','-stream_loop','-1','-t',total);
  for(const [track,level] of [[music,-29],[air,-36]]) {
    layer(track+':a',`loudnorm=I=${level}:LRA=9:TP=-8,aresample=44100,afade=in:d=0.8,afade=out:st=${total-2.4}:d=2.35`);
  }
  filters.push(shots.join('')+`concat=n=${shots.length}:v=1:a=0,fade=in:d=0.32,fade=out:st=${total-.88}:d=0.86,split[large][base]`);
  filters.push('[base]scale=672:336:flags=lanczos[small]');
  filters.push(audio.join('')+`amix=inputs=${audio.length}:normalize=0,alimiter=limit=0.89:latency=1,aresample=44100,asplit[mix][compact]`);
  const enc=(v,a,crf,rate,file)=>['-map','['+v+']','-map','['+a+']','-t',total,'-pix_fmt','yuv420p','-c:v','libx264','-preset','fast','-threads','3','-profile:v','main','-crf',crf,'-maxrate',rate+'k','-bufsize',rate*2+'k','-g',48,'-c:a','aac','-ac',2,'-b:a','112k','-movflags','+faststart',file];
  const base=dir+'/'+name+(alternate?'-'+friend:'');
  ff('-filter_complex_threads',3,...sources.flat(),'-filter_complex',filters.join(';'),...enc('large','mix',20,1950,base+'.mp4'),...enc('small','compact',23,675,base+'-sm.mp4'));
  if (!alternate) ff('-ss',posterTime,'-i',shotPath(cover),'-frames:v',1,'-vf','scale=1080:540:force_original_aspect_ratio=increase,crop=1080:540','-q:v',3,base+'.jpg');
  if (!alternate) ff('-ss',posterTime,'-i',shotPath(cover),'-frames:v',1,'-vf','scale=360:180:force_original_aspect_ratio=increase,crop=360:180','-q:v',4,base+'-tile.jpg');
  writeFileSync(base+'.vtt','WEBVTT\n\n'+captions.map(([a,b,text])=>timestamp(a)+' --> '+timestamp(b)+'\n'+text+'\n').join('\n'));
  console.log(name,friend,total,seconds(base+'.mp4'),captions.length);
}
function opening() {
  const dir='assets/intro/film', names=['whole','shatter','asleep','found'];
  for(const size of ['wide','tall']){
    const list=join(work,'opening.txt');
    writeFileSync(list,names.map(n=>"file '"+resolve(dir,n+'-'+size+'.mp4')+"'").join('\n'));
    const takes=[...names.map(n=>['-i','assets/audio/film/line-'+n+'.mp3']).flat(),'-i','assets/audio/film/theme.mp3','-i','assets/audio/film/hollow.mp3'];
    const mix=names.map((_,i)=>'['+(i+1)+':a]adelay='+(650+i*8000)+':all=1[v'+i+']').join(';');
    ff('-f','concat','-safe',0,'-i',list,...takes,'-filter_complex',mix+';[5:a]volume=0.5,afade=out:st=31.55:d=0.45[bed];[6:a]volume=0.7,adelay=8000:all=1[fx];[v0][v1][v2][v3][bed][fx]amix=inputs=6:normalize=0,alimiter=limit=0.9:latency=1[a]','-map','0:v','-map','[a]','-t',32,'-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart',dir+'/opening-'+size+'.mp4');
  }
}
try {
  mkdirSync(dir,{recursive:true});
  for (const name of process.argv.length>2 ? process.argv.slice(2) : ['opening',...Object.keys(films)]) {
    if(name==='opening') { opening(); continue; }
    const friends=['ember','veil','haven'].includes(name) ? ['ombi','mossum','rillik'] : ['ombi'];
    for(const friend of friends) makeChapter(name,films[name],friend);
  }
} finally { rmSync(work,{recursive:true,force:true}); }
