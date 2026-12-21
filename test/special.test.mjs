import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import { advanceGameClocks, createParticlePool, createSeededRandom, pickSpecial, specialSeed } from '../src/special.js';

const worldBundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/world.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { World, FLAME_PARTICLE_SIZE, FLAME_TRAIL_LENGTH } = await import('data:text/javascript;base64,' + Buffer.from(worldBundle.outputFiles[0].text).toString('base64'));
const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('pickSpecial chooses only made three-pointers or perfect made twos', () => {
  assert.equal(pickSpecial({ three: true, timing: 'bad', made: true }), 'flame3');
  assert.equal(pickSpecial({ three: true, timing: 'perfect', made: false }), null);
  assert.equal(pickSpecial({ three: false, timing: 'perfect', made: true }), 'dunk360');
  assert.equal(pickSpecial({ three: false, timing: 'normal', made: true }), null);
  assert.equal(pickSpecial({ three: false, timing: 'perfect', made: false }), null);
  assert.equal(pickSpecial({ timing: 'perfect', made: true }), 'dunk360');
  assert.equal(pickSpecial(), null);
});

test('special timelines finish once and invoke every registered shot callback', () => {
  const callbacks = [], events = [];
  const actor = {
    armsT: 0, pos: { x: 0, z: 0 }, height: 1.8,
    clearPassPose() {}, faceTo() {}, play() {}, moveTo() {},
  };
  const world = Object.create(World.prototype);
  const state = world.offensePlay = { team: 'us', round: 4, stage: 'shoot', authoritativeOutcome: 'score', shotCallbacks: [] };
  world.us = [actor, actor, actor]; world.them = [actor, actor, actor];
  world.playT = 0; world.events = []; world.playing = true; world.actors = [];
  world.ball = {
    hold() {}, free() {},
    fly(to, duration, arc, then, progress) { progress?.(0.82); then(); },
  };
  world.onSpecialComplete = () => callbacks.push('special-complete');
  world.at = (time, fn) => { events.push({ time, fn }); events.sort((a, b) => a.time - b.time); };
  world.setOpenLane = () => {}; world.focusShot = () => callbacks.push('focus-shot'); world.clearShotFocus = () => {};
  world.setSlow = () => {}; world.celebrate = () => {};
  world.beginFlameThree = () => { world.flameState = { random: () => 0.5 }; callbacks.push('charge'); };
  world.launchFlameThree = () => callbacks.push('launch');
  world.impactFlameThree = (onSpecialEvent) => { callbacks.push('impact'); onSpecialEvent?.('impact'); };
  world.finishFlameThree = () => { world.flameState = null; };

  assert.equal(world.shootOffense(1, true, (event) => callbacks.push(event), true, {
    special: 'flame3', round: 4, onComplete: () => callbacks.push('option-complete'),
    onSpecialEvent: (event) => callbacks.push(`event-${event}`),
  }), true);
  world.onShotComplete(() => callbacks.push('registered-complete'));

  while (events.length) {
    const event = events.shift();
    world.playT = event.time;
    event.fn();
  }

  assert.equal(state.shotAnimationDone, true);
  assert.equal(world.offensePlay, null);
  assert.equal(callbacks.filter((event) => event === 'score').length, 1);
  assert.equal(callbacks.filter((event) => event === 'option-complete').length, 1);
  assert.equal(callbacks.filter((event) => event === 'registered-complete').length, 1);
  assert.equal(callbacks.filter((event) => event === 'special-complete').length, 1);
  assert.ok(callbacks.includes('event-ignite'));
  assert.ok(callbacks.includes('event-impact'));
  assert.ok(!callbacks.includes('focus-shot'), 'special shots must not apply focusShot zoom');
});

