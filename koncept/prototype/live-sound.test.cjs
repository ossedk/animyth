const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {runInNewContext} = require('node:vm');

// Inspect the audio graph without creating a real destination.
function fixture(fetch = async () => ({json: async () => ({})})) {
  const starts = [];
  const parameter = () => ({
    setTargetAtTime() {}, linearRampToValueAtTime() {},
    setValueAtTime(value) { this.initial = value; },
    exponentialRampToValueAtTime(value) { this.end = value; }
  });
  const node = () => ({
    connect(next) { this.next = next; return next; }, frequency: parameter(), playbackRate: {}, gain: parameter(), pan: {}, Q: {}, detune: {},
    start(at, offset, duration) { this.at = at; this.duration = duration; starts.push(this); },
    stop(at) { this.duration = at - this.at; }
  });
  const context = {
    currentTime: 123, state: 'running', sampleRate: 44100,
    resume: async function () { this.attempts = (this.attempts || 0) + 1; },
    decodeAudioData: async buffer => buffer,
    createGain: node, createOscillator: node, createBufferSource: node, createStereoPanner: node,
    createBiquadFilter: node, createBuffer: () => ({ getChannelData: () => [] }),
    createDynamicsCompressor: () => ({ ...node(), threshold: {}, ratio: {}, attack: {}, release: {} })
  };
  const document = {addEventListener() {}}, Animyth = {};
  runInNewContext(readFileSync(require.resolve('./sound.js'), 'utf8'), {
    document, window: document, Animyth, AudioContext: function () { return context; },
    matchMedia: () => ({matches:false}), location:{search:''}, URLSearchParams, setInterval() {},
    fetch
  });
  const audio = Animyth.soundscape;
  const tick = seconds => audio.cue('liveTick', {seconds});
  assert.equal(tick(10), false);
  audio.start();
  starts.length = 0;
  return {audio, context, document, starts, tick};
}

test('the offline bell also rises on every beat from ten to one', () => {
  const {context, starts, tick} = fixture();
  const pitches = [];
  for (let second = 10; second > 0; second--) {
    assert.equal(tick(second), true);
    assert.equal(starts.length, 3);
    assert(starts.every(n => n.at === context.currentTime && n.duration < .25));
    pitches.push(starts.find(n => n.type === 'triangle').frequency.end);
    starts.length = 0;
    context.currentTime++;
  }
  assert(pitches.every((p,i) => !i || p > pitches[i-1]));
});

test('the recorded clock loads once, independently of music, and intensifies every second', async () => {
  const asset = readFileSync(require.resolve('./assets/audio/live-clock.wav'));
  let requests = 0;
  const {audio, context, starts, tick} = fixture(async url => {
    if (url !== 'assets/audio/live-clock.wav') throw Error('Music unavailable');
    requests++;
    return {ok:true,arrayBuffer: async () => asset};
  });
  await Promise.all([audio.prepareLiveClock(), audio.prepareLiveClock()]);
  await audio.prepareLiveClock();
  assert.equal(requests, 1);
  for (let second=10; second>0; second--) {
    const previous=starts.at(-1);
    assert(tick(second));
    const current=starts.at(-1);
    assert.equal(current.at, context.currentTime);
    assert.equal(current.buffer, asset);
    if (previous) {
      assert(current.playbackRate.value > previous.playbackRate.value);
      assert(current.next.gain.value > previous.next.gain.value);
    }
    if (second>1) context.currentTime++;
  }
  assert.equal(starts.length, 10);
  audio.stopLiveClock();
  assert(starts.at(-1).duration < .02);
  assert.equal(tick(0), false);
});

test('muted, hidden or interrupted clocks leave no queued sounds', () => {
  const {audio, context, document, starts, tick} = fixture();
  for (const n of [undefined, 0, -1, 1.5, 11]) assert.equal(tick(n), false);
  audio.muteToggle();
  assert.equal(tick(1), false);
  audio.muteToggle();
  audio.hush(true);
  audio.hush(true, 'story');
  audio.hush(false, 'story');
  assert.equal(tick(1), false);
  audio.hush(false);
  document.hidden = true;
  assert.equal(tick(1), false);
  document.hidden = false;
  for (const state of ['interrupted', 'suspended', 'closed']) {
    context.state = state;
    assert.equal(tick(1), false);
  }
  assert.equal(starts.length, 0);
  assert.equal(context.attempts, 2);
  context.state = 'running';
  assert.equal(tick(1), true);
});
