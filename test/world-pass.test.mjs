import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import * as THREE from '../vendor/three.module.js';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import { ONLINE_TEAM_NUMBERS, onlineTeamForSeat } from '../src/online-teams.js';

const worldBundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/world.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { Actor, Ball, MIN_CARRIER_GAP, World, outlineMat, playerHeight, separateFromBallCarrier } = await import('data:text/javascript;base64,' + Buffer.from(worldBundle.outputFiles[0].text).toString('base64'));
const source = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

function actor() {
  const scene = new THREE.Group(), bones = {};
  const bone = (name, parent, x, y, z) => {
    const b = new THREE.Bone(); b.name = name; b.position.set(x, y, z); parent.add(b); bones[name] = b; return b;
  };
  const hips = bone('Hips', scene, 0, 0.9, 0), chest = bone('Chest', hips, 0, 0.25, 0);
  for (const [side, sign] of [['Left', 1], ['Right', -1]]) {
    const shoulder = bone(side + 'Shoulder', chest, sign * 0.2, 0.2, 0);
    const arm = bone(side + 'Arm', shoulder, sign * 0.12, 0, 0);
    const fore = bone(side + 'ForeArm', arm, sign * 0.28, 0, 0);
    const hand = bone(side + 'Hand', fore, sign * 0.24, 0, 0);
    for (const [finger, spread] of [['Index', -0.045], ['Middle', -0.015], ['Ring', 0.015], ['Pinky', 0.045]]) {
      const proximal = bone(side + '_' + finger + 'Proximal', hand, spread, 0, 0.04);
      const intermediate = bone(side + '_' + finger + 'Intermediate', proximal, 0, 0, 0.05);
      bone(side + '_' + finger + 'Distal', intermediate, 0, 0, 0.05);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 1, 0], 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
  geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 4));
  geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], 4));
  const mesh = new THREE.SkinnedMesh(geometry, new THREE.MeshBasicMaterial()); scene.add(mesh);
  mesh.bind(new THREE.Skeleton(Object.values(bones)));
  const byKey = { Hips: bones.Hips, LeftArm: bones.LeftArm, LeftForeArm: bones.LeftForeArm, LeftHand: bones.LeftHand,
    RightArm: bones.RightArm, RightForeArm: bones.RightForeArm, RightHand: bones.RightHand };
  const proto = { scene, tints: new Map(), R: { bones: byKey, height: 1.75, minY: 0, restP: { Hips: new THREE.Vector3(0, 0.9, 0) }, clips: {} } };
  return new Actor(proto);
}

test('actor outline shader scales thickness by view distance', () => {
  const character = actor(); let material = null;
  character.root.traverse((o) => { if (o.isSkinnedMesh && o.material.side === THREE.BackSide) material = o.material; });
  assert.ok(material, 'actor creates a back-side outline material for its skinned mesh');
  const shader = { uniforms: {}, vertexShader: '#include <project_vertex>' };
  material.onBeforeCompile(shader);
  assert.match(shader.vertexShader, /vec4 fcpMv=modelViewMatrix\*vec4\(transformed,1\.0\);float fcpK=clamp\(-fcpMv\.z\/9\.0,0\.22,1\.0\);transformed\+=normalize\(objectNormal\)\*fcpOl\*fcpK;/);
});

test('outline thickness is a uniform shared by one outline program', () => {
  const thin = outlineMat(0.007), thick = outlineMat(0.014);
  assert.equal(new Set([thin, thick].map((material) => material.customProgramCacheKey())).size, 1);
  for (const [material, thickness] of [[thin, 0.007], [thick, 0.014]]) {
    const shader = { uniforms: {}, vertexShader: '#include <project_vertex>' };
    material.onBeforeCompile(shader);
    assert.equal(shader.uniforms.fcpOl.value, thickness);
    assert.match(shader.vertexShader, /uniform float fcpOl/);
  }
});

test('actor paper-look tweaks soften skin grading without cover icons', () => {
  assert.match(source, /mix\(vec3\(fcpLuma\),diffuseColor\.rgb,1\.45\)\*0\.93/);
  assert.match(source, /outlineMat\(0\.02 \/ \(ws\.x \|\| 1\)\)/);
  assert.doesNotMatch(source, /coverIcon|rig\.icon/);
});

