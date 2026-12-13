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

  function mount(dialog, page, preface, advance) {
    const shell = dialog.querySelector('.ch-shell'), stage = shell.querySelector('.ch-stage');
    const lines = [preface, page.text].filter(Boolean).map(t => A.chapterScore?.get(t));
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
    if (['rillik','murkit','welcome','stripe','race','home','shelter','dust','friends','letter','hinge','lamp'].includes(film)) {
      stage.classList.add('ch-pair');
    }

    const meter = document.createElement('span');
    meter.className = 'ch-time';
    meter.setAttribute('aria-hidden','true');
    shell.append(meter);
    let controller, video, narration, stopVoice, timeout, timer, retry, progress;
    let timed = false, paused = false, ready = false, elapsed = 0, started, duration, finished;
    const time = () => elapsed + (started == null ? 0 : performance.now() - started);
    function schedule(auto = timed) {
      timed = auto;
      clearTimeout(timer);
      progress?.cancel();
      if (started == null) return;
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
      if (!elapsed) sound?.storyCue?.(page.effect);
      if (!finished) {
        stopVoice = narration?.(elapsed / 1000);
        if (narration && !stopVoice && !elapsed) {
          retry = true;
          icon(voice,'muted','Play narration');
        }
        if (video && !video.ended && (!to || video.currentTime < to)) {
          const {signal} = controller;
          video.play().catch(() => {
            if (started != null && !signal.aborted) stage.classList.remove('ch-playing','ch-waiting');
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
      controller?.abort();
      progress?.cancel();
      progress = null;
      clearTimeout(timeout);
      hold();
      narration = null;
      if (video) {
        video.removeAttribute('src');
        video.load();
        video.remove();
        video = null;
      }
      stage.classList.remove('ch-playing','ch-waiting');
    }
    function loadFilm(signal, small) {
      const clip = video = document.createElement('video');
      clip.muted = clip.defaultMuted = clip.playsInline = clip.disablePictureInPicture = true;
      clip.setAttribute('aria-hidden','true');
      clip.setAttribute('disableRemotePlayback','');
      clip.preload = 'auto';
      clip.className = 'ch-film';
      clip.setAttribute('playsinline','');
      stage.prepend(clip);
      stage.classList.add('ch-waiting');
      return new Promise(resolve => {
        clip.addEventListener('error', () => {
          stage.classList.remove('ch-playing','ch-waiting');
          resolve();
        }, {signal});
        clip.addEventListener('loadedmetadata', () => {
          if (from) clip.currentTime = from;
        }, {signal,once:true});
        clip.addEventListener('canplay', () => resolve(clip), {signal,once:true});
        clip.addEventListener('playing', () => {
          stage.classList.add('ch-playing');
          stage.classList.remove('ch-waiting');
        }, {signal});
        if (to) clip.addEventListener('timeupdate', () => {
          if (clip.currentTime >= to) clip.pause();
        }, {signal});
        clip.src = `assets/story/film/${small ? 'sm' : 'hd'}/${film}.mp4`;
      });
    }
    function start() {
      release();
      controller = new AbortController();
      const {signal} = controller;
      retry = paused = ready = finished = false;
      elapsed = 0;
      pause.hidden = false;
      icon(pause,'pause','Pause this page');
      icon(voice, spoken ? 'voice' : 'muted', spoken ? 'Mute narration' : 'Play narration');
      const shouldSpeak = canSpeak && spoken;
      const moving = film && filmAllowed();
      tools.hidden = !moving && !shouldSpeak;
      let playLine, picture;
      function begin() {
        if (signal.aborted || ready) return;
        ready = true;
        clearTimeout(timeout);
        narration = playLine;
        retry = shouldSpeak && !narration;
        if (retry) icon(voice,'muted','Retry narration');
        if (!picture && video) {
          stage.classList.remove('ch-waiting');
          video.removeAttribute('src');
          video.load();
          video.remove();
          video = null;
        }
        tools.hidden = !narration && !picture;
        const speechTime = narration ? lines.reduce((ms,l) => ms + l[1] + 180, 0) + 540 : 0;
        const length = Number.isFinite(picture?.duration) ? picture.duration : 6;
        const filmTime = picture ? Math.max(0, Math.min(to ?? length, length) - from) * 1000 : 0;
        duration = Math.max(readTime, speechTime, filmTime);
        if (!narration && !picture) paused = false;
        if (picture) picture.playbackRate = Math.max(.8, Math.min(1, filmTime / (duration - 300)));
        run();
      }
      // Never block a choice or auto mode on an unavailable decoder/network.
      timeout = setTimeout(begin, 2300);
      Promise.allSettled([
        shouldSpeak && sound.chapterVoice(lines.map(l => l[0]),signal).then(fn => { playLine = fn; }),
        moving && loadFilm(signal, stage.clientWidth < 740).then(clip => { picture = clip; }),
      ]).then(begin);
    }
    voice.onclick = () => {
      spoken = !spoken || retry;
      if (spoken || !ready) { start(); return; }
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
    return { schedule, close() {
      document.removeEventListener('visibilitychange',visibility);
      release();
    }};
  }
  A.chapterCinema = { mount };
})();
