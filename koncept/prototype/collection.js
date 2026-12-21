(() => {
  // A slow response can still execute after the loader has timed it out.
  if (globalThis.document?.currentScript?.dataset.expired) return;
  const { cards, playable, starters, rarities, finishes, editions, starterDeck, keepers } = Animyth;
  const storageKey = 'animyth.collection.v3';
  const marksPerPack = 3;
  const deckSlots = 3;
  // Bond levels: battles fought beside a creature. They unlock memories and looks, never strength.
  const bondSteps = [1, 3, 6, 10];
  // Cosmetics are keyed by species. A pull can improve the foil without replacing its memories.
  const motifs = ['moon','spark','leaf','wave','sun','prism'];
  const has = (table,key) => typeof key === 'string' && Object.hasOwn(table,key);
  const momentTypes = ['arrival','lead','help','stand','last'];
  function memory(raw) {
    if (!raw || !Number.isInteger(raw.round) || raw.round<1 || raw.round>6 || ![0,1,2].includes(raw.lane)
        || !momentTypes.includes(raw.kind)) return null;
    return {round:raw.round,lane:raw.lane,kind:raw.kind,realm:has(Animyth.factions,raw.realm)?raw.realm:null,
      other:has(cards,raw.other)?raw.other:null};
  }
  function chronicle(history,id,realm) {
    let best;
    for(const {round,events,lanes} of history) for(const event of events) {
      const {lane}=event, lead=lanes?.[lane]?.winner===1;
      let kind,other=null;
      if(event.type==='play' && event.side===0 && event.id===id) kind=lead?'lead':'arrival';
      else if(event.side===0 && event.id===id && event.kind==='gnist' && has(cards,event.target)){
        kind='help'; other=event.target;
      } else if(event.type==='hit' && event.ids?.[0]===id && has(cards,event.ids[1]) &&
          event.fallen?.[0]===false && Number.isFinite(event.lifeBefore?.[0]) && event.lifeBefore[0]>0 &&
          Number.isFinite(event.damage?.[0]) && event.damage[0]>0 && lead) {
        const left=event.lifeBefore[0]-event.damage[0];
        if(left<=0 && !event.guarded?.[0])continue;
        kind=left===1 || (event.guarded?.[0] && left<1) ? 'last' : 'stand';
        other=event.ids[1];
      }
      if(kind && (!best || momentTypes.indexOf(kind)>momentTypes.indexOf(best.kind))) best={kind,other,lane,round,realm};
    }
    return memory(best);
  }
  // Only game evidence travels with a save. Text, art and progression rules live
  // in the client. A proof is [round, lane, realm, other card, detail, outing].
  // Keep the first of each deed, one recent encounter and one enduring friendship.
  const deeds = ['arrival','lead','duo','reunion','wake','give','receive','turn','stand','last','twin','cover','sheltered','voyage'];
  const friendship = ['duo','reunion','give','receive','cover','sheltered'];
  const support = ['gnist','rally','bolster','heling','emberdust','lastlight'];
  function proof(kind,row,id,owned,count) {
    if (!Array.isArray(row) || !deeds.includes(kind)) return null;
    const [round,lane,realm,other,detail,outing]=row;
    if (!Number.isInteger(round) || round<1 || round>6 || ![0,1,2].includes(lane)) return null;
    if (kind==='voyage' && !has(Animyth.factions,realm)) return null;
    const friend=friendship.includes(kind), rival=['stand','last','twin'].includes(kind);
    if ((friend || rival) && !has(cards,other)) return null;
    if (friend && (other===id || !has(owned,other))) return null;
    if ((kind==='give'||kind==='receive') && !support.includes(detail)) return null;
    if ((kind==='duo'||kind==='reunion') && !(Number.isInteger(detail) && detail>=1 && detail<=6)) return null;
    return [round,lane,has(Animyth.factions,realm)?realm:null,friend||rival?other:null,
      friend && kind!=='cover' && kind!=='sheltered'?detail:null,
      Number.isSafeInteger(outing) && outing>0 && outing<=count ? outing : 0];
  }
  function cleanLife(source,id,owned,count,first) {
    const pages = {};
    for (const kind of deeds) {
      const row=proof(kind,source?.pages?.[kind],id,owned,count);
      if (row) pages[kind]=row;
    }
    // Older books prove one real encounter. Do not invent a round, partner,
    // battle number or journey through the other realms from the bond total.
    if (!pages.arrival && first) {
      const row=[first.round,first.lane,first.realm,first.other,'gnist',0];
      pages.arrival=proof('arrival',row,id,owned,count);
      const kind=first.kind==='help'?'give':first.kind;
      const old=proof(kind,row,id,owned,count);
      if (old && !pages[kind]) pages[kind]=old;
    }
    if (!pages.arrival) return null;
    const realms=Object.keys(Animyth.factions).filter(r=>pages.arrival[2]===r || (Array.isArray(source?.realms) && source.realms.includes(r)));
    if (realms.length!==6) delete pages.voyage;
    const visits=pages.duo ? Math.max(1,Math.min(count,Number.isSafeInteger(source?.visits)?source.visits:1)) : 0;
    if (visits<3 || pages.reunion?.[3]!==pages.duo?.[3]) delete pages.reunion;
    const recent=source?.recent, row=Array.isArray(recent) && has(pages,recent[0]) && proof(recent[0],recent[1],id,owned,count);
    return {pages,visits,realms,title:has(pages,source?.title)?source.title:null,recent:row?[recent[0],row]:null};
  }
  function rememberLife(book,id,history,fielded,realm,count) {
    const life=book.life ?? {pages:{},visits:0,realms:[],title:null,recent:null}, pages=life.pages;
    const here=has(Animyth.factions,realm)?realm:null;
    const plays=[], candidates=[];
    let previous;
    for (const {round,events,lanes} of history) {
      for (const e of events) {
        const {lane}=e;
        const log=(kind,other=null,detail=null)=>candidates.push([kind,[round,lane,here,other,detail,count]]);
        if (e.type==='play' && e.side===0 && fielded.has(e.id)) {
          // A real relay identifies the earlier ally at reveal. They may
          // have switched bridges since being played.
          if (e.protectedId && e.id!==e.protectedId &&
              plays.some(p=>p.id===e.protectedId && p.round<round)) {
            if (id===e.id) log('cover',e.protectedId);
            if (id===e.protectedId) log('sheltered',e.id);
          }
          plays.push({id:e.id,round,lane});
        }
        if (e.type==='play' && e.side===0 && e.id===id) {
          log('arrival');
          if (lanes?.[lane]?.winner===1) {
            log('lead');
            if(previous?.[lane]?.winner===-1) log('turn');
          }
        }
        if (e.type==='wake' && e.side===0 && e.id===id) log('wake');
        if (e.type==='ability' && e.side===0 && support.includes(e.kind) && e.amount>0 &&
            e.id!==e.target && fielded.has(e.id) && fielded.has(e.target)) {
          if (e.id===id) log('give',e.target,e.kind);
          if (e.target===id) log('receive',e.id,e.kind);
        }
        if (e.type==='hit' && e.ids?.[0]===id && has(cards,e.ids[1])) {
          if (e.twin?.[0] && e.damage?.[1]>0) log('twin',e.ids[1]);
          const before=e.lifeBefore?.[0],damage=e.damage?.[0];
          if (lanes?.[lane]?.winner===1 && e.fallen?.[0]===false && before>0 && damage>0 &&
              (before>damage || e.guarded?.[0])) log(before-damage<=1?'last':'stand',e.ids[1]);
        }
      }
      previous=lanes;
    }
    const mine=plays.find(p=>p.id===id);
    if (!mine) return;
    // Both cards were sent to the same bridge during this battle. A round
    // may separate them, so this is not evidence that they stood side by side.
    const pal=plays.find(p=>p.id!==id && p.lane===mine.lane && (!pages.duo || p.id===pages.duo[3]));
    if (pal) {
      const row=[mine.round,mine.lane,here,pal.id,pal.round,count];
      life.visits++;
      candidates.push(['duo',row]);
      if (life.visits===3) candidates.push(['reunion',row]);
    }
    if (here && !life.realms.includes(here)) {
      life.realms.push(here);
      if (life.realms.length===6) candidates.push(['voyage',[mine.round,mine.lane,here,null,null,count]]);
    }
    let recent,earned;
    for (const [kind,row] of candidates) {
      if (!pages[kind]) {
        pages[kind]=row;
        if (!earned || deeds.indexOf(kind)>deeds.indexOf(earned[0])) earned=[kind,row];
      }
      if (!recent || deeds.indexOf(kind)>deeds.indexOf(recent[0])) recent=[kind,row];
    }
    // Let a new title shine even if an old deed also happened in the same battle.
    life.recent=earned??recent;
    book.life=life;
  }
  function cleanBook(source, count, previous, id, owned) {
    const unlocked=motifs.slice(0,count>=10?6:count>=6?4:count?2:0);
    const old=previous && memory({...previous,kind:previous.helped?'help':'lead',other:previous.helped});
    const first=memory(source?.first) ?? old ?? null;
    return {
      first, life:cleanLife(source?.life,id,owned,count,first),
      pinned:count>=10?memory(source?.pinned):null,
      recent:Array.isArray(source?.recent)?source.recent.slice(0,3).map(memory).filter(Boolean):[],
      motif:unlocked.includes(source?.motif)?source.motif:null,
      greeting:count>=3 && ['bow','leap'].includes(source?.greeting)?source.greeting:null,
      share:count>=10 && unlocked.includes(source?.motif) && source.share===true,
    };
  }
  function cleanKeepsakes(value, owned, moments) {
    const books={};
    for (const id of Object.keys(owned)) {
      const count=value?.bond?.[id];
      if(Number.isSafeInteger(count) && count>0 && (value?.books?.[id] || moments[id]))
        books[id]=cleanBook(value?.books?.[id],count,moments[id],id,owned);
    }
    const pair=value?.pair;
    const validPair=has(books,pair) && books[pair].motif;
    const wardrobe=value?.wardrobe;
    const validGear=data=>({
      ...Object.fromEntries(['cape','cuffs','belt','boots'].map(key=>{
        const choice=data?.[key];
        const allowed=choice==='silver'||(key==='cape'&&choice==='leaf')||(key==='cuffs'&&choice==='shield');
        return [key,allowed?choice:'ruby'];
      })),
      shape:has(Animyth.forge.shapes,data?.shape)?data.shape:null,
      material:has(Animyth.forge.materials,data?.material)?data.material:null,
      realm:has(Animyth.factions,data?.realm)?data.realm:null,
    });
    const looks=Array.from({length:3},(_,i)=>{
      const look=value?.looks?.[i];
      if(!has(Animyth.outfits,look?.outfit))return null;
      const gear=validGear(look);
      if(!gear.shape||!gear.material||!gear.realm)return null;
      const pair=has(books,look.pair)&&books[look.pair].motif?look.pair:null;
      return {...gear,outfit:look.outfit,pair};
    });
    return {books,pair:validPair?pair:null,
      wardrobe:validGear(wardrobe),looks,
      favouriteLook:Number.isInteger(value?.favouriteLook)&&looks[value.favouriteLook]?value.favouriteLook:null};
  }
  const packSize = 5;
  const starterPackCount = starters.length / packSize;
  const rank = id => rarities[cards[id].rarity].order;
  // Published odds. Packs are only ever earned by playing.
  const odds = {
    slot: [['common', .8], ['rare', .2]],
    chance: [['rare', .73], ['epic', .22], ['legendary', .05]],
    finish: [['premium', .004], ['gold', .016], ['foil', .08]],
    epicPity: 10,
    legendaryPity: 30,
    // An outfit for the Awakener can ride along in a pack. Published like the card odds; the rarest are the wildest.
    outfit: [['legendary', .006], ['epic', .02], ['rare', .06]],
    // A pack carries an outfit at the latest every 25th pack, while there is one left to find.
    outfitPity: 25,
  };

  // The six starter packs are fixed: together they hold each of the thirty starter cards once.
  function starterPacks(companion) {
    const byRank = [...starters].sort((a, b) => rank(b) - rank(a) || starterDeck.includes(b) - starterDeck.includes(a) || cards[a].cost - cards[b].cost);
    const hits = byRank.slice(0, starterPackCount).reverse();
    const rest = byRank.slice(starterPackCount);
    const ombi = rest.indexOf('ombi');
    // Ombi, the mascot, is always in the very first pack.
    [rest[ombi], rest[starterPackCount]] = [rest[starterPackCount], rest[ombi]];
    const packs = hits.map((hit, pack) => {
      const filler = [0, 1, 2, 3].map(step => rest[pack + step * starterPackCount]).reverse();
      return [...filler, hit].map(id => ({
        id,
        finish: id === 'ombi' ? 'premium' : id === hits.at(-1) ? 'gold' : id === hit || id === 'tuffel' ? 'foil' : 'standard',
        edition: id === 'ombi' ? 'founder' : 'first',
      }));
    });
    // Preserve all 30 pulls and editions, also when the story is replayed later.
    const from = packs.findIndex(pack => pack.some(card => card.id === companion));
    if (from > 0) {
      const i = packs[from].findIndex(card => card.id === companion);
      const j = packs[0].findIndex(card => card.finish === 'standard');
      if (j >= 0) [packs[from][i], packs[0][j]] = [packs[0][j], packs[from][i]];
    }
    return packs;
  }

  function clean(value) {
    const owned = {};
    for (const id of playable) {
      const entry = value?.cards?.[id];
      if (!entry || !(entry.copies > 0)) continue;
      owned[id] = {
        copies: Math.floor(entry.copies),
        finish: Object.hasOwn(finishes, entry.finish) ? entry.finish : 'standard',
        edition: Object.hasOwn(editions, entry.edition) ? entry.edition : null,
        ...(Number.isSafeInteger(entry.serial) ? { serial: entry.serial } : {}),
      };
    }
    const number = (key, max = Infinity) => Math.max(0, Math.min(max, Number.isSafeInteger(value?.[key]) ? value[key] : 0));
    const list = cards => Array.isArray(cards) ? [...new Set(cards.filter(id => owned[id]))].slice(0, 12) : [];
    // Three deck slots. `deck` is always the cards of the chosen slot, so older saves keep working.
    const slot = Math.min(deckSlots - 1, number('slot'));
    const decks = Array.from({ length: deckSlots }, (_, index) => {
      const saved = value?.decks?.[index];
      return { name: typeof saved?.name === 'string' ? saved.name.slice(0, 18) : '', cards: list(index === slot && !value?.decks ? value?.deck : saved?.cards) };
    });
    if (value?.decks && Array.isArray(value.deck)) decks[slot].cards = list(value.deck);
    const deck = decks[slot].cards;
    const lastDeck = deck.length === 12 ? deck : list(value?.lastDeck).length === 12 ? list(value.lastDeck) : [];
    const tally = source => Object.fromEntries(playable.filter(id => Number.isSafeInteger(source?.[id]) && source[id] > 0).map(id => [id, source[id]]));
    const moments = {};
    for (const id of Object.keys(owned)) {
      const m = value?.moments?.[id];
      if (Number.isInteger(m?.round) && m.round>0 && m.round<=6 && [0,1,2].includes(m.lane))
        moments[id]={round:m.round,lane:m.lane,helped:Object.hasOwn(cards,m.helped)?m.helped:null};
    }
    return {
      ...cleanKeepsakes(value,owned,moments),
      ...(Animyth.wayHome && {wayHome:Animyth.wayHome.clean(value?.wayHome)}),
      moments,
      cards: owned,
      favorite: Object.hasOwn(owned,value?.favorite) ? value.favorite : null,
      firstJourney: ['reserved','creator'].includes(value?.firstJourney) ? value.firstJourney : null,
      // One receipt, never a second grant. The five cards were written with
      // starterPal before the first move. Only their reveal may be postponed.
      firstGift: typeof value?.firstGift?.shown === 'boolean' && typeof value.firstGift.won === 'boolean'
        && number('starterOpened', starterPackCount) && number('matches')
        ? { shown: value.firstGift.shown === true, won: value.firstGift.won === true }
        : null,
      starterPal: ['ombi','mossum','rillik'].includes(value?.starterPal) ? value.starterPal : 'ombi',
      lastBattle: typeof value?.lastBattle === 'string' ? value.lastBattle.slice(0,80) : '',
      starterOpened: number('starterOpened', starterPackCount),
      deck, decks, slot, lastDeck,
      // Battles fought beside each creature, and cards pulled but not yet looked at.
      bond: tally(value?.bond),
      lastBondBattle: typeof value?.lastBondBattle==='string'?value.lastBondBattle.slice(0,80):'',
      fresh: Array.isArray(value?.fresh) ? [...new Set(value.fresh.filter(id => owned[id]))] : [],
      builder: Boolean(value?.builder),
      swaps: number('swaps'),
      packs: number('packs'),
      // Every pack ever earned, opened or not. The rival server keeps its own count from this number.
      earned: Math.max(number('earned'), number('packs')),
      marks: number('marks', marksPerPack - 1),
      matches: number('matches'),
      wins: number('wins'),
      sinceEpic: number('sinceEpic'),
      sinceLegendary: number('sinceLegendary'),
      // Outfits found in packs, and packs opened since the last one.
      outfits: Array.isArray(value?.outfits) ? [...new Set(value.outfits.filter(id => Animyth.outfits?.[id]))] : [],
      sinceOutfit: number('sinceOutfit'),
    };
  }

  const bondLevel = count => bondSteps.filter(step => count >= step).length;

  function createCollection() {
    let current = clean(null);
    let persistent = true;

    function read() {
      if (persistent) {
        try {
          const raw = (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).getItem(storageKey);
          current = clean(raw ? JSON.parse(raw) : null);
        } catch {
          persistent = false;
        }
      }
      return current;
    }

    function save(value) {
      current = clean(value);
      if (persistent) {
        try {
          (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).setItem(storageKey, JSON.stringify(current));
        } catch {
          persistent = false;
        }
      }
      return current;
    }

    // Adds pulled cards and reports, for each, whether it is new and whether its finish improved.
    function grant(progress, pulls) {
      const owned = structuredClone(progress.cards);
      const results = pulls.map(pull => {
        const before = owned[pull.id];
        const better = !before || finishes[pull.finish].order > finishes[before.finish].order;
        owned[pull.id] = {
          copies: (before?.copies ?? 0) + 1,
          finish: better ? pull.finish : before.finish,
          edition: before?.edition ?? pull.edition ?? null,
          ...(before?.serial ?? pull.serial ? { serial: before?.serial ?? pull.serial } : {}),
        };
        return { ...pull, isNew: !before, upgraded: Boolean(before) && better, copies: owned[pull.id].copies };
      });
      return { owned, results, fresh: [...new Set([...progress.fresh, ...results.filter(pull => pull.isNew).map(pull => pull.id)])] };
    }

    function pick(table, roll) {
      let edge = 0;
      for (const [value, share] of table) {
        edge += share;
        if (roll < edge) return value;
      }
      return table.at(-1)[0];
    }

    return {
      read,
      homeAction(action) {
        const data = read(), game = Animyth.wayHome;
        if (!game) return data;
        const wayHome = game.progress(data.wayHome, action);
        const pulls = game.earned(wayHome).filter(id => !data.cards[id]).map(id => ({id,finish:'standard'}));
        const {owned, fresh} = grant(data, pulls);
        return save({...data,wayHome,cards:owned,fresh});
      },
      marksPerPack,
      packSize,
      odds,
      starterPackCount,
      get persistent() { return persistent; },
      needsStarter: () => read().starterOpened < starterPackCount,
      starterLeft: () => starterPackCount - read().starterOpened,
      // Sealed packs the player can open now. The five remaining starter packs are the prize for the first battle.
      waiting() {
        const progress = read();
        return progress.packs + (progress.starterOpened > 0 && progress.matches > 0 ? starterPackCount - progress.starterOpened : 0)
          + Number(progress.firstGift?.shown === false);
      },
      // The deck battles use: the chosen slot when it is complete, otherwise the last complete deck.
      deck() {
        const { deck, lastDeck } = read();
        return deck.length === 12 ? deck : lastDeck.length === 12 ? lastDeck : null;
      },
      deckSlots, bondSteps,
      setDeck(cards) {
        const progress = read();
        return save({ ...progress, deck: cards, swaps: progress.swaps + 1 });
      },
      chooseSlot(slot) {
        const progress = read();
        return save({ ...progress, slot, deck: progress.decks[slot]?.cards ?? [] });
      },
      nameSlot(name) {
        const progress = read();
        const decks = progress.decks.map((entry, index) => index === progress.slot ? { ...entry, name } : entry);
        return save({ ...progress, decks });
      },
      openBuilder() { return save({ ...read(), builder: true }); },
      seen(id) {
        const progress = read();
        return progress.fresh.includes(id) ? save({ ...progress, fresh: progress.fresh.filter(other => other !== id) }) : progress;
      },
      // Every creature that fought gains one bond, win or lose.
      motifs, chronicle,
      book(id,progress=read()) {
        return progress.books[id] ?? cleanBook(null,progress.bond[id]??0,progress.moments[id],id,progress.cards);
      },
      dress(wardrobe,looks,favouriteLook) {
        const progress=read();
        return save({...progress,wardrobe,looks:looks??progress.looks,favouriteLook:favouriteLook===undefined?progress.favouriteLook:favouriteLook}).wardrobe;
      },
      styleBond(id,choice) {
        const progress=read(), count=progress.bond[id];
        if(!progress.cards[id] || !count) return;
        const old=progress.books[id] ?? cleanBook(null,count);
        const {motif,greeting,share,pin,pair}=choice;
        const pages=[old.first,old.pinned,...old.recent].filter(Boolean);
        const pinned=count>=10 && Number.isInteger(pin) ? pages[pin] ?? old.pinned : old.pinned;
        const book=cleanBook({...old,motif,greeting,share,pinned},count,null,id,progress.cards);
        if(motif && !book.motif) return;
        return save({...progress,books:{...progress.books,[id]:book},
          pair:pair && book.motif?id:progress.pair===id?null:progress.pair});
      },
      wearTitle(id,kind,shown) {
        Animyth.portal?.storage?.refresh?.();
        const progress=read(), life=progress.books[id]?.life;
        if(!life || !has(life.pages,kind)) return false;
        if(shown && JSON.stringify(shown)!==JSON.stringify(life.pages[kind])) return false;
        life.title=kind;
        return save(progress).books[id]?.life?.title===kind;
      },
      addBond(ids,history=[],realm=null,battleId='') {
        const progress=read(), before={}, {bond,books}=progress;
        if(battleId && progress.lastBondBattle===battleId)return [];
        const fielded=new Set([...ids].filter(id=>has(progress.cards,id)));
        for(const id of fielded){
          before[id]=bondLevel(bond[id]??0);
          const count=bond[id]=(bond[id]??0)+1;
          const book=books[id]??cleanBook(null,count);
          rememberLife(book,id,history,fielded,realm,count);
          const fresh=chronicle(history,id,realm);
          if(fresh){
            if(!book.first)book.first=fresh;
            else if(JSON.stringify(fresh)!==JSON.stringify(book.first))
              book.recent=[fresh,...book.recent.filter(m=>JSON.stringify(m)!==JSON.stringify(fresh))].slice(0,3);
          }
          books[id]=book;
        }
        save({ ...progress, bond, lastBondBattle:battleId });
        return Object.keys(before).filter(id => bondLevel(bond[id]) > before[id]).map(id => ({ id, level: bondLevel(bond[id]) }));
      },
      bondLevel: (id,progress=read()) => bondLevel(progress.bond[id] ?? 0),
      bondNext(id,progress=read()) { const have = progress.bond[id] ?? 0, next = bondSteps.find(step => step > have); return next ? { have, next, left: next - have } : null; },
      keeper: () => Math.min(read().wins, keepers.length - 1),
      captureMoment(history, fielded) {
        const profile = read(), id = profile.favorite ?? profile.starterPal;
        if (!fielded.includes(id) || !profile.cards[id]) return;
        for (const round of [...history].reverse()) {
          const played = round.events.find(e=>e.side===0 && e.type==='play' && e.id===id && round.lanes[e.lane].winner===1);
          const spark = round.events.find(e=>e.side===0 && e.kind==='gnist' && e.id===id && cards[e.target]);
          if (spark || played) {
            const moment={round:round.round,lane:(spark??played).lane,helped:spark?.target};
            save({...profile,moments:{...profile.moments,[id]:moment}}); return;
          }
        }
      },
      favorite(id) {
        const progress = read();
        if (progress.cards[id]) save({...progress,favorite:progress.favorite===id?null:id});
      },
      firstStage(stage) { save({...read(), firstJourney:stage}); },
      finishFirstGift() {
        const progress = read();
        if (progress.firstGift?.shown !== false) return false;
        save({...progress, firstGift:{...progress.firstGift, shown:true}});
        return true;
      },
      firstPulls() {
        const profile = read();
        return starterPacks(profile.starterPal)[0].map(({id})=>({...profile.cards[id],id,isNew:true,upgraded:false}));
      },
      openStarter(random = Math.random, reserve = false, companion = null) {
        const progress = read();
        if (progress.starterOpened >= starterPackCount || (reserve && progress.starterOpened)) return null;
        const starterPal = progress.starterOpened ? progress.starterPal
          : ['ombi','mossum','rillik'].includes(companion) ? companion : Animyth.intro?.companion?.() ?? 'ombi';
        const pulls = starterPacks(starterPal)[progress.starterOpened].map(pull =>
          pull.edition === 'founder' ? { ...pull, serial: 1 + Math.floor(random() * editions.founder.limit) } : pull);
        const { owned, results, fresh } = grant(progress, pulls);
        const starterOpened = progress.starterOpened + 1;
        save({ ...progress, cards: owned, fresh, starterPal, starterOpened, firstJourney: reserve ? 'reserved' : progress.firstJourney, deck: starterOpened === starterPackCount ? starterDeck : progress.deck });
        return results;
      },
      // Marks from quests. Three marks always make a pack.
      addMarks(count) {
        const progress = read(), total = progress.marks + Math.max(0, Math.floor(count));
        return save({ ...progress, packs: progress.packs + Math.floor(total / marksPerPack), earned: progress.earned + Math.floor(total / marksPerPack), marks: total % marksPerPack });
      },
      // `soft` is the daily rest point: a win after today's packs are earned still pays one mark.
      recordMatch(outcome, soft = false, battleId = '', firstSpark = false) {
        const progress = read();
        if ((battleId && progress.lastBattle === battleId) || ![1, 0, -1].includes(outcome)) return progress;
        const total = progress.marks + (progress.matches === 0 || (outcome === 1 && !soft) ? marksPerPack : 1);
        return save({
          ...progress,
          ...(firstSpark && (progress.firstJourney === 'reserved' || progress.firstGift) ? {
            firstJourney:null,
            firstGift:{shown:progress.firstGift?.shown ?? false, won:progress.firstGift?.won || outcome === 1},
          } : {}),
          matches: progress.matches + 1, lastBattle: battleId,
          wins: progress.wins + Number(outcome === 1),
          packs: progress.packs + Math.floor(total / marksPerPack),
          earned: progress.earned + Math.floor(total / marksPerPack),
          marks: total % marksPerPack,
        });
      },
      // `decided` is a pack whose five legends the rival server has already chosen; without it the pack is rolled here.
      openPack(random = Math.random, decided = null) {
        const progress = read();
        if (!progress.packs) return null;
        let { sinceEpic, sinceLegendary } = progress;
        const taken = [];
        const valid = Array.isArray(decided) && decided.length === packSize && decided.every(pull => playable.includes(pull?.id) && cards[pull.id].wave === 1 && finishes[pull.finish]);
        const pulls = valid ? decided.map(({ id, finish }) => ({ id, finish, edition: null })) : Array.from({ length: packSize }, (_, slot) => {
          let rarity = pick(slot === packSize - 1 ? odds.chance : odds.slot, random());
          if (slot === packSize - 1) {
            if (sinceLegendary + 1 >= odds.legendaryPity) rarity = 'legendary';
            else if (sinceEpic + 1 >= odds.epicPity && rarity === 'rare') rarity = 'epic';
            sinceLegendary = rarity === 'legendary' ? 0 : sinceLegendary + 1;
            sinceEpic = rarity === 'rare' ? sinceEpic + 1 : 0;
          }
          const all = playable.filter(id => cards[id].wave === 1 && cards[id].rarity === rarity);
          // Duplicate protection: a card not yet owned comes first, then the one with the fewest copies.
          const have = id => (progress.cards[id]?.copies ?? 0) + taken.filter(other => other === id).length;
          const least = Math.min(...all.map(have));
          const pool = all.filter(id => have(id) === least);
          const roll = random();
          let edge = 0;
          const finish = odds.finish.find(([, share]) => roll < (edge += share))?.[0] ?? 'standard';
          const id = pool[Math.floor(random() * pool.length)];
          taken.push(id);
          return { id, finish, edition: null };
        }).sort((a, b) => rank(a.id) - rank(b.id) || finishes[a.finish].order - finishes[b.finish].order);
        const { owned, results, fresh } = grant(progress, pulls);
        // The outfit roll comes last, so the cards in a pack are the same with or without it.
        // Never one the hero already has: their own realm's look, a healed realm's outfit or a league's.
        const have = new Set([...progress.outfits, ...(Animyth.awakener?.outfits?.() ?? [])]);
        const all = Animyth.outfits ?? {}, missing = tier => Object.keys(all).filter(id => all[id].rarity === tier && !all[id].chapter && !have.has(id));
        const roll = random(), choice = random();
        let edge = 0, tier = odds.outfit.find(([, share]) => roll < (edge += share))?.[0] ?? null;
        if (!tier && progress.sinceOutfit + 1 >= odds.outfitPity) tier = 'rare';
        // A tier with nothing left to find gives the next one down, then up.
        const pool = tier ? [tier, 'rare', 'epic', 'legendary'].map(missing).find(list => list.length) ?? [] : [];
        const outfit = pool.length ? pool[Math.floor(choice * pool.length)] : null;
        save({ ...progress, cards: owned, fresh, packs: progress.packs - 1, sinceEpic, sinceLegendary, outfits: outfit ? [...progress.outfits, outfit] : progress.outfits, sinceOutfit: outfit ? 0 : progress.sinceOutfit + 1 });
        if (outfit) results.outfit = outfit;
        return results;
      },
      // An outfit won outside a pack: a rival chapter's.
      addOutfit(id) {
        const progress = read();
        return !Animyth.outfits?.[id] || progress.outfits.includes(id) ? progress : save({ ...progress, outfits: [...progress.outfits, id] });
      },
      // A legend handed over as a prize.
      gift(pulls) {
        const progress = read(), { owned, results, fresh } = grant(progress, pulls.filter(pull => playable.includes(pull?.id) && cards[pull.id].wave === 1 && finishes[pull.finish]).map(pull => ({ ...pull, edition: null })));
        save({ ...progress, cards: owned, fresh });
        return results;
      },
      // A woken Warden's card takes a gold finish, unless it already has a better one.
      polish(id) {
        const progress = read(), entry = progress.cards[id];
        if (!entry || finishes[entry.finish].order >= finishes.gold.order) return progress;
        return save({ ...progress, cards: { ...progress.cards, [id]: { ...entry, finish: 'gold' } } });
      },
      // Packs handed over by the story: a story beat or a woken Warden.
      award(count) {
        const progress = read();
        return save({ ...progress, packs: progress.packs + count, earned: progress.earned + count });
      },
      toggleDeck(id) {
        const progress = read();
        if (!progress.cards[id]) return progress;
        const base = progress.deck;
        const deck = base.includes(id) ? base.filter(other => other !== id) : base.length < 12 ? [...base, id] : base;
        return save({ ...progress, deck, swaps: progress.swaps + 1 });
      },
    };
  }

  Animyth.collection = createCollection();
})();
