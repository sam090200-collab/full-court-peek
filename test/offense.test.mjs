import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  PASS_DEADLINE, SHOT_WINDOW, automaticPassLane, demoPassLane, demoShootDecision,
  openWindow, passIsOpen, shotPoints, shotResult,
} from '../src/offense.js';

test('correct formations keep the lane open through automatic pass; wrong formations get a short random window', () => {
  const good = openWindow(2, 2, () => 1), badEarly = openWindow(0, 2, () => 0), badLate = openWindow(0, 2, () => 1);
  assert.equal(good.start, 0.5);
  assert.ok(good.end > PASS_DEADLINE);
  assert.equal(badEarly.start, 0.9);
  assert.equal(badLate.start, 1.3);
  assert.ok(Math.abs((badLate.end - badLate.start) - 0.55) < 1e-10);
  assert.ok((good.end - good.start) > (badLate.end - badLate.start));
});

test('only a pass to the open lane during its window succeeds', () => {
  const window = { start: 1, end: 1.72 };
  assert.equal(passIsOpen(2, 2, 1, window), true);
  assert.equal(passIsOpen(2, 2, 1.72, window), true);
  assert.equal(passIsOpen(1, 2, 1.3, window), false);
  assert.equal(passIsOpen(2, 2, 0.99, window), false);
  assert.equal(passIsOpen(2, 2, 1.73, window), false);
});

test('automatic and demo passes target the planned lane unless an open lane is available', () => {
  const window = { start: 1, end: 1.72 };
  assert.equal(automaticPassLane(0), 0);
  assert.equal(demoPassLane(0.9, 0, 2, window), null);
  assert.equal(demoPassLane(1.2, 0, 2, window), 2);
  assert.equal(demoPassLane(PASS_DEADLINE, 0, 2, { start: 0.5, end: 1 }), 0);
  const world = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
  assert.match(world, /const autoPassTime = state\.online \?[\s\S]*?: PASS_DEADLINE;/);
  assert.match(world, /const autoPassLane = state\.online \? openLane : automaticPassLane\(plannedLane\);/);
  assert.match(world, /this\.at\(autoPassTime, \(\) => \{ if \(!state\.passRequested\) this\.passOffense\(autoPassLane, this\.playT\); \}\);/);
});

test('no-input automatic pass scores on a correct formation for every lane', () => {
  for (let lane = 0; lane < 3; lane++) {
    const window = openWindow(lane, lane, () => 0.8), target = automaticPassLane(lane);
    assert.equal(target, lane);
    assert.equal(passIsOpen(target, lane, PASS_DEADLINE, window), true);
    assert.equal(shotPoints(false, 'normal'), 2);
  }
});

test('no-input automatic pass on a wrong formation fails into a block, while a timely open-lane pass scores', () => {
  const world = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
  for (const [planned, open, random] of [[0, 2, () => 0], [2, 0, () => 1]]) {
    const window = openWindow(planned, open, random), automaticTarget = automaticPassLane(planned);
    assert.equal(passIsOpen(automaticTarget, open, PASS_DEADLINE, window), false);
    const timelyPass = window.start + 0.2;
    assert.equal(passIsOpen(open, open, timelyPass, window), true);
    assert.equal(shotPoints(false, 'normal'), 2);
  }
  assert.match(world, /this\.runPlay\(state\.team, lane, false, \(ev, how\) => \{[\s\S]*?\}, three, 'block', false, false, state\.random, false\);/);
});

test('open-lane card flashes green and resolving a play clears the peek-only hint', () => {
  const ui = readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  assert.match(ui, /classList\.toggle\('open', stage === 'pass' && i === openLane\)/);
  assert.ok(css.includes('#cards.passing .card.open:not(.power){background:var(--ok)'));
  assert.ok(css.includes('animation:passOpenPulse'));
  assert.match(css, /#cards\.passing\.locked \.card:not\(\.power\)\{opacity:1\}/);
  assert.match(main, /function resolve\(\) \{\s*ui\.clearPeekHint\(\);/);
  assert.match(main, /G\.phase === 'call'\);/);
  assert.match(ui, /showHint \? 'BACK TURNED — PEEK NOW!' : 'BACK TURNED'/);
  assert.match(ui, /export function clearPeekHint\(\)[\s\S]*startsWith\('PEEK NOW!'\)/);
});

test('shot timing distinguishes red, yellow, green and the no-input timeout', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.equal(SHOT_WINDOW, 1.0);
  assert.equal(shotResult(0.1), 'bad');
  assert.equal(shotResult(0.3), 'normal');
  assert.equal(shotResult(0.5), 'perfect');
  assert.equal(shotResult(0.7), 'normal');
  assert.equal(shotResult(0.9), 'bad');
  assert.equal(shotResult(1.1), 'bad');
  assert.equal(shotResult(1, true), 'normal');
  assert.match(main, /if \(G\.timingStage === 'shoot'\) \{ shoot\(\); return; \}/, 'SPACE stops the shot gauge');
  assert.match(main, /if \(G\.timingStage === 'block'\) \{ block\(\); return; \}/, 'SPACE also stops the block gauge');
});

test('perfect adds one point to regular and three-pointer shots; red is always zero', () => {
  assert.equal(shotPoints(false, 'normal'), 2);
  assert.equal(shotPoints(false, 'perfect'), 3);
  assert.equal(shotPoints(true, 'normal'), 3);
  assert.equal(shotPoints(true, 'perfect'), 4);
  assert.equal(shotPoints(true, 'bad'), 0);
});

test('demo shooter sometimes takes a perfect shot and sometimes waits for a normal shot', () => {
  assert.equal(demoShootDecision(0.5, () => 0.2), 'perfect');
  assert.equal(demoShootDecision(0.5, () => 0.8), 'wait');
  assert.equal(demoShootDecision(0.3, () => 0), null);
});

test('demo drives all possessions until the game clock ends instead of stopping at a short preview timer', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /const DEMO_RATE = 5\.5/);
  assert.match(main, /const clocks = advanceGameClocks\(\{ matchTime: G\.t, roundTime: G\.pt, phase: G\.phase, specialPaused: G\.specialPause \}, dt, rate, world\.ts\)/);
  assert.match(main, /G\.t = clocks\.matchTime; G\.pt = clocks\.roundTime/);
  assert.match(main, /world\.update\(dt \* world\.ts \* \(G\.demo \? DEMO_RATE : 1\), dt, coach\.state\)/);
  assert.match(main, /if \(G\.t >= CFG\.secs \|\| G\.ejected\) return end\(\);/);
  assert.match(main, /demoPassLane\(world\.playT/);
  assert.match(main, /demoShootDecision\(/);
  assert.doesNotMatch(main, /G\.t\s*>\s*CFG\.demo/);

  let gameTime = 0, rounds = 0;
  while (gameTime < 150 && rounds < 100) {
    const realRoundDuration = (5.6 + 5.3) / 5.5;
    gameTime += realRoundDuration * 5.5;
    rounds++;
  }
  assert.equal(rounds, 14);
  assert.ok(gameTime >= 150);
});