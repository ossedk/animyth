(() => {
  // "Your card wakes": the forty seconds before a new player's first battle. The child's own first card is read
  // one part at a time, each part by doing it: fill the Energy, strike with the Power, take a hit on the Health,
  // then pick the harder hitter of two cards. Every line is spoken; the words on screen are only a support.
  // Nothing here can be failed, and Skip always leaves.
  const Animyth = (globalThis.Animyth ??= {});
  const SEEN = 'animyth.cardLesson.v1', PACKS = 'animyth.packLesson.v1';
  const store = {
    get: key => { try { return localStorage.getItem(key); } catch { return null; } },
    set: (key, value) => { try { localStorage.setItem(key, value); } catch {} },
  };
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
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
    quizRight: ['You can read a card!', ''],
    rarity: ['Rarity · how rare it is', 'Tap each card'],
    rarityDone: ['Rarer is harder to find', ''],
    edition: ['Edition · a stamp', 'Press the stamp'],
    editionDone: ['First Edition', 'You were here from the start'],
    foil: ['Foil · it shines', 'Slide across the card'],
    foilDone: ['Just for show', 'Shiny cards hit the same'],
  };

  // The shared frame of a lesson: backdrop, Skip, spoken lines with their few words, progress dots, the way out.
  // host: lessons shown over an open dialog live inside it, since a modal dialog covers the rest of the page.
  function frame({ name, seen, mark, stage, dots, label, host = document.body, after }) {
    const { soundscape } = Animyth;
    const root = document.createElement('section');
    root.className = `card-lesson lesson-${name}`;
    root.setAttribute('aria-label', name === 'card' ? 'How to read a card' : 'Rarity, edition and shine');
    root.innerHTML = `
      <button type="button" class="cl-skip">Skip</button>
      ${stage}
      <div class="cl-tray" hidden></div>
      <div class="cl-words" aria-live="polite"><strong></strong><span></span></div>
      <div class="cl-dots" aria-hidden="true">${'<i></i>'.repeat(dots)}</div>
      <button type="button" class="cl-go primary" hidden>${label}</button>`;
    host.append(root);
    document.body.classList.add('lesson-open');
    const $ = selector => root.querySelector(selector);
    const title = $('.cl-words strong'), hint = $('.cl-words span');
    const state = { over: false };
    const voice = new Audio(); voice.preload = 'auto';
    const audible = () => soundscape?.on?.() !== false;
    const cue = (file, volume = .7) => { if (!audible() || state.over) return; const sound = new Audio(`assets/audio/${file}.mp3`); sound.volume = volume; sound.play().catch(() => {}); };
    // Says a line and shows its few words. Resolves when the voice has finished (or after a fair reading time).
    function say(line, file) {
      const [head, tail] = words[line];
      title.textContent = head; hint.textContent = tail;
      root.dataset.line = line;
      voice.pause();
      const reading = wait(1500 + (head.length + tail.length) * 45);
      if (!audible() || state.over) return reading;
      return new Promise(resolve => {
        const done = () => { voice.onended = voice.onerror = null; resolve(); };
        voice.onended = voice.onerror = done;
        voice.src = `assets/audio/lesson/${file ?? line}.mp3`;
        voice.play().catch(done);
        setTimeout(done, 12000);
      });
    }
    const step = (id, index) => { root.dataset.step = id; [...root.querySelectorAll('.cl-dots i')].forEach((dot, at) => dot.classList.toggle('on', at <= index)); };
    const tap = target => new Promise(resolve => {
      target.classList.add('cl-ask');
      target.addEventListener('click', function once() { target.removeEventListener('click', once); target.classList.remove('cl-ask'); resolve(); });
    });
    function finish() {
      if (state.over) return;
      state.over = true;
      voice.pause();
      store.set(seen, '1');
      Animyth.funnel?.mark?.(mark);
      root.classList.add('leaving');
      setTimeout(() => { root.remove(); document.body.classList.remove('lesson-open'); after?.(); }, calm() ? 0 : 420);
    }
    $('.cl-skip').addEventListener('click', finish);
    $('.cl-go').addEventListener('click', finish);
    const ready = () => { $('.cl-go').hidden = false; $('.cl-go').focus({ preventScroll: true }); };
    return { root, $, state, cue, say, step, tap, ready, tray: $('.cl-tray') };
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
    const { root, $, state, cue, say, step, tap, ready, tray } = frame({
      name: 'card', seen: SEEN, mark: 'card_lesson_done', dots: 4, label, host, after,
      stage: `<div class="cl-stage">
        <div class="cl-side cl-mine">
          <div class="cl-hearts" aria-hidden="true"></div>
          <button type="button" class="cl-card cl-hero" aria-label="${mine.name}, your card">${cardFace(hero, { edition: 'first', alive: false })}</button>
        </div>
        <div class="cl-side cl-foe" hidden>
          <div class="cl-hearts" aria-hidden="true"></div>
          <button type="button" class="cl-card cl-rival" aria-label="${foe.name}">${cardFace(partner, { alive: false })}</button>
        </div>
      </div>`,
    });
    const heroSide = $('.cl-mine'), foeSide = $('.cl-foe'), heroCard = $('.cl-hero'), rivalCard = $('.cl-rival');
    const hearts = (side, count) => { side.querySelector('.cl-hearts').innerHTML = Array.from({ length: count }, () => `<b>${icon('heart')}</b>`).join(''); };
    const lifeOf = card => card.querySelector('.stat-piece.health span');
    // One blow: the attacker lunges, the target shakes, and as many hearts as the attacker's Power fly off.
    async function strike(attacker, targetSide, targetCard, power) {
      const toward = attacker === heroCard ? 1 : -1;
      attacker.style.setProperty('--lunge', toward);
      attacker.classList.add('cl-lunge');
      await wait(calm() ? 60 : 300);
      cue('clash-light', .8);
      targetCard.classList.add('cl-hit');
      const row = [...targetSide.querySelectorAll('.cl-hearts b:not(.gone)')].slice(-power);
      const number = lifeOf(targetCard);
      for (const heart of row.reverse()) {
        heart.classList.add('gone');
        number.textContent = Math.max(0, Number(number.textContent) - 1);
        await wait(calm() ? 40 : 230);
      }
      await wait(350);
      attacker.classList.remove('cl-lunge'); targetCard.classList.remove('cl-hit');
    }

    (async () => {
      // 1 · Meet the card.
      step('meet', 0);
      cue('card-land', .6);
      say('meet');
      await tap(heroCard);
      if (state.over) return;

      // 2 · Energy: fill one crystal per point of cost, then the card lights up.
      step('energy', 0);
      heroCard.dataset.point = 'cost';
      tray.hidden = false;
      tray.innerHTML = Array.from({ length: mine.cost }, (_, at) => `<button type="button" class="cl-crystal" aria-label="Energy crystal ${at + 1}">${icon('bolt')}</button>`).join('');
      say('energy');
      await new Promise(resolve => {
        let filled = 0;
        tray.querySelectorAll('.cl-crystal').forEach(crystal => crystal.addEventListener('click', () => {
          if (crystal.classList.contains('full')) return;
          crystal.classList.add('full'); filled += 1;
          cue('card-lift', .7);
          if (filled === mine.cost) resolve();
        }));
      });
      if (state.over) return;
      heroCard.classList.add('cl-ready');
      cue('score', .6);
      await say('energyDone', 'energy-done');
      if (state.over) return;
      tray.hidden = true; heroCard.classList.remove('cl-ready');

      // 3 · Power: strike the sparring partner; the hearts that fly are the Power.
      step('power', 1);
      heroCard.dataset.point = 'power';
      foeSide.hidden = false;
      hearts(foeSide, foe.life);
      cue('card-land', .6);
      say('power');
      await tap(heroCard);
      if (state.over) return;
      await strike(heroCard, foeSide, rivalCard, mine.power);
      await say('powerDone', 'power-done');
      if (state.over) return;

      // 4 · Health: the partner hits back; the hero keeps at least one heart.
      step('health', 2);
      heroCard.dataset.point = 'life';
      hearts(heroSide, mine.life);
      say('health');
      await tap(rivalCard);
      if (state.over) return;
      await strike(rivalCard, heroSide, heroCard, foe.power);
      await say('healthDone', 'health-done');
      if (state.over) return;

      // 5 · One question, no wrong ending: which of two cards hits hardest?
      step('quiz', 3);
      delete heroCard.dataset.point;
      heroSide.querySelector('.cl-hearts').innerHTML = ''; foeSide.querySelector('.cl-hearts').innerHTML = '';
      lifeOf(heroCard).textContent = mine.life;
      rivalCard.innerHTML = cardFace(strong, { alive: false });
      rivalCard.setAttribute('aria-label', cards[strong].name);
      root.classList.toggle('cl-swap', Math.random() < .5);
      root.classList.add('cl-quiz');
      cue('card-land', .6);
      say('quiz');
      await new Promise(resolve => {
        const wrong = async () => { heroCard.classList.add('cl-no'); say('quizWrong', 'quiz-wrong'); await wait(600); heroCard.classList.remove('cl-no'); };
        heroCard.addEventListener('click', wrong);
        rivalCard.classList.add('cl-ask'); heroCard.classList.add('cl-ask');
        rivalCard.addEventListener('click', function right() { rivalCard.removeEventListener('click', right); heroCard.removeEventListener('click', wrong); resolve(); });
      });
      if (state.over) return;
      rivalCard.classList.remove('cl-ask'); heroCard.classList.remove('cl-ask');
      rivalCard.classList.add('cl-yes');
      root.classList.add('cl-won');
      cue('pack-rarity-rare', .7);
      ready();
      say('quizRight', 'quiz-right');
    })();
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
    const { root, $, state, cue, say, step, ready, tray } = frame({
      name: 'packs', seen: PACKS, mark: 'pack_lesson_done', dots: 3, label, host, after,
      stage: `<div class="cl-stage">
        <div class="cl-row">${tiers.map(({ rarity, id }) => `<button type="button" class="cl-card cl-tier" data-rarity="${rarity}" style="--rarity:${rarities[rarity].color}" aria-label="${rarities[rarity].name}">
          ${cardFace(id, { alive: false })}<em>${rarities[rarity].name}</em></button>`).join('')}</div>
        <div class="cl-solo" hidden></div>
      </div>`,
    });
    const row = $('.cl-row'), solo = $('.cl-solo');

    (async () => {
      // 1 · Rarity: tap all four, each answers with its own chime.
      step('rarity', 0);
      say('rarity', 'pack-rarity');
      await new Promise(resolve => {
        let heard = 0;
        row.querySelectorAll('.cl-tier').forEach(tier => {
          tier.classList.add('cl-ask');
          tier.addEventListener('click', () => {
            cue(`pack-rarity-${tier.dataset.rarity}`, .75);
            tier.classList.remove('cl-ring'); void tier.offsetWidth; tier.classList.add('cl-ring');
            if (tier.classList.contains('cl-heard')) return;
            tier.classList.remove('cl-ask'); tier.classList.add('cl-heard');
            heard += 1;
            if (heard === tiers.length) resolve();
          });
        });
      });
      if (state.over) return;
      await wait(500);
      await say('rarityDone', 'pack-rarity-done');
      if (state.over) return;

      // 2 · Edition: the child presses the stamp into their own card.
      step('edition', 1);
      row.hidden = true; solo.hidden = false;
      solo.innerHTML = `<div class="cl-card cl-hero">${cardFace(hero, { alive: false })}</div>`;
      tray.hidden = false;
      tray.innerHTML = '<button type="button" class="cl-stamp cl-ask" aria-label="Press the First Edition stamp"><b>1</b><i>st</i></button>';
      cue('card-land', .6);
      say('edition', 'pack-edition');
      await new Promise(resolve => tray.querySelector('.cl-stamp').addEventListener('click', resolve, { once: true }));
      if (state.over) return;
      tray.querySelector('.cl-stamp').classList.remove('cl-ask');
      tray.querySelector('.cl-stamp').classList.add('cl-pressed');
      await wait(calm() ? 0 : 320);
      solo.innerHTML = `<div class="cl-card cl-hero cl-stamped">${cardFace(hero, { edition: 'first', alive: false })}</div>`;
      tray.hidden = true;
      cue('clash-light', .7);
      await say('editionDone', 'pack-edition-done');
      if (state.over) return;

      // 3 · Foil: slide across the card and the light follows the finger.
      step('foil', 2);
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
          for (let at = -1; at <= 1.01 && !state.over; at += .1) { lean(at, -at * .4); await wait(40); }
          enough();
        });
      });
      if (state.over) return;
      cue('pack-rarity-rare', .6);
      root.classList.add('cl-won');
      ready();
      say('foilDone', 'pack-foil-done');
    })();
  }

  Animyth.cardLesson = { play, packs, seen: () => store.get(SEEN) === '1', packsSeen: () => store.get(PACKS) === '1' };
})();
