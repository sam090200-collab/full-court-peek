import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const played = [];
globalThis.Audio = class { constructor(src) { this.src = src; this.duration = 1; this.paused = true; } play() { this.paused = false; played.push(this.src); return Promise.resolve(); } pause() { this.paused = true; } };
const { CALLS, call, callFile, stopCall } = await import('../src/announcer.js');
const audio = await import('../src/audio.js');
const { CUTIN_IDS, nextLayout } = await import('../src/cutin.js');
const root = new URL('../', import.meta.url);

test('every announcer line and close-up used by the game has its file, and each stays small', () => {
  for (const [name, [takes]] of Object.entries(CALLS)) for (let i = 1; i <= takes; i++) assert.ok(fs.statSync(new URL(callFile(name, i), root)).size < 60_000, `${name} ${i}`);
  for (const id of CUTIN_IDS) for (const type of ['mp4', 'jpg']) assert.ok(fs.statSync(new URL(`assets/cutin/${id}.${type}`, root)).size < 500_000, `${id}.${type}`);
});
test('main.js only asks for announcer lines and close-ups that exist', () => {
  const main = fs.readFileSync(new URL('src/main.js', root), 'utf8');
  for (const [, name] of main.matchAll(/\bcall\('(\w+)'\)/g)) assert.ok(CALLS[name], name);
  for (const [, id] of main.matchAll(/cutIn\(\['(\w+)'\]/g)) assert.ok(CUTIN_IDS.includes(id), id);
});
test('a bigger moment interrupts, a smaller one waits, and takes alternate', () => {
  stopCall(); played.length = 0;
  assert.equal(call('good', 10), true);
  assert.equal(call('miss', 10.2), false, 'same rank waits for the line to finish');
  assert.equal(call('block', 10.4), true, 'a rejection cuts in');
  assert.equal(call('good', 11), false);
  assert.equal(call('block', 20), true);
  assert.notEqual(played.at(-1), played.at(-2), 'the two rejection lines take turns');
});
test('the announcer is silent while sound effects are off or the game is muted', () => {
  stopCall(); audio.setMuted(true); assert.equal(call('dunk', 30), false); audio.setMuted(false);
  assert.equal(call('dunk', 31), true);
});
test('close-ups rotate through different panel shapes and never repeat one twice in a row', () => {
  const css = fs.readFileSync(new URL('style.css', root), 'utf8');
  for (const count of [1, 2]) {
    const seen = Array.from({ length: 8 }, () => nextLayout(count));
    seen.slice(1).forEach((layout, i) => assert.notEqual(layout, seen[i]));
    assert.equal(new Set(seen).size, count === 1 ? 4 : 2);
    for (const layout of seen) assert.ok(css.includes(`#cutin.${layout} .`), `${layout} has a style`);
  }
});