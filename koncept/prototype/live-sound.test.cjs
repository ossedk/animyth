const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {runInNewContext} = require('node:vm');

// Inspect the envelopes without creating a real audio destination or loading any media.
function fixture() {
  const starts = [];
  const parameter = () => ({
    setTargetAtTime() {}, linearRampToValueAtTime() {},
    setValueAtTime(value) { this.initial = value; },
    exponentialRampToValueAtTime(value) { this.end = value; }
  });
  const node = () => ({
    connect: next => next, frequency: parameter(), gain: parameter(), pan: {}, Q: {}, detune: {},
    start(at, offset, duration) { this.at = at; this.duration = duration; starts.push(this); },
    stop(at) { this.duration = at - this.at; }
  });
  const context = {
    currentTime: 123, state: 'running', sampleRate: 44100,
    createGain: node, createOscillator: node, createBufferSource: node, createStereoPanner: node,
    createBiquadFilter: node, createBuffer: () => ({ getChannelData: () => [] }),
    createDynamicsCompressor: () => ({ ...node(), threshold: {}, ratio: {}, attack: {}, release: {} })
  };
  const document = {addEventListener() {}}, Animyth = {};
  runInNewContext(readFileSync(require.resolve('./sound.js'), 'utf8'), {
    document, window: document, Animyth, AudioContext: function () { return context; },
    matchMedia: () => ({matches:false}), location:{search:''}, URLSearchParams, setInterval() {},
    fetch: async () => ({json: async () => ({})})
  });
  const audio = Animyth.soundscape;
  const tick = seconds => audio.cue('liveTick', {seconds});
  assert.equal(tick(10), false);
  audio.start();
  starts.length = 0;
  return {audio, context, document, starts, tick};
}

test('the last ten seconds use short immediate ticks, rising for the final five', () => {
  const {context, starts, tick} = fixture();
  const pitches = [];
  for (let second = 10; second > 0; second--) {
    assert.equal(tick(second), true);
    assert.equal(starts.length, [10, 5, 1].includes(second) ? 3 : 2);
    assert(starts.every(n => n.at === context.currentTime && n.duration < .25));
    pitches.push(starts.find(n => n.type === 'triangle').frequency.end);
    starts.length = 0;
    context.currentTime++;
  }
  assert(Math.min(...pitches.slice(5)) > Math.max(...pitches.slice(0, 5)));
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
  context.state = 'running';
  assert.equal(tick(1), true);
});
