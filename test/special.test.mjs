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
const {
  World, HOOP, FLAME_PARTICLE_SIZE, FLAME_TRAIL_LENGTH, createFlameParticleTexture,
  createFlameParticleMaterials, flameArcPosition, flameTrailPoint,
} = await import('data:text/javascript;base64,' + Buffer.from(worldBundle.outputFiles[0].text).toString('base64'));
const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const worldSource = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('pickSpecial chooses only made three-pointers or perfect made twos', () => {
  assert.equal(pickSpecial({ three: true, timing: 'bad', made: true }), 'flame3');
  assert.equal(pickSpecial({ three: true, timing: 'perfect', made: false }), null);
  assert.equal(pickSpecial({ three: false, timing: 'perfect', made: true }), 'dunk360');
  assert.equal(pickSpecial({ three: false, timing: 'normal', made: true }), null);
  assert.equal(pickSpecial({ three: false, timing: 'perfect', made: false }), null);
  assert.equal(pickSpecial({ timing: 'perfect', made: true }), 'dunk360');
  assert.equal(pickSpecial(), null);
});

test('flame and celebration particles share one soft circular texture', () => {
  const stops = [], fills = [];
  const context = {
    createRadialGradient(...args) {
      assert.deepEqual(args, [32, 32, 0, 32, 32, 32]);
      return { addColorStop: (...stop) => stops.push(stop) };
    },
    fillRect: (...rect) => fills.push(rect),
  };
  const canvas = { width: 0, height: 0, getContext: (type) => type === '2d' ? context : null };
  const texture = createFlameParticleTexture(canvas);
  const materials = createFlameParticleMaterials(texture);

  assert.equal(canvas.width, 64);
  assert.equal(canvas.height, 64);
  assert.deepEqual(stops, [[0, '#ffffff'], [0.35, 'rgba(255,255,255,0.72)'], [0.72, 'rgba(255,255,255,0.18)'], [1, 'rgba(255,255,255,0)']]);
  assert.deepEqual(fills, [[0, 0, 64, 64]]);
  assert.equal(materials.flame.map, texture);
  assert.equal(materials.fx.map, texture);
  assert.equal(materials.flame.opacity, 0.5);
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
    fly(to, duration, arc, then, progress) { callbacks.push(`ball-fly-${world.flameState?.stage}`); progress?.(0.82); then(); },
  };
  world.onSpecialComplete = () => callbacks.push('special-complete');
  world.at = (time, fn) => { events.push({ time, fn }); events.sort((a, b) => a.time - b.time); };
  world.setOpenLane = () => {}; world.focusShot = () => callbacks.push('focus-shot'); world.clearShotFocus = () => {};
  world.setSlow = () => {}; world.celebrate = () => {};
  world.beginFlameThree = () => { world.flameState = { stage: 'charge', random: () => 0.5 }; callbacks.push('charge'); };
  world.launchFlameThree = () => { world.flameState.stage = 'flight'; callbacks.push('flight'); };
  world.impactFlameThree = (onSpecialEvent) => { world.flameState.stage = 'impact'; callbacks.push('impact'); onSpecialEvent?.('impact'); };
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
  assert.deepEqual(callbacks.filter((event) => ['charge', 'flight', 'impact'].includes(event)), ['charge', 'flight', 'impact']);
  assert.ok(callbacks.includes('ball-fly-flight'), 'the player shot must launch the flame before the ball flies');
  assert.ok(!callbacks.includes('focus-shot'), 'special shots must not apply focusShot zoom');
});

