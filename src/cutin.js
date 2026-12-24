// Cut-in close-up: at key moments, a character's face bursts through a slanted panel (a manga cut-in).
// Each character has a short clip at assets/cutin/<id>.mp4; until it loads, slowly zoom in on the matching .jpg so the panel is never blank.
const SHOW = { strip: 900, side: 1000, corner: 1000, tall: 1000, duo: 1300, stack: 1300 };
// Rotate among four single-person layouts: horizontal strip, large right slant, lower-left triangle, and center vertical panel; two-person layouts split left-right or top-bottom.
const SINGLE = ['side', 'strip', 'corner', 'tall'], DOUBLE = ['duo', 'stack'];
const WIDE_FACES = new Set(['n4', 'n23']);   // Clips where the face fills the frame would show only half a face in the vertical panel.
let singleTurn = 0, doubleTurn = 0;
/** Choose the next layout; do not repeat the same one consecutively. */
export function nextLayout(count) { return count > 1 ? DOUBLE[doubleTurn++ % DOUBLE.length] : SINGLE[singleTurn++ % SINGLE.length]; }
export const CUTIN_IDS = Object.freeze(['n4', 'n7', 'n11', 'n8', 'n23', 'block', 'coach', 'me']);
let root = null, timer = 0, videos = {}, until = 0;
function ensure() { if (!root) { root = document.createElement('div'); root.id = 'cutin'; root.setAttribute('aria-hidden', 'true'); document.body.appendChild(root); } return root; }
/** Preload clips to avoid stuttering during playback; skip missing files. */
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
/** Clear the current close-up (returning to the title or ending the match). */
export function clearCutin() { clearTimeout(timer); until = 0; if (root) { root.className = ''; root.replaceChildren(); } }
/** panels: one = horizontal strip, two = left-right split. word is large text over the panels. Do not interrupt the current one unless urgent. */
export function cutIn(panels, { word = '', tone = 'us', hold, urgent = false, layout = '' } = {}) {
  if (performance.now() < until && !urgent) return false;
  const el = ensure(); layout ||= nextLayout(panels.length);
  if (layout === 'tall' && WIDE_FACES.has(panels[0])) layout = nextLayout(1);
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