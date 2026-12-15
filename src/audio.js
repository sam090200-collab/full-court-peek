// 所有聲音都是程式合成的（不用音檔）。第一次按鍵或點擊後才能出聲（瀏覽器規定）。
let ac = null, master = null, noiseBuf = null;
export let muted = false;
export function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); master = ac.createGain(); master.gain.value = 0.5; master.connect(ac.destination);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.5; }
function tone(type, f0, f1, dur, vol, when = 0) {
  if (!ac || muted) return; const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}
function noise(freq, q, dur, vol, when = 0, type = 'bandpass', f1 = 0) {
  if (!ac || muted) return; const t = ac.currentTime + when, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noiseBuf; s.loop = true; f.type = type; f.frequency.setValueAtTime(freq, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur); f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.05, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.02);
}
// 觀眾的底噪：一直很小聲，得分時會衝高一下
let crowd = null;
export function ambience(on) {
  if (!ac) return;
  if (!crowd) { const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = noiseBuf; src.loop = true; f.type = 'bandpass'; f.frequency.value = 850; f.Q.value = 0.35; g.gain.value = 0; src.connect(f); f.connect(g); g.connect(master); src.start(); crowd = g; }
  crowd.gain.cancelScheduledValues(ac.currentTime); crowd.gain.setTargetAtTime(on ? 0.07 : 0, ac.currentTime, 0.4);
}
export function swell(v = 0.3) { if (!crowd) return; const t = ac.currentTime; crowd.gain.cancelScheduledValues(t); crowd.gain.setTargetAtTime(v, t, 0.08); crowd.gain.setTargetAtTime(0.07, t + 0.7, 0.6); }
export const sfx = {
  bounce() { tone('sine', 150, 60, 0.11, 0.5); noise(900, 1, 0.04, 0.08); },
  pass() { noise(1800, 0.8, 0.14, 0.12, 0, 'bandpass', 600); },
  swish() { noise(5200, 0.7, 0.32, 0.3, 0, 'highpass', 1800); tone('triangle', 660, 990, 0.14, 0.18, 0.05); tone('triangle', 990, 1320, 0.2, 0.18, 0.17); },
  block() { tone('square', 120, 50, 0.16, 0.4); noise(400, 1, 0.12, 0.3); },
  cheer(v = 0.22) { noise(1100, 0.5, 1.3, v); noise(2300, 0.8, 1.1, v * 0.6, 0.08); },
  groan() { noise(380, 0.9, 0.8, 0.2, 0, 'bandpass', 200); },
  pick() { tone('triangle', 520, 780, 0.07, 0.25); },
  tick() { tone('square', 1000, 1000, 0.03, 0.08); },
  heart() { tone('sine', 70, 45, 0.12, 0.7); tone('sine', 62, 40, 0.12, 0.55, 0.16); },
  alert() { tone('square', 880, 880, 0.07, 0.16); tone('square', 880, 880, 0.07, 0.16, 0.11); },
  whistle() { for (const w of [0, 0.34]) { tone('sine', 2850, 2700, 0.26, 0.28, w); tone('sine', 3050, 2950, 0.26, 0.2, w); noise(3000, 6, 0.26, 0.12, w); } },
  buzzer() { tone('sawtooth', 196, 196, 1.0, 0.3); tone('square', 199, 199, 1.0, 0.16); },
  start() { tone('triangle', 440, 440, 0.12, 0.3); tone('triangle', 660, 660, 0.12, 0.3, 0.14); tone('triangle', 880, 880, 0.25, 0.3, 0.28); },
  chime() { tone('sine', 880, 880, 0.12, 0.2); tone('sine', 1320, 1320, 0.2, 0.2, 0.09); },
  power(on) { if (on) { tone('sawtooth', 220, 880, 0.22, 0.16); tone('triangle', 660, 1320, 0.25, 0.2, 0.05); } else tone('triangle', 600, 300, 0.12, 0.16); },
  reveal() { tone('sine', 1320, 1760, 0.12, 0.18); },
};
