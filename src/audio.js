// All sounds are synthesized in code (no audio files). Browsers allow sound only after the first keypress or click.
let ac = null, master = null, noiseBuf = null, crowd = null;
let musicLevel = null, musicDuck = null, musicTimer = null, selectedMusic = 'title';
let musicStep = 0, nextMusicStep = 0;
const musicVoices = [];
const MUSIC_KEY = 'fcp_music_muted_v1', SOUND_KEY = 'fcp_sound_muted_v1';
const readMuted = (key) => { try { return globalThis.localStorage?.getItem(key) === '1'; } catch (_) { return false; } };
const saveMuted = (key, value) => { try { globalThis.localStorage?.setItem(key, value ? '1' : '0'); } catch (_) { /* storage is optional */ } };
export let muted = false, musicMuted = readMuted(MUSIC_KEY), soundMuted = readMuted(SOUND_KEY);
const TRACKS = {
  title: { bpm: 74, melody: [null, 64, null, 67, null, 71, null, 67, null, 64, null, 67, 69, null, 67, null], bass: [40, null, null, null, 47, null, null, null, 43, null, null, null, 35, null, null, null], chord: [52, null, null, null, null, null, null, null, 55, null, null, null, null, null, null, null], kick: [0, 8], snare: [], hat: [2, 6, 10, 14] },
  match: { bpm: 112, melody: [null, 67, 71, null, 74, null, 71, 67, null, 69, 72, null, 76, null, 72, 69], bass: [36, null, 36, null, 43, null, 43, null, 40, null, 40, null, 35, null, 35, null], chord: [48, null, null, null, 55, null, null, null, 52, null, null, null, 47, null, null, null], kick: [0, 6, 8, 14], snare: [4, 12], hat: [2, 6, 10, 14] },
};

function stopMusicVoices() {
  if (!ac) return;
  for (const voice of musicVoices.splice(0)) { try { voice.stop(ac.currentTime); } catch (_) { /* already stopped */ } }
}
function musicNote(type, midi, when, dur, vol) {
  if (!ac || musicMuted) return;
  const o = ac.createOscillator(), g = ac.createGain(), f = 440 * Math.pow(2, (midi - 69) / 12);
  o.type = type; o.frequency.setValueAtTime(f, when);
  g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime(vol, when + Math.min(0.025, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g); g.connect(musicLevel); o.start(when); o.stop(when + dur + 0.03); musicVoices.push(o);
  o.onended = () => { const i = musicVoices.indexOf(o); if (i >= 0) musicVoices.splice(i, 1); };
}
function musicHat(when, vol) {
  if (!ac || musicMuted || !noiseBuf) return;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noiseBuf; f.type = 'highpass'; f.frequency.value = 6500;
  g.gain.setValueAtTime(vol, when); g.gain.exponentialRampToValueAtTime(0.0001, when + 0.045);
  s.connect(f); f.connect(g); g.connect(musicLevel); s.start(when); s.stop(when + 0.05); musicVoices.push(s);
  s.onended = () => { const i = musicVoices.indexOf(s); if (i >= 0) musicVoices.splice(i, 1); };
}
function playJingle() {
  const t = ac.currentTime + 0.04;
  [76, 79, 83, 88].forEach((n, i) => musicNote('sine', n, t + i * 0.16, 0.42, 0.2));
  musicNote('triangle', 64, t, 0.72, 0.09);
}
function scheduleMusic() {
  const track = TRACKS[selectedMusic];
  if (!ac || !track || !musicLevel) return;
  const stepDur = 60 / track.bpm / 4, horizon = ac.currentTime + 0.14;
  while (nextMusicStep < horizon) {
    const step = musicStep, at = nextMusicStep;
    if (track.melody[step] != null) musicNote('triangle', track.melody[step], at, stepDur * 1.7, selectedMusic === 'title' ? 0.095 : 0.12);
    if (track.bass[step] != null) musicNote('sine', track.bass[step], at, stepDur * 3.5, 0.2);
    if (track.chord[step] != null) for (const interval of [0, 4, 7]) musicNote('sine', track.chord[step] + interval, at, stepDur * 7.5, selectedMusic === 'title' ? 0.035 : 0.045);
    if (track.kick.includes(step)) musicNote('sine', 36, at, 0.16, selectedMusic === 'title' ? 0.18 : 0.3);
    if (track.snare.includes(step)) musicNote('triangle', 48, at, 0.1, 0.055);
    if (track.hat.includes(step)) musicHat(at, selectedMusic === 'title' ? 0.025 : 0.04);
    nextMusicStep += stepDur; musicStep = (musicStep + 1) % 16;
  }
}

export function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); master = ac.createGain(); master.gain.value = muted || soundMuted ? 0 : 0.5; master.connect(ac.destination);
  musicLevel = ac.createGain(); musicDuck = ac.createGain(); musicLevel.gain.value = musicMuted ? 0 : 0.14; musicDuck.gain.value = 1;
  musicLevel.connect(musicDuck); musicDuck.connect(ac.destination);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  if (selectedMusic === 'result') playJingle();
  else if (selectedMusic) { nextMusicStep = ac.currentTime + 0.04; musicStep = 0; scheduleMusic(); musicTimer = setInterval(scheduleMusic, 50); }
}
function updateSoundGain() {
  if (master) master.gain.value = muted || soundMuted ? 0 : 0.5;
  if ((muted || soundMuted) && ac && musicDuck) { musicDuck.gain.cancelScheduledValues(ac.currentTime); musicDuck.gain.setTargetAtTime(1, ac.currentTime, 0.025); }
}
export function audioRunning() { return ac?.state === 'running'; }
export function setMuted(m) { muted = !!m; updateSoundGain(); }
export function getMusicTrack() { return selectedMusic; }
export function setMusicTrack(track) {
  if (track !== null && !TRACKS[track] && track !== 'result') throw new Error('Unknown music track: ' + track);
  if (track === selectedMusic) return;
  selectedMusic = track;
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
  stopMusicVoices(); musicStep = 0;
  if (!ac) return;
  const t = ac.currentTime;
  musicLevel.gain.cancelScheduledValues(t); musicLevel.gain.setTargetAtTime(musicMuted || !track ? 0 : 0.14, t, 0.04);
  if (track === 'result') playJingle();
  else if (track) { nextMusicStep = t + 0.04; scheduleMusic(); musicTimer = setInterval(scheduleMusic, 50); }
}
export function setMusicMuted(m) {
  musicMuted = !!m;
  saveMuted(MUSIC_KEY, musicMuted);
  if (musicLevel && ac) { musicLevel.gain.cancelScheduledValues(ac.currentTime); musicLevel.gain.setTargetAtTime(musicMuted || !selectedMusic ? 0 : 0.14, ac.currentTime, 0.025); }
}
export function setSoundMuted(m) {
  soundMuted = !!m;
  saveMuted(SOUND_KEY, soundMuted);
  updateSoundGain();
}
function tone(type, f0, f1, dur, vol, when = 0) {
  if (!ac || muted || soundMuted) return; const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}
