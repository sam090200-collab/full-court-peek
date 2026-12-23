import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import * as THREE from '../vendor/three.module.js';

const bundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/world.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { World } = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

function recordingContext() {
  const calls = [], stack = [];
  const state = { calls, fillStyle: '#000000', strokeStyle: '#000000', font: '', textAlign: 'start', textBaseline: 'alphabetic', globalAlpha: 1,
    tx: 0, ty: 0, rotation: 0, scaleX: 1, scaleY: 1 };
  state.fillRect = function (...args) { calls.push({ type: 'fillRect', args, fillStyle: this.fillStyle, globalAlpha: this.globalAlpha }); };
  state.clearRect = function (...args) { calls.push({ type: 'clearRect', args }); };
  state.stroke = function () { calls.push({ type: 'stroke', strokeStyle: this.strokeStyle, lineWidth: this.lineWidth }); };
  state.fillText = function (text, x, y, maxWidth) { calls.push({ type: 'fillText', text, x, y, maxWidth, fillStyle: this.fillStyle, font: this.font, textAlign: this.textAlign, textBaseline: this.textBaseline, tx: this.tx, ty: this.ty, rotation: this.rotation, scaleX: this.scaleX, scaleY: this.scaleY }); };
  state.strokeText = function (text, ...args) { calls.push({ type: 'strokeText', text, args }); };
  state.measureText = function (text) { return { width: String(text).length * 10 }; };
  state.save = function () { stack.push(Object.fromEntries(['fillStyle', 'strokeStyle', 'font', 'textAlign', 'textBaseline', 'globalAlpha', 'tx', 'ty', 'rotation', 'scaleX', 'scaleY'].map((key) => [key, this[key]]))); };
  state.restore = function () { Object.assign(this, stack.pop()); };
  state.translate = function (x, y) { this.tx += x; this.ty += y; };
  state.rotate = function (angle) { this.rotation += angle; };
  state.scale = function (x, y = x) { this.scaleX *= x; this.scaleY *= y; };
  const context = new Proxy(state, {
    get(target, key) {
      if (key in target) return target[key];
      if (key === 'createLinearGradient' || key === 'createRadialGradient') return () => ({ addColorStop() {} });
      if (key === 'createPattern') return () => null;
      return () => {};
    },
  });
  return context;
}

