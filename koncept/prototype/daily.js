// The daily layer. Three quests the player chooses, a soft daily rest point, a welcome-back gift and one
// weekly realm expedition. Nothing here is ever taken away, and missing a day costs nothing: there is no streak.
(() => {
  const { cards, factions } = Animyth;
  const KEY = 'animyth.daily.v1';
  const FULL_WINS = 3;     // wins a day that pay a whole pack; after that a win still pays one mark
  const QUESTS = 3;        // quests kept each day; each pays one mark, so three make a pack
  const EXPEDITION = { goal: 12, packs: 2 };
  const realmIds = Object.keys(factions).filter(id => factions[id].beats);
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } },
    set(value) { try { localStorage.setItem(KEY, JSON.stringify(value)); } catch {} },
  };
  const dayOf = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const weekOf = (date = new Date()) => {
    const day = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7));
    const first = new Date(Date.UTC(day.getUTCFullYear(), 0, 1));
    return { id: `${day.getUTCFullYear()}-W${Math.ceil(((day - first) / 864e5 + 1) / 7)}`, number: Math.ceil(((day - first) / 864e5 + 1) / 7) };
  };
  const seedOf = text => [...text].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7);

  // Every quest counts something a battle already does. None asks for a win streak or for speed.
  const pool = realm => [
    { id: 'battles', goal: 2, text: 'Play 2 battles', count: match => 1 },
    { id: 'win', goal: 1, text: 'Wake the hollowed: win 1 battle', count: match => Number(match.outcome === 1) },
    { id: 'lanes', goal: 4, text: 'Win 4 lanes', count: match => match.lanes },
    { id: 'wake', goal: 2, text: 'Awaken 2 legends', count: match => match.wakes },
    { id: 'realm', goal: 3, text: `Play 3 ${factions[realm].name} legends`, count: match => match.played.filter(id => cards[id].faction === realm).length },
    { id: 'wide', goal: 4, text: 'Play legends from 4 different realms', count: match => new Set(match.played.map(id => cards[id].faction)).size, best: true },
  ];

  function read(now = new Date()) {
    const saved = store.get(), today = dayOf(now), week = weekOf(now);
    const state = { day: today, wins: 0, picks: [], progress: {}, paid: [], gift: null, lastDay: null, week: week.id, journey: 0, journeyPaid: false, ...saved };
    if (state.day !== today) Object.assign(state, { day: today, wins: 0, picks: [], progress: {}, paid: [] });
    if (state.week !== week.id) Object.assign(state, { week: week.id, journey: 0, journeyPaid: false });
    return state;
  }
  const realmOfDay = (now = new Date()) => realmIds[seedOf(dayOf(now)) % realmIds.length];
  const realmOfWeek = (now = new Date()) => realmIds[weekOf(now).number % realmIds.length];

  function quests(now = new Date()) {
    const state = read(now);
    return pool(realmOfDay(now)).map(quest => ({
      ...quest, count: undefined, picked: state.picks.includes(quest.id),
      have: Math.min(quest.goal, state.progress[quest.id] ?? 0), done: state.paid.includes(quest.id),
    }));
  }
  function pick(id, now = new Date()) {
    const state = read(now);
    if (state.paid.includes(id)) return quests(now);
    if (state.picks.includes(id)) state.picks = state.picks.filter(other => other !== id);
    else if (state.picks.length < QUESTS && pool(realmOfDay(now)).some(quest => quest.id === id)) state.picks.push(id);
    store.set(state);
    return quests(now);
  }

  // Called once when a match ends. Returns what the day made of it.
  function afterMatch(match, now = new Date()) {
    const state = read(now), collection = Animyth.collection;
    const soft = match.outcome === 1 && state.wins >= FULL_WINS;
    if (match.outcome === 1) state.wins += 1;
    // A player who has not chosen yet gets the first three: nobody misses out by not opening a menu.
    if (!state.picks.length) state.picks = pool(realmOfDay(now)).slice(0, QUESTS).map(quest => quest.id);
    const finished = [];
    for (const quest of pool(realmOfDay(now))) {
      if (!state.picks.includes(quest.id) || state.paid.includes(quest.id)) continue;
      const gained = quest.count(match);
      state.progress[quest.id] = quest.best ? Math.max(state.progress[quest.id] ?? 0, gained) : (state.progress[quest.id] ?? 0) + gained;
      if (state.progress[quest.id] >= quest.goal) { state.paid.push(quest.id); finished.push(quest.text); }
    }
    if (finished.length) collection?.addMarks?.(finished.length);
    const realm = realmOfWeek(now);
    let expedition = null;
    if (!state.journeyPaid) {
      state.journey = Math.min(EXPEDITION.goal, state.journey + match.played.filter(id => cards[id].faction === realm).length);
      if (state.journey >= EXPEDITION.goal) { state.journeyPaid = true; collection?.award?.(EXPEDITION.packs); expedition = realm; }
    }
    store.set(state);
    return { finished, expedition, soft, resting: state.wins >= FULL_WINS, winsLeft: Math.max(0, FULL_WINS - state.wins) };
  }
  // Whether the next win pays a whole pack. The first battle ever always does.
  const softNext = (now = new Date()) => read(now).wins >= FULL_WINS;

  // The first visit of a new day: one pack, the same whether the player was away one day or forty.
  function welcome(now = new Date()) {
    const state = read(now), collection = Animyth.collection;
    const returning = Boolean(state.lastDay) && state.lastDay !== state.day && (collection?.read().matches ?? 0) > 0;
    const gift = returning && state.gift !== state.day;
    if (gift) { state.gift = state.day; collection?.award?.(1); }
    const first = state.lastDay !== state.day;
    state.lastDay = state.day;
    store.set(state);
    return { returning, gift, first };
  }

  function expedition(now = new Date()) {
    const state = read(now), realm = realmOfWeek(now);
    return { realm, have: state.journey, goal: EXPEDITION.goal, packs: EXPEDITION.packs, done: state.journeyPaid };
  }

  // The nearest goal within reach, in one short sentence.
  function nudge() {
    const collection = Animyth.collection, campaign = Animyth.campaign, book = Animyth.book;
    const progress = collection.read(), found = [];
    const node = campaign?.node();
    if (node && !node.ending) {
      const left = node.total - node.index;
      if (left <= 3) found.push([left, `${left} ${left === 1 ? 'step' : 'steps'} from waking the Warden of ${factions[node.realm].name}`]);
    }
    if (!progress.packs) { const left = collection.marksPerPack - progress.marks; found.push([left + .5, left === 1 ? '1 mark from your next pack' : `${left} marks from your next pack`]); }
    for (const quest of quests()) if (quest.picked && !quest.done && quest.goal - quest.have === 1) found.push([1.2, `Nearly done: ${quest.text}`]);
    const journey = expedition();
    if (!journey.done && journey.goal - journey.have <= 4) found.push([2, `${journey.goal - journey.have} ${factions[journey.realm].name} legends from finishing this week's expedition`]);
    for (const id of Object.keys(progress.cards)) {
      const next = collection.bondNext?.(id);
      if (next && next.left === 1) { found.push([1.4, `1 battle from a new memory with ${cards[id].name}`]); break; }
    }
    return found.sort((a, b) => a[0] - b[0])[0]?.[1] ?? null;
  }

  // The Today panel: quests, the week's expedition and the rest point.
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const meter = (have, goal) => `<span class="today-bar"><i style="width:${Math.round(have / goal * 100)}%"></i></span>`;
  const questIcons = { battles:'sword', win:'crown', lanes:'shield', wake:'awaken', realm:'spark', wide:'globe' };
  function render() {
    const dialog = document.getElementById('todayDialog'); if (!dialog) return;
    const state = read(), list = quests().sort((a,b)=>Number(b.picked)-Number(a.picked)), chosen = list.filter(quest => quest.picked).length, journey = expedition();
    const back = dialog.dataset.back === 'true', gift = dialog.dataset.gift === 'true';
    const node = Animyth.campaign?.node(), progress = Animyth.collection.read();
    const near = nudge();
    dialog.querySelector('.today-body').innerHTML = `
      ${back ? `<section class="today-back"><h3>Since you were last here</h3>
        <ul>
          ${gift ? `<li>${icon('pack')}<span><strong>A pack is waiting.</strong> A welcome-back gift. It is the same every time, however long you were away.</span></li>` : ''}
          ${node && !node.ending ? `<li>${icon('globe')}<span>You are on step <strong>${node.index + 1} of ${node.total}</strong> in ${factions[node.realm].name}. Next: ${node.name}.</span></li>` : ''}
          <li>${icon('stack')}<span><strong>${Object.keys(progress.cards).length}</strong> legends awake${progress.packs ? ` and <strong>${progress.packs}</strong> ${progress.packs === 1 ? 'pack' : 'packs'} to open` : ''}.</span></li>
          ${near ? `<li>${icon('spark')}<span>${near}.</span></li>` : ''}
        </ul></section>` : ''}
      <section><h3>Today's quests <small>${chosen < QUESTS ? `Choose ${QUESTS - chosen} more` : 'Three chosen'} · each gives 1 mark · three marks make a pack</small></h3>
        <div class="today-quests">${list.map(quest => `<button type="button" class="today-quest" data-quest="${quest.id}" aria-pressed="${quest.picked}" ${quest.done || (!quest.picked && chosen >= QUESTS) ? 'disabled' : ''} data-done="${quest.done}">
          <span class="today-tick">${icon(quest.done ? 'check' : questIcons[quest.id] ?? 'spark')}</span><span class="today-text">${quest.text}</span>${quest.picked ? `${meter(quest.have, quest.goal)}<b>${quest.done ? 'Done' : `${quest.have}/${quest.goal}`}</b>` : '<b>Pick</b>'}</button>`).join('')}</div>
      </section>
      <section class="today-journey" style="--faction:${factions[journey.realm].color}"><h3>This week: ${factions[journey.realm].name} expedition <small>Play together. Every ${factions[journey.realm].name} legend anyone plays on this device counts.</small></h3>
        <p>${meter(journey.have, journey.goal)}<b>${journey.done ? 'Complete' : `${journey.have}/${journey.goal}`}</b></p>
        <p class="today-prize">${icon('pack')} ${journey.done ? `You earned ${journey.packs} packs. A new expedition starts next week.` : `Reward: ${journey.packs} packs. Play ${journey.goal} ${factions[journey.realm].name} legends this week.`}</p>
      </section>
      <section class="today-rest" data-resting="${state.wins >= FULL_WINS}"><h3>${state.wins >= FULL_WINS ? 'The legends are resting' : 'Packs today'}</h3>
        <p>${state.wins >= FULL_WINS ? 'You have earned today’s packs. You can keep playing the path, and every win still gives a mark. Full packs come back tomorrow.'
          : `Your next ${FULL_WINS - state.wins} ${FULL_WINS - state.wins === 1 ? 'win' : 'wins'} today each earn a whole pack. After that a win gives one mark.`} Nothing is lost if you miss a day.</p>
      </section>`;
    dialog.querySelector('h2').textContent = back ? 'Welcome back' : 'Today';
  }
  function show(options = {}) {
    const dialog = document.getElementById('todayDialog'); if (!dialog) return;
    dialog.dataset.back = String(Boolean(options.back)); dialog.dataset.gift = String(Boolean(options.gift));
    render();
    if (!dialog.open) dialog.showModal();
  }
  document.addEventListener('click', event => {
    const quest = event.target.closest('[data-quest]');
    if (quest) {
      const id=quest.dataset.quest;
      pick(id); render();
      document.querySelector('#todayDialog [data-quest="'+id+'"]')?.focus({preventScroll:true});
      return;
    }
    if (event.target.closest('[data-today]')) show();
  });

  Animyth.daily = { read, quests, pick, afterMatch, softNext, welcome, expedition, nudge, show, FULL_WINS, dayOf, weekOf };
})();