test('player heights use model-name multipliers for the six team models', () => {
  const setting = mainSource.match(/modelHeightMultipliers:\s*\{\s*['"]([^'"]+)['"]\s*:\s*([\d.]+)\s*\}/);
  assert.ok(setting, 'CFG declares a model-name height multiplier');
  const [, tallModel, multiplier] = setting;
  assert.equal(tallModel, 'm3d-npc-class3-27f73bc069');
  assert.equal(Number(multiplier), 1.08);
  assert.match(source, /return \{ scene: g\.scene, R, modelName: name \}/, 'loadProto preserves each model filename');
  assert.match(source, /height: playerHeight\(proto\.modelName, modelHeightMultipliers\)/, 'World.addTeams applies height by model filename');
  assert.match(mainSource, /world\.addTeams\(usP, themP, TH\.usColor, TH\.themColor, CFG\.modelHeightMultipliers\)/);

  const teamModels = [...mainSource.matchAll(/(?:usModels|themModels): \[([^\]]+)\]/g)]
    .flatMap(([, list]) => [...list.matchAll(/['"]([^'"]+)['"]/g)].map(([, model]) => model));
  assert.equal(teamModels.length, 6);
  const multipliers = { [tallModel]: Number(multiplier) };
  const heights = new Map(teamModels.map((model) => [model, playerHeight(model, multipliers)]));
  assert.equal(heights.get(tallModel), 1.95 * 1.08, 'number 11 model is 1.08 times the base height');
  for (const [model, height] of heights) {
    if (model !== tallModel) assert.equal(height, 1.95, `${model} keeps the base player height`);
  }
});

test('online seats keep the shared court view and mark the local team as HOME and YOU', () => {
  assert.deepEqual(ONLINE_TEAM_NUMBERS, { us: [4, 7, 11], them: [3, 8, 23] });
  assert.equal(ONLINE_TEAM_NUMBERS[onlineTeamForSeat(0)][1], 7);
  assert.equal(ONLINE_TEAM_NUMBERS[onlineTeamForSeat(1)][1], 8);

  const mark = () => ({
    userData: { label: '', setLabel(label) { this.label = label; } },
    scale: { value: 0, setScalar(value) { this.value = value; } },
    position: { y: 0, set(_x, y) { this.y = y; } },
  });
  const world = Object.create(World.prototype);
  world.us = Array.from({ length: 3 }, () => ({ height: 1.95, homeMark: mark() }));
  world.them = Array.from({ length: 3 }, () => ({ height: 1.95, teamMark: mark() }));
  world.camBase = { pos: new THREE.Vector3(), at: new THREE.Vector3(), fov: 46 };
  world.camPeek = { pos: new THREE.Vector3(), at: new THREE.Vector3(), fov: 36 };
  world.dPos = new THREE.Vector3(); world.dAt = new THREE.Vector3();
  world.setOnlinePerspective(0);
  assert.deepEqual(world.us.map((actor) => actor.homeMark.userData.label), ['HOME', 'YOU', 'HOME']);
  assert.deepEqual(world.them.map((actor) => actor.teamMark.userData.label), ['', '', '']);
  const homePosition = world.camBase.pos.clone(), homeTarget = world.camBase.at.clone();
  const homePeekPosition = world.camPeek.pos.clone(), homePeekTarget = world.camPeek.at.clone();
  assert.equal(world.camPeek.at.x, 7.9);
  assert.equal(world.camPeek.at.z, -7.0);

  world.setOnlinePerspective(1);
  assert.deepEqual(world.us.map((actor) => actor.homeMark.userData.label), ['', '', '']);
  assert.deepEqual(world.them.map((actor) => actor.teamMark.userData.label), ['HOME', 'YOU', 'HOME']);
  assert.deepEqual(world.camBase.pos.toArray(), homePosition.toArray());
  assert.deepEqual(world.camBase.at.toArray(), homeTarget.toArray());
  assert.deepEqual(world.camPeek.pos.toArray(), homePeekPosition.toArray());
  assert.deepEqual(world.camPeek.at.toArray(), homePeekTarget.toArray());
  assert.ok(world.us.every((actor) => actor.homeMark.scale.value < world.them[0].teamMark.scale.value), 'seat 1 opponents use only the smaller arrow marker');
  assert.match(source, /pipCam\.position\.set\(4\.4, 2\.2, -3\.0\); this\.pipCam\.lookAt\(7\.9, 1\.5, -7\.0\)/,
    'the rival-coach inset camera points at the right-side Coach model');
  world.setOnlinePerspective(null);
  assert.deepEqual(world.us.map((actor) => actor.homeMark.userData.label), ['HOME', 'HOME', 'HOME']);
  assert.deepEqual(world.them.map((actor) => actor.teamMark.userData.label), ['', '', '']);
  assert.equal(world.camBase.pos.z, 6);
  assert.match(source, /ONLINE_TEAM_NUMBERS\[side\]\[i\]/);
});

