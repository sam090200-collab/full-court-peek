import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ctx2d, restoreCanvases, snapshotCanvas, snapshotCanvases } from '../src/canvas-guard.js';

function fakeCanvas(width = 2, height = 2) {
  const canvas = { width, height, pixels: new Uint8ClampedArray(width * height * 4), puts: 0 };
  const context = {
    getImageData(_x, _y, w, h) { return { width: w, height: h, data: canvas.pixels.slice() }; },
    putImageData(image) { canvas.pixels.set(image.data); canvas.puts++; },
  };
  canvas.getContext = (kind) => kind === '2d' ? context : null;
  return canvas;
}

test('canvas snapshots restore cleared pixels', () => {
  const canvas = fakeCanvas();
  ctx2d(canvas);
  canvas.pixels.set([12, 34, 56, 255, 78, 90, 12, 255, 34, 56, 78, 255, 90, 12, 34, 255]);
  const pixels = canvas.pixels.slice();

  assert.equal(snapshotCanvas(canvas), true);
  canvas.pixels.fill(0);
  restoreCanvases();

  assert.deepEqual(canvas.pixels, pixels);
  assert.equal(canvas.puts, 1);
});

test('canvases without a snapshot or with changed dimensions are skipped', () => {
  const unsnapshotted = fakeCanvas();
  ctx2d(unsnapshotted);
  const resized = fakeCanvas();
  ctx2d(resized);
  assert.equal(snapshotCanvas(resized), true);
  resized.width++;

  restoreCanvases();

  assert.equal(unsnapshotted.puts, 0);
  assert.equal(resized.puts, 0);
});

test('ctx2d registers each canvas once', () => {
  const canvas = fakeCanvas();
  const before = snapshotCanvases();
  ctx2d(canvas);
  const afterFirst = snapshotCanvases();
  ctx2d(canvas);
  const afterSecond = snapshotCanvases();

  assert.equal(afterFirst, before + 1);
  assert.equal(afterSecond, afterFirst);
});

test('world restores canvases after WebGL context restoration', () => {
  const world = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
  assert.match(world, /canvas\.addEventListener\?\.\('webglcontextrestored', \(\) => this\.restoreGpuResources\(\)\)/);
  assert.match(world, /restoreGpuResources\(\)\s*\{\s*restoreCanvases\(\); this\.buildEnvironment\(\); this\.renderer\.shadowMap\.needsUpdate = true;/);
});

test('main snapshots texture canvases before the pre-boot render', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const snapshot = main.indexOf('snapshotCanvases();');
  const render = main.indexOf('world.setKeyart(false); world.update(0.016, 0.016); world.render();', snapshot);
  const frame = main.indexOf('await new Promise((ok) => requestAnimationFrame(ok));', snapshot);

  assert.ok(snapshot >= 0, 'main invokes snapshotCanvases');
  assert.ok(render > snapshot, 'canvas snapshots are taken before the pre-boot render');
  assert.ok(frame > render, 'the boot sequence waits a frame after the pre-boot render');
});