import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { blockSpaceWhilePaused, handleVisibilityChange, PauseController } from '../src/pause.js';

const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

function makeClock() {
  let now = 0, nextId = 0;
  const timers = new Map();
  const controller = new PauseController({
    now: () => now,
    setTimer(fn, delay) { const id = ++nextId; timers.set(id, { fn, delay }); return id; },
    clearTimer(id) { timers.delete(id); },
  });
  return { controller, timers, advance(ms) { now += ms; }, now: () => now };
}

test('pause freezes match and round clocks, then resumes from the saved time', () => {
  const { controller } = makeClock(), game = { match: 0, round: 0 };
  const tick = (dt) => controller.run(dt, (step) => { game.match += step; game.round += step; });
  tick(0.25);
  assert.equal(controller.pause(true), true);
  assert.equal(tick(60), false);
  assert.deepEqual(game, { match: 0.25, round: 0.25 });
  assert.equal(controller.resume(), true);
  tick(0.5);
  assert.deepEqual(game, { match: 0.75, round: 0.75 });
  assert.match(main, /function tick\(dt\) \{ pauseController\.run\(dt, tickActive\); \}/);
});

test('space is prevented during pause and cannot activate peek', () => {
  let prevented = false, peek = false;
  const event = { code: 'Space', preventDefault() { prevented = true; } };
  const blocked = blockSpaceWhilePaused(event, true);
  assert.equal(blocked, true);
  if (!blocked) peek = true;
  assert.equal(prevented, true);
  assert.equal(peek, false);
  assert.match(main, /blockSpaceWhilePaused\(e, true\); return;/);
});

test('paused inactivity returns to title at 60 seconds', () => {
  const { controller, timers, advance } = makeClock();
  let returnedToTitle = 0;
  controller.onTimeout = () => returnedToTitle++;
  controller.pause(true);
  assert.equal([...timers.values()][0].delay, 60000);
  const timer = [...timers.values()][0];
  advance(60000);
  timer.fn();
  assert.equal(controller.paused, false);
  assert.equal(returnedToTitle, 1);
});

test('pause-screen activity resets the 60-second deadline', () => {
  const { controller, advance } = makeClock();
  controller.pause(true);
  advance(59000);
  assert.equal(controller.touch(), true);
  advance(59999);
  assert.equal(controller.checkTimeout(), false);
  advance(1);
  assert.equal(controller.checkTimeout(), true);
});

test('a late resume cannot bypass the inactivity timeout', () => {
  const { controller, advance } = makeClock();
  let returnedToTitle = 0;
  controller.onTimeout = () => returnedToTitle++;
  controller.pause(true);
  advance(60000);
  assert.equal(controller.resume(), false);
  assert.equal(controller.paused, false);
  assert.equal(returnedToTitle, 1);
});

test('visibility becoming hidden auto-pauses only an eligible live match', () => {
  const { controller } = makeClock();
  assert.equal(handleVisibilityChange(controller, true, false), false);
  assert.equal(controller.paused, false);
  assert.equal(handleVisibilityChange(controller, true, true), true);
  assert.equal(controller.paused, true);
  assert.match(main, /handleVisibilityChange\(pauseController, document\.visibilityState === 'hidden', G\.mode === 'play' && !G\.demo && !G\.online\)/);
});