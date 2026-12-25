(() => {
  const { cards, factions, battle, collection, playable, rarities, finishes, editions, starterDeck, traits, unbox } = Animyth;
  const { t, lanes, card: cardText } = AnimythLocale;
  const $ = id => document.getElementById(id);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer: fine)');
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const nameOf = id => cards[id].name;
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  // How fast battles play, as a share of the pace the duels are written in.
  const speeds = { slow: .7, normal: 1, fast: 1.7 };
  let battleSpeed = 'normal';
  const resultNames = { 1: 'resultWin', 0: 'resultDraw', '-1': 'resultLoss' };

  let matchIndex = 0;
  // First battle: the companion leads a fixed, cheap opening hand.
  function lessonOrder(pal = Animyth.intro?.companion?.() ?? 'ombi') {
    const rest = starterDeck.filter(id => id !== pal).sort((a, b) => cards[a].cost - cards[b].cost || cards[b].power - cards[a].power);
    return [starterDeck.includes(pal) ? pal : 'ombi', ...rest].slice(0, starterDeck.length);
  }
  const campaign = Animyth.campaign;
  // Helpers the Legends book shares with the match screen.
  Animyth.ui = {
    usesBridges: () => state?.bridges === true,
    // The disabled Play button cannot dispatch a click while a card awaits a lane.
    // A server deadline still submits the moves that are already on the board.
    finishLiveRound(run) {
      if (run?.live && run === rivalRun && state.outcome === null) return commit(true);
    },
    icon, cardText, announce: message => announce(message), refreshCollection: () => refreshCollection(), renderArchive: () => renderArchive(),
    portraitFrame: (id, options) => portraitFrame(id, options), say: (voice, text, hold) => say(voice, text, hold),
    stepLegend, openPacks,
    inspectLegend(id) { archiveId = id; collection.seen(id); Animyth.book.show('album',{detail:true}); },
  };
  // The campaign step this match belongs to, if any.
  let step = null;
  // The coming round as foreseen while planning (see foresee).
  let outlook = null;
  // Whether Ani has told the player this match how to beat a Warden (see wardenHint).
  let wardenHinted = false;
  // A rival match: the server holds the match and sends the rival's plan for each round (see rival.js).
  let rivalRun = null;
  const showcase = Animyth.showcase;
  const opponent = () => showcase.opponent(state, step, rivalRun?.rival);
  const foeCopy = id => rivalRun?.copies?.[id] ?? {};
  const freshMatch = () => {
    matchesAtStart = collection.read().matches;
    rivalRun = Animyth.rivalRun ?? null;
    activeSolo = !rivalRun && !tryout.length;
    ownedPlays = new Set(rivalRun?.live ? (rivalRun.ownedPlays ?? []) : []); undo = [];
    if (rivalRun) { step = null; return structuredClone(rivalRun.state); }
    const options = matchOptions();
    return activeSolo ? journey.start(matchIndex,options,step) : battle.createMatch(matchIndex,options);
  };
  // Developer aid: index.html?try=id,id,… fields those legends in a free battle (give 24: the first twelve are yours, the rest the opponent's), without touching the save.
  const tryout = (new URLSearchParams(location.search).get('try') ?? '').split(',').filter(id => cards[id]);
  const twelve = (ids, shift) => Array.from({ length: 12 }, (_, index) => ids[(index + shift) % ids.length]);
  let homeLanes = null;
  // Two friends against a Warden stand in that Warden's own place (live.js names it on the run).
  const askedPlace = () => new URLSearchParams(location.search).get('place') ?? Animyth.rivalRun?.place ?? (tryout.length ? 'ember' : step?.realm);
  // Long names: a name that does not fit its half of the score plate is set smaller, down to 60%, before it is cut.
  function fitNames() {
    for (const name of document.querySelectorAll('.scoreboard .team h2')) {
      name.style.fontSize = '';
      const room = name.clientWidth, need = name.scrollWidth;
      if (room > 0 && need > room) name.style.fontSize = `${Math.max(.6, room / need) * parseFloat(getComputedStyle(name).fontSize) - .25}px`;
    }
  }
  {
    const board = document.querySelector('.scoreboard');
    let queued = 0;
    const later = () => { cancelAnimationFrame(queued); queued = requestAnimationFrame(fitNames); };
    for (const name of board.querySelectorAll('.team h2')) new MutationObserver(later).observe(name, { childList: true, characterData: true, subtree: true });
    new ResizeObserver(later).observe(board);
    document.fonts?.ready.then(later);
  }

  // Both sides bring an Awakener's gifts: the player's own build, and a build that grows with the opponent.
  const rivalBuilds = [[], ['bold'], ['bold', 'steadfast'], ['scout', 'vanguard'], ['caller', 'mender', 'stand']];
  // Stronger opponents bring a Call of their own.
  const rivalCalls = [null, null, 'gale', 'guard', 'twin'];
  const matchOptions = () => {
    const options = chooseMatch(), mine = Animyth.awakener?.get?.();
    const rival = step?.match ? Math.min(4, (step.chapter ?? 1) - 1) : options.keeper ?? 0;
    return { ...options, wayHome: Animyth.wayHomeEnabled && !options.lesson, bridges: !options.lesson, teachDraw: step?.realm === 'ember' && step.index === 1, place: askedPlace(), gifts: [Animyth.awakener?.build?.() ?? [], rivalBuilds[rival] ?? []], calls: [Animyth.awakener?.call?.() ?? null, rivalCalls[rival] ?? null], realms: [mine?.realm ?? null, step?.realm ?? null] };
  };
  const chooseMatch = () => {
    // ?warden=<id> puts that Warden on the tryout board, to look at it without playing a chapter up to it.
    if (tryout.length) { const warden = ['localhost','127.0.0.1'].includes(location.hostname) ? new URLSearchParams(location.search).get('warden') : null; return { deck: twelve(tryout, 0), foe: twelve(tryout, 12), keeper: 0, ...(cards[warden] ? { boss: warden } : {}) }; }
    const base = { deck: collection.deck() ?? starterDeck, keeper: collection.keeper() };
    step = campaign.node();
    if (!step?.match) return { ...base, gentle: collection.read().matches <= 1 };
    const rules = step.match();
    return { ...base, keeper: 0, ...rules, order: rules.lesson ? lessonOrder() : undefined };
  };

  // Voices: the companion, Ani the guide, the rival and the Hollow, one short line at a time.
  const barkQueue = [];
  let barkTimer = 0;
  function say(voice, text, hold = 4200) {
    if (!text) return;
    barkQueue.push({ voice, text, hold });
    if (!barkTimer) nextBark();
  }
  function nextBark() {
    const box = $('bark');
    const line = barkQueue.shift();
    if (!line) { box.hidden = true; barkTimer = 0; return; }
    const pal = campaign.companion();
    const who = { pal: [cards[pal].name, cards[pal].art], ani: ['Ani', 'voices/ani.webp'], rival: [campaign.rival.name, campaign.rival.art], hollow: ['The Hollow', ''], foe: [$('botName').textContent, ''] }[line.voice];
    box.dataset.voice = line.voice;
    box.toggleAttribute('data-warden', step?.kind === 'warden');
    const face = line.voice === 'foe' ? `<span class="bark-hole bark-foe" aria-hidden="true">${icon('shield')}</span>` : '<span class="bark-hole" aria-hidden="true"></span>';
    box.innerHTML = `${who[1] ? `<img alt="" src="assets/${who[1]}">` : face}<div><strong>${who[0]}</strong><p>${line.text}</p></div>`;
    box.hidden = false;
    box.style.animation = 'none'; void box.offsetWidth; box.style.animation = '';
    barkTimer = setTimeout(nextBark, line.hold);
  }
  // pacing & drama: the opponent answers what just happened to it, in words only, at most once a round and never
  // two rounds running. A live rival is a real child, so nobody speaks for them; the lesson keeps its own guide.
  let foeSpoke = -9;
  function foeReact(kind, round) {
    if (step?.kind === 'rival' || (step && ['lumen','veil','tide'].includes(step.realm))) return;
    if (round <= foeSpoke) foeSpoke = -9;
    if (!kind || Animyth.rivalRun || state.lesson || round - foeSpoke < 2 || barkQueue.length) return;
    const voice = step?.kind === 'rival' && step.realm !== 'veil' ? 'rival' : step ? 'hollow' : 'foe';
    foeSpoke = round;
    say(voice, t(`${voice === 'hollow' ? 'hollow' : 'foe'}${kind}${1 + Math.floor(Math.random() * 3)}`), 3400);
  }
  function hush() {
    barkQueue.length = 0;
    clearTimeout(barkTimer);
    barkTimer = 0;
    $('bark').hidden = true;
  }
  function openingLines() {
    hush();
    // In the first lesson the guide panel does the talking.
    if (!step || state.lesson) return;
    const clue = Animyth.chronicle.start(step,state);
    if (step.kind === 'warden') {
      for (const text of campaign.voice(step)) say('hollow', text, 3400);
      say('ani', journey.advice(state) ?? step.rule, 5200);
      return;
    }
    say(step.kind === 'rival' ? 'rival' : 'pal',clue);
    if (step.realm==='tide' && step.index===4) {
      say('ani','Optional challenge: retake a bridge after losing it. Watch the points change.',6500);
      return;
    }
    if (step.realm==='tide' && step.index===5) {
      say('ani','Bulo grows stronger every round in the next battle. Try taking both sides here.',6500);
      return;
    }
    if (step.teach && !state.lesson && !state.tide) say('ani', step.teach, 5600);
  }
  // Story steps play before the next battle and hand over a pack.
  function throughStory(then) {
    const node = campaign.node();
    const arrive = () => {
      if (tryout.length || Animyth.rivalRun) then();
      else Animyth.tide.before(campaign.node(),then);
    };
    if (node?.kind !== 'story') { arrive(); return; }
    hush();
    Animyth.chronicle.show(node, ({ skipped } = {}) => {
      const completed = campaign.clear(node);
      if (completed) collection.award(1);
      refreshCollection();
      if (node.ending) {
        if (completed && Animyth.homeArrival?.finale(skipped)) return;
        Animyth.world?.open();
        return;
      }
      arrive();
      if (completed) say('ani', 'A pack for the road. It is waiting in Legends.', 4600);
    });
  }
  let cleared = null, lastTape = null;
  let bonded = [];
  let skipShow = null;
  let today = null;
  let wakesAtStart = 0;
  const journey = Animyth.journey;
  let ownedPlays = new Set(), undo = [], activeSolo = false;
  const remember = () => undo.push({ plays: [...plans], wake, call });
  function previousAction() {
    if (resolving || state.outcome !== null) return;
    if (selected || callPick) { selected = null; callPick = false; }
    else if (undo.length) {
      ({ plays:plans, wake, call } = undo.pop());
    }
    else if (call !== null) call = null;
    else if (wake) wake = null;
    else plans.pop();
    render();
  }
  // Only for adults who explicitly enabled this tab's playtest in Rules.
  // Never send a hand, deck, campaign save, person or opponent identifier.
  function playtestSolo(kind) {
    if (!activeSolo || !Animyth.funnel?.sharing) return;
    Animyth.funnel.count('solo_'+kind);
    if (step?.match && ['start','win','loss','draw'].includes(kind))
      Animyth.funnel.count('campaign_'+step.realm+'_'+(step.index+1)+'_'+kind);
  }
  // The battle is fought where the story stands: each realm has its own place. (?place=grove tries one.)
  const placeNames = { ember: 'The Ash Chamber', grove: 'The Rootway', bastion: 'The High Wall', lumen: 'The Sun Stair', veil: 'The Moon Court', tide: 'The Reef Gate' };
  // Fetches the bodies of the cards both sides hold right now, yours first. The rest of a deck is fetched as it is
  // drawn, so a battle costs only the creatures that can actually come into play.
  function warmHands() {
    if (typeof state === 'undefined' || !state || document.body.classList.contains('first-battle')) return;
    const yours = state.sides[0].hand, theirs = state.sides[1].hand, order = [];
    // On the first bridge only the chosen companion is needed. The reveal preloads
    // both actual plays; never fetch the hidden opponent's entire hand on the title.
    if (state.lesson) {
      if (state.round === 1 && !document.body.classList.contains('opening')) order.push(campaign.companion());
      else if (state.round > 1) order.push(...yours.filter(id => cards[id]?.cost <= state.sides[0].energy));
    } else if (Animyth.stage?.mobile) order.push(...yours, ...theirs);
    else for (let i = 0; i < Math.max(yours.length, theirs.length); i++) order.push(yours[i], theirs[i]);
    const bodies = order.map(card => card?.id ?? card).filter(id => typeof id === 'string');
    if (bodies.join() === (Animyth.bodies ?? []).join()) return;
    Animyth.bodies = bodies;
    void Animyth.arena?.warm?.(bodies);
  }
  function standInPlace() {
    const asked = askedPlace();
    const place = placeNames[asked] ? asked : 'ember';
    Animyth.place = place;
    Animyth.arena?.setPlace(place);
    // Creatures from the last battle that are not in this one hand their graphics memory back (phones run out of it).
    if (typeof state !== 'undefined' && state) {
      const bodies = side => [...side.hand, ...(side.board ?? []).flat(), ...side.deck].map(card => card?.id ?? card).filter(id => typeof id === 'string');
      const mine = bodies(state.sides[0]), theirs = bodies(state.sides[1]);
      Animyth.arena?.rest?.([...mine, ...theirs]);
      warmHands();
    }
    for (const label of document.querySelectorAll('[data-text="chamber"]')) label.textContent = placeNames[place];
    document.title = `${placeNames[place]} · Animyth`;
    homeLanes ??= [...lanes];
    lanes.splice(0, lanes.length, ...(Animyth.placeRules[place]?.lanes ?? homeLanes));
    const bend = typeof state !== 'undefined' && state?.place ? Animyth.placeRules[state.place] : null, plate = $('placeRule');
    // On a phone the rule starts folded to its chip: it is said aloud in round 1, and the board needs the room.
    plate.hidden = !bend; plate.open = false;
    if (bend) plate.innerHTML = `<summary>${icon(bend.icon)}<span>${bend.name}</span></summary><p><b>${t('placeRuleLabel')}</b> ${bend.text}${step?.realm==='tide' && step.index===5 ? '<br><button type="button" class="quiet" data-bulo>See Bulo grow</button>' : ''}</p>`;
  }
  // The reward and outcome share one save. If the device closed between that
  // write and the campaign write, repair just the completed bridge on boot.
  const firstProfile = collection.read();
  let matchesAtStart = firstProfile.matches;
  if (firstProfile.firstGift?.won) {
    const bridge = campaign.node();
    if (bridge?.realm === 'ember' && bridge.index === 0) campaign.clear(bridge);
  }
  const initialOptions = matchOptions();
  let pending = !tryout.length && !Animyth.rivalRun && journey.restore(initialOptions,step);
  let state = pending?.state ?? battle.createMatch(matchIndex, initialOptions);
  standInPlace();
  wakesAtStart = state.sides[0].wakes;
  let selected = null;
  // Cards committed to a lane this round, in the order they were placed.
  let plans = [];
  const draft = () => battle.preview(state, 0, plans);
  let wake = null;
  // The bridge the Call is laid on this round, and whether the player is choosing one.
  let call = null, callPick = false;
  // An outfit that rode along in the pack just opened; shown when the pack is done.
  let foundOutfit = null;
  let resolving = false;
  let coachEnabled = false;
  let inspection = { id: 'ombi', side: 0 };
  let archiveId = null;
  let preview = { main: false, archive: false };
  const factionOrder = Object.keys(factions);
  const atlasOrder = [...playable].sort((a, b) => factionOrder.indexOf(cards[a].faction) - factionOrder.indexOf(cards[b].faction) || cards[a].cost - cards[b].cost);
  const soundscape = Animyth.soundscape;
  const isLiveBoard = () => document.body.classList.contains('battle-live');

  function artwork(id, lazy = false, living = false, depth = false) {
    const loading = lazy ? ' loading="lazy"' : '';
    const { art, portrait } = cards[id];
    const anchor = `${portrait.x * 100}% ${portrait.y * 100}%`;
    return `<span class="artwork"${living ? ` data-living="${id}"` : ''}${depth ? ` data-depth="${id}"` : ''} style="--portrait-anchor:${anchor};--portrait-zoom:${portrait.zoom}" aria-hidden="true">
      <img alt=""${loading} src="assets/${art}">
    </span>`;
  }

  function factionStyle(card) {
    return `--faction:${factions[card.faction].color}`;
  }

  function cardFace(id, className) {
    const family = cards[id].faction === 'ember' ? 'ombi' : 'tuffel';
    return `<img class="${className}" src="assets/duel-frame-${family}.webp" alt="">`;
  }

  function statsValue(strength, card) {
    if (strength > card.power) return ' boosted';
    if (strength < card.power) return ' reduced';
    return '';
  }

  function miniCard(id, options, collectionView) {
    const card = Animyth.bridgeCard(id, state.bridges);
    const cost = options.action === 'hand' ? battle.cost(state, 0, id) : card.cost;
    const { strength = card.power, life = card.life, shownLife = life, selected: picked, action, side, row, active, insufficient, hit, flag, arrived, lazy, slot, outlook, edge } = options;
    const style = factionStyle(card);
    const pressed = picked === undefined ? '' : ` aria-pressed="${picked}"`;
    const attributes = ` type="button" data-action="${action}" data-card="${id}" data-focus="${action}-${side ?? ''}-${id}"${side === undefined ? '' : ` data-side="${side}"`}${slot ? ` data-slot="${slot}"` : ''}${pressed}`;
    const hint = insufficient ? ` · ${t('insufficient')}` : options.noSlot ? ` · ${t('lanesFull')}` : '';
    const told = action === 'hand' ? AnimythLocale.short?.(id, state.bridges) : null;
    const foretold = outlook ? ` · ${outlook.fallen ? t('forecastFalls') : t('forecastHurt', { damage: outlook.damage })}` : '';
    const description = `${card.name}${row === undefined ? '' : row === 0 ? `, ${t('front')}` : `, ${t('rear')}`} · ${t('cost')} ${cost} · ${t('power')} ${strength} · ${t('health')} ${life}${active ? ` · ${t('awakened')}` : ''}${edge ? ` · ${t('edgeUp')}` : ''}${told ? ` · ${told.name}: ${told.text}` : ''}${foretold}${hint}`;
    const classes = ['mini-card', 'framed', action === 'hand' && 'kc', card.signature && 'signature', active && 'awoken', insufficient && 'insufficient',
      arrived && 'arrive', hit?.fallen && 'fallen'].filter(Boolean).join(' ');
    const owner = side===1?null:collectionView;
    const mine = side === 1 ? foeCopy(id) : owner.cards[id];
    const finish = mine?.finish ?? 'standard';
    const seal = mine?.edition === 'founder' ? `<span class="card-seal founder" aria-hidden="true"><b>${String(mine.serial ?? 0).padStart(4, '0')}</b><i>/${editions.founder.limit}</i></span>` : mine?.edition ? '<span class="card-seal" aria-hidden="true"><b>1</b><i>st</i></span>' : '';
    return `<button class="${classes}" style="${style};--rarity:${rarities[card.rarity].color};--len:${card.name.length}" data-rarity="${card.rarity}" data-finish="${finish}" aria-label="${description}"${attributes}${hint ? ' aria-disabled="true"' : ''}>
      ${cardFace(id, 'mini-frame')}
      ${artwork(id, lazy, false, action === 'hand' && Animyth.depthCard?.alive(id, finish))}
      ${action === 'hand' ? `<span class="card-finish" aria-hidden="true"></span>${seal}${Animyth.studio.symbol(owner?.books[id]?.motif)}` : ''}
      <span class="mini-gem" aria-hidden="true"></span>
      <span class="mini-top" aria-hidden="true"><span class="mini-cost${cost < card.cost ? ' is-discount' : ''}">${cost}</span><span class="mini-top-name" style="--len:${card.name.length}">${card.name}</span>${icon(factions[card.faction].mark)}</span>
      <span class="unit-crest" aria-hidden="true">${icon(factions[card.faction].mark)}</span>
      ${active ? `<span class="unit-mark" aria-hidden="true">${icon('spark')}</span>` : ''}
      ${action === 'hand' ? Animyth.abilityBand?.(id, state.bridges) ?? '' : ''}
      <span class="mini-bottom" aria-hidden="true"><span class="mini-name">${card.name}</span>
        <span class="mini-stats"><span class="stat-piece${statsValue(strength, card)}">${icon('sword')}${strength}</span><span class="stat-piece health">${icon('heart')}<span data-hp="${life}">${shownLife}</span></span></span></span>
      ${hit?.damage > 0 ? `<span class="damage-flag" aria-hidden="true"${isLiveBoard() ? ' hidden' : ''}>−${hit.damage}</span>` : ''}
      ${flag ? `<span class="damage-flag ability-flag" aria-hidden="true">${flag}</span>` : ''}
      ${edge ? `<span class="edge-chip" aria-hidden="true">${icon(factions[card.faction].mark)}<b>+1</b></span>` : ''}
      ${outlook ? `<span class="forecast-flag${outlook.fallen ? ' is-ko' : ''}" aria-hidden="true">${outlook.fallen ? 'K.O.?' : `${icon('heart')}−${outlook.damage}`}</span>` : ''}
    </button>`;
  }

  // The game card at any size is drawn by card-face.js, the same face everywhere.
  const gameCard = (id, options = {}) => Animyth.cardFace(id, { labels: true, tilt: true, ...options });
  Animyth.gameCard = gameCard;

  function heroCard(id, context, status = {}) {
    const bridges = context === 'main' && state.bridges;
    const card = Animyth.bridgeCard(id, bridges);
    const faction = factions[card.faction];
    const { unit, positionText = faction.name, strength = card.power, health = card.life, animation = false, pickedWake = false, readyToWake = false } = status;
    const isPreview = !unit && preview[context] && card.signature;
    const glowing = isPreview || unit?.awake;
    const opponentCard = inspection?.side === 1 && context === 'main';
    const copy = opponentCard ? foeCopy(id) : collection.read().cards[id];
    const playButton = !unit && card.signature && context !== 'reward';
    const { ability, lore } = cardText(id, bridges);
    const cost = !unit && !opponentCard && context === 'main' ? battle.cost(state, 0, id) : card.cost;
    return `<div class="inspect-body">
      <div class="inspect-meta"><span>${icon(faction.mark)} ${faction.name}</span><span>${positionText}</span></div>
      <div class="card-stage">
        <div class="hero-face${glowing ? ' is-awake' : ''}${animation ? ' wake-animation' : ''}" style="${factionStyle(card)}">
          ${Animyth.cardFace(id, { ...copy, bridges, cost, labels: true, tilt: true, power: strength + (isPreview ? battle.awakenBonus : 0), life: health + (isPreview ? battle.awakenBonus : 0) })}
        </div>
      </div>
      <div class="sheet-ability hero-rule" style="${factionStyle(card)}"><small>${ability?.timing ?? t('baseCard')}</small>${ability ? `<strong>${icon(faction.mark)}${ability.name}</strong>` : ''}<p>${ability?.text ?? t('noAbility')}</p></div>
      <p class="sheet-tags hero-tags">${[rarities[card.rarity].name, copy?.finish && copy.finish !== 'standard' && finishes[copy.finish].name, copy?.edition && editions[copy.edition].name].filter(Boolean).map((word, index) => `<span class="sheet-tag${index ? '' : ' sheet-rarity'}" style="--rarity:${rarities[card.rarity].color}">${word}</span>`).join('')}</p>
      ${context === 'main' && unit && !unit.planned && !unit.mate && !resolving ? `<button class="quiet inspect-bond" type="button" data-profile-card="${id}" data-owner="${inspection.side}">${icon('spark')} ${opponentCard ? 'View opponent' : 'View bond'}</button>` : ''}
      <div class="hero-stats">
        <div>${icon('bolt')} ${t('cost')} <strong>${cost}</strong></div>
        <div>${icon('sword')} ${t('power')} <strong${isPreview ? ' class="preview-stat"' : ''}>${strength + (isPreview ? battle.awakenBonus : 0)}</strong></div>
        <div>${icon('heart')} ${t('health')} <strong${isPreview ? ' class="preview-stat"' : ''}>${health + (isPreview ? battle.awakenBonus : 0)}</strong></div>
      </div>
      <p class="lore">“${lore}”</p>
      ${playButton ? `<button class="quiet preview-button" type="button" data-action="preview" data-context="${context}" data-focus="preview-${context}" aria-pressed="${isPreview}">${icon(isPreview ? 'replay' : 'spark')} ${isPreview ? t('resetPreview') : t('preview')}</button>
        ${isPreview ? `<p class="preview-confirm">${t('previewBonus')}</p>` : ''}` : ''}
      ${readyToWake ? `<button class="quiet preview-button" type="button" data-action="wake" data-card="${id}" data-focus="inspector-wake-${id}" aria-pressed="${pickedWake}">${icon('spark')} ${pickedWake ? t('removeAwake') : t('awakeThis', { card: card.name })}</button>` : ''}
    </div>`;
  }

  function renderInspector(view, phase) {
    const { id, side } = inspection;
    const found = battle.locate(view.sides[side], id);
    const played = view.history.some(round => round.events.some(event => event.type === 'play' && event.side === side && event.id === id));
    let positionText = t('inDeck');
    if (found) positionText = `${side === 0 ? t('yourSide') : $('botName').textContent} · ${lanes[found.lane]}`;
    else if (side === 1) positionText = played ? t('fallen') : t('keeper');
    else if (view.sides[0].hand.includes(id)) positionText = t('inHand');
    else if (played) positionText = t('fallen');
    const animation = phase?.events.some(event => event.type === 'wake' && event.side === side && event.id === id);
    const status = found ? {
      unit: found.unit, strength: battle.power(found.unit, view.sides[1 - side].board[found.lane]), health: found.unit.life,
      animation, pickedWake: wake === id, readyToWake: !resolving && side === 0 && battle.canWake(state, 0, id),
    } : {};
    $('inspector').innerHTML = heroCard(id, 'main', { ...status, positionText });
  }

  function placementSlot(view, lane, row) {
    const opposing = view.sides[1].board[lane][0];
    const ally = view.sides[0].board[lane][0];
    const position = t(row ? 'rearPlacement' : 'frontPlacement');
    const hint = row ? t('behindAlly', { card:nameOf(ally.id) })
      : opposing ? t('facesEnemy', { card:nameOf(opposing.id) }) : t('unopposedLane');
    const edge = row || !opposing ? '' : battle.advantage(selected, opposing.id) ? 'edgeUp' : battle.advantage(opposing.id, selected) ? 'edgeDown' : '';
    const description = t('placeInSlot', { lane:lanes[lane], position, hint }) + (edge ? ' ' + t(edge) : '');
    return `<div class="slot placement-slot${row ? ' rear-slot' : ''}" data-anchor="drop-${lane}-${row}">
      <button type="button" class="placement-target" data-action="lane" data-lane="${lane}" data-focus="lane-${lane}" aria-label="${description}" aria-pressed="false">
        <span class="placement-mark" aria-hidden="true">${icon(row ? 'plus' : 'drop')}</span>
        <span class="placement-label" aria-hidden="true"><strong>${position}</strong><span>${row ? nameOf(ally.id) : hint}</span>${edge ? `<span class="edge-chip ${edge === 'edgeUp' ? 'is-up' : 'is-down'}">${icon(factions[cards[edge === 'edgeUp' ? selected : opposing.id].faction].mark)}<b>${edge === 'edgeUp' ? '▲' : '▼'} ${t(edge)}</b></span>` : ''}</span>
      </button>
    </div>`;
  }

  function battleSide(view, side, lane, phase, collectionView) {
    const { board } = view.sides[side];
    const units = board[lane];
    const canPlace = side === 0 && !resolving && selected && battle.canPlay(view, 0, selected, lane);
    const visualEvents = phase?.events ?? [];
    const conflict = visualEvents.find(event => event.type === 'hit' && event.lane === lane);
    // While planning: what the coming fight does to each legend, if the other side adds nothing.
    const omen = id => {
      if (!outlook || phase) return null;
      const struck = outlook.events.filter(event => event.type === 'ability' && event.side !== side && event.target === id && event.amount && ['strike', 'drain'].includes(event.kind));
      const fight = outlook.events.find(event => event.type === 'hit' && event.lane === lane && event.ids[side] === id);
      const damage = struck.reduce((total, event) => total + event.amount, 0) + (fight?.damage[side] ?? 0);
      const fallen = struck.some(event => event.fallen) || Boolean(fight?.fallen[side]);
      return damage || fallen ? { damage, fallen } : null;
    };
    return `<div class="battle-side${side === 1 ? ' bot-side' : ''}" aria-label="${side === 1 ? t('keeperSide') : t('yourSide')}">${[0, 1].map(row => {
      const unit = units[row];
      if (!unit) {
        const anchor = `seat-${side}-${lane}-${row}`;
        if (canPlace && row === units.length) return placementSlot(view, lane, row);
        return `<div class="slot empty" data-anchor="${anchor}" aria-label="${row ? t('emptyBack') : t('emptyFront')}">${icon('spark')}</div>`;
      }
      const id = unit.id;
      const strength = battle.power(unit, view.sides[1 - side].board[lane]);
      if (unit.planned) {
        return `<div class="slot board-unit is-planned" data-planned="${lane}" data-anchor="seat-${side}-${lane}-${row}">${miniCard(id, { action: 'unplan', side, row, strength, life: unit.life, outlook: omen(id), edge: unit.edge > 0 }, collectionView)}<span class="planned-tag"${plans.length > 1 ? ` data-order="${plans.findIndex(p => p.id === id) + 1}"` : ''}>${t('planned')}</span></div>`;
      }
      const arrived = visualEvents.some(event => event.side === side && event.id === id && event.type === 'wake');
      const hit = row === 0 && conflict ? { damage: conflict.damage[side], fallen: conflict.fallen[side] } : null;
      const shownLife = hit && isLiveBoard() ? conflict.lifeBefore[side] : unit.life;
      const woke = visualEvents.some(event => event.type === 'wake' && side === event.side && id === event.id);
      const boosted = visualEvents.find(event => event.type === 'ability' && side === event.side && id === event.target
        && ['gnist', 'slipstream', 'rally', 'bolster', 'lastlight', 'heling', 'emberdust'].includes(event.kind));
      const flag = woke ? '+2 / +2' : boosted ? '+' + boosted.amount : '';
      const drawOnWake = view.round < view.rounds && view.sides[0].deck.length && battle.ability(view,id)?.id==='tempo';
      const wakeButton = side === 0 && !selected && !callPick && !resolving && battle.canWake(state, 0, id)
        ? `<button type="button" class="wake-control" data-action="wake" data-card="${id}" data-focus="wake-${id}" aria-label="${t('awakeLabel', { card: nameOf(id) })}${drawOnWake ? ' · Draw one next round if it survives reveal' : ''}" aria-pressed="${wake === id}">${icon(wake === id ? 'check' : 'wake-sigil')}${drawOnWake ? '<b class="wake-draw" aria-hidden="true">+1 card</b>' : ''}<span>${wake === id ? t('removeAwake') : t('awake', { card: nameOf(id) })}</span></button>`
        : '';
      const trace = state.wayHome && !phase && !resolving && !row && battle.canCover(state,side,lane)
        && state.sides[side].board[lane][0].id===id && (side===1 ||
          (selected ? battle.canPlay(view,0,selected,lane) : view.sides[0].hand.some(card=>battle.canPlay(view,0,card,lane))));
      const print = trace ? `<span class="home-print" data-seat="${side}" role="img" aria-label="Footprint · ${nameOf(id)} can be protected"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="5" cy="10" rx="2.1" ry="3"/><ellipse cx="10" cy="6" rx="2.1" ry="3"/><ellipse cx="16" cy="6" rx="2.1" ry="3"/><ellipse cx="20" cy="11" rx="2" ry="3"/><path d="M5 18Q12 4 19 18Q20 23 12 20Q4 23 5 18Z"/></svg></span>` : '';
      return `<div class="slot board-unit" data-pawn="${side}-${id}" data-anchor="seat-${side}-${lane}-${row}">${miniCard(id, { action: 'inspect', side, row, strength, life: unit.life, shownLife, active: unit.awake, hit, flag, arrived, outlook: omen(id), edge: !phase && unit.edge > 0 }, collectionView)}${print}${wakeButton}</div>`;
    }).join('')}</div>`;
  }

  function laneTrait(view, lane, name) {
    const active = battle.traitActive(view, lane);
    if (!view.traits[lane]) return view.openLanes?.includes(lane) === false ? `<span class="lane-closed">${t('laneLater')}</span>` : '';
    const round = view.traits[lane].round;
    const label = active ? traits[active].name : t('traitRound', { round });
    const description = active ? traits[active].text : t('traitHidden', { round });
    return `<details class="lane-trait" name="lane-traits"${active ? '' : ' data-hidden'}>
      <summary aria-label="${name} · ${label}">${icon('spark')}<span>${label}</span></summary>
      <p class="trait-description"><strong aria-hidden="true">${label} · </strong>${description} ${outlook ? "Dotted scores assume your opponent passes." : ""}</p>
    </details>`;
  }

  function volunteer(lane) {
    if (!battle.canCover(state,0,lane) || resolving || state.outcome !== null || selected || callPick || state.sides[0].board[lane]?.length !== 1) return;
    return plans.find(p => p.lane === lane && !plans.some(q => q.destination === lane || (q.destination != null && q.lane === lane)) && (state.wayHome || p.cover || !plans.some(other => other.cover)));
  }
  function relayText(play) {
    if (state.wayHome) {
      const friend = nameOf(state.sides[0].board[play.lane][0].id);
      return play.cover ? `${nameOf(play.id)} will protect ${friend}.` : `${friend} leads. Tap Protect to swap.`;
    }
    return t(play.cover ? 'takeFrontDone' : 'takeFrontAction', {
      card:nameOf(play.id),friend:nameOf(state.sides[0].board[play.lane][0].id)
    });
  }
  function swapFront(lane) {
    const play = volunteer(lane);
    if (!play) return;
    remember();
    plans = plans.map(p => p!==play ? p : play.cover ? {id:p.id,lane} : {...p,cover:true});
    render();
    announce(relayText(volunteer(lane)));
    soundscape.placement('lift');
  }

  function renderBoard(view, phase, score, collectionView) {
    $('lanes').innerHTML = lanes.map((name, lane) => {
      const swap = volunteer(lane);
      const protect = swap && state.wayHome ? (swap.cover ? 'Play behind' : 'Protect ' + nameOf(state.sides[0].board[lane][0].id)) : '';
      const result = score?.lanes[lane];
      // While planning, the lane is counted as it will stand after the fight, not before it.
      const totals = result?.totals ?? (phase ? null : outlook?.lanes[lane].totals) ?? [battle.lanePower(view, 0, lane), battle.lanePower(view, 1, lane)];
      const laneResult = result?.winner === 1 ? 'you' : result?.winner === -1 ? 'bot' : 'neutral';
      const worth = result?.value ?? (!phase && outlook?.lanes[lane].value || battle.laneValue(view, lane));
      const closed = view.openLanes?.includes(lane) === false;
      return `<section class="lane" data-result="${laneResult}"${closed ? ' data-closed' : ''} aria-label="${name}">
        ${battleSide(view, 1, lane, phase, collectionView)}
        <div class="lane-hud" data-anchor="lane-${lane}">
          ${!resolving && callPick && battle.canCall(state, 0, lane) ? `<button type="button" class="call-target" data-action="call-lane" data-lane="${lane}" data-focus="call-${lane}" aria-label="${t('callHere', { call: Animyth.calls[state.sides[0].call].name, lane: name })}"><img alt="" src="assets/awakener/calls/${state.sides[0].call}.webp"><span>${t('callHereShort')}</span></button>`
            : !resolving && call === lane ? `<span class="call-mark" aria-label="${t('callOn', { call: Animyth.calls[state.sides[0].call].name, lane: name })}"><img alt="" src="assets/awakener/calls/${state.sides[0].call}.webp"></span>`
            : phase?.name === 'call' ? phase.events.filter(event => event.lane === lane).map(event => `<span class="call-mark is-live" data-side="${event.side}"><img alt="" src="assets/awakener/calls/${event.kind}.webp"></span>`).join('') : ''}
          ${swap ? `<button type="button" class="take-front" data-action="relay" data-lane="${lane}" data-focus="relay-${lane}" aria-pressed="${!!swap.cover}" aria-label="${name}. ${relayText(swap)} ${protect || t(swap.cover?'holdFront':'takeFront')}" title="${protect || t('takeFrontHelp')}"><small>${name} · ${worth}</small><b>${protect?'':icon(swap.cover?'check':'shield')}${protect || t(swap.cover?'holdFront':'takeFront')}</b></button>` : `<div class="lane-divider" role="button" tabindex="${closed || resolving ? -1 : 0}"><h3>${name}</h3><span class="lane-points" aria-label="${t('lanePoints', { value: worth })}">${worth}</span>${[0, 1].filter(side => view.sides[side].crest === lane).map(side => `<span class="lane-crest" data-side="${side}" aria-label="Crest: worth ${Animyth.calls.crest.n} more to ${side === 0 ? 'you' : 'your rival'} here"><img alt="" src="assets/awakener/calls/crest.webp">+${Animyth.calls.crest.n}</span>`).join('')}</div>`}
          <div class="lane-meta">${laneTrait(view, lane, name)}
            ${totals.some(Boolean) && !closed ? `<span class="lane-power" ${!phase && outlook && !result ? 'data-forecast role="button" tabindex="0" title="Estimate if your opponent passes"' : ''} data-lead="${totals[0] > totals[1] ? 'you' : totals[1] > totals[0] ? 'bot' : 'tie'}" aria-label="${t('yourPower', { power: totals[0] })} · ${t('keeperPower', { power: totals[1] })}"><b>${totals[0]}</b><span aria-hidden="true">–</span><b>${totals[1]}</b><em>${totals[0] > totals[1] ? t('laneLeadYou', { value: worth }) : totals[1] > totals[0] ? t('laneLeadBot', { value: worth, name: $('botName').textContent }) : t('laneTied')}</em></span>` : ''}
          </div>
        </div>
        ${battleSide(view, 0, lane, phase, collectionView)}
      </section>`;
    }).join('');
  }

  // Private feedback for one planning turn. The server may have corrected a plan,
  // so use only successful events and the owner's actual hand after adoption.
  // Cards are unique. Bonus draws precede all regular deals, even on round 5.
  const handDraws = new WeakMap();
  function noteDraws(next, before) {
    if (next.outcome !== null || (next.overtime && next.round === 7)) return;
    const mine = next.sides[0];
    const events = next.history.at(-1)?.events.filter(e => e.side === 0) ?? [];
    const sources = events.filter(e => e.type === 'ability' && (e.kind === 'stjernekort' || e.kind === 'tempo'));
    const missed = !mine.deck.length && events.find(e =>
      ((e.type === 'play' && cards[e.id]?.ability?.id === 'stjernekort') ||
       (e.type === 'wake' && cards[e.id]?.ability?.id === 'tempo')) && !sources.some(s => s.id === e.id));
    if (!sources.length && !missed) return;
    const gained = mine.hand.filter(id => !before.has(id)).slice(0, sources.length);
    const notes = new Map(gained.map((id, i) => [id, t('bonusCard', { card: nameOf(sources[i].id), target: nameOf(id) })]));
    const lines = [...notes.values()];
    if (missed) lines.push(t('missedDraw', { card: nameOf(missed.id) }));
    if (!lines.length) return;
    const summary = notes.size > 1 ? t('bonusCount', { count: notes.size }) : lines[0];
    const feedback = { notes, summary, announcement: lines.join(' ') };
    handDraws.set(next, feedback);
    return feedback;
  }

  // Scroll only the hand and only once, after the new planning layout is in place.
  function showBonusCards() {
    const hand = $('hand');
    const cards = [...hand.querySelectorAll('.draw-bonus')].map(mark => mark.parentElement.getBoundingClientRect());
    if (!cards.length) return;
    const box = hand.getBoundingClientRect();
    // The phone hand snaps to card centres, so edge alignment can snap back.
    const centreIfClipped = (from, to) => {
      const start = Math.min(...cards.map(r => r[from])) - box[from];
      const end = Math.max(...cards.map(r => r[to])) - box[to];
      return start < 0 || end > 0 ? (start + end) / 2 : 0;
    };
    hand.scrollLeft += centreIfClipped('left', 'right');
    hand.scrollTop += centreIfClipped('top', 'bottom');

  }

  function renderHand(view, collectionView) {
    const { hand, energy, deck } = view.sides[0];
    $('playerStackCount').textContent = deck.length;
    $('playerStack').toggleAttribute('data-empty', !deck.length);
    $('playerStack').setAttribute('aria-label', t('cardsLeft', { count: deck.length }));
    const handEl = $('hand');
    const scrollPosition = handEl.scrollLeft, scrollTop = handEl.scrollTop;
    const notes = !resolving && handDraws.get(state)?.notes;
    $('handCount').textContent = t(hand.length === 1 ? 'cardCountOne' : 'cardCount', { count: hand.length });
    handEl.classList.toggle('is-full-hand',hand.length > 4);
    handEl.innerHTML = hand.map(id => miniCard(id, {
      action: 'hand', selected: id === selected && !resolving, insufficient: battle.cost(view, 0, id) > energy,
      noSlot: !resolving && view.outcome === null && battle.cost(view, 0, id) <= energy &&
        !lanes.some((_, lane) => battle.canPlay(view, 0, id, lane)),
    }, collectionView)).join('')
      || `<p class="hand-empty">${t('handEmpty')}</p>`;
    if (notes?.size) for (const button of handEl.querySelectorAll('button[data-card]')) {
      const note = notes.get(button.dataset.card);
      if (!note) continue;
      button.setAttribute('aria-label', note + ' ' + button.getAttribute('aria-label'));
      button.insertAdjacentHTML('beforeend', `<span class="draw-bonus" aria-hidden="true">${icon('stack')}+1</span>`);
    }
    handEl.scrollLeft = scrollPosition;
    handEl.scrollTop = scrollTop;
    handEl.parentElement.dataset.count = hand.length;
  }

  // Keep the planner outside the arena's gesture layer. Only the local seat
  // knows which card it saw. Destroy that face as soon as planning ends.
  const tools = document.createElement('aside');
  tools.id = 'bridgeTools';
  tools.hidden = true;
  tools.setAttribute('aria-label','Bridge tactics');
  document.body.append(tools);
  function settleTools() {
    if (tools.hidden) return;
    const anchors = ['.scoreboard','#rounds','#liveHud','#placeRule','#roundCoach'].map(selector=>document.querySelector(selector))
      .filter(el=>el && !el.hidden).map(el=>el.getBoundingClientRect()).filter(r=>r.height && r.bottom<innerHeight*.44);
    const top = Math.ceil(Math.max(8,...anchors.map(r=>r.bottom)))+6;
    const board = document.querySelector('.scoreboard')?.getBoundingClientRect();
    const cx = board?.width ? board.left+board.width/2 : innerWidth/2;
    const room = (innerWidth-tools.offsetWidth)/2-8;
    tools.style.left = Math.round(2*Math.max(-room,Math.min(room,cx-innerWidth/2)))+'px';
    tools.style.top = top+'px';
  }
  window.addEventListener('resize',settleTools);
  const toolObserver = new ResizeObserver(settleTools);
  toolObserver.observe(tools);
  function renderTools(view, phase) {
    tools.hidden = true;
    tools.replaceChildren();
    if (!view.bridges || phase || resolving || selected || callPick || view.outcome !== null) return;
    const {peek,seen,deckPeek} = state.sides[0];
    const row = [];
    const thumb = id => `<img src="assets/${cards[id].art}" alt="">`;
    if (plans.length>1) {
      const order = plans.map(({id},index)=>{
        const title = index===0?nameOf(id)+' goes first':'Move '+nameOf(id)+' to the front of the reveal order';
        return `<button type="button" data-first="${index}" ${index===0?'disabled':''} title="${title}" aria-label="${title}">${thumb(id)}<b>${index+1}</b></button>`;
      }).join('');
      row.push(`<div class="chain"><span>Reveal order<small>Tap to go first</small></span>${order}</div>`);
    }
    const play = plans.find(p=>p.id==='swashle');
    const choices = play ? battle.destinations(state,0,play).filter(i=>!plans.some(p=>p.lane===i && p.cover)) : [];
    if (choices.length) {
      const swap = choices.map(i=>{
        const target = state.sides[0].board[i][0].id;
        return `<button type="button" data-swap="${i}" aria-pressed="${play.destination===i}" aria-label="Swap fronts with ${nameOf(target)} in ${lanes[i]}">${thumb(target)}${i<play.lane?'←':'→'} ${nameOf(target)}${play.destination===i?' ✓':''}</button>`;
      }).join('');
      row.push(`<div class="crossing"><span>Swap fronts</span>${swap}</div>`);
    }
    if (cards[deckPeek]) row.push(`<div class="glimpse">${thumb(deckPeek)}<span>Next in your deck<small>${nameOf(deckPeek)}</small></span></div>`);
    if (peek || seen) {
      const shown = peek && cards[peek];
      row.push(`<div class="glimpse">${shown?`<details><summary>${thumb(peek)}<span>In their hand<small>${nameOf(peek)} ▾</small></span></summary><div>${Animyth.cardFace(peek,{bridges:true,alive:false,ability:false})}<p>${cardText(peek,true).ability?.text ?? 'No special ability'}</p></div></details>`:''}${seen?'<span>They saw one<br>of your cards</span>':''}</div>`);
    }
    if (!row.length) return;
    tools.innerHTML = row.join('');
    tools.hidden = false;
    const hud = $('liveHud');
    if (hud) toolObserver.observe(hud);
    settleTools();
  }
  tools.addEventListener('click', event=>{
    document.querySelector('.round-call')?.remove();
    const button = event.target.closest('button');
    if (!button || resolving || selected || callPick || state.outcome!==null || !state.bridges) return;
    const first = Number(button.dataset.first), destination = Number(button.dataset.swap);
    const proposed = [...plans];
    let message, focus;
    if (first>0 && proposed[first]) {
      const [play] = proposed.splice(first,1);
      proposed.unshift(play);
      message = proposed.map((p,i)=>`${i+1}. ${nameOf(p.id)}`).join(', ');
      focus = `[data-first="${first}"]`;
    } else if (Number.isInteger(destination)) {
      const i = proposed.findIndex(p=>p.id==='swashle');
      if (i===-1) return;
      const {id,lane} = proposed[i], cancel = proposed[i].destination===destination;
      proposed[i] = cancel ? {id,lane} : {id,lane,destination};
      message = cancel ? 'Fronts will stay in place.' : `Swap fronts on ${lanes[lane]} and ${lanes[destination]} at reveal.`;
      focus = `[data-swap="${destination}"]`;
    } else return;
    try { battle.preview(state,0,proposed); } catch { announce('That order is no longer available.'); return; }
    remember();
    plans = proposed;
    render();
    announce(message);
    if (!event.detail) tools.querySelector(focus)?.focus({preventScroll:true});
  });
  // A crossing puzzle starts from an authored position. Its internal round
  // sets the Energy and abilities, not how many turns the player has taken.
  const roundTitle = (round,count) => rivalRun?.home?.goal ? 'One turn' :
    round>6 ? `Overtime ${round-6}/3` : t('round',{round,count:Math.min(count,6)});


  function renderTurn(view, phase) {
    const ended = state.outcome !== null;
    const selectedCard = Animyth.bridgeCard(selected, state.bridges);
    // In co-op the round is played out with the team's energy and Awakenings; the counters keep showing my own.
    const own = view.sides[0].own, energy = own?.energy ?? view.sides[0].energy;
    $('energy').textContent = `${energy}/${resolving || ended ? energy : state.sides[0].energy}`;
    $('energy').toggleAttribute('data-wide', $('energy').textContent.length > 3);
    $('wakes').textContent = (own?.wakes ?? view.sides[0].wakes) - (!resolving && wake !== null ? 1 : 0);
    const commit = $('commit');
    const needsLane = !ended && (selected !== null || callPick);
    const mustPlace = !ended && !resolving && requiresFirstPlay();
    commit.disabled = resolving || needsLane || mustPlace;
    commit.toggleAttribute('data-must-place', mustPlace);
    commit.toggleAttribute('data-post-match', ended);
    commit.classList.toggle('pass', !resolving && !ended && !selected && !wake && !plans.length && call === null);
    const hasPlanned = Boolean(wake || plans.length || call !== null);
    // The Call: one a match. The button shows whether it is ready, laid on a bridge, or spent.
    const mine = state.sides[0], myCall = mine.call ? Animyth.calls[mine.call] : null, callButton = $('callButton');
    callButton.hidden = !myCall;
    if (myCall) {
      const ready = !resolving && !ended && !mine.called && lanes.some((_, lane) => battle.canCall(state, 0, lane));
      callButton.disabled = !ready;
      callButton.dataset.state = mine.called || (resolving && call !== null) ? 'spent' : call !== null ? 'planned' : ready ? 'ready' : 'waiting';
      callButton.setAttribute('aria-pressed', String(callPick));
      const note = callButton.dataset.state === 'spent' ? t('callSpent') : call !== null ? lanes[call] : ready ? t('callReady') : t('callFrom', { round: myCall.from });
      const html = `<img alt="" src="assets/awakener/calls/${mine.call}.webp"><span><b>${myCall.name}</b><small>${note}</small></span>`;
      if (callButton.dataset.html !== html) { callButton.innerHTML = html; callButton.dataset.html = html; }
      callButton.setAttribute('aria-label', `${t('yourCall')}: ${myCall.name}. ${myCall.text} ${note}`);
    }
    commit.textContent = ended ? ($('rematch').dataset.label || t('replay')) : t(resolving ? 'resolving' : needsLane || hasPlanned ? 'reveal' : 'pass');
    $('clear').hidden = ended || resolving || (!selected && !wake && !plans.length && call === null && !callPick);
    $('clear').textContent = hasPlanned ? 'Undo' : t('cancel');
    const queue = $('turnQueue');
    queue.hidden = resolving || ended || !hasPlanned;
    queue.innerHTML = queue.hidden ? '' : plans.map(({ id, lane }) => `<li><button type="button" data-action="unplan" data-card="${id}" data-focus="queue-${id}" aria-label="${t('removePlan', { card:nameOf(id), lane:lanes[lane] })}">${icon(factions[cards[id].faction].mark)}<span><b>${nameOf(id)}</b><small>${lanes[lane]}</small></span>${icon('close')}</button></li>`).join('')
      + (wake ? `<li><button type="button" data-action="wake" data-card="${wake}" data-focus="queue-wake" aria-label="${t('removeAwake')}">${icon('awaken')}<span><b>${nameOf(wake)}</b><small>${t('awakening')}</small></span>${icon('close')}</button></li>` : '')
      + (call !== null ? `<li><button type="button" data-action="uncall" data-focus="queue-call" aria-label="${t('removeCall')}"><img class="queue-call" alt="" src="assets/awakener/calls/${mine.call}.webp"><span><b>${myCall.name}</b><small>${lanes[call]}</small></span>${icon('close')}</button></li>` : '');
    let prompt = handDraws.get(state)?.summary ?? t('chooseCard');
    let title = '';
    let crest = '';
    if (ended) prompt = t('seeLog');
    else if (phase) prompt = t({ reveal: 'phaseReveal', awaken: 'phaseAwaken', call: 'phaseCall', clash: 'phaseClash', score: 'phaseScore' }[phase.name]);
    else if (callPick && myCall) {
      crest = 'spark'; title = myCall.name; prompt = myCall.text + ' ' + t('chooseBridge');
    } else if (selectedCard) {
      crest = factions[selectedCard.faction].mark;
      const ability = cardText(selected, state.bridges).ability;
      title = selectedCard.name + (ability ? ' · ' + ability.name : '');
      prompt = selectedCard.wave===2 ? selectedCard.ability.brief : ability ? ability.timing + ': ' + ability.text : t('chooseLane');
    } else if (hasPlanned) {
      crest = plans.length ? 'check' : wake ? 'awaken' : 'spark';
      title = plans.length ? t(plans.length === 1 ? 'plannedOne' : 'plannedCount', { count: plans.length }) : wake ? t('awake', { card: nameOf(wake) }) : t('callOn', { call: myCall.name, lane: lanes[call] });
      prompt = lanes.some((_, lane) => view.sides[0].hand.some(id => battle.canPlay(view, 0, id, lane)))
        ? t('placeMore') : t('readyToReveal');
    }
    if (!resolving && !ended && !hasPlanned && !needsLane) {
      const canPlace = mine.hand.some(id=>lanes.some((_,l)=>battle.canPlay(state,0,id,l)));
      const canWake = mine.board.flat().some(u=>battle.canWake(state,0,u.id));
      const canCall = lanes.some((_,l)=>battle.canCall(state,0,l));
      if (!canPlace && !canWake && !canCall) {
        commit.classList.remove('pass'); commit.textContent = 'Show outcome'; prompt = 'No moves left on this board.';
      } else if (!canPlace) prompt = canWake ? 'Awaken a legend or pass.' : 'Use your Call or pass.';
      else if (step?.realm==='ember' && step.index===4 && canWake) prompt='Try Awakening for +2 Power and +2 Health.';
      else if (step?.realm==='ember' && step.index===5 && canCall && mine.call==='guard') prompt='Guard can save a legend for one round.';
    }
    const lessonTarget = step?.realm==='ember' && !rivalRun && !ended && !resolving && !needsLane;
    const awake = lessonTarget && step.index===4 && !wake && mine.wakes===wakesAtStart && $('lanes').querySelector('.wake-control');
    if(awake) awake.classList.add('try-ability');
    callButton.classList.toggle('try-ability',!!(lessonTarget && step.index===5 && !callButton.disabled &&
      myCall && mine.call==='guard' && call===null && outlook?.events.some(e=>e.type==='hit' && e.fallen?.[0])));
    $('clear').setAttribute('aria-label',needsLane?'Cancel selection':'Undo last action');
    const stage = $('arenaStage');
    const guiding = !resolving && !ended && call !== null && myCall;
    if (guiding) {
      stage.dataset.callLane = String(call);
      stage.dataset.callKind = mine.call;
      if (!needsLane) {
        const front = view.sides[mine.call==='gale'?1:0].board[call][0];
        title = myCall.name + ' · ' + (mine.call==='twin' && front ? nameOf(front.id) : lanes[call]);
        crest = 'bolt';
        prompt = {
          twin:'+2 Power · Strikes twice', guard:'Survive at 1 Health', restore:'+1 Health · Heal to full',
          gale:'Enemy front · −3 Power', crest:'+1 point on each win'
        }[mine.call] ?? myCall.text;
        if (!front && mine.call!=='crest') prompt = mine.call==='gale' ? 'No visible enemy here yet.' : 'Add a legend here to benefit.';
      }
    } else {
      delete stage.dataset.callLane;
      delete stage.dataset.callKind;
    }
    if (!phase && !resolving && !ended && !callPick && !guiding && view.bridges) {
      const kind = selected && battle.ability(view, selected)?.id;
      if (kind==='stjernekort' || kind==='tempo' || kind==='glimpse') {
        if (state.round===state.rounds) prompt = kind==='glimpse' ? 'Last round · Gain +1 Power instead.' : 'Last round · No next hand this battle.';
        else if (kind!=='glimpse' && !mine.deck.length) prompt = 'Your deck is empty. No extra card.';
      }
      if (!selected && !hasPlanned && !handDraws.has(state) && step?.realm==='ember' && step.index===1 && view.round===1 && mine.hand.includes('halowl'))
        prompt = 'Play Halowl to draw 1 for next round.';
      if (!selected && !hasPlanned && mine.discount && mine.hand.includes(mine.discount) &&
          battle.cost(state,0,mine.discount) < cards[mine.discount].cost)
        prompt = `Flarrow · ${nameOf(mine.discount)} costs ${battle.cost(state,0,mine.discount)} this round.`;
      if (!selected && plans.some(p=>p.destination!=null)) prompt = 'Fronts will swap when cards reveal.';
    }
    const swap = !guiding && plans.find(p=>volunteer(p.lane));
    if (rivalRun?.home && !selected && !hasPlanned && !resolving && !ended && !callPick && !guiding)
      prompt = rivalRun.home.hint;
    if (swap) {
      title = state.wayHome ? 'Footprint' : swap.cover ? lanes[swap.lane] : t('takeFrontOnce');
      crest = 'shield';
      prompt = relayText(swap);
    }
    if (rivalRun?.home?.index===0 && hasPlanned && !selected && !resolving && !ended && !swap?.cover) {
      title = '';
      prompt = swap ? 'Tap Protect Mossum on the middle bridge.' : 'Mossum needs a guard in the middle.';
    }
    if (!selected && !resolving && !ended && !guiding && !callPick && wake && battle.ability(view,wake)?.id==='tempo') {
      prompt = state.round===state.rounds ? 'Last round · No next hand.' : !mine.deck.length ? 'Deck empty · No extra card.' : 'Survive the reveal to draw 1 for next round.';
    }
    $('turnSummary').toggleAttribute('data-guiding',Boolean(guiding && !needsLane));
    $('actionTitle').textContent = title;
    $('actionCrest').innerHTML = crest ? icon(crest) : '';
    $('actionCrest').dataset.faction = selectedCard?.faction ?? '';
    $('turnSummary').classList.toggle('has-title',Boolean(title));
    $('prompt').textContent = prompt;
    $('openInspector').disabled = resolving;
    // The clock in an online match keeps running even while a menu is open.
    $('openWorld').disabled = resolving || Boolean(!ended && rivalRun && Animyth.live?.session());
    $('openRules').disabled = resolving;
    $('openArchive').disabled = resolving;
  }

  function renderCoach(view) {
    const coach = $('roundCoach');
    const second = view.lesson && view.round === 2;
    const active = coachEnabled && !resolving && view.outcome === null &&
      (view.round === 1 || second || (view.lesson && !view.sides[0].board.flat().some(unit => !unit.planned)));
    coach.hidden = !active;
    const previousTargets = document.querySelectorAll('[data-coach-target]');
    for (const target of previousTargets) {
      target.removeAttribute('data-coach-target');
      target.removeAttribute('aria-describedby');
    }
    if (!active) return;

    const lane = view.openLanes?.[0];
    const [front, back] = view.sides[0].board[lane] ?? [];
    // The lesson has one bridge. A player may already have filled it in round one.
    let title, selector;
    if (selected) {
      title = front ? 'coachBehind' : 'coachLane';
      selector = '#lanes [data-action="lane"]:enabled';
    } else if (plans.length || back) {
      title = plans.length ? 'coachReveal' : 'coachFull';
      selector = '#commit';
    } else {
      title = front ? 'coachSupport' : 'coachCard';
      selector = '#hand button:not([aria-disabled])';
    }
    const args = { card: cards[selected ?? plans.at(-1)?.id]?.name, lane: lanes[plans.at(-1)?.lane ?? lane], ally: front && nameOf(front.id) };
    coach.toggleAttribute('data-second', second);
    $('coachCount').textContent = t('roundCallKicker', { round:view.round, count:view.rounds });
    const support = second && front && !back && !plans.length;
    $('coachTitle').textContent = support ? 'Play behind ' + args.ally : t(title, args);
    const litForge = second && title === 'coachSupport' && state.history[0]?.scored[0] > 0;
    $('coachHelp').textContent = support ? (selected ? 'Tap + on the bridge to add Power.' : 'Pick a card, then tap + on the bridge.') : litForge ? t('coachForge') : t(title + 'Help', args);
    coach.toggleAttribute('data-forge',litForge);
    if (litForge && front) coach.style.setProperty('--coach-art','url("assets/thumbs/'+front.id+'.webp")');
    else coach.style.removeProperty('--coach-art');
    for (const target of document.querySelectorAll(selector)) {
      target.dataset.coachTarget = '';
      target.setAttribute('aria-describedby', 'coachCount coachTitle coachHelp');
    }
  }

  // The Call's showpiece: the hero rises beside the board, the emblem flares and the banner names the Call.
  // The match opens with the hero walking in, their artifact at their side. It never blocks play.
  function showEntry() {
    document.querySelector('.entry-show')?.remove();
    const hero = Animyth.awakener?.get?.(), relic = Animyth.awakener?.artifact?.();
    if (!hero?.portrait || state.lesson) return;
    const show = document.createElement('div');
    show.className = 'entry-show'; show.setAttribute('aria-hidden', 'true');
    show.style.setProperty('--glow', Animyth.factions[relic?.realm ?? hero.realm]?.color ?? '#f3c672');
    show.innerHTML = `<span class="entry-face"><img alt="" src="${hero.portrait}"></span>${relic ? `<span class="entry-relic"><img alt="" src="${relic.art}"></span>` : ''}
      <span class="entry-words"><strong>${Animyth.awakener.name?.() ?? ''}</strong>${relic ? `<small>with ${relic.title}</small>` : ''}</span>`;
    document.body.append(show);
    setTimeout(() => show.remove(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 1800 : 3000);
  }

  function showCall(event) {
    const info = Animyth.calls[event.kind], mine = event.side === 0, hero = mine ? Animyth.awakener?.get?.() : opponent();
    const who = mine ? Animyth.awakener?.name?.() ?? t('you') : $('botName').textContent;
    const show = document.createElement('div');
    show.className = 'call-show' + (hero?.portrait ? ' has-hero' : ''); show.dataset.side = event.side; show.dataset.kind = event.kind; show.setAttribute('aria-hidden', 'true');
    const relic = mine ? Animyth.awakener?.artifact?.() : hero.relic;
    const risen = mine ? Animyth.awakener?.awakened?.()?.portrait ?? hero?.portrait : hero.portrait;
    show.innerHTML = `${risen ? `<div class="call-hero"><img alt="" src="${risen}" onerror="this.onerror=null;this.src='${hero.portrait}'"></div>` : ''}
      ${relic ? `<div class="call-relic"><img alt="" src="${relic.art}"><span>${relic.title}</span></div>` : ''}<div class="call-core"><div class="call-flare"><i></i><i></i><img alt="" src="assets/awakener/calls/${event.kind}.webp"></div>
      <div class="call-banner"><small>${t('callsOut', { name: who })}</small><strong>${info.name}</strong><span>${lanes[event.lane]}</span></div></div>`;
    $('arenaStage').append(show);
    if (!soundscape.cue?.('call-' + event.kind)) soundscape.wake?.('call');
    return show;
  }

  function eventText(event) {
    if (event.type === 'call') return t('callLog', { side: event.side === 0 ? t('you') : $('botName').textContent, call: Animyth.calls[event.kind].name, lane: lanes[event.lane] });
    if (event.type === 'hit') {
      const [first, second] = event.ids.map(nameOf);
      const [hurtFirst, hurtSecond] = event.damage;
      const fallen = [first, second].filter((_, index) => event.fallen[index]);
      let damage = t('damageLog', { lane: lanes[event.lane], first, second, hurtFirst, hurtSecond });
      for (const rear of event.carry ?? []) if (rear?.damage) {
        damage += ' Twin Strike · '+nameOf(rear.id)+' −'+rear.damage+'.';
        if (rear.fallen) fallen.push(nameOf(rear.id));
      }
      const names = new Intl.ListFormat(document.documentElement.lang).format(fallen);
      return fallen.length ? `${damage} ${t('defeatedLog', { names })}` : damage;
    }
    const card = nameOf(event.id);
    const target = event.target ? nameOf(event.target) : null;
    const side = event.side === 0 ? t('you') : $('botName').textContent;
    if (event.type === 'play' && event.protectedId) return t('takeFrontLog', { lane:lanes[event.lane],card,friend:nameOf(event.protectedId) });
    if (event.type === 'play') return t('sidePlayed', { side, card, lane: lanes[event.lane] });
    if (event.type === 'wake') return t('sideAwake', { side, card });
    if (event.kind?.startsWith('home_')) {
      const label = cards[event.id].ability.name;
      const changes = (event.changes ?? []).filter(c=>c.delta && c.field!=='maxLife').map(c=>{
        const what = {life:'Health',buff:'Power',scorePower:'scoring Power',damage:'damage',incomingPower:'Power',slow:'slow'}[c.field] ?? c.field;
        return [cards[c.target]?.name ?? lanes[c.target] ?? '', (c.delta>0?'+':'')+c.delta,what].join(' ');
      });
      return [card,label,changes.join(' · ') || (event.destination!=null ? (target || card)+' → '+lanes[event.destination] : cards[event.id].ability.brief)].join(' · ');
    }
    switch (event.kind ?? cards[event.id].ability?.id) {
      case 'charge': return `${card} · +${event.amount} Power.`;
      case 'exchange': return event.targets ? `${card} · ${event.targets.map(nameOf).join(' ↔ ')} swapped fronts.` : `${card} · A front changed. No swap.`;
      case 'haven': return event.amount ? `${card} welcomed ${target} · +${event.amount} Health.` : `${target} arrived at full Health.`;
      case 'gateblock': return `${card} · ${target} loses ${event.amount} Power this round.`;
      case 'spark': return `${card} · A nearby hit gave +${event.amount} Power.`;
      case 'reflect': return `${card} copied +${event.amount} Power from ${target}.`;
      case 'arc': return `${card} · ${target} took ${event.amount} damage.`;
      case 'glimpse': return `${card} · ${side} can see one opposing card next round.`;
      case 'letter': return `${card} · ${target} drew a bonus card. It costs 1 less next round, down to 1.`;
      case 'drainHeal': return `${card} recovered ${event.amount} Health after the clash.`;
      case 'mur': return t('wallLog', { lane: lanes[event.lane] });
      case 'maske': return t('maskLog', { target, amount: event.amount });
      case 'gnist': return t('sparkLog', { target });
      case 'boelge': return event.destination == null ? `Gatelin held ${target} in place.` : t('waveLog', { target, lane: lanes[event.destination] });
      case 'stjernekort':
      case 'tempo': return t('drawLog', { side, card });
      case 'heling': return t('healLog', { target, amount: event.amount });
      case 'slipstream': return t('slipstreamLog', { target });
      case 'sloer': return t('veilLog', { target });
      case 'thunderhead': return t('thunderheadLog', { card });
      case 'frostbite': return t('frostbiteLog', { card, target });
      case 'emberdust': return t('emberdustLog', { card, target, amount:event.amount });
      case 'gloedeboelge': return t('flareLog', { card, amount: event.amount });
      default: {
        const ability = cardText(event.id).ability?.name ?? '';
        return `${card} · ${ability}${target ? ' → ' + target : ''}${event.amount ? ` (${event.amount})` : ''}.`;
      }
    }
  }

  // Only connect actual events, including in reduced motion and a skipped reveal.
  function bridgeChain(record) {
    if (!record) return '';
    const events = record.events.filter(e=>e.type==='ability' && e.eventId);
    const byId = new Map(events.map(e=>[e.eventId,e]));
    let longest = [];
    for (const end of events) {
      const path = [end];
      let parent = byId.get(end.cause);
      while (parent && !path.includes(parent) && parent.side===end.side && path.length<3) {
        path.unshift(parent);
        parent = byId.get(parent.cause);
      }
      if (new Set(path.map(e=>e.id)).size>longest.length) longest=path;
    }
    if (longest.length < 2) return '';
    const nodes=longest.map(e=>{
      const ability=battle.ability(state,e.id);
      const note=e.kind==='spark' || e.kind==='reflect'? '+' + e.amount + ' Power'
        : e.target && e.amount>0 && ['drain','strike','arc'].includes(e.kind) ? e.amount + ' damage' : ability?.name;
      return `<span><img src="assets/thumbs/${e.id}.webp" alt=""><b>${cards[e.id].name}</b><small>${note ?? ''}</small></span>`;
    });
    return `<div class="home-chain" role="group" aria-label="${longest[0].side?'Opponent':'Your'} combination">${nodes.join('<i aria-hidden="true">→</i>')}</div>`;
  }

  function roundSummary(record) {
    const [you, bot] = record.scored;
    return t('score', { you, bot });
  }

  function renderHistory() {
    const { history } = state;
    $('journal').hidden = history.length === 0;
    $('openHistory').hidden = history.length === 0;
    if (history.length === 0) return;
    $('openHistory').hidden = false;
    $('lastRound').textContent = roundSummary(history.at(-1));
    $('history').innerHTML = history.toReversed().map(record => {
      const results = record.lanes.map((lane, index) => {
        const owner = lane.winner === 1 ? t('you') : lane.winner === -1 ? t('keeper') : t('ties');
        return `${lanes[index]} ${lane.totals.join('–')} (${owner})`;
      }).join(' · ');
      return `<section class="history-round"><h3>${record.round>6 || rivalRun?.home?.goal ? roundTitle(record.round,state.rounds)+' · '+roundSummary(record) : t('roundLog', { round: record.round, score: roundSummary(record) })}</h3><p>${results}</p>
        ${record.events.map(event => `<p>${eventText(event)}</p>`).join('')}</section>`;
    }).join('');
  }

  // The whole battle, round by round, in the order things happened: what was played, who woke, which abilities fired,
  // how each fight went, and how every lane was counted.
  function renderLog() {
    const foe = $('botName').textContent, total = [0, 0];
    const rounds = state.history.map(record => {
      total[0] += record.scored[0]; total[1] += record.scored[1];
      const of = type => record.events.filter(event => event.type === type);
      const mark = event => event.type === 'hit' ? '' : ` data-side="${event.side === 0 ? 'you' : 'bot'}"`;
      const group = (label, sign, events) => events.length ? `<h4>${icon(sign)}${label}</h4><ul>${events.map(event => `<li${mark(event)}>${eventText(event)}</li>`).join('')}</ul>` : '';
      const counted = record.lanes.map((lane, index) => lane.totals.some(Boolean) || lane.winner ? `<li data-side="${lane.winner === 1 ? 'you' : lane.winner === -1 ? 'bot' : ''}">${t('logLane', { lane: lanes[index], you: lane.totals[0], bot: lane.totals[1] })} · <b>${
        lane.winner === 1 ? t('logLaneYou', { value: lane.value }) : lane.winner === -1 ? t('logLaneBot', { value: lane.value, name: foe }) : t('logLaneTie')}</b></li>` : '').join('');
      const bridges = record.lanes.map((lane, i) => {
        const locked = state.openLanes?.includes(i) === false;
        const mark = locked ? '×' : lane.winner === 1 ? '▲' : lane.winner === -1 ? '▼' : '–';
        return `<span data-winner="${lane.winner}">${mark} ${locked ? 'Closed' : lane.totals.join(' / ')}</span>`;
      }).join('');
      return `<section class="log-round"><h3><span>${roundTitle(record.round, state.rounds ?? battle.energyByRound.length)}</span><b>+${record.scored[0]} / +${record.scored[1]}</b></h3>
        <div class="log-bridges" aria-hidden="true">${bridges}</div>${bridgeChain(record)}
        ${group(t('logPlays'), 'stack', of('play')) || `<p class="log-none">${t('logNone')}</p>`}${group(t('logWakes'), 'awaken', of('wake'))}${group(t('logCalls'), 'spark', of('call'))}${group(t('logAbilities'), 'spark', of('ability'))}${group(t('logFights'), 'sword', of('hit'))}
        <h4>${icon('crown')}${t('logLanes')}</h4><ul>${counted}</ul><p class="log-total">${t('logTotal', { you: total[0], bot: total[1] })}</p></section>`;
    });
    $('logDialog').toggleAttribute('data-empty', !rounds.length);
    $('logBody').innerHTML = rounds.length ? rounds.toReversed().join('') : `<p class="log-none">${t('logEmpty')}</p>`;
  }

  // The coming round played out on the board as it stands with the player's plan, the other side passing.
  // The look-ahead stops before the next round starts, so it never shows a lane trait early.
  function foresee() {
    try { return battle.resolveRound(state, [{ plays: plans, wake, call }, { plays: [], wake: null }], false, false).state.history.at(-1); }
    catch { return null; }
  }

  function render({ view, phase, score } = {}) {
    warmHands();
    const live = view ?? state;
    // While planning, the board shows the player's own planned cards. The 3D arena keeps the real state until the reveal.
    view ??= resolving || state.outcome !== null ? state : draft();
    const focus = document.activeElement?.dataset.focus;
    const $rounds = $('rounds');
    const player = view.sides[0];
    const bot = view.sides[1];
    const count = view.rounds ?? battle.energyByRound.length;
    const home = rivalRun?.home;
    $rounds.innerHTML = home?.goal
      ? `<strong>${home.practice ? 'Practice' : 'Crossing '+(home.index%3+1)+'/3'}</strong><span class="round-worth">One turn</span>`
      : `<strong>${roundTitle(view.round,count)}</strong><span class="round-worth">${t('laneWorth', { value: battle.roundStakes(view).worth })}</span><div class="round-marks" aria-hidden="true">${Array.from({ length:view.overtime ? 3 : count }, (_, i) => i+(view.overtime ? 6 : 0)).map(index =>
      `<i class="${index + 1 < view.round ? 'past' : index + 1 === view.round ? 'current' : ''}"></i>`).join('')}</div>`;
    $('playerScore').textContent = player.points;
    $('botScore').textContent = bot.points;
    // What the round would give with the fight played out, if the other side adds nothing new,
    // so nobody has to add up three lanes in their head and no promised point vanishes at the reveal for a reason they could see.
    outlook = !resolving && state.outcome === null && !phase ? foresee() : null;
    const gain = outlook?.scored ?? [0, 0];
    const showGain = !resolving && state.outcome === null && gain.some(Boolean);
    $('playerScore').dataset.gain = '';
    $('botScore').dataset.gain = '';
    $rounds.title = showGain ? t('scoreNow', { you: gain[0], bot: gain[1], name: $('botName').textContent }) : '';
    $('giveUp').hidden = state.outcome !== null || resolving || document.body.classList.contains('lesson-open');
    $('playerDeck').textContent = t('yourDeckName');
    $('botDeck').textContent = rivalRun ? rivalRun.rival.line : bot.deckName;
    $('botName').textContent = rivalRun ? rivalRun.rival.title : step?.kind === 'rival' && step.realm !== 'veil' ? campaign.rival.name : step?.kind === 'warden' ? step.name : step ? 'The Hollowed' : t('keeper');
    showcase.badge(opponent(), resolving);
    $('opponentHud').textContent = t('botHud', { hand: bot.hand.length, wakes: bot.wakes });
    // One snapshot for the entire board and hand, including large memory collections.
    const collectionView=collection.read();
    renderBoard(view, phase, score ?? (state.outcome !== null ? state.history.at(-1) : null), collectionView);
    renderHand(view,collectionView);
    renderTurn(view, phase);
    renderCoach(view);
    renderTools(view, phase);
    if (!document.body.classList.contains('opening')) renderInspector(view, phase);
    if (phase?.name !== 'reveal') showcase.dismiss();
    Animyth.arena?.sync(live, phase, score, resolving ? [] : plans);
    if (phase?.name === 'reveal') showcase.reveal(phase, opponent(), rivalRun);
    Animyth.placement?.refresh(!resolving ? selected : null, null);
    if (!phase) renderHistory();
    if (!resolving && !phase && selected && !document.body.classList.contains('opening')) {
      const c=$('hand').querySelector('[aria-pressed=true]');
      if(c && $('hand').scrollWidth>$('hand').clientWidth) c.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    if (activeSolo && !resolving && (state.round>1 || plans.length || wake || call!==null || journey.hasCheckpoint))
      journey.checkpoint(state,{plays:plans,wake,call});
    if (focus) document.querySelector(`[data-focus="${focus}"]`)?.focus({ preventScroll: true });
  }

  function announce(message) {
    $('announcement').textContent = message;
  }

  function progressMarkup(progress) {
    const goal = collection.marksPerPack;
    return `<span>${t(progress.matches ? 'packProgress' : 'firstPackHint', { marks: progress.marks, goal })}</span>
      <progress value="${progress.marks}" max="${goal}" aria-label="${t('packProgress', { marks: progress.marks, goal })}"></progress>`;
  }

  function portraitFrame(id, { living = false, lazy = false } = {}) {
    const card = cards[id];
    return `<span class="legend-portrait" style="${factionStyle(card)}">
      ${artwork(id, lazy, living)}
      <img class="legend-trim" src="assets/kalyra-portrait-frame.webp" alt="">
      <span class="legend-crest" aria-hidden="true">${icon(factions[card.faction].mark)}</span>
    </span>`;
  }

  function archiveTile(id, progress) {
    const card = cards[id];
    const owned = progress.cards[id];
    const number = String(Animyth.book.numberOf(id)).padStart(3, '0');
    if (!owned) {
      return `<button type="button" class="atlas-tile atlas-locked" data-action="archive" data-card="${id}" aria-pressed="${id === archiveId}" aria-label="${t('lockedLegend')} ${number}">
        <img class="legend-trim" src="assets/kalyra-portrait-frame.webp" alt="">
        ${icon(factions[card.faction].mark)}<span>№ ${number}</span>
      </button>`;
    }
    const rarity = rarities[card.rarity];
    return `<button class="atlas-tile" type="button" data-action="archive" data-card="${id}" data-rarity="${card.rarity}" data-finish="${owned.finish}" style="--rarity:${rarity.color}" aria-pressed="${id === archiveId}" aria-label="${card.name} · ${rarity.name}${progress.deck.includes(id) ? ` · ${t('inDeckMark')}` : ''}" title="${card.name} · ${rarity.name}">
      ${Animyth.cardFace(id, { ...owned, alive: false, lazy: true })}
      ${Animyth.studio.symbol(progress.books[id]?.motif)}
      ${progress.favorite===id ? '<span class="fav-mark" aria-label="Favourite">★</span>' : ''}
      ${progress.deck.includes(id) ? '<span class="tile-deck"></span>' : ''}
      ${progress.fresh.includes(id) ? '<span class="tile-new">New</span>' : ''}
      ${owned.copies > 1 ? `<span class="tile-copies">×${owned.copies}</span>` : ''}
    </button>`;
  }

  function renderArchive() {
    const progress = collection.read();
    const ownedIds = atlasOrder.filter(id => progress.cards[id]);
    const shown = Animyth.book.albumIds();
    if (!shown.includes(archiveId)) archiveId = (shown.includes(progress.favorite) ? progress.favorite : null) ?? progress.fresh.find(id => shown.includes(id) && progress.cards[id]) ?? shown.find(id => progress.cards[id]) ?? shown[0] ?? ownedIds[0] ?? 'ombi';
    const total = Object.keys(cards).length;
    const gridScroll = $('archiveGrid').scrollTop;
    $('archiveGrid').innerHTML = shown.map(id => archiveTile(id, progress)).join('') || `<p class="atlas-future">${ownedIds.length?'No matches. Choose All to reset filters.':t('noCardsYet')}</p>`;
    $('atlasCount').textContent = `${t('atlasCount', { count:ownedIds.length, total })} · ${t('deckShort', { count:progress.deck.length })}`;
    if (!shown.length) { $('archiveInspect').replaceChildren(); return; }
    renderLegend(progress, shown);
    $('archiveGrid').scrollTop = gridScroll;
    $('legendRewardStatus').innerHTML = progressMarkup(progress);
    $('legendPack').hidden = !collection.waiting();
    $('legendPack').textContent = t('openPackCount', { count:collection.waiting() });
  }

  // Keep the grid mounted while browsing so a swipe only updates one card.
  function stepLegend(delta) {
    const ids = Animyth.book.albumIds(), index = ids.indexOf(archiveId);
    if (ids.length < 2 || index < 0) return;
    archiveId = ids[(index + delta + ids.length) % ids.length];
    preview.archive = false;
    const progress = collection.seen(archiveId);
    const grid = $('archiveGrid');
    grid.querySelector('[data-card][aria-pressed=true]')?.setAttribute('aria-pressed', 'false');
    const tile = grid.querySelector(`[data-card="${archiveId}"]`);
    tile?.setAttribute('aria-pressed', 'true');
    tile?.querySelector('.tile-new')?.remove();
    renderLegend(progress, ids);
    $('archiveInspect').scrollTop = 0;
    if (!$('archiveDialog').hasAttribute('data-detail')) tile?.scrollIntoView({block:'nearest'});
  }

  function renderLegend(progress, shown) {
    const position = shown.indexOf(archiveId) + 1;
    const label = progress.cards[archiveId] ? cards[archiveId].name : t('lockedLegend');
    $('legendPosition').innerHTML = `<span class="sr-only">${label}, </span>${position} <span>/ ${shown.length}</span>`;
    $('archiveDialog').querySelectorAll('[data-legend-step]').forEach(button => button.disabled = shown.length < 2);
    $('archiveInspect').style.setProperty('--realm-glow', factions[cards[archiveId].faction].color);
    const owned = progress.cards[archiveId];
    if (!owned) {
      $('archiveInspect').innerHTML = `<div class="atlas-figure atlas-figure-locked">${portraitFrame(archiveId)}</div>${Animyth.book.lockedDetail(archiveId)}`;
    } else {
      const card = cards[archiveId];
      const inDeck = progress.deck.includes(archiveId);
      const full = progress.deck.length >= 12;
      const about = cardText(archiveId);
      const rarity = rarities[card.rarity];
      const stamp = owned.edition === 'founder' ? `${editions.founder.name} · ${String(owned.serial ?? 0).padStart(4, '0')}/${editions.founder.limit}` : owned.edition ? editions[owned.edition].name : '';
      const tag = (kind, body, extra = '') => `<span class="sheet-tag sheet-${kind}"${extra}>${body}</span>`;
      $('archiveInspect').innerHTML = `<div class="atlas-figure atlas-figure-game">${gameCard(archiveId, { ...owned, bridges: true, labels: false })}${Animyth.studio.symbol(progress.books[archiveId]?.motif)}</div>
        <section class="atlas-detail card-sheet" aria-label="${card.name}" data-rarity="${card.rarity}" style="${factionStyle(card)};--rarity:${rarity.color}">
          <header class="sheet-head">
            <h3 style="--len:${card.name.length}">${card.name}</h3>
            <p class="sheet-tags">${tag('faction', `${icon(factions[card.faction].mark)}${factions[card.faction].name}`)}${tag('rarity', `${Animyth.book.gem(card.rarity)}${rarity.name}`)}${owned.finish === 'standard' ? '' : tag('finish', finishes[owned.finish].name, ` data-finish="${owned.finish}"`)}${stamp ? tag('edition', stamp) : ''}</p>
          </header>
          <dl class="sheet-stats">
            <div><dt>${t('cost')}</dt><dd>${icon('bolt')}${card.cost}</dd></div>
            <div><dt>${t('power')}</dt><dd>${icon('sword')}${card.power}</dd></div>
            <div class="sheet-life"><dt>${t('health')}</dt><dd>${icon('heart')}${card.life}</dd></div>
          </dl>
          ${Animyth.book.bridgeNote(archiveId)}
          ${about.ability ? `<div class="sheet-ability"><strong>${icon(factions[card.faction].mark)}${about.ability.name}${Animyth.bridgeAbilities[archiveId] || card.ability?.id === 'drain' ? ' · Classic' : ''}</strong><p>${Animyth.book.gloss(`${about.ability.timing}\u2060: ${about.ability.text}`)}</p></div>` : ''}
          <div class="sheet-action">
            <small>Deck ${progress.slot+1} · ${progress.deck.length}/12</small>
            ${full && !inDeck ? `<button type="button" class="quiet deck-edit" data-edit-deck>${icon('pack')} Edit deck</button>`
              : `<button type="button" class="primary kalyra-primary" data-action="deck-toggle" aria-label="${t(inDeck ? 'removeFromDeck' : 'addToDeck')}">${inDeck ? 'Remove' : t('addToDeck')}</button>`}
            <small>${inDeck ? t('sheetInDeck') : full ? t('deckFull') : t('sheetDeckRoom', { count: 12 - progress.deck.length })}</small>
          </div>
          ${about.lore ? `<p class="sheet-lore">“${about.lore}”</p>` : ''}
          ${card.look ? `<details class="ch-look"><summary>Picture description</summary><p>${card.look}.</p></details>` : ''}
          ${Animyth.book.detail(archiveId)}
        </section>`;
    }
  }

  function renderCollectionBadge() {
    $('legendCount').textContent = Object.keys(collection.read().cards).length;
  }

  function renderResultReward() {
    const progress = collection.read();
    const packs = collection.waiting();
    if ($('resultDialog').hasAttribute('data-first-choice')) {
      const sealed = progress.firstGift?.shown === false;
      const saved = collection.persistent && (!Animyth.portal?.storage || Animyth.portal.state.mirror);
      $('resultRewardText').textContent = !saved ? 'Saving is unavailable. Keep this tab open.'
        : sealed ? 'Your first pack is saved in Legends.' : 'Your five cards are in Legends.';
      $('resultPack').hidden = !sealed;
      $('resultPack').textContent = 'Open my pack';
      return;
    }
    $('resultRewardText').innerHTML = (packs ? `<strong>${t(collection.needsStarter() ? 'prizePackCount' : 'readyPackCount', { count:packs })}</strong>` : '') + progressMarkup(progress);
    $('resultPack').hidden = !packs;
    $('resultPack').textContent = t('openPackCount', { count:packs });
  }

  let packArtPreloaded = false;
  function preloadPackArt() {
    if (packArtPreloaded) return;
    packArtPreloaded = true;
    for (const filename of ['legend-pack-chamber.webp', 'legend-pack-wrapper.webp', 'kalyra-portrait-frame.webp']) {
      const image = new Image();
      image.src = 'assets/' + filename;
    }
  }

  function refreshCollection() {
    renderCollectionBadge();
    if ($('archiveDialog').open) renderArchive();
    if ($('resultDialog').open) renderResultReward();
  }

  function packsClosed() {
    refreshCollection();
    if (document.body.classList.contains('world-open')) Animyth.world?.refresh();
  }

  function openPacks() {
    if (!collection.waiting()) return;
    preloadPackArt();
    if (collection.read().firstGift?.shown === false) {
      // Granting and revealing are separate. A closed tab can repeat a reveal,
      // but never reroll the cards or issue another copy of this pack.
      let sealed = true;
      const opened = unbox.open({
        title:t('firstPackTitle'), total:1, remaining:() => Number(sealed),
        next:() => { sealed = false; return collection.firstPulls(); },
        onRevealed:() => Animyth.intro.withStarterLock(() => {
          if (collection.finishFirstGift()) window.dispatchEvent(new Event('animyth:deferred-pack-done'));
          refreshCollection();
        }),
        onDone:packsClosed,
      });
      if (opened) window.dispatchEvent(new Event('animyth:deferred-pack-open'));
      return;
    }
    if (collection.needsStarter()) {
      unbox.open({
        title: t('prizeTitle'), total: collection.starterLeft(), summary: true,
        remaining: collection.starterLeft,
        next: () => collection.openStarter(),
        onDone: packsClosed,
      });
      return;
    }
    unbox.open({
      title: t('legendPack'), total: 1,
      remaining: () => collection.read().packs,
      next: () => { const pulls = collection.openPack(Math.random, Animyth.rival?.sealed?.() ?? null); Animyth.rival?.packs?.(); if (pulls?.outfit) foundOutfit = pulls.outfit; return pulls; },
      onDone: () => { packsClosed(); if (foundOutfit) { const id = foundOutfit; foundOutfit = null; Animyth.awakener?.gotOutfit?.(id); } },
    });
  }

  // A new trainer opens one pack, then plays. The other five starter packs are the prize for the first battle.
  function startTrainer(after) {
    preloadPackArt();
    unbox.open({
      title: t('firstPackTitle'), total: 1, locked: true, doneLabel: t('enterChamber'),
      remaining: () => Number(collection.read().starterOpened === 0),
      next: () => collection.openStarter(),
      onDone: () => {
        refreshCollection();
        after();
      },
    });
  }

  function toggleSound() {
    const enabled = soundscape.muteToggle();
    $('sound').setAttribute('aria-pressed', String(enabled));
    $('sound').querySelector('svg').outerHTML = icon(enabled ? 'volume' : 'muted');
  }

  function chooseCard(id, keyboard, fromDrag = false) {
    hush();
    Animyth.arena?.resetOrbit();
    inspection = { id, side: 0 };
    preview.main = false;
    const board = draft();
    const cost = battle.cost(board, 0, id);
    if (cost > board.sides[0].energy || !lanes.some((_, index) => battle.canPlay(board, 0, id, index))) {
      render();
      const noEnergy = cost > board.sides[0].energy;
      const message = noEnergy ? t('needsEnergy', { card: nameOf(id), cost }) : t('lanesFull');
      $('prompt').textContent = message;
      announce(message);
      return false;
    }
    callPick=false;
    if (fromDrag && selected === id) return true;
    selected = selected === id ? null : id;
    if (selected) void Animyth.arena?.prepare([selected]);
    render();
    if (selected) {
      document.querySelector('.round-call')?.remove();
      announce(t('selectedAnnounce', { card: nameOf(id) }));
      soundscape.placement('lift');
      if (keyboard) $('lanes').querySelector('button[data-action="lane"]')?.focus();
    }
    return Boolean(selected);
  }

  function selectLane(lane, keyboard, from) {
    if (!selected || resolving) return false;
    const board = draft();
    if (!battle.canPlay(board, 0, selected, lane)) return false;
    const id = selected;
    const row = board.sides[0].board[lane].length;
    const flight = Animyth.placement?.takeCard(id, lane, from);
    Animyth.arena?.preferLane(lane);
    remember(); plans.push({ id, lane });
    selected = null;
    render();
    Animyth.placement?.land(flight, { id, lane, row });
    announce(t('planAnnounce', { card:nameOf(id), lane:lanes[lane] }));
    wardenHint(board, lane);
    if (keyboard) $('commit').focus();
    return true;
  }

  // Against a Warden the natural move, piling legends into its lane, feeds it. Ani says so once a match.
  function wardenHint(board, lane) {
    if (wardenHinted || step?.kind !== 'warden' || state.lesson) return;
    const warden = board.sides[1].board.findIndex(units => units.some(unit => unit.boss));
    if (warden !== lane) return;
    const others = board.sides[0].board.filter((units, index) => index !== warden && units.length).length + plans.filter(play => play.lane !== warden).length;
    if (others) return;
    wardenHinted = true;
    say('ani', journey.advice(board) ?? step.rule, 6200);
  }

  function unplan(id) {
    if (resolving) return;
    const restoreFocus = document.activeElement?.dataset.card === id;
    remember(); plans = plans.filter(plan => plan.id !== id);
    render();
    if (restoreFocus) $('hand').querySelector(`[data-card="${id}"]`)?.focus({ preventScroll: true });
    announce(t('unplanned', { card:nameOf(id) }));
  }

  function toggleWake(id) {
    if (!battle.canWake(state, 0, id)) return;
    Animyth.arena?.resetOrbit();
    remember(); wake = wake === id ? null : id;
    inspection = { id, side: 0 };
    preview.main = false;
    render();
    announce(wake ? t('awakePlanned', { card: nameOf(id) }) : t('awakeRemoved'));
  }

  function clearPlan() {
    undo = [];
    selected = null;
    plans = [];
    wake = null;
    call = null; callPick = false;
    render();
  }

  // Before the first battle that needs them, the spoken lessons on elements and on Awakening (card-lesson.js).
  function teachBeforeBattle(tries = 0) {
    if (rivalRun?.live || rivalRun?.home) return;
    const lesson = Animyth.cardLesson;
    if (!lesson || state.lesson || state.outcome !== null) return;
    const which = !lesson.elementsSeen() && !state.openLanes ? 'elements' : lesson.elementsSeen() && !lesson.awakeningSeen() && state.sides[0].wakes > 0 ? 'awakening' : null;
    if (!which) return;
    // A result or story dialog may still be closing; the lesson waits for a clear screen.
    if (document.querySelector('dialog[open]') || document.body.classList.contains('opening')) { if (tries < 40) setTimeout(() => teachBeforeBattle(tries + 1), 250); return; }
    lesson[which](campaign.companion(), () => $('hand').querySelector('button')?.focus({ preventScroll: true }), { label: t('enterChamber'), wakes: state.sides[0].wakes });
  }

  function reset(newMatch = false, {countStart = true} = {}) {
    if (resolving) return;
    coachEnabled = false;
    if (newMatch) matchIndex += 1;
    soundscape.scene('battle');
    state = freshMatch();
    standInPlace();
    wakesAtStart = state.sides[0].wakes; today = null; bonded = []; wardenHinted = false;
    if (countStart) playtestSolo('start');
    showEntry();
    openingLines();
    teachBeforeBattle();
    Animyth.arena?.preferLane(0);
    if (document.body.classList.contains('opening')) dismissOpening();
    inspection = { id: 'ombi', side: 0 };
    preview.main = false;
    $('journal').open = false;
    setInspector(false);
    $('rulesDialog').close();
    $('archiveDialog').close();
    $('resultDialog').close();
    clearPlan();
    announce(rivalRun?.home?.goal ? 'One turn. '+rivalRun.home.goal : t('newMatch',{count:state.rounds ?? battle.energyByRound.length}));
    window.scrollTo({ top: 0, behavior: 'instant' });
    $('hand').querySelector('button')?.focus({ preventScroll: true });
  }

  // After the match: the little victories, the legend that did most, the round that turned it, and one thing to try next.
  // Every loss carries something the child did well and one reason they can act on next time.
  function matchRecap() {
    const history = state.history, mine = state.sides[0];
    // Count each bridge once. On a single bridge, celebrate the rounds led there.
    const won = lanes.map((_, i) => history.filter(round => round.lanes[i]?.winner === 1).length);
    const lanesWon = won.filter(Boolean).length;
    const soloLane = state.openLanes?.length === 1 ? state.openLanes[0] : null;
    const laneRecap = soloLane !== null
      ? t(won[soloLane] === 1 ? 'recapBridgeOnce' : 'recapBridgeRounds', { lane: lanes[soloLane], count: won[soloLane] })
      : t(lanesWon === 1 ? 'recapLaneOne' : 'recapLanes', { count: lanesWon });
    const woke = Math.max(0, wakesAtStart - mine.wakes);
    const dealt = {};
    let knocked = 0;
    for (const round of history) for (const event of round.events) {
      if (event.type === 'hit') {
        dealt[event.ids[0]] = (dealt[event.ids[0]] ?? 0) + event.damage[1];
        if (event.fallen[1]) knocked += 1;
      } else if (event.type === 'ability' && event.side === 0 && event.amount && ['strike', 'drain', 'storm'].includes(event.kind)) {
        dealt[event.id] = (dealt[event.id] ?? 0) + event.amount * (event.count ?? 1);
        if (event.fallen) knocked += 1;
      }
    }
    const star = Object.entries(dealt).sort((a, b) => b[1] - a[1])[0];
    const swing = history.map(round => ({ round: round.round, swing: round.scored[0] - round.scored[1] }));
    const turn = state.outcome === 1 ? swing.toSorted((a, b) => b.swing - a.swing)[0] : swing.toSorted((a, b) => a.swing - b.swing)[0];
    // One tip, the one that would have mattered most in this match.
    const edgeLost = history.flatMap(round => round.events).filter(event => event.type === 'hit' && battle.advantage(event.ids[1], event.ids[0])).length;
    const emptyGiven = history.reduce((total, round) => total + round.lanes.filter((lane, index) => lane.winner === -1 && lane.totals[0] === 0 && state.openLanes?.includes(index) !== false).length, 0);
    const tip = state.outcome === 1 ? null
      : journey.advice(state) ? journey.advice(state)
      : mine.wakes > 0 && !state.lesson ? t('tipWake', { count: mine.wakes })
      : emptyGiven >= 3 ? t('tipSpread')
      : edgeLost >= 2 ? t('tipEdge')
      : t('tipLate');
    const wins = [
      lanesWon ? laneRecap : '',
      knocked ? t(knocked === 1 ? 'recapKoOne' : 'recapKo', { count: knocked }) : '',
      woke ? t(woke === 1 ? 'recapWakeOne' : 'recapWake', { count: woke }) : '',
    ].filter(Boolean);
    return { wins, star: star && star[1] > 0 ? { id: star[0], damage: star[1] } : null, turn: turn && turn.swing !== 0 ? turn : null, tip };
  }

  function renderRecap() {
    const recap = matchRecap(), box = $('resultRecap');
    if (rivalRun?.home?.goal) {
      const record = state.history.at(-1), home=rivalRun.home;
      const link = bridgeChain(record);
      const guard = record.events.find(e=>e.side===0 && e.protectedId);
      const play = record.events.find(e=>e.side===0 && e.type==='ability');
      const detail = guard ? nameOf(guard.id)+' took the hit. '+nameOf(guard.protectedId)+' stayed safe.'
        : play ? eventText(play) : home.hint;
      box.innerHTML = link || (home.success ? `<p class="spark-memory">${detail}</p>` : '');
      box.hidden=!box.childElementCount;
      return;
    }
    const parts = [];
    const turn = state.history.reduce((acc,r)=>{
      const lead=acc.lead+r.scored[0]-r.scored[1];
      return {lead,round:lead>0 && acc.lead<0 ? r.round : acc.round};
    },{lead:0});
    if (state.outcome===1 && turn.round) {
      parts.push(`<p class="spark-memory">${t('leadTurn')} · ${roundTitle(turn.round,state.rounds)}</p>`);
    } else if (step?.realm==='tide' && step.index===4) {
      const wonBack = state.history.find((r,i,h)=>r.lanes.some((l,j)=>l.winner===1 && h.slice(0,i).some(old=>old.lanes[j].winner===-1)));
      if(wonBack) parts.push('<p class="spark-memory">Bridge reclaimed in round '+wonBack.round+'!</p>');
    }
    const spark = state.history.flatMap(r=>r.events).find(e=>e.side===0 && e.kind==='gnist' && cards[e.target]);
    if (spark) parts.push('<p class="spark-memory">Ombi gave ' + nameOf(spark.target) + ' +1 Power on a neighbouring bridge.</p>');
    if (recap.wins.length) parts.push(`<p class="recap-wins">${recap.wins.map(text => `<span>${icon('spark')}${text}</span>`).join('')}</p>`);
    let linked = false;
    if (recap.star) {
      const key=recap.star.id;
      const eligible=collection.read().books[key];
      const memory=eligible && collection.chronicle(state.history,key,state.place??step?.realm);
      const note=memory?.kind==='last'?'<small class="ks-stand">1 Health · Round&nbsp;'+memory.round+'</small>':'';
      const tag=eligible?'button':'div';
      const life=eligible && Animyth.chronicle?.lifeLink?.(key,collection.read(),{damage:recap.star.damage});
      if (life) { parts.push(life); linked = true; }
      else parts.push(`<${tag} ${eligible?'type="button" data-keepsake="'+key+'"':''} class="recap-star" style="${factionStyle(cards[recap.star.id])}"><img alt="" src="assets/${cards[recap.star.id].art}"><span><small>${t('recapStar')}</small><b>${nameOf(recap.star.id)}</b><em>${t('recapDealt', { damage: recap.star.damage })}</em>${note}</span>${eligible?'<strong class="ks-more">Memories ›</strong>':''}</${tag}>`);
    }
    if (state.lesson && !linked) {
      // A loan can be the star, but a first companion still has a story of their own.
      const progress = collection.read(), pal = progress.starterPal;
      if (pal && state.history.some(r=>r.events.some(e=>e.side===0 && e.type==='play' && e.id===pal))) {
        const first = Animyth.chronicle?.lifeLink?.(pal,progress);
        if (first) parts.push(first);
      }
    }
    if (state.overtime) {
      const last = state.history.at(-1);
      parts.unshift(`<p class="recap-turn">${icon('crown')}${roundTitle(last.round,state.rounds)}<b>+${last.scored[0]} / +${last.scored[1]}</b></p>`);
    } else if (!spark && recap.turn && !(state.outcome===1 && recap.turn.round===turn.round)) {
      const round = state.history.find(record => record.round === recap.turn.round);
      parts.unshift(`<p class="recap-turn">${icon('crown')}${t(recap.turn.swing > 0 ? 'recapBest' : 'recapTurn', { round: recap.turn.round })}<b>+${round.scored[0]} / +${round.scored[1]}</b></p>`);
    }
    if (recap.tip && !$('resultDialog').hasAttribute('data-first-choice')) parts.push(`<p class="recap-tip">${icon('awaken')}<span><small>${t('recapTry')}</small>${recap.tip}</span></p>`);
    box.innerHTML = parts.join('');
    box.hidden = !parts.length;
  }

  Animyth.ui.firstPrize = () => {
    const profile = collection.read();
    const createHero = () => {
      collection.firstStage('creator');
      const done = () => {
        collection.firstStage(null);
        refreshCollection();
        Animyth.stage.globe().then(() => {
          if (Animyth.world) { Animyth.world.open(); Animyth.world.refresh(); }
          else { $('openingIntro').hidden = false; document.body.classList.add('opening'); $('skipOpening').focus(); }
        });
      };
      if (Animyth.awakener.get()) done();
      else Animyth.awakener.create({companion:profile.starterPal,first:true,done});
    };
    if (profile.firstJourney==='creator') { createHero(); return; }
    let sealed = true;
    unbox.open({title:t('firstPackTitle'), total:1, locked:true, doneLabel:'Create my Awakener',
      remaining: ()=> Number(sealed), next: ()=> { sealed=false;return collection.firstPulls(); },
      onRevealed: ()=> Animyth.experiments?.mark('pack'), onDone:createHero});
  };
  let presentingResult = false;
  function showResult() {
    presentingResult = true;
    $('resultDialog').querySelector('.first-tip')?.remove();
    // The guided fight is designed to be winnable. The first natural defeat
    // is usually at The Two Gates. Retrying must not repeat the gift.
    const firstChoice = Boolean(!rivalRun && collection.read().firstGift &&
      (state.lesson || (step?.realm==='ember' && step.index===1 && state.outcome!==1)));
    $('resultDialog').toggleAttribute('data-first-choice',firstChoice);
    const home = rivalRun?.home;
    const exercise = Boolean(home?.goal);
    // A tied score can complete a rescue, and winning on points alone
    // doesn't solve it. Keep the actual score for the board and match log.
    const outcome = exercise ? (home.success ? 1 : 0) : state.outcome;
    Animyth.arena?.finale?.(outcome);
    if (outcome === 1) Animyth.portal?.cheer();
    const [you, opponent] = state.sides;
    // A loss is named by how it went: a close one is "So close!", never a bare "Defeat".
    const result = state.outcome === -1 ? t(opponent.points - you.points <= 3 ? 'resultClose' : 'resultLoss') : t(resultNames[state.outcome]);
    $('resultDialog').style.setProperty('--realm-light', factions[state.place]?.color ?? '#e9c27c');
    $('resultHeading').textContent = exercise ? (home.success?'Crossing complete':'Not quite') : result;
    $('resultDialog').dataset.outcome = outcome === 1 ? 'win' : outcome === 0 ? 'draw' : 'loss';
    $('resultDialog').toggleAttribute('data-crossing',Boolean(home));
    $('resultScore').textContent = exercise ? home.goal : rivalRun ? `You ${you.points} · ${rivalRun.rival.title} ${opponent.points}` : t('finalScore', { you: you.points, bot: opponent.points, keeper: step ? $('botName').textContent : opponent.deckName });
    if (state.powerTiebreak) {
      const last = state.history.at(-1);
      const power = [0,1].map(side=>last.lanes.reduce((sum,lane)=>sum+lane.totals[side],0));
      $('resultScore').textContent += ` · Final Power ${power.join(' – ')}`;
    }
    renderCollectionBadge();
    renderResultReward();
    renderRecap();
    hush();
    const memory = Animyth.chronicle.result(step,state.outcome);
    const ahead = campaign.node(), healed = campaign.fresh();
    $('tideDemo').hidden = !(ahead?.realm==='tide' && ahead.index===5 && !rivalRun);
    $('tidePlan').hidden = !(ahead?.realm==='tide' && ahead.index===1 && !rivalRun);
    $('resultPath').hidden = !step && !rivalRun?.result;
    const unlock = cleared?.gift === 'builder' && !collection.read().builder;
    $('resultPath').innerHTML = !step ? '' : healed
      ? `<strong>${cleared.name} is awake.</strong> ${factions[healed].name} is healed. Two packs.${collection.read().cards[campaign.wardens[step.realm]]?.finish === 'gold' ? ' Your Warden card shines in gold.' : ''}`
      : cleared ? `<strong>${cleared.name}</strong> cleared · ${factions[step.realm].name} ${step.index + 1} of ${step.total}${unlock ? ' · <strong>The deck builder is open</strong>' : ahead ? ` · Next: ${ahead.name}` : ''}`
      : `Still ahead: <strong>${step.name}</strong>. Nothing is lost. Try again.`;
    if (memory) {
      const note = document.createElement('span');
      note.className = 'ch-note';
      note.textContent = memory;
      $('resultPath').prepend(note);
      if (cleared?.kind === 'battle' && !rivalRun) {
        $('resultPath').append(Animyth.chronicle.memoryButton(step));
      }
    }
    if (cleared?.realm === 'ember' && cleared.index === 0) {
      const hint = document.createElement('span');
      hint.className = 'first-echo';
      hint.innerHTML = `<span class="echo-boats" aria-hidden="true">${Animyth.chronicle.crest('tide').repeat(7)}</span>
        <span>Two knocks from the forge. Who will light the seventh boat?</span>`;
      $('resultPath').append(hint);
      if (Animyth.portal?.active || firstChoice || Animyth.experiments?.enabled('A')) {
        const film = document.createElement('button');
        film.type = 'button';
        film.className = 'ch-memory first-film';
        film.innerHTML = 'Watch the prologue · <span data-film-time>' + Animyth.intro.filmTime() + '</span>';
        film.onclick = () => {
          const result = $('resultDialog');
          result.close();
          Animyth.intro.replay(() => {
            result.showModal();
            $('rematch').focus({preventScroll:true});
          }, {fromResult:true});
        };
        $('resultPath').append(film);
      }
    }
    if (rivalRun?.result) $('resultPath').innerHTML = Animyth.rival.resultLine(rivalRun.result, state.outcome);
    const near = Animyth.daily?.nudge();
    $('resultToday').hidden = !(today?.finished.length || today?.expedition || today?.soft || near);
    $('resultToday').innerHTML = [
      ...(today?.finished ?? []).map(text => `<span class="done">${icon('check')} Quest done: ${text} · +1 mark</span>`),
      today?.expedition ? `<span class="done">${icon('pack')} ${factions[today.expedition].name} expedition complete · 2 packs</span>` : '',
      today?.soft ? `<span>${icon('moon')} The legends are resting. This win gave a mark. Full packs come back tomorrow.</span>` : '',
      near ? `<span>${icon('spark')} ${near}</span>` : '',
    ].join('');
    $('resultBond').hidden = !bonded.length;
    const rewards=['','Choose a keepsake','Choose a greeting','New designs','Pin a memory'];
    $('resultBond').innerHTML = bonded.map(({ id, level }) => `<button type="button" data-keepsake="${id}"><span style="${factionStyle(cards[id])}"><img alt="" src="assets/${cards[id].art}">${icon('heart')} ${cards[id].name} · ${rewards[level]} ›</span></button>`).join('');
    $('rematch').firstElementChild.textContent = rivalRun ? 'Back to the rivals' : healed ? `See ${factions[healed].name} heal` : unlock ? 'Build your deck' : cleared ? 'Next step' : step ? 'Try again' : t('replay');
    const harbour = $('resultHarbour');
    harbour.innerHTML = Animyth.tide.result(step,state);
    harbour.hidden = !harbour.childElementCount;
    const echo = $('resultEcho');
    echo.replaceChildren();
    if (lastTape) Animyth.echo?.result(echo,lastTape);
    echo.hidden = !echo.childElementCount;
    const firstPrize = !home && Boolean(collection.read().firstJourney);
    const details = $('resultDialog').querySelector('.result-details');
    details.open = firstPrize;
    if(firstPrize && bonded.length){
      const note=document.createElement('span');
      note.className='first-bond-tip';
      note.textContent='Your first memory! Pick a mark now or find it later in Legends → Memories.';
      $('resultBond').prepend(note);
    }
    // The first prize and the first choice stay alone on their card.
    $('resultReel').hidden = true;
    if (!firstPrize && !firstChoice && !exercise) Animyth.highlight?.offer($('resultReel'));
    details.hidden = $('resultToday').hidden && $('resultBond').hidden;
    if (firstPrize) {
      $('rematch').firstElementChild.textContent = 'Open my first pack';
      $('resultDialog').querySelector('.result-reward').hidden = true;
    } else $('resultDialog').querySelector('.result-reward').hidden = false;
    if (firstChoice) {
      const won = state.outcome === 1;
      $('rematch').firstElementChild.textContent = won ? 'Play The Two Gates' : 'Try again';
      if (!won) {
        const tip = document.createElement('details');
        tip.className = 'first-tip';
        tip.innerHTML = '<summary>How can I win?</summary>' + (matchRecap().tip || (state.lesson
          ? 'Add a second card behind your first. Both add Power. Lead the bridge to score.'
          : 'Watch both bridges. If one is out of reach, play on the other to score there.'));
        $('resultDialog').querySelector('.result-reward').after(tip);
      }
      if (!Animyth.awakener.get()) {
        const note = document.createElement('span');
        note.className = 'first-later';
        note.textContent = nameOf(collection.read().starterPal) + ' stays with you. Choose your look later in Kalyra.';
        $('resultPath').append(note);
      }
    }
    const friendly = rivalRun?.live && Animyth.live?.session()?.friendly;
    if (friendly) $('rematch').firstElementChild.textContent = 'Play again';
    if (home) $('rematch').firstElementChild.textContent = !home.success ? (exercise ? 'Try again' : 'Rematch') : home.invite ? 'Try another' : 'The Way Home';
    $('resultHome').textContent = home ? (home.practice ? 'Back to trials' : 'Back to map') : 'Kalyra';
    $('resultHome').hidden = home ? home.success : firstPrize || Boolean(rivalRun && !friendly);
    $('rematch').dataset.unlock = unlock ? 'builder' : '';
    // The board's own button says the same as the result card, so 'Try again' never reads 'Next match'.
    $('rematch').dataset.label = $('commit').textContent = $('rematch').firstElementChild.textContent;
    soundscape.finish(outcome);
    // The result lands on the board first, then the summary opens.
    const banner = document.createElement('div');
    banner.className = 'result-banner';
    banner.dataset.outcome = outcome;
    banner.innerHTML = `<strong>${t({ 1: 'bannerWin', 0: 'bannerDraw', '-1': 'bannerLoss' }[state.outcome])}</strong>`;
    if (exercise) banner.firstElementChild.textContent = $('resultHeading').textContent;
    document.body.append(banner);
    setTimeout(() => {
      banner.remove();
      presentingResult = false;
      if (!document.getElementById("world").hidden || state.outcome === null || $('resultDialog').open) return;
      const dialog = $('resultDialog'), reward = dialog.querySelector('.result-reward');
      if (rivalRun?.loan) {
        reward.hidden = true;
        details.hidden = true;
        $('resultPath').hidden = false;
        $('resultPath').textContent = 'Practice together · Loaned cards stay here. Your collection and rank are unchanged.';
      }
      if (rivalRun?.home) {
        $('resultPath').textContent = rivalRun.home.report;
      }
      const actions = dialog.querySelector('.result-actions');
      if (firstChoice) {
        $('resultScore').after(actions, reward);
        const tip = dialog.querySelector('.first-tip');
        if (tip) reward.after(tip);
      } else {
        dialog.append(actions,reward);
      }
      const present = () => {
        if (state.outcome === null || dialog.open) return;
        // The Tide sign is chosen in the scene above this result.
        if (step?.realm === 'tide' && cleared?.kind === 'warden') $('resultPath').querySelector('.ch-note').textContent = Animyth.chronicle.landmark('tide');
        dialog.showModal();
        if (dialog.querySelector('.first-echo')) soundscape.storyCue('silence');
        $('resultHeading').focus({ preventScroll:true });
        dialog.scrollTop = 0;
      };
      if ((step?.kind === 'rival' && (state.outcome === 1 || ['ember','grove','lumen'].includes(step.realm))) || cleared?.kind === 'warden') {
        Animyth.chronicle.show(step,present,{outcome:state.outcome});
      } else present();
    }, reduceMotion.matches ? 300 : 1900);
    announce(exercise ? $('resultHeading').textContent+'. '+home.report : t('announcedScore', { result, you: you.points, bot: opponent.points }));
  }

  function dismissOpening() {
    // The Live clock belongs to the server. An arena API can already exist while
    // its terrain is still loading. Use the same hand, lanes and handlers until
    // the renderer takes over, including on desktop and in the portal iframe.
    if (!isLiveBoard() && (rivalRun?.live || rivalRun?.home || (Animyth.stage?.mobile && !Animyth.arena))) {
      document.body.classList.add('battle-live','arena-offline');
      if (rivalRun?.live) Animyth.trail?.mark('live-flat');
    }
    Animyth.stage?.arena();
    document.body.classList.remove('opening');
    $('openingIntro').hidden = true;
    render();
  }

  const fullscreen = $('fullscreen');
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (error) {
      announce(t('fullError'));
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const active = Boolean(document.fullscreenElement);
    fullscreen.setAttribute('aria-pressed',String(active));
    fullscreen.setAttribute('aria-label',active ? t('exitFull') : t('full'));
  });

  function enterChamber() {
    soundscape.scene('battle');
    state = freshMatch();
    standInPlace();
    wakesAtStart = state.sides[0].wakes; today = null; bonded = []; wardenHinted = false;
    playtestSolo('start');
    showEntry();
    coachEnabled = Boolean(state.lesson);
    selected = null; plans = []; wake = null; call = null; callPick = false;
    dismissOpening();
    openingLines();
    teachBeforeBattle();
    $('hand').querySelector('button')?.focus({ preventScroll: true });
  }
  // Preview an isolated draft. No checkpoint, pack or real move until confirm.
  Animyth.ui.previewStarter = id => {
    if (!Animyth.arena || !initialOptions.lesson) return;
    const start = battle.createMatch(0,{...initialOptions,order:lessonOrder(id)});
    const test = battle.preview(start,0,[{id,lane:start.openLanes[0]}]);
    Animyth.arena.sync(test, null, null, []);
  };
  Animyth.ui.firstPlay = (id, from, keyboard) => {
    soundscape.start();
    enterChamber();
    const lane = state.openLanes[0];
    const card = $('hand').querySelector(`[data-card="${id}"]`);
    if (!card || !battle.canPlay(state,0,id,lane)) return;
    // The existing flight, placement, undo, memory and checkpoint paths own this move.
    selected = id;
    selectLane(lane, keyboard, from);
    soundscape.cry?.(id);
    void Animyth.arena?.prepare([id]);
  };
  $('skipOpening').textContent = t(collection.read().starterOpened === 0 ? 'becomeTrainer' : 'introFree');
  $('skipOpening').addEventListener('click', () => {
    soundscape.start();
    if (Animyth.rivalRun) { pending = null; enterChamber(); return; }
    if (pending) { Animyth.ui.resume(); return; }
    if (collection.read().firstJourney && collection.read().matches) { Animyth.ui.firstPrize(); return; }
    // A new trainer opens one pack, learns to read their own first card, and then plays.
    if (collection.read().starterOpened === 0) startTrainer(() => {
      const lesson = Animyth.cardLesson;
      if (lesson && !lesson.seen()) lesson.play(campaign.companion(), enterChamber, { label: t('enterChamber') });
      else enterChamber();
    });
    else throughStory(enterChamber);
  });
  // Resolve the open rule against the projected plates only on open or resize.
  // Never measure these rectangles in the animation loop.
  function placeLaneRule() {
    const rule = $('lanes').querySelector('.lane-trait[open] .trait-description');
    if (!rule || !isLiveBoard()) return;
    rule.style.transform = '';
    const box = rule.getBoundingClientRect(), stage = $('arenaStage').getBoundingClientRect();
    const min = stage.left + 8, max = stage.right - box.width - 8;
    let x = Math.max(min, Math.min(box.left, max)), y = box.top;
    const plates = [...$('lanes').querySelectorAll('.board-unit, .forecast-flag')].map(el => el.getBoundingClientRect());
    const across = plates.filter(r => r.width && r.top < box.bottom + 5 && r.bottom > box.top - 5);
    const clear = left => across.every(r => left >= r.right + 6 || left + box.width <= r.left - 6);
    if (!clear(x)) {
      // Prefer the nearest open gap on a wide board. On a phone, step above the plate.
      const gaps = across.flatMap(r => [r.right + 6, r.left - box.width - 6])
        .filter(left => left >= min && left <= max && Math.abs(left - x) <= box.width && clear(left));
      if (gaps.length) x = gaps.sort((a,b) => Math.abs(a-x) - Math.abs(b-x))[0];
      else {
        const ceiling = Math.max(stage.top, $('rounds').getBoundingClientRect().bottom) + 6;
        for (const r of plates.sort((a,b) => b.bottom - a.bottom)) {
          if (!r.width || r.right <= x || r.left >= x + box.width) continue;
          if (r.bottom <= y - 5 || r.top >= y + box.height + 5) continue;
          const above = r.top - box.height - 6;
          if (above >= ceiling) y = above;
        }
      }
    }
    rule.style.transform = `translate(${x - box.left}px, ${y - box.top}px)`;
  }
  $('lanes').addEventListener('toggle', e => {
    if (e.target.matches('.lane-trait[open]')) placeLaneRule();
  }, true);
  window.addEventListener('resize', () => {
    if ($('lanes').querySelector('.lane-trait[open]')) requestAnimationFrame(placeLaneRule);
  });
  document.addEventListener('pointerdown', e => {
    const open = $('lanes').querySelector('.lane-trait[open]');
    if (open && !open.closest('.lane-hud').contains(e.target)) open.open = false;
  });
  $('lanes').addEventListener('keydown', e => {
    if (!e.target.matches('.lane-divider,.lane-power[data-forecast]') || !['Enter',' '].includes(e.key)) return;
    e.preventDefault();
    e.target.click();
  });
  $('lanes').addEventListener('click', e => {
    const plate = e.target.closest('.lane-divider,.lane-power');
    if (!plate || resolving) return;
    const lane = plate.closest('.lane'), n = [...$('lanes').querySelectorAll('.lane')].indexOf(lane);
    if (plate.hasAttribute('data-forecast')) {
      say('ani', 'Estimated Power on ' + lanes[n] + ' if your opponent passes. The score changes after the reveal.', 4500);
      return;
    }
    if (selected) { if (!selectLane(n,e.detail===0) && rivalRun?.live) say('ani','Choose a highlighted bridge that you control.',2600); return; }
    else if (callPick) lane.querySelector('[data-action="call-lane"]')?.click();
    else {
      const trait = lane.querySelector('summary');
      if (trait) trait.click();
      else if (lane.querySelector('[data-forecast]')) say('ani','This estimate assumes the other player passes.',3500);
    }
  });
  $('skipCoach').addEventListener('click', () => {
    const target = document.querySelector('[data-coach-target]');
    coachEnabled = false;
    renderCoach(state);
    target?.focus({ preventScroll: true });
  });
  const openLog = () => { $('rulesDialog').close(); renderLog(); $('logDialog').showModal(); };
  $('openHistory').addEventListener('click', openLog);
  $('openLog').addEventListener('click', openLog);
  // The Awakener's face on the scoreboard is the way to their card; the separate button in the menu is gone.
  document.querySelector('.scoreboard .team-you').addEventListener('click', () => $('openAwakener').click());

  function viewProfile(side = 1, id) {
    if (resolving) return;
    showcase.open(state, side ? opponent() : showcase.mine(), side, rivalRun, id);
  }
  $('rivalProfile').addEventListener('click', () => viewProfile());
  $('rivalProfile').addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); viewProfile(); }
  });
  $('inspector').addEventListener('click', event => {
    const target = event.target.closest('[data-profile-card]');
    if (target) viewProfile(Number(target.dataset.owner), target.dataset.profileCard);
  });

  function requiresFirstPlay() {
    return state.lesson && !plans.length && !state.sides[0].board.flat().length
      && state.sides[0].hand.some(id => state.openLanes.some(lane => battle.canPlay(state, 0, id, lane)));
  }
  async function commit(fromClock = false) {
    if (resolving || presentingResult) return;
    if (state.outcome !== null) {
      onward();
      return;
    }
    showcase.close();
    // In a live match the clock can end the round: whatever is planned so far is played.
    if (callPick || selected) {
      if (!rivalRun?.live || fromClock !== true) return;
      selected = null;
      callPick = false;
    }
    // In the lesson a round is never passed while the player's side is empty.
    if (requiresFirstPlay()) {
      coachEnabled = true;
      render();
      announce(t('lessonPlaceFirst'));
      $('hand').querySelector('button:not(.insufficient)')?.focus({ preventScroll: true });
      return;
    }
    document.querySelector('.round-call')?.remove();
    soundscape.start();
    const myHand = new Set(state.sides[0].hand);
    let plan = { plays: plans, wake, call };
    let bot;
    if (rivalRun) {
      // The server decides: it gets the plan, plays the rival's deck, and sends the rival's plan back.
      resolving = true; $('commit').disabled = true; tools.hidden = true; tools.replaceChildren();
      const active = rivalRun;
      const answer = await active.round(plan).catch(() => null);
      if (active !== rivalRun) return;
      resolving = false; $('commit').disabled = false;
      if (!answer?.bot) {
        renderTools(state);
        announce(answer?.gone ? 'This rival match has ended.' : 'No answer from the rival server. Try again in a moment.');
        if (answer?.gone && Animyth.portal?.party) { Animyth.portal.exitParty(); return; }
        if (answer?.gone) { Animyth.rivalRun = rivalRun = null; reset(true, {countStart:false}); Animyth.world?.open?.(); }
        return;
      }
      rivalRun.copies = { ...rivalRun.copies, ...answer.copies };
      bot = answer.bot; rivalRun.result = answer.result ?? null;
      // Live: a plan that came after the clock is a pass, and the rival's cards are shown only now.
      if (answer.mine) plan = answer.mine;
      rivalRun.reveal?.(state, bot);
    } else bot = battle.chooseBot(state, plan);
    soundscape.intensity(state.round, Math.abs(state.sides[0].points-state.sides[1].points), Boolean(plan.call != null || plan.wake));
    soundscape.standing?.({ lead:state.sides[0].points-state.sides[1].points, round:state.round, rounds:state.rounds ?? battle.energyByRound.length });
    const next = battle.resolveRound(state, [plan, bot]);
    if (activeSolo && Animyth.funnel?.sharing) {
      playtestSolo('round');
      if (plan.plays.length && !state.history.some(r=>r.events.some(e=>e.type==='play' && e.side===0))) playtestSolo('active');
    }
    for (const play of plan.plays) if (myHand.has(play.id)) ownedPlays.add(play.id);
    if (activeSolo) {
      journey.advance(plan,next.state);
      Animyth.experiments?.action(step, Boolean(plan.plays.length || plan.wake || plan.call != null));
    }
    rivalRun?.adopt?.(next.state,plan);
    if (next.state.outcome !== null) {
      lastTape = null;
      if (rivalRun?.home) {
        rivalRun.home.report = Animyth.homeChapters.settle(rivalRun.home, next.state);
        cleared = null; bonded = []; today = null;
      } else if (rivalRun?.loan) {
        cleared = null; bonded = []; today = null;
      } else {
      const id = activeSolo ? journey.id : '';
      const firstSpark = Boolean(activeSolo && state.lesson && step?.realm === 'ember' && step.index === 0);
      const settle = () => {
        const progress = collection.read();
        if ((id && progress.lastBattle === id) || (firstSpark && matchesAtStart !== progress.matches)) return false;
        if (step) campaign.begin();
        const defer = firstSpark && (progress.firstGift || Animyth.experiments?.enabled('B'));
        collection.recordMatch(next.state.outcome, Animyth.daily?.softNext() ?? false, id, Boolean(defer));
        cleared = step && next.state.outcome === 1 ? campaign.clear(step,next.state) : null;
        return true;
      };
      if (firstSpark) { resolving = true; $('commit').disabled = true; }
      const saved = firstSpark ? await Animyth.intro.withStarterLock(settle) : settle();
      if (!saved) { location.reload(); return; }
      if (activeSolo) {
        Animyth.experiments?.result(step,next.state.outcome);
        if (Animyth.experiments?.enabled('replay')) {
          lastTape = Animyth.replay.capture(state,[plan,bot],next.state,{solo:true});
          if (lastTape) Animyth.keepsakes.record(lastTape);
        }
      }
      // Waking a Warden pays two packs.
      if (cleared?.kind === 'warden') { collection.award(2); collection.polish?.(campaign.wardens[step.realm]); }
      // Every legend that stood on the board grows closer to the player, win or lose.
      const fielded = journey.participants(next.state.history,ownedPlays);
      bonded = collection.addBond(fielded,next.state.history,next.state.place ?? step?.realm,id);
      collection.captureMoment(next.state.history,fielded);
      if (activeSolo) {
        playtestSolo(next.state.outcome===1?'win':next.state.outcome===0?'draw':'loss');
        journey.finish(); activeSolo = false;
      }
      today = Animyth.daily?.afterMatch({
        outcome: next.state.outcome, played: fielded,
        lanes: next.state.history.reduce((sum, round) => sum + round.lanes.filter(lane => lane.winner === 1).length, 0),
        wakes: next.state.overtime ? next.state.history.reduce((total, turn) =>
          total + turn.events.filter(e => e.side === 0 && e.type === 'wake').length, 0) : Math.max(0, wakesAtStart - next.state.sides[0].wakes),
      }) ?? null;
      }
    }
    const round = next.state.history.at(-1);
    // At this point Live has adopted the server's outcome, including a fresh
    // overtime deal. Direction stays on the local phase, outside saved history.
    const decision = Animyth.arena?.decidingBridge?.(round, next.state);
    const focusCommit = document.activeElement === $('commit');
    resolving = true;
    // Hidden rivals can only start loading now. Our hand has already had a head start.
    const arriving = [...bot.plays, ...plan.plays].map(play => play.id);
    if (arriving.length) void Animyth.arena?.prepare(arriving);
    if (activeSolo && state.lesson && state.round === 1) void Animyth.stage.globe();
    const duration = { reveal: 560, awaken: 1160, call: 2300, clash: 820, score: 490 };
    // pacing & drama: lanes that changed hands since last round, and the one thing the opponent answers this round.
    const taken = round.lanes.map((lane, index) => {
      const before = state.history.at(-1)?.lanes[index]?.winner ?? 0;
      return Boolean(before && lane.winner && before !== lane.winner);
    });
    // What the round means, for the arena to pace its duels by. It stays on the local phase and changes no rule.
    const clash = next.phases.find(phase => phase.name === 'clash');
    if (clash) {
      const { worth, ceiling } = battle.roundStakes(state);
      if (decision) clash.decision = decision;
      clash.table = Animyth.arena?.tableOf?.({ round:state.round, rounds:state.rounds ?? battle.energyByRound.length,
        lead:state.sides[0].points-state.sides[1].points, reach:ceiling, worth, taken });
    }
    const ofPhase = name => next.phases.find(phase => phase.name === name)?.events ?? [];
    const palSpeaks = step && !state.lesson && round.round % 2 === 1 && round.scored[0] !== round.scored[1];
    const before = state.sides.map(side=>side.points);
    const highlight = battle.highlight(round,before,next.phases.find(phase=>phase.name==='score').state);
    if (highlight?.lane != null) highlight.name = lanes[highlight.lane];
    const reaction = highlight || palSpeaks || next.state.outcome !== null ? null
      : ofPhase('clash').some(hit => hit.fallen?.[1]) ? ['Fell', 'clash']
      : round.lanes.some((lane, index) => taken[index] && lane.winner === 1) || (round.lanes.filter(lane => lane.winner === 1).length >= 2 && round.scored[0] > round.scored[1]) ? ['Lane', 'score']
      : ofPhase('awaken').some(event => event.type === 'wake' && event.side === 0 && ['epic', 'legendary'].includes(cards[event.id]?.rarity)) ? ['Awake', 'awaken'] : null;
    // Enter skips a showpiece too, like Space and a tap.
    const enterSkips = event => {
      if (event.key !== 'Enter' || !skipShow) return;
      event.preventDefault();
      Animyth.arena?.skip?.();
      skipShow();
    };
    document.addEventListener('keydown', enterSkips);
    let cardsUntil = 0;
    for (const phase of next.phases) {
      if (phase.name !== 'score' && !phase.events.length) continue;
      // Share the remaining reveal time with the model load. A long ability
      // already gave the cards their moment, and a tap can cut the hold short.
      const loading = phase.name === 'clash' && Animyth.arena?.prepareClash?.(phase);
      const left = cardsUntil - performance.now();
      if (loading || left > 0) {
        document.body.dataset.skippable = '';
        await Promise.race([
          Promise.all([loading, left > 0 && wait(left)]),
          new Promise(resolve => { skipShow = resolve; }),
        ]);
        skipShow = null; delete document.body.dataset.skippable;
      }
      cardsUntil = 0;
      if (phase.name === 'awaken') {
        const wakeEvents = phase.events.filter(event => event.type === 'wake');
        const spotlight = wakeEvents.find(event => event.id === 'tuffel')
          ?? wakeEvents.find(event => event.side === 0)
          ?? wakeEvents[0];
        inspection = { id: spotlight.id, side: spotlight.side };
        preview.main = false;
        announce(wakeEvents.map(eventText).join(' '));
      }
      render({ view: phase.state, phase, score: phase.name === 'score' ? round : undefined });
      if (phase.name === 'reveal') {
        const cards = document.querySelector('.play-reveal');
        if (cards && !document.hidden) {
          // Full versus prints show rarity, foil and bond. Solo tags contain
          // only the rival and lane. Keep both readable even with motion off.
          const quick = reduceMotion.matches || battleSpeed === 'fast';
          cardsUntil = performance.now() + (quick ? 1100 : (cards.matches('.play-versus') ? 2300 : 1300) / speeds[battleSpeed]);
        }
      }
      if (phase.name === 'call') {
        // The Call is a showpiece of its own: each hero steps forward in turn. A tap skips it.
        announce(phase.events.map(eventText).join(' '));
        document.body.dataset.skippable = '';
        for (const event of phase.events) {
          const show = showCall(event);
          // The portrait clears to reveal the effect on this particular bridge.
          const land = reduceMotion.matches ? null : setTimeout(()=>Animyth.arena?.cast?.(event),duration.call*.71);
          await Promise.race([wait(reduceMotion.matches ? 900 : duration.call), new Promise(resolve => { skipShow = resolve; })]);
          clearTimeout(land); skipShow = null; show.remove();
        }
        delete document.body.dataset.skippable;
        continue;
      }
      if (!Animyth.arena?.audio(phase)) soundscape.play(phase);
      const pause = Animyth.arena?.duration(phase) ?? (reduceMotion.matches ? 35 : duration[phase.name]);
      // The Awakening is a showpiece, and a showpiece can be skipped with a tap.
      if (phase.name === 'awaken') {
        document.body.dataset.skippable = '';
        await Promise.race([wait(pause), new Promise(resolve => { skipShow = resolve; })]);
        skipShow = null; delete document.body.dataset.skippable;
      } else if (phase.name === 'clash' && Animyth.arena?.settled && !reduceMotion.matches) {
        // The duels end when the arena says so. The clock is only a guard, for a tab that was put away mid-fight.
        // A tap hurries the duel on screen to its end; a second tap hurries through the rest of the clash.
        document.body.dataset.skippable = '';
        skipShow = () => Animyth.arena?.hurry?.();
        // Slowed down in the middle of a clash, the duels get the longer time they now need.
        const pace = battleSpeed;
        await Promise.race([Animyth.arena.settled().then(() => wait(120)), wait(pause * 1.5 + 1500).then(() => battleSpeed === pace || document.hidden ? null : wait(pause * 1.5))]);
        skipShow = null; delete document.body.dataset.skippable;
      } else if (phase.name === 'score' && Animyth.arena?.scoreMoment) {
        // The count: each lane's point flies to its score, which counts up as it lands. A tap lands them all.
        document.body.dataset.skippable = '';
        const moment = Animyth.arena.scoreMoment({ lanes:round.lanes, before, after:phase.state.sides.map(side=>side.points), taken, highlight, decision });
        await Promise.race([moment.done, new Promise(resolve => { skipShow = resolve; })]);
        moment.finish();
        skipShow = null; delete document.body.dataset.skippable;
      } else await wait(pause);
      if (reaction?.[1] === phase.name) foeReact(reaction[0], round.round);
    }
    document.removeEventListener('keydown', enterSkips);
    state = next.state;
    soundscape.standing?.(state.outcome !== null ? {} : { lead:state.sides[0].points-state.sides[1].points, round:state.round, rounds:state.rounds ?? battle.energyByRound.length });
    const feedback = noteDraws(state, myHand);
    const reactionLine = Animyth.chronicle.react(step,state,round);
    resolving = false;
    clearPlan();
    rivalRun?.ready?.(state);
    if (state.outcome !== null) {
      showResult();
    } else {
      const rounds = state.rounds ?? battle.energyByRound.length;
      if (feedback?.notes.size) showBonusCards();
      const completed = state.overtime ? roundTitle(state.round,rounds)+' · First lead wins.' : t('roundComplete', { round: round.round, score: roundSummary(round), next: state.round, count: rounds });
      announce(feedback ? completed + ' ' + feedback.announcement : completed);
      // The next round is called: what a lane is worth now, and in the last round what it will take.
      // Round two's guide doubles as a persistent round call. Players who skipped it still get the usual call.
      if ($('roundCoach').hidden || state.round >= rounds) Animyth.arena?.roundCall?.({ round: state.round, rounds, ...battle.roundStakes(state), lead: state.sides[0].points - state.sides[1].points });
      if (reactionLine) say(step.kind === 'rival' ? 'rival' : 'pal', reactionLine);
      else if (step && step.kind !== 'rival' && !state.lesson && round.round % 2 === 1 && round.scored[0] !== round.scored[1]) {
        say('pal', campaign.pick(round.scored[0] > round.scored[1] ? campaign.lines.roundWon : campaign.lines.roundLost), 3200);
      }
      // The place's rule happens where the player can see it: its plate pulses and light rises under every legend.
      if (state.place && Animyth.placeRules[state.place]) {
        const plate = $('placeRule');
        plate.classList.remove('bloom'); void plate.offsetWidth; plate.classList.add('bloom');
        Animyth.arena?.bloom?.();
        if (round.round === 1) say('ani', Animyth.placeRules[state.place].text, 4200);
        else if (state.place === 'tide' && Number.isInteger(state.washed)) say('ani', `The tide washes over ${Animyth.placeRules.tide.lanes[state.washed]}. Front and back swap there.`, 3600);
      }
      if (focusCommit) $('commit').focus({ preventScroll: true });
    }
  }

  function setInspector(open, focus = false) {
    const drawer = $('inspector').closest('.spectator');
    if (open) drawer.dataset.open = 'true';
    else drawer.removeAttribute('data-open');
    $('openInspector').setAttribute('aria-expanded', String(open));
    // The first time a card is opened, Ani points to the guide. Once.
    if (open && !state.lesson) try { if (!localStorage.getItem('animyth.guideTip')) { localStorage.setItem('animyth.guideTip', '1'); say('ani', 'Every part of a card is explained in Legends, under Card guide.', 5200); } } catch {}
    if (focus) (open ? $('closeInspector') : $('openInspector')).focus({ preventScroll: true });
  }
  // On a phone the card panel stops above the hand, so Play round is never covered. The hand's height varies with the plan.
  {
    const hand = document.querySelector('.player-panel');
    const measure = () => {
      const box = hand.getBoundingClientRect();
      document.body.style.setProperty('--hand-top', (box.left > innerWidth / 2 ? 0 : Math.round(innerHeight - box.top)) + 'px');
    };
    if (hand && window.ResizeObserver) { new ResizeObserver(measure).observe(hand); addEventListener('resize', measure); measure(); }
  }
  $('openInspector').setAttribute('aria-expanded','false');
  $('openInspector').addEventListener('click', () => setInspector(true, true));
  $('closeInspector').addEventListener('click', () => setInspector(false, true));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && $('inspector').closest('.spectator').dataset.open && !document.querySelector('dialog[open]')) setInspector(false, true);
  });
  // Only an explicitly opened world can resume an unfinished fight. A world
  // opened after a result still uses the campaign's normal start path.
  Animyth.ui.pending = () => Boolean(pending);
  Animyth.ui.canResume = () => Boolean(pending) || !document.body.classList.contains('opening') && state.outcome === null;
  Animyth.ui.resume = () => {
    let restoredDraw;
    if (pending) {
      matchIndex = pending.index;
      ({plays:plans,wake = null,call = null} = pending.plan);
      if (pending.priorHand) restoredDraw = noteDraws(state, new Set(pending.priorHand));
      wakesAtStart = pending.wakes;
      ownedPlays = new Set(state.history.flatMap(r=>r.events.filter(e=>e.side===0 && e.type==='play').map(e=>e.id)));
      Animyth.chronicle.start(step,state);
      activeSolo = true; pending = null; coachEnabled = state.lesson && state.round <= 2;
      dismissOpening();
    }
    soundscape.scene('battle');
    if (!resolving) {
      render();
      if (restoredDraw?.notes.size) showBonusCards();
      if (Animyth.stage?.mobile && Animyth.bodies) void Animyth.arena?.warm?.(Animyth.bodies);
    }
    $('hand').querySelector('[aria-pressed=true], button')?.focus({ preventScroll: true });
  };
  $('openRules').addEventListener('click', () => $('rulesDialog').showModal());
  $('rulesGuide').addEventListener('click', () => { const section=$('rulesBody').dataset.step==='bond'?'bond':'read'; $('rulesDialog').close(); Animyth.book.show('guide',{section}); });
  // The logo is the way home: close whatever is open and show the world of Kalyra.
  function goHome() {
    if (collection.read().firstJourney && state.outcome !== null) { onward(); return; }
    for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
    const world = $('world');
    if (world && !world.hidden) return;
    $('openWorld').click();
  }
  for (const logo of document.querySelectorAll('#homeLink, [data-home]')) {
    logo.addEventListener('click', goHome);
    logo.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); goHome(); } });
  }
  $('openArchive').addEventListener('click', () => {
    if (collection.waiting()) preloadPackArt();
    Animyth.book.show('album');
  });
  for (const id of ['resultPack','legendPack']) {
    $(id).addEventListener('click', openPacks);
  }
  $('sound').disabled = !soundscape.supported;
  $('sound').addEventListener('click', toggleSound);
  $('commit').addEventListener('click', () => commit());
  $('clear').addEventListener('click', () => {
    const prior = selected || plans.at(-1)?.id;
    previousAction();
    const card = prior && [...$('hand').querySelectorAll('[data-card]')].find(el=>el.dataset.card===prior);
    (card || $('commit')).focus({ preventScroll: true });
  });
  $('clearAll').addEventListener('click', clearPlan);
  // Preview an isolated Warden fight. No profile, saved plan or campaign state changes.
  function showBulo() {
    const powers = journey.buloGrowth();
    let turn = 0;
    const update = () => {
      $('buloPower').textContent = 'Round ' + (turn + 1) + ' · ' + powers[turn] + ' Power';
      $('buloNext').textContent = turn === powers.length - 1 ? 'Replay' : 'Next round';
    };
    $('buloNext').onclick = () => { turn = (turn + 1) % powers.length; update(); };
    $('buloArt').src = 'assets/' + cards.bulo.art;
    update();
    $('buloPreview').showModal();
  }
  $('tideDemo').addEventListener('click',showBulo);
  $('placeRule').addEventListener('click', e => { if (e.target.closest('[data-bulo]')) showBulo(); });
  $('tidePlan').addEventListener('click',()=>Animyth.book.show('deck'));
  $('resultHome').addEventListener('click', () => {
    if (rivalRun?.home) { leaveCrossing(); return; }
    if (Animyth.portal?.party) { Animyth.portal.exitParty(); return; }
    if (rivalRun) { Animyth.rivalRun = rivalRun = null; }
    $('resultDialog').close();
    Animyth.world?.open();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || resolving || document.querySelector('dialog[open],.world:not([hidden]),#topActions[data-open]')) return;
    const trait = $('lanes').querySelector('.lane-trait[open]');
    if (trait) { trait.open = false; return; }
    if (selected || callPick) { selected=null;callPick=false;render(); }
  });
  function restartMatch() {
    if (resolving || presentingResult) return;
    if (rivalRun?.home) Animyth.rivalRun = rivalRun.restart();
    reset();
  }
  $('restart').addEventListener('click', restartMatch);
  $('giveUp').addEventListener('click', () => {
    if (resolving || state.outcome !== null) return;
    $('giveUpText').textContent = rivalRun?.home?.goal ? 'Try the same one-turn challenge again. Your progress is safe.'
      : t('giveUpText', { you: state.sides[0].points, bot: state.sides[1].points });
    $('giveUpDialog').showModal();
  });
  $('giveUpConfirm').addEventListener('click', () => { $('giveUpDialog').close(); playtestSolo('leave'); restartMatch(); });
  function leaveCrossing() {
    const {index,invite,success,revisit,practice} = rivalRun.home;
    $('resultDialog').close();
    if (invite) {
      Animyth.rivalRun = rivalRun = null;
      Animyth.homeChapters.open(null,true,success ? (index===4?0:4) : index);
      return;
    }
    Animyth.rivalRun = null;
    reset(true, {countStart:false});
    Animyth.world?.open?.();
    Animyth.homeChapters.open(revisit,false,practice && index===4 ? 4 : null);
  }
  // After a result: any story step first, then the next battle, or the globe when a realm has just healed.
  function onward() {
    if (rivalRun?.home) {
      if (rivalRun.home.success) leaveCrossing();
      else restartMatch();
      return;
    }
    if ($('resultDialog').hasAttribute('data-first-choice')) {
      window.dispatchEvent(new CustomEvent('animyth:journey-next',{detail:{action:state.outcome===1 ? 'next' : 'retry'}}));
    }
    if (collection.read().firstJourney && collection.read().matches) {
      $('resultDialog').close(); Animyth.ui.firstPrize(); return;
    }
    const healed = campaign.fresh();
    const unlock = $('rematch').dataset.unlock === 'builder';
    $('rematch').dataset.unlock = '';
    if ($('resultDialog').open) $('resultDialog').close();
    if (rivalRun?.live && Animyth.live?.session()?.friendly) { Animyth.live.replay(); return; }
    if (rivalRun) { Animyth.rivalRun = null; reset(true, {countStart:false}); Animyth.world?.open?.(); Animyth.rival?.open?.(); return; }
    if (healed) { Animyth.world?.open?.(); return; }
    throughStory(() => {
      reset(true);
      // The deck builder arrives as a reward before the first Warden, with one guided swap.
      if (unlock) {
        hush();
        const build = () => Animyth.book.show('deck', { guide: true });
        // The builder needs legends to build with: anyone who left the prize packs unopened opens them first.
        if (collection.needsStarter()) {
          preloadPackArt();
          unbox.open({
            title: t('prizeTitle'), total: collection.starterLeft(), summary: true,
            remaining: collection.starterLeft,
            next: () => collection.openStarter(),
            onDone: () => { refreshCollection(); build(); },
          });
        } else build();
      }
    });
  }
  $('rematch').addEventListener('click', onward);
  const skipNow = () => { if (!skipShow) return; Animyth.arena?.skip?.(); skipShow(); };
  $('arenaStage')?.addEventListener('pointerdown', skipNow);
  document.addEventListener('keydown', event => { if (skipShow && (event.key === ' ' || event.key === 'Escape')) { event.preventDefault(); skipNow(); } });
  // Battle speed: the menu shows all three speeds with the one in use lit. The arena loads after this
  // script, so the choice is handed over again when it arrives. The old on/off flag never got that far and is dropped.
  {
    const button = $('fast');
    const words = { slow: t('speedSlow'), normal: t('speedNormal'), fast: t('speedFast') };
    button.insertAdjacentHTML('beforeend', `<span class="menu-label" aria-hidden="true">${t('speed')}</span><span class="speed-choice" aria-hidden="true">${Object.entries(words).map(([key, word]) => `<span data-speed="${key}">${word}</span>`).join('')}</span>`);
    const show = () => {
      button.setAttribute('aria-label', `${t('speed')}: ${words[battleSpeed]}`);
      button.title = `${t('speed')}: ${words[battleSpeed]}`;
      for (const choice of button.querySelectorAll('[data-speed]')) choice.classList.toggle('chosen', choice.dataset.speed === battleSpeed);
      Animyth.arena?.setSpeed(speeds[battleSpeed]);
    };
    button.addEventListener('click', event => {
      const names = Object.keys(speeds);
      battleSpeed = event.target.closest('[data-speed]')?.dataset.speed ?? names[(names.indexOf(battleSpeed) + 1) % names.length];
      show();
      announce(button.title);
      try { localStorage.setItem('animyth.speed', battleSpeed); } catch {}
    });
    try {
      const saved = localStorage.getItem('animyth.speed');
      if (Object.hasOwn(speeds, saved ?? '')) battleSpeed = saved;
      localStorage.removeItem('animyth.fast');
    } catch {}
    show();
    window.addEventListener('animyth:arena', () => Animyth.arena?.setSpeed(speeds[battleSpeed]));
  }

  // On a phone the top buttons fold into one menu (phone.css), so the board keeps the top of the screen.
  // Each button gets its name written beside its icon for the open menu.
  {
    const nav = $('topActions'), menu = $('battleMenu');
    for (const button of nav.querySelectorAll(':scope > button.quiet:not(.battle-menu,.awk-chip,#fast)')) {
      const label = document.createElement('span');
      label.className = 'menu-label'; label.textContent = button.getAttribute('aria-label') || button.title;
      button.append(label);
    }
    const shut = () => { delete nav.dataset.open; menu.setAttribute('aria-expanded', 'false'); };
    menu.addEventListener('click', event => {
      event.stopPropagation();
      if (nav.dataset.open) return shut();
      // Giving up lives in the phone's menu, away from the Play button where a thumb could hit it by mistake.
      $('openStory').hidden = !document.body.classList.contains('world-open') || !Animyth.intro?.replay;
      $('clearAll').hidden = $('clear').hidden;
      $('menuGiveUp').hidden = Boolean(rivalRun) || $('giveUp').hidden || !document.body.classList.contains('battle-live');
      nav.dataset.open = 'true'; menu.setAttribute('aria-expanded', 'true');
    });
    $('menuGiveUp').addEventListener('click', () => $('giveUp').click());
    // A choice is made, or the player taps elsewhere: the menu closes. Sound and speed stay open so their state shows.
    nav.addEventListener('click', event => { const button = event.target.closest('button'); if (button && button !== menu && !['sound', 'fast'].includes(button.id)) shut(); });
    document.addEventListener('pointerdown', event => { if (nav.dataset.open && !nav.contains(event.target)) shut(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.dataset.open) { shut(); menu.focus(); } });
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button || resolving) return;
    const { action, card, side, lane, context, slot } = button.dataset;
    const keyboard = event.detail === 0;
    switch (action) {
      case 'hand':
        if (state.outcome === null) chooseCard(card, keyboard);
        break;
      case 'lane':
        selectLane(Number(lane), keyboard);
        break;
      case 'wake':
        toggleWake(card);
        break;
      case 'call':
        selected=null;
        if (call !== null) { remember(); call = null; callPick = false; announce(t('callRemoved')); } else callPick = !callPick;
        render();
        if (callPick && keyboard) $('lanes').querySelector('[data-action="call-lane"]')?.focus();
        break;
      case 'call-lane':
        if (!battle.canCall(state, 0, Number(lane))) break;
        remember(); call = Number(lane); callPick = false;
        soundscape.placement?.('lift');
        render();
        announce(t('callOn', { call: Animyth.calls[state.sides[0].call].name, lane: lanes[call] }));
        if (keyboard) $('commit').focus();
        break;
      case 'uncall':
        remember();
        call = null; callPick = false;
        render();
        announce(t('callRemoved'));
        break;
      case 'inspect':
        inspection = { id: card, side: Number(side) };
        const inspected = battle.locate(state.sides[Number(side)],card);
        if (inspected) Animyth.arena?.preferLane(inspected.lane);
        preview.main = false;
        render();
        if (isLiveBoard()) setInspector(true, keyboard);
        break;
      case 'archive':
        archiveId = card;
        collection.seen(card);
        preview.archive = false;
        renderArchive();
        $('archiveGrid').querySelector(`[data-card="${card}"]`)?.focus({ preventScroll: true });
        Animyth.book.openDetail();
        break;
      case 'relay':
        swapFront(Number(lane));
        break;
      case 'unplan':
        unplan(card);
        break;
      case 'deck-toggle':
        collection.toggleDeck(archiveId);
        refreshCollection();
        $('archiveInspect').querySelector('[data-action="deck-toggle"]')?.focus({ preventScroll: true });
        break;
      case 'preview':
        preview[context] = !preview[context];
        if (context === 'archive') {
          renderArchive();
        } else {
          $('inspector').innerHTML = heroCard(inspection.id, context, {
            positionText: $('inspector').querySelector('.inspect-meta span:last-child').textContent,
            animation: preview.main,
          });
          $('inspector').querySelector('[data-action="preview"]')?.focus({ preventScroll: true });
        }
        if (preview[context]) {
          soundscape.start();
          soundscape.wake(context === 'archive' ? archiveId : inspection.id);
          announce(t('previewAnnouncement', { card: nameOf(context === 'archive' ? archiveId : inspection.id) }));
        }
        break;
    }
  });

  document.addEventListener('pointermove', event => {
    if (reduceMotion.matches || !finePointer.matches || event.pointerType !== 'mouse') return;
    // The pointer can leave the page itself, which is no element and has no closest().
    const card = event.target.closest?.('.hero-card');
    if (!card || card.classList.contains('wake-animation')) return;
    const { left, top, width, height } = card.parentElement.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - left) * 2 / width - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - top) * 2 / height - 1));
    card.style.setProperty('--tilt-x', `${-y * 4}deg`);
    card.style.setProperty('--tilt-y', `${x * 5}deg`);
    card.style.setProperty('--art-x', `${x * -4}px`);
    card.style.setProperty('--art-y', `${y * -4}px`);
  });
  document.addEventListener('pointerout', event => {
    // The pointer can leave the page itself, which is no element and has no closest().
    const card = event.target.closest?.('.hero-card');
    if (!card || card.contains(event.relatedTarget)) return;
    for (const property of ['--tilt-x', '--tilt-y', '--art-x', '--art-y']) card.style.removeProperty(property);
  });

  Animyth.placement?.bind({
    canDrag: id => !resolving && lanes.some((_, lane) => battle.canPlay(draft(), 0, id, lane)),
    lift: id => chooseCard(id, false, true),
    drop: lane => selectLane(lane, false),
  });
  window.addEventListener('storage', event => {
    // Another tab's five-second diagnostic heartbeat is not a collection edit.
    if (!event.key?.startsWith('animyth-trail:')) refreshCollection();
  });
  // The 3D arena arrives after the first screens. Hand it the current board when it does.
  window.addEventListener('animyth:arena', () => {
    if (resolving) return;
    // A linked exercise starts on a cold page. Attaching its renderer must
    // not replace the hand between pointerdown and the first click.
    if (rivalRun?.home && state.outcome===null) {
      warmHands();
      Animyth.arena?.sync(state, null, null, plans);
      Animyth.placement?.refresh(selected, null);
    } else render();
  });
  renderCollectionBadge();
  render();
})();