test('online court selection hit-tests the requested seat team instead of always the home team', () => {
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 0, 10); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  const position = (x, y, z) => ({ height: 1.95, root: { getWorldPosition(target) { return target.set(x, y, z); } } });
  const world = Object.create(World.prototype);
  world.us = [position(-3, 0, 0), position(-1, 0, 0), position(1, 0, 0)];
  world.them = [position(-3, 2, 0), position(0, 2, 0), position(3, 2, 0)];
  world.renderer = { domElement: { getBoundingClientRect: () => ({ left: 0, top: 0, width: 400, height: 400 }) } };
  world.cam = camera;
  const point = new THREE.Vector3(-3, 2 + 1.95 * 0.55, 0).project(camera);
  const x = (point.x + 1) * 200, y = (1 - point.y) * 200;

  assert.equal(world.laneAtScreen(x, y, 'them'), 0);
  assert.equal(world.laneAtScreen(x, y, 'us'), -1);
});

test('online formation uses one round seed for matching player positions and transition timing', () => {
  const makeWorld = () => {
    const player = (number) => ({
      number, pos: new THREE.Vector3(), clearPassPose() {}, faceTo() {}, play() {},
      moveTo(x, z, duration) { this.target = [x, z]; this.duration = duration; },
    });
    const us = ONLINE_TEAM_NUMBERS.us.map(player), them = ONLINE_TEAM_NUMBERS.them.map(player);
    const world = Object.create(World.prototype);
    Object.assign(world, {
      us, them, events: [], playing: false, offensePlay: null, defenseTiming: null, camMode: 'wide', slow: 0,
      ball: { owner: them[1], hold(owner) { this.owner = owner; } }, setOpenLane() {},
    });
    return world;
  };
  const first = makeWorld(), second = makeWorld();
  first.formation(onlineTeamForSeat(1), 0.65, 12);
  second.formation(onlineTeamForSeat(1), 0.65, 12);
  for (const team of ['us', 'them']) {
    assert.deepEqual(first[team].map(({ target, duration }) => ({ target, duration })),
      second[team].map(({ target, duration }) => ({ target, duration })));
  }
  assert.equal(first.ball.owner.number, 8);
  assert.equal(second.ball.owner.number, 8);
  assert.match(source, /dur \* \(0\.75 \+ 0\.25 \* random\(\)\)/);
});

test('online tactic auto-passes the server open lane inside the server window', () => {
  const player = () => ({
    pos: new THREE.Vector3(),
    clearPassPose() {}, faceTo() {}, play() {}, moveTo() {}, slideTo() {},
  });
  const world = Object.create(World.prototype);
  const us = Array.from({ length: 3 }, player), them = Array.from({ length: 3 }, player), actions = [];
  Object.assign(world, {
    us, them, actors: [...us, ...them], events: [], playT: 0, playing: true, offensePlay: null,
    defenseTiming: null, camMode: 'wide', slow: 0, ball: { hold(owner) { this.owner = owner; } },
    setOpenLane() {},
  });
  world.runOffense(0, 1, (type, lane, passTime, valid) => actions.push({ type, lane, passTime, valid }), false, {
    team: 'them', online: true, autoPass: true, tolerance: 0.15,
    window: { start: 1.0, end: 1.5 }, seed: 22, round: 7,
  });

  const passAt = world.events.find((event) => Math.abs(event.t - 1.48) < 1e-8);
  assert.ok(passAt, 'auto-pass is scheduled just before the server window closes');
  world.playT = passAt.t;
  passAt.fn();
  assert.deepEqual(actions.find((action) => action.type === 'pass'), {
    type: 'pass', lane: 1, passTime: 1.48, valid: true,
  });
  assert.equal(world.offensePlay.stage, 'travel');
});

