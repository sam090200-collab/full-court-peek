// Full-Court Peek：把 CMU 動作捕捉（BVH，120 fps）剪成遊戲用的動作（fcp-anims.js）。遊戲裡所有動作都來自這裡
// 用法：node tools/convert-mocap.mjs <cmu-mocap 的 data 資料夾> <原本的 fcp-anims.js> <輸出>（原本的檔案只拿骨頭名單和 T-pose 方向）
// 來源：mocap.cs.cmu.edu（免費使用；BVH 版本由 Bruce Hahne 轉檔，第一格是 T-pose、面向 +Z）
// The data used in this project was obtained from mocap.cs.cmu.edu.
// The database was created with funding from NSF EIA-0196217.
import fs from 'fs';
import path from 'path';
import * as THREE from '../vendor/three.module.js';
import { MOCAP_CLIPS } from './mocap-clips.mjs';

const [, , SRC, BASE, OUT] = process.argv, FPS = 30, V = THREE.Vector3, Q = THREE.Quaternion;
const MAP = { Spine: 'LowerBack', Spine1: 'Spine', Spine2: 'Spine1' };   // 遊戲骨頭 → CMU 骨頭（其餘同名）
const CHILD = { LeftArm: 'LeftForeArm', LeftForeArm: 'LeftHand', RightArm: 'RightForeArm', RightForeArm: 'RightHand', LeftUpLeg: 'LeftLeg', LeftLeg: 'LeftFoot', RightUpLeg: 'RightLeg', RightLeg: 'RightFoot' };
const INHERIT = { LeftHand: 'LeftForeArm', RightHand: 'RightForeArm' };

function readBVH(file) {
  const [head, motion] = fs.readFileSync(file, 'latin1').split('MOTION'), joints = [], stack = []; let cur = null, end = false;
  for (const line of head.split('\n')) {
    const w = line.trim().split(/\s+/);
    if (w[0] === 'ROOT' || w[0] === 'JOINT') { cur = { name: w[1], parent: stack.at(-1) || null, ch: [] }; joints.push(cur); end = false; }
    else if (w[0] === 'End') end = true; else if (w[0] === '{') stack.push(end ? 'end' : cur);
    else if (w[0] === '}') { if (stack.pop() === 'end') end = false; }
    else if (w[0] === 'OFFSET' && !end) cur.offset = new V(+w[1], +w[2], +w[3]); else if (w[0] === 'CHANNELS') cur.ch = w.slice(2);
  }
  const rows = motion.trim().split('\n').slice(2).map((l) => l.trim().split(/\s+/).map(Number)), dt = +motion.match(/Frame Time:\s*([\d.]+)/)[1];
  const axis = { X: new V(1, 0, 0), Y: new V(0, 1, 0), Z: new V(0, 0, 1) }, q = new Q();
  const pose = (i) => {
    const row = rows[i], out = {}; let k = 0;
    for (const j of joints) {
      const p = j.offset.clone(), r = new Q();
      for (const c of j.ch) { const v = row[k++]; if (c.endsWith('position')) { if (!j.parent) p[c[0].toLowerCase()] = v; } else r.multiply(q.setFromAxisAngle(axis[c[0]], v * Math.PI / 180)); }
      const up = j.parent && out[j.parent.name];
      out[j.name] = up ? { p: p.applyQuaternion(up.r).add(up.p), r: up.r.clone().multiply(r) } : { p, r };
    }
    return out;
  };
  return { n: rows.length, dt, pose };
}

globalThis.window = {}; (0, eval)(fs.readFileSync(BASE, 'utf8'));
const A = window.FCP_ANIMS, BONES = A.bones, STRIDE = BONES.length * 4 + 3;
const chunks = [], clips = {}; let off = 0;

// 程式寫的手臂姿勢：給每段手臂一個方向（面向 +Z、左手 +X），s 是 0–1 的循環進度
const clapOpen = (s) => 0.5 + 0.5 * Math.cos(s * Math.PI * 2 * 5);   // 一次循環拍 5 下
const ARMS = {
  clap: (s) => { const o = clapOpen(s), side = (k) => ({ Arm: new V(k * (0.5 + 0.2 * o), -0.8, 0.45), ForeArm: new V(k * (-0.75 + 0.5 * o), 0.35, 0.8) });
    return { Left: side(1), Right: side(-1) }; },
};
function poseArms(kind, s, r, rest) {
  const pose = ARMS[kind](s);
  for (const side of ['Left', 'Right']) {
    for (const part of ['Arm', 'ForeArm']) r[side + part].setFromUnitVectors(new V().fromArray(rest[side + part]), pose[side][part].normalize());
    r[side + 'Hand'].copy(r[side + 'ForeArm']);
  }
}

