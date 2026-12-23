import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import * as THREE from '../vendor/three.module.js';
import { MOCAP_CLIPS } from '../tools/mocap-clips.mjs';

const root = new URL('../', import.meta.url);
const result = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('src/world.js', root))], bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('vendor/three.module.js', root)) },
});
const { moveClip, pickReactions, Ball, World } = await import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].text).toString('base64'));
const data = (() => { const window = {}; new Function('window', readFileSync(new URL('fcp-anims.js', root), 'utf8'))(window); return window.FCP_ANIMS; })();

test('every motion-capture clip is packed with its own frame rate, inside the data', () => {
  const total = Buffer.from(data.b64, 'base64').length / 2, stride = data.bones.length * 4 + 3;
  for (const name of Object.keys(MOCAP_CLIPS)) {
    const c = data.clips[name]; assert.ok(c, name); assert.equal(c.mocap, MOCAP_CLIPS[name].file);
    assert.ok(c.fps > 25 && c.fps < 35, `${name} fps`); assert.ok(c.off + c.n * stride <= total, `${name} data range`);
    if (MOCAP_CLIPS[name].path) assert.equal(c.path.length, c.n);
    for (const [t, side] of c.touch || []) assert.ok(t >= 0 && t <= c.dur && (side === 0 || side === 1), `${name} touch`);
  }
  assert.match(readFileSync(new URL('fcp-anims.js', root), 'utf8').slice(0, 400), /mocap\.cs\.cmu\.edu/, 'the capture source is credited');
});

test('moveClip runs forward, shuffles sideways, and dribbles while handling the ball', () => {
  assert.equal(moveClip(3, 0, false), 'run'); assert.equal(moveClip(1.2, 0, false), 'jog');
  assert.equal(moveClip(1.5, 1.57, false), 'slideL'); assert.equal(moveClip(1.5, -1.57, false), 'slideR'); assert.equal(moveClip(1.5, 3, false), 'jog');
  assert.equal(moveClip(3, 0, true), 'runball'); assert.equal(moveClip(0.8, 0, true), 'walkball'); assert.equal(moveClip(1, 1.57, true), 'sideballL');
});

test('teammates get different reactions and the same seed gives the same ones online', () => {
  const names = ['a', 'b', 'c', 'd'], seeded = () => { let s = 5; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const one = pickReactions(names, 3, seeded()); assert.equal(new Set(one).size, 3); assert.deepEqual(one, pickReactions(names, 3, seeded()));
});

function handler(touch, dur, loop) {
  const clip = { duration: dur, userData: { loop, touch } }, at = (x, y) => ({ getWorldPosition: (v) => v.set(x, y, 0) });
  return { yaw: 0, pos: new THREE.Vector3(), hand: at(-0.3, 0.8), leftHand: at(0.3, 0.8), cur: { time: 0, getClip: () => clip } };
}

test('the ball stays in the hand on a touch, hits the floor between touches, and changes hands', () => {
  const ball = Object.create(Ball.prototype); Object.assign(ball, { pos: new THREE.Vector3(), _v: new THREE.Vector3() }); let bounces = 0; ball.onBounce = () => bounces++;
  const a = handler([[0.1, 0], [0.7, 1]], 1, 0), y = [];
  for (let i = 0; i <= 45; i++) { a.cur.time = 0.1 + i * 0.6 / 45; assert.equal(ball.dribbleByTouch(a), true); y.push(ball.pos.y); if (i === 0) assert.ok(Math.abs(ball.pos.x + 0.3) < 1e-6, 'starts in the right hand'); }
  assert.ok(Math.abs(ball.pos.x - 0.3) < 1e-6, 'ends in the left hand'); assert.equal(bounces, 1); assert.ok(Math.min(...y) < 0.3 && y[0] > 0.6 && y.at(-1) > 0.6);
  assert.equal(ball.dribbleByTouch(handler(null, 1, 1)), false, 'clips without touches keep the old rhythm');
});

test('dribble moves follow the captured path exactly from start to takeoff', () => {
  const world = Object.create(World.prototype), state = { start: new THREE.Vector3(1, 0, -4), move: { path: [[0, 0], [0.8, 1], [0, 4]], yaw: Math.PI, gone: 3 } }, v = new THREE.Vector3();
  world.placeDunkMove(state, 0, v); assert.ok(v.distanceTo(state.start) < 1e-9);
  world.placeDunkMove(state, 0.5, v); assert.ok(Math.abs(v.x - 0.4) < 1e-9, 'left of a player facing the hoop is -x');
  world.placeDunkMove(state, 1, v); assert.ok(v.distanceTo(new THREE.Vector3(1, 0, -7)) < 1e-9);
});
