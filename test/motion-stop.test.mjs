import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import * as THREE from '../vendor/three.module.js';

async function loadSource(name) {
  const result = await esbuild.build({
    entryPoints: [fileURLToPath(new URL(`../src/${name}.js`, import.meta.url))],
    bundle: true, format: 'esm', platform: 'browser', write: false,
    alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
  });
  return import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].text).toString('base64'));
}

const { PoseSmoother, damp, glide } = await loadSource('motion');
const { World, Actor, HOOP } = await loadSource('world');

test('PoseSmoother blends a sudden turn and restores the raw pose', () => {
  const bone = new THREE.Object3D(), initial = bone.quaternion.clone();
  const target = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2);
  const smoother = new PoseSmoother([bone, null]);
  smoother.apply(0.016);
  bone.quaternion.copy(target);
  smoother.apply(0.016);
  assert.ok(initial.angleTo(bone.quaternion) < 0.3);
  assert.ok(target.angleTo(bone.quaternion) > 1);
  smoother.restore();
  assert.ok(target.angleTo(bone.quaternion) < 1e-7);
  for (let i = 0; i < 13; i++) { smoother.restore(); smoother.apply(0.016); }
  assert.ok(target.angleTo(bone.quaternion) < 1e-7);
});

test('damp approaches its target without overshooting', () => {
  for (const target of [-3, 5]) {
    const state = { value: 0, velocity: 0 };
    let previous = 0;
    for (let i = 0; i < 300; i++) {
      const value = damp(state, target, 8, 0.016);
      assert.ok(Math.abs(value - target) <= Math.abs(previous - target) + 1e-12);
      assert.ok(target > 0 ? value <= target : value >= target);
      previous = value;
    }
    assert.ok(Math.abs(state.value - target) < 1e-10);
  }
});

test('glide with no initial velocity is smoothstep', () => {
  for (const k of [0, 0.1, 0.25, 0.5, 0.75, 1]) {
    const smooth = k * k * (3 - 2 * k);
    assert.ok(Math.abs(glide(-2, 4, 0, 3, k) - (-2 + 6 * smooth)) < 1e-12);
  }
});

function actor(x, z) {
  const root = new THREE.Group(); root.position.set(x, 0, z);
  return {
    root, pos: root.position, height: 1.75, groundRing: { position: { y: 0.016 } }, shadow: { position: { y: 0.012 } },
    homeMark: { visible: true }, teamMark: { visible: false }, openMark: { visible: true }, openRing: { visible: true },
    cur: { setEffectiveTimeScale(value) { this.speed = value; } },
    faceTo() {}, clearPassPose() { this.passPose = null; }, setPassPose(target) { this.passPose = target.clone(); },
    play(name) { this.curName = name; }, moveTo(x, z) { this.move = [x, z]; },
    handPos(out) { return out.copy(this.pos).add(new THREE.Vector3(0, 1, 0)); }, update() {},
  };
}

function stopWorld() {
  const shooter = actor(0, -8), guard = actor(1, -7), bystander = actor(3.5, -4.5);
  const ball = {
    owner: shooter, mode: 'held', pos: new THREE.Vector3(0, 2.4, -8),
    hold(owner, dribble) { this.owner = owner; this.dribble = dribble; this.mode = 'held'; },
    fly(target, duration, arc, done) { this.mode = 'fly'; this.flight = { target, duration, arc, done }; },
    free(...velocity) { this.mode = 'free'; this.velocity = velocity; }, update() {},
  };
  const world = Object.assign(Object.create(World.prototype), {
    actors: [shooter, guard, bystander], us: [shooter], them: [guard, bystander], ball,
    hitStar: { position: new THREE.Vector3(), scale: new THREE.Vector3(), material: {}, visible: false }, hitStarLife: 0,
    _v: new THREE.Vector3(), setDunkClip() {},
  });
  return { world, shooter, guard, bystander, ball };
}

