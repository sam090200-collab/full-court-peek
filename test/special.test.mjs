import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import * as THREE from '../vendor/three.module.js';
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

test('pickSpecial chooses lane-specific PERFECT specials only for made shots', () => {
  assert.equal(pickSpecial({ three: true, timing: 'bad', made: true }), 'flame3');
  assert.equal(pickSpecial({ three: true, timing: 'perfect', made: false }), null);
  assert.equal(pickSpecial({ three: false, timing: 'perfect', made: true }), 'dunk360');
  assert.equal(pickSpecial({ timing: 'perfect', made: true, lane: 0 }), 'flame3');
  assert.equal(pickSpecial({ timing: 'perfect', made: true, lane: 2 }), 'flame3');
  assert.equal(pickSpecial({ timing: 'perfect', made: true, lane: 1 }), 'dunk360');
  assert.equal(pickSpecial({ three: false, timing: 'normal', made: true }), null);
  assert.equal(pickSpecial({ three: false, timing: 'perfect', made: false }), null);
  assert.equal(pickSpecial({ timing: 'perfect', made: true }), 'dunk360');
  assert.equal(pickSpecial(), null);
});

test('aimAt hides markers and endAim restores markers and every actor visibility', () => {
  const marker = (visible = true) => ({ visible });
  const actor = (overrides = {}) => ({
    root: { visible: true }, homeMark: marker(), teamMark: marker(), openMark: marker(), openRing: marker(), ...overrides,
  });
  const players = [actor(), actor({ root: { visible: false }, homeMark: marker(false) }), actor()];
  const world = Object.create(World.prototype);
  Object.assign(world, { actors: players, us: [players[0], players[1]], them: [players[2]], camMode: 'wide' });

  world.aimAt('shoot', 0, 'us');
  assert.equal(world.camMode, 'aim');
  assert.ok(players.every((player) => [player.homeMark, player.teamMark, player.openMark, player.openRing].every((item) => !item.visible)));
  players.forEach((player) => { player.root.visible = false; });
  world.endAim();

  assert.equal(world.aim, null);
  assert.equal(world.camMode, 'shot');
  assert.ok(players.every((player) => player.root.visible), 'every actor becomes visible when aim ends');
  assert.deepEqual(players.map((player) => player.homeMark.visible), [true, false, true], 'marker visibility is restored to its prior state');
  assert.ok(players.every((player) => player.teamMark.visible && player.openMark.visible && player.openRing.visible));
});

test('shoot and block close-up cameras update with finite positions', () => {
  const actor = (x, z) => ({ pos: new THREE.Vector3(x, 0, z), root: { visible: true }, update() {} });
  const makeWorld = () => {
    const us = [actor(-2, -8), actor(0, -8), actor(2, -8)], them = [actor(-2, -5), actor(0, -5), actor(2, -5)];
    const world = Object.create(World.prototype);
    Object.assign(world, {
      actors: [...us, ...them], us, them, camMode: 'wide', setSpecialMarkersVisible() {},
      playing: false, keyartActive: false, coverPoseState: { weight: 0, from: 0, target: 0, elapsed: 0, duration: 0 }, coverPoses: [],
      advanceDefenseWait() {}, updateFlameThree() {}, updateDunk360() {}, updateIntro() {}, updateCrowd() {}, updateSlow() {},
      ball: { owner: null, pos: new THREE.Vector3(), update() {} }, boardTex: { offset: { x: 0 } },
      netKick: 0, fxLife: 0, camT: 0, camZoom: 1, peekK: 0, shake: 0,
      camBase: { pos: new THREE.Vector3(), at: new THREE.Vector3(), fov: 40 },
      camPeek: { pos: new THREE.Vector3(), at: new THREE.Vector3(), fov: 40 },
      cam: { position: new THREE.Vector3(), lookAt() {}, updateProjectionMatrix() {} },
      dPos: new THREE.Vector3(), dAt: new THREE.Vector3(), dFov: 40, _wp: new THREE.Vector3(), _wa: new THREE.Vector3(), _at: new THREE.Vector3(),
    });
    return world;
  };

  for (const [kind, team] of [['shoot', 'us'], ['block', 'them']]) {
    const world = makeWorld();
    assert.doesNotThrow(() => {
      world.aimAt(kind, 1, team);
      world.update(0.016, 0.016);
    }, `${kind} close-up camera update`);
    for (const vector of [world.dPos, world.dAt]) {
      assert.ok([vector.x, vector.y, vector.z].every(Number.isFinite), `${kind} camera vector is finite`);
    }
  }
});

