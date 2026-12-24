// 現場播報員：關鍵時刻喊一句。每種時刻有一到三種喊法輪流，不會每一球都喊。
// 用 <audio> 播，直接開檔案（file://）也能播；音效關掉、示範模式時不出聲。
import { muted, soundMuted, duckMusic } from './audio.js';

// [有幾種喊法, 優先度]：優先度高的可以打斷正在喊的，低的要等前一句喊完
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
/** 喊一句。回傳有沒有真的喊 */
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