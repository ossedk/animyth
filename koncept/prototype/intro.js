// First visit: the opening of the game. A title card, a four-shot film with music and a narrator, then the film
// hands over to the player: they hold a sleeping card until it wakes, and create their own Awakener.
// Always skippable. With reduced motion the film is shown as still pictures.
(() => {
  const SEEN = 'animyth.intro.v1', PAL = 'animyth.companion.v1';
  const A = window.Animyth, { cards, factions } = A;
  const shots = [
    ['whole', 'Kalyra was whole, and every legend was awake.'],
    ['shatter', 'Then the Hollow came, and the world broke apart.'],
    ['asleep', 'Its legends fell asleep inside cards.'],
    ['found', 'Until someone found them.'],
  ];
  const starters = [['ombi', 'A brave little flame'], ['mossum', 'A patient forest guard'], ['rillik', 'A quick river friend']];
  const HOLD = 1000;
  const store = { get(key) { try { return localStorage.getItem(key); } catch { return null; } }, set(key, value) { try { localStorage.setItem(key, value); } catch {} } };
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const companion = () => (cards[store.get(PAL)] ? store.get(PAL) : null);
  const film = 'assets/intro/film/', sounds = 'assets/audio/film/';

  function play(done) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const format = innerHeight > innerWidth * 1.05 ? 'tall' : 'wide';
    const root = document.createElement('section');
    root.className = 'intro'; root.dataset.stage = 'title'; root.dataset.format = format;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'The story of Kalyra'); root.tabIndex = -1;
    root.innerHTML = `
      <div class="intro-film" aria-hidden="true">
        <video muted playsinline preload="auto" poster="${film}whole-${format}.webp"></video>
        <video muted playsinline preload="auto"></video>
      </div>
      <div class="intro-shade" aria-hidden="true"></div>
      <div class="intro-flash" aria-hidden="true"></div>
      <div class="intro-title">
        <img class="intro-emblem" alt="" src="assets/brand/emblem.webp">
        <img class="intro-word" alt="Animyth" src="assets/brand/wordmark.webp">
        <p class="intro-tagline">Every legend wakes</p>
        <button type="button" class="intro-begin">Begin</button>
        <button type="button" class="intro-code" data-save="enter">I have a save code</button>
      </div>
      <p class="intro-line" aria-live="polite"></p>
      <div class="intro-dots" aria-hidden="true">${shots.map(() => '<i></i>').join('')}</div>
      <button type="button" class="quiet intro-skip">Skip ${icon('fast')}</button>
      <button type="button" class="quiet intro-mute" aria-label="Sound" aria-pressed="true">${icon('volume')}</button>`;
    document.body.append(root);
    document.body.classList.add('intro-open');
    const videos = [...root.querySelectorAll('video')], dots = [...root.querySelectorAll('.intro-dots i')], line = root.querySelector('.intro-line');
    videos[0].classList.add('on');
    let step = -1, timer = 0, front = 0, muted = A.soundscape?.on?.() === false, stage = 'title';

    // Sound: one theme under everything, one narrator line per shot, two effects. Silent if the player muted the game.
    const theme = new Audio(`${sounds}theme.mp3`); theme.loop = true; theme.volume = .5; theme.preload = 'auto';
    const voice = new Audio(); voice.preload = 'auto';
    const effect = (name, volume = .8) => { if (muted) return; const sound = new Audio(`${sounds}${name}.mp3`); sound.volume = volume; sound.play().catch(() => {}); };
    const say = name => { voice.pause(); if (muted) return; voice.src = `${sounds}line-${name}.mp3`; voice.volume = 1; voice.play().catch(() => {}); };
    const duck = level => { const from = theme.volume, began = performance.now(); (function fade(now) { const k = Math.min(1, (now - began) / 900); theme.volume = from + (level - from) * k; if (k < 1) requestAnimationFrame(fade); })(began); };
    function setMuted(next) {
      muted = next;
      root.querySelector('.intro-mute').setAttribute('aria-pressed', String(!muted));
      if (muted) { theme.pause(); voice.pause(); } else if (stage !== 'title') theme.play().catch(() => {});
    }
    root.querySelector('.intro-mute').setAttribute('aria-pressed', String(!muted));

    function begin() {
      if (stage !== 'title') return;
      stage = 'film'; root.dataset.stage = 'film';
      A.funnel?.mark?.('story_started');
      if (!muted) theme.play().catch(() => {});
      show(0);
    }
    function show(next) {
      clearTimeout(timer);
      if (next >= shots.length) { wakeStage(); return; }
      step = next;
      const [name, words] = shots[step];
      const video = videos[step === 0 ? 0 : (front = 1 - front)];
      if (step === 0) front = 0;
      video.poster = `${film}${name}-${format}.webp`;
      if (!calm) {
        if (!video.src.endsWith(`${name}-${format}.mp4`)) video.src = `${film}${name}-${format}.mp4`;
        video.currentTime = 0;
        video.play().catch(() => {});
        video.onended = () => { if (stage === 'film' && shots[step][0] === name) show(step + 1); };
      } else { video.removeAttribute('src'); video.load(); }
      videos.forEach(other => other.classList.toggle('on', other === video));
      dots.forEach((dot, index) => dot.classList.toggle('on', index <= step));
      line.classList.remove('on'); void line.offsetWidth;
      line.textContent = words; line.classList.add('on');
      setTimeout(() => { if (stage === 'film' && shots[step][0] === name) say(name); }, 650);
      if (name === 'shatter') effect('hollow', .7);
      // Fetch the next shot behind the one on screen, so the cut is instant.
      const after = shots[step + 1];
      if (after && !calm) setTimeout(() => { if (stage === 'film' && shots[step][0] === name) { const back = videos[1 - front]; back.poster = `${film}${after[0]}-${format}.webp`; back.src = `${film}${after[0]}-${format}.mp4`; back.load(); } }, 1400);
      timer = setTimeout(() => show(step + 1), calm ? 6000 : 9600);
    }

    // The film stops being a film: three sleeping cards, and the player wakes one by holding it.
    function wakeStage() {
      if (stage === 'wake' || stage === 'done') return;
      stage = 'wake'; root.dataset.stage = 'wake';
      clearTimeout(timer); voice.pause();
      A.funnel?.mark?.('story_seen');
      videos.forEach(video => { video.onended = null; video.pause(); });
      root.querySelector('.intro-film').style.backgroundImage = `url(${film}found-${format}-end.webp)`;
      if (!muted && theme.paused) theme.play().catch(() => {});
      const picker = document.createElement('div');
      picker.className = 'intro-wake';
      picker.innerHTML = `
        <p class="intro-kicker">You are an Awakener</p>
        <h2>Hold a card to wake your first legend</h2>
        <div class="intro-cards">${starters.map(([id, words]) => `
          <button type="button" data-id="${id}" style="--faction:${factions[cards[id].faction].color}" aria-label="Wake ${cards[id].name}. ${words}">
            <span class="wake-card">${A.cardFace(id, { alive: false })}<span class="wake-ring" aria-hidden="true"></span></span>
            <strong>${cards[id].name}</strong>
            <em>${words}</em>
          </button>`).join('')}</div>
        <p class="intro-note" data-hint="Keep holding…">You get all three. This one walks beside you.</p>`;
      root.append(picker);
      setTimeout(() => say('wake'), 500);
      picker.querySelector('button').focus({ preventScroll: true });

      let held = null, began = 0, frame = 0;
      const release = () => {
        if (!held) return;
        cancelAnimationFrame(frame);
        if (performance.now() - began < 380) { const note = picker.querySelector('.intro-note'); note.classList.remove('nudge'); void note.offsetWidth; note.classList.add('nudge'); }
        held.classList.remove('charging'); held.style.removeProperty('--charge'); held = null;
      };
      const charge = now => {
        if (!held) return;
        const amount = Math.min(1, (now - began) / HOLD);
        held.style.setProperty('--charge', amount.toFixed(3));
        if (amount >= 1) { const button = held; held = null; wake(button); return; }
        frame = requestAnimationFrame(charge);
      };
      picker.addEventListener('pointerdown', event => {
        const button = event.target.closest('button[data-id]');
        if (!button || stage !== 'wake') return;
        event.preventDefault();
        held = button; began = performance.now(); button.classList.add('charging');
        button.setPointerCapture?.(event.pointerId);
        frame = requestAnimationFrame(charge);
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => picker.addEventListener(type, release));
      picker.addEventListener('contextmenu', event => event.preventDefault());
      // Keyboard and switch users wake with one press: holding a key is not something everyone can do.
      picker.addEventListener('click', event => { const button = event.target.closest('button[data-id]'); if (button && event.detail === 0 && stage === 'wake') wake(button); });

      function wake(button) {
        if (stage !== 'wake') return;
        stage = 'woken'; root.dataset.stage = 'woken';
        const id = button.dataset.id;
        store.set(PAL, id);
        A.funnel?.mark?.('companion_picked');
        button.classList.remove('charging'); button.classList.add('awake');
        picker.classList.add('woken');
        voice.pause(); effect('wake-crack', .9);
        setTimeout(() => { if (!muted) { A.soundscape?.start?.(); A.soundscape?.cry?.(id); } }, 900);
        picker.querySelector('.intro-kicker').textContent = factions[cards[id].faction].name;
        picker.querySelector('h2').textContent = `${cards[id].name} is awake!`;
        picker.querySelector('.intro-note').textContent = `${cards[id].name} will walk beside you.`;
        const go = document.createElement('button');
        go.type = 'button'; go.className = 'intro-begin intro-next'; go.textContent = 'Continue';
        picker.append(go);
        setTimeout(() => go.focus({ preventScroll: true }), 1300);
        go.addEventListener('click', () => {
          if (stage !== 'woken') return;
          stage = 'done';
          if (A.awakener?.create && !A.awakener.get()) {
            root.dataset.stage = 'creator';
            say('who'); duck(.32);
            A.awakener.create({ companion: id, first: true, done: promise });
          } else finish();
        });
      }
    }
    // The hero is made. Before the first battle the child sees who that hero can become: the Awakened form,
    // the wilder outfits, and an artifact of their own. Shown on their own hero, three pictures, one button.
    function promise() {
      const hero = A.awakener?.get?.();
      if (!hero?.portrait) { finish(); return; }
      stage = 'promise'; root.dataset.stage = 'promise';
      duck(.5);
      const ready = hero.portrait.startsWith('assets/awakener/ready/'), base = hero.portrait.replace('.webp', '');
      const wild = hero.realm === 'veil' ? 'dragonscale' : 'starborn';
      const relic = `assets/awakener/forge/${{ ember: 'gold-dragon', tide: 'pearl-compass', grove: 'oak-owl', veil: 'starglass-lantern', bastion: 'silver-key', lumen: 'crystal-star' }[hero.realm] ?? 'gold-owl'}-${hero.realm}.webp`, far = window.Animyth.farArt ?? (path => path);
      const steps = [
        ['awake', ready ? `${base}-awake.webp` : hero.portrait, 'Awaken', 'Win battles and learn the Call. When you use it, your hero rises in a new, shining form.'],
        ['outfit', ready ? far(`${base}-o-${wild}.webp`) : hero.portrait, 'Wear wilder outfits', 'Heal realms, climb the leagues and open packs. The rarer the outfit, the wilder it looks.'],
        ['forge', far(relic), 'Forge your own artifact', 'Wake your first Warden and the Forge opens. You choose every part, and no one else has yours.'],
      ];
      const view = document.createElement('div');
      view.className = 'intro-promise';
      view.innerHTML = `<p class="intro-kicker">${A.awakener.name?.() ?? 'Awakener'}, this is only the beginning</p><h2>See who you can become</h2>
        <div class="promise-row"><figure class="promise-now"><span class="promise-art"><img alt="" src="${hero.portrait}"></span><figcaption><strong>You, today</strong></figcaption></figure>
        ${steps.map(([kind, art, title, words], index) => `<figure class="promise-step${ready || kind === 'forge' ? '' : ' is-dream'}" data-kind="${kind}" style="--at:${index}"><span class="promise-art"><img alt="" src="${art}"><i aria-hidden="true"></i></span><figcaption><strong>${title}</strong><span>${words}</span></figcaption></figure>`).join('')}</div>
        <button type="button" class="intro-begin intro-next promise-go">Start my journey</button>`;
      root.append(view);
      setTimeout(() => say('become'), 500);
      const go = view.querySelector('.promise-go');
      setTimeout(() => go.focus({ preventScroll: true }), 2600);
      go.addEventListener('click', () => { if (stage !== 'promise') return; stage = 'done'; A.funnel?.mark?.('promise_seen'); finish(); });
    }
    function finish() {
      store.set(SEEN, '1');
      clearTimeout(timer); voice.pause();
      const from = theme.volume, began = performance.now();
      (function fade(now) { const k = Math.min(1, (now - began) / 1200); theme.volume = from * (1 - k); if (k < 1) requestAnimationFrame(fade); else theme.pause(); })(began);
      root.classList.add('leaving');
      document.body.classList.remove('intro-open');
      setTimeout(() => root.remove(), 800);
      if (!muted) A.soundscape?.start?.();
      done?.(companion());
    }
    root.addEventListener('click', event => {
      if (event.target.closest('[data-save]')) return;
      if (event.target.closest('.intro-mute')) { setMuted(!muted); return; }
      if (event.target.closest('.intro-skip')) { if (!muted && theme.paused) theme.play().catch(() => {}); wakeStage(); return; }
      if (event.target.closest('.intro-begin:not(.intro-next)')) { begin(); return; }
      if (stage === 'title') begin(); else if (stage === 'film') show(step + 1);
    });
    root.addEventListener('keydown', event => {
      if (stage !== 'title' && stage !== 'film') return;
      if (event.key === 'Escape') { wakeStage(); return; }
      if (event.target.closest('button')) return;
      if (['Enter', ' ', 'ArrowRight'].includes(event.key)) { event.preventDefault(); if (stage === 'title') begin(); else show(step + 1); }
    });
    root.querySelector('.intro-begin').focus({ preventScroll: true });
  }

  A.intro = { play, companion, seen: () => Boolean(store.get(SEEN)) };
  window.addEventListener('DOMContentLoaded', () => {
    if (!document.body.classList.contains('opening') || store.get(SEEN)) return;
    play(() => { A.world?.refresh?.(true); });
  });
})();
