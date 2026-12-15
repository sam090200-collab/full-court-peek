// Full-Court Peek：把 Mixamo 的 FBX 動作轉成遊戲用的精簡資料（fcp-anims.js）
// 用法：node convert.mjs <FBX 資料夾> <輸出 fcp-anims.js>
// 存的不是原始骨頭旋轉，而是「相對於 T-pose 的世界空間旋轉差」，遊戲載入時再套到任何心宅角色的骨架上。
import fs from 'fs';
import path from 'path';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';

const [, , SRC, OUT] = process.argv;
const FPS = 20;
export const BONES = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head',
  'LeftShoulder', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightShoulder', 'RightArm', 'RightForeArm', 'RightHand',
  'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase', 'RightUpLeg', 'RightLeg', 'RightFoot', 'RightToeBase'];
const CHILD = { Hips: 'Spine', Spine: 'Spine1', Spine1: 'Spine2', Spine2: 'Neck', Neck: 'Head',
  LeftShoulder: 'LeftArm', LeftArm: 'LeftForeArm', LeftForeArm: 'LeftHand', RightShoulder: 'RightArm', RightArm: 'RightForeArm', RightForeArm: 'RightHand',
  LeftUpLeg: 'LeftLeg', LeftLeg: 'LeftFoot', LeftFoot: 'LeftToeBase', RightUpLeg: 'RightLeg', RightLeg: 'RightFoot', RightFoot: 'RightToeBase' };
// name: [檔名, 是否循環, 是否把水平位移拿掉]
const CLIPS = {
  dribble: ['dribble', 1, 1], jog: ['jog_inplace', 1, 1], jump: ['jump', 0, 1], runjump: ['running_jump', 0, 1],
  throw2: ['throw_in_2hand', 0, 1], slideR: ['sidestep_right', 1, 1], slideL: ['sidestep_left', 1, 1], ready: ['ready_idle', 1, 1],
  cheer: ['cheer', 0, 1], clap: ['clap', 1, 1], defeated: ['defeated', 0, 1],
  direct: ['coach_directing', 1, 1], talk: ['coach_talking', 1, 1], argue: ['coach_arguing', 1, 1],
};

const loader = new FBXLoader();
const q = new THREE.Quaternion(), v = new THREE.Vector3(), v2 = new THREE.Vector3();
const header = { fps: FPS, bones: BONES, clips: {}, restDir: null, hipsH: null };
const chunks = []; let off = 0;

for (const [name, [file, loop, strip]] of Object.entries(CLIPS)) {
  const buf = fs.readFileSync(path.join(SRC, file + '.fbx'));
  const obj = loader.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '');
  const B = {}; obj.traverse((o) => { const m = /^mixamorig:?(.+)$/.exec(o.name); if (m) B[m[1]] = o; });
  obj.updateMatrixWorld(true);
  // T-pose（載入時的姿勢）
  const restQi = {}, restP = {};
  for (const b of BONES) { restQi[b] = B[b].getWorldQuaternion(new THREE.Quaternion()).invert(); restP[b] = B[b].getWorldPosition(new THREE.Vector3()); }
  const footY = Math.min(restP.LeftToeBase.y, restP.RightToeBase.y);
  const hipsH = restP.Hips.y - footY;
  if (!header.restDir) {
    header.restDir = {}; header.hipsH = +hipsH.toFixed(3);
    for (const b in CHILD) header.restDir[b] = v.copy(restP[CHILD[b]]).sub(restP[b]).normalize().toArray().map((x) => +x.toFixed(4));
    console.log('rest check: LeftArm dir', header.restDir.LeftArm, 'LeftUpLeg dir', header.restDir.LeftUpLeg, 'Spine dir', header.restDir.Spine, 'LeftArm x', restP.LeftArm.x.toFixed(1), 'toe z-heel z', (restP.LeftToeBase.z - restP.LeftFoot.z).toFixed(1), 'hipsH', hipsH.toFixed(1));
  }
  const clip = obj.animations[0];
  const mixer = new THREE.AnimationMixer(obj); mixer.clipAction(clip).play();
  const n = Math.max(2, Math.round(clip.duration * FPS) + 1);
  const data = new Int16Array(n * (BONES.length * 4 + 3));
  let k = 0, p0 = null;
  for (let i = 0; i < n; i++) {
    mixer.setTime(Math.min(clip.duration - 1e-4, i / FPS)); obj.updateMatrixWorld(true);
    for (const b of BONES) {
      B[b].getWorldQuaternion(q).multiply(restQi[b]);   // Dw = W_anim * W_rest^-1
      if (q.w < 0) { q.x = -q.x; q.y = -q.y; q.z = -q.z; q.w = -q.w; }
      data[k++] = Math.round(q.x * 32767); data[k++] = Math.round(q.y * 32767); data[k++] = Math.round(q.z * 32767); data[k++] = Math.round(q.w * 32767);
    }
    B.Hips.getWorldPosition(v);
    if (!p0) p0 = v.clone();
    let dx = (v.x - restP.Hips.x) / hipsH, dy = (v.y - restP.Hips.y) / hipsH, dz = (v.z - restP.Hips.z) / hipsH;
    if (strip) { dx = 0; dz = 0; }
    data[k++] = Math.round(dx * 8192); data[k++] = Math.round(dy * 8192); data[k++] = Math.round(dz * 8192);
  }
  header.clips[name] = { n, dur: +clip.duration.toFixed(3), loop, off };
  off += data.length; chunks.push(data);
  console.log(name.padEnd(9), 'dur', clip.duration.toFixed(2), 'frames', n, 'hips travel xz', (Math.hypot(v.x - p0.x, v.z - p0.z) / hipsH).toFixed(2));
}
const all = new Int16Array(off); let o = 0; for (const c of chunks) { all.set(c, o); o += c.length; }
const b64 = Buffer.from(all.buffer).toString('base64');
fs.writeFileSync(OUT, '/* Full-Court Peek 動作資料（由 tools/convert.mjs 產生，不要手改） */\nwindow.FCP_ANIMS=' + JSON.stringify(header) + ';\nwindow.FCP_ANIMS.b64="' + b64 + '";\n');
console.log('wrote', OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + 'KB');
