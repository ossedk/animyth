// Six boats, one optional crossing. Existing chapter indices, ending, awards and
// Warden rule are preserved. The chosen course changes the second boat and Kes.
(() => {
  const A = globalThis.Animyth, C = A.campaign, B = A.battle;
  const enabled = () => A.experiments?.enabled('tide') === true;
  const core = ['pipple','murl','skimmit','revling','rillik','glintfin','lapwyn','swashle'];
  const indices = [0,1,3,4,5,6];
  const routes = ['reef','channel'];
  const course = r => r === 'channel' ? 'channel' : 'reef';
  const mark = r => r === 'channel' ? 'Deep Channel' : 'Shallow Reef';
  const laneNames = ['West Shoal','the Causeway','East Shoal'];
  const path = index => C.paths.tide[index];
  const extra = {
    boats: ['dribble','brinket','ondeel','mistrel'],
    reef: ['dribble','brinket','ondeel','tidewhisk'],
    channel: ['pearlback','coralump','keluma','harbrook'],
    whirl: ['bulo','brinket','surgefin','glacielle'],
    high: ['brinket','tidewhisk','coralump','marrowave'],
    bell: ['pearlback','mistrel','ondeel','harbrook'],
  };
  const features = {
    boats: {
      lead:[['dribble',0],['pipple',2]],
      task:'A bell rings in the fog. Follow its two lights to the outside bridges.',
      hint:'Dribble heads left. Pipple takes the right bridge next. Try holding both sides.',
      won:'One boat answers the bell. Its light shows two ways through the reef.',
    },
    reef: {
      lead:[['pipple',1],['revling',0]],
      task:'The small boats take the reef. Pipple will aim for the Narrow Pass.',
      hint:'A legend costing 1 or 2 gains Power on the middle bridge. Or try the Deep Channel.',
      won:'The reef beacon lights up. Kes takes the deep water.',
    },
    channel: {
      lead:[['revling',1],['pearlback',1]],
      task:'Reefling takes the middle. Pearlback follows to shelter the front.',
      hint:'Take both sides while the middle fills up. Or try the Shallow Reef.',
      won:'The channel beacon lights up. Kes heads for the shallows.',
    },
    race: {
      task:'Skimmit holds the fifth ring of light. There’s a letter inside. Kes lifts her lantern on the other route.',
      hint:'Kes will build on one bridge. Take the other two or put your strongest front in her way.',
      won:'A third boat carries Kes’s lantern. Four rings drift ahead of the wave.',
    },
    whirl: {
      lead:[['brinket',2],['bulo',1]],
      task:'Watch the whirlpool. In round two Bulo can sweep your middle legend towards an enemy on the right.',
      hint:'Keep the middle empty for round two to dodge the wave. The left spring heals each round.',
      won:'Four lights mark the way. A leaf floats up from the whirlpool.',
    },
    high: {
      lead:[['brinket',1],['coralump',1]],
      task:'Carry Skimmit’s letter around the strong middle. A win on points always counts.',
      hint:'Send a fast legend left. Hold East Shoal when its crown appears in round three.',
      won:'The fifth ring opens. Kes reads the letter. “We saved you a place.”',
    },
    bell: {
      lead:[['skimmit',2],['revling',0]],
      task:'Bulo grows stronger every round. Break through early or guide the boats along both sides.',
      hint:'Challenge Bulo before his Power grows, or leave him the middle and hold both sides.',
      won:'Six boats reach the kitchen. The second bowl is for anyone who arrives hungry.',
    },
  };
  const type = (index,route) => ['boats',course(route),null,'race','whirl','high','bell'][index];
  function rules(index, selected) {
    const route = course(selected), key = type(index,route);
    if (!key) throw Error('A story has no opponent');
    const base = path(index).match();
    const other = route === 'reef' ? 'channel' : 'reef';
    const lead = key === 'race'
      ? (other === 'channel' ? [['revling',2],['pearlback',2]] : [['skimmit',0],['rillik',0]])
      : features[key].lead;
    // Kes has met all five neighbours. Her travelling companions stay recognisable.
    const crew = key === 'race'
      ? ['forgepup','fernwick','gatelin','prismew','lullamoth',C.rivalPal(),
         ...lead.map(([id])=>id),...extra[other],...core]
      : [...core,...extra[key]];
    const foe = [...new Set(crew)].slice(0,12);
    const opening = lead.map(([id,lane]) => ({id,lane}));
    return {...base, foe, tide:{index,route,opening}};
  }
  function scene(step,route) {
    const index = step.index;
    if (index===2) return { ...step, lines:[
      'Bulo lost the names of the streets. He remembers soup and a second bowl. Who was it for?',
      'Four rings run ahead of the wave. Skimmit has caught the fifth on the reef. There is a message inside.',
      'Across the water a lantern answers the '+mark(route)+' beacon. It is Kes.',
    ] };
    if (!indices.includes(index)) return step;
    const match = () => rules(index,route);
    return {...step,teach:features[type(index,route)].task,match};
  }
  function visible(state) {
    const wave = state.history.flatMap(turn=>turn.events).find(e=>e.kind==='boelge' && e.type==='ability');
    const won = state.history.slice().reverse().flatMap(turn=>turn.lanes.map((l,i)=>({winner:l.winner,i}))).find(l=>l.winner===1);
    return {wave,bridge:won?.i};
  }
  function remember(saved,index,state) {
    if (state.tide?.index!==index || state.outcome!==1) return;
    if (index===1) saved.tideRoute = course(state.tide.route);
    const {wave,bridge} = visible(state);
    if (index===4 && wave) saved.tideWave = [wave.lane,wave.destination];
    if (index===5 && bridge!=null) saved.tideLetter = bridge;
  }
  const boatCount = saved => indices.filter(i=>i<saved.tide).length;

  // A loaned Skimmit. All outcomes use the same engine as the real match.
  function lesson(lane) {
    const s = B.createMatch(0,{stage:{rounds:1,wakes:0},traits:['spring','highground','crown'],random:()=>.5});
    s.traits.forEach(t=>{t.round=1;});
    for (const [i,id] of ['skimmit','revling'].entries()) {
      s.sides[i].hand=[id]; s.sides[i].deck=[];
    }
    const after = B.resolveRound(s,[{plays:[{id:'skimmit',lane}]},{plays:[{id:'revling',lane:0}]}],false).state;
    return {points:after.sides.map(s=>s.points),bonus:after.history[0].events.some(e=>e.kind==='ambush')};
  }
  // The beacon on the boat, street sign and Haven lamp uses the same silhouette.
  const icon = route => {
    const signal = course(route)==='reef' ? 'M20 6v14m-7-8 7 8 7-8' : 'M11 18l9-12 9 12M14 19l6-8 6 8';
    return `<svg class="tide-beacon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${signal}"/><path d="M4 23h32l-7 8H11zM8 36h24"/></svg>`;
  };
  const art = id => `<img src="assets/${A.cards[id].art}" alt="">`;
  function lamps(saved) {
    const n = boatCount(saved);
    const lights = indices.map((_,i)=>`<span class="${i<n?'home':''}">${icon(saved.tideRoute)}<b>${i<n?'✓':i+1}</b></span>`).join('');
    return `<span class="tide-lamps" role="img" aria-label="${n} of six boats answered">${lights}</span>`;
  }
  function effect(index,state) {
    const {bridge,wave}=visible(state);
    if (index===4 && wave) return 'Bulo swept '+A.cards[wave.target].name+' from '+laneNames[wave.lane]+' to '+laneNames[wave.destination]+'.';
    if (index===5 && bridge!=null) return 'The message came through '+laneNames[bridge]+'.';
    return '';
  }
  function result(step,state) {
    if (!state?.tide || step?.realm!=='tide' || !indices.includes(step.index) || state.outcome==null) return '';
    const card = features[type(step.index,state.tide.route)], won=state.outcome===1;
    const saved=C.progress(), n=boatCount(saved);
    const message = won ? [card.won,effect(step.index,state)].filter(Boolean).join(' ') : card.hint;
    return `<span class="tide-result"><button type="button" class="tide-sign" data-tide-haven>${icon(state.tide.route)}${n} / 6 boats</button><span>${message}</span></span>`;
  }
  function haven() {
    if (!enabled()) return '';
    const saved=C.progress(), n=boatCount(saved);
    if (!n) return '';
    const named=routes.includes(saved.tideRoute);
    return `<button type="button" class="tide-sign" data-tide-haven aria-haspopup="dialog">${icon(saved.tideRoute)}<span>${named ? mark(saved.tideRoute) : 'Tide harbour'} <small>${n} / 6 boats</small></span></button>`;
  }
  let panel;
  function show(title,description,actions,leave,options={}) {
    if (panel?.open) return;
    const dialog=document.createElement('dialog');
    panel=dialog;
    dialog.className='tide-panel';
    dialog.setAttribute('aria-labelledby','tide-caption');
    dialog.setAttribute('aria-describedby','tide-task');
    const saved=C.progress();
    dialog.innerHTML=`<div class="tide-paint">${lamps(saved)}</div>
      <section><small>${options.label ?? 'Tide · Six lanterns'}</small><h2 id="tide-caption">${title}</h2>
      <p id="tide-task">${description}</p><div class="tide-choices">${actions}</div></section>`;
    document.body.append(dialog);
    const close = fn => {
      if (panel!==dialog) return;
      panel=null;dialog.close();dialog.remove();fn?.();
    };
    dialog.oncancel=e=>{e.preventDefault(); close(leave);};
    dialog.onclick=e=>{
      const hit=e.target.closest('button');
      if(!hit) return;
      if(hit.matches('[data-tide-continue]'))close(leave);
      else if(options.action)options.action(hit,dialog,close);
    };
    dialog.showModal();
  }
  function paths(practice=false) {
    return `<div class="tide-routes">${routes.map((r,i)=>{
      const [lead,follow]=features[r].lead.map(([id])=>id);
      return `<button type="button" data-tide-route="${r}">${art(lead)}
        <strong>${icon(r)}${mark(r)}</strong>
        <span>${A.cards[lead].name} → ${A.cards[follow].name}</span>
        <span>${i?'A strong middle':'Two small scouts'}</span>
        <em>${practice?'Practise':'Take this route'} ›</em></button>`;
    }).join('')}</div>`;
  }
  const go = label => `<button type="button" class="primary" data-tide-continue>${label}</button>`;
  function before(step,then) {
    if (!enabled() || step?.realm!=='tide' || !indices.includes(step.index) || A.rivalRun || !globalThis.document) return then();
    const saved=C.progress(), route=course(saved.tideRoute), index=step.index, card=features[type(index,route)];
    const title=index===6?'Bulo at the bell':step.name;
    const opts={label:'Tide · Boat '+(indices.indexOf(index)+1)+' of 6'};
    if(index===1) {
      return show('Which way home?', 'Choose who you face. Kes takes the other route. You can switch after a loss.',
        paths(),then, {...opts,action:(hit,d,close)=>{
          if(routes.includes(hit.dataset.tideRoute)) {
            C.chooseTide(hit.dataset.tideRoute);
            close(then);
          }
        }});
    }
    const opening=rules(index,route).tide.opening[0];
    const clue=`<div class="tide-tell">${art(opening.id)}<span>${index===3?'Kes opens':'First move'} · <b>${A.cards[opening.id].name}</b> on ${laneNames[opening.lane]}</span></div>`;
    const tryIt=index===5 ? '<button type="button" class="quiet" data-tide-loan>Try Skimmit · one move</button>' : '';
    const text=index===3 ? 'Bulo remembers soup and a second bowl, but the street signs have washed away. '+card.task : card.task;
    show(title,text,clue+tryIt+go('Play for the boat'),then,{...opts,action:(hit,d,close)=>{
      if(hit.hasAttribute('data-tide-loan'))close(()=>tryLoan(then));
    }});
  }
  function tryLoan(then) {
    const buttons=laneNames.map((name,i)=>`<button type="button" class="quiet" data-tide-try="${i}">${name}</button>`).join('');
    show('Borrow Skimmit','Reefling takes the left bridge. The right bridge is worth two points. Where should Skimmit land?',
      `<div class="tide-try">${buttons}</div><p role="status">Skimmit gains 1 Power on an empty crossing.</p>${go('Play for the boat')}`,then,
      {label:'Practice · no rewards',action:(hit,d)=>{
        const lane=Number(hit.dataset.tideTry);
        if(![0,1,2].includes(lane))return;
        const {points,bonus}=lesson(lane);
        d.querySelector('[role=status]').textContent='You '+points[0]+' – '+points[1]+' Reefling. '+(bonus?'Skimmit found open water and gained 1 Power.':'Reefling was already there.');
      }});
  }

  // A second crossing from Haven is a local practice match with borrowed cards.
  // Never start a journey, advance a chapter, modify a deck or issue a reward.
  function practise(route) {
    const ruleset=rules(1,route);
    let s=B.createMatch(0,{...ruleset,place:'tide',keeper:0,random:()=>.42});
    let selected=null, plays=[], wake=null;
    const status = (d, message='')=>{
      const area=d.querySelector('.tide-choices');
      d.querySelector('#tide-task').textContent=message;
      if(s.outcome!=null) {
        area.innerHTML=`<p role="status">${s.outcome===1?'Boat home':s.outcome===0?'A draw':'Try a different crossing'} · ${s.sides.map(x=>x.points).join(' – ')}</p>${paths(true)}${go('Done')}`;
        area.querySelector('[data-tide-continue]').focus();
        return;
      }
      const view=B.preview(s,0,plays), mine=view.sides[0];
      const lane=(side,i)=>view.sides[side].board[i].map(u=>A.cards[u.id].name+' '+B.power(u,view.sides[1-side].board[i])+'/'+u.life).join(' · ') || '—';
      const choices=laneNames.map((name,i)=>`<button type="button" data-place="${i}" ${!selected||!B.canPlay(view,0,selected,i)?'disabled':''}><b>${name} · ${B.laneValue(view,i)}</b>
        <span>${lane(1,i)}</span><span>${lane(0,i)}</span></button>`).join('');
      const cards=mine.hand.map(id=>`<button type="button" data-card="${id}" aria-pressed="${selected===id}" ${A.cards[id].cost>mine.energy?'disabled':''}>${A.cards[id].name} · ${A.cards[id].cost}</button>`).join('');
      const wakes=s.sides[0].board.flat().filter(u=>B.canWake(s,0,u.id)).map(u=>`<button type="button" data-wake="${u.id}" aria-pressed="${wake===u.id}">Wake ${A.cards[u.id].name}</button>`).join('');
      area.innerHTML=`<strong role="status">Round ${s.round} / ${s.rounds} · You ${mine.points} – ${s.sides[1].points} · ${mine.energy} Energy</strong>
        <div class="tide-practice">${choices}</div><div class="tide-hand">${cards}${wakes}</div>
        <div class="tide-hand"><button type="button" class="quiet" data-undo>Clear</button>
        <button type="button" class="primary" data-play>${plays.length||wake?'Reveal':'Pass'}</button>
        <button type="button" class="quiet" data-tide-continue>End practice</button></div>`;
    };
    show(mark(route),'Choose a card, then a bridge. Your legends stand below the other crew. Numbers show Power and Health.','',null,
      {label:'Borrowed deck · no rewards',action:(hit,d,close)=>{
        if(hit.dataset.tideRoute)return close(()=>practise(hit.dataset.tideRoute));
        if(hit.dataset.card)selected=hit.dataset.card;
        if(hit.dataset.wake)wake=wake===hit.dataset.wake?null:hit.dataset.wake;
        if(hit.hasAttribute('data-place') && selected) {
          plays.push({id:selected,lane:Number(hit.dataset.place)});selected=null;
        }
        if(hit.hasAttribute('data-play')){
          s=B.resolveRound(s,[{plays,wake},B.chooseBot(s)],false).state;
        }
        if(hit.hasAttribute('data-play')||hit.hasAttribute('data-undo')){plays=[];wake=null;selected=null;}
        const round=s.history.at(-1);
        status(d,selected?'Place '+A.cards[selected].name+' on a bridge.':round?'Last round · You +'+round.scored[0]+' / Rival +'+round.scored[1]:'Choose a card, then a bridge.');
        d.querySelector(selected?'[data-place]:enabled':'[data-card]:enabled')?.focus({preventScroll:true});
      }});
    status(panel,panel.querySelector('#tide-task').textContent);
  }
  function harbour() {
    if (!enabled() || panel?.open) return;
    const saved=C.progress(), n=boatCount(saved);
    const lines=[n+' of six boats answered.'];
    if(routes.includes(saved.tideRoute))lines.push('Your beacon marks the '+mark(saved.tideRoute)+'.');
    if(Array.isArray(saved.tideWave) && saved.tideWave.length===2 && saved.tideWave.every(i=>[0,1,2].includes(i)))lines.push('The wave ran from '+laneNames[saved.tideWave[0]]+' to '+laneNames[saved.tideWave[1]]+'.');
    if([0,1,2].includes(saved.tideLetter))lines.push('The letter passed through '+laneNames[saved.tideLetter]+'.');
    if(n===6)lines.push('The kitchen is open. The extra bowl is for anyone hungry.');
    if(n===1)lines.push('Small scouts cross the reef. A stronger front guards the channel.');
    show(n===6?'The kitchen by the sea':'Your lantern',lines.join(' '),
      (n>=2?paths(true):'')+go('Back'),null,{label:'Tide · Harbour',action:(hit,d,close)=>{
        if(routes.includes(hit.dataset.tideRoute))close(()=>practise(hit.dataset.tideRoute));
      }});
  }
  globalThis.document?.addEventListener('click',e=>{
    if (e.target.closest?.('[data-tide-haven]'))harbour();
  });
  A.tide = { enabled,scene,rules,remember,boatCount,lesson,before,result,haven,harbour };
})();