test('ordinary shot completion survives the default celebration random and clears shot focus', () => {
  const callbacks = [], events = [];
  const actor = {
    armsT: 0, pos: { x: 0, z: 0 }, height: 1.8,
    clearPassPose() {}, faceTo() {}, play() {}, moveTo() {},
  };
  const world = Object.create(World.prototype);
  const state = world.offensePlay = { team: 'us', round: 1, stage: 'shoot', authoritativeOutcome: 'score', shotCallbacks: [] };
  world.us = [actor, actor, actor]; world.them = [actor, actor, actor];
  world.playT = 0; world.events = []; world.playing = true; world.actors = [];
  world.ball = { hold() {}, free() {}, fly(to, duration, arc, then, progress) { progress?.(0.5); then(); } };
  world.at = (time, fn) => { events.push({ time, fn }); events.sort((a, b) => a.time - b.time); };
  world.setOpenLane = () => {};
  world.focusShot = (shooter) => { world.shotFocus = shooter; };
  world.clearShotFocus = () => { world.shotFocus = null; callbacks.push('focus-cleared'); };
  world.setSlow = () => {};
  world.burst = () => {};
  world.celebrate = (shooter, random = Math.random) => { random(); callbacks.push('celebrated'); };

  assert.equal(world.shootOffense(1, true, () => {}, false), true);
  world.onShotComplete(() => callbacks.push('registered-complete'));
  assert.doesNotThrow(() => {
    while (events.length) {
      const event = events.shift();
      world.playT = event.time;
      event.fn();
    }
  });

  assert.equal(state.shotAnimationDone, true);
  assert.equal(world.offensePlay, null);
  assert.equal(world.shotFocus, null);
  assert.ok(callbacks.includes('focus-cleared'));
  assert.ok(callbacks.includes('celebrated'));
  assert.ok(callbacks.includes('registered-complete'));
});

test('flame camera progresses from shooter to ball to hoop and charge emits particles', () => {
  const world = Object.create(World.prototype);
  const shooter = { pos: { x: -4.6, y: 0, z: -7.5 }, height: 1.8, model: { traverse() {} } };
  world.particlePool = createParticlePool();
  world.finishFlameThree = () => { world.flameState = null; };
  world.setSlow = () => {};
  world.beginFlameThree(shooter, 0, 3, 'us', 123);
  assert.equal(world.specialCamera.targetKind, 'shooter');
  assert.ok(world.specialCamera.distance >= 3.2);

  world.flameAccumulator = 0; world.ball = { pos: { x: -4.6, y: 2, z: -7.5 } };
  world.flameLight = { position: { copy() {} }, intensity: 0 };
  world.particleGeometry = { attributes: { position: { setXYZ() {} }, color: { setXYZ() {} } } };
  world.shockwaveLife = 0; world.flameFlashLife = 0; world.flameBloomLife = 0;
  world.updateFlameThree(0.08);
  assert.ok(world.particlePool.active > 0, 'charge stage must populate the flame particle pool');

  world.launchFlameThree();
  assert.equal(world.specialCamera.targetKind, 'ball');
  world.burst = () => {}; world.crowdCheer = () => {};
  world.shockwave = { visible: false, scale: { setScalar() {} }, material: { opacity: 0 } };
  world.impactFlameThree();
  assert.equal(world.specialCamera.targetKind, 'hoop');
  assert.ok(FLAME_PARTICLE_SIZE >= 1.15, 'flame particles must be at least 2.5 ball diameters wide');
  assert.ok(FLAME_TRAIL_LENGTH >= 2, 'the flight tail must be at least two meters long');
});

test('special and low-quality particle pools have hard caps and clear all active particles', () => {
  const full = createParticlePool(), low = createParticlePool(true);
  assert.equal(full.capacity, 400);
  assert.equal(low.capacity, 200);
  for (let i = 0; i < 500; i++) full.spawn({ life: 1 });
  for (let i = 0; i < 300; i++) low.spawn({ life: 1 });
  assert.equal(full.active, 400);
  assert.equal(low.active, 200);
  full.clear(); low.clear();
  assert.equal(full.active, 0);
  assert.equal(low.active, 0);
});

test('paused single-player special clocks hold match and round time until completion', () => {
  const before = { matchTime: 9, roundTime: 2, phase: 'play', specialPaused: true };
  assert.deepEqual(advanceGameClocks(before, 0.5, 1, 0.25), { matchTime: 9, roundTime: 2 });
  assert.deepEqual(advanceGameClocks({ ...before, specialPaused: false }, 0.5, 1, 0.25), { matchTime: 9.5, roundTime: 2.125 });
  assert.match(mainSource, /advanceGameClocks\(\{ matchTime: G\.t, roundTime: G\.pt, phase: G\.phase, specialPaused: G\.specialPause \}/);
});

test('?test mode special seeds reproduce the same particle and burst random stream', () => {
  const seed = specialSeed(12, 2, 'seat-1');
  const first = createSeededRandom(seed), second = createSeededRandom(specialSeed(12, 2, 'seat-1'));
  assert.deepEqual(Array.from({ length: 64 }, first), Array.from({ length: 64 }, second));
  assert.match(mainSource, /Q\.has\('test'\)/);
});