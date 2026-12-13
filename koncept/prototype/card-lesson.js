(() => {
  // "Your card wakes": the forty seconds before a new player's first battle. The child's own first card is read
  // one part at a time, each part by doing it: fill the Energy, strike with the Power, take a hit on the Health,
  // then pick the harder hitter of two cards. Every line is spoken; the words on screen are only a support.
  // Nothing here can be failed, and Skip always leaves.
  const Animyth = (globalThis.Animyth ??= {});
  const SEEN = 'animyth.cardLesson.v1', PACKS = 'animyth.packLesson.v1', ELEMENTS = 'animyth.elementLesson.v1', AWAKE = 'animyth.awakenLesson.v1';
  const store = {
    get: key => { try { return (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).getItem(key); } catch { return null; } },
    set: (key, value) => { try { (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).setItem(key, value); } catch {} },
  };
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  // An Energy crystal: a cut shard with nine faces, lit from the upper left, with a spark of light inside.
  const crystalArt = `<svg class="cl-shard" viewBox="0 0 48 64" aria-hidden="true">
      <polygon points="24,2 10,18 18,14" fill="#f2feff"/><polygon points="24,2 18,14 30,14" fill="#c9f6ff"/><polygon points="24,2 30,14 38,18" fill="#7fdcf7"/>
      <polygon points="10,18 18,14 18,50 12,46" fill="#8fe8ff"/><polygon points="18,14 30,14 30,50 18,50" fill="#35bdee"/><polygon points="30,14 38,18 36,46 30,50" fill="#1583bb"/>
      <polygon points="24,62 12,46 18,50" fill="#4bbfe6"/><polygon points="24,62 18,50 30,50" fill="#1b86ba"/><polygon points="24,62 30,50 36,46" fill="#0d5f8c"/>
      <polygon points="24,2 10,18 12,46 24,62 36,46 38,18" fill="none" stroke="#e9fdff" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M18 14v36M30 14v36M10 18l8-4h12l8 4M12 46l6 4h12l6-4" fill="none" stroke="#ffffff" stroke-opacity=".4" stroke-width=".8"/>
      <polygon class="cl-shard-glint" points="20,17 23,17 21,40 19.5,40" fill="#fff" opacity=".85"/>
      <path class="cl-shard-star" d="M14 9l1.200 3.300L18.500 13.500 15.200 14.700 14 18l-1.200-3.300L9.500 13.500l3.300-1.200Z" fill="#fff"/>
    </svg>`;
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const words = {
    meet: ['Your first legend', 'Tap the card'],
    energy: ['Energy · what it costs', 'Tap the crystals'],
    energyDone: ['Full!', 'Now you can play it'],
    power: ['Power · how hard it hits', 'Tap your card to strike'],
    powerDone: ['Wham!', 'Count the hearts'],
    health: ['Health · hits it can take', 'Tap the other card'],
    healthDone: ['Still standing', 'No hearts left means rest'],
    quiz: ['Which hits hardest?', 'Tap it'],
    quizWrong: ['Not quite', 'Look at the swords'],
    quizRight: ['You can read a card!', 'Play one to start a Bond'],
    rarity: ['Rarity · how rare it is', 'Tap each card'],
    rarityDone: ['Rarer is harder to find', ''],
    edition: ['Edition · a stamp', 'Press the stamp'],
    editionDone: ['First Edition', 'You were here from the start'],
    foil: ['Foil · it shines', 'Slide across the card'],
    foilDone: ['Just for show', 'Foil and marks add no Power'],
    ring: ['Elements · a ring', 'Tap yours'],
    beats: ['{mine} beats {theirs}', 'Follow the arrow'],
    edge: ['Beat their element: +1', 'Tap your card'],
    edgeDone: ['Plus one!', 'It can win a clash'],
    ringQuiz: ['What does {mine} beat?', 'Tap it'],
    ringWrong: ['Not quite', 'Follow the arrow'],
    ringRight: ['{mine} beats {theirs}', 'Watch the hearts at each hit'],
    awaken: ['Awakening', 'Press and hold your card'],
    awakenDone: ['Awake! +2 and +2', 'More Power, more Health'],
    awakenFew: ['Only a few each battle', 'Save them for the big moment'],
  };

  // The shared frame of a lesson: backdrop, Skip, spoken lines with their few words, progress dots, the way out.
  // host: lessons shown over an open dialog live inside it, since a modal dialog covers the rest of the page.
  // Each lesson is a list of steps. A step sets itself up from nothing, so Back and Next can land on any of them;
  // when its task is done the lesson moves on by itself after a short beat.
  function frame({ name, title: title0, seen, mark, stage, dots, label, host = document.body, after, names = {}, reset }) {
    const { soundscape } = Animyth;
    const root = document.createElement('section');
    root.className = `card-lesson lesson-${name}`;
    root.setAttribute('aria-label', title0);
    root.innerHTML = `
      <div class="cl-scene" aria-hidden="true">${Array.from({ length: 14 }, (_, at) => `<i style="--x:${(at * 37 + 11) % 100}%;--d:${8 + (at * 5) % 9}s;--w:${2 + at % 3}px;--o:${-(at * 1.7).toFixed(1)}s"></i>`).join('')}</div>
      <button type="button" class="cl-skip">Skip</button>
      ${stage}
      <div class="cl-tray" hidden></div>
      <div class="cl-caption"><img class="cl-guide" src="assets/voices/ani.webp" alt="">
        <div class="cl-words" aria-live="polite"><strong></strong><span></span></div></div>
      <div class="cl-nav"><button type="button" class="cl-prev" aria-label="Previous step">${icon('arrow')}<span>Back</span></button>
        <div class="cl-dots" aria-hidden="true">${'<i></i>'.repeat(dots)}</div>
        <button type="button" class="cl-next" aria-label="Next step"><span>Next</span>${icon('arrow')}</button></div>
      <button type="button" class="cl-go primary" hidden>${label}</button>`;
    host.append(root);
    document.body.classList.add('lesson-open');
    const $ = selector => root.querySelector(selector);
    const title = $('.cl-words strong'), hint = $('.cl-words span');
    const state = { over: false };
    const voice = new Audio(); voice.preload = 'auto';
    const audible = () => soundscape?.on?.() !== false;
    const cue = (file, volume = .7) => { if (!audible() || state.over) return; const sound = new Audio(`assets/audio/${file}.mp3`); sound.volume = volume; sound.play().catch(() => {}); };
    // Says a line and shows its few words. A line that closes a step ("tail") is allowed to finish while the next
    // step is already on screen; that step's own line then follows it.
    let tailing = false, queued = null;
    const speak = file => {
      voice.onended = voice.onerror = () => { tailing = false; if (queued && !state.over) { const next = queued; queued = null; speak(next); } };
      voice.src = `assets/audio/lesson/${file}.mp3`;
      voice.play().catch(() => { tailing = false; });
    };
    const hush = () => { queued = null; tailing = false; voice.pause(); };
    function say(line, file, { tail = false } = {}) {
      const [head, tail2] = words[line].map(text => text.replace(/\{(\w+)\}/g, (_, key) => names[key] ?? ''));
      title.textContent = head; hint.textContent = tail2;
      root.dataset.line = line;
      if (!audible() || state.over) return;
      if (!tail && tailing && !voice.paused && !voice.ended) { queued = file ?? line; return; }
      queued = null; voice.pause(); tailing = tail; speak(file ?? line);
    }
    const tap = (target, signal) => new Promise(resolve => {
      target.classList.add('cl-ask');
      target.addEventListener('click', () => { target.classList.remove('cl-ask'); resolve(); }, { once: true, signal });
    });
    let list = [], at = -1, turn = null, timer = 0;
    const prev = $('.cl-prev'), next = $('.cl-next');
    function go(index, manual = false) {
      if (state.over) return;
      if (index >= list.length) { finish(); return; }
      turn?.abort(); clearTimeout(timer);
      turn = new AbortController();
      const { signal } = turn, item = list[at = Math.max(0, index)];
      if (manual) hush();
      root.classList.remove('cl-won'); $('.cl-go').hidden = true; next.hidden = false;
      root.querySelectorAll('.cl-mask, .cl-tag').forEach(old => old.remove());
      reset?.();
      root.dataset.step = item.id;
      [...root.querySelectorAll('.cl-dots i')].forEach((dot, n) => dot.classList.toggle('on', n <= item.dot));
      prev.disabled = at === 0;
      const mine = at;
      Promise.resolve(item.run(signal, () => state.over || signal.aborted)).then(pause => {
        if (state.over || signal.aborted || mine === list.length - 1) return;
        timer = setTimeout(() => { if (!signal.aborted) go(mine + 1); }, calm() ? 200 : pause ?? 750);
      });
    }
    const start = steps => { list = steps; go(0); };
    prev.addEventListener('click', () => go(at - 1, true));
    next.addEventListener('click', () => go(at + 1, true));
    function finish() {
      if (state.over) return;
      state.over = true;
      turn?.abort(); clearTimeout(timer); hush();
      store.set(seen, '1');
      Animyth.funnel?.mark?.(mark);
      root.classList.add('leaving');
      setTimeout(() => { root.remove(); document.body.classList.remove('lesson-open'); after?.(); }, calm() ? 0 : 420);
    }
    // Focus rings are for the keyboard; a finger or mouse on a card should not draw one.
    root.addEventListener('keydown', event => { if (event.key === 'Tab') root.dataset.keys = '1'; });
    root.addEventListener('pointerdown', () => { delete root.dataset.keys; });
    $('.cl-skip').addEventListener('click', finish);
    $('.cl-go').addEventListener('click', finish);
    const ready = () => { next.hidden = true; $('.cl-go').hidden = false; $('.cl-go').focus({ preventScroll: true }); };
    return { root, $, state, cue, say, start, tap, ready, tray: $('.cl-tray') };
  }

  // Points at one part of a card: a gold ring on it with the rest of the card dimmed, and a name tag outside
  // the card's edge. Called with no part, it clears the pointing.
  const parts = { cost: '.mini-cost', power: '.stat-piece:not(.health)', life: '.stat-piece.health' };
  function point(card, part, label, dim = true) {
    card.querySelectorAll('.cl-mask, .cl-tag').forEach(old => old.remove());
    if (!part) return;
    const box = card.getBoundingClientRect(), at = card.querySelector(parts[part]).getBoundingClientRect();
    const x = ((at.left + at.width / 2 - box.left) / box.width * 100).toFixed(1), y = ((at.top + at.height / 2 - box.top) / box.height * 100).toFixed(1);
    const size = (Math.max(at.width, at.height) / box.width * 100 * 1.18).toFixed(1);
    card.insertAdjacentHTML('beforeend', `<span class="cl-mask${dim ? '' : ' cl-mask-clear'}" aria-hidden="true"><i class="cl-spot" style="left:${x}%;top:${y}%;width:${size}%"></i></span>${
      label ? `<span class="cl-tag cl-tag-${part}" style="--x:${x}%" aria-hidden="true">${label}</span>` : ''}`);
  }

  // The Health plate under a card, and one blow: the attacker lunges, a slash crosses the target, the damage
  // number rises from it and that many hearts break in the plate. The broken sockets stay, so they can be counted.
  // hero is the card on the left, so the lunge knows which way to go.
  function blows(cue, hero) {
    const hearts = (side, count) => { side.querySelector('.cl-hearts').innerHTML = count ? `<em>Health</em>${Array.from({ length: count }, () => `<b>${icon('heart')}</b>`).join('')}` : ''; };
    const lifeOf = card => card.querySelector('.stat-piece.health span');
    async function strike(attacker, targetSide, targetCard, power, off = () => false) {
      attacker.style.setProperty('--lunge', attacker === hero ? 1 : -1);
      attacker.classList.add('cl-lunge');
      await wait(calm() ? 60 : 300);
      if (off()) return;
      cue('clash-light', .8);
      targetCard.classList.add('cl-hit');
      const row = [...targetSide.querySelectorAll('.cl-hearts b:not(.gone)')].slice(-power);
      targetCard.insertAdjacentHTML('beforeend', `<span class="cl-slash" aria-hidden="true"></span><span class="cl-dmg" aria-hidden="true">−${row.length}</span>`);
      const number = lifeOf(targetCard);
      for (const heart of row.reverse()) {
        heart.classList.add('gone');
        number.textContent = Math.max(0, Number(number.textContent) - 1);
        await wait(calm() ? 40 : 200);
        if (off()) return;
      }
      await wait(calm() ? 60 : 380);
      if (off()) return;
      attacker.classList.remove('cl-lunge'); targetCard.classList.remove('cl-hit');
      targetCard.querySelectorAll('.cl-slash, .cl-dmg').forEach(mark => mark.remove());
    }
    // A card that already took a blow in an earlier step: the same broken hearts, without the blow.
    const wound = (side, card, count) => { [...side.querySelectorAll('.cl-hearts b')].slice(-count).forEach(heart => heart.classList.add('gone')); lifeOf(card).textContent = Math.max(0, Number(lifeOf(card).textContent) - count); };
    return { hearts, lifeOf, strike, wound };
  }

  function play(hero, after, { label = 'Into the chamber', host } = {}) {
    const { cards, cardFace } = Animyth;
    if (!cards?.[hero] || !cardFace || document.querySelector('.card-lesson')) { after?.(); return; }
    const mine = cards[hero];
    // The sparring partner survives the strike and cannot knock the hero out; the quiz card clearly hits harder.
    const partner = ['skifer', 'askefroe', 'rillik', 'pebblo', 'pipple', 'ombi']
      .find(id => id !== hero && cards[id] && cards[id].power < mine.life && cards[id].life > mine.power) ?? 'skifer';
    const strong = ['tuffel', 'agerly', 'halowl', 'kazrith'].find(id => id !== hero && cards[id]?.power >= mine.power + 2) ?? 'kazrith';
    const foe = cards[partner];
    const { root, $, cue, say, start, tap, ready, tray } = frame({
      name: 'card', title: 'How to read a card', seen: SEEN, mark: 'card_lesson_done', dots: 4, label, host, after, reset: () => reset(),
      stage: `<div class="cl-stage">
        <div class="cl-side cl-mine">
          <button type="button" class="cl-card cl-hero" aria-label="${mine.name}, your card">${cardFace(hero, { edition: 'first', alive: false })}</button>
          <div class="cl-hearts" aria-hidden="true"></div>
        </div>
        <div class="cl-side cl-foe" hidden>
          <button type="button" class="cl-card cl-rival" aria-label="${foe.name}">${cardFace(partner, { alive: false })}</button>
          <div class="cl-hearts" aria-hidden="true"></div>
        </div>
      </div>`,
    });
    const heroSide = $('.cl-mine'), foeSide = $('.cl-foe'), heroCard = $('.cl-hero'), rivalCard = $('.cl-rival');
    const { hearts, strike, wound } = blows(cue, heroCard);

    function reset() {
      heroCard.innerHTML = cardFace(hero, { edition: 'first', alive: false }); heroCard.className = 'cl-card cl-hero';
      rivalCard.innerHTML = cardFace(partner, { alive: false }); rivalCard.className = 'cl-card cl-rival'; rivalCard.setAttribute('aria-label', foe.name);
      hearts(heroSide, 0); hearts(foeSide, 0);
      foeSide.hidden = true; tray.hidden = true; tray.innerHTML = '';
      root.classList.remove('cl-swap', 'cl-quiz');
      root.querySelectorAll('.cl-orb').forEach(orb => orb.remove());
    }
    start([
      // 1 · Meet the card.
      { id: 'meet', dot: 0, async run(signal) {
        cue('card-land', .6);
        say('meet');
        await tap(heroCard, signal);
        return 120;
      } },
      // 2 · Energy: fill one crystal per point of cost, then the card lights up.
      { id: 'energy', dot: 0, async run(signal, off) {
        point(heroCard, 'cost', 'Energy');
        tray.hidden = false;
        tray.innerHTML = `<em class="cl-tray-label">Your Energy</em>${Array.from({ length: mine.cost }, (_, at) => `<button type="button" class="cl-crystal" aria-label="Energy crystal ${at + 1}">${crystalArt}</button>`).join('')}`;
        say('energy');
        await new Promise(resolve => {
          let paid = 0;
          tray.querySelectorAll('.cl-crystal').forEach(crystal => crystal.addEventListener('click', async () => {
            if (crystal.classList.contains('spent')) return;
            crystal.classList.add('spent');
            cue('card-lift', .7);
            // The crystal's light leaves its socket and flies into the cost on the card.
            const from = crystal.getBoundingClientRect(), to = heroCard.querySelector(parts.cost).getBoundingClientRect(), home = root.getBoundingClientRect();
            const orb = document.createElement('span');
            orb.className = 'cl-orb';
            orb.style.left = `${from.left + from.width / 2 - home.left}px`; orb.style.top = `${from.top + from.height / 2 - home.top}px`;
            root.append(orb);
            const dx = to.left + to.width / 2 - (from.left + from.width / 2), dy = to.top + to.height / 2 - (from.top + from.height / 2);
            orb.animate([{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: `translate(calc(-50% + ${dx * .35}px), calc(-50% + ${dy * .75}px)) scale(1.25)`, offset: .45 },
              { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.5)` }], { duration: 340, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
            await wait(calm() ? 0 : 340);
            orb.remove();
            if (off()) return;
            heroCard.classList.remove('cl-fed'); void heroCard.offsetWidth; heroCard.classList.add('cl-fed');
            paid += 1;
            if (paid === mine.cost) resolve();
          }, { signal }));
        });
        if (off()) return;
        point(heroCard);
        heroCard.classList.add('cl-ready');
        cue('score', .6);
        say('energyDone', 'energy-done', { tail: true });
        return 850;
      } },
      // 3 · Power: strike the sparring partner; the hearts that fly are the Power.
      { id: 'power', dot: 1, async run(signal, off) {
        foeSide.hidden = false;
        hearts(foeSide, foe.life);
        point(heroCard, 'power', 'Power');
        cue('card-land', .6);
        say('power');
        await tap(heroCard, signal);
        await strike(heroCard, foeSide, rivalCard, mine.power, off);
        if (off()) return;
        say('powerDone', 'power-done', { tail: true });
        return 650;
      } },
      // 4 · Health: the partner hits back; the hero keeps at least one heart.
      { id: 'health', dot: 2, async run(signal, off) {
        foeSide.hidden = false;
        hearts(foeSide, foe.life); wound(foeSide, rivalCard, mine.power);
        hearts(heroSide, mine.life);
        point(heroCard, 'life');
        say('health');
        await tap(rivalCard, signal);
        await strike(rivalCard, heroSide, heroCard, foe.power, off);
        if (off()) return;
        say('healthDone', 'health-done', { tail: true });
        return 650;
      } },
      // 5 · One question, no wrong ending: which of two cards hits hardest?
      { id: 'quiz', dot: 3, async run(signal, off) {
        foeSide.hidden = false;
        rivalCard.innerHTML = cardFace(strong, { alive: false });
        rivalCard.setAttribute('aria-label', cards[strong].name);
        root.classList.toggle('cl-swap', Math.random() < .5);
        root.classList.add('cl-quiz');
        await wait(calm() ? 0 : 350);
        if (off()) return;
        point(heroCard, 'power', '', false); point(rivalCard, 'power', '', false);
        cue('card-land', .6);
        say('quiz');
        await new Promise(resolve => {
          heroCard.addEventListener('click', async () => { heroCard.classList.add('cl-no'); say('quizWrong', 'quiz-wrong'); await wait(600); heroCard.classList.remove('cl-no'); }, { signal });
          rivalCard.classList.add('cl-ask'); heroCard.classList.add('cl-ask');
          rivalCard.addEventListener('click', resolve, { once: true, signal });
        });
        if (off()) return;
        rivalCard.classList.remove('cl-ask'); heroCard.classList.remove('cl-ask');
        point(heroCard); point(rivalCard, 'power', 'Hits hardest', false);
        rivalCard.classList.add('cl-yes');
        root.classList.add('cl-won');
        cue('pack-rarity-rare', .7);
        ready();
        say('quizRight', 'quiz-right');
      } },
    ]);
  }

  // "What makes a card special": played once, over the first prize pack. Rarity is four cards to tap, each with
  // its own chime; the edition is a stamp the child presses; foil is a card they slide a finger across.
  function packs(hero, after, { label = 'Back to your packs', host } = {}) {
    const { cards, cardFace, rarities, factions } = Animyth;
    if (!cards?.[hero] || !cardFace || document.querySelector('.card-lesson')) { after?.(); return; }
    const wardens = new Set(['kazrith', 'cindervale', 'aegisaur', 'prismane', 'lunessa', 'bulo']);
    const ids = Object.keys(cards), home = cards[hero].faction;
    // One example of each rarity, from the companion's own realm where there is one.
    const example = rarity => {
      const all = ids.filter(id => cards[id].rarity === rarity && cards[id].art);
      return all.find(id => cards[id].faction === home && !wardens.has(id)) ?? all.find(id => !wardens.has(id)) ?? all[0];
    };
    const tiers = Object.keys(rarities).sort((a, b) => rarities[a].order - rarities[b].order).map(rarity => ({ rarity, id: example(rarity) })).filter(tier => tier.id);
    const { root, $, state, cue, say, start, ready, tray } = frame({
      name: 'packs', title: 'Rarity, edition and shine', seen: PACKS, mark: 'pack_lesson_done', dots: 3, label, host, after, reset: () => reset(),
      stage: `<div class="cl-stage">
        <div class="cl-row">${tiers.map(({ rarity, id }) => `<button type="button" class="cl-card cl-tier" data-rarity="${rarity}" style="--rarity:${rarities[rarity].color}" aria-label="${rarities[rarity].name}">
          ${cardFace(id, { alive: false })}<em>${rarities[rarity].name}</em></button>`).join('')}</div>
        <div class="cl-solo" hidden></div>
      </div>`,
    });
    const row = $('.cl-row'), solo = $('.cl-solo');

    function reset() {
      row.hidden = false; solo.hidden = true; solo.innerHTML = ''; tray.hidden = true; tray.innerHTML = '';
      row.querySelectorAll('.cl-tier').forEach(tier => tier.classList.remove('cl-ask', 'cl-heard', 'cl-chime'));
    }
    start([
      // 1 · Rarity: tap all four, each answers with its own chime.
      { id: 'rarity', dot: 0, async run(signal, off) {
        say('rarity', 'pack-rarity');
        await new Promise(resolve => {
          let heard = 0;
          row.querySelectorAll('.cl-tier').forEach(tier => {
            tier.classList.add('cl-ask');
            tier.addEventListener('click', () => {
              cue(`pack-rarity-${tier.dataset.rarity}`, .75);
              tier.classList.remove('cl-chime'); void tier.offsetWidth; tier.classList.add('cl-chime');
              if (tier.classList.contains('cl-heard')) return;
              tier.classList.remove('cl-ask'); tier.classList.add('cl-heard');
              heard += 1;
              if (heard === tiers.length) resolve();
            }, { signal });
          });
        });
        if (off()) return;
        say('rarityDone', 'pack-rarity-done', { tail: true });
        return 800;
      } },
      // 2 · Edition: the child presses the stamp into their own card.
      { id: 'edition', dot: 1, async run(signal, off) {
        row.hidden = true; solo.hidden = false;
        solo.innerHTML = `<div class="cl-card cl-hero">${cardFace(hero, { alive: false })}</div>`;
        tray.hidden = false;
        tray.innerHTML = '<button type="button" class="cl-stamp cl-ask" aria-label="Press the First Edition stamp"><b>1</b><i>st</i></button>';
        cue('card-land', .6);
        say('edition', 'pack-edition');
        await new Promise(resolve => tray.querySelector('.cl-stamp').addEventListener('click', resolve, { once: true, signal }));
        if (off()) return;
        tray.querySelector('.cl-stamp').classList.remove('cl-ask');
        tray.querySelector('.cl-stamp').classList.add('cl-pressed');
        await wait(calm() ? 0 : 320);
        if (off()) return;
        solo.innerHTML = `<div class="cl-card cl-hero cl-stamped">${cardFace(hero, { edition: 'first', alive: false })}</div>`;
        tray.hidden = true;
        cue('clash-light', .7);
        say('editionDone', 'pack-edition-done', { tail: true });
        return 900;
      } },
      // 3 · Foil: slide across the card and the light follows the finger.
      { id: 'foil', dot: 2, async run(signal, off) {
        row.hidden = true; solo.hidden = false;
        solo.innerHTML = `<button type="button" class="cl-card cl-hero cl-shine cl-ask" aria-label="${cards[hero].name}, foil. Slide across it">${cardFace(hero, { finish: 'foil', edition: 'first', alive: false, tilt: true })}</button>`;
        const shiny = solo.querySelector('.cl-shine'), face = shiny.querySelector('.grand-card');
        cue('pack-turn', .6);
        say('foil', 'pack-foil');
        await new Promise(resolve => {
          let travelled = 0, last = null, done = false;
          const lean = (x, y) => { face.style.setProperty('--tilt-x', x.toFixed(3)); face.style.setProperty('--tilt-y', y.toFixed(3)); };
          const enough = () => { if (done) return; done = true; shiny.classList.remove('cl-ask'); resolve(); };
          shiny.addEventListener('pointermove', event => {
            const box = shiny.getBoundingClientRect();
            lean(Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width - .5) * 2.2)), Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height - .5) * 2.2)));
            shiny.classList.add('cl-held');
            if (last) travelled += Math.hypot(event.clientX - last.x, event.clientY - last.y);
            last = { x: event.clientX, y: event.clientY };
            if (travelled > box.width * 1.4) enough();
          });
          shiny.addEventListener('pointerleave', () => { last = null; });
          // Keyboard and switch users: pressing the card sweeps the light across by itself.
          shiny.addEventListener('click', async () => {
            if (travelled > 12) return;
            for (let at = -1; at <= 1.01 && !off(); at += .1) { lean(at, -at * .4); await wait(40); }
            enough();
          });
        });
        if (off()) return;
        cue('pack-rarity-rare', .6);
        root.classList.add('cl-won');
        ready();
        say('foilDone', 'pack-foil-done');
      } },
    ]);
  }

  // "The ring of elements": before the first battle on all three lanes. The six elements stand in their ring with
  // the arrows between them; the child finds their own, sees the +1 land on the sword, and answers one question.
  function elements(hero, after, { label = 'Into the chamber', host } = {}) {
    const { cards, cardFace, factions } = Animyth;
    if (!cards?.[hero] || !cardFace || document.querySelector('.card-lesson')) { after?.(); return; }
    const mine = cards[hero], home = mine.faction, prey = factions[home].beats;
    const ring = [home]; while (ring.length < Object.keys(factions).length && factions[ring.at(-1)].beats !== home) ring.push(factions[ring.at(-1)].beats);
    const hunter = ring.at(-1);
    // The sparring card is a small legend of the element the hero beats, tough enough to survive the blow.
    const ids = Object.keys(cards).filter(id => cards[id].faction === prey && cards[id].art);
    const partner = ids.find(id => cards[id].rarity === 'common' && cards[id].life > mine.power + 1) ?? ids.find(id => cards[id].life > mine.power + 1) ?? ids[0];
    const foe = cards[partner];
    const spot = index => { const angle = (index / ring.length) * Math.PI * 2 - Math.PI / 2; return [50 + Math.cos(angle) * 39, 50 + Math.sin(angle) * 39]; };
    const arrows = ring.map((id, index) => {
      const [x1, y1] = spot(index), [x2, y2] = spot((index + 1) % ring.length);
      const dx = x2 - x1, dy = y2 - y1, length = Math.hypot(dx, dy), ux = dx / length, uy = dy / length;
      return `<line data-from="${id}" x1="${(x1 + ux * 13).toFixed(1)}" y1="${(y1 + uy * 13).toFixed(1)}" x2="${(x2 - ux * 14.5).toFixed(1)}" y2="${(y2 - uy * 14.5).toFixed(1)}" marker-end="url(#clArrow)"/>`;
    }).join('');
    const { root, $, cue, say, start, tap, ready } = frame({
      name: 'elements', title: 'The ring of elements', seen: ELEMENTS, mark: 'element_lesson_done', dots: 3, label, host, after, reset: () => reset(),
      names: { mine: factions[home].name, theirs: factions[prey].name },
      stage: `<div class="cl-stage">
        <div class="cl-ring">
          <svg viewBox="0 0 100 100" aria-hidden="true"><defs><marker id="clArrow" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="context-stroke"/></marker></defs>${arrows}</svg>
          ${ring.map((id, index) => { const [x, y] = spot(index); return `<button type="button" class="cl-element" data-element="${id}" style="--faction:${factions[id].color};left:${x.toFixed(1)}%;top:${y.toFixed(1)}%" aria-label="${factions[id].name}">${icon(factions[id].mark)}<em>${factions[id].name}</em></button>`; }).join('')}
        </div>
        <div class="cl-duel" hidden>
          <div class="cl-side cl-mine"><button type="button" class="cl-card cl-hero" aria-label="${mine.name}, your card">${cardFace(hero, { edition: 'first', alive: false })}</button>
            <div class="cl-hearts" aria-hidden="true"></div></div>
          <div class="cl-side cl-foe"><div class="cl-card cl-rival">${cardFace(partner, { alive: false })}</div>
            <div class="cl-hearts" aria-hidden="true"></div></div>
        </div>
      </div>`,
    });
    const circle = $('.cl-ring'), duel = $('.cl-duel'), node = id => circle.querySelector(`[data-element="${id}"]`);
    const heroCard = $('.cl-hero'), rivalCard = $('.cl-rival');
    const { hearts, strike } = blows(cue, heroCard);

    function reset() {
      circle.hidden = false; duel.hidden = true; circle.classList.remove('cl-asking');
      circle.querySelectorAll('.cl-element').forEach(each => each.classList.remove('cl-prey', 'cl-ask', 'cl-choice', 'cl-no', 'cl-mine-element'));
      circle.querySelectorAll('line.lit').forEach(each => each.classList.remove('lit'));
      heroCard.innerHTML = cardFace(hero, { edition: 'first', alive: false }); heroCard.className = 'cl-card cl-hero';
      rivalCard.innerHTML = cardFace(partner, { alive: false }); rivalCard.className = 'cl-card cl-rival';
      hearts($('.cl-foe'), 0);
      node(home).classList.add('cl-mine-element');
    }
    start([
      // 1 · Find your own element; its arrow then lights up toward the one it beats.
      { id: 'ring', dot: 0, async run(signal) {
        say('ring', 'el-ring');
        await tap(node(home), signal);
        cue('card-lift', .7);
        circle.querySelector(`line[data-from="${home}"]`).classList.add('lit');
        node(prey).classList.add('cl-prey');
        say('beats', 'el-beats', { tail: true });
        return 1300;
      } },
      // 2 · The +1 lands on the sword, and one more heart flies than the card's own Power.
      { id: 'edge', dot: 1, async run(signal, off) {
        circle.hidden = true; duel.hidden = false;
        hearts($('.cl-foe'), foe.life);
        cue('card-land', .6);
        say('edge', 'el-edge');
        await wait(calm() ? 0 : 300);
        if (off()) return;
        point(heroCard, 'power', 'Power');
        await tap(heroCard, signal);
        point(heroCard);
        const sword = heroCard.querySelector('.stat-piece:not(.health)');
        sword.insertAdjacentHTML('beforeend', '<span class="cl-plus">+1</span>');
        cue('score', .6);
        await wait(calm() ? 100 : 520);
        if (off()) return;
        sword.lastElementChild.remove();
        sword.lastChild.textContent = mine.power + 1;
        sword.classList.add('cl-raised');
        await strike(heroCard, $('.cl-foe'), rivalCard, mine.power + 1, off);
        if (off()) return;
        say('edgeDone', 'el-edge-done', { tail: true });
        return 650;
      } },
      // 3 · One question on the ring, with the arrows still there to follow.
      { id: 'ringQuiz', dot: 2, async run(signal, off) {
        circle.classList.add('cl-asking');
        say('ringQuiz', 'el-quiz');
        await new Promise(resolve => {
          for (const id of [prey, hunter]) node(id).classList.add('cl-ask', 'cl-choice');
          node(hunter).addEventListener('click', async () => { node(hunter).classList.add('cl-no'); circle.querySelector(`line[data-from="${home}"]`).classList.add('lit'); say('ringWrong', 'el-wrong'); await wait(600); node(hunter).classList.remove('cl-no'); }, { signal });
          node(prey).addEventListener('click', resolve, { once: true, signal });
        });
        if (off()) return;
        for (const id of [prey, hunter]) node(id).classList.remove('cl-ask');
        node(prey).classList.add('cl-prey');
        circle.querySelector(`line[data-from="${home}"]`).classList.add('lit');
        root.classList.add('cl-won');
        cue('pack-rarity-rare', .7);
        ready();
        say('ringRight', 'el-right');
      } },
    ]);
  }

  // "Awakening": before the first battle that has it. The child presses and holds their own card until it wakes,
  // watches +2 land on Power and Health, and hears that there are only a few each battle.
  function awakening(hero, after, { label = 'Into the chamber', host, wakes = 2 } = {}) {
    const { cards, cardFace } = Animyth;
    if (!cards?.[hero] || !cardFace || document.querySelector('.card-lesson')) { after?.(); return; }
    const mine = cards[hero], bonus = Animyth.battle?.awakenBonus ?? 2;
    const { root, $, cue, say, start, ready, tray } = frame({
      name: 'awaken', title: 'Awakening', seen: AWAKE, mark: 'awaken_lesson_done', dots: 2, label, host, after, reset: () => reset(),
      stage: `<div class="cl-stage"><div class="cl-side cl-mine">
        <button type="button" class="cl-card cl-hero cl-asleep cl-ask" aria-label="${mine.name}. Press and hold to awaken"></button>
      </div></div>`,
    });
    const heroCard = $('.cl-hero');

    const face = () => `${cardFace(hero, { edition: 'first', alive: false })}<span class="cl-charge" aria-hidden="true"></span>${Animyth.holdRing?.() ?? ''}`;
    const pieces = () => [[heroCard.querySelector('.stat-piece:not(.health)'), mine.power + bonus], [heroCard.querySelector('.stat-piece.health'), mine.life + bonus]];
    const raise = (piece, value) => { (piece.querySelector('span') ?? piece.lastChild).textContent = value; piece.classList.add('cl-raised'); };
    function reset() {
      heroCard.innerHTML = face(); heroCard.className = 'cl-card cl-hero cl-asleep cl-ask'; heroCard.style.setProperty('--faction', '#ffd98a'); heroCard.style.removeProperty('--charge');
      tray.hidden = true; tray.innerHTML = '';
    }
    start([
      { id: 'awaken', dot: 0, async run(signal, off) {
        say('awaken', 'aw-intro');
        await new Promise(resolve => {
          const HOLD = calm() ? 200 : 1000, chip = words => { const label = heroCard.querySelector('.hold-chip'); if (label) label.lastElementChild.textContent = words ?? label.dataset.idle; };
          let began = 0, frame = 0, held = false, hum = null;
          const done = () => { held = false; hum?.pause(); heroCard.classList.remove('cl-charging', 'cl-ask'); resolve(); };
          const stop = () => { if (!held) return; held = false; cancelAnimationFrame(frame); hum?.pause(); heroCard.classList.remove('cl-charging'); heroCard.style.removeProperty('--charge'); heroCard.classList.remove('too-soon'); void heroCard.offsetWidth; heroCard.classList.add('too-soon'); chip('Hold longer!'); };
          const charge = now => { if (!held || off()) return; const amount = Math.min(1, (now - began) / HOLD); heroCard.style.setProperty('--charge', amount.toFixed(3)); if (amount >= 1) done(); else frame = requestAnimationFrame(charge); };
          heroCard.addEventListener('pointerdown', event => {
            held = true; began = performance.now(); heroCard.classList.remove('too-soon'); heroCard.classList.add('cl-charging'); chip('Waking…');
            if (Animyth.soundscape?.on?.() !== false) { hum = new Audio('assets/audio/pack-charge.mp3'); hum.volume = .6; hum.play().catch(() => {}); }
            heroCard.setPointerCapture?.(event.pointerId);
            frame = requestAnimationFrame(charge);
          }, { signal });
          for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) heroCard.addEventListener(type, stop, { signal });
          heroCard.addEventListener('contextmenu', event => event.preventDefault(), { signal });
          // Keyboard and switch users press once.
          heroCard.addEventListener('click', event => { if (event.detail === 0) done(); }, { signal });
          signal.addEventListener('abort', () => { held = false; hum?.pause(); });
        });
        if (off()) return;
        heroCard.classList.remove('cl-asleep', 'too-soon');
        heroCard.classList.add('cl-awake');
        root.classList.add('cl-won');
        cue('awaken', .8);
        for (const [piece, value] of pieces()) {
          piece.insertAdjacentHTML('beforeend', `<span class="cl-plus">+${bonus}</span>`);
          await wait(calm() ? 80 : 420);
          if (off()) return;
          piece.lastElementChild.remove();
          raise(piece, value);
        }
        say('awakenDone', 'aw-done', { tail: true });
        return 850;
      } },
      // The sparks: one is spent, the rest wait.
      { id: 'awakenFew', dot: 1, async run() {
        heroCard.classList.remove('cl-asleep', 'cl-ask'); heroCard.classList.add('cl-awake');
        root.classList.add('cl-won');
        for (const [piece, value] of pieces()) raise(piece, value);
        tray.hidden = false;
        tray.innerHTML = Array.from({ length: Math.max(2, wakes) }, (_, at) => `<span class="cl-spark${at === 0 ? ' spent' : ''}">${icon('awaken')}</span>`).join('');
        ready();
        say('awakenFew', 'aw-few');
      } },
    ]);
  }

  Animyth.cardLesson = { play, packs, elements, awakening, elementsSeen: () => store.get(ELEMENTS) === '1', awakeningSeen: () => store.get(AWAKE) === '1', seen: () => store.get(SEEN) === '1', packsSeen: () => store.get(PACKS) === '1' };
})();