test('procedural pass and catch poses extend toward chest-level targets; steals reach toward the live ball', () => {
  const passer = actor(), receiver = actor();
  receiver.pos.z = 1.6;
  passer.setPassPose(receiver, 'pass', 0);
  passer.applyPassPose();
  const pull = passer.handPos(new THREE.Vector3()).clone();
  const pullLeft = passer.arms[0][2].getWorldPosition(new THREE.Vector3());
  passer.passPose.extension = 1;
  passer.applyPassPose();
  const extended = passer.handPos(new THREE.Vector3());
  const extendedLeft = passer.arms[0][2].getWorldPosition(new THREE.Vector3());
  const extendedRight = passer.arms[1][2].getWorldPosition(new THREE.Vector3());
  assert.ok(extended.z > pull.z + 0.2, 'passer arms extend forward from the chest');
  assert.ok(extendedLeft.z > pullLeft.z + 0.2, 'both passer arms extend together');
  assert.ok(Math.abs(extended.y - pull.y) < 0.5, 'extension stays around chest height');
  assert.ok(extendedLeft.distanceTo(extendedRight) < 0.4, 'passer hands stay together around shoulder width');
  for (const hand of passer.hands) {
    const center = hand.hand.getWorldPosition(new THREE.Vector3());
    const direction = hand.ch[1][0].getWorldPosition(new THREE.Vector3()).sub(center).normalize();
    const across = hand.ch[3][0].getWorldPosition(new THREE.Vector3()).sub(hand.ch[0][0].getWorldPosition(new THREE.Vector3())).normalize();
    const palm = hand.side === 'Right' ? across.cross(direction) : direction.cross(across);
    assert.ok(palm.normalize().dot(new THREE.Vector3(0, 0, 1)) > 0.95, 'passer palms face forward');
  }
  const leftShoulder = passer.arms[0][0].getWorldPosition(new THREE.Vector3());
  const leftElbow = passer.arms[0][1].getWorldPosition(new THREE.Vector3());
  const elbowBend = leftElbow.clone().sub(leftShoulder).cross(extendedLeft.clone().sub(leftShoulder)).length();
  assert.ok(elbowBend > 0.01, 'pass pose keeps a slight bend at the elbow');

  receiver.setPassPose(passer, 'receive', 1);
  receiver.applyPassPose();
  const receiveLeft = receiver.arms[0][2].getWorldPosition(new THREE.Vector3());
  const receiveRight = receiver.arms[1][2].getWorldPosition(new THREE.Vector3());
  assert.ok(receiveLeft.z > 0.25 && receiveRight.z > 0.25, 'receiver presents both hands in front of the chest');
  assert.ok(receiveLeft.distanceTo(receiveRight) < 0.4, 'receiver target hands stay together around shoulder width');
  for (const hand of receiver.hands) {
    const center = hand.hand.getWorldPosition(new THREE.Vector3());
    const direction = hand.ch[1][0].getWorldPosition(new THREE.Vector3()).sub(center).normalize();
    const across = hand.ch[3][0].getWorldPosition(new THREE.Vector3()).sub(hand.ch[0][0].getWorldPosition(new THREE.Vector3())).normalize();
    const palm = hand.side === 'Right' ? across.cross(direction) : direction.cross(across);
    assert.ok(palm.normalize().dot(new THREE.Vector3(0, 0, 1)) > 0.95, 'receiver palms face the passer');
  }
  receiver.setPassExtension(0.38);
  receiver.update(0.01);
  assert.ok(receiver.passPose.extension < 1 && receiver.passPose.extension > 0.38, 'catch absorption eases inward');

  const ball = new THREE.Vector3(0.35, 1.15, 1.1);
  const [rightArm] = receiver.arms[1];
  receiver.setPassPose(ball, 'reach', 1);
  receiver.applyPassPose();
  const start = rightArm.getWorldPosition(new THREE.Vector3());
  const hand = receiver.handPos(new THREE.Vector3());
  const reach = hand.sub(start).normalize(), aim = ball.sub(start).normalize();
  assert.ok(reach.dot(aim) > 0.9, 'defender right arm aims at the ball rather than the receiver');

  const moving = actor();
  moving.moveTo(1, 2, 1, { face: new THREE.Vector3(5, 0, 1) });
  moving.setPassPose(passer, 'receive', 1);
  moving.update(0.05);
  assert.ok(Math.abs(moving.tyaw - Math.atan2(-moving.pos.x, -moving.pos.z)) < 0.01, 'pass target overrides movement-facing so the receiver turns immediately');
});

