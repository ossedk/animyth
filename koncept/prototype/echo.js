// An optional, read-only view over the existing arena. No campaign, socket, save
// or achievement handler is reachable from the practice controls.
(() => {
  const A=Animyth, {cards,battle:B,crossingsGame:games,experiments:flags}=A;
  const name=id=>cards[id].name, calm=matchMedia('(prefers-reduced-motion: reduce)');
  const query=new URLSearchParams(location.search);
  const local=['localhost','127.0.0.1'].includes(location.hostname);
  const study=local && !A.portal?.active ? ['shell','reed'].indexOf(query.get('study')) : -1;
  const publicIndex=games.index(query.get('challenge'));
  const landing=study>=0 || (!A.portal?.active && publicIndex>=0 && flags.enabled('challenges'));
  const hands=['West Gate','Ashbridge','East Gate'];
  const labels=['Held by the Keeper','Tied','Yours'];
  const allowed=()=>flags.enabled('replay')&&!A.rivalRun;
  const challengeAvailable=()=>flags.enabled('challenges')&&!A.rivalRun;
  const shareUrl=i=>new URL('?challenge='+games.ids[i],['localhost','127.0.0.1'].includes(location.hostname)?location.origin+'/':'https://play.animyth.gg/').href;
  const score=s=>s.sides.map(team=>team.points).join(' – ');
  const card=id=>`<img loading="lazy" src="assets/${cards[id].art}" alt="">`;
  const button=(key,text,cl='')=>`<button type="button" class="echo-btn ${cl}" data-echo="${key}">${text}</button>`;
  let active;
  function shelf(id){
    if (!allowed()&&!challengeAvailable()) return '';
    const records=allowed()? A.keepsakes.list(id) : [];
    if(!records.length&&(id||!challengeAvailable()))return '';
    const top=records.find(r=>r.pinned)??records[0];
    if(!id) {
      // In Story the entire shortcut is tappable. Keep the same shelf wrapper
      // so pinning or forgetting a moment updates the preview in place.
      const {t}=AnimythLocale;
      return `<div class="echo-shelf">
        ${challengeAvailable()?`<button type="button" data-echo="start" aria-haspopup="dialog">
          ${card('bulo')}<span>${t('storyCrossing')} <small>${t('storyBridges')}</small></span></button>`:''}
        ${top?`<button type="button" data-echo="album" aria-haspopup="dialog">
          ${card(top.card)}<span>${t('storyMoments',{count:records.length})} <small>${top.text}</small></span></button>`:''}
      </div>`;
    }
    return `<section class="echo-shelf" data-echo-card="${id}">
      <div class="echo-row">${card(top.card)}<div><small>Haven · Your memory</small>
      <strong>${top.text}</strong></div></div>
      <div class="echo-tools">${button('album','Your moments · '+records.length)}</div></section>`;
  }
  function result(el,tape){
    if(!allowed())return;
    const turn=A.replay.turn(tape);
    if(!turn)return;
    const action=document.createElement('button');
    action.type='button'; action.className='echo-btn';
    action.textContent='What if? · Move '+name(turn.id);
    action.addEventListener('click',()=>open({tape,turn}));
    el.append(action);
  }
  function memories(id){
    const d=document.createElement('dialog');
    d.className='echo-album';d.setAttribute('aria-labelledby','echo-album-title');
    document.body.append(d);
    let list;
    function draw(){
      list=A.keepsakes.list(id).sort((a,b)=>Number(b.pinned)-Number(a.pinned));
      d.innerHTML=`<div class="echo-top"><h2 id="echo-album-title">${id?name(id):'Haven'} · Your moments</h2>${button('close','Close')}</div>
        <p>Keep up to three favourites on this device. These memories never change your cards or your score.</p><div role="status"></div>
        ${list.map((r,i)=>`<article data-memory="${i}"><div class="echo-row">${card(r.card)}<strong></strong></div>
          <div class="echo-tools">${button('watch',r.stale?'View score':'Replay','bright')}${button('pin',r.pinned?'Unpin':'Pin')}${button('delete','Forget')}</div></article>`).join('') || '<p>Play a solo battle to make your first memory.</p>'}`;
      d.querySelectorAll('article strong').forEach((el,i)=>el.textContent=list[i].text);
    }
    function refresh(){
      document.querySelectorAll('.echo-shelf').forEach(el=>{
        const html=shelf(el.dataset.echoCard);
        if(html)el.outerHTML=html;else el.remove();
      });
      draw();
    }
    d.addEventListener('close',()=>d.remove(),{once:true});
    d.addEventListener('keydown',e=>e.stopPropagation());
    d.onclick=e=>{
      const hit=e.target.closest('[data-echo]');if(!hit)return;
      const item=list[hit.closest('[data-memory]')?.dataset.memory];
      switch(hit.dataset.echo){
        case 'close':d.close();break;
        case 'watch':open({tape:item.tape});break;
        case 'pin':if(A.keepsakes.pin(item.id,!item.pinned))refresh();
          else d.querySelector('[role=status]').textContent='Unpin another moment first, or check free space.';break;
        case 'delete':hit.textContent='Forget this moment?';hit.dataset.echo='sure';break;
        case 'sure':if(A.keepsakes.remove(item.id))refresh();else d.querySelector('[role=status]').textContent='Couldn’t remove it on this device.';break;
      }
    };
    draw();d.showModal();
  }
  document.addEventListener('click',event=>{
    const action=event.target.closest('.echo-shelf [data-echo]');
    if(!action||active||A.rivalRun)return;
    if(action.dataset.echo==='album')memories(action.closest('.echo-shelf').dataset.echoCard);
    if(action.dataset.echo==='start')open({index:0});
  });
  async function share(i,notice) {
    if(i>1||A.portal?.active||!challengeAvailable())return;
    const url=shareUrl(i);
    try {
      if(navigator.share){await navigator.share({title:'Animyth',text:'Where would you play Bulo?',url});return;}
      if(navigator.clipboard){await navigator.clipboard.writeText(url);notice.textContent='Challenge link copied.';return;}
    }catch(error){if(error.name==='AbortError')return;}
    const field=document.createElement('input');field.value=url;field.readOnly=true;
    field.setAttribute('aria-label','Challenge link');notice.replaceChildren(field);field.select();
  }
  function open({index=0,tape,turn,entry=false,blind=false}){
    if(active||A.rivalRun)return;
    const before=tape?A.replay.before(tape):null;
    const el=active=document.createElement('dialog');
    el.className='echo-view';el.setAttribute('aria-labelledby','echo-title');
    document.body.append(el);
    const stage=document.getElementById('arenaStage');
    const anchor=document.createComment('Battle board');
    let release,selected,trial,answer,epoch=0,dead=false,locked=false,choices=new Set();
    const $=selector=>el.querySelector(selector);
    el.innerHTML=`<div class="echo-set">
      <header class="echo-top"><div><small id="echo-kicker">Haven</small><h2 id="echo-title"></h2></div>
      <div id="echo-score"></div>${button('back',entry?'Exit':'Back')}</header>
      <div class="echo-stage"><div class="echo-scene"></div><div class="echo-print" aria-hidden="true"></div><div class="echo-facts"></div>
        <div class="echo-path" hidden aria-hidden="true"></div><div class="echo-beat" role="status"></div></div>
      <section class="echo-console">
      <div class="echo-bridges" role="group" aria-label="Bridges"></div>
      <div class="echo-bottom"><div class="echo-row" aria-live="polite"><div class="echo-face"></div><div><strong class="echo-caption"></strong><p class="echo-text"></p></div></div>
      <div class="echo-tools"></div></div></section></div>`;
    const beat=$('.echo-beat'), caption=$('.echo-caption'),line=$('.echo-text'),buttons=$('.echo-tools'),bridges=$('.echo-bridges');
    const respond=(text,detail)=>{caption.textContent=text;line.textContent=detail;};
    const restore=()=>{
      if(dead)return;dead=true;epoch++;
      if(anchor.isConnected)anchor.replaceWith(stage);
      release?.(); document.body.classList.remove('echo-open');
      el.remove();active=null;
    };
    async function leave(play=false){
      if(entry&&blind){
        el.close();restore();
        const done=document.createElement('dialog');
        done.className='echo-album';done.textContent='Thank you. You can close this tab.';
        done.oncancel=e=>e.preventDefault();
        document.body.append(done);done.showModal();
        return;
      }
      if(entry){
        if(play)await flags.mark('continue');
        // Remain in the challenge cohort. Only a committed campaign move counts.
        const url=new URL(location.href);url.searchParams.delete('challenge');
        if(play)url.searchParams.set('fromCrossing','1');
        location.replace(url.href);return;
      }
      el.close();restore();
    }
    el.addEventListener('cancel',e=>{e.preventDefault();leave()});
    el.addEventListener('close',restore,{once:true});
    el.addEventListener('keydown',e=>e.stopPropagation());
    function board(s,phase){
      $('#echo-score').textContent=score(s);
      $('.echo-facts').innerHTML=[1,0].map(side=>`<div class="echo-side" data-team="${side}">${s.sides[side].board.map((row,lane)=>`<div>${row.map(u=>`<span>${name(u.id)} <b>⚔ ${B.power(u,s.sides[1-side].board[lane])} <em>♥</em> ${u.life}</b></span>`).join('')}</div>`).join('')}</div>`).join('');
      // A playable illustrated arrangement is available even if the device
      // loses WebGL mid-reveal. Use small existing portraits as the fallback.
      $('.echo-print').innerHTML=[1,0].map(side=>s.sides[side].board.map(row=>
        `<div>${row.map(u=>`<img src="assets/thumbs/${u.id}.webp" alt="">`).join('')}</div>`).join('')).join('');
      A.arena?.crossingBoard?.(s,phase,phase?.name==='score'?s.history.at(-1):undefined);
    }
    function preview(){
      ++epoch;locked=false;choices.clear();selected=null;answer=null;
      A.arena?.endCrossing?.();
      trial=tape?null:games.create(index);
      if(trial)void A.arena?.prepare([trial.id,trial.foe,trial.west,trial.ally]);
      const s=before??trial.preview;
      beat.textContent='';
      $('#echo-title').textContent=tape?(turn?'What if?':'Your last round'):index===2||blind?'Find every winning bridge':'Where would you play '+name(trial.id)+'?';
      $('#echo-kicker').textContent=tape?'Haven · Round '+s.round:'Haven · '+(blind?'A new crossing':(index+1)+' / 4')+' · 2 points per bridge';
      const hero=tape?(turn?.id??tape.plans[0].plays[0]?.id):trial.id;
      $('.echo-face').innerHTML=hero?card(hero):'';
      if(tape){
        respond(turn?'Against the same move':'The last reveal',turn?name(turn.id)+' played on '+(A.placeRules[s.place]?.lanes?.[turn.from]??hands[turn.from])+'. Try the other route.':'Watch the same plays and see who held each bridge.');
      }else{
        const stats=cards[hero];
        const info=blind?'Pick every winning bridge before checking.':index===0?'Lockstone weakens Bulo by 1. Mossum gains 1 against Shaleback.':index===3?'Mossum needs time to grow. Only the front pair clash.':'Only the front pair clash.';
        respond(name(hero)+' · '+stats.power+' power · '+stats.life+' health',
          (!blind&&hero==='bulo'?'Bulo pushes his foe to a nearby bridge held by an ally alone. ':'')+info);
      }
      board(s);controls();
      el.dataset.practice=tape?'replay':String(index);
    }
    function controls(){
      const previous=document.activeElement?.dataset.echo;
      const busy=locked;
      const quiz=!tape&&!answer&&(index===2||blind);
      bridges.innerHTML=tape?'':hands.map((label,i)=>
        `<button type="button" class="echo-btn" data-echo="${i}" aria-pressed="${quiz?choices.has(i):selected===i}" ${busy?'disabled':''}>${label}<small>${answer?labels[answer.lanes[i].winner+1]:busy?'Resolving':quiz?(choices.has(i)?'Selected':'Select'):i===1?name(trial.foe)+' here':'Play here'}</small></button>`).join('');
      buttons.innerHTML=busy?button('skip','Skip'):
        (tape?button('original','Original',selected==='original'?'bright':'')+(turn?button('alternative','What if?',selected!=='original'?'bright':''):''):
          (answer?button('reset','Reset'):'')+
          (index<=1&&!A.portal?.active?button('share','Share'):'')+
          (quiz?button('check','Check picks','bright'):
            !blind&&(!entry||!answer||index===2)?button('next',index===3?'First crossing':'Next',answer&&!entry?'bright':''):'')+
          (entry&&!blind&&answer?button('play','Play Animyth','bright'):''));
      const check=$('[data-echo=check]');if(check)check.disabled=!choices.size;
      if(previous!=null && previous!=='back'){
        const next=busy?'skip':previous==='skip'?(tape?'original':String(selected)):previous;
        ($('[data-echo="'+next+'"]')??$('[data-echo="0"]'))?.focus({preventScroll:true});
      }
    }
    function finish(){
      ++epoch;locked=false;beat.textContent='';
      $('.echo-path').hidden=true;delete el.dataset.beat;
      const out=tape?A.replay.play(tape,selected==='alternative'?turn:null):trial.answer(selected);
      const s=out.state;answer=s.history.at(-1);
      const title=['Keeper wins','Draw','You win'][s.outcome+1];
      let hint;
      if(tape){
        $('#echo-title').textContent=selected==='alternative'?'What if?':'Original round';
        const changed=turn?.alternative.state.history.at(-1).lanes.findIndex((lane,i)=>lane.winner!==turn.original.state.history.at(-1).lanes[i].winner);
        const names=A.placeRules[s.place]?.lanes??hands;
        if(turn){
          const alt=selected==='alternative', other=alt?turn.original:turn.alternative;
          hint=name(turn.id)+' on '+names[alt?turn.to:turn.from]+'. '+(changed>=0?names[changed]+' changed hands. ':'')+
            (alt?'Original':'Other route')+' · '+score(other.state)+'.';
        }else hint='Your cards, rewards and score stay as they were.';
      }else {
        hint=games.explain(index,selected);
        if(choices.size) {
          const winners=hands.map((_,i)=>i).filter(i=>trial.answer(i).state.outcome===1);
          hint=(winners.length===choices.size&&winners.every(i=>choices.has(i))?'Exactly. ':'')+winners.map(i=>hands[i]).join(' and ')+(winners.length===1?' wins. ':' win. ')+hint;
          choices.clear();
        }
      }
      respond(title+' · '+score(s),hint);
      A.arena?.endCrossing?.();board(s);controls();
    }
    // Ordered, cancellable 220/340/340/500 ms beats. The result always comes
    // from resolveRound, including on Skip. Repeated choices use the wide view.
    async function lesson(out,pick,key){
      const reveal=out.phases.find(p=>p.name==='reveal');
      const clash=out.phases.find(p=>p.name==='clash');
      const last=out.state.history.at(-1), wave=reveal.events.find(e=>e.kind==='boelge');
      const hit=clash?.events.find(e=>e.type==='hit');
      const calmView=calm.matches;
      const wait=async ms=>{
        await new Promise(r=>setTimeout(r,ms));
        return !dead&&key===epoch;
      };
      const sound=A.soundscape, stage=$('.echo-path');
      if(!calmView){
        el.dataset.beat='play';
        board(B.preview(trial.preview,0,[{id:trial.id,lane:pick}]));
        sound?.placement('lift');
        if(!await wait(220))return;
      }
      el.dataset.beat='move';
      if(wave) {
        const phrase=name(wave.target)+'  →  '+hands[wave.destination];
        respond(phrase,'Bulo clears the middle with one wave.');
        beat.textContent=phrase;
        if(!calmView) {
          const points=A.arena?.crossingCue(wave);
          if(points) {
            const [[x,y],[end]]=points;
            Object.assign(stage.style,{left:x+'%',top:y+'%',width:(end-x)+'%'});
            stage.hidden=false;
          }
          sound?.duelCue('impact',wave.id);
        }
      } else {
        respond(name(trial.id)+' · '+hands[pick],pick===2?'Two friends share the east.':'The front pair meet.');
        beat.textContent=hands[pick];
      }
      board(reveal.state);
      if(!await wait(calmView?650:340))return;
      stage.hidden=true;el.dataset.beat='clash';
      if(hit){
        const self=clash.state.sides[0].board[hit.lane][0];
        const left=self&&self.id===hit.ids[0]?self.life:0;
        beat.textContent=name(hit.ids[0])+' · '+left+' '+(left===1?'heart':'hearts');
        respond(hands[hit.lane],hit.ids.map((id,i)=>name(id)+' −'+hit.damage[i]).join('   ·   '));
        if(!calmView){ A.arena?.crossingCue(hit); sound?.duelCue('impact',hit.ids[0]); }
      } else {beat.textContent='No clash';respond('No clash','Each bridge scores separately.');}
      if(clash)board(clash.state);
      if(!await wait(calmView?650:340))return;
      el.dataset.beat='score';
      const holds=last.lanes.map((lane,i)=>lane.winner===1?i:-1).filter(i=>i>=0);
      beat.textContent=holds.map(i=>hands[i]).join('  ·  ')||'No bridge held';
      respond('Your bridges · +'+last.scored[0],'The Keeper · +'+last.scored[1]);
      board(out.state);
      for(const lane of holds) {
        bridges.children[lane].setAttribute('data-held','');
        if(!calmView){
          A.arena?.crossingCue({type:'held',lane});
          sound?.laneScore('win',(lane-1)*.52);
          if(!await wait(140))return;
        }
      }
      if(await wait(calmView?650:500-holds.length*140))finish();
    }
    async function play(pick){
      if(locked)return;
      selected=pick;locked=true;
      const key=++epoch;
      if(!calm.matches)A.soundscape?.start();
      const out=tape?A.replay.play(tape,pick==='alternative'?turn:null):trial.answer(pick);
      if(!out){leave();return;}
      if(entry&&!blind)flags.mark('picked');
      if(answer) { A.arena?.endCrossing?.(); board(before??trial.preview); }
      answer=null;
      controls();
      if(!tape)return lesson(out,pick,key);
      const last=out.state.history.at(-1);
      for(const phase of out.phases) {
        if(!phase.events.length&&phase.name!=='score')continue;
        if(dead||key!==epoch)return;
        const wave=phase.events.find(e=>e.kind==='boelge');
        const hit=phase.events.find(e=>e.type==='hit');
        const label=wave?name(wave.target)+'  →  '+(A.placeRules[out.state.place]?.lanes??hands)[wave.destination]:
          hit?hit.ids.map(name).join(' vs '):phase.name==='score'?'Bridges held · +'+last.scored[0]+' to +'+last.scored[1]:
          ({reveal:'Cards revealed',awaken:'Awakening',call:'Call'})[phase.name];
        beat.textContent=label??'';
        respond(label??'The last round',wave?name(wave.id)+' moves '+name(wave.target)+'.':hit?'Only the front pair clash.':'Watch the bridges.');
        board(phase.state,calm.matches?null:phase);
        if(!calm.matches&&!A.arena?.audio(phase)) A.soundscape?.play(phase);
        const pause=calm.matches?470:Math.min(4600, Math.max(510,A.arena?.duration(phase)||0));
        await new Promise(r=>setTimeout(r,pause));
      }
      if(!dead&&key===epoch)finish();
    }
    el.onclick=e=>{
      const hit=e.target.closest('[data-echo]');if(!hit)return;
      const cmd=hit.dataset.echo;
      if(cmd==='back'){leave();return;}
      if(locked){if(cmd==='skip')finish();return;}
      if(cmd==='play'){leave(true);return;}
      if(cmd==='next'){index=(index+1)%4;preview();}
      if(cmd==='share')share(index,line);
      if(cmd==='reset')preview();
      if(cmd==='check'&&blind&&choices.size){
        // Commit the first response before feedback. Nothing is sent or saved.
        bridges.querySelectorAll('button').forEach(b=>b.disabled=true);
        respond([...choices].sort().map(i=>hands[i]).join(' · '),'Who is still standing on the right? Why?');
        buttons.innerHTML=button('show','See the move','bright');
        $('[data-echo=show]').focus({preventScroll:true});return;
      }
      if(cmd==='show'||(cmd==='check'&&choices.size))play(choices.has(1)?1:[...choices][0]);
      if(cmd==='original'||cmd==='alternative')play(cmd);
      if(/^[012]$/.test(cmd)){
        if(!answer&&(index===2||blind)){const i=+cmd;if(choices.has(i))choices.delete(i);else choices.add(i);controls();}
        else play(+cmd);
      }
    };
    el.showModal();
    if(tape&&!before){
      const still=A.replay.still(tape);
      $('#echo-title').textContent='An earlier edition';
      respond(still?'Final score · '+still.points.join(' – '):'Replay unavailable','This round used an earlier set of rules.');
      if(still) {
        $('#echo-score').textContent=still.points.join(' – ');
        $('.echo-print').innerHTML=[1,0].map(side=>still.board[side].map(row=>
          `<div>${row.map(u=>card(u.id)).join('')}</div>`).join('')).join('');
      }
      return;
    }
    document.body.classList.add('echo-open');
    if(entry)A.stage.revealWorld();
    respond('Opening the arena','The cards are ready.');
    A.stage.arena().then(()=>{
      if(dead)return;
      stage.before(anchor); $('.echo-scene').append(stage);
      release=A.arena?.beginCrossing?.(before?.place??'ember');
      preview();
      if(tape)play(turn?'alternative':'original');
    }).catch(()=>{restore();if(entry)leave()});
  }
  A.echo={shelf,result,landing,enter(){
    if(study>=0)open({entry:true,index:study+4,blind:true});
    else if(landing)open({entry:true,index:publicIndex});
  }};
  if(local)
    A.echo.review=index=>{if(Number.isInteger(index)&&index>=0&&index<=5)open({index,blind:index>=4})};
})();