function luminance(hex) {
  const channels = hex.match(/[\da-f]{2}/gi).map((part) => parseInt(part, 16) / 255).map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function makeCourt() {
  const canvases = [], previousDocument = globalThis.document;
  globalThis.document = {
    createElement() {
      const context = recordingContext(), canvas = { width: 0, height: 0, getContext: () => context, context };
      canvases.push(canvas); return canvas;
    },
  };
  try {
    const world = Object.assign(Object.create(World.prototype), {
      scene: new THREE.Scene(), crowdUniforms: { time: { value: 0 }, idle: { value: 1 }, team: { value: -1 }, cheer: { value: 0 }, strength: { value: 0 } },
      crowdQuality: 'high',
    });
    world.buildCourt();
    return { world, canvases };
  } finally {
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
}

const { world, canvases } = makeCourt();
const mainFloor = world.scene.children.find((object) => object.isMesh && object.geometry.parameters?.width === 16 && object.geometry.parameters.height === 16);
const textureContext = mainFloor.material.map.image.context;
const sponsorContext = world.courtSponsorCanvas.getContext('2d');

function lastFillAt(context, x, y) {
  return context.calls.filter((call) => call.type === 'fillRect' && x >= call.args[0] && y >= call.args[1] && x < call.args[0] + call.args[2] && y < call.args[1] + call.args[3]).at(-1);
}

function recentText(context) {
  const reset = context.calls.map((call) => call.type).lastIndexOf('clearRect');
  return context.calls.slice(reset + 1).filter((call) => call.type === 'fillText');
}

test('court surrounds and spectator-side floor use dark navy while the playing wood stays unchanged', () => {
  const sample = lastFillAt(textureContext, 32, 500);
  assert.equal(sample.fillStyle, '#16213D', 'painted sideline exterior sample is navy');
  assert.ok(luminance('#16213D') < 0.2, 'navy has relative luminance below 0.2');

  const outside = world.scene.children.find((object) => object.isMesh && object.geometry.parameters?.width === 60 && object.geometry.parameters.height === 50);
  assert.equal(outside.material.color.getHex(), 0x16213d, 'bench and spectator-front ground share the navy floor');
  assert.ok(luminance('#16213d') < 0.2, 'large outside floor is also below the brightness limit');

  const wood = textureContext.calls.find((call) => call.type === 'fillRect' && call.fillStyle === '#e9bf8c');
  assert.deepEqual(wood.args, [64, 64, 896, 1024], 'wood-floor paint rectangle retains its original extent');
  const navyPaint = textureContext.calls.filter((call) => call.type === 'fillRect' && call.fillStyle === '#16213D');
  assert.ok(navyPaint.every((call) => call.args[0] + call.args[2] <= 64 || call.args[0] >= 960 || call.args[1] + call.args[3] <= 64), 'navy exterior paint stays outside the wood-floor rectangle');
  assert.ok(textureContext.calls.findIndex((call) => call.type === 'stroke') > textureContext.calls.findIndex((call) => call.type === 'fillRect' && call.fillStyle === '#16213D'), 'original court lines are drawn over the outside repaint');
  assert.ok(textureContext.calls.some((call) => call.type === 'fillRect' && call.fillStyle === '#ffffff' && Math.abs(call.args[3] - 9.6) < 1e-6), 'the outside border remains about 15 cm wide');

  const farBaseline = world.scene.children.find((object) => object.isMesh && object.geometry.parameters?.width === 14.15 && object.geometry.parameters.height === 0.15);
  assert.ok(farBaseline, 'the far baseline has a white 15 cm strip outside the court texture');
  assert.equal(mainFloor.geometry.parameters?.width, 16, 'court floor dimensions are unchanged');
  const bench = world.scene.children.find((object) => object.isMesh && object.geometry.parameters?.width === 0.6 && object.geometry.parameters.height === 0.45 && object.geometry.parameters.depth === 5);
  assert.ok(bench, 'the opponent bench keeps its existing dimensions');
  assert.equal(bench.material.color.getHex(), 0x0e1626, 'the bench body uses dark navy rather than white');
  assert.ok(luminance('#0E1626') < 0.3, 'the bench body is below the brightness limit');
  const cushion = world.scene.children.find((object) => object.isMesh && object.geometry.parameters?.width === 0.6 && object.geometry.parameters.height === 0.035 && object.geometry.parameters.depth === 5);
  assert.ok(cushion, 'the opponent bench has a separate top cushion');
  assert.equal(cushion.material.color.getHex(), 0xff5a1f, 'the cushion top uses opponent orange');
  assert.equal(cushion.position.x, bench.position.x);
  assert.equal(cushion.position.z, bench.position.z);
  assert.ok(cushion.position.y + 0.035 / 2 > bench.position.y + 0.45 / 2, 'the orange cushion covers the top of the bench');
  assert.ok(canvases.length > 0);
});

test('three sponsor rows use match and plain board text, bold italic white at 85% opacity', () => {
  const config = mainSource.match(/boards: PLAIN \? (\[[^\]]+\]) : (\[[^\]]+\])/);
  assert.ok(config, 'main.js selects the existing sponsor arrays for plain and match modes');
  const plainBoards = runInNewContext(config[1]), matchBoards = runInNewContext(config[2]);
  const initialTextureVersion = world.courtSponsorTexture.version;

  world.setBoards(matchBoards, '#ffffff', '#0a2540');
  let rows = recentText(sponsorContext);
  assert.equal(rows.length, 3, 'two sideline rows and one baseline row are drawn');
  assert.ok(rows.every((row) => matchBoards.every((text) => row.text.includes(text))), 'match rows contain all existing board names');
  assert.ok(rows.every((row) => row.fillStyle === 'rgba(255,255,255,0.85)' && /^italic 900 \d+px/.test(row.font)), 'match lettering is bold italic white at 85% opacity');
  assert.deepEqual(rows.map((row) => row.rotation), [Math.PI / 2, -Math.PI / 2, 0], 'side lettering faces inward while baseline text keeps its reading direction');
  assert.deepEqual(rows.map((row) => row.scaleY), [1, 1, -1], 'baseline lettering faces the default camera without reversing the words');
  const { width, height } = world.courtSponsor.geometry.parameters, canvas = world.courtSponsorCanvas;
  const worldFont = Number(/(\d+)px/.exec(rows[0].font)[1]) * width / canvas.width;
  const worldMaxWidth = rows[0].maxWidth * width / canvas.width;
  assert.ok(worldFont / (42 * 18 / 1024) >= 1.58, 'the actual world-space font size is about 1.6 times larger');
  assert.ok(worldMaxWidth / (780 * 18 / 1024) >= 1.59, 'the world-space width limit grows with the lettering');
  const centers = rows.map((row) => ({ x: (row.tx / canvas.width - 0.5) * width, z: (row.ty / canvas.height - 0.5) * height - 6 }));
  assert.ok(centers[0].z > -5.5, 'the left row moves toward the camera');
  const halfWidth = worldMaxWidth / 2, halfHeight = worldFont * 0.625;
  const boxes = centers.map(({ x, z }, i) => ({ minX: x - (i < 2 ? halfHeight : halfWidth), maxX: x + (i < 2 ? halfHeight : halfWidth), minZ: z - (i < 2 ? halfWidth : halfHeight), maxZ: z + (i < 2 ? halfWidth : halfHeight) }));
  assert.ok(boxes[0].maxX < -7.3 && boxes[1].minX > 7.3 && boxes[2].minZ > 2.15, 'all three rows clear the court and its white border');
  assert.ok(boxes.every((box) => box.minX > -width / 2 && box.maxX < width / 2 && box.minZ > -6 - height / 2 && box.maxZ < -6 + height / 2), 'the expanded lettering fits within the sponsor texture');
  for (const [x, z] of [...world.spots(true), ...world.spots(false)]) {
    for (const box of boxes) {
      const dx = Math.max(box.minX - x, 0, x - box.maxX), dz = Math.max(box.minZ - z, 0, z - box.maxZ);
      assert.ok(Math.hypot(dx, dz) > 0.78, 'lettering clears the largest player ground ring in either formation');
    }
  }
  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 100);
  camera.position.set(0.4, 6.4, 6); camera.lookAt(0.9, 1.3, -7.6); camera.updateMatrixWorld();
  for (const z of [-9, -8.5]) {
    assert.ok(z > boxes[0].minZ && z < boxes[0].maxZ, 'the visible segment lies within the left row');
    const point = new THREE.Vector3(centers[0].x, 0.004, z).project(camera);
    assert.ok(point.x > -1 && point.x < 1 && point.y > -1 && point.y < 1 && (1 - point.y) / 2 > 0.54, 'the left row has an on-screen segment below the coach inset at 16:9');
  }
  const boardCrossingY = 0.004 + (6.4 - 0.004) * (-7.75 - boxes[0].maxX) / (0.4 - boxes[0].maxX);
  assert.ok(boardCrossingY > 0.925, 'the camera sees over the left LED board even at the inner edge of the letters');

  world.setBoards(plainBoards, '#ffffff', '#0a2540');
  rows = recentText(sponsorContext);
  assert.equal(rows.length, 3);
  assert.ok(rows.every((row) => plainBoards.every((text) => row.text.includes(text))), 'plain rows use the existing plain board names');
  assert.ok(rows.every((row) => !/CLOUD9|JETBRAINS/.test(row.text)), 'plain rows contain no CLOUD9 or JETBRAINS');
  assert.ok(world.courtSponsorTexture.version >= initialTextureVersion + 2, 'match and plain updates refresh the sponsor texture');
});