const swap = (b) => b.startsWith('Left') ? 'Right' + b.slice(4) : b.startsWith('Right') ? 'Left' + b.slice(5) : b;
const yawOf = (r) => { const f = new V(0, 0, 1).applyQuaternion(r); return Math.atan2(f.x, f.z); }, cache = {};
for (const [name, o] of Object.entries(MOCAP_CLIPS)) {
  const bvh = cache[o.file] ||= readBVH(path.join(SRC, o.file.split('_')[0].padStart(3, '0'), o.file + '.bvh')), rest = bvh.pose(0);
  const hipsH = rest.Hips.p.y - Math.min(rest.LeftToeBase.p.y, rest.RightToeBase.p.y);
  bvh.floor ??= (() => { const y = []; for (let i = 1; i < bvh.n; i += 4) { const p = bvh.pose(i); y.push(Math.min(p.LeftToeBase.p.y, p.RightToeBase.p.y)); } return y.sort((a, b) => a - b)[Math.floor(y.length * 0.06)]; })();
  const fix = {}; for (const b in CHILD) fix[b] = new Q().setFromUnitVectors(new V().fromArray(A.restDir[b]), rest[CHILD[b]].p.clone().sub(rest[b].p).normalize());
  for (const b in INHERIT) fix[b] = fix[INHERIT[b]];
  const at = (t) => {   // 任一時間的姿勢：每根骨頭相對 T-pose 的世界旋轉
    const p = bvh.pose(Math.max(1, Math.min(bvh.n - 1, Math.round(t / bvh.dt)))), r = {};
    for (const b of BONES) { const s = MAP[b] || b; r[b] = p[s].r.clone().multiply(rest[s].r.clone().invert()); if (fix[b]) r[b].multiply(fix[b]); }
    if (o.head != null) { r.Neck.copy(r.Spine2.clone().slerp(r.Neck, o.head)); r.Head.copy(r.Spine2.clone().slerp(r.Head, o.head)); }
    return { r, hips: p.Hips.p.clone() };
  };
  const speed = o.speed || 1, dur = (o.to - o.from) / speed, blend = o.loop ? o.blend ?? 0.12 : 0, n = Math.round(dur * FPS) + 1;
  const A0 = at(o.from), A1 = at(o.to), dx = A1.hips.x - A0.hips.x, dz = A1.hips.z - A0.hips.z;
  let turn = -(o.face === 'travel' ? Math.atan2(dx, dz) : yawOf(at(o.faceAt ?? o.from).r.Hips)) + (o.turn || 0);
  const T = new Q().setFromAxisAngle(new V(0, 1, 0), turn), yaw0 = yawOf(A0.r.Hips), yaw1 = yawOf(A1.r.Hips);
  const data = new Int16Array(n * STRIDE), track = []; let k = 0;
  for (let i = 0; i < n; i++) {
    const s = i / (n - 1), t = o.from + (o.to - o.from) * s, P = at(t);
    if (o.loop) {   // 循環：把結尾慢慢混成「開頭前面那一小段」，接縫看不出來
      const w = Math.max(0, (t - (o.to - blend)) / blend);
      if (w > 0) { const E = at(t - (o.to - o.from)); for (const b of BONES) P.r[b].slerp(E.r[b], w); P.hips.y += (E.hips.y - P.hips.y) * w; }
    }
    if (o.arms) { for (const b of BONES) P.r[b].premultiply(T); poseArms(o.arms, s, P.r, A.restDir); for (const b of BONES) P.r[b].premultiply(T.clone().invert()); }
    const pos = P.hips.clone().sub(A0.hips).applyQuaternion(T).divideScalar(hipsH);
    track.push([+(o.mirror ? -pos.x : pos.x).toFixed(3), +pos.z.toFixed(3)]);
    for (const b of BONES) {
      const q = T.clone().multiply(P.r[o.mirror ? swap(b) : b]); if (o.mirror) { q.y = -q.y; q.z = -q.z; } if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w);
      for (const c of [q.x, q.y, q.z, q.w]) data[k++] = Math.round(c * 32767);
    }
    const up = (P.hips.y - bvh.floor) / hipsH - 1;
    data[k++] = 0; data[k++] = Math.round((up > 0 ? up * (o.lift ?? 1) : up) * 8192 - (o.drop || 0) * 8192); data[k++] = 0;
  }
  const travel = Math.hypot(dx, dz) / hipsH;
  clips[name] = { n, dur: +dur.toFixed(3), loop: o.loop ? 1 : 0, off, fps: +((n - 1) / dur).toFixed(4), mocap: o.file, travel: +travel.toFixed(3) };
  if (o.touch) clips[name].touch = o.touch.map(([t, h]) => [+((t - o.from) / speed).toFixed(3), o.mirror ? 1 - h : h]);
  if (o.path) clips[name].path = track;
  chunks.push(data); off += data.length;
  console.log(name.padEnd(12), o.file, `${dur.toFixed(2)}s`, 'n', n, 'travel', travel.toFixed(2), 'yaw change', ((yaw1 - yaw0) * 57.3).toFixed(0));
}
const all = new Int16Array(off); let w = 0; for (const c of chunks) { all.set(c, w); w += c.length; }
const header = { ...A, clips }; delete header.b64;
fs.writeFileSync(OUT, '/* Full-Court Peek 動作資料（由 tools/convert-mocap.mjs 產生，不要手改）\n   Motion capture: mocap.cs.cmu.edu, created with funding from NSF EIA-0196217. */\nwindow.FCP_ANIMS=' + JSON.stringify(header) + ';\nwindow.FCP_ANIMS.b64="' + Buffer.from(all.buffer).toString('base64') + '";\n');
console.log('wrote', OUT, Math.round(fs.statSync(OUT).size / 1024) + 'KB');