test('clearSpecialEffects ends an active aim and restores its markers and actors', () => {
  const player = {
    root: { visible: true }, homeMark: { visible: true }, teamMark: { visible: true },
    openMark: { visible: true }, openRing: { visible: true },
  };
  const world = Object.create(World.prototype);
  Object.assign(world, { actors: [player], us: [player], them: [], camMode: 'wide' });
  world.aimAt('block', 1);
  player.root.visible = false;
  world.clearSpecialEffects();

  assert.equal(world.aim, null);
  assert.equal(player.root.visible, true);
  assert.ok([player.homeMark, player.teamMark, player.openMark, player.openRing].every((item) => item.visible));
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

test('dunk360 advances charge → flight → impact, calls completion, and lands under the basket', () => {
  const stages = [], completions = [], visible = [], sceneObjects = [], slowCalls = [];
  let chargeCamera, flightCamera, impactCamera;
  const hand = { position: new THREE.Vector3(), getWorldPosition(out) { return out.copy(this.position); } };
  const actor = {
    pos: new THREE.Vector3(-4.6, 0, -7.5), yaw: 0.25, tyaw: 0.4, armsT: 0.2, height: 1.8, hand,
    mv: { marker: true }, look: { marker: true }, passPose: { marker: true }, curName: 'ready', idle: 'ready',
    root: { position: null, rotation: new THREE.Euler(0, 0.25, 0), scale: new THREE.Vector3(1.1, 1, 0.9), visible: true },
    groundRing: { position: new THREE.Vector3(0, 0.016, 0) }, shadow: { position: new THREE.Vector3(0, 0.012, 0) },
    homeMark: { visible: true }, teamMark: { visible: true }, openMark: { visible: true }, openRing: { visible: true },
    play(name) { this.curName = name; }, clearPassPose() { this.passPose = null; }, faceTo() {},
    setPassPose(target, kind) { this.passPose = { target, kind }; }, applyPassPose() { if (this.passPose?.kind === 'reach') hand.position.copy(this.passPose.target); },
    handPos(out) { return hand.getWorldPosition(out); },
  };
  actor.root.position = actor.pos;
  const original = { position: actor.pos.clone(), rotation: actor.root.rotation.clone(), scale: actor.root.scale.clone(), yaw: actor.yaw, tyaw: actor.tyaw, armsT: actor.armsT, curName: actor.curName, mv: actor.mv, look: actor.look };
  for (const mark of [actor.homeMark, actor.teamMark, actor.openMark, actor.openRing]) visible.push(mark);
  const world = Object.create(World.prototype);
  Object.assign(world, {
    actors: [actor], us: [actor], them: [], scene: { add: (object) => sceneObjects.push(object), remove: (object) => sceneObjects.splice(sceneObjects.indexOf(object), 1) },
    ball: { pos: new THREE.Vector3(), hold() {}, free() {} }, setSlow: (...args) => slowCalls.push(args), setOpenLane() {},
    rim: { position: new THREE.Vector3(0, HOOP.y, HOOP.z), rotation: new THREE.Euler() },
    net: { position: new THREE.Vector3(0, HOOP.y - 0.26, HOOP.z), rotation: new THREE.Euler(), scale: new THREE.Vector3(1, 1, 1) },
    shockwave: { visible: false, scale: { setScalar() {} }, position: new THREE.Vector3(), material: { opacity: 0 } },
    burst() {}, crowdCheer() {}, shake: 0, netKick: 0,
  });
  world.beginDunk360(actor, 0, 'us', 91, (event) => {
    stages.push(event);
    if (event === 'charge') chargeCamera = { ...world.specialCamera };
    if (event === 'flight') { flightCamera = { ...world.specialCamera }; }
    if (event === 'impact') impactCamera = { ...world.specialCamera };
  }, () => completions.push('done'));
  assert.deepEqual(stages, ['charge']);
  assert.ok(visible.every((mark) => !mark.visible), 'all player indicators are hidden during the special');
  const { start, target, takeoff } = world.dunkState;
  assert.deepEqual(start.toArray(), [actor.pos.x, 0, actor.pos.z]);
  assert.deepEqual(target.toArray(), [HOOP.x, Math.max(0.6, HOOP.y - actor.height * 0.71), HOOP.z + 1.02]);
  const backX = start.x - target.x, backZ = start.z - target.z, distance = Math.min(2.7, Math.hypot(backX, backZ));
  const horizontalDistance = Math.hypot(backX, backZ);
  assert.ok(Math.abs(takeoff.x - (target.x + backX / horizontalDistance * distance)) < 1e-9);
  assert.ok(Math.abs(takeoff.z - (target.z + backZ / horizontalDistance * distance)) < 1e-9);
  assert.equal(takeoff.y, 0);
  world.updateDunk360(0.28 * 1.2);
  assert.ok(Math.abs(actor.pos.x - (start.x - 0.75)) < 1e-9, 'the first fake moves away from the straight run-up');
  assert.deepEqual(stages, ['charge']);
  world.updateDunk360(0.34 * 1.2);
  assert.ok(Math.abs(actor.pos.x - ((start.x + takeoff.x) / 2 + 0.85)) < 1e-9, 'the crossover cuts to the other side');
  assert.deepEqual(stages, ['charge', 'ankle']);
  world.updateDunk360(0.37 * 1.2);
  assert.equal(world.dunkState.stage, 'charge', 'the run-up continues until DUNK.drive');
  world.updateDunk360(1.2 - world.dunkState.elapsed);
  assert.equal(world.dunkState.stage, 'flight', 'charge launches after DUNK.drive');
  assert.deepEqual(actor.pos.toArray(), takeoff.toArray());
  const spinStart = world.dunkState.spinStart;
  flightCamera = { ...world.specialCamera };
  world.updateDunk360(0);
  assert.deepEqual(actor.pos.toArray(), takeoff.toArray(), 'the first flight frame starts at takeoff rather than snapping back to start');
  world.updateDunk360(0.258);
  assert.ok(slowCalls.some(([scale, duration, fade]) => scale === 0.42 && duration === 0.5 && fade === 0.25), 'slow motion starts at k = 0.3');
  assert.ok(Math.abs(actor.pos.y + actor.groundRing.position.y - 0.016) < 1e-9, 'the ground ring remains on the court during flight');
  assert.ok(Math.abs(actor.pos.y + actor.shadow.position.y - 0.012) < 1e-9, 'the shadow remains on the court during flight');
  assert.ok(actor.pos.distanceTo(hand.position) > 0, 'the raised hand is posed above the player');
  assert.ok(world.ball.pos.distanceTo(hand.position) < 0.2, 'the ball follows the raised hand');
  world.updateDunk360(0.602);
  assert.equal(world.dunkState.stage, 'impact');
  assert.ok(Math.hypot(actor.pos.x - HOOP.x, actor.pos.z - HOOP.z) <= 1.1, 'impact starts at the hoop instead of a hard-coded floor height');
  assert.ok(world.ball.pos.distanceTo(hand.position) < 0.2, 'the ball starts impact at the hand');
  assert.ok(world.ball.pos.y > HOOP.y + 0.2 && world.ball.pos.y < HOOP.y + 0.6, 'the ball is slammed down from above the rim');
  const impactBallY = world.ball.pos.y;
  world.updateDunk360(0.1);
  assert.ok(world.ball.pos.y < impactBallY, 'the ball travels down through the hoop after impact');
  assert.ok(Math.abs(actor.pos.y + actor.groundRing.position.y - 0.016) < 1e-9, 'the ground ring remains on the court during impact');
  assert.ok(Math.abs(actor.pos.y + actor.shadow.position.y - 0.012) < 1e-9, 'the shadow remains on the court during impact');
  world.updateDunk360(0.88);

  assert.deepEqual(stages, ['charge', 'ankle', 'flight', 'impact']);
  assert.equal(stages.filter((event) => event === 'ankle').length, 1);
  assert.deepEqual(completions, ['done']);
  assert.equal(chargeCamera.targetKind, 'dunkTrack'); assert.equal(flightCamera.targetKind, 'dunkTrack'); assert.equal(impactCamera.targetKind, 'dunkTrack');
  assert.equal(chargeCamera.fov, 44); assert.equal(flightCamera.fov, 44); assert.equal(impactCamera.fov, 44);
  assert.equal(chargeCamera.rate, 9); assert.equal(flightCamera.rate, 9); assert.equal(impactCamera.rate, 9);
  assert.equal(chargeCamera.side, 1); assert.equal(flightCamera.side, 1); assert.equal(impactCamera.side, 1);
  assert.match(worldSource, /const DUNK = \{ drive: 1\.2, flight: 0\.86, hang: 0\.56, fall: 0\.42, takeoff: 2\.7, air0: 0\.16, air1: 0\.5 \}/);
  assert.equal(world.dunkState, null);
  assert.equal(actor.pos.x, HOOP.x);
  assert.equal(actor.pos.y, 0);
  assert.ok(actor.pos.z > HOOP.z && actor.pos.z - HOOP.z < 1.5, 'the player stays under the basket after landing');
  assert.equal(actor.root.rotation.x, 0);
  assert.equal(actor.root.rotation.y, spinStart);
  assert.deepEqual(actor.root.scale.toArray(), original.scale.toArray());
  assert.equal(actor.groundRing.position.y, 0.016); assert.equal(actor.shadow.position.y, 0.012);
  assert.equal(actor.yaw, actor.root.rotation.y); assert.equal(actor.tyaw, actor.yaw); assert.equal(actor.armsT, original.armsT);
  assert.equal(actor.mv, null); assert.equal(actor.look, null); assert.equal(actor.passPose, null);
  assert.ok(visible.every((mark) => mark.visible), 'all player indicators return after the special');
  assert.equal(sceneObjects.length, 0, 'the ball trail is removed after the dunk');
  assert.match(worldSource, /targetKind: 'dunkTrack'/);
  assert.match(worldSource, /opacity: 0\.3, depthWrite: false/);
});

test('cancelling dunk360 restores the saved player position and rotation', () => {
  const actor = {
    pos: new THREE.Vector3(-4.6, 0, -7.5), yaw: 0.25, tyaw: 0.4, armsT: 0.2, height: 1.8,
    mv: { marker: true }, look: { marker: true }, passPose: { marker: true }, curName: 'ready', idle: 'ready',
    root: { position: null, rotation: new THREE.Euler(0.2, 0.25, -0.1), scale: new THREE.Vector3(1, 1, 1), visible: true },
    homeMark: { visible: true }, teamMark: { visible: true }, openMark: { visible: true }, openRing: { visible: true },
    play() {}, clearPassPose() { this.passPose = null; }, faceTo() {},
  };
  actor.root.position = actor.pos;
  const savedPosition = actor.pos.clone(), savedRotation = actor.root.rotation.clone();
  const world = Object.create(World.prototype), sceneObjects = [];
  Object.assign(world, {
    actors: [actor], us: [actor], them: [], scene: { add: (object) => sceneObjects.push(object), remove: (object) => sceneObjects.splice(sceneObjects.indexOf(object), 1) },
    ball: { pos: new THREE.Vector3(), hold() {}, free() {} }, setSlow() {}, setOpenLane() {}, camMode: 'follow',
  });
  world.beginDunk360(actor, 1, 'us', 91);
  world.updateDunk360(0.2);
  assert.notDeepEqual(actor.pos.toArray(), savedPosition.toArray(), 'the active dunk has started moving toward takeoff');
  assert.equal(world.finishDunk360(false), true);
  assert.deepEqual(actor.pos.toArray(), savedPosition.toArray());
  assert.deepEqual(actor.root.rotation.toArray(), savedRotation.toArray());
  assert.equal(world.dunkState, null);
  assert.ok([actor.homeMark, actor.teamMark, actor.openMark, actor.openRing].every((mark) => mark.visible));
  assert.equal(sceneObjects.length, 0);
});

test('a beaten guard falls and is reset on both completed and cancelled dunks', () => {
  for (const [notify, lane] of [[true, 0], [false, 2]]) {
    const root = new THREE.Group(), guardRoot = new THREE.Group(), events = [];
    root.position.set(-4.6, 0, -7.5); guardRoot.position.set(-3, 0, -8);
    const shooter = { root, pos: root.position, height: 1.8, yaw: 0, tyaw: 0, armsT: 0, play() {} };
    const guard = { root: guardRoot, pos: guardRoot.position, groundRing: { visible: true }, shadow: { visible: true }, play() {} };
    const world = Object.create(World.prototype);
    Object.assign(world, {
      actors: [], us: [shooter], them: [], scene: new THREE.Scene(),
      ball: { pos: new THREE.Vector3(), hold() {}, free() {} }, setSlow() {},
    });
    world.them[lane] = guard;
    world.beginDunk360(shooter, lane, 'us', 91, (event) => events.push(event));
    world.updateDunk360(0.2);
    assert.deepEqual(events, ['charge']);
    world.updateDunk360(0.2);
    world.updateDunk360(0.4);
    assert.ok(guard.root.rotation.x < -1, 'the guard falls backward');
    assert.equal(guard.groundRing.visible, false);
    assert.equal(guard.shadow.visible, false);
    assert.equal(events.filter((event) => event === 'ankle').length, 1);
    assert.equal(world.finishDunk360(notify), true);
    assert.equal(guard.root.rotation.x, 0);
    assert.equal(guard.root.rotation.z, 0);
    assert.equal(guard.pos.y, 0);
    assert.equal(guard.groundRing.visible, true);
    assert.equal(guard.shadow.visible, true);
  }
});

test('stumbles finish cleanly and clearMoves resets them early', () => {
  const world = Object.create(World.prototype), actor = { root: new THREE.Group(), armsT: 0 };
  world.ball = { owner: actor, dribble: true };
  world.stumble(actor, -1);
  world.updateMoves(0.1);
  assert.notEqual(actor.root.rotation.z, 0);
  assert.equal(actor.armsT, 0.6);
  world.updateMoves(0.61);
  assert.equal(actor.root.rotation.z, 0);
  assert.equal(actor.armsT, 0);
  assert.equal(world.stumbles.has(actor), false);

  world.stumble(actor);
  world.updateMoves(0.1);
  assert.notEqual(actor.root.rotation.z, 0);
  world.crossover = { actor, t: 0.1 };
  world.clearMoves();
  assert.equal(actor.root.rotation.z, 0);
  assert.equal(actor.armsT, 0);
  assert.equal(world.stumbles.has(actor), false);
  assert.equal(world.crossover, null);
});

test('authoritative online dunk activates only for a score, with UI and audio hooks wired', () => {
  assert.match(mainSource, /pickSpecial\(\{[\s\S]*?made:\s*message\.outcome === 'score'[\s\S]*?\}\)/);
  assert.match(mainSource, /world\.setShotOutcome\(message\.outcome,\s*play\.special\)/);
  assert.match(worldSource, /outcome === 'score' && special === 'dunk360'.*activateDunk360/);
  assert.match(mainSource, /ui\.popSpecial\('360 SLAM!'/);
  assert.match(mainSource, /sfx\.dunkWhistle\(\)|sfx\.dunkImpact\(\)|sfx\.dunkRim\(\)/);
  assert.match(worldSource, /off === 'them' && scored && !three && random\(\) < 0\.2/);
  assert.match(mainSource, /createSeededRandom\(specialSeed\(G\.r, p\.lane, 'ai-dunk360'\)\)/);
  const world = Object.create(World.prototype), activations = [];
  world.offensePlay = { activateDunk360: () => activations.push('dunk') };
  world.setShotOutcome('miss', 'dunk360');
  assert.deepEqual(activations, [], 'a defended or missed online dunk must remain a normal shot');
  world.setShotOutcome('score', 'dunk360');
  assert.deepEqual(activations, ['dunk'], 'the server-confirmed score activates the dunk once');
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
  assert.ok((mainSource.match(/onSpecialEvent: \(event\) => handleSpecialEvent\(event,/g) || []).length >= 3,
    'local and remote online shots must route both specials to both clients');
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
  const impactParticlesBefore = world.particlePool.active;
  world.impactFlameThree();
  assert.ok(world.particlePool.active > impactParticlesBefore + 90, 'the enlarged impact emits roughly twice the previous spark burst');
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

test('the dunk ball trail follows the ball, tapers to nothing, fades after impact, and replaces the wind spiral', () => {
  assert.doesNotMatch(worldSource, /state\.wind|dunkState\.wind/, 'no spiral around the player');
  const world = Object.create(World.prototype); world.scene = null; world.cam = { position: new THREE.Vector3(0, 2, 8) }; world.ball = { pos: new THREE.Vector3() };
  const trail = world.makeBallTrail();
  for (let i = 0; i < 60; i++) { world.ball.pos.set(Math.sin(i / 10), 1 + i / 40, Math.cos(i / 10)); world.updateBallTrail(trail, 1 / 60, true); }
  const { position, color } = trail.mesh.geometry.attributes, last = position.count - 2;
  assert.equal(trail.mesh.visible, true);
  assert.ok(trail.points.length <= 33, 'only the last half second is kept');
  const width = (i) => new THREE.Vector3().fromBufferAttribute(position, i).distanceTo(new THREE.Vector3().fromBufferAttribute(position, i + 1));
  assert.ok(width(0) < 1e-6 && width(last) > 0.2, 'thin tail, wide head');
  const head = new THREE.Vector3().fromBufferAttribute(position, last).lerp(new THREE.Vector3().fromBufferAttribute(position, last + 1), 0.5);
  assert.ok(head.distanceTo(world.ball.pos) < 1e-5, 'the head sits on the ball');
  assert.ok(color.getX(0) < 1e-6 && color.getX(last) > 1);
  for (let i = 0; i < 40; i++) world.updateBallTrail(trail, 1 / 60, false);
  assert.equal(trail.mesh.visible, false, 'gone shortly after the ball goes in');
});