function noise(freq, q, dur, vol, when = 0, type = 'bandpass', f1 = 0) {
  if (!ac || muted || soundMuted) return; const t = ac.currentTime + when, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noiseBuf; s.loop = true; f.type = type; f.frequency.setValueAtTime(freq, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur); f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.05, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.02);
}
// Crowd ambience: always quiet, with a brief swell after a score.
export function ambience(on) {
  if (!ac) return;
  if (!crowd) { const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = noiseBuf; src.loop = true; f.type = 'bandpass'; f.frequency.value = 850; f.Q.value = 0.35; g.gain.value = 0; src.connect(f); f.connect(g); g.connect(master); src.start(); crowd = g; }
  crowd.gain.cancelScheduledValues(ac.currentTime); crowd.gain.setTargetAtTime(on ? 0.07 : 0, ac.currentTime, 0.4);
  if (!on && musicDuck) { musicDuck.gain.cancelScheduledValues(ac.currentTime); musicDuck.gain.setTargetAtTime(1, ac.currentTime, 0.25); }
}
export function swell(v = 0.3) {
  if (!ac) return;
  const t = ac.currentTime;
  if (crowd) { crowd.gain.cancelScheduledValues(t); crowd.gain.setTargetAtTime(v, t, 0.08); crowd.gain.setTargetAtTime(0.07, t + 0.7, 0.6); }
  if (musicDuck && !muted && !soundMuted) { musicDuck.gain.cancelScheduledValues(t); musicDuck.gain.setTargetAtTime(0.42, t, 0.08); musicDuck.gain.setTargetAtTime(1, t + 0.7, 0.55); }
}
/** Lower the music while the announcer speaks, then restore it. */
export function duckMusic(sec) {
  if (!ac || !musicDuck || muted || soundMuted) return;
  const t = ac.currentTime; musicDuck.gain.cancelScheduledValues(t); musicDuck.gain.setTargetAtTime(0.35, t, 0.06); musicDuck.gain.setTargetAtTime(1, t + sec, 0.4);
}
export const sfx = {
  bounce() { tone('sine', 150, 60, 0.11, 0.5); noise(900, 1, 0.04, 0.08); },
  pass() { noise(1800, 0.8, 0.14, 0.12, 0, 'bandpass', 600); },
  swish() { noise(5200, 0.7, 0.32, 0.3, 0, 'highpass', 1800); tone('triangle', 660, 990, 0.14, 0.18, 0.05); tone('triangle', 990, 1320, 0.2, 0.18, 0.17); },
  block() { tone('square', 120, 50, 0.16, 0.4); noise(400, 1, 0.12, 0.3); },
  /** Squeak of sneakers stopping suddenly. */
  squeak() { tone('sine', 1500, 2500, 0.07, 0.11); tone('triangle', 2100, 1500, 0.09, 0.08, 0.08); noise(3200, 5, 0.1, 0.09, 0.02); },
  smack() { noise(2600, 0.7, 0.07, 0.55, 0, 'highpass', 900); tone('square', 210, 62, 0.2, 0.42); tone('sine', 95, 40, 0.32, 0.7, 0.01); },
  cheer(v = 0.22) { noise(1100, 0.5, 1.3, v); noise(2300, 0.8, 1.1, v * 0.6, 0.08); },
  groan() { noise(380, 0.9, 0.8, 0.2, 0, 'bandpass', 200); },
  pick() { tone('triangle', 520, 780, 0.07, 0.25); },
  tick() { tone('square', 1000, 1000, 0.03, 0.08); },
  heart() { tone('sine', 70, 45, 0.12, 0.7); tone('sine', 62, 40, 0.12, 0.55, 0.16); },
  alert() { tone('square', 880, 880, 0.07, 0.16); tone('square', 880, 880, 0.07, 0.16, 0.11); },
  whistle() { for (const w of [0, 0.34]) { tone('sine', 2850, 2700, 0.26, 0.28, w); tone('sine', 3050, 2950, 0.26, 0.2, w); noise(3000, 6, 0.26, 0.12, w); } },
  buzzer() { tone('sawtooth', 196, 196, 1.0, 0.3); tone('square', 199, 199, 1.0, 0.16); },
  start() { tone('triangle', 440, 440, 0.12, 0.3); tone('triangle', 660, 660, 0.12, 0.3, 0.14); tone('triangle', 880, 880, 0.25, 0.3, 0.28); },
  gaugeTick(k) { tone('triangle', 260 + k * 620, 300 + k * 680, 0.07, 0.3); tone('square', 520 + k * 1240, 520 + k * 1240, 0.025, 0.05); },
  gaugePerfect() { tone('sine', 1320, 1320, 0.16, 0.34); tone('triangle', 1980, 1980, 0.12, 0.16, 0.02); },
  gaugeStop(result) {
    if (result === 'perfect') [784, 988, 1318, 1568].forEach((f, i) => tone('triangle', f, f, 0.26, 0.28, i * 0.045));
    else if (result === 'normal') { tone('triangle', 523, 659, 0.12, 0.28); noise(1500, 1, 0.06, 0.14); }
    else tone('sawtooth', 190, 85, 0.3, 0.26);
  },
  /** Opening sound: three increasingly fast bounces → net swish → chord and crowd cheer. */
  opening() {
    [0, 0.26, 0.45].forEach((w, i) => { tone('sine', 165 + i * 15, 58, 0.14, 0.62, w); noise(850, 1, 0.05, 0.14, w); });
    noise(700, 0.6, 0.34, 0.16, 0.58, 'bandpass', 3400);
    noise(5200, 0.7, 0.34, 0.3, 0.9, 'highpass', 1800);
    [[392, 0.92], [523, 1.02], [659, 1.12], [784, 1.24]].forEach(([f, w]) => { tone('triangle', f, f, 0.34, 0.26, w); tone('square', f / 2, f / 2, 0.2, 0.06, w); });
    [523, 659, 784, 1047].forEach((f) => tone('triangle', f, f, 1.1, 0.17, 1.38));
    noise(1100, 0.5, 1.7, 0.28, 1.34); noise(2300, 0.8, 1.4, 0.16, 1.42);
  },
  chime() { tone('sine', 880, 880, 0.12, 0.2); tone('sine', 1320, 1320, 0.2, 0.2, 0.09); },
  power(on) { if (on) { tone('sawtooth', 220, 880, 0.22, 0.16); tone('triangle', 660, 1320, 0.25, 0.2, 0.05); } else tone('triangle', 600, 300, 0.12, 0.16); },
  reveal() { tone('sine', 1320, 1760, 0.12, 0.18); },
  flameIgnite() { noise(1650, 0.55, 0.42, 0.19, 0, 'bandpass', 260); tone('sawtooth', 150, 760, 0.38, 0.14); },
  flameImpact() { noise(140, 0.8, 0.52, 0.38, 0, 'lowpass', 900); noise(1250, 0.7, 0.42, 0.28, 0.01, 'bandpass', 180); tone('sine', 90, 38, 0.44, 0.42); tone('triangle', 520, 115, 0.38, 0.28); },
  dunkWhoosh() { noise(2400, 0.5, 0.42, 0.24, 0, 'highpass', 520); tone('sawtooth', 180, 680, 0.34, 0.18); },
  dunkImpact() { noise(115, 0.75, 0.48, 0.46, 0, 'lowpass', 720); tone('sine', 78, 35, 0.48, 0.5); tone('triangle', 420, 92, 0.35, 0.3); },
  dunkRim() { tone('triangle', 1380, 520, 0.34, 0.25); tone('sine', 920, 680, 0.42, 0.18, 0.04); noise(1800, 2.2, 0.18, 0.16, 0, 'bandpass', 780); },
};
