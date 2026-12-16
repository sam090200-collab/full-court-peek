import assert from 'node:assert/strict';
import test from 'node:test';

test('synth music unlocks on demand, transitions, mutes independently, and ducks for crowd swells', async () => {
  const nativeSetInterval = globalThis.setInterval, nativeClearInterval = globalThis.clearInterval;
  const previousWindow = globalThis.window, previousLocalStorage = globalThis.localStorage, timers = [], contexts = [], stored = new Map();

  class FakeParam {
    constructor() { this.value = 0; this.events = []; }
    setValueAtTime(value, time) { this.events.push({ type: 'set', value, time }); this.value = value; }
    setTargetAtTime(value, time, constant) { this.events.push({ type: 'target', value, time, constant }); this.value = value; }
    exponentialRampToValueAtTime(value, time) { this.events.push({ type: 'ramp', value, time }); this.value = value; }
    cancelScheduledValues(time) { this.events.push({ type: 'cancel', time }); }
  }
  class FakeNode {
    constructor() { this.connections = []; }
    connect(node) { this.connections.push(node); return node; }
  }
  class FakeSource extends FakeNode {
    constructor() { super(); this.starts = []; this.stops = []; }
    start(time = 0) { this.starts.push(time); }
    stop(time = 0) { this.stops.push(time); }
  }
  class FakeAudioContext {
    constructor() { this.currentTime = 0; this.sampleRate = 8000; this.state = 'running'; this.destination = {}; this.gains = []; this.sources = []; contexts.push(this); }
    createGain() { const node = new FakeNode(); node.gain = new FakeParam(); this.gains.push(node); return node; }
    createOscillator() { const node = new FakeSource(); node.frequency = new FakeParam(); this.sources.push(node); return node; }
    createBufferSource() { const node = new FakeSource(); this.sources.push(node); return node; }
    createBiquadFilter() { const node = new FakeNode(); node.frequency = new FakeParam(); node.Q = { value: 0 }; return node; }
    createBuffer(channels, length) { return { getChannelData: () => new Float32Array(length) }; }
    resume() { this.state = 'running'; return Promise.resolve(); }
  }

  globalThis.setInterval = (fn, delay) => { const timer = { fn, delay, cleared: false }; timers.push(timer); return timer; };
  globalThis.clearInterval = (timer) => { timer.cleared = true; };
  globalThis.window = { AudioContext: FakeAudioContext };
  globalThis.localStorage = { getItem(key) { return stored.get(key) ?? null; }, setItem(key, value) { stored.set(key, value); } };
  let audio;
  try {
    audio = await import('../src/audio.js?audio-test');
    assert.equal(contexts.length, 0, 'AudioContext is deferred until a user gesture');
    assert.equal(audio.getMusicTrack(), 'title');
    assert.equal(audio.musicMuted, false);
    assert.equal(audio.soundMuted, false);
    audio.unlock();
    const context = contexts[0], musicLevel = context.gains[1], musicDuck = context.gains[2];
    assert.ok(context.sources.length > 0, 'title music is scheduled after unlock');
    assert.equal(musicLevel.connections[0], musicDuck);
    assert.equal(musicDuck.connections[0], context.destination);

    const titleTimer = timers.at(-1), scheduledTitle = context.sources.length;
    audio.setMusicTrack('match');
    assert.equal(titleTimer.cleared, true);
    assert.equal(audio.getMusicTrack(), 'match');
    const matchTimer = timers.at(-1);
    assert.equal(matchTimer.delay, 50, 'loop uses a short lookahead scheduling interval');
    context.currentTime = 0.5;
    matchTimer.fn();
    assert.ok(context.sources.length > scheduledTitle, 'match loop schedules further synthesized notes');

    audio.setMuted(true);
    assert.equal(context.gains[0].gain.value, 0, 'existing SFX mute stays on its own bus');
    assert.equal(musicLevel.gain.value, 0.14, 'SFX mute does not mute music');
    audio.setMusicMuted(true);
    assert.equal(audio.musicMuted, true);
    assert.equal(stored.get('fcp_music_muted_v1'), '1');
    assert.equal(musicLevel.gain.value, 0, 'music mute silences only the music bus');
    audio.setMuted(false);
    assert.equal(context.gains[0].gain.value, 0.5);
    assert.equal(musicLevel.gain.value, 0, 'unmuting effects does not unmute music');

    audio.ambience(true);
    audio.swell(0.45);
    audio.swell(0.4);
    const duckTargets = musicDuck.gain.events.filter((event) => event.type === 'target');
    assert.ok(duckTargets.filter((event) => event.value === 0.42).length >= 2, 'each crowd swell ducks music');
    assert.ok(duckTargets.filter((event) => event.value === 1).some((event) => event.time > 0.5), 'music duck returns after a swell');
    assert.ok(musicDuck.gain.events.filter((event) => event.type === 'cancel').length >= 2, 'overlapping swells replace stale gain ramps');

    audio.setMusicMuted(false);
    const beforeJingle = context.sources.length;
    audio.setMusicTrack('result');
    assert.equal(matchTimer.cleared, true);
    assert.equal(context.sources.length - beforeJingle, 5, 'result transition schedules a short five-note jingle');
    audio.setMusicTrack('result');
    assert.equal(context.sources.length - beforeJingle, 5, 're-selecting the result screen does not replay the jingle');

    audio.setMusicMuted(true);
    audio.setMusicTrack(null);
    audio.setMusicTrack('title');
    assert.equal(audio.musicMuted, true, 'track changes and silent demos preserve music mute preference');
    assert.equal(musicLevel.gain.value, 0);
    audio.setMusicMuted(false);
    assert.equal(musicLevel.gain.value, 0.14);
    assert.equal(stored.get('fcp_music_muted_v1'), '0');
    audio.setSoundMuted(true);
    assert.equal(audio.soundMuted, true);
    assert.equal(stored.get('fcp_sound_muted_v1'), '1');
    assert.equal(context.gains[0].gain.value, 0, 'sound preference silences effects');
    assert.equal(musicLevel.gain.value, 0.14, 'sound preference leaves music audible');
    audio.swell();
    assert.equal(musicDuck.gain.value, 1, 'muted sound effects do not duck the music bus');
    audio.setSoundMuted(false);
    assert.equal(context.gains[0].gain.value, 0.5);
    assert.equal(stored.get('fcp_sound_muted_v1'), '0');

    audio.setMusicMuted(true);
    audio.setSoundMuted(true);
    const silentSources = context.sources.length;
    audio.sfx.whistle(); audio.sfx.cheer(); audio.sfx.buzzer();
    timers.at(-1).fn();
    assert.equal(context.sources.length, silentSources, 'both preferences off prevents music and sound effects from creating audible sources');
    assert.equal(musicLevel.gain.value, 0);
    assert.equal(context.gains[0].gain.value, 0);
    const reloaded = await import('../src/audio.js?audio-persisted-preferences');
    assert.equal(reloaded.musicMuted, true);
    assert.equal(reloaded.soundMuted, true);
  } finally {
    if (audio) audio.setMusicTrack(null);
    globalThis.setInterval = nativeSetInterval;
    globalThis.clearInterval = nativeClearInterval;
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
    if (previousLocalStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = previousLocalStorage;
  }
});