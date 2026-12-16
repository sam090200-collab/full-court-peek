import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import * as THREE from '../vendor/three.module.js';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';

const worldBundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/world.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { Actor, Ball, MIN_CARRIER_GAP, World, outlineMat, separateFromBallCarrier } = await import('data:text/javascript;base64,' + Buffer.from(worldBundle.outputFiles[0].text).toString('base64'));
const source = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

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
  assert.match(shader.vertexShader, /vec4 fcpMv=modelViewMatrix\*vec4\(transformed,1\.0\);float fcpK=clamp\(-fcpMv\.z\/7\.0,0\.3,1\.0\);transformed\+=normalize\(objectNormal\)\*fcpOl\*fcpK;/);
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