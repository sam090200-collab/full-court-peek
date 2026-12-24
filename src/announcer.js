// Courtside announcer: one line at key moments. Each moment rotates through one to three calls, not every play.
// Played with <audio>, including when opened directly (file://); silent when sound is off or in demo mode.
import { muted, soundMuted, duckMusic } from './audio.js';

// [number of calls, priority]: higher priorities can interrupt the current call; lower ones wait for it to finish
export const CALLS = Object.freeze({
  tipoff: [2, 2], peek: [2, 1], good: [3, 1], perfect: [2, 1], three: [2, 3], dunk: [2, 3], ankles: [2, 2], miss: [2, 1],
  block: [2, 3], steal: [2, 2], trap: [1, 2], foul: [1, 2], slow: [1, 1], caught: [2, 4], ejected: [1, 5], clutch: [1, 2], win: [2, 5], lose: [1, 5],
});
export const callFile = (name, take) => `assets/calls/${name}_${take}.mp3`;
const GAP = 0.6;
const clips = {}, turn = {};
let now = null, nowRank = 0, freeAt = 0;

function clip(file) {
  if (!clips[file]) { const a = new Audio(file); a.preload = 'auto'; a.volume = 0.55; clips[file] = a; }
  return clips[file];
}
export function preloadCalls() { for (const [name, [takes]] of Object.entries(CALLS)) for (let i = 1; i <= takes; i++) clip(callFile(name, i)); }
export function stopCall() { if (now) { now.pause(); now = null; } nowRank = 0; freeAt = 0; }
/** Speak one line. Return whether it was actually played. */
export function call(name, at = performance.now() / 1000) {
  const [takes, rank] = CALLS[name];
  if (muted || soundMuted) return false;
  if (at < freeAt && rank <= nowRank) return false;
  if (now) now.pause();
  turn[name] = (turn[name] ?? Math.floor(Math.random() * takes)) % takes + 1;
  const a = clip(callFile(name, turn[name])), sec = a.duration > 0 ? a.duration : 1.6;
  now = a; nowRank = rank; freeAt = at + sec + GAP;
  a.currentTime = 0; a.play()?.catch?.(() => {});
  duckMusic(sec);
  return true;
}