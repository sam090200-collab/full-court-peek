// 把 fcp-anims.js 的動作資料套到任何人形骨架（Mixamo 命名或 Tripo/Unity 命名）上，產生 THREE.AnimationClip。
// 資料存的是「相對 T-pose 的世界空間旋轉差」，所以目標骨架的靜止姿勢是 A-pose 或骨頭軸向不同都沒關係。
import * as THREE from 'three';

const ALIAS = {
  Spine1: 'Chest', Spine2: 'UpperChest',
  LeftShoulder: 'Left_Shoulder', LeftArm: 'Left_UpperArm', LeftForeArm: 'Left_LowerArm', LeftHand: 'Left_Hand',
  RightShoulder: 'Right_Shoulder', RightArm: 'Right_UpperArm', RightForeArm: 'Right_LowerArm', RightHand: 'Right_Hand',
  LeftUpLeg: 'Left_UpperLeg', LeftLeg: 'Left_LowerLeg', LeftFoot: 'Left_Foot', LeftToeBase: 'Left_Toes',
  RightUpLeg: 'Right_UpperLeg', RightLeg: 'Right_LowerLeg', RightFoot: 'Right_Foot', RightToeBase: 'Right_Toes',
};
const CHILD = { Hips: 'Spine', Spine: 'Spine1', Spine1: 'Spine2', Spine2: 'Neck', Neck: 'Head',
  LeftShoulder: 'LeftArm', LeftArm: 'LeftForeArm', LeftForeArm: 'LeftHand', RightShoulder: 'RightArm', RightArm: 'RightForeArm', RightForeArm: 'RightHand',
  LeftUpLeg: 'LeftLeg', LeftLeg: 'LeftFoot', LeftFoot: 'LeftToeBase', RightUpLeg: 'RightLeg', RightLeg: 'RightFoot', RightFoot: 'RightToeBase' };
const INHERIT = { Head: 'Neck', LeftHand: 'LeftForeArm', RightHand: 'RightForeArm', LeftToeBase: 'LeftFoot', RightToeBase: 'RightFoot' };

let DATA = null;
function data() {
  if (DATA) return DATA;
  const A = window.FCP_ANIMS, bin = atob(A.b64), u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  DATA = { head: A, i16: new Int16Array(u8.buffer) };
  return DATA;
}

/** 找出骨架裡對應的骨頭。回傳 { Hips: Object3D, ... }（找不到的不放） */
export function findBones(root) {
  const byName = {}; root.traverse((o) => { if (o.name && !byName[o.name]) byName[o.name] = o; });
  const out = {};
  for (const b of data().head.bones) {
    const o = byName['mixamorig' + b] || byName['mixamorig:' + b] || byName[ALIAS[b]] || byName[b];
    if (o) out[b] = o;
  }
  return out;
}

/**
 * 對 root（剛載入、還沒被縮放旋轉的 gltf.scene）算出所有動作的 AnimationClip。
 * @returns {{clips: Object<string, THREE.AnimationClip>, bones: Object, hipsH: number, height: number}}
 */
