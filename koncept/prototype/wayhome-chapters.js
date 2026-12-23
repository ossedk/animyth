// Each crossing is played on the real arena. The only authored moves are the
// opening position and the opponent's public move in a one-turn exercise.
(() => {
  const A = globalThis.Animyth, H = A.wayHome;
  if (!H) return;
  const {cards, battle:B, collection:C} = A;
  const text = globalThis.AnimythHomeText;
  const chapters = [
    {
      title:'One boot too many', witness:'gatelin', token:'A crooked stitch',
      beats:[
        'Gatelin opens the little door in its chest. There is a spoon, a glove and one very familiar boot. Kes leans closer. Both tongues have the same crooked stitch.',
        '“We can take them home!” says Kes. A tiny claw pulls the tongue shut. Outside, a knock rings through the bridge. Someone small has been left to cross alone.',
        'Clapper puts a hoof between the boots. “What if this one already lives somewhere?” A loose end of red thread points towards the forge.'
      ],
      lesson:'A footprint stays for one round when the front falls in a clash and a friend survives behind. Put a new friend on that bridge, then tap Protect. You can still change your mind.',
      tasks:['Protect Mossum in the middle.', 'Protect Mossum and lead the middle.'],
      tips:['Place Shaleback in the middle, then tap Protect Mossum before you reveal.', 'Place Clapper in the middle and tap Protect Mossum. You need to lead that bridge too.'],
      deck:'skifer mossum clapper ombi wicket tovo pennykin gatelin rivetusk cairnox aegisaur archonel',
    },
    {
      title:'A coal in the hem', witness:'furnax', token:'Red wax',
      beats:[
        'Furnax holds a thread above the fire. “Waxed twice. I know this work.” Warm leather unfolds, but the knot at the end stays hard as stone.',
        'Snuffin shakes a coal out of its feathers. Kes cups it in both hands. The heat must reach the knot before the leather cools.',
        'The wax gives. A very small voice from inside the boot asks, “Has anyone asked the boot where it wants to go?” Kes takes her hand off the lace.'
      ],
      lesson:'Play Scoriax beside Pyrrit. The bite has to land first. Pyrrit can then pass the heat to Mirrow on the next bridge. Tap a portrait in Reveal order to change who goes first.',
      tasks:['Light Pyrrit with a nearby hit.', 'Pass the spark from Pyrrit to Mirrow.'],
      tips:['Bite Reefling on the left with Scoriax first. Put Pyrrit in the middle.', 'Play Scoriax left, Pyrrit middle, then Mirrow right. Watch the order above your hand.'],
      deck:'snuffin pyrrit scoriax mirrow tovo cindrel scuttlejaw kettlekit sparrax searloom orryx furnax',
    },
    {
      title:'Indoor weather', witness:'dewlap', token:'A drop of rain',
      beats:[
        'The forest is dry. Tovo has put a cup in the middle of his bed. Plip. “Funny,” says Kes. “It only rains indoors.”',
        'Dewlap catches a drop in her collar. She lifts it to the light and a thread of sky appears through a hole above the bed.',
        'Tovo props the door open with a hazelnut. “Take your shoes off,” he tells Kes. She sits on the path and puts one little finger inside.'
      ],
      lesson:'Help a wounded front before the clash. Elderleaf heals a friend here. Cindervale can help from next door. Neither can wake a friend who has already fallen.',
      tasks:['Heal Shaleback before the clash.', 'Keep the wounded friend alive.'],
      tips:['Place Elderleaf behind Shaleback. A friend in front takes the hit.', 'Try another bridge for Cindervale. Its healing reaches a wounded neighbour.'],
      deck:'dewlap loftling burrby mossum tovo skifer agerly cindervale fiddlefern ringrove canopaw oldbough',
    },
    {
      title:'An address in pinholes', witness:'lenslet', token:'A tiny address',
      beats:[
        'Lenslet looks at the sole. “Those holes are too tidy for teeth.” They sit in rows, like the lights along a street.',
        'Kes holds the boot over the middle bridge. Light shines through the holes. She can see nothing. “Lower,” Tovo whispers. “Much lower.”',
        'With her cheek on the stone, Kes can finally read the address. It is the quay they left that morning. Underneath, a tiny silver circle shines.'
      ],
      lesson:'Prismill borrows the middle bridge’s trait for one round. Play on an outer bridge with a visible trait. Both sides share the borrowed ground.',
      tasks:['Bring High Ground to the left.', 'Lend High Ground to either outer friend.'],
      tips:['Play Prismill on the left to copy the middle trait.', 'Pick an outer bridge with a front already standing there. The middle keeps its trait.'],
      deck:'lenslet filament sundial ombi tovo halowl prismill sunspool choriel talora prismane daybreak',
    },
    {
      title:'A button worth keeping', witness:'revenor', token:'A silver shadow',
      beats:[
        'Revenor has kept a silver button warm for years. When Kes asks about it, the serpent curls a little tighter.',
        '“Will you hold it up instead?” asks Tovo. A silver shadow stretches from one bridge to the next. The eye of the button lies over the last stitch.',
        '“Keep it,” says Kes. A name appears in the shadow. Marn. From underneath the tongue comes the sound of a cup being packed away.'
      ],
      lesson:'Silkin lends up to 2 Power from an outer bridge to a friend in the middle at scoring. The bat stays put. Think about what is left on the outer bridge.',
      tasks:['Send Power to the middle.', 'Lead the middle and an outer bridge.'],
      tips:['Place Silkin on an outer bridge. Mossum can receive its Power from the middle.', 'Look for the empty outer bridge. Even after sharing, Silkin can lead it.'],
      deck:'silkin sootveil mimble mossum tovo gloamer quillow hushkin sablefin veloura moonstitch revenor',
    },
    {
      title:'The light at the quay', witness:'tidewhisk', token:'A blue bead',
      beats:[
        'Tidewhisk offers a bead as blue as a deep pool. Kes holds it up like a lens. Through its eye a light winks from the quay.',
        'Harbrook has hung a lamp where wet travellers can find it. Beside it stands a little mole. She has carried a toolbox all this way. It is still fastened.',
        'The boat touches the quay. Nobody gets off. Marn puts her toolbox down and sits a little way away, feet swinging above the water.'
      ],
      lesson:'Skifflet takes a hurt friend to the next bridge after scoring, looking left first. Harbrook welcomes the first arrival with healing. Make sure a space is free.',
      tasks:['Ferry Shaleback to Harbrook.', 'Bring Shaleback to either shore.'],
      tips:['Put Skifflet behind Shaleback. It will row left after scoring.', 'Wake Moorla on the right, or use Skifflet to carry Shaleback left.'],
      deck:'skifflet reedpip brinebud dabbin tovo skifer harbrook moorla swashle tollfin deepchorus tidewhisk',
    },
  ];
  const homeDeck = i => chapters[i].deck.split(' ');
  const loans = [
    {name:'Take my place',face:'clapper',tip:'Let Clapper share the hit. Save Tovo for a footprint.',
      ids:'tovo clapper ombi askefroe pipple mossum skifer rillik tuffel gatelin agerly aegisaur'},
    {name:'Pass the spark',face:'scuttlejaw',tip:'Cindrel bites first. Scuttlejaw can reach the friend behind.',
      ids:'scuttlejaw filament cindrel scoriax pyrrit mirrow zipzap pipple rillik skifer emberhorn kazrith'},
    {name:'Room to grow',face:'dewlap',tip:'Keep Dewlap beside a healer. Let Silkin share Power with the middle.',
      ids:'silkin dewlap mossum nubbin pipple skifer swashle harbrook bulo agerly thalmora tuffel'}
  ];
  const names = ['West','Middle','East'];
  const plan = (...entries) => ({plays:entries.map(([id,lane,cover])=>({id,lane,...(cover && {cover:true})}))});
  function exercise(index) {
    const i = Math.floor(index/3), second = index%3 === 1;
    const round = [3,6,4,3,3,second?5:4][i];
    let state = B.createMatch(0,{bridges:true, wayHome:true, stage:{rounds:round,wakes:0},
      traits:i===3?['spring','highground','smallfolk']:[], random:()=>.5});
    // Materialise prior plays through the same engine as the player's draft.
    function prepare(seat, plays) {
      const side = state.sides[seat];
      side.hand = plays.plays.map(p=>p.id); side.deck = []; side.energy = 7;
    }
    function setup(us,them=plan(),at=round-1) {
      state.round = at;
      prepare(0,us); prepare(1,them);
      state = B.resolveRound(state,[us,them],false).state;
      for (const s of state.sides) s.points = 0;
    }
    state.round = round;
    let hand, foe=plan();
    switch(i) {
      case 0:
        setup(plan(['ombi',1],['mossum',1]),plan(['askefroe',1]));
        hand=second?['clapper','skifer','tovo','pipple']:['skifer','tovo','wicket'];
        foe=plan(['pearlback',1]); break;
      case 1:
        hand=second?['mirrow','scoriax','pyrrit','snuffin']:['pyrrit','scoriax','snuffin'];
        foe=second?plan(['revling',0],['skifer',1],['mossum',2]):plan(['revling',0],['skifer',1]); break;
      case 2:
        setup(plan(['skifer',1]),plan(['revling',1]));
        hand=second?['cindervale','agerly','pipple','dewlap']:['agerly','dewlap','loftling'];
        foe=plan(['mossum',1]); break;
      case 3:
        setup(plan(['ombi',0],['pipple',2]));
        hand=['prismill','sundial','lenslet'];
        foe=plan(['wicket',0],['snuffin',2]); break;
      case 4:
        setup(plan(['mossum',1]));
        hand=second?['silkin','pipple','mimble']:['silkin','sootveil'];
        foe=second?plan(['skifer',1],['revling',0]):plan(['skifer',1]); break;
      case 5:
        if (second) setup(plan(['moorla',2]),plan(),round-2);
        setup(plan(['harbrook',0],['skifer',1]),plan(['pipple',1]));
        if (second) state.sides[0].wakes=1;
        hand=second?['skifflet','reedpip','brinebud']:['skifflet','brinebud']; break;
    }
    // The setup explains the scar and footprint. It is not a scored turn
    // played by this player, and cannot grant a star, a Bond or a memory.
    state.history = [];
    prepare(1,foe);
    state.sides[0].hand=hand;
    for (const side of state.sides) { side.deck=[]; side.energy=B.energyByRound[round-1]; }
    B.refresh(state);
    return {state,foe};
  }
  function solved(index,state) {
    const i=Math.floor(index/3), second = index%3===1;
    if (index%3===2) return state.outcome===1;
    const {events,lanes}=state.history.at(-1), row=state.sides[0].board;
    const event=kind=>events.find(e=>e.side===0 && e.kind===kind);
    const alive=(id,lane)=>row[lane].some(u=>u.id===id && u.life>0);
    switch(i) {
      case 0: return alive('mossum',1) && events.some(e=>e.side===0 && e.protectedId==='mossum') && (!second || lanes[1].winner===1);
      case 1: return !!event('spark')?.amount && (!second || !!event('reflect')?.amount);
      case 2: return alive('skifer',1) && !!(event('heling') || event('emberdust'));
      case 3: return event('home_prismill')?.to==='highground' && (second || event('home_prismill').lane===0);
      case 4: return !!event('home_silkin') && (!second || (lanes[1].winner===1 && [0,2].some(l=>lanes[l].winner===1)));
      case 5: return (alive('skifer',0) && !!event('haven')?.amount) ||
        (second && alive('skifer',2) && !!event('home_moorla'));
    }
    return false;
  }
  // Only the six-turn chapters need a bookmark. Rebuild the board from its
  // deal and submitted choices, keeping ordinary campaign saves separate.
  const key='animyth.crossing.v1';
  const store=()=>A.portal?.storage ?? globalThis.localStorage;
  const random=start=>()=>((start=(Math.imul(start,1664525)+1013904223)>>>0)/4294967296);
  function deal(index,seed,deck,call) {
    if(index%3!==2) return exercise(index);
    const i=Math.floor(index/3);
    return {state:B.createMatch(i,{deck,random:random(seed),foe:homeDeck((i+1)%6),bridges:true,wayHome:true,
      place:H.realms[i],keeper:i%5,pace:2,calls:[call,null]})};
  }
  // The host calls this only with a bounded record from H.clean. The server
  // chooses both the opposing deck and every move on the opposing side.
  function verify(index,record,owns,canCall) {
    if (!record || (record.call && !canCall(record.call)) ||
        (record.deck && !record.deck.every(owns)) || (record.mix!=null && !loans[record.mix])) return false;
    try {
      const deck=record.deck ?? (record.mix==null?homeDeck(Math.floor(index/3)):loans[record.mix].ids.split(' '));
      const match=deal(index,record.seed,deck,record.call??null);
      let state=match.state;
      for (const move of record.rounds) {
        state=B.resolveRound(state,[move,match.foe??B.chooseBot(state)],false).state;
      }
      return state.outcome!==null && solved(index,state);
    } catch { return false; }
  }
  function create(index, own=false, practice=false, mix=null, saved=null) {
    const i=Math.floor(index/3), trial=index%3, chapter=chapters[i];
    const loan=!own || trial!==2 || !C.deck();
    const deck=loan?(loans[mix]?.ids.split(' ') ?? homeDeck(i)):C.deck();
    const seed=saved?.seed ?? Math.floor(Math.random()*4294967296);
    const match=deal(index,seed,deck,A.awakener?.call?.() ?? null);
    const goal=chapter.tasks[trial];
    const home={index,practice,loan,goal,hint:loans[mix]?.tip ?? (index===0 ? 'Play Shaleback in the middle.' : goal ?? 'Win this crossing.')};
    let current=match.state;
    const mark={index,seed,mix,own:!loan,deck,call:current.sides[0].call,rounds:[]};
    if (saved) {
      if (saved.call!==mark.call || saved.deck?.join(' ')!==deck.join(' ')) return null;
      for (const plan of saved.rounds) {
        current=B.resolveRound(current,[plan,B.chooseBot(current)],false).state;
        if (current.outcome!==null) return null;
        mark.rounds.push(plan);
      }
    }
    const run={state:current, place:H.realms[i],home,loan:true,
      rival:{training:true,realm:H.realms[i],title:cards[chapter.witness].name,line:chapter.title,warden:chapter.witness},
      // Reusing run.state would also reuse the bot's last turn and the proof
      // of the previous attempt. Only the player's choice of crossing carries over.
      restart(){
        const fresh=create(index,!loan,practice,mix);
        fresh.home.invite=home.invite;
        fresh.start();
        return fresh;
      },
      start(){
        // A new battle replaces its bookmark immediately, even before turn 1.
        // Merely opening the map to inspect a saved game must preserve it.
        if (saved || practice || trial!==2) return;
        try {
          if (JSON.parse(store().getItem(key))?.index===index) store().removeItem(key);
        } catch { /* Storage is optional. */ }
      },
      async round(){return {bot:match.foe ?? B.chooseBot(current)};},
      adopt(next,plan){
        current=next;
        if (practice || !plan) return;
        // Never save the opponent's hand, scores, or an unfinished animation.
        mark.rounds.push(plan);
        if (current.outcome!==null) home.proof={seed,rounds:mark.rounds,call:mark.call,...(loan?{mix}:{deck})};
        if (trial!==2) return;
        run.state=current;
        try {
          if (current.outcome===null) store().setItem(key,JSON.stringify(mark));
          else store().removeItem(key);
        } catch { A.ui?.say?.('ani','Keep this tab open. Your device could not save the crossing.'); }
      },
    };
    return run;
  }
  function resume(index) {
    try {
      const saved=JSON.parse(store().getItem(key));
      if (!saved || saved.index!==index || index%3!==2 || index!==get().step-1 || !A.campaign.ended() ||
          !Number.isInteger(saved.seed) || !Array.isArray(saved.rounds) || saved.rounds.length<1 || saved.rounds.length>5 ||
          !(saved.mix===null || (Number.isInteger(saved.mix) && loans[saved.mix]))) return null;
      return create(index,saved.own,false,saved.mix,saved);
    } catch { return null; }
  }
  function settle(home,state) {
    const {index,practice,loan}=home, i=Math.floor(index/3), trial=index%3;
    home.success=solved(index,state);
    home.revisit = !practice && H.count(get(),i)===3 && trial<2 ? i : null;
    if (!home.success) {
      const last=state.history.at(-1);
      if (i===0 && trial<2 && !last.events.some(e=>e.side===0 && e.protectedId==='mossum'))
        return 'Mossum had no guard. '+chapters[i].tips[trial];
      const lost=last.lanes.findIndex(l=>l.winner<0);
      return chapters[i].tips[trial] ?? (lost<0 ? 'Hold one more bridge before the final clash.' :
        names[lost]+' slipped away by '+(last.lanes[lost].totals[1]-last.lanes[lost].totals[0])+' Power. Save a Wake or a defender for it.');
    }
    if (practice || !A.campaign.ended()) return 'Crossing complete. The borrowed legends will be waiting after Haven.';
    if (home.settled) return home.report;
    home.settled=true;
    const saved=C.read().wayHome;
    const before=H.earned(saved);
    const action=index===saved.step-1 ? {type:'clear',index} :
      trial<2 && loan ? {type:'badge',index:i,badge:trial} : {type:'replay'};
    const after=C.homeAction({...action,crossing:index,proof:home.proof});
    const rescued=state.history.flatMap(r=>r.events).find(e=>e.side===0 && e.protectedId &&
      state.sides[0].board.flat().some(u=>u.id===e.protectedId));
    if (rescued) C.homeAction({type:'rescue',card:rescued.protectedId});
    const played=A.journey.participants(state.history,new Set(Object.keys(after.cards)));
    C.addBond(played,state.history,H.realms[i]);
    const fresh=H.earned(after.wayHome).find(id=>!before.includes(id));
    A.ui?.refreshCollection();
    return fresh ? cards[fresh].name+' joined you. '+(trial===2?'You found '+chapters[i].token.toLowerCase()+'.':'The path is open.') : 'Crossing complete.';
  }
  function story(id) {
    const d=text[id], location=id==='tovo'||id==='marn'?'Haven':A.factions[cards[id].faction].name;
    const combos = globalThis.AnimythHomeCombos[id];
    const hint = ({id:other,tip},counter=false) => `<div class="home-tip">${thumb(other)}<p><b>${counter?'Counter · ':''}${cards[other].name}</b><br>${tip}</p></div>`;
    return `<details class="ch-road"><summary>Try a combination</summary>
      ${combos.pairs.map(item=>hint(item)).join('')}${hint(combos.counter,true)}</details>
      <details class="ch-road"><summary>${d.title}</summary>
      <p>${location} · ${d.home}</p>${d.story.map(page=>`<p><b>${page.h}</b><br>${page.p}</p>`).join('')}
      <p><b>Secret</b> · ${d.secret}</p></details>`;
  }
  const get=()=>C.read().wayHome;
  const thumb=id=>`<img alt="" src="assets/thumbs/${id}.webp">`;
  const count=()=>H.earned(get()).length;
  const endingTitle='A little room';
  const filmTimes={bastion:'1:58',ember:'2:06',grove:'1:58',lumen:'1:58',veil:'1:53',tide:'2:12',haven:'2:25'};
  // Read the same rewards as the map, including choices made on older saves.
  // Reaching the final page alone does not mean the boot has been mended.
  function films(d=get()) {
    if (!A.campaign.ended()) return [];
    const earned=new Set(H.earned(d)), list=[];
    for (const [i,realm] of H.realms.entries()) {
      if (d.picks[i].length!==3 || !earned.has(H.fixed[i][2])) return list;
      list.push({id:'home-'+realm,title:chapters[i].title,time:filmTimes[realm]});
    }
    if (d.companion && earned.has('marn')) list.push({id:'home-haven',title:endingTitle,time:filmTimes.haven});
    return list;
  }
  function filmButton({id,title,time}) {
    return `<button type="button" class="home-watch" data-chapter-film="${id}" aria-haspopup="dialog">
      <img alt="" loading="lazy" src="assets/film/chapters/${id}-tile.jpg?v=home1">
      <span><small>${AnimythLocale.t('storyWatch')}${time?' · '+time:''}</small>${title}</span>
      <svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" stroke="currentColor" fill="none"/><path d="M13 9L24 16L13 23Z" fill="currentColor"/></svg>
    </button>`;
  }
  function shelf() {
    const film = A.campaign.ended() && A.homeArrival, unlocked=films();
    return `<div class="home-row"><button type="button" class="home-shelf" data-way-home>${thumb('tovo')}<span><small>${A.campaign.ended()?'After Haven · '+count()+' / 50':'Try a borrowed deck'}</small>The Way Home</span><b aria-hidden="true">›</b></button>
      ${film ? `<button type="button" data-home-film aria-haspopup="dialog" aria-label="${AnimythLocale.t('homeWatch')}" title="${AnimythLocale.t('homeWatch')}"><svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" stroke="currentColor" fill="none"/><path d="M13 9L24 16L13 23Z" fill="currentColor"/></svg></button>` : ''}</div>
      ${unlocked.length ? `<details class="home-films"><summary>The Way Home films<small>${unlocked.length} / 7</small></summary>${unlocked.map(filmButton).join('')}</details>` : ''}`;
  }
  const invited=()=> {
    if (typeof location==='undefined' || A.portal?.active) return false;
    const params=new URLSearchParams(location.search);
    return params.get('wayhome')==='1' && ['0','4'].includes(params.get('trial'));
  };
  function open(revisit=null,invite=false,example=null,fromGlobe=false) {
    if (A.rivalRun || document.querySelector('.home-map[open]')) return;
    const dialog=document.createElement('dialog');
    dialog.className='home-map';
    dialog.setAttribute('aria-labelledby','home-title');
    document.body.append(dialog);
    dialog.onclose=()=>dialog.remove();
    function close() {
      dialog.close();
      if (fromGlobe) {
        A.world?.refresh();
        document.querySelector('[data-home-continue]')?.focus({preventScroll:true});
        return;
      }
      if (!invite) { A.chronicle.library(); return; }
      const url=new URL(location.href);
      url.searchParams.delete('trial');
      location.replace(url.href);
    }
    dialog.oncancel=e=>{e.preventDefault();close();};
    dialog.onkeydown=e=>e.stopPropagation();
    const practice=invite || !A.campaign.ended();
    let demo=example ?? (invite?Number(new URLSearchParams(location.search).get('trial')):0);
    let companion='', knock=0, selected=revisit, bookmark;
    const button=(label,action,style='')=>`<button type="button" class="home-act ${style}" data-go="${action}">${label}</button>`;
    const borrow=index=>`<details class="home-loans"><summary>Try a combination deck</summary><div class="home-picks">${loans.map(({name,face,tip},n)=>
      `<button type="button" data-go="mix-${index}-${n}">${thumb(face)}<span><b>${name}</b><small>${tip}</small></span></button>`).join('')}</div></details>`;
    function pick(ids,action) {
      return `<div class="home-picks">${ids.map(id=>`<button type="button" data-go="${action}-${id}" title="${cards[id].name}">${thumb(id)}<span><b>${cards[id].name}</b><small>${cards[id].ability.brief}</small></span></button>`).join('')}</div>`;
    }
    function draw() {
      const d=get();
      const completed=d.step===19;
      const pending=H.groups.findIndex((_,i)=>d.picks[i].length<H.count(d,i));
      const next=Math.max(0,d.step-1);
      const i=selected ?? (pending>=0 ? pending : Math.min(5,Math.floor(next/3)));
      const c=chapters[i], realm=H.realms[i];
      const trial=Math.min(2,Math.max(0,next-i*3)), done=H.count(d,i)===3;
      let id=c.witness, title=c.title, words=c.beats[trial], label=A.factions[realm].name+' · '+(trial+1)+' / 3', controls='', task='', tip='', scene='', film;
      if (practice) {
        const spark=demo===4;
        id=spark?'pyrrit':'mossum';title=spark?'Pass the spark':'A friend in front';label='Borrow a deck';
        words=spark?'Reefling is coming from the left. A single bite there can help your friends all the way across the river. Who goes first?':
          'Ombi fell on the bridge. Mossum made it through. Can you protect your little friend when Pearlback arrives?';
        const lesson=chapters[spark?1:0];
        task='One turn · '+lesson.tasks[demo%3];tip=lesson.lesson;
        controls=button('Try a crossing','trial-'+demo,'gold')+button(spark?'Protect Mossum':'Pass the spark','demo-'+(spark?0:4))+
          (invite?button('Go to Kalyra','close'):borrow(2));
      } else if (!d.step) {
        id='tovo';label='Prologue · Haven';title='Three steps';
        words='A single boot steps off the seventh boat. One step. Two. Three. It sneezes. Kes crouches down. “Hello in there.”';
        task='Two claws pull the tongue open. “Mind the cup.”';
        controls=button('Meet Tovo','begin','gold');
      } else if (pending===i) {
        const promised=d.picks[i].length;
        id=H.fixed[i][promised];title=cards[id].name+' joined you';
        label='Choose a companion · '+(promised+1)+' / 3';
        words='Take one friend with you now. The others will wait here. You can earn them all by returning to these bridges.';
        controls=pick(H.options(i).filter(x=>!d.picks[i].includes(x)),'pick');
      } else if (completed && selected==null) {
        id=d.companion?'tovo':'marn';label='Haven · The last guest';title=endingTitle;
        if (!d.companion) {
          const nextArt=new Image();
          nextArt.src='assets/story/home-'+(knock>=2?'dawn':'mend')+'.webp';
        }
        if (d.companion) {
          film=films(d)[6];
          scene='dawn';
          words='Three stitches. A small knot. The rain drums against the leather all night. In the morning, the cup is empty.';
          const missing=H.groups.findIndex((_,j)=>d.badges[j]!==3);
          task='“It rained last night. I had to ask.”';
          controls=button(missing<0?'Revisit the bridges':'Return to '+A.factions[H.realms[missing]].name,'visit-'+Math.max(0,missing),'gold');
        } else if (!companion) {
          film=films(d)[5];
          const first=cards[A.campaign.companion()]?.name ?? 'Kes';
          words=A.chronicle.landmark('tide')+' '+first+' shows Tovo the first step. Who will walk the rest of the way with him?';
          controls=pick(H.fixed.map(group=>group[0]),'walk');
        } else {
          if (knock===2) scene='mend';
          words=knock===0?cards[companion].name+' sits beside the boot. Tovo opens the door just a crack. “Are you here to take it back?”':
            knock===1?'Marn shakes her head. “I came to see if it still keeps the rain out.”':
            'Tovo hands her the little cup. Marn fits the blue bead into the eye of her needle. “Shall we?”';
          controls=button(['Knock once','Knock twice','Mend the boot'][knock],'knock','gold');
        }
      } else if (done) {
        film=films(d)[i];
        label=A.factions[realm].name+' · '+c.token;
        words=c.beats[2]; task='Return with the borrowed cards. Each challenge earns one remaining friend.';
        controls=H.options(i).filter(id=>!d.picks[i].includes(id)).map((id,j)=>
          button((d.badges[i]&(1<<j)?'✓ Replay':'Earn '+cards[id].name)+' · '+c.tasks[j],'trial-'+(3*i+j))).join('')+
          button('Return to the path','next','gold');
      } else {
        if (trial===0 && i>0) film=films(d)[i-1];
        task=trial<2 ? 'One turn · '+c.tasks[trial] : 'Win a six-round battle. Bring your own deck or borrow one from this realm.';
        tip=i===5 && trial===1 ? 'Wake Moorla to pull a wounded neighbour behind her before scoring. Skifflet can also carry a friend, but only after scoring.' :
          trial<2?c.lesson:'Your own deck keeps its current cards. Borrowed cards stay on this crossing.';
        controls=button(trial===2?'Borrow a deck':'Play the crossing','trial-'+next,'gold')+
          (trial===2 && C.deck()?button('Use my deck','own-'+next):'')+(trial===2?borrow(next):'');
        bookmark=trial===2 && resume(next);
        if (bookmark) controls=button('Resume round '+bookmark.state.round,'resume','gold')+
          '<details><summary>Start a new battle</summary><div class="home-actions">'+controls+'</div></details>';
      }
      const nav=!practice && d.step && pending===-1 && (!completed || d.companion || selected!=null);
      dialog.style.setProperty('--home-scene','url("assets/story/'+(practice?(demo===4?'ember':'bastion'):label.includes('Haven')?'ending':realm)+'.webp")');
      dialog.innerHTML=`<div class="home-scene${scene?' home-illustration':''}" style="--portrait:url(assets/${scene?'story/home-'+scene+'.webp':cards[id].art})" ${scene?'role="img" aria-label="'+(scene==='mend'?'Marn and Tovo find the loose stitch.':'Tovo sleeps beside an empty cup on the rain-wet pier.')+'"':'aria-hidden="true"'}></div>
        <div class="home-leaf">
        <header><span>The Way Home</span><small>${practice?'Practice':count()+' / 50'}</small><button type="button" aria-label="Close" data-go="close">×</button></header>
        <section><small>${label}</small><h2 tabindex="-1" id="home-title">${title}</h2><p>${words}</p>
        ${task?`<strong>${task}</strong>`:''}
        ${tip?`<details><summary>How to play</summary><p>${tip}</p></details>`:''}
        <div class="home-actions">${film?filmButton(film):''}${controls}</div></section>
        ${nav?`<nav aria-label="Crossings">${H.realms.map((r,j)=>`<button type="button" data-go="visit-${j}" aria-label="${A.factions[r].name}" aria-current="${i===j && (selected!=null || !completed)}" style="--ink:${A.factions[r].color}" ${j*3>next?'disabled':''}>${A.ui.icon(A.factions[r].mark)}<small>${H.groups[j].filter(card=>H.earned(d).includes(card)).length}/8</small></button>`).join('')}</nav>`:''}
        </div>`;
      dialog.scrollTop=0;
      if (dialog.open) dialog.querySelector('h2').focus({preventScroll:true});
    }
    dialog.onclick=e=>{
      const movie=e.target.closest('[data-chapter-film]');
      if (movie) { A.chronicle.watchFilm(movie); return; }
      const key=e.target.closest('button[data-go]')?.dataset.go;
      if (!key) return;
      const [action,value,mix]=key.split('-');
      if (action==='close') { close(); return; }
      if (action==='demo') demo=Number(value);
      if (action==='visit') selected=Number(value);
      if (action==='next') selected=null;
      if (action==='walk') companion=value;
      if (action==='knock') {
        knock++;
        A.soundscape?.storyCue?.(knock===3?'haven':'door');
        if (knock===3) C.homeAction({type:'finish',card:companion});
      }
      if (action==='begin') C.homeAction({type:'begin'});
      if (action==='pick') { C.homeAction({type:'choose',index:H.groups.findIndex(g=>g.includes(value)),card:value}); selected=null; }
      if (action==='trial' || action==='own' || action==='mix' || action==='resume') {
        const run=action==='resume'?bookmark:create(Number(value),action==='own',practice,mix===undefined?null:Number(mix));
        run.start();
        run.home.invite=invite;
        dialog.close();
        A.rivalRun=run;
        A.world?.close?.();
        document.getElementById('skipOpening').click();
        return;
      }
      A.ui.refreshCollection();
      draw();
    };
    draw();dialog.showModal();
  }
  A.homeChapters={create,resume,exercise,solved,verify,settle,chapters,homeDeck,loans,story,shelf,films,open,invited};
})();
