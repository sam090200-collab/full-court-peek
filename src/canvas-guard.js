/**
 * When the GPU resets (computer sleep, driver restart, or GPU process crash), the browser clears all 2D canvases,
 * turning canvas-based textures (floor, signs, jersey numbers, clipboard) completely black.
 * Register each canvas here, back up its pixels after loading, and restore them after a reset.
 */
const contexts = new Map();   // canvas → { ctx, copy }

export function ctx2d(canvas) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx && !contexts.has(canvas)) contexts.set(canvas, { ctx, copy: null });
  return ctx;
}
export function snapshotCanvas(canvas) {
  const entry = contexts.get(canvas);
  if (!entry || !canvas.width || !canvas.height || !entry.ctx.getImageData) return false;
  entry.copy = entry.ctx.getImageData(0, 0, canvas.width, canvas.height);
  return true;
}
export function snapshotCanvases() { let n = 0; for (const canvas of contexts.keys()) if (snapshotCanvas(canvas)) n++; return n; }
export function restoreCanvases() {
  let n = 0;
  for (const [canvas, { ctx, copy }] of contexts) {
    if (!copy || copy.width !== canvas.width || copy.height !== canvas.height) continue;
    ctx.putImageData(copy, 0, 0); n++;
  }
  return n;
}