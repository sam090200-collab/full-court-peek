// 切割畫面特寫：關鍵時刻從斜斜的分格裡跳出角色的臉（漫畫的 cut-in）。
// 每個角色一段短片 assets/cutin/<id>.mp4；短片還沒載好就先用同名的 .jpg 慢慢推近，所以不會開天窗。
const SHOW = { strip: 900, duo: 1300 };
export const CUTIN_IDS = Object.freeze(['n4', 'n7', 'n11', 'n8', 'n23', 'block', 'coach', 'me']);
let root = null, timer = 0, videos = {}, until = 0;
function ensure() { if (!root) { root = document.createElement('div'); root.id = 'cutin'; root.setAttribute('aria-hidden', 'true'); document.body.appendChild(root); } return root; }
/** 先把短片抓好，播的時候才不會頓；沒有檔案就算了 */
export function preloadCutins(ids) {
  for (const id of ids) {
    new Image().src = `assets/cutin/${id}.jpg`;
    const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.addEventListener('loadeddata', () => { videos[id] = v; }); v.src = `assets/cutin/${id}.mp4`;
  }
}
function face(id) {
  const v = videos[id];
  if (v) { v.dataset.id = id; v.currentTime = 0; v.play?.().catch(() => {}); return v; }
  const img = document.createElement('img'); img.src = `assets/cutin/${id}.jpg`; img.alt = ''; img.dataset.id = id; return img;
}
/** 把正在播的特寫收掉（回標題、比賽結束） */
export function clearCutin() { clearTimeout(timer); until = 0; if (root) { root.className = ''; root.replaceChildren(); } }
/** panels: 一個＝橫切的長條，兩個＝左右對切。word 是壓在分格上的大字。前一個還在播就不插隊，除非 urgent */
export function cutIn(panels, { word = '', tone = 'us', hold, urgent = false } = {}) {
  if (performance.now() < until && !urgent) return false;
  const el = ensure(), layout = panels.length > 1 ? 'duo' : 'strip';
  clearTimeout(timer); el.className = ''; el.replaceChildren(); void el.offsetWidth;
  panels.forEach((id, i) => {
    const p = document.createElement('div'); p.className = `cut p${i} ${Array.isArray(id) ? id[1] : tone}`;
    const inner = document.createElement('div'); inner.className = 'in'; inner.append(face(Array.isArray(id) ? id[0] : id)); p.append(inner); el.append(p);
  });
  if (word) { const w = document.createElement('b'); w.textContent = word; w.className = tone; el.append(w); }
  el.className = `on ${layout}`;
  const ms = hold || SHOW[layout]; until = performance.now() + ms; timer = setTimeout(clearCutin, ms);
  return true;
}