export function retarget(root) {
  const { head, i16 } = data(), BN = head.bones, NB = BN.length, STRIDE = NB * 4 + 3;
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();   // 全部在 root 的座標裡算
  const rootQi = root.getWorldQuaternion(new THREE.Quaternion()).invert();
  const bones = findBones(root);
  const restQ = {}, restP = {};
  for (const b in bones) {
    restQ[b] = bones[b].getWorldQuaternion(new THREE.Quaternion()).premultiply(rootQi);
    restP[b] = bones[b].getWorldPosition(new THREE.Vector3()).applyMatrix4(inv);
  }
  // 每根骨頭的修正：把目標的靜止方向轉到來源 T-pose 的方向
  const C = {}, v = new THREE.Vector3(), s = new THREE.Vector3();
  for (const b of BN) {
    if (!bones[b]) continue;
    const c = CHILD[b];
    if (b === 'Hips') C[b] = new THREE.Quaternion();
    else if (c && bones[c] && head.restDir[b]) C[b] = new THREE.Quaternion().setFromUnitVectors(v.copy(restP[c]).sub(restP[b]).normalize(), s.fromArray(head.restDir[b]));
    else C[b] = (C[INHERIT[b]] || new THREE.Quaternion()).clone();
  }
  // 每根骨頭往上找到最近的「有對應的」祖先；中間沒對應的節點用靜止旋轉
  const idx = {}; BN.forEach((b, i) => { if (bones[b]) idx[bones[b].uuid] = i; });
  const link = BN.map((b) => {
    const o = bones[b]; if (!o) return null;
    const chain = new THREE.Quaternion(); let p = o.parent, mp = -1;
    while (p) {
      if (idx[p.uuid] != null) { mp = idx[p.uuid]; break; }
      if (p === root) break;
      chain.premultiply(p.quaternion); p = p.parent;
    }
    // 目標 = W_parent^-1 * W；W_parent = W(mp) * chain（mp<0 時 = chain，從 root 底下算起）
    const pre = C[b].clone().multiply(restQ[b]);   // C * W_rest
    return { o, mp, chain, pre };
  });
  const hips = bones.Hips;
  const footY = Math.min(restP.LeftToeBase ? restP.LeftToeBase.y : 0, restP.RightToeBase ? restP.RightToeBase.y : 0);
  const hipsH = restP.Hips.y - footY;
  const hp = link[0], hipsParentQi = hp.chain.clone().invert();
  const pScale = hips.parent.getWorldScale(new THREE.Vector3()).x / (root.getWorldScale(new THREE.Vector3()).x || 1);
  const hipsRest = hips.position.clone();

  const clips = {}, W = BN.map(() => new THREE.Quaternion()), q = new THREE.Quaternion(), pq = new THREE.Quaternion();
  for (const name in head.clips) {
    const cl = head.clips[name], n = cl.n, times = new Float32Array(n);
    const qv = BN.map((b, i) => (link[i] ? new Float32Array(n * 4) : null)), pv = new Float32Array(n * 3);
    for (let f = 0; f < n; f++) {
      times[f] = Math.min(cl.dur, f / (cl.fps || head.fps));
      const base = cl.off + f * STRIDE;
      for (let i = 0; i < NB; i++) {
        const L = link[i]; if (!L) continue;
        const k = base + i * 4;
        q.set(i16[k] / 32767, i16[k + 1] / 32767, i16[k + 2] / 32767, i16[k + 3] / 32767).normalize();
        W[i].copy(q).multiply(L.pre);
        if (L.mp >= 0) pq.copy(W[L.mp]).multiply(L.chain); else pq.copy(L.chain);
        q.copy(pq).invert().multiply(W[i]);
        // 相鄰影格取同一側，避免插值繞遠路
        const a = qv[i], o4 = f * 4;
        if (f > 0 && a[o4 - 4] * q.x + a[o4 - 3] * q.y + a[o4 - 2] * q.z + a[o4 - 1] * q.w < 0) { q.x = -q.x; q.y = -q.y; q.z = -q.z; q.w = -q.w; }
        a[o4] = q.x; a[o4 + 1] = q.y; a[o4 + 2] = q.z; a[o4 + 3] = q.w;
      }
      const k = base + NB * 4;
      v.set(i16[k] / 8192, i16[k + 1] / 8192, i16[k + 2] / 8192).multiplyScalar(hipsH / pScale).applyQuaternion(hipsParentQi).add(hipsRest);
      pv[f * 3] = v.x; pv[f * 3 + 1] = v.y; pv[f * 3 + 2] = v.z;
    }
    const tracks = [new THREE.VectorKeyframeTrack(hips.name + '.position', times, pv)];
    BN.forEach((b, i) => { if (link[i]) tracks.push(new THREE.QuaternionKeyframeTrack(link[i].o.name + '.quaternion', times, qv[i])); });
    const clip = new THREE.AnimationClip(name, cl.dur, tracks);
    clip.userData = { loop: !!cl.loop, travel: cl.travel || 0, touch: cl.touch || null, path: cl.path || null };
    clips[name] = clip;
  }
  const box = skinnedBounds(root, inv);
  return { clips, bones, hipsH, height: box.max.y - box.min.y, minY: box.min.y, box, restP, missing: BN.filter((b) => !bones[b]) };
}

/** 蒙皮模型在靜止姿勢下的實際範圍（Box3.setFromObject 對蒙皮模型不準），在 root 的座標裡 */
export function skinnedBounds(root, inv) {
  const box = new THREE.Box3(), v = new THREE.Vector3(), m = new THREE.Matrix4();
  const A = THREE.BufferAttribute.prototype, G = [A.getX, A.getY, A.getZ, A.getW];
  root.updateMatrixWorld(true);
  inv = inv || new THREE.Matrix4().copy(root.matrixWorld).invert();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    const step = Math.max(1, Math.floor(pos.count / 2000));
    for (let i = 0; i < pos.count; i += step) {
      v.fromBufferAttribute(pos, i);
      if (o.isSkinnedMesh && si) {
        // 只用權重最大的那根骨頭：world = bone.matrixWorld * boneInverse * bindMatrix * v
        let best = 0, bw = -1;
        for (let k = 0; k < 4; k++) { const w = G[k].call(sw, i); if (w > bw) { bw = w; best = G[k].call(si, i); } }
        const bone = o.skeleton.bones[best]; if (!bone) continue;
        m.multiplyMatrices(bone.matrixWorld, o.skeleton.boneInverses[best]).multiply(o.bindMatrix);
        v.applyMatrix4(m);
      } else v.applyMatrix4(o.matrixWorld);
      box.expandByPoint(v.applyMatrix4(inv));
    }
  });
  return box;
}