test('online offense and defense both activate the authoritative made flame shot before flight', () => {
  for (const team of ['us', 'them']) {
    const stages = [], events = [], specialEvents = [];
    const actor = {
      armsT: 0, pos: { x: team === 'us' ? -4.6 : 4.6, y: 0, z: -7.5 }, height: 1.8,
      clearPassPose() {}, faceTo() {}, play() {}, moveTo() {},
    };
    const world = Object.create(World.prototype);
    const state = world.offensePlay = { team, round: 5, stage: 'shoot', shotCallbacks: [] };
    const offense = [actor, actor, actor];
    world.us = team === 'us' ? offense : [actor, actor, actor];
    world.them = team === 'them' ? offense : [actor, actor, actor];
    world.playT = 0; world.events = []; world.playing = true; world.actors = [];
    world.ball = { hold() {}, free() {}, fly(to, duration, arc, then) { stages.push(`ball-${world.flameState?.stage}`); then(); } };
    world.at = (time, fn) => { events.push({ time, fn }); events.sort((a, b) => a.time - b.time); };
    world.setOpenLane = () => {}; world.focusShot = () => {}; world.clearShotFocus = () => {}; world.celebrate = () => {};
    world.setSlow = () => {};
    world.beginFlameThree = (shooter) => { world.flameState = { shooter, stage: 'charge', random: () => 0.5 }; stages.push('charge'); };
    world.launchFlameThree = () => { world.flameState.stage = 'flight'; stages.push('flight'); };
    world.impactFlameThree = (callback) => { world.flameState.stage = 'impact'; stages.push('impact'); callback?.('impact'); };
    world.finishFlameThree = () => { world.flameState = null; };

    assert.equal(world.shootOffense(1, true, () => {}, true, {
      waitForOutcome: true, onSpecialEvent: (event) => specialEvents.push(event),
    }), true);
    while (events.length && events[0].time <= 0.35) {
      const event = events.shift(); world.playT = event.time; event.fn();
    }
    world.setShotOutcome('score', 'flame3');

    assert.deepEqual(stages, ['charge', 'flight', 'ball-flight', 'impact'], `${team} view should show charge → flight → impact`);
    assert.deepEqual(specialEvents, ['ignite', 'impact'], `${team} view should receive matching flame effects`);
    assert.equal(state.authoritativeOutcome, 'score');
  }
  assert.match(mainSource, /world\.setShotOutcome\(message\.outcome,\s*play\.special\)/,
    'the server-confirmed special must be passed into an already-started online shot');
  assert.ok((mainSource.match(/onSpecialEvent: \(event\) => handleFlameEvent\(event,/g) || []).length >= 2,
    'local and remote online shots must route ignite and impact effects to both clients');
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

test('flame camera switches from shooter to a fixed court panorama and charge emits particles', () => {
  const world = Object.create(World.prototype);
  const slowCalls = [];
  const shooter = { pos: { x: -4.6, y: 0, z: -7.5 }, height: 1.8, model: { traverse() {} } };
  world.particlePool = createParticlePool();
  world.finishFlameThree = () => { world.flameState = null; };
  world.setSlow = (...args) => slowCalls.push(args);
  world.beginFlameThree(shooter, 0, 3, 'us', 123);
  slowCalls.length = 0;
  assert.equal(world.specialCamera.targetKind, 'shooter');
  assert.ok(world.specialCamera.distance >= 3.2);

  world.flameAccumulator = 0; world.ball = { pos: { x: -4.6, y: 2, z: -7.5 } };
  world.flameLight = { position: { copy() {} }, intensity: 0 };
  world.particleGeometry = { attributes: { position: { setXYZ() {} }, color: { setXYZ() {} }, particleScale: { setX() {} } } };
  world.shockwaveLife = 0; world.flameFlashLife = 0; world.flameBloomLife = 0;
  world.updateFlameThree(0.08);
  assert.ok(world.particlePool.active > 0, 'charge stage must populate the flame particle pool');
  const charged = world.particlePool.particles.filter((particle) => particle.active);
  assert.ok(Math.min(...charged.map((particle) => particle.y)) > world.ball.pos.y - 0.2);
  assert.ok(Math.max(...charged.map((particle) => particle.y)) > world.ball.pos.y, 'charge flames must wrap above the ball');

  world.launchFlameThree();
  const activeFlame = world.flameState;
  assert.equal(world.specialCamera.targetKind, 'court');
  assert.equal(world.specialCamera.fov, 44);
  assert.equal(world.specialCamera.rate, 16);
  assert.equal(world.specialCamera.position.y, 2.3);
  assert.ok(world.specialCamera.position.z > Math.max(shooter.pos.z, HOOP.z), 'flight camera must stay on the court side');
  const middleX = (shooter.pos.x + HOOP.x) / 2, middleZ = (shooter.pos.z + HOOP.z) / 2;
  assert.ok(Math.abs(Math.hypot(world.specialCamera.position.x - middleX, world.specialCamera.position.z - middleZ) - 6.4) < 1e-6);
  assert.deepEqual([world.specialCamera.midpoint.x, world.specialCamera.midpoint.z], [middleX, middleZ]);
  assert.deepEqual(slowCalls, [[0.5, 1.6, 0.12]], 'the full ball flight should be slowed to half speed');
  for (const x of [-4.6, 0, 4.6]) {
    world.flameState = { lane: 1, shooter: { pos: { x, y: 0, z: -7.5 } } };
    world.setFlameCameraStage('flight');
    const position = world.specialCamera.position;
    assert.ok(position.z > Math.max(-7.5, HOOP.z), `lane x=${x} must stay on the inside of both shooter and hoop`);
    assert.ok(Math.abs(Math.hypot(position.x - x / 2, position.z - (-7.5 + HOOP.z) / 2) - 6.4) < 1e-6);
  }
  world.flameState = activeFlame;
  world.burst = () => {}; world.crowdCheer = () => {};
  world.shockwave = { visible: false, scale: { setScalar() {} }, material: { opacity: 0 } };
  world.impactFlameThree();
  assert.equal(world.specialCamera.targetKind, 'hoop');
  assert.ok(FLAME_PARTICLE_SIZE <= 0.6, 'flame particles must stay small enough to preserve a soft silhouette');
  assert.ok(FLAME_TRAIL_LENGTH >= 2, 'the flight tail must be at least two meters long');
  assert.match(worldSource, /const FLAME_COLORS = \[\[1, 0\.75, 0\.25\]/, 'the flame palette should start orange, not near-white');
});

test('three-point flame ignition advances in 0.35-meter steps from the shooter', () => {
  const state = { shooter: { pos: { x: 0, z: -7.5 } }, lineAngle: 0, lineRadius: 4.1 };
  const first = flameArcPosition(state, 1, 0);
  const next = flameArcPosition(state, 1, 0.35);
  assert.deepEqual(first, { x: 0, y: 0.5, z: -7.5 });
  assert.ok(Math.abs(Math.hypot(next.x - first.x, next.z - first.z) - 0.35) < 1e-6);
  assert.equal(flameArcPosition(state, 1, 20), null, 'ignition must stop at the three-point arc end');
});

test('flight flame tail follows the trajectory backward for more than two meters', () => {
  const ball = { x: 0, y: 2, z: -2 };
  const flight = { p0: { x: 0, y: 1, z: 0 }, to: { x: 0, y: 3, z: -4 }, dur: 1, arc: 1, t: 0.5 };
  const tail = flameTrailPoint(ball, flight, FLAME_TRAIL_LENGTH);
  assert.ok(Math.abs(Math.hypot(tail.x - ball.x, tail.y - ball.y, tail.z - ball.z) - FLAME_TRAIL_LENGTH) < 1e-6);
  assert.ok(tail.y < ball.y && tail.z > ball.z, 'tail should trail down and backward against the ball trajectory');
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