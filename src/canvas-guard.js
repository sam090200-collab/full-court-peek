/**
 * 顯示卡重置（電腦睡眠、驅動程式重啟、GPU 程序當掉）時，瀏覽器會把所有 2D 畫布清空，
 * 用畫布做的貼圖（地板、看板、背號、戰術板）就會變成全黑。
 * 這裡登記每一張畫布，載入完成後備份像素，重置後再畫回去。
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