test('ball gathers from its current dribble position and releases from the paired hands', () => {
  const previousDocument = globalThis.document;
  const context = { fillRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {}, ellipse() {} };
  globalThis.document = { createElement: () => ({ getContext: () => context }) };
  try {
    const ball = new Ball(new THREE.Scene()), target = new THREE.Vector3(1, 1.3, 0.8);
    const owner = { passPose: { kind: 'pass' }, passBallPos: (out) => out.copy(target), handPos: (out) => out.copy(target), yaw: 0 };
    ball.pos.set(0, 0.23, 0); ball.gather(owner, 0.06);
    ball.update(0.03);
    assert.ok(Math.abs(ball.pos.x - 0.5) < 1e-6 && ball.mode === 'gather', 'ball moves partway from the dribble to the chest');
    ball.update(0.03);
    assert.ok(ball.pos.distanceTo(target) < 1e-6 && ball.mode === 'held', 'ball reaches and stays at the paired hands');
    ball.update(0.016);
    ball.fly(new THREE.Vector3(2, 1.5, 1), 0.2, 0.1);
    assert.ok(ball.f.p0.distanceTo(target) < 1e-6, 'flight starts from the gathered hand position');

    const holder = actor(), chestBall = new Ball(new THREE.Scene());
    holder.setPassPose(null, 'receive', 0.38); holder.update(0.016);
    chestBall.hold(holder, false); chestBall.update(0.016);
    assert.equal(chestBall.owner, holder);
    assert.equal(chestBall.dribble, false);
    assert.ok(chestBall.pos.y > 0.8, 'a held receive-pose ball stays at chest height');

    holder.clearPassPose(); holder.setPassPose(null, 'side', 0); holder.update(0.016);
    const sideBall = new Ball(new THREE.Scene());
    sideBall.hold(holder, false); sideBall.update(0.016);
    assert.ok(sideBall.pos.y < chestBall.pos.y - 0.25, 'a side hold keeps the ball down at the waist, below the face');
    assert.ok(sideBall.pos.distanceTo(holder.handPos(new THREE.Vector3())) < 0.25, 'the side-held ball stays beside the right hand');
  } finally {
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
});

test('defenders keep minimum spacing from the ball carrier, including overlap and zero distance', () => {
  const carrier = { team: 0, pos: new THREE.Vector3(0, 0, 0) };
  const close = { team: 1, pos: new THREE.Vector3(0.2, 0, 0), mv: { x1: 0.1, z1: 0 } };
  const overlapping = { team: 1, pos: new THREE.Vector3(0, 0, 0) };
  const teammate = { team: 0, pos: new THREE.Vector3(0.1, 0, 0) };

  assert.equal(separateFromBallCarrier(carrier, [close, overlapping, teammate]), 2);
  assert.ok(Math.hypot(close.pos.x - carrier.pos.x, close.pos.z - carrier.pos.z) >= MIN_CARRIER_GAP);
  assert.ok(Math.hypot(overlapping.pos.x - carrier.pos.x, overlapping.pos.z - carrier.pos.z) >= MIN_CARRIER_GAP);
  assert.ok(Math.hypot(close.mv.x1 - carrier.pos.x, close.mv.z1 - carrier.pos.z) >= MIN_CARRIER_GAP);
  assert.deepEqual(teammate.pos.toArray(), [0.1, 0, 0]);
  assert.match(source, /separateFromBallCarrier\(this\.ball\.owner, this\.ball\.owner\.team === 0 \? this\.them : this\.us\)/);
});

test('defender move targets are separated from the moving carrier final spot', () => {
  const carrier = { team: 0, pos: new THREE.Vector3(0, 0, 0), mv: { x1: 10, z1: -10 } };
  const farTarget = { team: 1, pos: new THREE.Vector3(3, 0, 3), mv: { x1: 0.1, z1: 0 } };
  const nearTarget = { team: 1, pos: new THREE.Vector3(4, 0, 4), mv: { x1: 10.1, z1: -10 } };
  const originalTarget = { ...farTarget.mv };

  separateFromBallCarrier(carrier, [farTarget, nearTarget]);

  assert.deepEqual(farTarget.mv, originalTarget, 'a target near the current position stays unchanged when the carrier is moving away');
  assert.ok(Math.abs(Math.hypot(nearTarget.mv.x1 - carrier.mv.x1, nearTarget.mv.z1 - carrier.mv.z1) - MIN_CARRIER_GAP) < 1e-9);
  assert.ok(nearTarget.mv.x1 > carrier.mv.x1, 'the close target is pushed away from the final spot');
});

test('a failed pass recovery animation does not emit a second gameplay pass event', () => {
  const makePlayer = () => ({
    pos: new THREE.Vector3(), idle: 'ready', clearPassPose() {}, play() {}, faceTo() {}, setPassPose() {},
  });
  const world = Object.create(World.prototype);
  world.us = Array.from({ length: 3 }, makePlayer);
  world.them = Array.from({ length: 3 }, makePlayer);
  world.actors = [...world.us, ...world.them];
  world.ball = { pos: new THREE.Vector3(), gather() {} };
  world._v = new THREE.Vector3();
  world.events = [];
  world.playT = 0;
  world.playing = true;
  world.setOpenLane = () => {};
  world.at = (t, fn) => { world.events.push({ t, fn }); };
  const events = [];
  world.offensePlay = {
    stage: 'pass', passRequested: false, team: 'us', on: (...args) => events.push(args),
    three: false, openLane: 1, window: { start: 0.1, end: 0.2 }, tolerance: 0,
    random: () => 0.1,
  };

  assert.equal(world.passOffense(0, 0.5), true);
  assert.deepEqual(events, [['pass', 0, 0.5, false]]);
  const recoveryPass = world.events.find((event) => event.t === 0.05);
  assert.ok(recoveryPass, 'the recovery play still schedules its pass animation');
  recoveryPass.fn();
  assert.deepEqual(events, [['pass', 0, 0.5, false]], 'the animation-only pass does not produce another gameplay event');
});

function prepareStop(world) {
  world.hitStarLife = 0;
  world.hitStar = { position: new THREE.Vector3(), scale: new THREE.Vector3(), material: {}, visible: false };
}

function advanceStuffedStop(world, callbacks, events) {
  assert.equal(world.stopState?.kind, 'stuffed', 'the authoritative block starts the stop animation');
  assert.deepEqual(events.slice(-1), [['stop-charge']]);
  assert.deepEqual(callbacks, [], 'completion waits for the stop animation');
  assert.equal(world.ball.owner, world.them[2], 'the shooter holds the ball before impact');
  world.updateStop(0.1, 0.1);
  assert.equal(world.stopState.hit, false);
  assert.deepEqual(callbacks, []);
  world.updateStop(0.11, 0.11);
  assert.equal(world.stopState.hit, true);
  assert.deepEqual(events.slice(-2), [['stop-charge'], ['stop', 'stuffed']]);
  assert.equal(world.ball.owner, null, 'the block releases the ball at impact');
  assert.deepEqual(callbacks, [], 'impact alone does not complete the animation');
  world.updateStop(0.6, 0.6);
  assert.equal(world.stopState, null, 'the stop animation finishes before shot completion');
}

test('every online result gets a shot animation, waiting for a valid pass catch when available', () => {
  const makeShotActor = (x) => ({
    pos: new THREE.Vector3(x, 0, 0), root: new THREE.Group(), height: 1.95, played: [], armsT: 0,
    clearPassPose() {}, setPassPose() {}, faceTo() {}, play(name) { this.played.push(name); }, moveTo() {},
  });
  for (const { pass, outcome, timedDefense = false, localMade = outcome === 'score' } of [
    { pass: false, outcome: 'closed-pass' },
    { pass: true, outcome: 'score' },
    { pass: false, outcome: 'stuffed' },
    { pass: false, outcome: 'stuffed', localMade: true },
    { pass: false, outcome: null, timedDefense: true },
  ]) {
    const world = Object.create(World.prototype), completed = [], events = [], stopEvents = [];
    world.us = Array.from({ length: 3 }, (_, index) => makeShotActor(index));
    world.them = Array.from({ length: 3 }, (_, index) => makeShotActor(index + 4));
    world.actors = [...world.us, ...world.them];
    world.events = []; world.playT = 0; world.playing = true; world.defenseTiming = null;
    world.setOpenLane = () => {};
    prepareStop(world);
    world.ball = {
      pos: new THREE.Vector3(),
      hold(actor) { this.owner = actor; this.pos.copy(actor.pos); },
      fly(target, duration, arc, done) { this.target = target; done(); },
      free() { this.owner = null; },
    };
    world.burst = () => {}; world.celebrate = (target) => { world.celebrated = target; };
    world.offensePlay = pass
      ? { team: 'them', round: 5, stage: 'travel', passRequested: true, passValid: true, shotCallbacks: [] }
      : { team: 'them', round: 5, stage: 'pass', passRequested: false, shotCallbacks: [] };
    const started = world.ensureShotAnimation(2, localMade, (...event) => stopEvents.push(event), false, {
      timedDefense,
      team: 'them', round: 5, authoritativeOutcome: outcome, onComplete: () => completed.push('done'),
    });
    assert.equal(started, true);
    if (pass) {
      assert.equal(world.offensePlay.shotAnimationStarted, undefined, 'a valid pass keeps traveling before the shot starts');
      const catchAndShot = world.events.shift();
      world.offensePlay.stage = 'shoot';
      world.playT = catchAndShot.t;
      catchAndShot.fn();
    }
    while (world.events.length) {
      const event = world.events.shift();
      world.playT = event.t;
      event.fn();
    }
    if (outcome === null) {
      assert.equal(completed.length, 0, 'a timed block window must settle before the animation can complete');
      world.defenseTiming.resolve('normal');
      while (world.events.length) {
        const event = world.events.shift();
        world.playT = event.t;
        event.fn();
      }
    }
    if (outcome === 'stuffed') {
      advanceStuffedStop(world, completed, stopEvents);
      while (world.events.length) {
        const event = world.events.shift();
        world.playT = event.t;
        event.fn();
      }
    }
    events.push(...world.them[2].played);
    assert.ok(events.includes('jump'), 'the selected shooter plays a jump-shot animation');
    if (outcome === 'stuffed' && localMade) {
      assert.equal(world.celebrated, world.us[2], 'authoritative defense results override a locally optimistic shot animation');
      assert.ok(!world.them.some((player) => player.played.includes('cheer')));
    }
    assert.equal(completed.length, 1, 'completion waits for the full shot event timeline and runs once');
    assert.equal(world.offensePlay, null);
  }
});

test('a timed online block keeps both local shot guesses suspended until the server result', () => {
  assert.match(source, /const motionDt = this\.defenseTiming \? 0 : dt;[\s\S]*a\.update\(motionDt\)[\s\S]*this\.ball\.update\(motionDt\)/,
    'the shooter and ball stay frozen while the offense waits for the server');
  const makeTimedWorld = (localMade) => {
    const makePlayer = (x) => ({
      pos: new THREE.Vector3(x, 0, -8), root: new THREE.Group(), height: 1.95, armsT: 0, played: [],
      clearPassPose() {}, setPassPose() {}, faceTo() {}, moveTo() {},
      play(name) { this.played.push(name); },
    });
    const world = Object.create(World.prototype), events = [], callbacks = [], outcomes = [];
    world.us = Array.from({ length: 3 }, (_, index) => makePlayer(index));
    world.them = Array.from({ length: 3 }, (_, index) => makePlayer(index + 4));
    world.actors = [...world.us, ...world.them];
    world.events = []; world.playT = 0; world.playing = true; world.defenseTiming = null; world.shake = 0;
    prepareStop(world);
    world.setOpenLane = () => {}; world.focusShot = () => {}; world.clearShotFocus = () => {}; world.setSlow = () => {};
    world.burst = () => {};
    world.celebrate = (target) => { world.celebrated = target; };
    world.ball = Object.assign(Object.create(Ball.prototype), {
      pos: new THREE.Vector3(), vel: new THREE.Vector3(),
      mesh: { rotation: { x: 0 } }, blob: { position: new THREE.Vector3(), scale: new THREE.Vector3() },
      hold(actor) { this.owner = actor; this.pos.copy(actor.pos); this.pos.y += 1.8; },
      fly(_target, _duration, _arc, done) { callbacks.push('finishShot'); done(); },
    });
    world.offensePlay = { team: 'them', round: 7, stage: 'shoot', shotCallbacks: [] };
    world.shootOffense(2, localMade, (...event) => events.push(event), false, {
      timedDefense: true, waitForOutcome: true, celebrationSeed: 917, onComplete: () => callbacks.push('complete'),
    });
    while (world.events.length && !world.defenseTiming) {
      const event = world.events.shift(); world.playT = event.t; event.fn();
    }
    assert.ok(world.defenseTiming, 'the jump reaches the timed-defense window');
    assert.deepEqual(callbacks, [], 'the local guess cannot call finishShot or complete before round_result');
    assert.equal(world.ball.owner, world.them[2], 'the ball stays suspended with the shooter instead of following a guessed shot');
    world.advanceDefenseWait(1.3);
    assert.ok(world.defenseTiming, 'the shooter remains suspended before the 1.4 second limit');
    world.advanceDefenseWait(0.1);
    assert.equal(world.defenseTiming, null, 'the local pause is capped at 1.4 seconds');
    world.setShotOutcome('stuffed');
    while (world.events.length) {
      const event = world.events.shift(); world.playT = event.t; event.fn();
    }
    advanceStuffedStop(world, callbacks, events);
    const releasePosition = world.ball.pos.clone(), velocity = world.ball.vel.toArray();
    for (let i = 0; i < 60; i++) world.ball.update(1 / 60);
    assert.ok(world.ball.pos.distanceTo(releasePosition) > 0.1, 'the released ball travels away from the shooter');
    while (world.events.length) {
      const event = world.events.shift(); world.playT = event.t; event.fn();
    }
    outcomes.push(world.ball.pos.toArray());
    return { world, callbacks, outcomes, velocity };
  };

  const predictedScore = makeTimedWorld(true), predictedMiss = makeTimedWorld(false);
  assert.deepEqual(predictedScore.callbacks, ['complete']);
  assert.deepEqual(predictedMiss.callbacks, ['complete']);
  assert.deepEqual(predictedScore.outcomes, predictedMiss.outcomes, 'both clients end at the same authoritative rebound location');
  assert.deepEqual(predictedScore.velocity, predictedMiss.velocity, 'both clients release the ball with the same rebound velocity');
  assert.ok(predictedScore.velocity.some((value) => value !== 0), 'the block sends the ball away');
  assert.equal(predictedScore.world.ball.owner, null);
  assert.equal(predictedMiss.world.ball.owner, null);
});

test('single-player and online shots share the close camera and shooter scale focus', () => {
  assert.match(source, /this\.focusShot\(A\)/, 'the single-player shot choreography focuses its shooter');
  assert.match(source, /this\.focusShot\(shooter\)/, 'online shots focus the same shooter target');
  assert.match(source, /fov = m === 'shot' \? 23/);
  assert.match(source, /multiplyScalar\(1 \+ 0\.45 \* focus\.amount\)/);
  assert.match(source, /this\.clearShotFocus\(shooter\)/);
});

test('play-seeded celebration cameras stay in front of the basket support', () => {
  const world = Object.create(World.prototype), actor = { pos: new THREE.Vector3(0, 0, -11.6), tyaw: 0 };
  world.camBase = { pos: new THREE.Vector3(0.4, 6.4, 6) };
  world.dPos = new THREE.Vector3(); world.dAt = new THREE.Vector3();
  world.celebrate(actor, () => 0.2);
  const firstPosition = world.dPos.toArray();
  assert.ok(world.dPos.z > -12.75, 'the view point stays in front of the basket support and crossbar');
  world.celebrate(actor, () => 0.2);
  assert.deepEqual(world.dPos.toArray(), firstPosition, 'the same play seed picks the same celebration side');
  assert.match(source, /seededRandom\(celebrationSeed \^ 0x6d2b79f5\)/);
  assert.match(source, /Math\.max\(s\.z \+ Math\.cos\(this\.celA\) \* 3\.9, HOOP\.z \+ 2\.5\)/);
});

test('open-lane marker is a large green OPEN! banner above HOME with a pulsing green foot ring', () => {
  assert.match(source, /openCtx\.fillText\('OPEN!', 128, 49\)/);
  assert.match(source, /a\.openMark\.position\.y = a\.height \+ 1\.45/);
  assert.match(source, /new THREE\.RingGeometry\(0\.58, 0\.78, 48\)/);
  assert.match(source, /this\.openLane >= 0[\s\S]*ring\.material\.opacity = 0\.55 \+ pulse \* 0\.4/);
});

test('pass timeline releases at extension, preserves catch timing, and keeps shot/finger handling intact', () => {
  assert.match(source, /const start = this\.playT, release = 0\.14/);
  assert.match(source, /ball\.gather\(from, 0\.06\)/, 'passer gathers the dribble to the chest before extending');
  assert.match(source, /mode === 'gather'/, 'ball position interpolates during the gather');
  assert.match(source, /from\.applyPassPose\(\)/);
  assert.match(source, /Math\.max\(0\.08, dur - release\)/);
  assert.match(source, /pass\(0\.12, H, G, 0\.33, 0\.3, \(\) => \{\}, true\)/);
  assert.match(source, /pass\(0\.75, H, G, 0\.45, 1\.3, \(\) => \{\}, true\)/);
  assert.doesNotMatch(source, /armsT = 0\.85/);
  assert.match(source, /aimBone\(a, f, _d\.copy\(d1\)/, 'existing shot and block arm pose remains');
  assert.match(source, /b\.quaternion\.copy\(b\.userData\.rq\)/, 'finger rest pose is reset every frame');
});