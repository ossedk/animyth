// A chapter page owns one silent film and just the spoken lines on that page.
// The illustrated stage underneath remains usable even if neither file arrives.
(() => {
  const A = window.Animyth;
  const icons = {
    pause:'M8 5v14M16 5v14',
    play:'M6 4l13 8-13 8z',
    restart:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
    voice:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q6 7 0 14',
    muted:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
  };
  function icon(button, name, label) {
    button.setAttribute('aria-label', label);
    button.title = label;
    button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
  }
  let spoken = true;
  const sound = A.soundscape;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const filmAllowed = () => !reduced() && !navigator.connection?.saveData;

  function newFilm(film, small, from, signal) {
    const clip = document.createElement('video');
    clip.muted = clip.defaultMuted = clip.playsInline = clip.disablePictureInPicture = true;
    clip.setAttribute('aria-hidden','true');
    clip.setAttribute('disableRemotePlayback','');
    clip.preload = 'auto';
    clip.className = 'ch-film';
    clip.setAttribute('playsinline','');
    if (from) clip.addEventListener('loadedmetadata', () => {
      clip.currentTime = from;
    }, {signal,once:true});
    const path = `assets/story/film/${small ? 'sm' : 'hd'}/${film}.mp4`;
    const url = ['bulo','drift','names'].includes(film) ? path+'?v=seven2' : path;
    clip.src = A.portal?.movie?.(url) ?? url;
    return clip;
  }
  function disposeFilm(clip) {
    clip.pause();
    clip.removeAttribute('src');
    clip.load();
    clip.remove();
  }
  // Timecodes in the source shot, independent of screen size and playback speed.
  const accents = {
    vigil:[[1.3,'timber']],crossing:[[2.35,'cinder']],missing:[[2.2,'heartbeat'],[3.5,'heartbeat']],
    bud:[[3.6,'kindle']],choir:[[3.8,'north']],threshold:[[3.1,'flurry']],snowbound:[[3.8,'flurry']],
    silver:[[2.4,'heartbeat']],unwritten:[[4.1,'drop']],counting:[[6.4,'drop']],
    names:[[2.1,'updraft']],message:[[2.9,'kindle']],sheltered:[[6.9,'heartbeat'],[8.3,'heartbeat']],
    coal:[[1.6,'cinder'],[2.12,'cinder'],[3.58,'updraft'],[5.85,'north']],
    boat:[[.86,'timber'],[1.23,'timber'],[2.05,'timber'],[3.14,'reply'],[3.8,'drop']],
  };
  function take(page) {
    const line = A.chapterScore?.get(page.text);
    if (page.effect !== 'seven' || !line) return line;
    // The pair in the boat is the same one that answered Kes at the lake.
    const pal = ['mossum','rillik'].includes(page.cast[0]) ? page.cast[0] : 'ombi';
    return [line[0],line[1],'answer-'+pal];
  }
  function mount(dialog, page, preface, advance, following, prepared) {
    const shell = dialog.querySelector('.ch-shell'), stage = shell.querySelector('.ch-stage');
    const lines = preface ? [A.chapterScore?.get(preface),take(page)] : [take(page)];
    const known = lines.every(Boolean);
    const [,, film, from = 0, to] = lines.at(-1) || [];
    const readTime = Math.max(3150, 1000 + [preface,page.text].filter(Boolean).join(' ').split(/\s+/).length * 245);
    const canSpeak = known && sound?.chapterVoice && sound.supported && sound.on();
    const voice = document.createElement('button');
    voice.type = 'button';
    voice.className = 'ch-media ch-voice';
    const tools = document.createElement('div');
    tools.className = 'ch-transport';
    tools.innerHTML = '<button type="button" class="ch-media" data-play></button><button type="button" class="ch-media" data-restart></button>';
    const [pause, restart] = tools.children;
    icon(restart, 'restart', 'Replay this page');
    if (canSpeak) shell.querySelector('header span').after(voice);
    (page.effect === 'choose' ? shell.querySelector('footer') : stage).append(tools);
    if (film?.startsWith('answer-') || ['ombi','silver','threshold','vigil','sheltered','haven','seven','counting','choir','rillik','murkit','welcome','stripe','race','home','shelter','dust','friends','letter','hinge','lamp'].includes(film)) {
      stage.classList.add('ch-pair');
    }

    const meter = document.createElement('span');
    meter.className = 'ch-time';
    meter.setAttribute('aria-hidden','true');
    shell.append(meter);
    const boat = page.effect==='seven' && stage.querySelector('.ch-boats');
    function lantern(lit) {
      if (!boat) return;
      boat.classList.toggle('ch-unlit',!lit);
      boat.setAttribute('aria-label',lit ? 'All seven boats lit' : 'Six boats lit, one dark');
    }
    const timings = accents[film?.startsWith('coal-')?'coal':film?.startsWith('answer-')?'boat':film] || [];
    let controller, video, narration, stopVoice, timeout, preview, timer, retry, progress;
    // Only the next automatic cut may buffer. Nothing plays offscreen and
    // we never fetch past a decision, a manual page or a metered connection.
    let queued;
    function discard() {
      if (!queued) return;
      queued.controller.abort();
      disposeFilm(queued.clip);
      queued = null;
    }
    function queueCut() {
      if (!following || queued || !video || !filmAllowed() || /2g/.test(navigator.connection?.effectiveType)) return;
      const cue = take(following);
      if (!cue?.[2]) return;
      const controller = new AbortController();
      const clip = newFilm(cue[2],stage.clientWidth < 740,cue[3],controller.signal);
      const line = spoken && canSpeak && sound.on()
        ? sound.chapterVoice([cue[0]],controller.signal).catch(()=>undefined) : null;
      queued = {page:following,controller,clip,line};
    }
    let timed = false, paused = false, ready = false, elapsed = 0, started, duration, finished;
    const time = () => elapsed + (started == null ? 0 : performance.now() - started);
    function schedule(auto = timed) {
      timed = auto;
      clearTimeout(timer);
      progress?.cancel();
      if (!timed) discard();
      if (started == null) return;
      if (timed) queueCut();
      if (timed && !reduced() && meter.animate) {
        progress = meter.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration,fill:'both'});
        progress.currentTime = Math.min(duration,time());
      }
      timer = setTimeout(() => {
        if (timed) advance();
        else {
          finished = true;
          pause.hidden = true;
        }
      }, Math.max(0, duration - time()));
    }
    function hold() {
      progress?.pause();
      elapsed = time();
      started = null;
      clearTimeout(timer);
      video?.pause();
      stopVoice?.();
      stopVoice = null;
    }
    function run() {
      if (!ready || paused || started != null || document.hidden || !dialog.open) return;
      started = performance.now();
      if (!elapsed && !(video && ['seven','smoke'].includes(page.effect))) sound?.storyCue?.(page.effect);
      if (!finished) {
        stopVoice = narration?.(elapsed / 1000);
        if (narration && !stopVoice && !elapsed) {
          retry = true;
          icon(voice,'muted','Play narration');
        }
        if (video && !video.ended && (!to || video.currentTime < to)) {
          const {signal} = controller;
          video.play().catch(() => {
            if (started != null && !signal.aborted) {
              stage.classList.remove('ch-playing','ch-waiting');
              lantern(true);
            }
          });
        }
      }
      schedule();
    }
    function visibility() {
      if (document.hidden) hold();
      else run();
    }
    function release() {
      discard();
      controller?.abort();
      progress?.cancel();
      progress = null;
      clearTimeout(timeout);
      clearTimeout(preview);
      hold();
      narration = null;
      if (video) disposeFilm(video);
      video = null;
      stage.classList.remove('ch-playing','ch-waiting','ch-cut');
    }
    function loadFilm(signal, small, primed) {
      const clip = video = primed || newFilm(film,small,from,signal);
      stage.prepend(clip);
      stage.classList.add('ch-waiting');
      return new Promise(resolve => {
        clip.addEventListener('error', () => {
          stage.classList.remove('ch-playing','ch-waiting');
          lantern(true);
          resolve();
        }, {signal});
        clip.addEventListener('canplay', () => resolve(clip), {signal,once:true});
        clip.addEventListener('playing', () => {
          stage.classList.add('ch-playing');
          stage.classList.remove('ch-waiting');
        }, {signal});
        let hit = 0;
        if (timings.length) clip.addEventListener('timeupdate', () => {
          if (started==null || clip.paused || document.hidden) return;
          if (boat && clip.currentTime>=3.14 && boat.classList.contains('ch-unlit')) lantern(true);
          while (hit<timings.length && clip.currentTime>=timings[hit][0]) {
            const [at,fx] = timings[hit++];
            if (at>=from && clip.currentTime-at<.5) sound?.storyCue?.(fx);
          }
        }, {signal});
        if (to) clip.addEventListener('timeupdate', () => {
          if (clip.currentTime >= to) clip.pause();
        }, {signal});
        if (clip.error) resolve();
        else if (primed && clip.readyState >= 2 && !clip.seeking) {
          stage.classList.add('ch-cut','ch-playing');
          stage.classList.remove('ch-waiting');
          resolve(clip);
        }
      });
    }
    function start() {
      release();
      const primed = prepared;
      prepared = null;
      controller = primed?.controller || new AbortController();
      const {signal} = controller;
      retry = paused = ready = finished = false;
      elapsed = 0;
      pause.hidden = false;
      icon(pause,'pause','Pause this page');
      icon(voice, spoken ? 'voice' : 'muted', spoken ? 'Mute narration' : 'Play narration');
      const shouldSpeak = canSpeak && spoken;
      const moving = film && filmAllowed();
      lantern(!moving);
      if (primed && !moving) disposeFilm(primed.clip);
      tools.hidden = !moving && !shouldSpeak;
      let playLine, picture;
      function begin() {
        if (signal.aborted || ready) return;
        ready = true;
        clearTimeout(timeout);
        clearTimeout(preview);
        narration = playLine;
        retry = shouldSpeak && !narration;
        if (retry) icon(voice,'muted','Retry narration');
        if (!picture) lantern(true);
        if (!picture && video) {
          stage.classList.remove('ch-waiting');
          disposeFilm(video);
          video = null;
        }
        tools.hidden = !narration && !picture;
        const speechTime = narration ? lines.reduce((ms,l) => ms + l[1] + 180, 0) + 540 : 0;
        const length = Number.isFinite(picture?.duration) ? picture.duration : 6;
        const filmTime = picture ? Math.max(0, Math.min(to ?? length, length) - from) * 1000 : 0;
        // Let reactions breathe, but don't leave a short line hanging for the
        // length of an entire master. Never cut a spoken word.
        const beat = Math.max(readTime, speechTime);
        duration = Math.max(beat, Math.min(filmTime,beat+1150));
        if (!narration && !picture) paused = false;
        if (picture) picture.playbackRate = Math.max(.65, Math.min(1, filmTime / Math.max(1,duration - 180)));
        run();
      }
      // A cold decoder may need a few seconds, even after the bytes arrived.
      // Keep choices usable and show the cast while waiting for the first frame.
      if (moving) preview = setTimeout(() => stage.classList.remove('ch-waiting'), 600);
      timeout = setTimeout(begin, moving ? 5500 : 2300);
      Promise.allSettled([
        shouldSpeak && (primed?.line || sound.chapterVoice(lines.map(l => l[0]),signal)).then(fn => { playLine = fn; }),
        moving && loadFilm(signal, stage.clientWidth < 740, primed?.clip).then(clip => { picture = clip; }),
      ]).then(begin);
    }
    voice.onclick = () => {
      spoken = !spoken || retry;
      if (spoken || !ready) { start(); return; }
      discard();
      // Muting a line mid-scene must not rewind the picture or the cues.
      stopVoice?.();
      stopVoice = narration = null;
      tools.hidden = !video;
      icon(voice,'muted','Play narration');
      if (paused && !video) { paused = false; run(); }
    };
    restart.onclick = start;
    pause.onclick = () => {
      paused = !paused;
      icon(pause,paused?'play':'pause',paused?'Resume this page':'Pause this page');
      if (paused) hold();
      else run();
    };
    document.addEventListener('visibilitychange',visibility);
    start();
    return { schedule, close(target) {
      document.removeEventListener('visibilitychange',visibility);
      const transfer = queued && queued.page === target ? queued : null;
      if (transfer) queued = null;
      release();
      return transfer;
    }};
  }
  A.chapterCinema = { mount };
})();
