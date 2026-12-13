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
  // What a pressed card wears while it is held: a ring that runs round its edge, sparks, and a chip that says so.
  const holdRing = (idle = 'Hold me') => `<span class="hold-ring" aria-hidden="true"><svg viewBox="0 0 208 308" preserveAspectRatio="none"><rect class="hold-track" x="4" y="4" width="200" height="300" rx="16"/><rect class="hold-fill" x="4" y="4" width="200" height="300" rx="16" pathLength="1"/></svg><span class="hold-sparks">${Array.from({ length: 10 }, (_, at) => { const turn = at / 10 * Math.PI * 2; return `<i style="--x:${(50 + Math.cos(turn) * 52).toFixed(1)}%;--y:${(50 + Math.sin(turn) * 52).toFixed(1)}%;--dx:${(Math.cos(turn) * 34).toFixed(0)}px;--dy:${(Math.sin(turn) * 34).toFixed(0)}px;--n:${at}"></i>`; }).join('')}</span><b class="hold-chip" data-idle="${idle}"><i></i><span>${idle}</span></b></span>`;
  A.holdRing = holdRing;
  const store = { get(key) { try { return (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).getItem(key); } catch { return null; } }, set(key, value) { try { (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).setItem(key, value); } catch {} } };
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const companion = () => (cards[store.get(PAL)] ? store.get(PAL) : null);
  const film = 'assets/intro/film/', sounds = 'assets/audio/film/';

  function play(done, replay = false, {fromResult=false} = {}) {
    let calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const format = innerHeight > innerWidth * 1.05 ? 'tall' : 'wide';
    const root = document.createElement('section');
    root.className = 'intro'; root.dataset.stage = 'title'; root.dataset.format = format;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'The story of Kalyra'); root.tabIndex = -1;
    root.innerHTML = `
      <div class="intro-film" aria-hidden="true">
        <video class="on" playsinline preload="none" poster="${film}whole-${format}.webp"></video>
      </div>
      <div class="intro-shade" aria-hidden="true"></div>
      <div class="intro-flash" aria-hidden="true"></div>
      ${replay ? '' : `<div class="intro-title">
        <img class="intro-emblem" alt="" src="assets/brand/emblem.webp">
        <img class="intro-word" alt="Animyth" src="assets/brand/wordmark.webp">
        <p class="intro-tagline">Every legend wakes</p>
        <button type="button" class="intro-begin">Begin</button>
        <button type="button" class="intro-code" data-save="enter">I have a save code</button>
      </div>`}
      <p class="intro-line" aria-live="polite"></p>
      <div class="intro-dots" aria-hidden="true">${shots.map(() => '<i></i>').join('')}</div>
      ${replay && !fromResult ? '<button type="button" class="quiet ch-open">Chapters</button>' : ''}
      <button type="button" class="quiet intro-skip">${replay ? 'Close ' + icon('close') : 'Skip ' + icon('fast')}</button>
      <button type="button" class="quiet intro-pause" aria-label="Pause film"></button>
      <button type="button" class="quiet intro-mute" aria-label="Sound" aria-pressed="true">${icon('volume')}</button>
      <nav class="intro-nav" aria-label="Steps"><button type="button" class="intro-prev">${icon('arrow')}<span>Back</span></button><button type="button" class="intro-fwd"><span>Next</span>${icon('arrow')}</button></nav>`;
    document.body.append(root);
    document.body.classList.add('intro-open');
    const video = root.querySelector('video'), dots = [...root.querySelectorAll('.intro-dots i')], line = root.querySelector('.intro-line');
    const pause = root.querySelector('.intro-pause');
    let waiting, pendingSeek, paused = false, attempt = 0;
    let step = -1, timer = 0, muted = A.soundscape?.on?.() === false, stage = 'title', making = false;
    const fwd = root.querySelector('.intro-fwd');
    // Next waits in the one place where a choice has to be made first.
    const setStage = name => { stage = name; root.dataset.stage = name; fwd.disabled = name === 'wake' && !companion(); };

    // Sound: one theme under everything, one narrator line per shot, two effects. Silent if the player muted the game.
    const theme = new Audio(`${sounds}theme.mp3`); theme.loop = true; theme.volume = .5; theme.preload = 'none';
    const voice = new Audio(); voice.preload = 'auto';
    let effectSound;
    const effect = (name, volume = .8) => {
      if (muted) return;
      effectSound?.pause();
      effectSound = new Audio(`${sounds}${name}.mp3`);
      effectSound.volume = volume;
      effectSound.play().catch(() => {});
    };
    const say = name => { voice.pause(); if (muted) return; voice.src = `${sounds}line-${name}.mp3`; voice.volume = 1; voice.play().catch(() => {}); };
    const duck = level => { const from = theme.volume, began = performance.now(); (function fade(now) { const k = Math.min(1, (now - began) / 900); theme.volume = from + (level - from) * k; if (k < 1) requestAnimationFrame(fade); })(began); };
    function setMuted(next) {
      muted = next;
      root.querySelector('.intro-mute').setAttribute('aria-pressed', String(!muted));
      if (A.portal?.setMediaMuted) A.portal.setMediaMuted(video, muted); else video.muted = muted;
      if (stage === 'film' && !calm) return;
      if (muted) { theme.pause(); voice.pause(); effectSound?.pause(); } else if (stage !== 'title') theme.play().catch(() => {});
    }
    root.querySelector('.intro-mute').setAttribute('aria-pressed', String(!muted));

    function begin() {
      if (stage !== 'title') return;
      setStage('film');
      if (!replay) A.funnel?.mark?.('story_started');
      show(0);
    }
    function caption(next) {
      step = next;
      if (replay) fwd.querySelector('span').textContent = step === shots.length - 1 ? 'Done' : 'Next';
      dots.forEach((dot, index) => dot.classList.toggle('on', index <= step));
      line.classList.remove('on'); void line.offsetWidth;
      line.textContent = shots[step][1]; line.classList.add('on');
    }
    function stopMovie() {
      attempt++;
      clearTimeout(waiting);
      pendingSeek = null;
      video.pause();
      if (video.hasAttribute('src')) {
        video.removeAttribute('src');
        video.load();
      }
    }
    function stills() {
      if (stage !== 'film' || calm) return;
      calm = true;
      stopMovie();
      show(step);
    }
    function armTimeout() {
      clearTimeout(waiting);
      if (!paused && !document.hidden) waiting = setTimeout(stills, 8500);
    }
    function playMovie() {
      const myTurn = ++attempt;
      paused = false;
      pause.setAttribute('aria-label','Pause film');
      armTimeout();
      video.play().catch(error => {
        if (myTurn !== attempt || stage !== 'film' || paused) return;
        if (error.name === 'NotAllowedError' && !muted) {
          setMuted(true);
          playMovie();
        } else stills();
      });
    }
    function togglePause() {
      if (stage !== 'film' || calm) return;
      if (paused) { playMovie(); return; }
      paused = true;
      attempt++;
      clearTimeout(waiting);
      video.pause();
      pause.setAttribute('aria-label','Resume film');
    }
    video.addEventListener('loadedmetadata', () => {
      if (pendingSeek != null && stage === 'film' && !calm) {
        video.currentTime = pendingSeek;
        pendingSeek = null;
      }
    });
    video.addEventListener('timeupdate', () => {
      if (stage !== 'film' || calm || pendingSeek != null || video.seeking || !video.hasAttribute('src')) return;
      const at = Math.min(shots.length - 1, Math.floor(video.currentTime / 8));
      if (at !== step) caption(at);
    });
    video.addEventListener('playing', () => clearTimeout(waiting));
    video.addEventListener('waiting', armTimeout);
    video.addEventListener('error', () => { if (video.hasAttribute('src')) stills(); });
    video.addEventListener('ended', () => { if (stage === 'film' && !calm) endFilm(); });
    const onVisibility = () => {
      if (document.hidden && stage === 'film' && !calm && !paused) togglePause();
    };
    document.addEventListener('visibilitychange',onVisibility);
    // One muxed soundtrack shares the picture clock through seeks, stalls and pauses.
    function show(next) {
      clearTimeout(timer);
      if (next >= shots.length) { endFilm(); return; }
      caption(next);
      const [name] = shots[next];
      pause.hidden = calm;
      video.poster = `${film}${name}-${format}.webp`;
      if (!calm) {
        theme.pause(); voice.pause(); effectSound?.pause();
        if (A.portal?.setMediaMuted) A.portal.setMediaMuted(video, muted); else video.muted = muted;
        if (!video.hasAttribute('src')) video.src = A.portal?.movie?.(`${film}opening-${format}.mp4`) ?? `${film}opening-${format}.mp4`;
        if (video.readyState) video.currentTime = next * 8;
        else pendingSeek = next * 8;
        playMovie();
        return;
      }
      if (!muted && theme.paused) theme.play().catch(() => {});
      say(name);
      if (name === 'shatter') effect('hollow', .7);
      timer = setTimeout(() => show(next + 1), 6000);
    }

    // Replaying the film never enters the first-visit flow or writes to the player's save.
    root.querySelector('.ch-open')?.addEventListener('click', () => { endFilm(); A.chronicle.library(); });
    function endFilm() {
      if (!replay) { wakeStage(); return; }
      if (stage !== 'film') return;
      setStage('done');
      clearTimeout(timer);
      voice.pause(); theme.pause(); effectSound?.pause();
      stopMovie();
      document.removeEventListener('visibilitychange',onVisibility);
      root.remove();
      document.body.classList.remove('intro-open');
      A.soundscape?.hush?.(false, 'story');
      done?.();
    }

    // The film stops being a film: three sleeping cards, and the player wakes one by holding it.
    function wakeStage() {
      if (stage === 'wake' || stage === 'done') return;
      root.querySelector('.intro-wake')?.remove();
      setStage('wake');
      clearTimeout(timer); voice.pause();
      A.funnel?.mark?.('story_seen');
      if (!calm && video.currentTime) theme.currentTime = video.currentTime;
      stopMovie();
      root.querySelector('.intro-film').style.backgroundImage = `url(${film}found-${format}-end.webp)`;
      if (!muted && theme.paused) theme.play().catch(() => {});
      const picker = document.createElement('div');
      picker.className = 'intro-wake';
      picker.innerHTML = `
        <p class="intro-kicker">You are an Awakener</p>
        <h2>${matchMedia('(pointer: coarse)').matches ? 'Tap twice or hold to wake your first legend' : 'Choose your first legend · Click twice or press Enter'}</h2>
        <div class="intro-cards">${starters.map(([id, words]) => `
          <button type="button" data-id="${id}" style="--faction:${factions[cards[id].faction].color}" aria-label="Wake ${cards[id].name}. ${words}">
            <span class="wake-card">${A.cardFace(id, { alive: false })}${holdRing()}</span>
            <strong>${cards[id].name}</strong>
            <em>${words}</em>
          </button>`).join('')}</div>
        <p class="intro-note" data-hint="Keep it pressed until the ring is full.">You get all three. This one walks beside you.</p>`;
      root.append(picker);
      setTimeout(() => { if (stage === 'wake' && picker.isConnected) say('wake'); }, 500);
      picker.querySelector('button').focus({ preventScroll: true });

      let choice = null, held = null, began = 0, frame = 0, hum = null, remind = 0;
      const chip = (button, words) => { const label = button.querySelector('.hold-chip'); label.lastElementChild.textContent = words ?? label.dataset.idle; };
      const release = () => {
        if (!held) return;
        cancelAnimationFrame(frame); hum?.pause(); hum = null;
        const button = held, note = picker.querySelector('.intro-note');
        held = null;
        button.classList.remove('charging'); button.style.removeProperty('--charge');
        chip(button);
      };
      const charge = now => {
        if (!held) return;
        const amount = Math.min(1, (now - began) / HOLD);
        held.style.setProperty('--charge', amount.toFixed(3));
        if (amount >= 1) { const button = held; held = null; hum?.pause(); hum = null; wake(button); return; }
        frame = requestAnimationFrame(charge);
      };
      picker.addEventListener('pointerdown', event => {
        const button = event.target.closest('button[data-id]');
        if (!button || stage !== 'wake') return;
        event.preventDefault();
        clearTimeout(remind);
        picker.querySelectorAll('.too-soon').forEach(other => { other.classList.remove('too-soon'); chip(other); });
        held = button; began = performance.now(); button.classList.add('charging'); chip(button, 'Waking…');
        if (!muted) { hum = new Audio('assets/audio/pack-charge.mp3'); hum.volume = .55; hum.play().catch(() => {}); }
        button.setPointerCapture?.(event.pointerId);
        frame = requestAnimationFrame(charge);
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => picker.addEventListener(type, release));
      picker.addEventListener('contextmenu', event => event.preventDefault());
      // Keyboard and switch users wake with one press: holding a key is not something everyone can do.
      picker.addEventListener('click', event => {
        const button = event.target.closest('button[data-id]');
        if (!button || stage !== 'wake') return;
        if (event.detail === 0 || choice === button) { wake(button); return; }
        if (choice) { choice.removeAttribute('data-choice'); chip(choice); }
        choice = button;
        button.dataset.choice = '';
        chip(button,'Wake me');
        picker.querySelector('.intro-note').textContent = (matchMedia('(pointer: coarse)').matches ? 'Tap' : 'Click') + ' again to choose ' + cards[button.dataset.id].name + '.';
      });

      function wake(button) {
        if (stage !== 'wake') return;
        setStage('woken');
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
        // The legend is awake: a breath to see it, then straight on. Next goes at once, Back picks again.
        fwd.focus({ preventScroll: true });
        timer = setTimeout(() => { if (stage === 'woken') creator(0); }, calm ? 900 : 1500);
      }
    }
    // The creator, from its first step or (coming back from what follows it) from the finished card.
    function creator(at) {
      clearTimeout(timer);
      if (!store.get(SEEN) && !A.collection.read().starterOpened && !A.collection.read().matches &&
          !A.awakener?.get() && !new URLSearchParams(location.search).has('fullIntro')) {
        A.collection.openStarter(Math.random,true);
        stage = 'done'; finish();
        A.world?.close?.();
        document.getElementById('skipOpening').click();
        return;
      }
      if (!A.awakener?.create || (!making && A.awakener.get())) { stage = 'done'; finish(); return; }
      making = true;
      setStage('creator');
      if (!at) say('who');
      duck(.32);
      A.awakener.create({ companion: companion(), first: true, at, done: promise, back: () => { setStage('film'); wakeStage(); } });
    }
    function toTitle() {
      clearTimeout(timer); voice.pause(); theme.pause(); effectSound?.pause(); stopMovie();
      video.poster = `${film}whole-${format}.webp`;
      line.classList.remove('on'); setStage('title');
    }
    function back() {
      if (stage === 'film') { if (step > 0) show(step - 1); else if (replay) endFilm(); else toTitle(); }
      else if (stage === 'wake') { root.querySelector('.intro-wake')?.remove(); setStage('film'); show(shots.length - 1); }
      else if (stage === 'woken') { clearTimeout(timer); setStage('film'); wakeStage(); }
      else if (stage === 'promise') { root.querySelector('.intro-promise')?.remove(); voice.pause(); creator(3); }
    }
    function forward() {
      if (stage === 'film') show(step + 1);
      else if (stage === 'wake' && companion()) creator(0);
      else if (stage === 'woken') creator(0);
    }
    // The hero is made. Before the first battle the child sees who that hero can become: the Awakened form,
    // the wilder outfits, and an artifact of their own. Shown on their own hero, three pictures, one button.
    function promise() {
      const hero = A.awakener?.get?.();
      if (!hero?.portrait) { finish(); return; }
      root.querySelector('.intro-promise')?.remove();
      setStage('promise');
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
        <div class="ch-promise"><img alt="Forgepup" src="assets/${cards.forgepup.art}"><span>A pup sits in the ash, guarding a hammer.<br><b>${cards[companion()].name} · “Who’s he waiting for?”</b></span></div>
        <button type="button" class="intro-begin intro-next promise-go">Start my journey</button>`;
      root.append(view);
      setTimeout(() => say('become'), 500);
      const go = view.querySelector('.promise-go');
      setTimeout(() => go.focus({ preventScroll: true }), 700);
      go.addEventListener('click', () => { if (stage !== 'promise') return; stage = 'done'; A.funnel?.mark?.('promise_seen'); finish(); });
    }
    function finish() {
      document.removeEventListener('visibilitychange',onVisibility);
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
      if (event.target.closest('.intro-pause')) { togglePause(); return; }
      if (event.target.closest('.intro-mute')) { setMuted(!muted); return; }
      if (event.target.closest('.intro-prev')) { back(); return; }
      if (event.target.closest('.intro-fwd')) { forward(); return; }
      if (event.target.closest('.intro-skip')) { endFilm(); return; }
      if (event.target.closest('.intro-begin:not(.intro-next)')) { begin(); return; }
      if (stage === 'title') begin(); else if (stage === 'film') calm ? show(step + 1) : togglePause();
    });
    root.addEventListener('keydown', event => {
      if (stage !== 'title' && stage !== 'film') return;
      if (replay) event.stopPropagation();
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); endFilm(); return; }
      if (event.key === 'ArrowLeft' && stage === 'film') { event.preventDefault(); back(); return; }
      if (event.key === ' ' && stage === 'film' && !calm && !event.target.closest('button')) { event.preventDefault(); togglePause(); return; }
      if (event.key !== 'ArrowRight' && event.target.closest('button')) return;
      if (['Enter', ' ', 'ArrowRight'].includes(event.key)) { event.preventDefault(); if (stage === 'title') begin(); else show(step + 1); }
    });
    if (replay) {
      A.soundscape?.hush?.(true, 'story');
      begin();
      root.focus({ preventScroll: true });
    } else root.querySelector('.intro-begin').focus({ preventScroll: true });
  }

  // A starter is a real move. Use the same pack and checkpoint as the cinematic path.
  async function firstPlay() {
    const field = document.getElementById('match');
    const panel = document.createElement('section');
    panel.className = 'first-play';
    panel.setAttribute('aria-labelledby','first-play-title');
    panel.innerHTML = `<header><p><span></span> First Spark <span></span></p>
      <h1 id="first-play-title">Who will cross Ashbridge?</h1>
      <div>Play a card to wake your first companion.</div></header>
      <div class="first-hand">${starters.map(([id,desc]) =>
        `<button type="button" data-starter="${id}" aria-label="Play ${cards[id].name} on Ashbridge. ${desc}." style="--element:${factions[cards[id].faction].color}">
          <span class="first-face">${A.cardFace(id,{alive:false})}</span>
          <strong>${cards[id].name}</strong><small>${desc}</small>
        </button>`).join('')}</div>
      <footer>You keep all three. Your pick travels with you.</footer>`;
    document.body.classList.add('first-battle');
    A.bodies = [];
    // Let the real arena paint behind the three choices. The illustrated board remains
    // playable on a slow connection or during WebGL recovery.
    const board = A.stage.arena().then(() => A.arena?.prepare([]));
    const pictures = Array.from(panel.querySelectorAll('img'), img => {
      img.loading = 'eager';
      return img.decode().catch(() => {});
    });
    let limit;
    await Promise.race([Promise.all([board,...pictures]),new Promise(resolve => {limit=setTimeout(resolve,10000);})]);
    clearTimeout(limit);
    // A very slow or failed WebGL boot must use the responsive, playable board.
    // initializeArena removes arena-offline as soon as the 3D terrain arrives.
    if (!document.body.classList.contains('battle-live')) {
      document.body.classList.add('battle-live','arena-offline');
    }
    document.body.classList.remove('opening');
    document.getElementById('openingIntro').hidden = true;
    document.body.append(panel);
    field.inert = true;
    document.querySelector('.topbar').inert = true;
    A.stage.revealWorld();
    panel.addEventListener('click',e => {
      const button = e.target.closest('[data-starter]');
      if (!button || !panel.isConnected) return;
      const id = button.dataset.starter;
      const from = button.querySelector('.first-face').getBoundingClientRect();
      store.set(PAL,id);
      A.collection.openStarter(Math.random,true);
      store.set(SEEN,'1');
      A.funnel?.mark('companion_picked');
      document.body.classList.remove('first-battle');
      panel.remove();
      field.inert = false;
      document.querySelector('.topbar').inert = false;
      A.ui.firstPlay(id,from,e.detail===0);
    });
  }

  A.intro = { replay: (done, options) => play(done, true, options), companion, seen: () => Boolean(store.get(SEEN)) };
  window.addEventListener(document.documentElement.hasAttribute('data-crazygames') ? 'animyth:boot' : 'DOMContentLoaded', () => {
    if (!document.body.classList.contains('opening')) return;
    if (A.portal?.active && A.ui.pending()) { A.ui.resume(); return; }
    if (A.collection.read().firstJourney) {
      store.set(SEEN,'1');
      if (A.collection.read().matches) setTimeout(()=>A.ui.firstPrize(),0);
      else if (!A.ui.pending()) document.getElementById('skipOpening').click();
      return;
    }
    if (store.get(SEEN)) return;
    if (A.portal?.active && !A.collection.read().matches && !A.collection.read().starterOpened && !A.awakener.get()) {
      firstPlay();
      return;
    }
    play(() => { A.world?.refresh?.(true); });
  });
})();
