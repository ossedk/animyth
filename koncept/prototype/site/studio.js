// The public site runs the same wardrobe with a sample collection kept only in the dialog.
(() => {
  const script=new URL(document.currentScript.src), root=new URL('../assets/',script);
  const demo=document.querySelector('#studio-catalogue');
  const A=demo?JSON.parse(demo.textContent):window.Animyth;
  const {cards,forge,outfits,factions,collection}=A;
  const asset=path=>demo?new URL(path,root).href:(A.farArt?.('assets/'+path)??'assets/'+path);
  const marks={moon:['Moon','☾','#c5b6ff'],spark:['Spark','✦','#ffc45c'],leaf:['Leaf','❧','#abed89'],wave:['Tide','≈','#6de9ff'],sun:['Dawn','☀','#fff587'],prism:['Prism','◆','#ff93c4']};
  const heroes=['tan-curly-chestnut-grove-mossum','beige-long-silver-veil-rillik'];
  // Sample Awakeners for the public wardrobe, one per portrait. Made-up names, never a player's.
  const samples={
    'tan-curly-chestnut-grove-mossum':'Riverfinder','beige-long-silver-veil-rillik':'Moonsong',
    'brown-puffs-black-ember-ombi':'Emberheart','beige-short-copper-ember-ombi':'Sparkrunner','tan-braids-brown-ember-rillik':'Ironguard',
    'olive-long-blue-tide-rillik':'Tidecaller','ebony-short-black-tide-rillik':'Mistrider','porcelain-ponytail-blond-tide-mossum':'Skydancer',
    'ebony-braids-black-grove-mossum':'Thornkeeper','porcelain-bun-copper-grove-ombi':'Leafweaver',
    'brown-curly-rose-veil-mossum':'Starwhisper','olive-scarf-black-veil-ombi':'Shadowseeker',
    'olive-short-brown-bastion-mossum':'Stonewatcher','porcelain-braids-blond-bastion-ombi':'Braveshield','ebony-bun-silver-bastion-rillik':'Silverwing',
    'tan-ponytail-blond-lumen-ombi':'Dawnlight','brown-scarf-black-lumen-rillik':'Brightsage','beige-curly-chestnut-lumen-mossum':'Goldbloom'
  };
  const realmOf=key=>key.split('-')[3];
  const routes=['left','centre','right'];
  const example={kind:'last',round:5,lane:0,realm:'veil',other:'mirrow'};
  let bundle;
  function loadFigure(){
    if(!bundle)bundle=new Promise((resolve,reject)=>{
      const tag=document.createElement('script');
      tag.src=new URL('wardrobe.bundle.js'+script.search,script).href;
      tag.onload=()=>resolve(window.AnimythFigure);tag.onerror=()=>{bundle=null;reject()};
      document.head.append(tag);
    });
    return bundle;
  }
  // The lightweight viewer displays actual camera renders from the Tripo
  // exports. It retains only the selected outfit's decoded sheet.
  function turntable(canvas,fail){
    const owner=new AbortController(),windowBox=document.createElement('div');
    windowBox.className='ks-window';
    canvas.before(windowBox);
    const on=(event,listener)=>canvas.addEventListener(event,listener,{signal:owner.signal});
    let source,sheet,angle=0,drag=null,frame=0,pin,unit=0,w,h;
    const full=2*Math.PI;
    function fit(){
      w=canvas.clientWidth;h=canvas.clientHeight;
      // The camera sheets put the feet 4% above the frame. With --floor the
      // figure shrinks from the head down so the pedestal shows under it.
      const floor=Math.min(.4,Math.max(0,parseFloat(getComputedStyle(canvas).getPropertyValue('--floor'))||0));
      const base=Math.min(h/400,w/336),scale=base*Math.min(1,(1-floor)/.959);
      unit=scale*400/1.09;
      Object.assign(windowBox.style,{width:336*scale+'px',height:400*scale+'px',left:(w-336*scale)/2+'px',top:(h-400*base)/2+'px'});
      draw();
    }
    function paint(){
      frame=0;
      if(!w||!h||!sheet||owner.signal.aborted)return;
      const i=(Math.round(angle*24/full)%24+24)%24;
      sheet.style.transform='translate3d('+(-(i%6)*100/6)+'%,'+(-Math.floor(i/6)*25)+'%,0)';
      if(pin){
        const theta=i*full/24,[up,side]=pin.place;
        pin.label.hidden=Math.cos(theta)<.65;

        Object.assign(pin.label.style,{left:(w/2+unit*(.18*Math.sin(theta)-side*Math.cos(theta)))+'px',
          top:(h/2-unit*(up-.022))+'px',fontSize:Math.max(14,.092*unit)+'px',transform:'translate(-50%,-50%) scaleX('+Math.cos(theta)+')'});
      }
      if(!canvas.dataset.ready){canvas.dataset.ready='true';canvas.removeAttribute('aria-busy')}
    }
    function draw(){if(!frame&&!owner.signal.aborted)frame=requestAnimationFrame(paint)}
    function turn(by){angle=by===0?0:angle+by;draw()}
    const resize=new ResizeObserver(fit);resize.observe(canvas);fit();
    on('pointerdown',e=>{if(e.isPrimary){canvas.setPointerCapture(e.pointerId);drag=e.clientX}});
    on('lostpointercapture',()=>drag=null);
    on('pointermove',e=>{
      if(!e.isPrimary||drag===null||drag===e.clientX)return;
      turn((drag-e.clientX)*5/canvas.clientWidth);drag=e.clientX;
    });
    on('keydown',e=>{
      if(['ArrowLeft','ArrowRight','Home'].includes(e.key)){
        e.preventDefault();turn(e.key==='Home'?0:e.key==='ArrowLeft'?-full/24:full/24);
      }
    });
    return {turn,async update(url,attachment){
      pin=attachment;
      if(url===source){draw();return}
      source=url;sheet=null;angle=0;delete canvas.dataset.ready;
      canvas.setAttribute('aria-busy','true');
      const img=new Image();img.src=url;
      try{
        await img.decode();
        if(source===url&&!owner.signal.aborted){sheet=img;sheet.alt='';windowBox.replaceChildren(sheet);draw()}
      }catch{if(source===url&&!owner.signal.aborted)fail()}
    },dispose(){owner.abort();resize.disconnect();cancelAnimationFrame(frame);windowBox.remove();sheet=null}};
  }
  function describe(m) {
    const where=m.realm?factions[m.realm].name+' · ':'';
    const deed={arrival:'Joined you',lead:'Joined the winning side',stand:'Held the bridge',last:'Held with 1 Health',help:'Gave Power'}[m.kind];
    return where+'Round '+m.round+' · '+routes[m.lane]+' bridge — '+deed+(m.other?(m.kind==='help'?' to ':' against ')+cards[m.other].name:'')+'.';
  }
  const symbol=motif=>Object.hasOwn(marks,motif)?`<span class="ks-gem" style="--jewel:${marks[motif][2]}" aria-label="${marks[motif][0]} keepsake">${marks[motif][1]}</span>`:'';
  function publicBond(id,progress){
    const book=progress.books[id];
    if(!book?.motif || !book.share)return null;
    const m=book.pinned??book.first;
    return {motif:book.motif,greeting:book.greeting,linked:progress.pair===id,realm:m?.realm??null};
  }
  // Each Tripo hero maps to one exact portrait, including the outfit:
  // assets/awakener/tripo/hero-<portrait>.glb with its camera sheet beside it.
  // All 18 Awakeners stand in every outfit, except the looks still waiting for their model.
  const modelled=[
    'brown-puffs-black-ember-ombi','beige-short-copper-ember-ombi','tan-braids-brown-ember-rillik',
    'olive-long-blue-tide-rillik','ebony-short-black-tide-rillik','porcelain-ponytail-blond-tide-mossum',
    'tan-curly-chestnut-grove-mossum','ebony-braids-black-grove-mossum','porcelain-bun-copper-grove-ombi',
    'beige-long-silver-veil-rillik','brown-curly-rose-veil-mossum','olive-scarf-black-veil-ombi',
    'olive-short-brown-bastion-mossum','porcelain-braids-blond-bastion-ombi','ebony-bun-silver-bastion-rillik',
    'tan-ponytail-blond-lumen-ombi','brown-scarf-black-lumen-rillik','beige-curly-chestnut-lumen-mossum'
  ];
  const awaited=new Set([
    'beige-long-silver-veil-rillik-o-ember',
    'beige-long-silver-veil-rillik-o-grove',
    'beige-long-silver-veil-rillik-o-starborn',
    'beige-long-silver-veil-rillik-o-stormfeather',
    'beige-short-copper-ember-ombi-o-starborn',
    'beige-short-copper-ember-ombi-o-stormfeather',
    'beige-short-copper-ember-ombi-o-wavecrest',
    'brown-curly-rose-veil-mossum-o-bastion',
    'brown-curly-rose-veil-mossum-o-dragonscale',
    'brown-curly-rose-veil-mossum-o-ember',
    'brown-curly-rose-veil-mossum-o-tide',
    'brown-curly-rose-veil-mossum-o-wavecrest',
    'brown-puffs-black-ember-ombi-o-bastion',
    'brown-puffs-black-ember-ombi-o-dragonscale',
    'brown-puffs-black-ember-ombi-o-grove',
    'brown-puffs-black-ember-ombi-o-stormfeather',
    'brown-puffs-black-ember-ombi-o-tide',
    'brown-scarf-black-lumen-rillik-o-stormfeather',
    'brown-scarf-black-lumen-rillik-o-tide',
    'brown-scarf-black-lumen-rillik-o-veil',
    'ebony-bun-silver-bastion-rillik-o-grove',
    'olive-long-blue-tide-rillik-o-bastion',
    'olive-long-blue-tide-rillik-o-ember',
    'olive-long-blue-tide-rillik-o-grove',
    'olive-long-blue-tide-rillik-o-lumen',
    'olive-long-blue-tide-rillik-o-starborn',
    'olive-long-blue-tide-rillik-o-veil',
    'olive-scarf-black-veil-ombi-o-ember',
    'olive-scarf-black-veil-ombi-o-lumen',
    'olive-scarf-black-veil-ombi-o-tide',
    'olive-short-brown-bastion-mossum-o-dragonscale',
    'olive-short-brown-bastion-mossum-o-ember',
    'olive-short-brown-bastion-mossum-o-stormfeather',
    'porcelain-braids-blond-bastion-ombi-o-dragonscale',
    'porcelain-braids-blond-bastion-ombi-o-ember',
    'porcelain-braids-blond-bastion-ombi-o-grove',
    'porcelain-braids-blond-bastion-ombi-o-lumen',
    'porcelain-braids-blond-bastion-ombi-o-tide',
    'porcelain-braids-blond-bastion-ombi-o-veil',
    'porcelain-braids-blond-bastion-ombi-o-wavecrest',
    'porcelain-bun-copper-grove-ombi-o-dragonscale',
    'porcelain-bun-copper-grove-ombi-o-ember',
    'porcelain-bun-copper-grove-ombi-o-tide',
    'porcelain-bun-copper-grove-ombi-o-veil',
    'porcelain-bun-copper-grove-ombi-o-wavecrest',
    'porcelain-ponytail-blond-tide-mossum-o-bastion',
    'porcelain-ponytail-blond-tide-mossum-o-dragonscale',
    'porcelain-ponytail-blond-tide-mossum-o-starborn',
    'tan-braids-brown-ember-rillik-o-grove',
    'tan-braids-brown-ember-rillik-o-lumen',
    'tan-braids-brown-ember-rillik-o-starborn',
    'tan-braids-brown-ember-rillik-o-stormfeather',
    'tan-braids-brown-ember-rillik-o-tide',
    'tan-braids-brown-ember-rillik-o-veil',
    'tan-braids-brown-ember-rillik-o-wavecrest',
    'tan-curly-chestnut-grove-mossum-o-lumen',
    'tan-curly-chestnut-grove-mossum-o-tide',
    'tan-curly-chestnut-grove-mossum-o-veil',
    'tan-curly-chestnut-grove-mossum-o-wavecrest',
    'tan-ponytail-blond-lumen-ombi-o-bastion',
    'tan-ponytail-blond-lumen-ombi-o-dragonscale',
    'tan-ponytail-blond-lumen-ombi-o-ember',
    'tan-ponytail-blond-lumen-ombi-o-grove',
    'tan-ponytail-blond-lumen-ombi-o-starborn',
    'tan-ponytail-blond-lumen-ombi-o-stormfeather',
    'tan-ponytail-blond-lumen-ombi-o-tide',
    'tan-ponytail-blond-lumen-ombi-o-veil',
    'tan-ponytail-blond-lumen-ombi-o-wavecrest',
  ]);
  const figures={has(key){
    const [look,worn]=String(key??'').split('-o-');
    return modelled.includes(look) && (worn===undefined || worn in outfits && worn!==realmOf(look)) && !awaited.has(key);
  }};
  // The painted finish of a hero's own pieces, by outfit; row in garments.webp.
  const ownFinish={dragonscale:['Dragon',0],ember:['Ember',2],tide:['Tide',3],grove:['Leaf',4],veil:['Star',5],bastion:['Shield',6],lumen:['Sun',7]};
  const heroLook=hero=>(hero?.plain??hero?.portrait)?.match(/ready\/([a-z-]+)\.webp$/)?.[1];
  function open(start,after){
    if(document.querySelector('.ks-dialog[open]'))return;
    const hero=demo?null:A.awakener.get(), saved=demo?null:collection.read();
    const available=Object.keys(demo?cards:saved.cards);
    let id=available.includes(start)?start:available.find(key=>key===saved?.pair)
      ??available.find(key=>key===saved?.favorite)??(demo?'forgepup':available.find(key=>saved.bond[key])??available[0]);
    const dialog=document.createElement('dialog');
    dialog.className='ks-dialog';dialog.setAttribute('aria-label','Wardrobe and legend memories');
    dialog.innerHTML=`<div class="ks-inside">
      <header class="ks-top"><strong>${demo?'Try the wardrobe':'Your collection'}</strong>
      <button type="button" class="ks-x" aria-label="Close wardrobe" data-exit>×</button></header>
      <section class="ks-stage">
        <img class="ks-wait" alt="" hidden>
        <canvas tabindex="0" aria-label="3D figure. Drag or use arrow keys to turn"></canvas>
        <div class="ks-seal" hidden></div>
        <div class="ks-fallback" hidden><div class="ks-print"><img alt="Awakener portrait"><span class="ks-joint"></span></div></div>
        <div class="ks-animal" hidden></div>
        <div class="ks-display" hidden><img alt=""></div>
        <img class="ks-pedestal" src="${asset('awakener/pedestal.webp')}" alt="">
        <div class="ks-turn" hidden><button type="button" data-turn="-1" aria-label="Turn left">↶</button><button type="button" data-turn="0">Front</button><button type="button" data-turn="1" aria-label="Turn right">↷</button></div>
      </section>
      <section class="ks-panel">
        <nav><button data-tab="figure" ${demo||hero?'':'disabled'}>Wardrobe</button><button data-tab="bond" ${id?'':'disabled'}>Memories</button></nav>
        <div class="ks-scroll"></div>
        <footer><span role="status"></span>${demo?'<a href="https://play.animyth.gg/">Play Animyth</a>':'<button data-apply>Save look</button>'}</footer>
      </section></div>`;
    const q=s=>dialog.querySelector(s);
    let canvas=q('canvas');
    const panel=q('.ks-scroll'),pet=q('.ks-animal'),status=q('[role=status]');
    const allowed=demo?Object.keys(outfits):A.awakener.outfits();
    const worn=hero && allowed.includes(hero.outfit)?hero.outfit:hero?.realm;
    const relic=demo?null:A.awakener.artifact();
    const gear={shape:'owl',material:'gold',realm:'grove'};
    for(const k in gear)gear[k]=saved?.wardrobe[k]??relic?.[k]??hero?.[k]??gear[k];
    const draft=new Map();
    const book=key=>{
      if(!draft.has(key))draft.set(key,demo?{motif:'moon',first:key==='forgepup'?example:{kind:'lead',round:2,lane:1,realm:cards[key].faction},recent:[],greeting:'bow'}:{...collection.book(key,saved)});
      return draft.get(key);
    };
    let section=(start || (!demo&&!hero)) && id?'bond':'figure',look=demo?heroes[0]:heroLook(hero), outfit=worn??'dragonscale';
    let viewer,loading=false,failed=false,portrait=false,paired=demo?(start?id:null):saved.pair;
    const android=/Android/i.test(navigator.userAgent);
    let light=android,modeGeneration=0,zoom=false;
    const clothingSlots={cape:'Cape',cuffs:'Bracers',belt:'Belt',boots:'Boots'};
    // Every hero: each piece in its outfit's own finish or Steel. Leaf Cloak and
    // Shield are separate Tripo garments, fitted to each hero's own skeleton.
    const variants={cape:['ruby','silver','leaf'],cuffs:['ruby','silver','shield'],belt:['ruby','silver'],boots:['ruby','silver']};
    const extras={leaf:'Leaf Cloak',shield:'Shield'};
    for(const key in clothingSlots){
      const choice=saved?.wardrobe?.[key];
      gear[key]=variants[key].includes(choice)?choice:'ruby';
    }
    function switchViewer(){
      modeGeneration++;
      viewer?.dispose();viewer=null;loading=false;
      const fresh=canvas.cloneNode(false);
      delete fresh.dataset.ready;fresh.removeAttribute('aria-busy');
      canvas.replaceWith(fresh);canvas=fresh;
    }
    const presets=demo?[null,null,null]:[...saved.looks];
    let favourite=demo?null:saved.favouriteLook, selectedSlot=0, compare=false;
    const original={outfit,paired,...gear};
    const mantles=['grove','ember','tide','veil','bastion','lumen','dragonscale','wavecrest','stormfeather','starborn'];
    const score=key=>demo?10:saved.bond[key]??0;
    const giftLevel=demo?10:Math.max(0,...Object.values(saved.bond));
    const unlocked=(type,n)=>type==='shape'?[0,1,1,3,3,3,6,6,10,10][n]:type==='material'?[0,1,1,3,3,6,6,10][n]:[0,1,3,3,6,10][n];
    const options=(type,entries,value)=>Object.entries(entries).map(([v,label],i)=>{
      const lock=type && giftLevel<unlocked(type,i) && v!==relic?.[type] && v!==saved?.wardrobe[type] && !(type==='realm'&&v===hero?.realm);
      return `<option value="${v}" ${value===v?'selected':''} ${lock?'disabled':''}>${label}${lock?' · '+unlocked(type,i)+' battles':''}</option>`
    }).join('');
    const dropdown=(key,label,html)=>`<label>${label}<select data-field="${key}">${html}</select></label>`;
    const button=(key,value,name,active,disabled=false)=>`<button type="button" data-${key}="${value}" aria-pressed="${active}" ${disabled?'disabled':''}>${name}</button>`;
    const img=(item=gear)=>asset('awakener/forge/'+item.material+'-'+item.shape+'-'+item.realm+'.webp');
    const base=()=>demo?realmOf(look):hero?.realm;
    const currentOutfit=()=>compare?original.outfit:outfit;
    const artKey=()=>look && look+(currentOutfit()===base()?'':'-o-'+currentOutfit());
    // The stamp of this script, so a new release never meets a cached older model.
    const modelUrl=key=>asset('awakener/tripo/'+key+'.glb')+script.search;
    const model=()=>!failed && figures.has(artKey()) && 'hero-'+artKey();
    function outfitControls(){
      if(!model()||light||portrait)return '';
      return button('zoom','toggle',zoom?'Full length':'Inspect',zoom)+'<button type="button" data-salute>Greet</button>';
    }
    function garmentControls(){
      if(!model()||light||portrait)return '';
      const item=compare?original:gear,own=ownFinish[currentOutfit()]??['Own',0];
      // Gold medallions: tap one to cycle its piece through the outfit's own finish, Steel and any Tripo garment.
      return `<div class="ks-garments" role="group" aria-label="${outfits[currentOutfit()]?.name??'Outfit'} pieces">
        ${Object.entries(clothingSlots).map(([field,label],i)=>{
          const value=item[field],name=extras[value]??(value==='silver'?'Steel':own[0]);
          const row=value==='silver'?1:own[1];
          return `<button type="button" data-garment="${field}" data-style="${value}" aria-pressed="${value!=='ruby'}" ${compare?'disabled':''} aria-label="${label}: ${name}. Tap to switch">
            <span class="ks-medal" style="${extras[value]?'':'background-position:'+i*100/3+'% '+row*100/7+'%'}"></span><small>${label}</small><b>${name}</b></button>`;
        }).join('')}
        <p>Tap a medal to change a piece: ${own[0]}, Steel, Leaf Cloak or Shield. Your card keeps its original art.</p></div>`;
    }
    function preview(){
      const url=model(),show=!!url && !portrait && section==='figure';
      canvas.hidden=!show;q('.ks-turn').hidden=!show;
      q('.ks-fallback').hidden=show||section!=='figure';
      q('.ks-stage').dataset.figure=url||'';q('.ks-stage').toggleAttribute('data-stand',!!url);q('.ks-stage').dataset.mode=light?'light':'live';
      q('.ks-stage').dataset.realm=section==='bond'?cards[id]?.faction:base();
      q('.ks-stage').style.setProperty('--stage-tone',factions[q('.ks-stage').dataset.realm]?.color??'#84c8a9');
      const waiting=q('.ks-wait');
      waiting.hidden=!show;
      if(show){
        const art=asset('awakener/ready/'+artKey()+'.webp');
        if(waiting.getAttribute('src')!==art)waiting.src=art;
      }
      const seal=q('.ks-seal');seal.hidden=true;
      const item=compare?original:gear;
      q('.ks-display').hidden=section!=='figure';
      if(section==='figure'){
        if(q('.ks-display img').getAttribute('src')!==img(item))q('.ks-display img').src=img(item);
        q('.ks-display img').alt=forge.materials[item.material]+' '+forge.shapes[item.shape]+' · '+factions[item.realm].name;
      }
      if(!show){
        if(section==='figure'){
          const path=look?asset('awakener/ready/'+artKey()+'.webp'):
            currentOutfit()===base()?hero?.plain??hero?.portrait:hero?.portrait;
          const picture=q('.ks-fallback img');
          if(path && picture.getAttribute('src')!==path)picture.src=path;
          q('.ks-joint').innerHTML=compare?symbol(saved?.books[original.paired]?.motif):paired?symbol(book(paired).motif):'';
        }
        return;
      }
      if(viewer){
        const mark=compare?saved?.books[original.paired]?.motif:paired?book(paired).motif:null;
        seal.innerHTML=symbol(mark);
        // Heroes wear the brooch on the chest, centred on the body behind the cape.
        const clothes={...Object.fromEntries(Object.keys(clothingSlots).map(key=>[key,item[key]])),
          leaf:modelUrl('leaf-cloak'),shield:modelUrl('shield-bracer')};
        const figure=light?asset('awakener/tripo/'+url+'-views.webp')+script.search:modelUrl(url);
        viewer.update(figure,mark?{url:modelUrl('lumen-brooch'),place:[.17,null],label:seal}:null,clothes,url);
        return;
      }
      if(loading)return;
      const generation=modeGeneration;
      loading=true;canvas.setAttribute('aria-busy','true');
      function fallback(){
        if(!dialog.open||generation!==modeGeneration)return;
        switchViewer();
        if(android&&!light)light=true;else failed=true;
        draw();
      }
      if(light){
        viewer=turntable(canvas,fallback);preview();return;
      }
      loadFigure().then(lib=>{
        if(!dialog.open||generation!==modeGeneration)return;
        viewer=lib.mount(canvas,fallback);
        preview();
      }).catch(fallback);
    }
    function wardrobeGrid(){
      return mantles.map((key,i)=>{
        const equipped=key===worn,locked=!allowed.includes(key),label=outfits[key].name;
        return `<button data-cloak="${key}" data-rarity="${outfits[key].rarity??'rare'}" aria-label="${label}${locked?', preview':equipped?', equipped':''}" title="${label}" aria-pressed="${key===currentOutfit()}">
          <span style="background-position:${i%5*25}% ${i<5?0:100}%"></span>
          ${locked?'<i aria-hidden="true"></i>':equipped?'<b aria-hidden="true">✓</b>':''}
          ${figures.has(look+(key===base()?'':'-o-'+key))?'<small>3D</small>':''}</button>`;
      }).join('');
    }
    function slots(){
      return `<h3>Saved looks</h3><div class="ks-slots">${presets.map((entry,i)=>button('slot',i,
        (i===favourite?'★ ':'')+(entry?outfits[entry.outfit].name:'Look '+(i+1)),i===selectedSlot)).join('')}</div>
        <div class="ks-choices">${button('store',selectedSlot,'Store in '+(selectedSlot+1),false,!allowed.includes(outfit))}
        ${button('favourite',selectedSlot,'★ Favourite',favourite===selectedSlot,!presets[selectedSlot])}</div>
        <p>Select Save look to keep your choices.</p>`;
    }
    function drawFigure(){
      panel.innerHTML=`<p class="ks-kicker">${demo?'Sample collection':'Collector figure'}</p><h2>${demo?samples[look]:A.awakener.name()??'Awakener'}</h2>
      ${demo?dropdown('hero','Awakener',options(null,samples,look)):''}
      <div class="ks-choices ks-compare">
        ${model()?button('view','toggle',portrait?'Turn figure':'View portrait',portrait):''}
        ${outfitControls()}
        ${android&&model()&&!portrait?button('mode','toggle',light?'Live 3D':'Light view',!light):''}
        ${!demo && (outfit!==worn||paired!==original.paired||Object.keys(gear).some(k=>gear[k]!==original[k]))?button('compare','toggle',compare?'Return to preview':'View equipped',compare):''}
      </div>
      ${garmentControls()}
      <div class="ks-mantles">${wardrobeGrid()}</div>
      <h3 class="ks-title">${outfits[currentOutfit()]?.name??'Awakener'}</h3>
      ${id?`<button class="ks-link" data-tab="bond">${paired?symbol(book(paired).motif)+' Linked to '+cards[paired].name:'Choose a matching brooch'} ›</button>`:'<p>Meet a legend to unlock memories.</p>'}
      <div class="ks-relic"><img src="${img()}" alt=""><div><h3>Display relic</h3><p>${demo?'Preview any combination.':'Fight with one legend to unlock more pieces. Your forged artifact stays safe.'}</p></div></div>
      <div class="ks-fields">${dropdown('shape','Form',options('shape',forge.shapes,gear.shape))}
      ${dropdown('material','Metal',options('material',forge.materials,gear.material))}</div>
      ${dropdown('realm','Realm',options('realm',Object.fromEntries(forge.realms.map(key=>[key,factions[key].name])),gear.realm))}
      ${demo?'':slots()}`;
      preview();
    }
    function drawBook(){
      const b=book(id),count=score(id),ms=b.pages??=[b.first,b.pinned,...b.recent].filter(Boolean);
      const power=count>=10?6:count>=6?4:count?2:0;
      const colour=factions[cards[id].faction].color;
      pet.style.setProperty('--tint',colour);
      const variant=({forgepup:'forge',mossum:'bloom',wispin:'orbit'})[id]??
        ({ember:'forge',grove:'bloom',veil:'orbit',tide:'swell',bastion:'facet',lumen:'rays'})[cards[id].faction];
      const memory=b.pinned??b.recent[0]??b.first;
      pet.dataset.tier=count>=10?4:count>=6?3:count>=3?2:count?1:0;
      pet.style.setProperty('--origin',factions[memory?.realm]?.color??colour);
      pet.dataset.style=variant;
      pet.innerHTML=`<div class="ks-frame">${demo?`<img src="${asset(cards[id].art)}" alt="${cards[id].name}">`:A.cardFace(id,{...saved.cards[id],alive:false,ability:false})}
        ${symbol(b.motif)}</div><button data-greet>${b.greeting==='leap'?'Leap':b.greeting==='bow'?'Bow':'Say hello'}</button>`;
      panel.innerHTML=`<p class="ks-kicker">${demo?'Sample memory':count+(count===1?' battle together':' battles together')}</p>
        ${dropdown('legend','Legend',options(null,Object.fromEntries(available.slice().sort((x,y)=>cards[x].name.localeCompare(cards[y].name)).map(key=>[key,cards[key].name])),id))}
        ${memory?`<p class="ks-memory"><b>${demo?'Sample':b.pinned?'Pinned':b.recent.length?'Latest':'First memory'} · ${cards[id].name}</b>${describe(memory)}</p>`:''}
        <h3>Shared keepsake</h3>
        <p>${count===0?'Play this legend once to earn your first keepsake.':power===2?'Two new designs at 6 battles.':power===4?'Two new designs at 10 battles.':'Pick a mark, then tick the box to wear it on your Awakener.'}</p>
        <div class="ks-marks">${Object.entries(marks).map(([key,[name]],i)=>button('mark',key,symbol(key)+name,b.motif===key,i>=power)).join('')}</div>
        <label class="ks-check"><input type="checkbox" data-link ${paired===id?'checked':''} ${!b.motif?'disabled':''}>Wear the matching brooch</label>
        ${paired&&paired!==id?`<p>Worn now · ${cards[paired].name}</p>`:''}
        <h3>Greeting${count<3?' · 3 battles':''}</h3>
        <div class="ks-choices">${button('pose','bow','Bow',b.greeting==='bow',count<3)}${button('pose','leap','Leap',b.greeting==='leap',count<3)}</div>
        <h3>Our story</h3>
        ${ms.length?ms.map((m,i)=>ms.findIndex(item=>JSON.stringify(item)===JSON.stringify(m))!==i?'':button('memory',i,`<b>${JSON.stringify(m)===JSON.stringify(b.pinned)?'Pinned':m===b.first?'First memory':'Memory'}</b> ${describe(m)}`,JSON.stringify(m)===JSON.stringify(b.pinned),count<10)).join(''):'<p>Your next battle together can leave a memory here.</p>'}
        ${!demo?`<label class="ks-check"><input type="checkbox" data-share ${b.share?'checked':''} ${count<10||!b.motif?'disabled':''}>Share mark, greeting, link and realm in PvP</label>
        <p>${count<10?'Pin a memory and share your mark at 10 battles.':'Only shown after the card is played. Your story stays private.'}</p>`:''}`;
    }
    function draw(){
      if(!dialog.open)return;
      const bond=section==='bond';
      dialog.dataset.tab=section;
      q('nav [data-tab=figure]').setAttribute('aria-pressed',String(!bond));
      q('nav [data-tab=bond]').setAttribute('aria-pressed',String(bond));
      pet.hidden=!bond;
      if(bond)preview();
      if(bond)drawBook();else drawFigure();
      const locked=hero&&!allowed.includes(outfit);
      status.textContent=demo?'Preview only':locked?(bond?'Your equipped outfit will stay on.':'Preview · Outfit locked'):bond?'Tap a mark again to remove it.':!canvas.hidden?'Drag to turn':!look && outfit!==worn?'Portrait updates after equipping.':'Portrait view';
      if(compare)status.textContent='Currently equipped';
      if(!demo){q('[data-apply]').disabled=compare||!!locked&&!bond;q('[data-apply]').textContent=locked&&bond?'Save memory':'Save look'}
    }
    function greet(){
      const el=q('.ks-frame');
      if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      const leap=book(id).greeting==='leap';
      el.animate([{transform:'none'},{transform:leap?'translateY(-9%) rotate(-5deg)':'perspective(500px) rotateX(-15deg) translateY(3%)'},{transform:'none'}],{duration:790,easing:'ease-in-out'});
    }
    const changed=new Set();
    function edit(reselect){
      if(!demo)changed.add(id);
      const y=panel.scrollTop;draw();panel.scrollTop=y;
      if(reselect)q(reselect)?.focus({preventScroll:true});
    }
    dialog.addEventListener('keydown',event=>event.stopPropagation());
    dialog.addEventListener('change',event=>{
      const el=event.target, field=el.dataset.field,val=el.value;
      if(field==='legend'){id=val;draw();panel.scrollTop=0;q('[data-field=legend]').focus({preventScroll:true});return}
      if(el.hasAttribute('data-link')){paired=el.checked?id:null;edit('[data-link]');return}
      if(el.hasAttribute('data-share')){book(id).share=el.checked;edit('[data-share]');return}
      if(field==='hero'){zoom=false;viewer?.inspect?.(false);portrait=false;look=val;outfit=look===heroes[0]?'dragonscale':realmOf(look)}
      else if(Object.hasOwn(gear,field)){gear[field]=val;compare=false}
      else return;
      const y=panel.scrollTop;draw();panel.scrollTop=y;q(`[data-field="${field}"]`)?.focus({preventScroll:true});
    });
    dialog.addEventListener('click',event=>{
      const el=event.target.closest('button');
      if(!el || el.disabled)return;
      const d=el.dataset;
      if('exit' in d){dialog.close();return}
      if(d.compare){compare=!compare;draw();q('[data-compare]')?.focus({preventScroll:true});return}
      if(d.cloak){
        zoom=false;viewer?.inspect?.(false);
        outfit=d.cloak;compare=false;portrait=false;const y=panel.scrollTop;draw();panel.scrollTop=y;
        q('[data-cloak="'+outfit+'"]').focus({preventScroll:true});return;
      }
      if('slot' in d || 'store' in d || 'favourite' in d){
        const index=Number(d.slot??d.store??d.favourite);
        if('store' in d)presets[index]={outfit,pair:paired,...gear};
        else if('favourite' in d)favourite=favourite===index?null:index;
        else {
          selectedSlot=index;
          const item=presets[index];
          if(item){
            if(paired)changed.add(paired);
            paired=item.pair;if(paired)changed.add(paired);
            outfit=item.outfit;
            for(const field in gear)gear[field]=item[field];
          }
        }
        compare=false;const y=panel.scrollTop;draw();panel.scrollTop=y;return;
      }
      if(d.tab){compare=false;section=d.tab;if(section==='bond'&&paired&&el.classList.contains('ks-link'))id=paired;draw();panel.scrollTop=0;return}
      if(d.zoom){
        zoom=!zoom;viewer?.inspect?.(zoom);el.setAttribute('aria-pressed',String(zoom));
        el.textContent=zoom?'Full length':'Inspect';return;
      }
      if('salute' in d){viewer?.greet?.();return}
      if(d.garment){
        const key=d.garment,styles=variants[key];
        gear[key]=styles[(Math.max(0,styles.indexOf(gear[key]))+1)%styles.length];
        compare=false;const y=panel.scrollTop;draw();panel.scrollTop=y;
        q(`[data-garment="${key}"]`)?.focus({preventScroll:true});return;
      }
      if(d.mode){zoom=false;light=!light;switchViewer();draw();q('[data-mode]')?.focus({preventScroll:true});return}
      if(d.view){portrait=!portrait;draw();q('[data-view]')?.focus({preventScroll:true});return}
      if(d.turn){viewer?.turn(Number(d.turn)*.58);return}
      if('greet' in d){greet();return}
      if('apply' in d){
        if(hero&&!allowed.includes(outfit)){if(section!=='bond')return;outfit=worn}
        if(hero&&outfit!==worn&&!A.awakener.equip(outfit)){status.textContent='Unable to equip outfit.';return}
        for(const key of changed)collection.styleBond(key,{...book(key),pair:paired===key});
        if(hero)collection.dress(gear,presets,favourite);
        if(!collection.persistent){status.textContent='Storage full. Changes last this session.';return}
        A.awakener.refresh();
        A.soundscape?.cue?.('outfit-found');dialog.close('saved');return;
      }
      const b=book(id);
      if(d.mark){b.motif=b.motif===d.mark?null:d.mark;if(!b.motif){if(paired===id)paired=null;b.share=false}edit(`[data-mark="${d.mark}"]`)}
      if(d.pose){b.greeting=b.greeting===d.pose?null:d.pose;edit(`[data-pose="${d.pose}"]`);greet()}
      if('memory' in d){
        const index=Number(d.memory),m=b.pages[index];
        b.pin=index;b.pinned=m;edit('[data-memory][aria-pressed=true]');
      }
    });
    dialog.addEventListener('close',()=>{viewer?.dispose();dialog.remove();if(dialog.returnValue==='saved')after?.()},{once:true});
    document.body.append(dialog);dialog.showModal();draw();q('[data-exit]').focus({preventScroll:true});
  }
  if(demo){
    const key=new URLSearchParams(location.search).get('legend');
    const linked=Object.hasOwn(cards,key)?key:null;
    const buttons=document.querySelectorAll('[data-try-studio]');
    buttons.forEach(button=>button.onclick=()=>open(linked));
    // A species page links directly to the selected memory. Leave a focus
    // target in the studio section when the visitor dismisses the dialog.
    if(linked && location.hash==='#studio' && buttons.length){
      buttons[0].focus({preventScroll:true});
      open(linked);
    }
  }else A.studio={open,symbol,publicBond,marks,describe};
})();