for (const kind of ['stuffed', 'block', 'steal']) {
  test(`${kind} stop sequence emits events once and restores the scene`, () => {
    const { world, shooter, guard, bystander, ball } = stopWorld(), events = [];
    world.beginStop({ kind, shooter, guard, lane: 2, on: (...args) => events.push(args), onDone: () => events.push(['done']) });
    assert.deepEqual(events, [['stop-charge']]);
    assert.equal(shooter.cur.speed, 0);
    assert.ok(world.actors.every((a) => !a.homeMark.visible));
    world.updateStop(0.1, 0.1);
    assert.ok(guard.pos.y > 0);
    assert.deepEqual(events, [['stop-charge']]);
    world.updateStop(0.1, 0.1);
    assert.deepEqual(events, [['stop-charge'], ['stop', kind]]);
    assert.equal(world.hitStar.visible, true);
    if (kind === 'steal') {
      assert.equal(ball.mode, 'fly');
      ball.flight.done();
      assert.equal(ball.owner, guard);
      assert.equal(ball.dribble, true);
      assert.ok(guard.move);
    } else {
      assert.equal(ball.mode, 'free');
      assert.ok(ball.velocity.every(Number.isFinite));
    }
    bystander.root.visible = false;
    world.updateStop(1.2, 1.2);
    assert.deepEqual(events, [['stop-charge'], ['stop', kind], ['done']]);
    assert.equal(world.finishStop(), false);
    assert.equal(guard.pos.y, 0);
    assert.equal(guard.groundRing.position.y, 0.016);
    assert.equal(guard.shadow.position.y, 0.012);
    assert.equal(shooter.cur.speed, 1);
    assert.equal(world.camMode, 'follow');
    assert.ok(world.actors.every((a) => a.root.visible && a.homeMark.visible && !a.teamMark.visible && a.openMark.visible && a.openRing.visible));
  });
}

test('World.update executes stop-track and celebration camera frames', () => {
  const { world, shooter, guard, bystander } = stopWorld();
  Object.assign(world, {
    playing: false, keyartActive: false, coverPoseState: { weight: 0, from: 0, target: 0, elapsed: 0, duration: 0 },
    boardTex: { offset: { x: 0 } }, netKick: 0, fxLife: 0, camT: 0, camZoom: 1, peekK: 0, shake: 0,
    camBase: { pos: new THREE.Vector3(), at: new THREE.Vector3(), fov: 40 },
    camPeek: { pos: new THREE.Vector3(), at: new THREE.Vector3(), fov: 40 },
    cam: { position: new THREE.Vector3(), lookAt() {}, updateProjectionMatrix() {} },
    dPos: new THREE.Vector3(), dAt: new THREE.Vector3(), dFov: 40, _wp: new THREE.Vector3(), _wa: new THREE.Vector3(), _at: new THREE.Vector3(),
    updateFlameThree() {}, updateDunk360() {}, updateIntro() {}, updateCrowd() {},
  });
  world.beginStop({ kind: 'block', shooter, guard });
  assert.doesNotThrow(() => world.update(0.016, 0.016));
  assert.equal(world.camMode, 'special');
  assert.equal(world.specialCamera.targetKind, 'stopTrack');
  assert.equal(world.specialCamera.cut, false);
  assert.equal(bystander.root.visible, false);
  assert.ok([world.dPos, world.dAt].every((v) => [v.x, v.y, v.z].every(Number.isFinite)));
  world.finishStop(false);
  world.celebrate(shooter, () => 0.75);
  assert.doesNotThrow(() => world.update(0.016, 0.016));
  assert.equal(world.camMode, 'celebrate');
  assert.equal(world.celebrateHidden, true);
  assert.ok([world.dPos, world.dAt].every((v) => [v.x, v.y, v.z].every(Number.isFinite)));
  world.camMode = 'follow';
  world.update(0.016, 0.016);
  assert.ok(world.actors.every((a) => a.root.visible));
});

