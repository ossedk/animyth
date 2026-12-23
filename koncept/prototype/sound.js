(() => {
  const Audio = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  let context;
  let output;
  let wind;
  let windGain;
  let sound = true;
  const quietSources = new Set();
  let noiseBuffer;
  let musicBus, score, room, tint, master;
  const musicLevel = 0.42;

  function start() {
    if (!Audio || !sound) return;
    if (!context) {
      context = new Audio();
      output = context.createGain();
      output.gain.value = quietSources.size ? 0.0001 : 0.51;
      // One compressor on the master bus keeps stacked impacts from clipping.
      const limiter = context.createDynamicsCompressor();
      limiter.threshold.value = -14;
      limiter.ratio.value = 5;
      limiter.attack.value = 0.004;
      limiter.release.value = 0.18;
      output.connect(limiter).connect(context.destination);
      master = limiter;
      // The arena's own stone room, made here: short early slaps from the walls and a dark tail. Only blows are sent to it.
      if (context.createConvolver) {
        const length = Math.floor(context.sampleRate*1.15), walls = context.createBuffer(2,length,context.sampleRate);
        for (let ear = 0; ear < 2; ear += 1) {
          const line = walls.getChannelData(ear);
          let soft = 0;
          for (let i = 0; i < length; i += 1) { const k = i/length; soft += (Math.random()*2-1-soft)*(.62-.5*k); line[i] = soft*(1-k)**3.4*(i < context.sampleRate*.011 ? 0 : 1); }
          [.017,.029,.043,.061].forEach((at,i) => { line[Math.floor((at+ear*.004)*context.sampleRate)] += (.7-i*.13)*(i%2 ? -1 : 1); });
        }
        const echo = context.createConvolver(), wet = context.createGain();
        echo.buffer = walls; wet.gain.value = .34;
        room = context.createGain();
        room.connect(echo).connect(wet).connect(output);
      }
      musicBus = context.createGain();
      musicBus.gain.value = musicLevel;
      // Lower music and ambience together under dialogue. Keep game cues and the
      // portal mute on the shared master, independent of the current chapter.
      score = context.createGain();
      score.connect(output);
      // Behind, the theme darkens; ahead, it opens up (see standing).
      tint = context.createBiquadFilter();
      tint.type = 'highshelf';
      tint.frequency.value = 1500;
      tint.gain.value = 0;
      musicBus.connect(tint).connect(score);
      loadSamples();
      startMusic();

      const rate = context.sampleRate;
      noiseBuffer = context.createBuffer(1, rate * 2, rate);
      const samples = noiseBuffer.getChannelData(0);
      for (let index = 0; index < samples.length; index += 1) samples[index] = Math.random() * 2 - 1;

      const filter = context.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 155;
      filter.Q.value = 0.48;
      wind = context.createBufferSource();
      wind.buffer = noiseBuffer;
      wind.loop = true;
      windGain = context.createGain();
      windGain.gain.value = 0.22;
      wind.connect(filter).connect(windGain).connect(score);
      wind.start();
    }
    resumeAudio();
  }

  // Recorded sounds replace the synthesised ones cue by cue as files are added to assets/audio/manifest.json.
  const samples = new Map();
  async function loadSamples() {
    try {
      const manifest = await (await fetch('assets/audio/manifest.json')).json();
      for (const [cue, files] of Object.entries(manifest.cues ?? {})) {
        const buffers = await Promise.all(files.map(async file =>
          context.decodeAudioData(await (await fetch('assets/audio/' + file)).arrayBuffer())));
        samples.set(cue, buffers);
      }
      // Music is fetched last so the short cues are ready first.
      for (const [name, file] of Object.entries(manifest.music ?? {})) trackFiles.set(name, file);
      // A phone holds only the theme it is playing: each one is some thirty megabytes once unpacked.
      for (const name of trackFiles.keys()) if (!handheld || name === scene) await loadTrack(name);
    } catch {
      // No recorded audio yet: every cue falls back to its synthesised version.
    }
  }

  function sample(cues, { pan = 0, volume = 1, after = 0, rate, wet = false } = {}) {
    if (!context || !sound) return false;
    const buffers = cues.map(cue => samples.get(cue)).find(Boolean);
    if (!buffers) return false;
    const source = context.createBufferSource();
    const gain = context.createGain();
    const stereo = context.createStereoPanner();
    source.buffer = buffers[Math.floor(Math.random() * buffers.length)];
    // A little pitch variation keeps repeated hits from sounding identical.
    source.playbackRate.value = (rate ?? 1) * (0.96 + Math.random() * 0.08);
    gain.gain.value = volume;
    stereo.pan.value = pan;
    source.connect(gain).connect(stereo).connect(output);
    if (wet && room) stereo.connect(room);
    source.start(context.currentTime + after);
    return true;
  }

  // The cut is already aligned to contact. Never play a late arrival over the next hit.
  const strikeLoads=new Set(),recentStrikes=new Set();
  async function prepareStrike(id){
    if(!sound||!context||!Animyth.cards?.[id]||strikeLoads.has(id))return;
    const cue='strike/'+id;
    if(samples.has(cue)){
      recentStrikes.delete(cue);recentStrikes.add(cue);return;
    }
    strikeLoads.add(id);
    try{
      const response=await fetch('assets/audio/strikes/'+id+'.mp3?v=1');
      if(!response.ok)return;
      const buffer=await context.decodeAudioData(await response.arrayBuffer());
      samples.set(cue,[buffer]);recentStrikes.add(cue);
      while(recentStrikes.size>(handheld?12:24)){
        const oldest=recentStrikes.values().next().value;
        samples.delete(oldest);recentStrikes.delete(oldest);
      }
    }catch{ /* The procedural accent and ordinary clash are always available. */ }
    finally{strikeLoads.delete(id)}
  }

  // Every creature shares its faction's call, shifted to a pitch of its own so no two sound alike.
  function cry(id, options = {}) {
    const card = Animyth.cards?.[id];
    if (!card) return false;
    const large = card.cost >= 4 || card.rarity === 'legendary';
    let hash = 0;
    for (const letter of id) hash = (hash * 31 + letter.charCodeAt(0)) % 997;
    const rate = (large ? 0.86 : 0.92) + (hash % 25) / 100;
    return sample([id + '-cry', 'cry-' + card.faction + '-' + (large ? 'large' : 'small')], { rate, ...options });
  }

  // Composed themes loop with a short crossfade, one per scene: "menu" for packs and the collection, "battle" in a match.
  const tracks = new Map(), trackFiles = new Map(), trackLoads = new Map();
  const handheld = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 820 || new URLSearchParams(location.search).has('handheld');
  let scene = 'menu';
  function loadTrack(name) {
    if (tracks.has(name) || !trackFiles.has(name) || !context) return Promise.resolve();
    if (!trackLoads.has(name)) trackLoads.set(name, fetch('assets/audio/' + trackFiles.get(name))
      .then(response => response.arrayBuffer()).then(data => context.decodeAudioData(data)).then(buffer => {
        if (handheld && name !== scene) return;
        if (handheld) tracks.clear();
        tracks.set(name, buffer);
        playScene();
      }).catch(() => {}).finally(() => trackLoads.delete(name)));
    return trackLoads.get(name);
  }
  let playing;
  function loopTrack(state, buffer, when, first) {
    const overlap = 2.5;
    const source = context.createBufferSource();
    const fade = context.createGain();
    const end = when + buffer.duration;
    state.loops = [...(state.loops ?? []),when].slice(-2);
    source.buffer = buffer;
    source.connect(fade).connect(state.gain);
    fade.gain.setValueAtTime(first ? 1 : 0, when);
    if (!first) fade.gain.linearRampToValueAtTime(1, when + overlap);
    fade.gain.setValueAtTime(1, end - overlap);
    fade.gain.linearRampToValueAtTime(0, end);
    source.start(when);
    state.sources.push(source);
    if (state.sources.length > 2) state.sources.shift();
    state.timer = setTimeout(() => loopTrack(state, buffer, end - overlap, false),
      Math.max(0, end - overlap - context.currentTime - 1) * 1000);
  }

  function playScene() {
    if (!context || playing?.name === scene) return;
    const buffer = tracks.get(scene);
    if (playing) {
      const old = playing;
      clearTimeout(old.timer);
      old.gain.gain.setTargetAtTime(0, context.currentTime, 0.5);
      setTimeout(() => old.sources.forEach(source => { try { source.stop(); } catch {} }), 2500);
      playing = null;
    }
    if (!buffer) return;
    if (music) music.bus.gain.setTargetAtTime(0, context.currentTime, 0.4);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0, context.currentTime);
    gain.gain.linearRampToValueAtTime(1, context.currentTime + 1.6);
    gain.connect(musicBus);
    playing = { name: scene, gain, sources: [] };
    loopTrack(playing, buffer, context.currentTime + 0.05, true);
  }

  // Realm ambience on the world globe: one looping bed at a time, fetched when first asked for.
  const beds = new Map();
  let bed;
  function ambience(name) {
    if (!context || !sound) return;
    if ((bed?.name ?? null) === (name ?? null)) return;
    if (bed) {
      const old = bed;
      old.gain.gain.setTargetAtTime(0, context.currentTime, 0.45);
      setTimeout(() => { try { old.source?.stop(); } catch {} }, 2400);
    }
    bed = null;
    musicBus.gain.setTargetAtTime(name ? musicLevel * 0.5 : musicLevel, context.currentTime, 0.6);
    if (!name) return;
    const state = bed = { name, gain: context.createGain() };
    state.gain.gain.value = 0;
    state.gain.connect(score);
    if (handheld) for (const other of [...beds.keys()]) if (other !== name) beds.delete(other);
    if (!beds.has(name)) beds.set(name, fetch('assets/audio/realm-' + name + '.mp3')
      .then(response => response.arrayBuffer()).then(data => context.decodeAudioData(data)));
    beds.get(name).then(buffer => {
      if (bed !== state) return;
      const source = state.source = context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.loopStart = 0.06;
      source.loopEnd = buffer.duration - 0.06;
      source.connect(state.gain);
      source.start();
      state.gain.gain.setTargetAtTime(0.62, context.currentTime, 0.7);
    }).catch(() => { beds.delete(name); });
  }

  function setScene(name) {
    scene = name;
    standing({ lead:0, round:1 });
    playScene();
    if (handheld && !tracks.has(name)) { tracks.clear(); void loadTrack(name); }
  }

  // A quiet generated bed until a composed theme is dropped in as the "music" cue. It thickens as rounds pass.
  let music;
  function startMusic() {
    if (music || !context) return;
    const bus = context.createGain();
    bus.gain.value = 0.0;
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    bus.connect(filter).connect(score);
    const voices = [0, 1, 2].map(() => {
      const pair = [-4, 4].map(detune => {
        const oscillator = context.createOscillator();
        oscillator.type = 'sawtooth';
        oscillator.detune.value = detune;
        oscillator.connect(bus);
        oscillator.start();
        return oscillator;
      });
      return pair;
    });
    const chords = [[73.42, 110, 174.61], [58.27, 116.54, 174.61], [65.41, 98, 196], [55, 110, 164.81]];
    let step = 0;
    const advance = () => {
      if (!context) return;
      const chord = chords[step % chords.length];
      voices.forEach((pair, index) => pair.forEach(oscillator =>
        oscillator.frequency.setTargetAtTime(chord[index], context.currentTime, 1.2)));
      step += 1;
    };
    advance();
    music = { bus, filter, timer: setInterval(advance, 6400) };
    if (playing) return;
    bus.gain.setTargetAtTime(0.035, context.currentTime, 2.5);
  }

  // Raised once the last round is called (see finalRound), so a round's own swell never pulls it back down.
  let lifted = false;
  function intensity(round, margin = 0, special = false) {
    if (!music || !context) return;
    if (round <= 1) lifted = false;
    const close = round >= 3 && margin <= 1;
    const level = Math.max(0, Math.min(1, (round - 1) / 5 + (close ? .22 : 0) + (special ? .16 : 0)));
    if (playing) {
      // The composed theme swells a little as the match nears its end.
      musicBus.gain.setTargetAtTime(musicLevel * (1 + level * 0.3) * (lifted ? 1.25 : 1), context.currentTime, 1.5);
      return;
    }
    music.filter.frequency.setTargetAtTime((520 + level * 1500) * (lifted ? 1.35 : 1), context.currentTime, 1.5);
    music.bus.gain.setTargetAtTime((0.035 + level * 0.03) * (lifted ? 1.35 : 1), context.currentTime, 1.5);
  }

  // The music knows how the match stands. The battle theme goes at 112.07 beats a minute with its first beat 73 ms in, so
  // drums can be laid on top of it, exactly on the beat: none in the opening rounds, a slow pulse from the middle of the
  // match, every beat in the next to last round and twice as tight in the last. Behind, they are deep and the theme is dark;
  // ahead, there is a bright shaker between the beats.
  const beat = 60/112.07, firstBeat = .073;
  const table = { lead:0, round:1, rounds:6, pulse:0 };
  let drummer = null, drummed = 0;
  function standing({ lead = 0, round = 1, rounds = 6 } = {}) {
    const left = rounds-round;
    Object.assign(table,{ lead, round, rounds, pulse: scene !== 'battle' || round < 3 ? 0 : left <= 0 ? 3 : left === 1 ? 2 : 1 });
    if (!context || !tint) return;
    const far = Math.min(1,Math.abs(lead)/3);
    tint.gain.setTargetAtTime(scene !== 'battle' || !lead ? 0 : lead < 0 ? -4-5*far : 1.5+1.5*far, context.currentTime, .9);
    if (table.pulse && !drummer) { drummed = context.currentTime; drummer = setInterval(drum,220); }
    else if (!table.pulse && drummer) { clearInterval(drummer); drummer = null; }
  }
  function strike(at, { pitch, end, seconds, volume, air = 0 }) {
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(.0001,at);
    envelope.gain.linearRampToValueAtTime(volume,at+.004);
    envelope.gain.exponentialRampToValueAtTime(.0001,at+seconds);
    envelope.connect(musicBus);
    let source;
    if (air) {
      const filter = context.createBiquadFilter();
      filter.type = 'bandpass'; filter.frequency.value = pitch; filter.Q.value = air;
      source = context.createBufferSource(); source.buffer = noiseBuffer;
      source.connect(filter).connect(envelope); source.start(at,Math.random(),seconds);
    } else {
      source = context.createOscillator();
      source.frequency.setValueAtTime(pitch,at);
      source.frequency.exponentialRampToValueAtTime(end,at+seconds*.6);
      source.connect(envelope); source.start(at); source.stop(at+seconds+.02);
    }
    source.onended = () => envelope.disconnect();
  }
  function drum() {
    if (!sound || !context || context.state !== 'running' || playing?.name !== 'battle' || !playing.loops) return;
    const now = context.currentTime, until = now+.55, half = beat/2;
    if (drummed < now) drummed = now;
    // While one pass of the theme fades into the next, the newer one leads once it is the louder.
    const loop = playing.loops.findLast((when,index) => index === 0 || when+1.25 <= now) ?? playing.loops[0], start = loop+firstBeat;
    const { lead, pulse } = table, low = lead < 0 ? 62 : 82;
    for (let n = Math.max(0,Math.ceil((drummed-start)/half)); start+n*half < until; n++) {
      const at = start+n*half, inBar = n%8, on = n%2 === 0;
      if (at < now) continue;
      const deep = inBar === 0 || pulse === 3 && inBar === 3;
      if (deep || pulse >= 2 && inBar === 4) strike(at,{ pitch:low*1.7, end:low*.6, seconds:.34, volume:inBar === 0 ? .62 : .46 });
      else if (pulse >= 2 && on) strike(at,{ pitch:low*2.5, end:low*1.3, seconds:.16, volume:.26 });
      else if (pulse === 3) strike(at,{ pitch:low*3.1, end:low*1.8, seconds:.10, volume:.17 });
      if (lead > 0 && !on) strike(at,{ pitch:6800, seconds:.07, volume:.10+.03*pulse, air:1.1 });
      if (lead < 0 && inBar === 1) strike(at,{ pitch:low*1.5, end:low*.55, seconds:.28, volume:.34 });
    }
    drummed = until;
  }

  // Blows can follow each other closely. A second dip starts from the level the music really has, not from the first dip,
  // or each exchange would leave the theme a little quieter.
  let dip = null;
  function duck(seconds = 1.2, depth = playing ? .4 : .35) {
    if (!music || !context) return;
    const gain = (playing ? musicBus : music.bus).gain, at = context.currentTime;
    const open = dip && dip.gain === gain && at < dip.until;
    const level = open ? dip.level : gain.value;
    if (open) gain.cancelScheduledValues(at);
    gain.setTargetAtTime(level * depth, at, 0.05);
    gain.setTargetAtTime(level, at + seconds, 0.4);
    dip = { gain, level, until: at + seconds + 1.4 };
  }
  // What is heard, for a clip of a duel. Nothing when the sound is off.
  function tap() {
    if (!context || !sound || !context.createMediaStreamDestination) return null;
    const ear = context.createMediaStreamDestination();
    master.connect(ear);
    return { stream:ear.stream, close() { try { master.disconnect(ear); } catch {} } };
  }
  // Silence before a great blow. The music is not faded back in: it returns with the blow itself (see impactLayer).
  let held = 0;
  // The wind over the ravine stops with it, or there would be no silence at all.
  const hold = seconds => {
    duck(seconds, .06);
    if (!context || !score) return;
    const at = context.currentTime;
    held = at+seconds+.6;
    score.gain.setTargetAtTime(.10,at,.035);
    score.gain.setTargetAtTime(1,at+seconds,.12);
  };
  function release() {
    if (!held || !dip || !context) return false;
    const open = context.currentTime < held;
    score.gain.cancelScheduledValues(context.currentTime);
    score.gain.setTargetAtTime(1,context.currentTime,.02);
    held = 0;
    if (!open) return false;
    const { gain, level } = dip, at = context.currentTime;
    gain.cancelScheduledValues(at);
    gain.setTargetAtTime(level*1.3,at,.025);
    gain.setTargetAtTime(level,at+.45,.35);
    dip.until = at+1.5;
    return true;
  }
  function tension(seconds = 1) {
    if (!context || !sound) return;
    const length = Math.max(.4, Math.min(3, seconds));
    grit({ pitch: 170, end: 1500, duration: length, volume: 0.045, wet: true });
    tone({ pitch: 55, end: 82, duration: length, volume: 0.09, attack: length * .7, wet: true });
    for (let beat = 0; beat * .42 < length - .2; beat += 1) tone({ pitch: 62, end: 38, after: beat * .42, duration: .2, volume: .13 + beat * .02, attack: .006 });
  }

  function tone({ wave = 'sine', pitch, end = pitch, after = 0, duration = 0.3, volume = 0.1, pan = 0, attack = Math.min(0.04, duration * 0.16), wet = false }) {
    if (!context || !sound) return;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const stereo = context.createStereoPanner();
    const time = context.currentTime + after;
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(pitch, time);
    oscillator.frequency.exponentialRampToValueAtTime(end, time + duration);
    envelope.gain.setValueAtTime(0.001, time);
    envelope.gain.linearRampToValueAtTime(volume, time + attack);
    envelope.gain.exponentialRampToValueAtTime(0.001, time + duration);
    stereo.pan.value = pan;
    oscillator.connect(envelope).connect(stereo).connect(output);
    if (wet && room) stereo.connect(room);
    oscillator.start(time);
    oscillator.stop(time + duration + 0.02);
  }

  function grit({ pitch, end, after = 0, duration, volume, pan = 0, wet = false }) {
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const envelope = context.createGain();
    const stereo = context.createStereoPanner();
    const time = context.currentTime + after;
    source.buffer = noiseBuffer;
    filter.type = 'bandpass';
    filter.Q.value = 0.78;
    filter.frequency.setValueAtTime(pitch, time);
    filter.frequency.exponentialRampToValueAtTime(end, time + duration);
    envelope.gain.setValueAtTime(0.001, time);
    envelope.gain.linearRampToValueAtTime(volume, time + Math.min(0.02, duration * 0.17));
    envelope.gain.exponentialRampToValueAtTime(0.001, time + duration);
    stereo.pan.value = pan;
    source.connect(filter).connect(envelope).connect(stereo).connect(output);
    if (wet && room) stereo.connect(room);
    source.start(time, Math.random() * 0.51, duration);
  }

  function wake(id, pan = 0) {
    if (!context || !sound) return;
    if (cry(id, { pan })) return;
    const stone = id === 'tuffel' || id === 'skifer';
    const pitch = stone ? 97 : 149;
    tone({ wave: 'triangle', pitch, end: pitch * 1.53, duration: 0.64, volume: 0.094, pan });
    tone({ pitch: pitch * 2.3, end: pitch * 3.13, after: 0.1, duration: 0.51, volume: 0.045, pan });
    grit({ pitch: stone ? 570 : 1400, end: stone ? 90 : 420, after: 0.39, duration: 0.38, volume: 0.40, pan });
    tone({ pitch: 75, end: 31, after: 0.42, duration: 0.36, volume: 0.43, pan });
    tone({ pitch: stone ? 911 : 1132, end: stone ? 687 : 814, after: 0.53, duration: 0.6, volume: 0.075, pan });
  }

  function play(phase) {
    if (!context || !sound) return;
    if (phase.name === 'reveal') {
      phase.events.filter(event => event.type === 'play').forEach((event, index) => {
        const pan = (event.lane - 1) * 0.48;
        if (sample(['card-play'], { pan, after: index * 0.12, volume: 0.8 })) {
          if (index < 2) cry(event.id, { pan, after: 0.3 + index * 0.4, volume: 0.75 });
          return;
        }
        grit({ pitch: 1450, end: 260, after: index * 0.09, duration: 0.26, volume: 0.25, pan });
        tone({ pitch: 178, end: 88, after: 0.05 + index * 0.09, duration: 0.28, volume: 0.16, pan });
      });
    }
    if (phase.name === 'awaken') {
      const wakeEvents = phase.events.filter(event => event.type === 'wake');
      const focus = wakeEvents.find(event => event.id === 'tuffel') ?? wakeEvents.find(event => event.side === 0) ?? wakeEvents[0];
      if (focus) {
        const pan = (focus.lane - 1) * 0.45;
        if (sample(['awaken'], { pan })) {
          duck(1.2);
          cry(focus.id, { pan, after: 0.45, volume: 0.85 });
        } else wake(focus.id, pan);
      }
    }
    if (phase.name === 'clash') {
      phase.events.filter(event => event.damage.some(Boolean)).forEach((event, order) => {
        const pan = (event.lane - 1) * 0.64;
        const after = 0.145 + order * 0.045;
        const heavy = event.damage.reduce((sum, hit) => sum + (hit || 0), 0) >= 4;
        if (sample([heavy ? 'clash-heavy' : 'clash-light', 'clash-light'], { pan, after, volume: heavy ? 1 : 0.85 })) {
          if (heavy) duck(0.7);
          return;
        }
        grit({ pitch: 975, end: 110, after, duration: 0.29, volume: 0.34, pan });
        tone({ wave: 'triangle', pitch: 101, end: 43, after, duration: 0.27, volume: 0.19, pan });
      });
    }
    if (phase.name === 'score' && sample(['score'], { volume: 0.8 })) return;
    if (phase.name === 'score') {
      [392, 523.25, 587].forEach((pitch, index) => tone({ pitch, after: index * 0.072, duration: 0.24, volume: 0.05 }));
    }
  }

  function muteToggle() {
    sound = !sound;
    if (sound) {
      start();
      if (Animyth.live?.session?.()) prepareLiveClock();
    } else stopLiveClock();
    if (output) output.gain.setTargetAtTime(sound && !quietSources.size ? 0.51 : 0.0001, context.currentTime, 0.05);
    return sound;
  }

  // Closing a story must not undo the portal's mute.
  function hush(on, source = 'portal') {
    if (on) quietSources.add(source); else quietSources.delete(source);
    if (on) stopLiveClock();
    if (output) output.gain.setTargetAtTime(sound && !quietSources.size ? 0.51 : 0.0001, context.currentTime, 0.05);
  }

  function finish(result) {
    if (!context || !sound) return;
    duck(3);
    if (sample([result > 0 ? 'finish-win' : result === 0 ? 'finish-draw' : 'finish-lose'], { rate: 1 })) return;
    const chord = result > 0 ? [196, 293.66, 392, 493.88] : result === 0 ? [174.61, 261.63, 329.63] : [146.83, 220, 164.81];
    chord.forEach((pitch, index) => tone({ pitch, after: index * 0.115, duration: 0.61, volume: 0.12 }));
  }

  function bridgeCue(kind, id) {
    const slate = id === 'skifer';
    const pan = slate ? -.12 : .12;
    const ring = (pitch,end,duration,volume,after=0,wave='sine') =>
      tone({ pitch,end,duration,volume,after,wave,pan });
    const dust = (pitch,end,duration,volume,after=0) =>
      grit({ pitch,end,duration,volume,after,pan });
    if (kind === 'entrance-charge') {
      if (slate) {
        ring(55,83,.63,.17,0,'triangle');
        dust(218,732,.43,.13,.09);
      } else {
        ring(261.63,392,.54,.088);
        ring(392,523.25,.65,.067,.078);
        dust(950,4100,.52,.09);
      }
    } else if (kind === 'entrance-open') {
      if (slate) {
        dust(1200,154,.25,.34);
        dust(640,92,.40,.26,.12);
        ring(103,44,.39,.27,0,'triangle');
      } else {
        dust(3730,830,.58,.20);
        [392,523.25,659.25].forEach((pitch,index)=>ring(pitch,pitch*1.03,.49,.09-index*.012,index*.055));
      }
    } else if (kind === 'entrance-step' || kind === 'entrance-settle') {
      if (slate) {
        dust(605,118,.24,.31);
        ring(98,43,.23,.22,0,'triangle');
        dust(2140,790,.17,.095,.074);
      } else {
        dust(2700,840,.26,.145);
        ring(kind === 'entrance-step' ? 294 : 349,168,.19,.085,0,'triangle');
        ring(698,587,.33,.06,.044);
      }
    } else if (kind === 'portal') {
      dust(slate ? 464 : 2720,slate ? 93 : 560,.52,.30);
      ring(slate ? 131 : 523,slate ? 78 : 392,.49,.13);
      ring(slate ? 263 : 659,slate ? 234 : 587,.44,.079,.12);
    } else if (kind === 'land') {
      dust(slate ? 729 : 1890,slate ? 134 : 710,.15,slate ? .27 : .17);
      ring(slate ? 114 : 255,slate ? 54 : 118,.14,.15,0,'triangle');
    } else if (kind === 'swing') {
      dust(slate ? 440 : 1510,slate ? 143 : 275,.29,.26);
      ring(slate ? 99 : 280,slate ? 145 : 390,.23,.12,0,'triangle');
    } else if (kind === 'slam') {
      dust(701,150,.25,.35);
      ring(109,49,.33,.32,0,'triangle');
    } else if (kind === 'impact') {
      dust(slate ? 890 : 1620,slate ? 155 : 370,.15,.28);
      ring(slate ? 128 : 403,slate ? 57 : 208,.21,.23,0,'triangle');
      if (!slate) ring(772,506,.15,.075,.035);
    } else if (kind === 'charge' || kind === 'awake') {
      const notes = slate ? [130.81,196,261.63] : [349.23,440,523.25];
      notes.forEach((pitch,i)=>ring(pitch,pitch*.995,.42,.12-i*.022,i*.068,'triangle'));
      dust(slate ? 599 : 3100,slate ? 211 : 860,.46,.21);
      if (kind === 'awake') ring(slate ? 103 : 698,slate ? 55 : 523,.61,.16,.13);
    } else if (kind === 'fall') {
      dust(slate ? 982 : 1420,slate ? 141 : 299,.36,.25);
      ring(slate ? 131 : 268,slate ? 53 : 110,.30,.15);
    }
  }

  const rosterVoices = {
    askefroe: { pitch:233, noise:1820, weight:.32, interval:1.55, wave:'triangle' },
    revling: { pitch:311, noise:2280, weight:.27, interval:1.21, wave:'sine' },
    rillik: { pitch:370, noise:1640, weight:.34, interval:1.62, wave:'sine' },
    brontik: { pitch:147, noise:970, weight:.55, interval:1.82, wave:'triangle' },
    glintfin: { pitch:494, noise:2750, weight:.26, interval:1.41, wave:'sine' },
    cindervale: { pitch:329, noise:1360, weight:.29, interval:1.73, wave:'sine' },
    plumm: { pitch:277, noise:1140, weight:.30, interval:1.43, wave:'triangle' },
    bulo: { pitch:164, noise:630, weight:.52, interval:1.34, wave:'sine' },
    olumo: { pitch:440, noise:3100, weight:.26, interval:1.50, wave:'sine' },
    agerly: { pitch:294, noise:1450, weight:.30, interval:1.67, wave:'triangle' },
    vexara: { pitch:208, noise:490, weight:.37, interval:1.41, wave:'sine' },
    kazrith: { pitch:101, noise:790, weight:.72, interval:1.92, wave:'triangle' },
  };

  const entranceVoices = {
    askefroe: { notes:[1.38,1.82,1.17], beat:.060, sweep:1.55, foot:.79, pan:-.19, texture:[1.69,.55] },
    revling:  { notes:[1.41,1.05,1.69], beat:.105, sweep:1.69, foot:.43, pan:.28, texture:[.31,1.31] },
    plumm:    { notes:[1.19,.88,1.64], beat:.115, sweep:.64, foot:.72, pan:-.30, texture:[.77,.21] },
    bulo:     { notes:[.75,1.49,2.14], beat:.085, sweep:2.17, foot:.38, pan:.24, texture:[.44,2.06] },
    olumo:    { notes:[1,1.50,2.24], beat:.063, sweep:1.21, foot:1.48, pan:.16, texture:[1.48,.78] },
    agerly:   { notes:[.51,.75,1.12], beat:.122, sweep:1.34, foot:.48, pan:-.18, texture:[.88,.41] },
    vexara:   { notes:[2.16,1.26,.68], beat:.096, sweep:.52, foot:.83, pan:.31, texture:[1.47,.30] },
    kazrith:  { notes:[.72,.53,.42], beat:.142, sweep:.47, foot:.37, pan:-.12, texture:[1.91,.15] },
  };

  function entranceCue(kind, id) {
    const voice = entranceVoices[id];
    if (!voice) return false;
    const { pitch, noise, weight, wave } = rosterVoices[id];
    const { notes, beat, sweep, foot, pan, texture } = voice;
    const note = (ratio,end,duration,volume,after=0,stereo=pan) =>
      tone({ wave, pitch:pitch*ratio, end:pitch*end, duration, volume, after, pan:stereo });
    const rustle = (duration,volume,after=0) =>
      grit({ pitch:noise*texture[0], end:noise*texture[1], duration, volume, after, pan });
    switch (kind) {
      case 'entrance-charge':
        note(notes[0]*.63,notes[0],.37,.084);
        rustle(.30,.12,.08);
        break;
      case 'entrance-open':
        notes.forEach((ratio,i)=>note(ratio,ratio*sweep,.23+beat,.13-i*.023,i*beat,i===1 ? -pan : pan));
        rustle(.47,.23);
        break;
      case 'entrance-step':
        note(foot*1.72,foot,.13+weight*.23,.19+weight*.11);
        rustle(.12+weight*.30,.22);
        break;
      case 'entrance-settle':
        note(notes[2],notes[1]*.83,.32,.068);
        note(notes[0],notes[0]*.79,.27,.040,beat,-pan);
        break;
      case 'strike-accent':
        note(notes[1],notes[2]*sweep,.15+beat,.13);
        note(foot*1.4,foot,.16+weight*.25,.15,beat,-pan);
        rustle(.23+weight*.28,.23);
        break;
      default:
        return false;
    }
    return true;
  }

  function rosterCue(kind,{pitch,noise,weight,interval,wave}) {
    const ring = (start,end,duration,volume,after=0)=>tone({wave,pitch:start,end,duration,volume,after});
    const texture = (start,end,duration,volume)=>grit({pitch:start,end,duration,volume});
    switch (kind) {
      case 'portal':
        ring(pitch*.72,pitch*interval,.53,.105);
        texture(noise,noise*.23,.47,.18);
        break;
      case 'swing':
        ring(pitch,pitch*interval,.22,.11);
        texture(noise*1.29,noise*.39,.27,.25);
        break;
      case 'impact':
      case 'fall':
      case 'land':
      case 'slam':
        ring(pitch*.73,pitch*.20,.19+weight*.23,.13+weight*.16);
        texture(noise,noise*.17,.14+weight*.21,.19+weight*.13);
        break;
      case 'charge':
      case 'awake':
        [1,interval,2].forEach((ratio,i)=>ring(pitch*ratio,pitch*ratio*.997,.49,.108-i*.018,i*.085));
        texture(noise*.60,noise*1.37,.46,.17);
        break;
    }
  }

  // Laid over every clash: a sharp crack, a body, a low weight that grows with the blow, and a short tail.
  function impactLayer(weight = .5) {
    if (!context || !sound) return;
    const vary = 0.92 + Math.random() * 0.16;
    if (!release()) duck(0.5 + weight * 0.5);
    grit({ pitch: 5200 * vary, end: 1800, duration: 0.045, volume: 0.22 + weight * 0.12, wet: true });
    tone({ wave: 'triangle', pitch: 210 * vary, end: 70, duration: 0.16 + weight * 0.08, volume: 0.2 + weight * 0.14, attack: 0.004, wet: true });
    tone({ pitch: 74 * vary, end: 30, duration: 0.3 + weight * 0.3, volume: 0.16 + weight * 0.34, attack: 0.006, wet: true });
    grit({ pitch: 520 * vary, end: 110, after: 0.04, duration: 0.3 + weight * 0.25, volume: 0.07 + weight * 0.08, wet: true });
  }

  // What the attack is made of, under the recorded strike: a thrown key rings, a slab cracks, a drop splashes. `seed` gives
  // every legend its own pitch and rhythm, so two that fight with the same stuff still do not sound the same.
  const ring = { metal:[1,2.76,5.4], glass:[1,2.32,4.25], wood:[1,1.62], stone:[1,1.38] };
  function material(kind, moment, { lane = 1, side = 0, weight = .5, seed = 0 } = {}) {
    if (!context || !sound || !kind) return;
    const pan = Math.max(-1,Math.min(1,(lane-1)*.34+(side ? .12 : -.12))), own = (seed>>>0)%1000/1000, step = 2**((Math.floor(own*9)-4)/12), late = .02+own*.035;
    const loud = (.55+weight*.45)*(moment === 'launch' ? 2.1 : 2.8);
    if (moment === 'launch') {
      const [from,to] = { metal:[1700,4300], glass:[2600,6200], wood:[420,1150], stone:[190,520], paper:[900,2600], water:[520,1500], spark:[700,3600] }[kind] ?? [600,1800];
      grit({ pitch:from*step, end:to*step, duration:.26+own*.14, volume:.050*loud, pan, wet:true });
      if (kind === 'metal' || kind === 'glass') tone({ pitch:920*step, end:1180*step, duration:.22, volume:.014*loud, pan, attack:.05, wet:true });
      if (kind === 'water') tone({ pitch:260*step, end:620*step, duration:.16, volume:.026*loud, pan, wet:true });
      return;
    }
    switch (kind) {
      case 'metal': ring.metal.forEach((part,i) => tone({ pitch:540*step*part, end:534*step*part, duration:.62-i*.15, volume:.052*loud/(i+1), pan, attack:.002, wet:true })); grit({ pitch:6200, end:2600, duration:.05, volume:.08*loud, pan, wet:true }); break;
      case 'glass': ring.glass.forEach((part,i) => tone({ pitch:1180*step*part, end:1172*step*part, after:i*late, duration:.50-i*.10, volume:.034*loud/(i+1), pan, attack:.002, wet:true })); [0,1,2].forEach(i => grit({ pitch:7400-i*900, end:5200, after:.03+i*late, duration:.05, volume:.034*loud, pan, wet:true })); break;
      case 'wood': ring.wood.forEach((part,i) => tone({ wave:'triangle', pitch:330*step*part, end:236*step*part, duration:.12, volume:.095*loud/(i+1), pan, attack:.002, wet:true })); grit({ pitch:1500*step, end:480, duration:.07, volume:.09*loud, pan, wet:true }); tone({ wave:'triangle', pitch:410*step, end:300*step, after:.07+late, duration:.09, volume:.032*loud, pan, attack:.002, wet:true }); break;
      case 'stone': grit({ pitch:980*step, end:170, duration:.17, volume:.15*loud, pan, wet:true }); ring.stone.forEach(part => tone({ wave:'triangle', pitch:128*step*part, end:62*step, duration:.17, volume:.07*loud, pan, attack:.003, wet:true })); [0,1,2].forEach(i => grit({ pitch:(1500-i*320)*step, end:520, after:.11+i*(.05+late), duration:.045, volume:(.055-i*.013)*loud, pan, wet:true })); break;
      case 'water': grit({ pitch:1400*step, end:420, duration:.30, volume:.11*loud, pan, wet:true }); [0,1,2].forEach(i => tone({ pitch:(380+i*170)*step, end:(720+i*230)*step, after:.05+i*(.045+late), duration:.075, volume:.034*loud, pan, wet:true })); break;
      case 'paper': grit({ pitch:3100*step, end:1200, duration:.13, volume:.075*loud, pan, wet:true }); grit({ pitch:2200*step, end:700, after:.08+late, duration:.24, volume:.036*loud, pan, wet:true }); break;
      default: grit({ pitch:2400*step, end:260, duration:.36, volume:.12*loud, pan, wet:true }); [0,1,2,3].forEach(i => grit({ pitch:(3900-i*520)*step, end:2400, after:.10+i*(.038+late), duration:.022, volume:.055*loud, pan, wet:true })); tone({ pitch:96*step, end:44, duration:.34, volume:.09*loud, pan, attack:.01, wet:true });
    }
  }

  // A foot, a hoof, a tail or a wing against the ground of this realm. `body` is what the legend is made of, `place` what it
  // walks on. Quiet by design: it is felt under the music, and two legends walking at once never become a clatter.
  const floors = {
    ember:{ pitch:620, end:150, grain:.05 }, tide:{ pitch:1250, end:380, grain:.09, wet:true }, grove:{ pitch:360, end:120, grain:.10 },
    lumen:{ pitch:1500, end:700, grain:.04, bell:1318 }, veil:{ pitch:480, end:170, grain:.14 }, bastion:{ pitch:880, end:210, grain:.05 },
  };
  let lastStep = 0;
  function step({ gait = 'trot', body = 'stone', place = 'bastion', weight = .5, lane = 1, side = 0, seed = 0, foot = 0 } = {}) {
    if (!context || !sound || context.currentTime-lastStep < .05) return;
    lastStep = context.currentTime;
    const pan = Math.max(-1,Math.min(1,(lane-1)*.34+(side ? .16 : -.16))), own = 2**((((seed>>>0)%7)-3)/12)*(foot%2 ? .94 : 1.03);
    const floor = floors[place] ?? floors.bastion, loud = .07+.10*weight;
    if (gait === 'float' || gait === 'flutter' || gait === 'swim') {
      // Nothing touches the ground: a wingbeat, a breath or a stroke through water.
      grit({ pitch:(gait === 'flutter' ? 1500 : gait === 'swim' ? 620 : 380)*own, end:gait === 'flutter' ? 500 : 900, duration:gait === 'flutter' ? .10 : .26, volume:loud*(gait === 'float' ? 2.4 : 1.9), pan });
      if (gait === 'swim') tone({ pitch:300*own, end:520*own, duration:.10, volume:loud*.4, pan });
      return;
    }
    if (gait === 'slither' || gait === 'roll') {
      grit({ pitch:floor.pitch*.8*own, end:floor.end*1.4, duration:gait === 'roll' ? .30 : .24, volume:loud*(gait === 'roll' ? 1.3 : 2.1), pan });
      if (gait === 'roll') tone({ wave:'triangle', pitch:92*own, end:70, duration:.22, volume:loud*.6, pan });
      return;
    }
    const soft = gait === 'prowl' || gait === 'waddle' ? .55 : gait === 'hop' ? .9 : 1;
    grit({ pitch:floor.pitch*own, end:floor.end, duration:floor.grain+.05*weight, volume:loud*1.25*soft, pan });
    tone({ pitch:(150-85*weight)*own, end:46, duration:.08+.12*weight, volume:loud*(.7+1.1*weight)*soft, pan, attack:.003, wet:weight > .7 });
    if (floor.wet) tone({ pitch:520*own, end:880*own, after:.03, duration:.06, volume:loud*.22, pan });
    if (floor.bell) tone({ pitch:floor.bell*own, end:floor.bell*own*.995, duration:.22, volume:loud*.10, pan, attack:.002 });
    if (body === 'metal') tone({ pitch:1480*own, end:1430*own, after:.008, duration:.13, volume:loud*.24, pan, attack:.002 });
    else if (body === 'glass') tone({ pitch:2300*own, end:2280*own, duration:.12, volume:loud*.17, pan, attack:.002 });
    else if (body === 'wood') tone({ wave:'triangle', pitch:360*own, end:230*own, duration:.06, volume:loud*.5, pan, attack:.002 });
    else if (body === 'paper') grit({ pitch:3400*own, end:1500, duration:.05, volume:loud*.4, pan });
    if (gait === 'crab' || gait === 'march' && weight < .6) grit({ pitch:2600*own, end:1300, after:.055, duration:.025, volume:loud*.5, pan });
  }

  // Three moments with a sound of their own. One heart left: the world goes quiet round a single heartbeat, and a thin
  // note that will not let go. With a guard, the note is a warm one.
  const panOf = lane => ((lane ?? 1)-1)*.34;
  function lastHeart({ lane, guard = false } = {}) {
    if (!context || !sound) return;
    const pan = panOf(lane), note = guard ? 587.33 : 466.16;
    duck(.75,.3);
    [0,.17,.62,.79].forEach((after,i) => tone({ pitch:i%2 ? 58 : 68, end:36, after:.10+after, duration:.17, volume:i < 2 ? .30 : .20, pan, attack:.005 }));
    tone({ pitch:note, end:note*1.004, after:.08, duration:1.0, volume:.034, attack:.22, pan, wet:true });
    tone({ pitch:note*(guard ? 1.5 : 1.0595), end:note*1.5, after:.42, duration:.7, volume:.024, attack:.18, pan, wet:true });
  }
  // Weapons locked: two forces grinding against each other, rising until one gives.
  function lock({ lane, seconds = .3 } = {}) {
    if (!context || !sound) return;
    const pan = panOf(lane), length = Math.max(.2,Math.min(.9,seconds));
    grit({ pitch:900, end:2900, duration:length, volume:.12, pan, wet:true });
    tone({ wave:'sawtooth', pitch:84, end:131, duration:length, volume:.055, pan:pan-.18, attack:length*.5, wet:true });
    tone({ wave:'sawtooth', pitch:89, end:140, duration:length, volume:.055, pan:pan+.18, attack:length*.5, wet:true });
    for (let n = 0; n*.075 < length; n++) grit({ pitch:3600+n*260, end:2200, after:n*.075, duration:.028, volume:.05+.008*n, pan:pan+(n%2 ? .12 : -.12) });
  }
  function unlock({ lane } = {}) {
    if (!context || !sound) return;
    const pan = panOf(lane);
    [1,1.5,2.76].forEach((part,i) => tone({ pitch:620*part, end:600*part, duration:.5-i*.1, volume:.05/(i+1), pan, attack:.002, wet:true }));
    grit({ pitch:4600, end:900, duration:.16, volume:.15, pan, wet:true });
    tone({ pitch:120, end:48, duration:.2, volume:.18, pan, attack:.004, wet:true });
  }

  // A short, tuned response over the recorded impact. One motif follows a
  // creature from contact to its victory call, through the same mute bus.
  let lastAccent=-1,previousCue;
  function signature(s,lane,weight,cheer,side){
    if(!sound||!context||!s)return;
    // Suppress repeated notifications of the same beat, never another
    // combatant or the victory call when several events share a frame.
    const cue=[s.id,side,lane,cheer].join('/');
    if(previousCue===cue && context.currentTime-lastAccent<.055)return;
    previousCue=cue;lastAccent=context.currentTime;
    const pan=((lane??1)-1)*.34, root=s.pitch, reply=root*s.ratio;
    if(!cheer && sample(['strike/'+s.id],{pan,volume:.86,rate:1,wet:true}))return true;
    const gain=cheer ? .061 : .043+weight*.024;
    const hard=['drum','quake','fork'].includes(s.mark);
    const wave=hard?'triangle':'sine';
    const beat=hard ? .058 : .094;
    if(cheer){
      tone({wave,pitch:root,end:root*1.03,duration:.19,volume:gain,pan});
      tone({pitch:Math.max(root*1.25,reply),end:root*1.5,after:.11,duration:.31,volume:gain*.83,pan});
      return;
    }
    const noise={fork:2420,fan:1250,corona:3320,cut:1930,comet:860,spray:3610,drum:420,quake:240,bubbles:1690,petals:2770}[s.mark];
    grit({pitch:noise,end:noise*(hard ? .25 : .63),duration:hard ? .14 : .24,volume:gain*.79,pan});
    tone({wave,pitch:root*(hard?1.7:1.04),end:root,duration:.17,volume:gain,attack:.006,pan});
    tone({pitch:reply,end:reply*(hard ? .71 : 1.02),duration:hard ? .19 : .33,after:beat,volume:gain*.84,pan:pan+s.side*.08});
  }
  function duelCue(kind, id) {
    if (!context || !sound) return;
    if (kind === 'impact' || kind === 'slam') duck(0.7);
    if (kind === 'portal' && cry(id, { volume: 0.85 })) return;
    const shared = { impact: 'clash-light', slam: 'clash-heavy', fall: 'faint', awake: 'awaken' }[kind];
    if (sample([id + '-' + kind, kind, shared].filter(Boolean))) return;
    if (entranceCue(kind,id)) return;
    if (rosterVoices[id]) {
      rosterCue(kind,rosterVoices[id]);
      return;
    }
    if (id === 'skifer' || id === 'mossum') {
      bridgeCue(kind,id);
      return;
    }
    const stone = id === 'tuffel';
    const pan = stone ? .33 : -.33;
    switch (kind) {
      case 'portal':
        grit({ pitch: stone ? 350 : 670, end: 96, duration: .71, volume: .22, pan });
        tone({ wave: 'triangle', pitch: stone ? 109 : 131, end: stone ? 62 : 83, duration: .63, volume: .15, pan });
        tone({ pitch: stone ? 435 : 660, end: stone ? 326 : 520, after: .07, duration: .51, volume: .052, pan });
        break;
      case 'land':
        grit({ pitch: stone ? 410 : 895, end: stone ? 83 : 240, duration: stone ? .25 : .16, volume: .33, pan });
        tone({ wave: 'triangle', pitch: stone ? 81 : 170, end: stone ? 34 : 92, duration: .23, volume: .24, pan });
        break;
      case 'swing':
        grit({ pitch: stone ? 330 : 1630, end: stone ? 161 : 764, duration: .28, volume: .24, pan });
        tone({ wave: 'triangle', pitch: stone ? 72 : 370, end: stone ? 128 : 226, duration: .23, volume: .16, pan });
        break;
      case 'slam':
        grit({ pitch: 458, end: 91, duration: .49, volume: .53, pan });
        tone({ pitch: 89, end: 30, duration: .47, volume: .42, pan });
        break;
      case 'impact':
        grit({ pitch: stone ? 580 : 1730, end: stone ? 119 : 310, duration: .21, volume: .29, pan: -pan });
        tone({ pitch: stone ? 181 : 980, end: stone ? 76 : 412, duration: .24, volume: .14, pan: -pan });
        break;
      case 'charge':
        tone({ wave: 'triangle', pitch: stone ? 109 : 221, end: stone ? 183 : 349, duration: .63, volume: .16, pan });
        grit({ pitch: stone ? 245 : 689, end: stone ? 533 : 1911, duration: .58, volume: .16, pan });
        break;
      case 'awake': {
        const notes = stone ? [196, 293.66, 369.99] : [392, 523.25, 659.25];
        notes.forEach((pitch, index) => tone({ pitch, after: index * .07, duration: .58, volume: .13 - index * .03, pan }));
        tone({ pitch: stone ? 77 : 135, end: stone ? 33 : 68, duration: .43, volume: .33, pan });
        break;
      }
      case 'guard':
        tone({ wave: 'triangle', pitch: stone ? 197 : 389, end: stone ? 107 : 255, duration: .34, volume: .19, pan });
        grit({ pitch: stone ? 410 : 933, end: 148, duration: .31, volume: .19, pan });
        break;
      case 'fall':
        grit({ pitch: stone ? 522 : 1200, end: 105, duration: .46, volume: .36, pan });
        tone({ pitch: stone ? 92 : 151, end: 42, duration: .33, volume: .26, pan });
        break;
    }
  }

  // Safari can leave Web Audio interrupted after a call even when the page is visible.
  function resumeAudio() {
    if (!context || !sound || document.hidden) return;
    if (context.state === 'suspended' || context.state === 'interrupted') context.resume().catch(() => {});
  }
  window.addEventListener('pageshow', resumeAudio);
  window.addEventListener('pointerdown', resumeAudio, {passive:true});
  // On touch devices activation can occur on release, after pointerdown.
  window.addEventListener('pointerup', resumeAudio, {capture:true, passive:true});
  window.addEventListener('keydown', resumeAudio);
  document.addEventListener('visibilitychange', () => {
    if (!context || !sound) return;
    if (document.hidden) {
      stopLiveClock();
      context.suspend().catch(() => {});
    } else resumeAudio();
  });

  function packCue(phase, id) {
    if (!context || !sound) return;
    if (sample(['pack-' + phase + (phase === 'rarity' ? '-' + id : ''), 'pack-' + phase])) return;
    if (phase === 'rarity') {
      // Rarer cards answer with a longer, brighter chime.
      const steps = { common: [523.25], rare: [523.25, 659.25], epic: [523.25, 659.25, 783.99, 1046.5], legendary: [392, 523.25, 659.25, 783.99, 1046.5, 1318.5] }[id] ?? [523.25];
      steps.forEach((pitch, index) => tone({ wave: index % 2 ? 'sine' : 'triangle', pitch, after: index * 0.07, duration: 0.5 + steps.length * 0.09, volume: 0.07 + steps.length * 0.008, pan: (index % 3 - 1) * 0.25 }));
      if (steps.length > 2) {
        grit({ pitch: 2400, end: 7200, duration: 0.7, volume: 0.07 });
        tone({ pitch: 98, end: 49, duration: 0.6, volume: 0.18 + steps.length * 0.02 });
      }
      return;
    }
    if (phase === 'charge') {
      tone({ wave:'triangle', pitch:46.25, end:92.5, duration:1.04, attack:.82, volume:.20 });
      tone({ pitch:138.59, end:277.18, duration:.94, attack:.76, volume:.095 });
      tone({ pitch:207.65, end:415.3, after:.18, duration:.78, attack:.57, volume:.068 });
      grit({ pitch:440, end:1350, after:.54, duration:.36, volume:.08 });
    } else if (phase === 'tear') {
      tone({ pitch:99, end:37, duration:.35, volume:.25 });
      grit({ pitch:4400, end:680, duration:.35, volume:.30, pan:-.17 });
      grit({ pitch:3400, end:1670, after:.13, duration:.31, volume:.14, pan:.19 });
      tone({ wave:'triangle', pitch:277.18, end:369.99, after:.22, duration:.51, attack:.22, volume:.061 });
    } else if (phase === 'turn') {
      grit({ pitch:1840, end:5500, duration:.52, volume:.06 });
      [277.18, 415.30, 554.37].forEach((pitch, index) =>
        tone({ pitch, end:pitch * 1.016, after:.18 + index * .12, duration:.61, attack:.095, volume:.066, pan:(index - 1) * .14 }));
    } else {
      const voice = rosterVoices[id];
      const root = voice?.pitch ?? 293.66;
      tone({ pitch:root * .50, end:root * .25, duration:.46, volume:.19 });
      tone({ wave:'triangle', pitch:root, end:root * 1.013, duration:.79, attack:.05, volume:.13 });
      [1.50, 2, 2.50].forEach((ratio, index) =>
        tone({ pitch:root * ratio, after:index * .078, duration:.92, volume:.086 - index * .016, pan:(index - 1) * .20 }));
      grit({ pitch:voice?.noise ?? 1550, end:5600, after:.055, duration:.58, volume:.12 });
    }
  }

  function placement(phase) {
    if (!sound) return;
    start();
    if (!context) return;
    if (sample([phase === 'lift' ? 'card-lift' : 'card-land'], { volume: phase === 'lift' ? 0.7 : 0.9 })) return;
    if (phase === 'lift') {
      grit({ pitch:1860, end:710, duration:.16, volume:.08 });
      tone({ wave:'triangle', pitch:294, end:398, after:.033, duration:.14, volume:.061 });
    } else {
      tone({ wave:'triangle', pitch:233, end:146, duration:.20, volume:.13 });
      grit({ pitch:1220, end:390, duration:.18, volume:.10 });
      tone({ pitch:587, end:768, after:.084, duration:.28, volume:.055 });
    }
  }

  // pacing & drama: the count of a round, the call of each new round and the last round's swell.
  // Each can be replaced by a recorded file named after it in assets/audio/manifest.json.
  function laneScore(kind, pan = 0, side = 0) {
    if (!context || !sound) return;
    if (sample(['score-' + kind, kind === 'taken' ? 'score-win' : null].filter(Boolean), { pan, volume: 0.85 })) return;
    if (kind === 'win') {
      // A bright catch: a coin ring, a quick rising arpeggio and a little air on top.
      tone({ wave: 'triangle', pitch: 783.99, end: 1567.98, duration: 0.16, volume: 0.07, pan, attack: 0.004 });
      [523.25, 659.25, 783.99, 1046.5].forEach((pitch, index) =>
        tone({ pitch, end: pitch * 1.004, after: 0.04 + index * 0.055, duration: 0.42 - index * 0.04, volume: 0.075 - index * 0.008, pan }));
      grit({ pitch: 5200, end: 9400, after: 0.05, duration: 0.24, volume: 0.05, pan });
      tone({ pitch: 130.81, end: 65.41, duration: 0.22, volume: 0.14, pan, attack: 0.006 });
    } else if (kind === 'lose') {
      // Soft, not sad: two low notes stepping down and a muffled knock. It tells, it does not scold.
      tone({ wave: 'triangle', pitch: 392, end: 388, duration: 0.3, volume: 0.06, pan });
      tone({ wave: 'triangle', pitch: 311.13, end: 308, after: 0.13, duration: 0.42, volume: 0.055, pan });
      tone({ pitch: 98, end: 55, duration: 0.24, volume: 0.1, pan, attack: 0.008 });
      grit({ pitch: 700, end: 220, duration: 0.18, volume: 0.06, pan });
    } else if (kind === 'tie') {
      // Even: two equal wooden knocks.
      [0, 0.12].forEach(after => {
        tone({ wave: 'triangle', pitch: 440, end: 415, after, duration: 0.12, volume: 0.05, pan, attack: 0.003 });
        grit({ pitch: 1500, end: 700, after, duration: 0.07, volume: 0.07, pan });
      });
    } else if (kind === 'taken') {
      // A bridge changes owner: the stone gives way, a chain runs out, and a horn-like fifth raises the new colour.
      // Yours climbs into the light; theirs goes the other way, down into a dark fourth.
      grit({ pitch: 240, end: 90, duration: 0.42, volume: 0.17, pan, wet: true });
      for (let link = 0; link < 6; link += 1) grit({ pitch: 2300 - link * 120, end: 1500, after: 0.03 + link * 0.036, duration: 0.026, volume: 0.055, pan });
      tone({ pitch: 82.41, end: 41.2, after: 0.24, duration: 0.55, volume: 0.24, pan, attack: 0.006, wet: true });
      if (side) {
        [[440, 392], [293.66, 293.66], [220, 220]].forEach(([from, to], index) =>
          tone({ wave: 'triangle', pitch: from, end: to, after: 0.22 + index * 0.09, duration: 0.6, volume: 0.075 - index * 0.012, pan: pan + (index - 1) * 0.2, attack: 0.03, wet: true }));
      } else {
        grit({ pitch: 600, end: 4200, duration: 0.34, volume: 0.09, pan });
        [587.33, 880, 1174.66].forEach((pitch, index) =>
          tone({ wave: index ? 'sine' : 'triangle', pitch, end: pitch * 1.006, after: 0.22 + index * 0.06, duration: 0.7, volume: 0.075 - index * 0.014, pan: pan + (index - 1) * 0.2, attack: 0.02, wet: true }));
      }
    }
  }

  // A point lands in the score: a tiny bright tick, higher for your own.
  function tally(side = 0) {
    if (!context || !sound) return;
    if (sample(['score-tally'], { volume: 0.7, rate: side ? 0.9 : 1.1 })) return;
    const root = side ? 1046.5 : 1318.51;
    tone({ pitch: root, end: root * 1.01, duration: 0.12, volume: 0.035, attack: 0.003, pan: side ? 0.35 : -0.35 });
    tone({ pitch: root * 1.335, after: 0.035, duration: 0.16, volume: 0.025, attack: 0.003, pan: side ? 0.35 : -0.35 });
  }

  // The Live button is a user gesture. The synthetic click after matchmaking
  // comes too late to unlock Web Audio on a fresh mobile session.
  let clockLoad, clockBuffer, clockVoice;
  function prepareLiveClock() {
    if (!Audio || !sound) return;
    start();
    if (clockLoad || clockBuffer) return clockLoad;
    // Independent of the sequential music/FX manifest and its failure modes.
    clockLoad = fetch('assets/audio/live-clock.wav')
      .then(async response => {
        if (response.ok) clockBuffer = await context.decodeAudioData(await response.arrayBuffer());
      })
      .catch(() => {}) // The local bell below works even without a recording.
      .finally(() => { clockLoad = null; });
    return clockLoad;
  }

  function stopLiveClock() {
    if (!clockVoice) return;
    const { source, gain } = clockVoice;
    clockVoice = null;
    const now = context.currentTime;
    gain.gain.setTargetAtTime(0, now, .003);
    source.stop(now + .015);
  }

  function liveTick(seconds) {
    if (!Number.isInteger(seconds) || seconds < 1 || seconds > 10) return false;
    if (!sound || quietSources.size || document.hidden || !context) return false;
    if (context.state !== 'running') { resumeAudio(); return false; }
    // A single ElevenLabs brass click + rosewood note, rising by a fifth.
    // No random sample pitch, queued sequence or new beat at zero.
    const urgency = (10 - seconds) / 9;
    const rate = 2 ** (7 * urgency / 12);
    const level = .41 + .29 * urgency + .32 * urgency ** 2;
    if (clockBuffer) {
      const source = context.createBufferSource(), gain = context.createGain();
      source.buffer = clockBuffer;
      source.playbackRate.value = rate;
      gain.gain.value = level;
      source.connect(gain).connect(output);
      source.onended = () => { if (clockVoice?.source === source) clockVoice = null; };
      source.start(context.currentTime);
      clockVoice = { source, gain };
    } else {
      const pitch = 587.33 * rate;
      grit({ pitch: 3100, end: 1100, duration: .043, volume: level * .19 });
      tone({ wave: 'triangle', pitch: pitch * 1.03, end: pitch, attack: .004, duration: .19, volume: level * .37 });
      tone({ pitch: pitch * 1.333, attack: .004, duration: .20, volume: level * .18 });
    }
    return true;
  }

  function cue(name, options) {
    return name === 'liveTick' ? liveTick(options?.seconds) : sample([name], options);
  }

  // A new round is called: one soft drum and a bell.
  function roundCue() {
    if (!context || !sound) return;
    if (sample(['round-call'], { volume: 0.7 })) return;
    tone({ pitch: 98, end: 58, duration: 0.3, volume: 0.13, attack: 0.006 });
    grit({ pitch: 420, end: 140, duration: 0.2, volume: 0.07 });
    tone({ pitch: 659.25, end: 657, after: 0.06, duration: 0.7, volume: 0.035 });
    tone({ pitch: 987.77, end: 985, after: 0.1, duration: 0.55, volume: 0.018 });
  }

  // The last round: a drum roll that gathers into a wide chord, and the music rises and stays up to the end.
  function finalRound() {
    if (!context || !sound) return;
    lifted = true;
    if (playing) musicBus.gain.setTargetAtTime(musicLevel * 1.3 * 1.25, context.currentTime + 0.4, 0.9);
    else if (music) {
      music.filter.frequency.setTargetAtTime(2020 * 1.35, context.currentTime + 0.4, 1.2);
      music.bus.gain.setTargetAtTime(0.065 * 1.35, context.currentTime + 0.4, 1.2);
    }
    if (sample(['final-round'], { volume: 0.9 })) return;
    for (let index = 0; index < 12; index += 1) {
      tone({ pitch: 73.42 * (1 + (index % 2) * 0.02), end: 52, after: index * 0.075, duration: 0.18, volume: 0.05 + index * 0.012, attack: 0.004 });
    }
    grit({ pitch: 260, end: 2600, duration: 0.95, volume: 0.07 });
    [146.83, 220, 293.66, 369.99, 440].forEach((pitch, index) =>
      tone({ wave: index < 2 ? 'triangle' : 'sine', pitch, end: pitch * 1.003, after: 0.9 + index * 0.025, duration: 1.7, attack: 0.05, volume: 0.075 - index * 0.009, pan: (index - 2) * 0.18 }));
    tone({ pitch: 73.42, end: 36.71, after: 0.9, duration: 0.9, volume: 0.3, attack: 0.006 });
    grit({ pitch: 3200, end: 9000, after: 0.92, duration: 0.6, volume: 0.05 });
  }

  // The missing third note is intentional. The same rhythm is visible on the lantern.
  // Only the active page is decoded. A sign chosen in Tide can precede
  // Kes's line, with both takes scheduled on the same audio clock.
  async function chapterVoice(files, signal) {
    if (!sound || !Audio || !files.length) return;
    start();
    const buffers = await Promise.all(files.map(async file => {
      const version = ['090','091','092','134'].includes(file) ? '?v=seven2' : '';
      const response = await fetch('assets/audio/chapters/' + file + '.mp3' + version, {signal});
      if (!response.ok) throw new Error('Chapter audio unavailable');
      const bytes = await response.arrayBuffer();
      if (!signal.aborted) return context.decodeAudioData(bytes);
    }));
    if (signal.aborted) return;
    return function play(offset) {
      if (!sound || signal.aborted || context.state !== 'running') return;
      const nodes = [];
      let at = 0;
      for (const buffer of buffers) {
        if (at + buffer.duration > offset) {
          const node = context.createBufferSource();
          node.buffer = buffer;
          node.connect(output);
          node.start(context.currentTime + Math.max(0,at-offset), Math.max(0,offset-at));
          nodes.push(node);
        }
        at += buffer.duration + .18;
      }
      if (!nodes.length) return;
      score.gain.setTargetAtTime(.32, context.currentTime, .06);
      function stop() {
        if (!nodes.length) return;
        for (const node of nodes.splice(0)) {
          node.onended = null;
          node.stop();
          node.disconnect();
        }
        score.gain.setTargetAtTime(1, context.currentTime, .28);
      }
      nodes.at(-1).onended = stop;
      return stop;
    };
  }

  function storyCue(fx) {
    if (!context || !sound) return;
    // Small accents under the dialogue. The film clock schedules each contact,
    // so the hand, breath and answering knock can stop with the picture.
    if (fx==='cinder') {
      grit({pitch:3600,end:1400,duration:.19,volume:.055,pan:-.12});
      tone({wave:'triangle',pitch:790,end:1140,duration:.28,volume:.028});
    } else if (fx==='updraft' || fx==='flurry') {
      grit({pitch:fx==='updraft'?270:1150,end:fx==='updraft'?1450:360,duration:1.04,volume:.12,pan:.15});
      tone({pitch:101,end:fx==='updraft'?176:77,duration:.87,volume:.065,attack:.16});
    } else if (fx==='drop') {
      tone({pitch:545,end:948,duration:.13,volume:.048,pan:-.22});
      tone({pitch:831,end:1030,duration:.26,volume:.024,after:.095,pan:.25});
    } else if (fx==='heartbeat') {
      tone({wave:'triangle',pitch:122,end:60,duration:.26,volume:.063,attack:.014});
    } else if (fx==='timber') {
      grit({pitch:615,end:250,duration:.115,volume:.14,pan:-.16});
      tone({wave:'triangle',pitch:330,end:130,duration:.12,volume:.094,attack:.006});
    }
    const tunes = {
      reply:[494,660,988], north:[220,329,523], kindle:[659,988,1318],
      knock:[330,330,494], seven:[330,330,494,660,988], silence:[330,330],
      early:[330,660,330], answer:[440,660,880], leaf:[659,988],
      smoke:[147,220,294], hammer:[392,784], bell:[196,392,588,784],
      rainbow:[440,554,659,880,1109], ring:[220,330,440], haven:[330,494,660],
      gate:[110,73], door:[523,784], count:[294,370,440,588],
    };
    const taps = ['knock','silence','early','seven'].includes(fx);
    tunes[fx]?.forEach((pitch,i) => {
      const after = taps ? (fx === 'early' ? [0,.16,.34] : [0,.29,.82,1,1.18])[i] : i * (fx === 'bell' ? .025 : .15);
      const short = taps && pitch === 330;
      tone({pitch, end: short ? 130 : pitch, wave:short?'triangle':'sine', volume:short?.13:.056,
        after, attack:.006, duration:short?.12:fx==='bell'?1.9:.64});
    });
  }
  Animyth.soundscape = { chapterVoice, storyCue, on: () => sound, hush, start, play, wake, muteToggle, finish, duelCue, signature, prepareStrike, impactLayer, tap, step, lastHeart, lock, unlock, standing, hold, tension, material, packCue, placement, intensity, scene: setScene, cry, ambience, cue, supported: Boolean(Audio), laneScore, tally, roundCue, finalRound, prepareLiveClock, stopLiveClock };
})();
