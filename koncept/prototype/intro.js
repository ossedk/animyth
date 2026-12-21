// The Third Tap. Six seek points share one continuous film and soundtrack.
// Reading is self-paced. The card choice and saved-game boundaries are separate.
(() => {
  const SEEN = 'animyth.intro.v1', PAL = 'animyth.companion.v1';
  const A = window.Animyth, { cards, factions } = A;
  // The cut's packaged duration is available offline and before playback. Never
  // download a movie just to display a duration in the first battle.
  let duration = 201.208;
  const clock = value => Math.floor(value/60)+':'+String(Math.floor(value%60)).padStart(2,'0');
  const shots = [
    [0, 'forge', 'Two taps from Furnax meant “Are you there?” One tap from Forgepup meant “I’m here.”'],
    [32, 'coal', 'The mountain went dark. Furnax crossed the bridge for a coal. “Stay. Keep my hammer warm.”'],
    [73.75, 'rift', 'The Hollow came. The bridge broke. Across Kalyra, legends fell asleep inside cards.'],
    [113.083, 'chin', 'The hammer was cold against his chin. Forgepup remembered how it tickled when it rang. What if he went first?'],
    [147.792, 'answer', 'Two taps crossed the gap. Furnax felt them in his toes. “There you are.” He knocked back once.'],
    [179.292, 'card', 'A little heart began to beat inside a card. Two soft taps. Those two were for you.'],
  ];
  // Same timing as kalyra.vtt. A packaged game can stream cross-origin video without cross-origin track access.
  const cues = [
    [1.26, 3.8, "In all of Kalyra, there was one sound"],
    [3.8, 7.44, "that could wake Forgepup from the deepest sleep."],
    [8.81, 10.64, "[Two taps on the anvil]"],
    [10.945, 14.93, "Two taps from Furnax, the smith, meant, “Are you there?”"],
    [15.875, 18.54, "One tap back meant, “I’m here.”"],
    [18.86, 20.23, "[One little tap]"],
    [21.955, 24.82, "Sometimes his tail answered first."],
    [38.275, 41.4, "One evening, the mountain’s fire went out."],
    [43.645, 47.05, "There was still a live coal on the far side of the bridge."],
    [51.495, 55.0, "“Stay,” said the smith. “Keep my hammer warm.”"],
    [56.075, 57.71, "So he did."],
    [75.235, 79.47, "Then came the Hollow. A hunger with no shape."],
    [79.915, 84.5, "It did not roar. It did not fight. It just took."],
    [86.49, 89.65, "[The bridge cracks and falls away]"],
    [94.005, 98.49, "For the first time in his life, Forgepup couldn’t hear the smith."],
    [101.475, 103.43, "Kalyra broke apart."],
    [103.945, 108.4, "To save what was left, the legends hid inside thin shards of light…"],
    [108.505, 111.86, "…and fell asleep, scattered across the broken world."],
    [122.505, 125.91, "He put his chin on the hammer. It was cold."],
    [128.035, 130.43, "And then he remembered something."],
    [132.465, 135.55, "When the hammer rang, it tickled his chin."],
    [138.225, 141.99, "What if, just this once, he went first?"],
    [145, 147.81, "[Two taps on the hammer]"],
    [153.165, 157.93, "Far across the broken bridge, Furnax felt a tickle in his toes."],
    [159.345, 161.79, "“There you are,” he whispered."],
    [165.48, 167.43, "[One knock echoes back]"],
    [182.395, 187.36, "And somewhere, tucked inside a card, a little heart began to beat."],
    [187.69, 189.45, "[A heartbeat]"],
    [190.725, 192.36, "Listen."],
    [192.43, 194.65, "[Two soft taps]"],
    [195.935, 198.04, "Those two were for you."],
  ];
  const starters = [['ombi', 'A brave little flame'], ['mossum', 'A patient forest guard'], ['rillik', 'A quick river friend']];
  const HOLD = 1000;
  // What a pressed card wears while it is held: a ring that runs round its edge, sparks, and a chip that says so.
  const holdRing = (idle = 'Hold me') => `<span class="hold-ring" aria-hidden="true"><svg viewBox="0 0 208 308" preserveAspectRatio="none"><rect class="hold-track" x="4" y="4" width="200" height="300" rx="16"/><rect class="hold-fill" x="4" y="4" width="200" height="300" rx="16" pathLength="1"/></svg><span class="hold-sparks">${Array.from({ length: 10 }, (_, at) => { const turn = at / 10 * Math.PI * 2; return `<i style="--x:${(50 + Math.cos(turn) * 52).toFixed(1)}%;--y:${(50 + Math.sin(turn) * 52).toFixed(1)}%;--dx:${(Math.cos(turn) * 34).toFixed(0)}px;--dy:${(Math.sin(turn) * 34).toFixed(0)}px;--n:${at}"></i>`; }).join('')}</span><b class="hold-chip" data-idle="${idle}"><i></i><span>${idle}</span></b></span>`;
  A.holdRing = holdRing;
  const store = { get(key) { try { return (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).getItem(key); } catch { return null; } }, set(key, value) { try { (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).setItem(key, value); } catch {} } };
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const companion = () => {
    const saved = A.collection?.read();
    return saved?.firstJourney || saved?.firstGift ? saved.starterPal : (cards[store.get(PAL)] ? store.get(PAL) : null);
  };
  // Never hold a lock across a cutscene, a network request or an animation.
  function withStarterLock(change) {
    const run = () => { A.portal?.storage?.refresh?.(); return change(); };
    if (!navigator.locks?.request) return Promise.resolve(run());
    return navigator.locks.request('animyth.first-spark',run).catch(error => {
      if (error.name === 'SecurityError') return run();
      throw error;
    });
  }
  const film = 'assets/film/third-tap/', sounds = 'assets/audio/film/';

  function play(done, replay = false, {fromResult=false} = {}) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const newJourney = !replay && !store.get(SEEN) && !A.collection.read().starterOpened &&
      !A.collection.read().matches && !A.awakener?.get() && !new URLSearchParams(location.search).has('fullIntro');
    let reading = calm && !fromResult;
    const format = innerHeight > innerWidth * 1.05 ? 'tall' : 'wide';
    const root = document.createElement('section');
    root.className = 'intro'; root.dataset.stage = 'title'; root.dataset.format = format;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'The story of Kalyra'); root.tabIndex = -1;
    root.innerHTML = `
      <div class="intro-film" aria-hidden="true">
        <video class="on" playsinline preload="none" poster="${film}poster.webp"></video>
      </div>
      <div class="intro-shade" aria-hidden="true"></div>
      <div class="intro-flash" aria-hidden="true"></div>
      ${replay ? '' : `<div class="intro-title">
        <img class="intro-emblem" alt="" src="assets/brand/emblem.webp">
        <img class="intro-word" alt="Animyth" src="assets/brand/wordmark.webp">
        <p class="intro-tagline">The Third Tap · ${clock(duration)}</p>
        <button type="button" class="intro-begin">${calm ? 'Read story' : 'Watch film'}</button>
        <button type="button" class="intro-code" data-save="enter">I have a save code</button>
      </div>`}
      <p class="intro-line" aria-live="polite"></p>
      <div class="intro-progress">
        <time class="intro-position">0:00 / ${clock(duration)}</time>
        <input type="range" class="intro-seek" aria-label="Film position" min="0" max="${duration}" step=".1" value="0">
        <button type="button" class="intro-cc" aria-pressed="true" aria-label="Subtitles">CC</button>
      </div>
      <p class="intro-status" role="status" hidden></p>
      <button type="button" class="quiet intro-retry">Play film</button>
      <button type="button" class="quiet intro-read" aria-label="Read the story">Read</button>
      ${replay && !fromResult ? '<button type="button" class="quiet ch-open">Chapters</button>' : ''}
      <button type="button" class="quiet intro-skip">${replay ? 'Close ' + icon('close') : 'Skip ' + icon('fast')}</button>
      <button type="button" class="quiet intro-pause" aria-label="Pause film"></button>
      <button type="button" class="quiet intro-mute" aria-label="Sound" aria-pressed="true">${icon('volume')}</button>
      <nav class="intro-nav" aria-label="Steps"><button type="button" class="intro-prev">${icon('arrow')}<span>Back</span></button><button type="button" class="intro-fwd"><span>Next</span>${icon('arrow')}</button></nav>`;
    document.body.append(root);
    document.body.classList.add('intro-open');
    const video = root.querySelector('video'), line = root.querySelector('.intro-line');
    const pause = root.querySelector('.intro-pause');
    let waiting, pendingSeek, paused = false, attempt = 0;
    let step = -1, timer = 0, muted = A.soundscape?.on?.() === false, stage = 'title', making = false;
    const fwd = root.querySelector('.intro-fwd');
    // Next waits in the one place where a choice has to be made first.
    const setStage = name => { stage = name; root.dataset.stage = name; fwd.disabled = name === 'wake' && !companion(); };

    // Only the interactive handoff uses the game audio. Film audio stays on the video clock.
    const theme = new Audio(`${sounds}theme.mp3`); theme.loop = true; theme.volume = .5; theme.preload = 'none';
    const voice = new Audio(); voice.preload = 'auto';
    const reply = new Audio(); reply.volume = .62;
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
      if (muted) reply.pause();
      root.querySelector('.intro-mute').setAttribute('aria-pressed', String(!muted));
      if (A.portal?.setMediaMuted) A.portal.setMediaMuted(video, muted); else video.muted = muted;
      if (stage === 'film') return;
      if (muted) { theme.pause(); voice.pause(); effectSound?.pause(); } else if (stage !== 'title') theme.play().catch(() => {});
    }
    root.querySelector('.intro-mute').setAttribute('aria-pressed', String(!muted));

    function begin() {
      if (stage !== 'title') return;
      setStage('film');
      if (!replay) A.funnel?.mark?.('story_started');
      root.focus({ preventScroll: true });
      step = 0;
      if (reading) readStory(); else show(0);
    }
    const position = root.querySelector('.intro-position');
    const seek = root.querySelector('.intro-seek');
    const retry = root.querySelector('.intro-retry');
    const info = root.querySelector('.intro-status');
    const captionButton = root.querySelector('.intro-cc');
    let captions = true, triedSmall = false, previousTime = 0;
    const source = file => A.portal?.movie?.(film + file) ?? film + file;
    const compact = navigator.connection?.saveData || /(^|-)2g$/.test(navigator.connection?.effectiveType || '');
    const primary = compact ? 'kalyra-small.mp4' : format === 'tall' ? 'kalyra-portrait.mp4' : 'kalyra.mp4';
    // Let the film fill the screen. A first tap on hidden controls only reveals them.
    let hideControls;
    function revealControls() {
      clearTimeout(hideControls);
      root.removeAttribute('data-watching');
      if (stage !== 'film' || reading || calm || paused || video.paused || !info.hidden) return;
      hideControls = setTimeout(() => {
        if (stage === 'film' && !reading && !paused && !video.paused && !video.seeking
          && !root.querySelector('button:focus-visible,input:focus-visible,:active')) {
          root.dataset.watching = '';
        }
      }, 3600);
    }
    root.addEventListener('pointermove', e => {
      if (stage === 'film' && e.pointerType === 'mouse') revealControls();
    });
    for (const type of ['focusin','keydown','pointerup']) root.addEventListener(type, e => {
      if (stage === 'film' && (type !== 'pointerup' || !root.hasAttribute('data-watching'))) revealControls();
    });
    function prompt(message = '') {
      info.textContent = message;
      info.hidden = !message;
      revealControls();
    }
    function writeLine(words) {
      if (line.textContent !== words) line.textContent = words;
      line.classList.toggle('on', Boolean(words));
    }
    function update(time) {
      step = shots.length - 1;
      while (step > 0 && shots[step][0] > time + .001) step--;
      fwd.querySelector('span').textContent = step === shots.length - 1 ? (replay ? 'Done' : 'Wake') : 'Next';
      if (reading) {
        video.poster = film + shots[step][1] + '.webp';
        writeLine(shots[step][2]);
        return;
      }
      const words = captions && cues.find(([a,b]) => a <= time && time < b);
      writeLine(words ? words[2] : '');
      seek.value = time;
      seek.style.setProperty('--part', 100 * time / duration + '%');
      position.textContent = clock(time)+' / '+clock(duration);
      seek.setAttribute('aria-valuetext',position.textContent);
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
      prompt();
    }
    function readStory(failed = false) {
      stopMovie();
      reading = true;
      root.dataset.reading = '';
      retry.textContent = failed ? 'Retry film' : 'Play film';
      update(shots[Math.max(step,0)][0]);
      if (failed) prompt('The film couldn’t load. Read along or try again.');
    }
    function armTimeout() {
      clearTimeout(waiting);
      if (!paused && !document.hidden && !reading && stage === 'film') {
        waiting = setTimeout(() => {
          prompt('Loading film…');
          waiting = setTimeout(unavailable, 14000);
        }, 1700);
      }
    }
    function unavailable() {
      if (stage !== 'film' || reading || !video.hasAttribute('src')) return;
      if (!triedSmall && primary !== 'kalyra-small.mp4') {
        const at = pendingSeek ?? previousTime;
        triedSmall = true;
        stopMovie();
        load(at);
      } else readStory(true);
    }
    function playMovie() {
      const myTurn = ++attempt;
      paused = false;
      prompt();
      pause.setAttribute('aria-label','Pause film');
      armTimeout();
      video.play().catch(error => {
        if (myTurn !== attempt || stage !== 'film' || paused || reading) return;
        if (error.name === 'NotAllowedError') {
          if (!muted) { setMuted(true); playMovie(); }
          else { togglePause(); prompt('Tap to play'); }
        } else unavailable();
      });
    }
    function togglePause() {
      if (stage !== 'film' || reading) return;
      if (paused) { playMovie(); return; }
      paused = true;
      attempt++;
      clearTimeout(waiting);
      video.pause();
      pause.setAttribute('aria-label','Resume film');
      revealControls();
    }
    function load(time) {
      reading = false;
      delete root.dataset.reading;
      previousTime = time;
      update(time);
      theme.pause(); voice.pause(); effectSound?.pause(); reply.pause();
      setMuted(muted);
      if (!video.hasAttribute('src')) video.src = source(triedSmall ? 'kalyra-small.mp4' : primary);
      if (video.readyState) video.currentTime = time;
      else pendingSeek = time;
      playMovie();
    }
    video.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration;
        seek.max = String(duration);
        const title = root.querySelector('.intro-tagline');
        if (title) title.textContent = 'The Third Tap · ' + clock(duration);
        for (const label of document.querySelectorAll('[data-film-time]')) label.textContent = clock(duration);
      }
      if (pendingSeek != null && stage === 'film' && !reading) {
        if (pendingSeek > 0) video.currentTime = pendingSeek;
        pendingSeek = null;
      }
    });
    function syncMovie() {
      if (stage !== 'film' || reading || pendingSeek != null || video.seeking || !video.hasAttribute('src')) return;
      previousTime = video.currentTime;
      update(previousTime);
    }
    video.addEventListener('timeupdate', syncMovie);
    video.addEventListener('seeked', syncMovie);
    video.addEventListener('playing', () => {
      if (stage === 'film' && !reading) { clearTimeout(waiting); prompt(); }
    });
    video.addEventListener('waiting', armTimeout);
    video.addEventListener('error', () => { if (video.error) unavailable(); });
    video.addEventListener('ended', () => { if (stage === 'film' && !reading) endFilm(); });
    seek.addEventListener('input', () => {
      const at = Math.min(Number(seek.value),duration-.08);
      update(at);
      if (video.readyState) video.currentTime = at;
      else pendingSeek = at;
    });
    const onVisibility = () => {
      if (document.hidden && stage === 'film' && !reading && !paused) togglePause();
    };
    document.addEventListener('visibilitychange',onVisibility);
    function show(next) {
      clearTimeout(timer);
      if (next >= shots.length) { endFilm(); return; }
      if (reading) update(shots[next][0]);
      else load(shots[next][0]);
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
      fwd.querySelector('span').textContent = 'Next';
      clearTimeout(timer); voice.pause();
      A.funnel?.mark?.('story_seen');
      theme.currentTime = 0;
      // Answer the last two knocks once, even with a long press or a keyboard choice.
      reply.src = sounds + 'third-tap.mp3';
      let answered = false;
      function answer() {
        if (answered) return;
        answered = true;
        if (!muted) reply.play().catch(() => {});
      }
      video.poster = film + 'card.webp';
      stopMovie();
      root.querySelector('.intro-film').style.backgroundImage = `url(${film}card.webp)`;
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
        answer();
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
        answer();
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
        // Keep this choice local until commit, so another tab cannot change it.
        chosenHere = id;
        if (!newJourney) store.set(PAL, id);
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
    let chosenHere = null;
    async function creator(at) {
      clearTimeout(timer);
      if (newJourney) {
        if (stage === 'reserving') return;
        stage = 'reserving';
        const reserved = await withStarterLock(() => {
          if (store.get(SEEN) || A.collection.read().matches) return false;
          if (!A.collection.openStarter(Math.random,true,chosenHere ?? companion())) return false;
          store.set(PAL,A.collection.read().starterPal);
          store.set(SEEN,'1');
          return true;
        });
        if (!reserved) { location.reload(); return; }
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
      video.poster = `${film}poster.webp`;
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
      reply.pause();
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
      if (stage === 'film' && root.hasAttribute('data-watching')) { revealControls(); return; }
      if (event.target.closest('[data-save]')) return;
      if (event.target.closest('.intro-cc')) {
        captions = !captions;
        captionButton.setAttribute('aria-pressed',String(captions));
        syncMovie();
        return;
      }
      if (event.target.closest('.intro-progress')) return;
      if (event.target.closest('.intro-retry')) {
        triedSmall = false;
        load(shots[step][0]);
        root.focus({ preventScroll: true });
        return;
      }
      if (event.target.closest('.intro-read')) { readStory(); root.focus({ preventScroll: true }); return; }
      if (event.target.closest('.intro-pause')) { togglePause(); return; }
      if (event.target.closest('.intro-mute')) { setMuted(!muted); return; }
      if (event.target.closest('.intro-prev')) { back(); return; }
      if (event.target.closest('.intro-fwd')) { forward(); return; }
      if (event.target.closest('.intro-skip')) { endFilm(); return; }
      if (event.target.closest('.intro-begin:not(.intro-next)')) { begin(); return; }
      if (stage === 'title') begin(); else if (stage === 'film') reading ? show(step + 1) : togglePause();
    });
    root.addEventListener('keydown', event => {
      if (stage !== 'title' && stage !== 'film') return;
      if (replay) event.stopPropagation();
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); endFilm(); return; }
      if (event.target === seek) return;
      if (event.key === 'ArrowLeft' && stage === 'film') { event.preventDefault(); back(); return; }
      if (event.key === ' ' && stage === 'film' && !reading && !event.target.closest('button')) { event.preventDefault(); togglePause(); return; }
      if (event.key !== 'ArrowRight' && event.target.closest('button')) return;
      if (['Enter', ' ', 'ArrowRight'].includes(event.key)) { event.preventDefault(); if (stage === 'title') begin(); else show(step + 1); }
    });
    if (replay) {
      A.soundscape?.hush?.(true, 'story');
      begin();
      root.focus({ preventScroll: true });
    } else {
      A.stage.revealWorld();
      root.querySelector('.intro-begin').focus({ preventScroll: true });
      if (newJourney) A.experiments?.start();
    }
  }

  // A starter is a real move. Use the same pack and checkpoint as the cinematic path.
  async function firstPlay(preview) {
    const {t} = window.AnimythLocale;
    const field = document.getElementById('match');
    const panel = document.createElement('section');
    panel.className = preview ? 'first-play first-bridge' : 'first-play';
    panel.setAttribute('aria-labelledby','first-play-title');
    panel.innerHTML = `<header><p><span></span> First Spark <span></span></p>
      <h1 id="first-play-title">Who will cross Ashbridge?</h1>
      <div>${preview ? t('bridgeKnock') : 'Play a card to wake your first companion.'}</div></header>
      ${preview ? `<div class="first-options">
        <button type="button" class="quiet" data-first-film>${icon('play')} Watch the film · <span data-film-time>${clock(duration)}</span></button>
        ${A.portal?.active ? '' : '<button type="button" class="quiet" data-save="enter">Load saved game</button>'}
      </div>
      <div class="first-preview" aria-live="polite" aria-atomic="true">
        <div class="first-stage" aria-hidden="true"><i></i><i></i></div>
        <strong>${t('bridgePick')}</strong>
      </div>` : ''}
      <div class="first-hand">${starters.map(([id,desc]) =>
        `<button type="button" data-starter="${id}" ${preview ? 'aria-pressed="false"' : ''} aria-label="${preview ? 'Preview' : 'Play'} ${cards[id].name} on Ashbridge. ${desc}." style="--element:${factions[cards[id].faction].color}">
          <span class="first-face">${A.cardFace(id,{alive:false})}</span>
          <strong>${cards[id].name}</strong><small>${desc}</small>
        </button>`).join('')}</div>
      ${preview ? '<button type="button" class="primary kalyra-primary first-confirm" disabled>Choose a companion</button>' : ''}
      <footer>Pick one friend. All three are in your starter packs.</footer>`;
    document.body.classList.add('first-battle');
    A.bodies = [];
    // Let the real arena paint behind the three choices. The illustrated board remains
    // playable on a slow connection or during WebGL recovery.
    if (!document.getElementById('arenaStage')?.dataset.live) {
      // The exact same camera and Tripo terrain as the live view below.
      const poster=new Image();
      poster.fetchPriority='high';
      poster.src='assets/arena/ashbridge-'+(matchMedia('(orientation:portrait)').matches?'portrait':'wide')+'.jpg';
    }
    const board = A.stage.arena().then(() => A.arena?.prepare([]));
    const pictures = Array.from(panel.querySelectorAll('img'), img => {
      img.loading = 'eager';
      img.fetchPriority = 'high';
      return img.decode().catch(() => {});
    });
    // The cards are the controls. A cold GPU or a slow terrain request must
    // not keep them behind the opening curtain. Keep warming the same renderer.
    let grace, limit;
    const painted = Promise.race([board.catch(()=>{}),new Promise(resolve=>{grace=setTimeout(resolve,420);})]);
    await Promise.race([Promise.all([painted,...pictures]),new Promise(resolve=>{limit=setTimeout(resolve,4700);})]);
    clearTimeout(grace);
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
    let choice, busy = false;
    const filmButton = panel.querySelector('[data-first-film]');
    filmButton?.addEventListener('click', () => {
      panel.inert = true;
      play(() => { panel.inert = false; filmButton.focus({preventScroll:true}); }, true, {fromResult:true});
    });
    // Give the existing arena one live framing target. No extra canvas or
    // permanent renderer. Brief swipes through the cards only update the art.
    const stage = panel.querySelector('.first-stage');
    let previewTimer;
    const showPreview = () => {
      if (!choice || !panel.isConnected || !A.arena || busy) return;
      clearTimeout(previewTimer);
      const id = choice.dataset.starter;
      A.arena.greet?.(id,stage);
      A.ui.previewStarter(id);
    };
    window.addEventListener('animyth:arena',showPreview);
    panel.addEventListener('click',async e => {
      if (busy || !panel.isConnected) return;
      const button = e.target.closest('[data-starter]');
      if (preview && button) {
        choice = button;
        const id = choice.dataset.starter, name = cards[id].name;
        for (const card of panel.querySelectorAll('[data-starter]')) card.setAttribute('aria-pressed',String(card===choice));
        const confirm = panel.querySelector('.first-confirm');
        confirm.disabled = false;
        confirm.textContent = 'Play ' + name;
        panel.style.setProperty('--first-light',factions[cards[id].faction].color);
        panel.querySelector('header div').textContent = t('bridgeReply_'+id);
        stage.innerHTML = `<img alt="" src="assets/${cards[id].art}">`;
        stage.dataset.starterId=id;
        stage.removeAttribute('data-alive');
        panel.querySelector('.first-preview strong').textContent = t('bridgeRole_'+id);
        clearTimeout(previewTimer);
        previewTimer = setTimeout(showPreview,105);
        window.dispatchEvent(new CustomEvent('animyth:starter-preview',{detail:{id}}));
        return;
      }
      if (preview ? !choice || !e.target.closest('.first-confirm') : !button) return;
      const picked = choice ?? button;
      const id = picked.dataset.starter;
      const from = picked.querySelector('.first-face').getBoundingClientRect();
      busy = true;
      const reserved = await withStarterLock(() => {
        if (!A.collection.openStarter(Math.random,true,id)) return false;
        store.set(PAL,id);
        store.set(SEEN,'1');
        return true;
      });
      if (!reserved) { location.reload(); return; }
      if (preview) window.dispatchEvent(new CustomEvent('animyth:starter-confirm',{detail:{id}}));
      A.funnel?.mark('companion_picked');
      clearTimeout(previewTimer);
      window.removeEventListener('animyth:arena',showPreview);
      A.arena?.greet?.(null);
      document.body.classList.remove('first-battle');
      panel.remove();
      field.inert = false;
      document.querySelector('.topbar').inert = false;
      A.ui.firstPlay(id,from,e.detail===0);
    });
    A.experiments?.start();
  }

  A.intro = { replay: (done, options) => play(done, true, options), companion, withStarterLock,
    filmTime: () => clock(duration), seen: () => Boolean(store.get(SEEN)) };
  window.addEventListener('animyth:boot', async () => {
    if (A.echo?.landing) { A.echo.enter(); return; }
    if (!document.body.classList.contains('opening')) return;
    if (A.homeChapters?.invited()) { A.homeChapters.open(null,true); return; }
    if (A.portal?.active && A.ui.pending()) { A.ui.resume(); return; }
    if (A.collection.read().firstJourney) {
      store.set(PAL,A.collection.read().starterPal);
      store.set(SEEN,'1');
      if (A.collection.read().matches) setTimeout(()=>A.ui.firstPrize(),0);
      else if (!A.ui.pending()) document.getElementById('skipOpening').click();
      return;
    }
    if (A.collection.read().firstGift) {
      if (!store.get(SEEN)) store.set(SEEN,'1');
      return;
    }
    if (store.get(SEEN)) return;
    await A.experiments?.ready;
    if (!A.portal?.active && new URLSearchParams(location.search).get('fromCrossing')==='1' && !A.collection.read().matches &&
        !A.collection.read().starterOpened && !A.awakener.get() && !A.ui.pending()) { firstPlay(true); return; }
    const preview = A.experiments?.enabled('A') && !new URLSearchParams(location.search).has('fullIntro');
    if ((preview || A.portal?.active) && !A.collection.read().matches && !A.collection.read().starterOpened && !A.awakener.get()) {
      firstPlay(preview);
      return;
    }
    play(() => { A.world?.refresh?.(true); });
  });
})();
