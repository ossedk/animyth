(() => {
  // "Your card wakes": the forty seconds before a new player's first battle. The child's own first card is read
  // one part at a time, each part by doing it: fill the Energy, strike with the Power, take a hit on the Health,
  // then pick the harder hitter of two cards. Every line is spoken; the words on screen are only a support.
  // Nothing here can be failed, and Skip always leaves.
  const Animyth = (globalThis.Animyth ??= {});
  const SEEN = 'animyth.cardLesson.v1';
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
  };

  function play(hero, after, { label = 'Into the chamber' } = {}) {
    const { cards, cardFace, soundscape } = Animyth;
    if (!cards?.[hero] || !cardFace || document.querySelector('.card-lesson')) { after?.(); return; }
    const mine = cards[hero];
    // The sparring partner survives the strike and cannot knock the hero out; the quiz card clearly hits harder.
    const partner = ['skifer', 'askefroe', 'rillik', 'pebblo', 'pipple', 'ombi']
      .find(id => id !== hero && cards[id] && cards[id].power < mine.life && cards[id].life > mine.power) ?? 'skifer';
    const strong = ['tuffel', 'agerly', 'halowl', 'kazrith'].find(id => id !== hero && cards[id]?.power >= mine.power + 2) ?? 'kazrith';
    const foe = cards[partner];

    const root = document.createElement('section');
    root.className = 'card-lesson';
    root.setAttribute('aria-label', 'How to read a card');
    root.innerHTML = `
      <button type="button" class="cl-skip">Skip</button>
      <div class="cl-stage">
        <div class="cl-side cl-mine">
          <div class="cl-hearts" aria-hidden="true"></div>
          <button type="button" class="cl-card cl-hero" aria-label="${mine.name}, your card">${cardFace(hero, { edition: 'first', alive: false })}</button>
        </div>
        <div class="cl-side cl-foe" hidden>
          <div class="cl-hearts" aria-hidden="true"></div>
          <button type="button" class="cl-card cl-rival" aria-label="${foe.name}">${cardFace(partner, { alive: false })}</button>
        </div>
      </div>
      <div class="cl-tray" hidden></div>
      <div class="cl-words" aria-live="polite"><strong></strong><span></span></div>
      <div class="cl-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <button type="button" class="cl-go primary" hidden>${label}</button>`;
    document.body.append(root);
    document.body.classList.add('lesson-open');

    const $ = selector => root.querySelector(selector);
    const heroSide = $('.cl-mine'), foeSide = $('.cl-foe'), heroCard = $('.cl-hero'), rivalCard = $('.cl-rival');
    const tray = $('.cl-tray'), title = $('.cl-words strong'), hint = $('.cl-words span');
    let over = false;
    const voice = new Audio(); voice.preload = 'auto';
    const audible = () => soundscape?.on?.() !== false;
    const cue = (name, volume = .7) => { if (!audible() || over) return; const sound = new Audio(`assets/audio/${name}.mp3`); sound.volume = volume; sound.play().catch(() => {}); };

    // Says a line and shows its few words. Resolves when the voice has finished (or after a fair reading time).
    function say(name, file) {
      const [head, tail] = words[name];
      title.textContent = head; hint.textContent = tail;
      root.dataset.line = name;
      voice.pause();
      const reading = wait(1500 + (head.length + tail.length) * 45);
      if (!audible() || over) return reading;
      return new Promise(resolve => {
        const done = () => { voice.onended = voice.onerror = null; resolve(); };
        voice.onended = voice.onerror = done;
        voice.src = `assets/audio/lesson/${file ?? name}.mp3`;
        voice.play().catch(done);
        setTimeout(done, 9000);
      });
    }
    const step = (name, index) => { root.dataset.step = name; [...root.querySelectorAll('.cl-dots i')].forEach((dot, at) => dot.classList.toggle('on', at <= index)); };
    const tap = target => new Promise(resolve => {
      target.classList.add('cl-ask');
      target.addEventListener('click', function once() { target.removeEventListener('click', once); target.classList.remove('cl-ask'); resolve(); });
    });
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

    function finish() {
      if (over) return;
      over = true;
      voice.pause();
      store.set(SEEN, '1');
      Animyth.funnel?.mark?.('card_lesson_done');
      root.classList.add('leaving');
      setTimeout(() => { root.remove(); document.body.classList.remove('lesson-open'); after?.(); }, calm() ? 0 : 420);
    }
    $('.cl-skip').addEventListener('click', finish);
    $('.cl-go').addEventListener('click', finish);

    (async () => {
      // 1 · Meet the card.
      step('meet', 0);
      cue('card-land', .6);
      say('meet');
      await tap(heroCard);
      if (over) return;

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
      if (over) return;
      heroCard.classList.add('cl-ready');
      cue('score', .6);
      await say('energyDone', 'energy-done');
      if (over) return;
      tray.hidden = true; heroCard.classList.remove('cl-ready');

      // 3 · Power: strike the sparring partner; the hearts that fly are the Power.
      step('power', 1);
      heroCard.dataset.point = 'power';
      foeSide.hidden = false;
      hearts(foeSide, foe.life);
      cue('card-land', .6);
      say('power');
      await tap(heroCard);
      if (over) return;
      await strike(heroCard, foeSide, rivalCard, mine.power);
      await say('powerDone', 'power-done');
      if (over) return;

      // 4 · Health: the partner hits back; the hero keeps at least one heart.
      step('health', 2);
      heroCard.dataset.point = 'life';
      hearts(heroSide, mine.life);
      say('health');
      await tap(rivalCard);
      if (over) return;
      await strike(rivalCard, heroSide, heroCard, foe.power);
      await say('healthDone', 'health-done');
      if (over) return;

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
      if (over) return;
      rivalCard.classList.remove('cl-ask'); heroCard.classList.remove('cl-ask');
      rivalCard.classList.add('cl-yes');
      root.classList.add('cl-won');
      cue('pack-rarity-rare', .7);
      $('.cl-go').hidden = false;
      $('.cl-go').focus({ preventScroll: true });
      say('quizRight', 'quiz-right');
    })();
  }

  Animyth.cardLesson = { play, seen: () => store.get(SEEN) === '1' };
})();