/** Fake skeleton with only arms and a head, using the real Actor methods. */
function boneActor(x, z, clip) {
  const add = (parent, px, py, pz) => { const o = new THREE.Object3D(); o.position.set(px, py, pz); parent.add(o); return o; };
  const a = Object.create(Actor.prototype), root = new THREE.Group(); root.position.set(x, 0, z);
  const limb = (sign) => { const arm = add(root, sign * 0.17, 1.3, 0), fore = add(arm, 0, -0.2, 0); return [arm, fore, add(fore, 0, -0.2, 0)]; };
  Object.assign(a, { root, pos: root.position, height: 1.95, yaw: 0, tyaw: 0, curName: clip, arms: [limb(1), limb(-1)], hands: [], cur: { setEffectiveTimeScale() {} }, headBone: add(root, 0, 1.4, 0), headUp: new THREE.Vector3(0, 1, 0), play() {} });
  for (const k of ['Chest', 'Target', 'Receiver', 'Forward', 'Side', 'Shoulder', 'Elbow', 'Wrist', 'Reach', 'Axis', 'Bend', 'End', 'Dir']) a['_pass' + k] = new THREE.Vector3();
  a._passDown = new THREE.Vector3(0, -0.35, 0); a.hand = a.arms[1][2]; root.updateMatrixWorld(true);
  return a;
}
const where = (o) => o.getWorldPosition(new THREE.Vector3());

test('a shooter never tips the head back far enough to look broken, and the ball stays off the face', () => {
  const a = boneActor(0, -9, 'jumpshot'); a.headBone.rotation.x = -1.3;
  a.levelHead();
  assert.ok(a.headTilt() < 0.56, `${a.headTilt()}`);
  const ball = new THREE.Vector3(0, 1.75, -8.8); a.clearBallOfHead(ball);
  const centre = where(a.headBone).addScaledVector(new THREE.Vector3(0, 1, 0).applyQuaternion(a.headBone.quaternion), 0.39);
  assert.ok(ball.distanceTo(centre) > 0.65);
  const idle = boneActor(0, -9, 'ready'); idle.headBone.rotation.x = -1.3; idle.levelHead();
  assert.ok(idle.headTilt() > 1.2, 'other moves keep their own head motion');
});

test('a block is made with the hand: the shooter snaps back to size and the big head stays off the ball', () => {
  const { world, shooter, guard, ball } = stopWorld(), real = boneActor(1, -7, 'runjump');
  Object.assign(real, { groundRing: guard.groundRing, shadow: guard.shadow });
  const size = shooter.root.scale.clone(); shooter.root.scale.multiplyScalar(1.45); world.shotFocus = { actor: shooter, scale: size, amount: 1, target: 1 };
  world.beginStop({ kind: 'block', shooter, guard: real });
  assert.deepEqual(shooter.root.scale.toArray(), size.toArray()); assert.equal(world.shotFocus, null);
  for (let i = 0; i < 9; i++) world.updateStop(0.02, 0.04);
  assert.ok(where(real.arms[1][2]).distanceTo(ball.pos) < 0.32, 'the palm reaches the ball');
  assert.ok(where(real.headBone).distanceTo(ball.pos) > 0.5, 'the head does not');
});

test('after the 360 slam both hands hold the rim, even while it bends down', () => {
  const a = boneActor(0, HOOP.z + 1, 'runjump'); a.yaw = Math.PI; a.root.rotation.y = Math.PI;
  const world = Object.assign(Object.create(World.prototype), { rim: { position: HOOP.clone() }, _v: new THREE.Vector3() });
  for (const dip of [0, 0.2]) {
    world.rim.position.y = HOOP.y - dip; a.root.position.set(0, 2.2, HOOP.z + 1); world.hangOnRim({ shooter: a });
    for (const [, , hand] of a.arms) {
      const p = where(hand);
      assert.ok(Math.abs(p.y - world.rim.position.y) < 0.12, 'at rim height');
      assert.ok(Math.abs(Math.hypot(p.x - HOOP.x, p.z - HOOP.z) - 0.42) < 0.1, 'on the ring');
    }
  }
});