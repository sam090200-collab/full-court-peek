// 球場、球員、球，以及每一波攻守的演出。這裡不管規則和分數，只負責「演」。
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/loaders/GLTFLoader.js';
import * as SkeletonUtils from '../vendor/utils/SkeletonUtils.js';
import { retarget } from './retarget.js';
import { RoomEnvironment } from '../vendor/environments/RoomEnvironment.js';
import { BLOOM_LAYER, PostProcessing } from './postprocessing.js';

export const LANE_X = [-4.6, 0, 4.6];
export const HOOP = new THREE.Vector3(0, 3.0, -11.6);
const BALL_R = 0.23, TAU = Math.PI * 2;
const ease = (k) => (k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k));
const loader = new GLTFLoader();

/** 載入一個角色模型，並把所有動作套上去。之後用 Actor 複製出多個。 */
export async function loadProto(name) {
  // 直接雙擊 index.html 開的時候（file://）瀏覽器不准抓檔案，模型改從 assets/embedded.js 裡的 base64 讀
  const emb = window.FCP_GLB && window.FCP_GLB[name];
  let g;
  if (emb) {
    const bin = atob(emb), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    g = await new Promise((ok, no) => loader.parse(u8.buffer, '', ok, no));
  } else g = await loader.loadAsync('assets/' + name + '.glb');
  const R = retarget(g.scene);
  // 「球衣」要用靜止姿勢的高度來上色：算出 geometry 座標 → 身高 的那個平面
  let plane = new THREE.Vector4(0, 1, 0, 0);
  g.scene.traverse((o) => {
    if (o.isSkinnedMesh && plane.w === 0 && plane.y === 1) {
      const m = new THREE.Matrix4().multiplyMatrices(o.skeleton.bones[0].matrixWorld, o.skeleton.boneInverses[0]).multiply(o.bindMatrix), e = m.elements;
      plane = new THREE.Vector4(e[1], e[5], e[9], e[13] + 1e-6);
    }
  });
  // 球衣只染衣服：手掌和手指（Hand 以下的骨頭）不染。每個頂點算出「綁在手上的比重」存成 fcpHand
  const handB = new Set();
  for (const k of ['LeftHand', 'RightHand']) if (R.bones[k]) R.bones[k].traverse((b) => handB.add(b));
  g.scene.traverse((o) => {
    if (!o.isSkinnedMesh || o.geometry.attributes.fcpHand) return;
    const gi = o.geometry, si = gi.attributes.skinIndex, sw = gi.attributes.skinWeight, n = si.count, a = new Float32Array(n);
    const isH = o.skeleton.bones.map((b) => handB.has(b));
    for (let i = 0; i < n; i++) a[i] = (isH[si.getX(i)] ? sw.getX(i) : 0) + (isH[si.getY(i)] ? sw.getY(i) : 0) + (isH[si.getZ(i)] ? sw.getZ(i) : 0) + (isH[si.getW(i)] ? sw.getW(i) : 0);
    gi.setAttribute('fcpHand', new THREE.BufferAttribute(a, 1));
  });
  // Tripo 的材質帶金屬感，沒有環境貼圖時會整個變黑 → 一律改成不反光
  g.scene.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) if ('metalness' in m) { m.metalness = 0; m.roughness = 0.85; } });
  return { scene: g.scene, R, plane, tints: new Map() };
}

/**
 * 角色材質：在原本的貼圖上加「輪廓光」（邊緣一圈亮光，讓角色從背景跳出來）；
 * color 有給的話再把腰到脖子之間染成球衣顏色。同一個模型、同一個顏色只做一次。
 */
function look(proto, color) {
  const key = color ? color.getHexString() : 'none';
  if (proto.tints.has(key)) return proto.tints.get(key);
  const map = new Map(), y0 = proto.R.restP.Hips.y * 0.93, y1 = proto.R.restP.Neck ? proto.R.restP.Neck.y : proto.R.restP.Hips.y * 1.5;
  proto.scene.traverse((o) => {
    if (!o.isMesh) return;
    for (const src of [].concat(o.material)) {
      if (map.has(src)) continue;
      const m = src.clone();
      if (m.map) { m.map.anisotropy = 8; m.map.needsUpdate = true; }
      if ('metalness' in m) { m.metalness = 0; m.roughness = 0.72; m.envMapIntensity = 0.35; }
      m.onBeforeCompile = (sh) => {
        sh.uniforms.fcpRim = { value: new THREE.Color(0xcfe6ff) };
        let fs = 'uniform vec3 fcpRim;\n' + sh.fragmentShader;
        if (color) {
          sh.uniforms.fcpPlane = { value: proto.plane }; sh.uniforms.fcpBand = { value: new THREE.Vector2(y0, y1) }; sh.uniforms.fcpColor = { value: color };
          sh.vertexShader = 'uniform vec4 fcpPlane;attribute float fcpHand;varying float vFcpY;varying float vFcpH;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvFcpY=dot(fcpPlane.xyz,position)+fcpPlane.w;vFcpH=fcpHand;');
          fs = 'uniform vec2 fcpBand;uniform vec3 fcpColor;varying float vFcpY;varying float vFcpH;\n' + fs.replace('#include <map_fragment>',
            '#include <map_fragment>\nfloat fj=smoothstep(fcpBand.x-.004,fcpBand.x+.004,vFcpY)*(1.-smoothstep(fcpBand.y-.004,fcpBand.y+.004,vFcpY));vec3 fc=diffuseColor.rgb;float fsk=step(fc.b,fc.g)*step(fc.g,fc.r)*smoothstep(.07,.14,fc.r-fc.b)*smoothstep(.38,.5,fc.r)*(1.-smoothstep(.85,.95,(fc.g-fc.b)/max(fc.r-fc.b,.001)));fj*=(1.-smoothstep(.15,.5,vFcpH))*(1.-fsk);diffuseColor.rgb=mix(diffuseColor.rgb,fcpColor*(.75+.25*dot(diffuseColor.rgb,vec3(.33))),fj*.9);');
        }
        // 輪廓光：越接近側面（法線跟視線垂直）越亮
        sh.fragmentShader = fs.replace('#include <output_fragment>', 'float fr=1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);outgoingLight+=fcpRim*pow(fr,3.)*.42;\n#include <output_fragment>');
      };
      m.customProgramCacheKey = () => (color ? 'fcp-jersey' : 'fcp-char');
      map.set(src, m);
    }
  });
  proto.tints.set(key, map);
  return map;
}

/** 描邊：用同一個骨架再畫一次模型，往法線方向撐開一點、只畫背面＝一圈深色線（呼應心宅標誌的素描線） */
function outlineMat(thick) {
  const m = new THREE.MeshBasicMaterial({ color: 0x161b2e, side: THREE.BackSide });
  m.onBeforeCompile = (sh) => { sh.uniforms.fcpOl = { value: thick }; sh.vertexShader = 'uniform float fcpOl;\n' + sh.vertexShader.replace('#include <project_vertex>', 'transformed+=normalize(objectNormal)*fcpOl;\n#include <project_vertex>'); };
  m.customProgramCacheKey = () => 'fcp-ol' + thick.toFixed(5);
  return m;
}
const FINGERS = ['Index', 'Middle', 'Ring', 'Pinky'], SEG = { 1: 'Proximal', 2: 'Intermediate', 3: 'Distal' }, CURL = [0, 0.45, 0.62, 0.45];

const _cv = new THREE.Vector3(), _ax = new THREE.Vector3(), _ex = new THREE.Vector3();
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _q = new THREE.Quaternion(), _w = new THREE.Quaternion(), _p = new THREE.Quaternion(), _d = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
/** 把骨頭轉到讓「骨頭 → 子骨頭」指向 dir（世界座標）。w：跟原本動作混合的比例 */
export function aimBone(bone, child, dir, w = 1) {
  bone.getWorldPosition(_a); child.getWorldPosition(_b);
  _q.setFromUnitVectors(_b.sub(_a).normalize(), dir);
  bone.getWorldQuaternion(_w).premultiply(_q);
  bone.parent.getWorldQuaternion(_p).invert(); _p.multiply(_w);
  if (w >= 1) bone.quaternion.copy(_p); else bone.quaternion.slerp(_p, w);
  bone.updateMatrixWorld(true);
}
// 舉手（投籃、封阻）時兩隻手臂的方向（角色自己的座標：+Z 前、+X 左）
const ARMS_UP = [['LeftArm', 'LeftForeArm', 'LeftHand', new THREE.Vector3(0.22, 0.8, 0.55), new THREE.Vector3(-0.06, 0.92, 0.38)], ['RightArm', 'RightForeArm', 'RightHand', new THREE.Vector3(-0.22, 0.8, 0.55), new THREE.Vector3(0.06, 0.92, 0.38)]];

export class Actor {
  constructor(proto, { height = 1.75, color = null, ring = null, idle = 'ready' } = {}) {
    this.proto = proto;
    const model = SkeletonUtils.clone(proto.scene), s = height / proto.R.height;
    const map = look(proto, color);
    model.traverse((o) => { if (o.isMesh) { o.material = Array.isArray(o.material) ? o.material.map((m) => map.get(m) || m) : map.get(o.material) || o.material; o.frustumCulled = false; o.castShadow = true; } });
    const fit = new THREE.Group(); fit.scale.setScalar(s); fit.position.y = -proto.R.minY * s; fit.add(model);
    // 描邊：粗細固定約 1.4 公分（換算成模型自己的單位）
    fit.updateMatrixWorld(true); const ws = new THREE.Vector3(), skinned = []; model.traverse((o) => { if (o.isSkinnedMesh) skinned.push(o); });
    for (const o of skinned) { o.getWorldScale(ws); const ol = new THREE.SkinnedMesh(o.geometry, outlineMat(0.014 / (ws.x || 1))); ol.frustumCulled = false; ol.position.copy(o.position); ol.quaternion.copy(o.quaternion); ol.scale.copy(o.scale); o.parent.add(ol); ol.bind(o.skeleton, o.bindMatrix); }
    // 手指：動作資料沒有手指，維持靜止姿勢會整隻手僵直張開 → 每格讓手指自然微彎
    const byName = {}; model.traverse((o) => { if (o.name) byName[o.name] = o; });
    const fb = (side, f, i) => byName['mixamorig' + side + 'Hand' + f + i] || byName['mixamorig:' + side + 'Hand' + f + i] || byName[side + '_' + f + SEG[i]];
    this.hands = ['Left', 'Right'].map((side) => {
      const hand = model.getObjectByName(proto.R.bones[side + 'Hand'].name), ch = FINGERS.map((f) => [1, 2, 3].map((i) => fb(side, f, i)));
      if (!ch.every((c) => c.every(Boolean))) return null;
      for (const c of ch) for (const b of c) b.userData.rq = b.quaternion.clone();   // 手指的靜止姿勢（動作資料不會動手指，每格要從這裡重算，不然會越彎越多、一直抖）
      return { side, hand, ch };
    }).filter(Boolean);
    this.curl = 1;
    this.root = new THREE.Group(); this.root.add(fit);
    const blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.14, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.012; this.root.add(blob);
    if (ring) { const r = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.58, 28), new THREE.MeshBasicMaterial({ color: ring, transparent: true, opacity: 0.9, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.y = 0.016; this.root.add(r); }
    this.height = height; this.model = model;
    this.arms = ARMS_UP.map(([a, f, h, d1, d2]) => [model.getObjectByName(proto.R.bones[a].name), model.getObjectByName(proto.R.bones[f].name), model.getObjectByName(proto.R.bones[h].name), d1, d2]);
    this.armsK = 0; this.armsT = 0;   // 舉手的程度（目前／目標）
    this.passPose = null;
    this._passChest = new THREE.Vector3(); this._passTarget = new THREE.Vector3(); this._passReceiver = new THREE.Vector3();
    this._passForward = new THREE.Vector3(); this._passSide = new THREE.Vector3();
    this._passShoulder = new THREE.Vector3(); this._passElbow = new THREE.Vector3(); this._passWrist = new THREE.Vector3(); this._passReach = new THREE.Vector3();
    this._passAxis = new THREE.Vector3(); this._passBend = new THREE.Vector3(); this._passDown = new THREE.Vector3(0, -0.35, 0); this._passEnd = new THREE.Vector3(); this._passDir = new THREE.Vector3();
    this._passPalm = new THREE.Vector3(); this._passAcross = new THREE.Vector3(); this._passFinger = new THREE.Vector3();
    this._passQuaternion = new THREE.Quaternion(); this._passWorldQuaternion = new THREE.Quaternion(); this._passParentQuaternion = new THREE.Quaternion();
    this.mixer = new THREE.AnimationMixer(model);
    this.actions = {}; this.cur = null; this.curName = '';
    this.hand = model.getObjectByName(proto.R.bones.RightHand.name);
    this.pos = this.root.position; this.yaw = 0; this.tyaw = 0; this.mv = null; this.look = null;
    this.idle = idle; this.loco = 'jog';
    this.play(idle, { fade: 0 });
    this.mixer.update(Math.random() * 2);
  }
  /** 播動作。once：播一次停在最後一格；ts：速度 */
  play(name, { fade = 0.16, once = false, ts = 1, force = false } = {}) {
    if (this.curName === name && !once && !force) return;
    const clip = this.proto.R.clips[name]; if (!clip) return;
    const a = this.actions[name] || (this.actions[name] = this.mixer.clipAction(clip));
    a.reset(); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = once;
    a.setEffectiveTimeScale(ts).setEffectiveWeight(1);
    if (this.cur && this.cur !== a && fade > 0) { a.fadeIn(fade); this.cur.fadeOut(fade); } else if (this.cur && this.cur !== a) this.cur.stop();
    a.play(); this.cur = a; this.curName = name;
  }
  /** 在 dur 秒內移動到 (x,z)。face：移動時一直面向的點（不給就面向前進方向） */
  moveTo(x, z, dur, { face = null, loco = null, then = null } = {}) {
    this.mv = { x0: this.pos.x, z0: this.pos.z, x1: x, z1: z, t: 0, dur: Math.max(0.01, dur), face, then };
    if (Math.hypot(x - this.pos.x, z - this.pos.z) > 0.15) this.play(loco || this.loco, { ts: 1.15 });
  }
  faceTo(p) { this.look = p; }
  passBallPos(out) {
    this.root.updateMatrixWorld(true);
    this.arms[0][2].getWorldPosition(out); out.add(this.arms[1][2].getWorldPosition(this._passWrist)).multiplyScalar(0.5);
    out.addScaledVector(this._passForward.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)), 0.06); out.y += 0.025;
    return out;
  }
  setPassPose(target, kind, extension = 0) { this.passPose = { target, kind, extension, targetExtension: extension }; }
  setPassExtension(extension) { if (this.passPose) this.passPose.targetExtension = extension; }
  clearPassPose() { this.passPose = null; }
  applyPassPose() {
    const pose = this.passPose; if (!pose) return;
    const fwd = this._passForward.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const side = this._passSide.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    this.root.updateMatrixWorld(true);
    this.arms[0][0].getWorldPosition(this._passChest); this.arms[1][0].getWorldPosition(this._passReceiver);
    this._passChest.add(this._passReceiver).multiplyScalar(0.5); this._passChest.y -= 0.1;
    for (let i = 0; i < this.arms.length; i++) {
      if (pose.kind === 'reach' && i === 0) continue;
      const [arm, fore, hand] = this.arms[i], sign = i === 0 ? 1 : -1;
      if (pose.kind === 'pass') {
        this._passTarget.copy(this._passChest).addScaledVector(fwd, 0.12 + pose.extension * 0.34).addScaledVector(side, sign * 0.14);
      } else if (pose.kind === 'reach') this._passTarget.copy(pose.target);
      else this._passTarget.copy(this._passChest).addScaledVector(fwd, 0.2 + pose.extension * 0.1).addScaledVector(side, sign * 0.14);
      this.aimPassArm(arm, fore, hand, this._passTarget, side, sign);
      if (pose.kind !== 'reach') this.facePassPalm(this.hands.find((h) => h.side === (i === 0 ? 'Left' : 'Right')), fwd);
    }
  }
  aimPassArm(arm, fore, hand, target, side, sign) {
    const shoulder = this._passShoulder, elbow = this._passElbow, wrist = this._passWrist, reach = this._passReach;
    arm.getWorldPosition(shoulder); fore.getWorldPosition(elbow); hand.getWorldPosition(wrist);
    const upperLength = shoulder.distanceTo(elbow), foreLength = elbow.distanceTo(wrist);
    const axis = this._passAxis.subVectors(target, shoulder), distance = axis.length();
    if (upperLength < 1e-4 || foreLength < 1e-4 || distance < 1e-4) {
      this._passDir.subVectors(target, shoulder).normalize(); aimBone(arm, fore, this._passDir, 1);
      fore.getWorldPosition(elbow); this._passDir.subVectors(target, elbow).normalize(); aimBone(fore, hand, this._passDir, 1);
      return;
    }
    const d = THREE.MathUtils.clamp(distance, Math.abs(upperLength - foreLength) + 1e-4, upperLength + foreLength - 1e-4);
    axis.normalize(); reach.copy(shoulder).addScaledVector(axis, d);
    const along = (upperLength * upperLength - foreLength * foreLength + d * d) / (2 * d);
    const bend = this._passBend.copy(side).multiplyScalar(sign).add(this._passDown);
    bend.addScaledVector(axis, -bend.dot(axis));
    if (bend.lengthSq() < 1e-6) bend.copy(side).addScaledVector(axis, -side.dot(axis));
    bend.normalize();
    const height = Math.sqrt(Math.max(0, upperLength * upperLength - along * along));
    const elbowTarget = this._passEnd.copy(shoulder).addScaledVector(axis, along).addScaledVector(bend, height);
    this._passDir.subVectors(elbowTarget, shoulder).normalize(); aimBone(arm, fore, this._passDir, 1);
    fore.getWorldPosition(elbow); this._passDir.subVectors(reach, elbow).normalize(); aimBone(fore, hand, this._passDir, 1);
  }
  facePassPalm(hand, forward) {
    if (!hand) return;
    const dir = this._passFinger, across = this._passAcross, palm = this._passPalm;
    hand.ch[1][0].getWorldPosition(dir); dir.sub(hand.hand.getWorldPosition(this._passWrist)).normalize();
    hand.ch[3][0].getWorldPosition(across); across.sub(hand.ch[0][0].getWorldPosition(this._passShoulder)).normalize();
    if (hand.side === 'Right') palm.crossVectors(across, dir); else palm.crossVectors(dir, across);
    if (palm.lengthSq() < 1e-6) return;
    this._passQuaternion.setFromUnitVectors(palm.normalize(), forward);
    hand.hand.getWorldQuaternion(this._passWorldQuaternion).premultiply(this._passQuaternion);
    hand.hand.parent.getWorldQuaternion(this._passParentQuaternion).invert();
    hand.hand.quaternion.copy(this._passParentQuaternion.multiply(this._passWorldQuaternion)); hand.hand.updateMatrixWorld(true);
  }
  update(dt) {
    if (this.mv) {
      const m = this.mv; m.t += dt; const k = ease(m.t / m.dur);
      this.pos.x = m.x0 + (m.x1 - m.x0) * k; this.pos.z = m.z0 + (m.z1 - m.z0) * k;
      const target = this.passPose && this.passPose.target, face = target && target.pos ? target.pos : target;
      if (face) this.tyaw = Math.atan2(face.x - this.pos.x, face.z - this.pos.z);
      else if (m.face) this.tyaw = Math.atan2(m.face.x - this.pos.x, m.face.z - this.pos.z);
      else if (Math.hypot(m.x1 - m.x0, m.z1 - m.z0) > 0.15) this.tyaw = Math.atan2(m.x1 - m.x0, m.z1 - m.z0);
      if (m.t >= m.dur) { this.mv = null; if (m.then) m.then(); else if (this.curName === this.loco) this.play(this.idle); }
    } else if (this.look) this.tyaw = Math.atan2(this.look.x - this.pos.x, this.look.z - this.pos.z);
    let d = this.tyaw - this.yaw; d = ((d + Math.PI) % TAU + TAU) % TAU - Math.PI;
    this.yaw += d * Math.min(1, dt * 10); this.root.rotation.y = this.yaw;
    this.mixer.update(dt);
    this.armsK += (this.armsT - this.armsK) * Math.min(1, dt * 12);
    if (this.armsK > 0.02) {
      this.root.updateMatrixWorld(true);
      for (const [a, f, h, d1, d2] of this.arms) { aimBone(a, f, _d.copy(d1).normalize().applyAxisAngle(UP, this.yaw), this.armsK); aimBone(f, h, _d.copy(d2).normalize().applyAxisAngle(UP, this.yaw), this.armsK); }
    }
    if (this.passPose) { const p = this.passPose; p.extension += (p.targetExtension - p.extension) * Math.min(1, dt * 32); this.applyPassPose(); }
    this.curlFingers(this.curl * (1 - 0.65 * this.armsK));   // 舉手（投籃、封阻）時手掌張開一點
  }
  curlFingers(amt) {
    if (!this.hands.length) return;
    for (const H of this.hands) for (const c of H.ch) for (const b of c) b.quaternion.copy(b.userData.rq);
    if (amt <= 0.01) return;
    this.root.updateMatrixWorld(true);
    const P = _a, across = _b, dir = _d, palm = _cv, axis = _ax;
    for (const H of this.hands) {
      H.hand.getWorldPosition(P); H.ch[1][0].getWorldPosition(dir).sub(P).normalize();          // 手掌 → 中指根部
      H.ch[3][0].getWorldPosition(across); H.ch[0][0].getWorldPosition(_ex); across.sub(_ex).normalize();   // 食指根部 → 小指根部
      if (H.side === 'Right') palm.crossVectors(across, dir); else palm.crossVectors(dir, across);      // 掌心朝向
      axis.crossVectors(dir, palm).normalize();                                                         // 往掌心彎的旋轉軸
      for (const c of H.ch) for (let i = 0; i < 3; i++) {
        const b = c[i]; _q.setFromAxisAngle(axis, CURL[i + 1] * amt);
        b.getWorldQuaternion(_w).premultiply(_q); b.parent.getWorldQuaternion(_p).invert(); b.quaternion.copy(_p.multiply(_w)); b.updateMatrixWorld(true);
      }
    }
  }
  /** 橫移到 (x,z)，一直面向 face：依方向用左／右滑步 */
  slideTo(x, z, dur, face) {
    const fx = face.x - this.pos.x, fz = face.z - this.pos.z, fl = Math.hypot(fx, fz) || 1, mx = x - this.pos.x, mz = z - this.pos.z, ml = Math.hypot(mx, mz) || 1;
    const left = (mx * fz - mz * fx) / (fl * ml);   // >0 往自己的左邊
    this.moveTo(x, z, dur, { face, loco: Math.abs(left) < 0.45 ? 'jog' : left > 0 ? 'slideL' : 'slideR', then: () => this.play(this.idle) });
  }
  handPos(out) { this.hand.getWorldPosition(out); return out; }
}

export class Ball {
  constructor(scene) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 64; const x = c.getContext('2d');
    x.fillStyle = '#e8792b'; x.fillRect(0, 0, 128, 64); x.strokeStyle = '#3a1c08'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(0, 32); x.lineTo(128, 32); x.moveTo(32, 0); x.lineTo(32, 64); x.moveTo(96, 0); x.lineTo(96, 64); x.stroke();
    x.beginPath(); x.ellipse(64, 32, 18, 32, 0, 0, TAU); x.stroke();
    const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 20, 14), new THREE.MeshLambertMaterial({ map: tex }));
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.3, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = 0.014;
    scene.add(this.mesh, this.blob);
    this.pos = this.mesh.position; this.pos.set(0, BALL_R, -5);
    this.mode = 'free'; this.vel = new THREE.Vector3(); this.owner = null; this.dribble = false; this.ph = 0; this.onBounce = null;
    this._v = new THREE.Vector3();
  }
  hold(actor, dribble) { this.mode = 'held'; this.owner = actor; this.dribble = dribble; }
  gather(actor, dur) { this.mode = 'gather'; this.owner = actor; this.dribble = false; this.f = { p0: this.pos.clone(), t: 0, dur }; }
  /** 飛到 to（Vector3 或回傳 Vector3 的函式），dur 秒，arc 是弧線高度 */
  fly(to, dur, arc, then) { this.mode = 'fly'; this.f = { p0: this.pos.clone(), to, t: 0, dur, arc, then }; this.owner = null; }
  free(vx, vy, vz) { this.mode = 'free'; this.owner = null; this.vel.set(vx, vy, vz); }
  update(dt) {
    const p = this.pos;
    if (this.mode === 'gather') {
      const f = this.f; f.t += dt; const k = Math.min(1, f.t / f.dur), eased = k * k * (3 - 2 * k);
      p.lerpVectors(f.p0, this.owner.passBallPos(this._v), eased);
      if (k >= 1) { this.mode = 'held'; this.f = null; }
    } else if (this.mode === 'held') {
      const a = this.owner, h = a.handPos(this._v), fx = Math.sin(a.yaw), fz = Math.cos(a.yaw);
      if (!this.dribble && a.passPose && (a.passPose.kind === 'pass' || a.passPose.kind === 'receive')) p.copy(a.passBallPos(this._v));
      else if (this.dribble) {
        const prev = Math.cos(this.ph); this.ph += dt * 7.2; const c = Math.cos(this.ph);
        if (prev * c < 0 && this.onBounce) this.onBounce();
        const top = Math.max(BALL_R + 0.25, h.y - 0.05);
        p.set(h.x + fx * 0.22, BALL_R + (top - BALL_R) * (1 - Math.abs(c)), h.z + fz * 0.22);
      } else p.set(h.x + fx * 0.12, h.y + 0.06, h.z + fz * 0.12);
    } else if (this.mode === 'fly') {
      const f = this.f; f.t += dt; const k = Math.min(1, f.t / f.dur), to = typeof f.to === 'function' ? f.to() : f.to;
      p.lerpVectors(f.p0, to, k); p.y += Math.sin(k * Math.PI) * f.arc;
      if (k >= 1) { this.mode = 'free'; this.vel.set(0, 0, 0); if (f.then) f.then(); }
    } else {
      this.vel.y -= 16 * dt; p.addScaledVector(this.vel, dt);
      if (p.y < BALL_R) { p.y = BALL_R; if (Math.abs(this.vel.y) > 1.2 && this.onBounce) this.onBounce(); this.vel.y = Math.abs(this.vel.y) * 0.55; this.vel.x *= 0.8; this.vel.z *= 0.8; if (this.vel.y < 0.6) this.vel.y = 0; }
      if (Math.abs(p.x) > 9.5) { p.x = Math.sign(p.x) * 9.5; this.vel.x *= -0.4; }
      if (p.z > 4 || p.z < -13.5) { p.z = THREE.MathUtils.clamp(p.z, -13.5, 4); this.vel.z *= -0.4; }
    }
    this.mesh.rotation.x += dt * 6; this.blob.position.x = p.x; this.blob.position.z = p.z;
    this.blob.scale.setScalar(Math.max(0.4, 1 - p.y * 0.18));
  }
}

// ---------- 球場和觀眾：手繪水彩風（跟心宅角色的畫風、心宅標誌的素描線一致） ----------
// 顏色照心宅 CIS：紙白、墨黑、霧天藍、窗燈黃、心宅桃紅
const INK = '#2b2730', PAPER = '#faf8f3', MIST = '#c1cfd0';
function rng(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
/** 畫一條會微微抖動的線，重複兩次，像鉛筆打稿（線頭會超出一點點） */
function sketchLine(x, pts, R, w, color, passes = 2) {
  x.strokeStyle = color; x.lineCap = 'round'; x.lineJoin = 'round';
  for (let p = 0; p < passes; p++) {
    x.lineWidth = w * (p ? 0.55 : 1); x.globalAlpha = p ? 0.55 : 0.9; x.beginPath();
    pts.forEach(([px, py], k) => { const jx = (R() - 0.5) * w * 0.9, jy = (R() - 0.5) * w * 0.9; if (k) x.lineTo(px + jx, py + jy); else x.moveTo(px + jx, py + jy); });
    x.stroke();
  }
  x.globalAlpha = 1;
}
function arcPts(cx, cy, r, a0, a1, n = 40) { const out = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return out; }
/** 水彩的色塊：很淡的圓斑疊在一起 */
function wash(x, R, w, h, colors, n, rmin, rmax, alpha) {
  for (let i = 0; i < n; i++) {
    const cx = R() * w, cy = R() * h, r = rmin + R() * (rmax - rmin), g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, colors[i % colors.length]); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.globalAlpha = alpha; x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  x.globalAlpha = 1;
}
function paperGrain(x, R, w, h, n, a) { for (let i = 0; i < n; i++) { x.fillStyle = R() < 0.5 ? `rgba(60,40,20,${a})` : `rgba(255,255,255,${a * 1.4})`; x.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2); } }

function courtTexture() {
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), R = rng(11);
  const X = (wx) => (wx + 8) / 16 * S, Z = (wz) => (wz + 14) / 16 * S, U = S / 16;
  // 界外：霧天藍的紙
  x.fillStyle = MIST; x.fillRect(0, 0, S, S); wash(x, R, S, S, ['#d5e0e0', '#aebfc2', '#e8eeec'], 40, 60, 200, 0.5);
  // 木地板：暖色水彩，一條條木紋用淡淡的筆觸
  const fx0 = X(-7), fz0 = Z(-13), fw = 14 * U, fh = 16 * U;
  x.fillStyle = '#e9bf8c'; x.fillRect(fx0, fz0, fw, fh);
  x.save(); x.beginPath(); x.rect(fx0, fz0, fw, fh); x.clip();
  wash(x, R, S, S, ['#f2d2a6', '#dca874', '#efc995', '#d49a62'], 90, 40, 160, 0.35);
  for (let px = fx0; px < fx0 + fw; px += U * 0.45) { x.globalAlpha = 0.18; x.fillStyle = R() < 0.5 ? '#b77b45' : '#fbe3c0'; x.fillRect(px, fz0, 1.5, fh); }
  x.globalAlpha = 1;
  // 禁區：心宅桃紅的水彩
  x.fillStyle = '#ec9a9a'; x.fillRect(X(-2.45), Z(-13), 4.9 * U, 5.8 * U); wash(x, R, S, S, ['#f4b6b0', '#e38686'], 0, 30, 60, 0.4);
  x.save(); x.beginPath(); x.rect(X(-2.45), Z(-13), 4.9 * U, 5.8 * U); x.clip(); wash(x, R, S, S, ['#f6c2bc', '#de7f7f', '#f1a8a4'], 60, 20, 70, 0.45); x.restore();
  // 中圈：窗燈黃
  x.fillStyle = 'rgba(255,214,120,.55)'; x.beginPath(); x.arc(X(0), Z(2), 1.8 * U, Math.PI, Math.PI * 2); x.fill();
  paperGrain(x, R, S, S, 9000, 0.05);
  x.restore();
  // 白線＋墨線：先畫粗的白色，再畫細的墨色打稿線（線頭超出一點，像心宅標誌）
  const L = (pts) => { sketchLine(x, pts, R, 9, PAPER, 1); sketchLine(x, pts, R, 3.2, INK, 2); };
  const ext = 10;
  L([[X(-7) - ext, Z(-13)], [X(7) + ext, Z(-13)]]); L([[X(-7), Z(-13) - ext], [X(-7), Z(2) + ext]]); L([[X(7), Z(-13) - ext], [X(7), Z(2) + ext]]);
  L([[X(-2.45), Z(-13)], [X(-2.45), Z(-7.2) + ext]]); L([[X(2.45), Z(-13)], [X(2.45), Z(-7.2) + ext]]); L([[X(-2.45) - ext, Z(-7.2)], [X(2.45) + ext, Z(-7.2)]]);
  L(arcPts(X(0), Z(-7.2), 1.8 * U, 0, Math.PI));
  L([[X(-6.6), Z(-13)], [X(-6.6), Z(-10.2)]].concat(arcPts(X(0), Z(-11.6), 6.75 * U, Math.PI - 0.21, 0.21, 60)).concat([[X(6.6), Z(-10.2)], [X(6.6), Z(-13)]]));
  L(arcPts(X(0), Z(2), 1.8 * U, Math.PI, Math.PI * 2));
  // 場中央的字：用墨色手寫感
  x.save(); x.translate(X(0), Z(-2.4)); x.rotate(-0.02); x.globalAlpha = 0.22; x.fillStyle = INK; x.font = '900 78px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText('FULL-COURT PEEK', 0, 0); x.restore();
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
}

const FAN_SKIN = ['#f7d7bf', '#efc4a2', '#e2ad86', '#f9e1cf', '#d79b74'], FAN_HAIR = ['#2b2730', '#5a3b2a', '#8a5a3b', '#d9b26a', '#c1cfd0', '#e98ea0', '#3b4a6b'];
const FAN_TOP = ['#ff6a3d', '#19b5fe', '#faf8f3', '#ffd678', '#ec9a9a', '#9fd4c8', '#b9a3e3', '#19b5fe', '#ff6a3d'];
const FAN_VARIANTS = 12, FAN_CELL = 128, SIGN_CELL_W = 256, SIGN_CELL_H = 128;
const SIGN_TEXT = ['GO HOME!', 'PEEK!', 'D-FENSE', '♥', 'SPLASH!', "LET'S GO", 'MVP', 'OPEN!', '★★★'];
const CROWD_MAP_FRAGMENT = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vCrowdUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`;

/** 透明的雙姿勢 Q 版粉絲圖集，沿用原來的衣色、臉、腮紅和墨線。 */
function fanAtlas() {
  const c = document.createElement('canvas'); c.width = FAN_VARIANTS * FAN_CELL; c.height = FAN_CELL * 2;
  const x = c.getContext('2d'), R = rng(37), teams = [];
  for (let i = 0; i < FAN_VARIANTS; i++) {
    const ox = i * FAN_CELL, top = FAN_TOP[Math.floor(R() * FAN_TOP.length)], skin = FAN_SKIN[Math.floor(R() * FAN_SKIN.length)], hair = FAN_HAIR[Math.floor(R() * FAN_HAIR.length)];
    const bun = R() < 0.35, bunSide = R() < 0.5 ? -1 : 1, blush = R() < 0.5;
    teams.push(top === '#19b5fe' ? 0 : top === '#ff6a3d' ? 1 : 2);
    for (let pose = 0; pose < 2; pose++) {
      const oy = pose * FAN_CELL, hr = 22, headY = oy + 42, bodyY = oy + 83;
      x.save(); x.globalAlpha = 1;
      x.fillStyle = top; x.beginPath(); x.ellipse(ox + 64, bodyY, 24, 23, 0, 0, TAU); x.fill();
      x.strokeStyle = top; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath();
      if (pose) {
        x.moveTo(ox + 48, oy + 70); x.lineTo(ox + 31, oy + 28); x.moveTo(ox + 80, oy + 70); x.lineTo(ox + 97, oy + 28);
      } else {
        x.moveTo(ox + 48, oy + 72); x.lineTo(ox + 36, oy + 56); x.moveTo(ox + 80, oy + 72); x.lineTo(ox + 92, oy + 56);
      }
      x.stroke();
      x.fillStyle = skin; x.beginPath(); x.arc(ox + 64, headY, hr, 0, TAU); x.fill();
      x.fillStyle = hair; x.beginPath(); x.arc(ox + 64, headY - hr * 0.15, hr * 1.04, Math.PI * 1.02, Math.PI * 1.98); x.fill();
      if (bun) { x.beginPath(); x.arc(ox + 64 + bunSide * hr * 0.85, headY - hr * 0.6, hr * 0.38, 0, TAU); x.fill(); }
      x.strokeStyle = INK; x.lineWidth = 2.2; x.beginPath(); x.arc(ox + 64, headY, hr, 0, TAU); x.stroke();
      x.fillStyle = INK; x.beginPath(); x.arc(ox + 56, headY + 2, 2.3, 0, TAU); x.arc(ox + 72, headY + 2, 2.3, 0, TAU); x.fill();
      if (blush) { x.fillStyle = 'rgba(236,120,130,.55)'; x.beginPath(); x.arc(ox + 52, headY + 8, 3.2, 0, TAU); x.arc(ox + 76, headY + 8, 3.2, 0, TAU); x.fill(); }
      x.restore();
    }
  }
  x.globalCompositeOperation = 'source-atop';
  wash(x, R, c.width, c.height, ['#fff0d6', '#d6c3a9', '#bed3d1'], 42, 8, 24, 0.1);
  paperGrain(x, R, c.width, c.height, 1800, 0.045);
  x.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return { texture: t, teams };
}

/** 九款獨立的手繪加油牌，同樣放進一張透明圖集。 */
function signAtlas() {
  const c = document.createElement('canvas'); c.width = SIGN_CELL_W * 3; c.height = SIGN_CELL_H * 3;
  const x = c.getContext('2d'), R = rng(89);
  for (let i = 0; i < SIGN_TEXT.length; i++) {
    const ox = i % 3 * SIGN_CELL_W, oy = Math.floor(i / 3) * SIGN_CELL_H, w = 220;
    x.save(); x.translate(ox + SIGN_CELL_W / 2, oy + SIGN_CELL_H / 2); x.rotate((R() - 0.5) * 0.08);
    x.fillStyle = PAPER; x.fillRect(-w / 2, -42, w, 84);
    sketchLine(x, [[-w / 2 - 4, -42], [w / 2 + 4, -42], [w / 2, 42], [-w / 2, 42], [-w / 2, -46]], R, 4.4, INK, 2);
    x.fillStyle = i % 2 ? '#19b5fe' : '#e86a6a'; x.font = '900 40px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(SIGN_TEXT[i], 0, 3);
    x.restore();
  }
  x.globalCompositeOperation = 'source-atop';
  wash(x, R, c.width, c.height, ['#fff4dd', '#e4d1b3', '#faf8f3'], 55, 10, 42, 0.12);
  paperGrain(x, R, c.width, c.height, 1200, 0.045);
  x.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t;
}

/** 靜態看台底圖與確定性的粉絲／牌子配置；動態前景另以 InstancedMesh 繪製。 */
function crowdTexture() {
  const W = 2048, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), R = rng(7), fans = [], signs = [];
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a4660'); g.addColorStop(0.5, '#5b6a84'); g.addColorStop(1, '#7d8ba0'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  wash(x, R, W, H, ['#8796ad', '#46536d', '#9aa7b8'], 60, 60, 220, 0.35);
  const fan = fanAtlas();
  for (let row = 0; row < 6; row++) {
    const y = 120 + row * 66, sc = 0.72 + row * 0.07, step = 46 * sc;
    x.fillStyle = `rgba(30,36,52,${0.25 + row * 0.05})`; x.fillRect(0, y + 34 * sc, W, 14 * sc);
    for (let px = (row % 2) * step * 0.5 + R() * 10; px < W + 40; px += step * (0.9 + R() * 0.35)) {
      if (R() < 0.08) continue;
      const hy = y + (R() - 0.5) * 6, variant = Math.floor(R() * FAN_VARIANTS), raised = R() < 0.18;
      R(); R(); if (R() < 0.35) R(); R(); R(); R(); if (R() < 0.5) R();
      fans.push({ x: px, y: hy + 10.5 * sc, scale: sc, row, variant, team: fan.teams[variant], raised, phase: R() * TAU, speed: 0.65 + R() * 0.8 });
    }
  }
  for (let i = 0; i < SIGN_TEXT.length; i++) {
    const px = 120 + i * 220 + R() * 60, py = 150 + R() * 230, w = 80 + R() * 40, tilt = (R() - 0.5) * 0.3;
    signs.push({ x: px, y: py, width: w, tilt, variant: i, phase: R() * TAU, speed: 0.75 + R() * 0.75 });
  }
  paperGrain(x, R, W, H, 14000, 0.06);
  const texture = new THREE.CanvasTexture(c); texture.encoding = THREE.sRGBEncoding; texture.anisotropy = 4;
  return { texture, fanTexture: fan.texture, signTexture: signAtlas(), fans, signs, width: W, height: H };
}

export function crowdMaterial(map, uniforms, kind) {
  const isFan = kind === 'fan', cols = isFan ? FAN_VARIANTS : 3;
  const material = new THREE.MeshBasicMaterial({ map, color: 0xd8dde6, transparent: true, alphaTest: 0.025, depthWrite: true, side: THREE.DoubleSide });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { crowdTime: uniforms.time, crowdIdle: uniforms.idle, crowdTeam: uniforms.team, crowdCheer: uniforms.cheer, crowdStrength: uniforms.strength });
    shader.vertexShader = `attribute float crowdVariant;attribute float crowdPhase;attribute float crowdSpeed;attribute float crowdTeamId;attribute float crowdAlpha;attribute float crowdRaised;uniform float crowdTime;uniform float crowdIdle;uniform float crowdTeam;uniform float crowdCheer;uniform float crowdStrength;varying vec2 vCrowdUv;varying float vCrowdAlpha;\n` + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float crowdPhaseNow = crowdPhase + crowdTime * crowdSpeed;
      float crowdMatch = 1.0 - step(0.5, abs(crowdTeamId - crowdTeam));
      float crowdReaction = crowdCheer * crowdStrength;
      float crowdPose = crowdRaised;
      ${isFan ? `
      float crowdJump = sin(crowdTime * (5.2 + crowdSpeed) + crowdPhase) * crowdIdle * 0.012 + abs(sin(crowdTime * (5.2 + crowdSpeed) + crowdPhase)) * crowdReaction * (0.012 + crowdMatch * 0.075);
      transformed.y += crowdJump;
      transformed.x += sin(crowdPhaseNow * 0.72) * crowdIdle * 0.014 + sin(crowdPhaseNow) * crowdReaction * 0.012;
      crowdPose = max(crowdPose, crowdMatch * step(0.02, crowdCheer));
      ` : `
      float crowdWave = sin(crowdPhaseNow) * (crowdIdle * 0.025 + crowdReaction * 0.18);
      float crowdCos = cos(crowdWave), crowdSin = sin(crowdWave);
      transformed.xy = mat2(crowdCos, -crowdSin, crowdSin, crowdCos) * transformed.xy;
      transformed.y += sin(crowdPhaseNow * 0.8) * (crowdIdle * 0.008 + crowdReaction * 0.045);
      `}
      vCrowdAlpha = crowdAlpha;
      ${isFan ? `vCrowdUv = vec2((crowdVariant + mix(0.025, 0.975, uv.x)) / ${cols.toFixed(1)}, mix(0.52, 0.02, crowdPose) + mix(0.02, 0.46, uv.y));` : `float crowdCol = mod(crowdVariant, 3.0), crowdRow = floor(crowdVariant / 3.0); vCrowdUv = vec2((crowdCol + mix(0.025, 0.975, uv.x)) / 3.0, (2.0 - crowdRow + mix(0.025, 0.975, uv.y)) / 3.0);`}`);
    shader.fragmentShader = 'varying vec2 vCrowdUv;varying float vCrowdAlpha;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', CROWD_MAP_FRAGMENT);
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a *= vCrowdAlpha;');
  };
  material.customProgramCacheKey = () => `fcp-crowd-${kind}-${cols}`;
  return material;
}

export function crowdInstances(assets, uniforms, walls) {
  const fanCount = assets.fans.length * walls.length, signCount = assets.signs.length * walls.length;
  const fanGeo = new THREE.PlaneGeometry(1, 1), signGeo = new THREE.PlaneGeometry(1, 0.5);
  const setAttributes = (geometry, data) => { for (const [name, values] of Object.entries(data)) geometry.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(values), 1)); };
  const fanData = { crowdVariant: [], crowdPhase: [], crowdSpeed: [], crowdTeamId: [], crowdAlpha: [], crowdRaised: [] };
  const signData = { crowdVariant: [], crowdPhase: [], crowdSpeed: [], crowdTeamId: [], crowdAlpha: [], crowdRaised: [] };
  for (let i = 0; i < fanCount; i++) {
    const f = assets.fans[i % assets.fans.length];
    fanData.crowdVariant.push(f.variant); fanData.crowdPhase.push(f.phase); fanData.crowdSpeed.push(f.speed); fanData.crowdTeamId.push(f.team); fanData.crowdAlpha.push(0.6 + f.row * 0.07); fanData.crowdRaised.push(f.raised ? 1 : 0);
  }
  for (let i = 0; i < signCount; i++) {
    const s = assets.signs[i % assets.signs.length];
    signData.crowdVariant.push(s.variant); signData.crowdPhase.push(s.phase); signData.crowdSpeed.push(s.speed); signData.crowdTeamId.push(2); signData.crowdAlpha.push(1); signData.crowdRaised.push(0);
  }
  setAttributes(fanGeo, fanData); setAttributes(signGeo, signData);
  const fanMesh = new THREE.InstancedMesh(fanGeo, crowdMaterial(assets.fanTexture, uniforms, 'fan'), fanCount);
  const signMesh = new THREE.InstancedMesh(signGeo, crowdMaterial(assets.signTexture, uniforms, 'sign'), signCount);
  const position = new THREE.Vector3(), scale = new THREE.Vector3(), rotation = new THREE.Quaternion(), matrix = new THREE.Matrix4(), localTilt = new THREE.Quaternion(), yAxis = new THREE.Vector3(0, 1, 0), zAxis = new THREE.Vector3(0, 0, 1);
  let index = 0;
  for (const wall of walls) {
    const q = rotation.setFromAxisAngle(yAxis, wall.ry), fanY = 9 / assets.height;
    for (const f of assets.fans) {
      position.set((f.x / assets.width - 0.5) * wall.w, 4.5 - f.y * fanY, 0.045).applyAxisAngle(yAxis, wall.ry).add(new THREE.Vector3(wall.x, 4.2, wall.z));
      scale.set(1.55 * f.scale, 1.55 * f.scale, 1);
      matrix.compose(position, q, scale); fanMesh.setMatrixAt(index++, matrix);
    }
  }
  fanMesh.instanceMatrix.needsUpdate = true; fanMesh.frustumCulled = false;
  index = 0;
  for (const wall of walls) {
    const q = rotation.setFromAxisAngle(yAxis, wall.ry), signX = wall.w / assets.width, signY = 9 / assets.height;
    for (const s of assets.signs) {
      position.set((s.x / assets.width - 0.5) * wall.w, 4.5 - s.y * signY, 0.085).applyAxisAngle(yAxis, wall.ry).add(new THREE.Vector3(wall.x, 4.2, wall.z));
      localTilt.setFromAxisAngle(zAxis, s.tilt); const tilted = q.clone().multiply(localTilt);
      scale.set(s.width * signX, 2 * 44 * signY, 1);
      matrix.compose(position, tilted, scale); signMesh.setMatrixAt(index++, matrix);
    }
  }
  signMesh.instanceMatrix.needsUpdate = true; signMesh.frustumCulled = false;
  return { fans: fanMesh, signs: signMesh };
}

export class World {
  constructor(canvas, quality = 'high') {
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.NoToneMapping; r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    const sc = this.scene = new THREE.Scene(); sc.background = new THREE.Color(0x2f3a52); sc.fog = new THREE.Fog(0x2f3a52, 30, 60);
    // 環境光：用一個虛擬的室內當反射來源，角色的明暗會比較柔和、有立體感
    const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    sc.add(new THREE.HemisphereLight(0xffffff, 0x54483c, 0.75));
    const d = new THREE.DirectionalLight(0xfff2dd, 1.0); d.position.set(-5, 14, 4); d.target.position.set(0, 0, -6); sc.add(d, d.target);
    d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0004; d.shadow.normalBias = 0.03;
    Object.assign(d.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 2, far: 40 }); d.shadow.camera.updateProjectionMatrix();
    const back = new THREE.DirectionalLight(0x9fc4ff, 0.55); back.position.set(3, 7, -16); sc.add(back);   // 背光：從籃框那邊打過來，勾出角色輪廓
    this.cam = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
    this.cam.layers.enable(BLOOM_LAYER);
    this.camBase = { pos: new THREE.Vector3(0.4, 6.4, 6.0), at: new THREE.Vector3(0.9, 1.3, -7.6), fov: 46 };
    this.camPeek = { pos: new THREE.Vector3(5.9, 3.1, -3.6), at: new THREE.Vector3(7.9, 1.15, -7.0), fov: 36 };
    this.peekK = 0; this.shake = 0; this._at = new THREE.Vector3();
    // 鏡頭導播：wide（喊戰術時的全景）、follow（跟球）、shot（球在空中，推近）、celebrate（切到得分／守住的人的特寫）
    this.camMode = 'wide'; this.star = null; this.celA = 0; this.camT = 0; this.slow = 0; this.ts = 1;
    this.dPos = this.camBase.pos.clone(); this.dAt = this.camBase.at.clone(); this.dFov = this.camBase.fov; this._wp = new THREE.Vector3(); this._wa = new THREE.Vector3();
    this.pipCam = new THREE.PerspectiveCamera(34, 1, 0.1, 60); this.pipCam.position.set(4.4, 2.2, -3.0); this.pipCam.lookAt(7.9, 1.5, -7.0); this.pipRect = null;
    this.crowdUniforms = { time: { value: 0 }, idle: { value: quality === 'low' ? 0 : 1 }, team: { value: -1 }, cheer: { value: 0 }, strength: { value: 0 } };
    this.crowdCheerLife = 0; this.crowdCheerDuration = 1.5;
    this.buildCourt();
    this.ball = new Ball(sc);
    this.us = []; this.them = []; this.actors = []; this.events = []; this.playT = 0; this.playing = false;
    this._v = new THREE.Vector3();
    this.post = new PostProcessing(r, sc, this.cam, quality);
  }
  buildCourt() {
    const sc = this.scene;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshLambertMaterial({ map: courtTexture() }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -6); floor.receiveShadow = true; sc.add(floor);
    const out = new THREE.Mesh(new THREE.PlaneGeometry(60, 50), new THREE.MeshLambertMaterial({ color: 0xa9b8bc })); out.rotation.x = -Math.PI / 2; out.position.set(0, -0.01, -6); sc.add(out);
    const crowd = crowdTexture(), walls = [{ w: 40, x: 0, z: -18, ry: 0 }, { w: 30, x: -15, z: -6, ry: Math.PI / 2 }, { w: 30, x: 15, z: -6, ry: -Math.PI / 2 }];
    for (const wall of walls) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(wall.w, 9), new THREE.MeshBasicMaterial({ map: crowd.texture, color: 0xd8dde6 }));
      m.position.set(wall.x, 4.2, wall.z); m.rotation.y = wall.ry; sc.add(m);
    }
    this.crowdMeshes = crowdInstances(crowd, this.crowdUniforms, walls); sc.add(this.crowdMeshes.fans, this.crowdMeshes.signs);
    // 籃架
    const white = new THREE.MeshLambertMaterial({ color: 0xf4f4f4 }), dark = new THREE.MeshLambertMaterial({ color: 0x2a2f3a });
    const bb = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 0.06), new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })); bb.position.set(0, 3.45, -12.2); sc.add(bb);
    const sq = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.46), new THREE.MeshBasicMaterial({ color: 0xd8442e, wireframe: false, transparent: true, opacity: 0.55 })); sq.position.set(0, 3.3, -12.16); sc.add(sq);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 8, 24), new THREE.MeshLambertMaterial({ color: 0xe8552e })); rim.rotation.x = Math.PI / 2; rim.position.copy(HOOP); sc.add(rim);
    const net = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.26, 0.5, 12, 3, true), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.7 })); net.position.set(HOOP.x, HOOP.y - 0.26, HOOP.z); sc.add(net); this.net = net;
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.6, 0.22), dark); pole.position.set(0, 1.8, -13.3); sc.add(pole);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1.2), dark); arm.position.set(0, 3.5, -12.75); sc.add(arm);
    // 場邊的跑馬燈看板（文字由 setBoards 決定）
    const bc = this.boardCanvas = document.createElement('canvas'); bc.width = 2048; bc.height = 96;
    const bt = this.boardTex = new THREE.CanvasTexture(bc); bt.encoding = THREE.sRGBEncoding; bt.wrapS = THREE.RepeatWrapping; bt.repeat.x = 0.5;
    const bm = new THREE.MeshBasicMaterial({ map: bt });
    const led = (w, x, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.85), bm); m.position.set(x, 0.5, z); m.rotation.y = ry; sc.add(m); };
    led(15, 0, -13.75, 0); led(15, -7.75, -6.2, Math.PI / 2);
    this.setBoards(['FULL-COURT PEEK'], '#ffffff', '#0b1020');
    // 進球時籃框噴出的彩帶
    const N = 60, fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    this.fx = new THREE.Points(fg, new THREE.PointsMaterial({ size: 0.16, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); this.fx.frustumCulled = false; this.fx.layers.enable(BLOOM_LAYER);
    this.fxV = new Float32Array(N * 3); this.fxLife = 0; sc.add(this.fx);
    // 對手板凳
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.45, 5), white); bench.position.set(10.0, 0.22, -7.0); sc.add(bench);
  }
  /** 看板上的字（會一直橫向捲動） */
  setBoards(texts, fg, bg) {
    const c = this.boardCanvas, x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = fg; x.font = '900 58px system-ui,sans-serif'; x.textBaseline = 'middle';
    const line = texts.join('   ●   ') + '   ●   '; let w = x.measureText(line).width, px = 0;
    while (px < c.width) { x.fillText(line, px, c.height / 2 + 3); px += w; }
    this.boardTex.needsUpdate = true;
  }
  /** 籃框噴彩帶 */
  burst(color) {
    const p = this.fx.geometry.attributes.position, v = this.fxV;
    for (let i = 0; i < p.count; i++) { p.setXYZ(i, HOOP.x, HOOP.y - 0.1, HOOP.z); const a = Math.random() * TAU, r = 1 + Math.random() * 2.6; v[i * 3] = Math.cos(a) * r; v[i * 3 + 1] = 1.5 + Math.random() * 4; v[i * 3 + 2] = Math.sin(a) * r; }
    p.needsUpdate = true; this.fx.material.color.set(color); this.fxLife = 0.9;
    const scored = new THREE.Color(color).getHex();
    if (this.usColor && scored === this.usColor.getHex()) this.crowdCheer('us', 1);
    else if (this.themColor && scored === this.themColor.getHex()) this.crowdCheer('them', 1);
  }
  /** 建立兩隊各 3 人（兩隊用不同的角色） */
  addTeams(usProtos, themProtos, usColor, themColor) {
    const mk = (team, color, i) => { const a = new Actor((team ? themProtos : usProtos)[i], { height: 1.95, color: new THREE.Color(color), ring: color }); a.team = team; this.scene.add(a.root); this.actors.push(a); return a; };
    for (let i = 0; i < 3; i++) { this.us.push(mk(0, usColor, i)); this.them.push(mk(1, themColor, i)); }
    // 頭上的標記：我方＝大的藍色箭頭寫 HOME；對手＝小的橘色箭頭。一眼分得出哪些是自己的隊員
    const marker = (color, text, big) => {
      const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; const x = cv.getContext('2d'), hex = '#' + new THREE.Color(color).getHexString();
      x.fillStyle = hex; x.strokeStyle = INK; x.lineWidth = 6; x.lineJoin = 'round';
      x.beginPath(); x.moveTo(20, big ? 52 : 40); x.lineTo(108, big ? 52 : 40); x.lineTo(64, 120); x.closePath(); x.fill(); x.stroke();
      if (text) { x.fillStyle = hex; x.beginPath(); x.roundRect(8, 4, 112, 44, 14); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.font = '900 30px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 64, 27); }
      const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding;
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.renderOrder = 9; return sp;
    };
    for (const a of this.us) { const m = marker(usColor, 'HOME', true); m.position.y = a.height + 0.55; m.scale.setScalar(0.7); a.root.add(m); }
    for (const a of this.them) { const m = marker(themColor, '', false); m.position.y = a.height + 0.4; m.scale.setScalar(0.42); a.root.add(m); }
    this.formation('us', 0);
    this.ball.hold(this.us[1], true);
  }
  resize(w, h) {
    this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.W = w; this.H = h;
    this.post.resize(w, h);
    this.camZoom = Math.max(1, 1.7 / (w / h));   // 比較窄的螢幕把鏡頭拉遠
    this.cam.updateProjectionMatrix();
  }
  setQuality(quality) { this.crowdUniforms.idle.value = quality === 'low' ? 0 : 1; this.post.setQuality(quality); }
  crowdCheer(team, strength = 1) {
    const normalized = team === 0 || team === 'us' || team === 'home' || team === 'blue' ? 0
      : team === 1 || team === 'them' || team === 'rivals' || team === 'orange' ? 1 : -1;
    const amount = THREE.MathUtils.clamp(Number(strength) || 0, 0, 1.5);
    if (normalized < 0 || amount <= 0) return false;
    this.crowdUniforms.team.value = normalized; this.crowdUniforms.strength.value = amount;
    this.crowdCheerDuration = amount < 0.6 ? 0.9 : 1.5; this.crowdCheerLife = this.crowdCheerDuration; this.crowdUniforms.cheer.value = 1;
    return true;
  }
  updateCrowd(rdt) {
    this.crowdUniforms.time.value += rdt;
    if (this.crowdCheerLife <= 0) return;
    this.crowdCheerLife = Math.max(0, this.crowdCheerLife - rdt);
    this.crowdUniforms.cheer.value = this.crowdCheerLife / this.crowdCheerDuration;
    if (!this.crowdCheerLife) this.crowdUniforms.strength.value = 0;
  }
  spots(offense) {
    const off = [[-5.4, -7.2], [0, -4.6], [5.4, -7.2]], def = [[-4.3, -8.6], [0, -6.5], [4.3, -8.6]];
    return offense ? off : def;
  }
  /** 讓兩隊跑到開球位置。off：'us' 或 'them' 進攻；dur：幾秒內到位 */
  formation(off, dur) {
    const O = off === 'us' ? this.us : this.them, D = off === 'us' ? this.them : this.us, so = this.spots(true), sd = this.spots(false);
    this.events.length = 0; this.playing = false; this.camMode = 'wide'; this.slow = 0;
    for (let i = 0; i < 3; i++) {
      const o = O[i], g = D[i];
      o.clearPassPose(); g.clearPassPose();
      o.idle = i === 1 ? 'dribble' : 'ready'; g.idle = 'ready'; o.armsT = 0; g.armsT = 0;
      o.faceTo(HOOP); g.faceTo(o.pos);
      if (dur > 0) { o.moveTo(so[i][0], so[i][1], dur * (0.75 + 0.25 * Math.random())); g.moveTo(sd[i][0], sd[i][1], dur * (0.75 + 0.25 * Math.random()), { then: () => g.play('ready') }); }
      else { o.pos.set(so[i][0], 0, so[i][1]); g.pos.set(sd[i][0], 0, sd[i][1]); o.play(o.idle, { fade: 0 }); g.play(g.idle, { fade: 0 }); }
    }
    const h = O[1];
    if (dur > 0 && this.ball.owner !== h) this.ball.fly(() => h.handPos(this._v), Math.min(0.7, dur), 1.2, () => this.ball.hold(h, true)); else this.ball.hold(h, true);
  }
  at(t, fn) { this.events.push({ t, fn }); this.events.sort((a, b) => a.t - b.t); }
  /**
   * 演一波進攻。off：誰進攻；lane：打哪一路（0 左 1 中 2 右）；scored：有沒有進；three：這波是不是三分球
   * on(type, how)：'pass'、'score'、'stop'（how＝'block' 被蓋、'steal' 被抄、'miss' 沒進）發生時通知外面
   * 每次會隨機挑一種打法：切入上籃、急停跳投、空切接高吊球、三分球；守住的方式也有三種。
   */
  runPlay(off, lane, scored, on, three) {
    const O = off === 'us' ? this.us : this.them, D = off === 'us' ? this.them : this.us, ball = this.ball;
    const A = O[lane], H = O[1], G = D[lane], ax = LANE_X[lane], v = this._v, side = ax > 0 ? 1 : ax < 0 ? -1 : (Math.random() < 0.5 ? 1 : -1), R = Math.random();
    this.events.length = 0; this.playT = 0; this.playing = true; this.camMode = 'follow';
    for (const p of this.actors) p.clearPassPose();
    const wing = lane !== 1;
    const kind = three ? 'three' : !wing ? (R < 0.5 ? 'drive' : 'pullup') : R < 0.38 ? 'drive' : R < 0.68 ? 'pullup' : 'cut';
    const how = scored ? '' : kind === 'drive' ? (wing && Math.random() < 0.4 ? 'steal' : 'block') : kind === 'cut' ? (Math.random() < 0.6 ? 'steal' : 'block') : Math.random() < 0.5 ? 'block' : 'miss';
    const rim = new THREE.Vector3(HOOP.x, HOOP.y + 0.3, HOOP.z);
    const cheer = (p) => { p.look = null; p.armsT = 0; p.clearPassPose(); p.play('cheer', { once: true }); }, sad = (p) => { p.look = null; p.armsT = 0; p.clearPassPose(); p.play('defeated', { once: true, ts: 1.6 }); };
    const done = (t, offWon) => this.at(t, () => { (offWon ? O : D).forEach(cheer); (offWon ? D : O).forEach(sad); this.celebrate(offWon ? A : G); });
    const pass = (t, from, to, dur, arc, then, steal = false) => this.at(t, () => {
      from.idle = 'ready'; if (!from.mv) from.play('ready');
      from.faceTo(to.pos); to.faceTo(from.pos);
      from.setPassPose(to, 'pass'); to.setPassPose(steal ? ball.pos : from, steal ? 'reach' : 'receive', 1);
      ball.gather(from, 0.06);
      const start = this.playT, release = 0.14;
      this.at(start + 0.055, () => from.setPassExtension(1));
      this.at(start + release, () => {
        if (from.passPose) { from.passPose.extension = 1; from.setPassExtension(1); from.applyPassPose(); }
        ball.pos.copy(from.passBallPos(v));
        ball.fly(() => to.passPose && to.passPose.kind === 'receive' ? to.passBallPos(v) : to.handPos(v), Math.max(0.08, dur - release), arc, () => {
          const shooting = to.armsT > 0.3 || to.curName === 'jump' || to.curName === 'runjump';
          if (!steal && !shooting) {
            if (to.passPose) to.setPassExtension(0.38); else to.setPassPose(from, 'receive', 0.38);
            this.at(this.playT + 0.16, () => { to.clearPassPose(); if (!then && ball.owner === to) ball.hold(to, true); });
          }
          if (then) then(); else ball.hold(to, shooting || steal);
        });
      });
      this.at(start + 0.25, () => from.clearPassPose());
      on('pass');
    });
    const score = (t, dur, arc) => { this.at(t, () => { this.camMode = 'shot'; this.slow = dur > 0.5 ? 0.45 : 0.25; }); this.at(t, () => ball.fly(rim.clone(), dur, arc, () => { ball.free(0, -2.5, 0); this.netKick = 1; this.burst(off === 'us' ? this.usColor : this.themColor); on('score'); })); done(t + dur + 0.45, true); };
    const swat = (t, from) => { this.at(t - 0.12, () => { this.camMode = 'shot'; this.slow = 0.4; }); this.at(t, () => ball.fly(from, 0.1, 0.05, () => { ball.free(side * (wing ? 5.5 : 4), 3.5, 5); this.shake = 0.25; on('stop', 'block'); })); done(t + 0.6, false); };
    const stolen = (t) => { this.at(t, () => { G.clearPassPose(); ball.hold(G, true); G.idle = 'dribble'; G.play('dribble'); this.shake = 0.15; on('stop', 'steal'); }); done(t + 0.55, false); };
    // 沒球的人往兩邊拉開；防守的人滑步跟著
    for (let i = 0; i < 3; i++) if (i !== lane) {
      const o = O[i], tx = i === 1 ? -side * 2.4 : LANE_X[i] * 1.2, tz = i === 1 ? -5.6 : -9.0;
      this.at(0.3, () => { if (!(kind === 'cut' && i === 1)) o.moveTo(tx, tz, 1.3, { face: HOOP }); D[i].slideTo(tx * 0.82, tz - 1.5, 1.4, o.pos); });
    }
    // 得分時：這一路的防守者被騙去包夾別人
    const fooled = (t) => { const other = wing ? 1 : (side > 0 ? 0 : 2); this.at(t, () => G.slideTo(wing ? ax * -0.2 : LANE_X[other] * 0.8, wing ? -6.6 : -8.2, 1.0, O[other].pos)); };

    if (kind === 'drive' || kind === 'cut') {
      const spot = [ax * 0.3, -10.0];
      let tJump;
      if (kind === 'drive') {
        const t0 = wing ? 0.5 : 0.15;
        if (wing && how === 'steal') { this.at(0, () => G.moveTo((A.pos.x + H.pos.x) / 2, (A.pos.z + H.pos.z) / 2, 0.4, { face: H.pos })); pass(0.12, H, G, 0.33, 0.3, () => {}, true); stolen(0.45); return; }
        if (wing) pass(0.05, H, A, 0.4, 0.5);
        this.at(t0, () => { A.idle = 'ready'; A.moveTo(spot[0], spot[1], 1.2, { then: () => {} }); });
        tJump = t0 + 1.08;
      } else {
        // 空切：人先跑到籃下，再接高吊球
        this.at(0.1, () => { A.idle = 'ready'; A.moveTo(spot[0], spot[1], 1.05, { then: () => {} }); });
        if (how === 'steal') { this.at(0.25, () => G.moveTo(ax * 0.45, -8.2, 0.7, { face: H.pos })); pass(0.75, H, G, 0.45, 1.3, () => {}, true); stolen(1.2); return; }
        pass(0.72, H, A, 0.45, 1.4, () => ball.hold(A, false));
        tJump = 1.08;
      }
      const tRel = tJump + 0.4;
      this.at(tJump, () => { A.clearPassPose(); A.play('runjump', { once: true, fade: 0.08 }); if (ball.owner === A) ball.hold(A, false); A.faceTo(HOOP); A.armsT = 1; });
      this.at(tRel + 0.25, () => { A.armsT = 0; });
      if (scored) { fooled(0.12); score(tRel, 0.3, 0.45); }
      else { this.at(0.12, () => G.moveTo(ax * 0.22, -10.9, tJump - 0.3, { face: A.pos, then: () => {} })); this.at(tRel - 0.8, () => { G.play('jump', { once: true, fade: 0.1, ts: 1.25 }); G.armsT = 1; }); swat(tRel, new THREE.Vector3(ax * 0.26, 2.9, -10.45)); }
    } else {
      // 跳投：急停中距離，或在三分線外接球就投
      const t0 = wing ? 0.5 : 0.15, far = kind === 'three';
      const spot = far ? [A.pos.x, A.pos.z] : [ax * 0.62, wing ? -8.9 : -7.6];
      if (wing) pass(0.05, H, A, 0.4, 0.5);
      if (!far) this.at(t0, () => { A.idle = 'ready'; A.moveTo(spot[0], spot[1], 0.65, { then: () => {} }); });
      const tJump = far ? t0 + 0.05 : t0 + 0.6, tRel = tJump + 0.6, dur = far ? 0.95 : 0.75, arc = far ? 2.6 : 1.7;
      this.at(tJump, () => { A.clearPassPose(); A.play('jump', { once: true, fade: 0.08, ts: 1.35 }); ball.hold(A, false); A.faceTo(HOOP); A.armsT = 1; });
      this.at(tRel + 0.3, () => { A.armsT = 0; });
      const gx = spot[0] * 0.86, gz = spot[1] - 1.0;
      if (scored) { fooled(0.12); score(tRel, dur, arc); }
      else if (how === 'block') { this.at(0.1, () => G.moveTo(gx, gz, tJump - 0.05, { face: A.pos, then: () => {} })); this.at(tRel - 0.62, () => { G.play('jump', { once: true, fade: 0.1, ts: 1.35 }); G.armsT = 1; }); swat(tRel + 0.06, new THREE.Vector3(gx, 3.0, gz)); }
      else {
        // 手舉高干擾，球打到籃框彈出來
        this.at(0.1, () => G.moveTo(gx, gz, tJump, { face: A.pos, then: () => { G.play('ready'); G.armsT = 1; } }));
        this.at(tRel, () => { this.camMode = 'shot'; this.slow = 0.45; });
        this.at(tRel, () => ball.fly(new THREE.Vector3(HOOP.x + side * 0.4, HOOP.y + 0.12, HOOP.z + 0.3), dur, arc, () => { ball.free(side * 3.2, 4.2, 3.6); this.netKick = 0.4; on('stop', 'miss'); }));
        done(tRel + dur + 0.5, false);
      }
    }
  }
  /** 切到某個球員的特寫（得分的人、守住的人），鏡頭繞著他慢慢轉 */
  celebrate(actor) {
    const s = actor.pos, b = this.camBase.pos;
    this.camMode = 'celebrate'; this.star = actor; this.celA = Math.atan2(b.x - s.x, b.z - s.z) + (Math.random() < 0.5 ? -0.5 : 0.5);
    actor.tyaw = Math.atan2(b.x - s.x, b.z - s.z);   // 讓他面向鏡頭
    this.dPos.set(s.x + Math.sin(this.celA) * 3.9, 1.5, s.z + Math.cos(this.celA) * 3.9); this.dAt.set(s.x, 1.3, s.z); this.dFov = 38;
  }
  setPeek(k) { this.peekK = k; }
  /** dt：場上的時間（慢動作時會變小）；rdt：真實時間（鏡頭用） */
  update(dt, rdt = dt) {
    if (this.playing) { this.playT += dt; while (this.events.length && this.events[0].t <= this.playT) this.events.shift().fn(); }
    for (const a of this.actors) a.update(dt);
    this.ball.update(dt);
    if (this.netKick > 0) { this.netKick = Math.max(0, this.netKick - dt * 2.5); this.net.scale.set(1 - this.netKick * 0.25, 1 + this.netKick * 0.5, 1 - this.netKick * 0.25); }
    this.boardTex.offset.x = (this.boardTex.offset.x + rdt * 0.03) % 1;
    this.updateCrowd(rdt);
    if (this.fxLife > 0) {
      this.fxLife -= dt; const p = this.fx.geometry.attributes.position, v = this.fxV;
      for (let i = 0; i < p.count; i++) { v[i * 3 + 1] -= 9 * dt; p.setXYZ(i, p.getX(i) + v[i * 3] * dt, p.getY(i) + v[i * 3 + 1] * dt, p.getZ(i) + v[i * 3 + 2] * dt); }
      p.needsUpdate = true; this.fx.material.opacity = Math.max(0, Math.min(1, this.fxLife * 2));
    }
    if (this.slow > 0) this.slow -= rdt; this.ts = this.slow > 0 ? 0.4 : 1;   // 出手、蓋火鍋的瞬間放慢
    // 鏡頭導播
    this.camT += rdt;
    const a = this.camBase, b = this.camPeek, z = this.camZoom || 1, c = this.cam, bp = this.ball.pos, m = this.camMode, want = this._wp, wat = this._wa;
    let fov = a.fov, rate = 3.5;
    if (m === 'celebrate' && this.star) {
      const s = this.star.pos; this.celA += rdt * 0.35;
      want.set(s.x + Math.sin(this.celA) * 3.9, 1.5, s.z + Math.cos(this.celA) * 3.9); wat.set(s.x, 1.3, s.z); fov = 38; rate = 6;
    } else {
      want.set(a.pos.x + Math.sin(this.camT * 0.5) * 0.35, a.pos.y * z, a.pos.z + (z - 1) * 9); wat.copy(a.at);
      if (m === 'follow' || m === 'shot') {
        // 跟著球橫移、越靠近籃框越往前推；球在空中時再推近一點
        const depth = THREE.MathUtils.clamp((-bp.z - 4) / 8, 0, 1);
        want.x += bp.x * 0.4; want.y -= 0.9 * depth; want.z -= 2.4 * depth;
        wat.set(bp.x * 0.65 + 0.3, 1.2 + bp.y * 0.25, THREE.MathUtils.lerp(a.at.z, bp.z, 0.6));
        fov = m === 'shot' ? 36 : a.fov - 2 * depth; rate = m === 'shot' ? 5 : 4;
      } else wat.x += bp.x * 0.15;
    }
    const kk = 1 - Math.exp(-rdt * rate); this.dPos.lerp(want, kk); this.dAt.lerp(wat, kk); this.dFov += (fov - this.dFov) * kk;
    // 偷看時推近到對手教練
    const k = ease(this.peekK);
    c.position.copy(this.dPos).lerp(b.pos, k); this._at.lerpVectors(this.dAt, b.at, k);
    if (this.shake > 0) { this.shake = Math.max(0, this.shake - rdt); c.position.x += (Math.random() - 0.5) * this.shake * 0.5; c.position.y += (Math.random() - 0.5) * this.shake * 0.5; }
    c.lookAt(this._at); c.fov = this.dFov + (b.fov - this.dFov) * k; c.updateProjectionMatrix();
  }
  /** 主畫面，加上右上角的「對手教練特寫」子畫面（pipRect：{x, y, w, h}，y 從畫面上緣算） */
  render() {
    const r = this.renderer, p = this.pipRect;
    r.setScissorTest(false); r.setViewport(0, 0, this.W, this.H); this.post.render();
    if (p && p.w > 8) {
      const y = this.H - p.y - p.h;
      this.pipCam.aspect = p.w / p.h; this.pipCam.updateProjectionMatrix();
      r.setScissorTest(true); r.setScissor(p.x, y, p.w, p.h); r.setViewport(p.x, y, p.w, p.h); r.render(this.scene, this.pipCam);
      r.setScissorTest(false); r.setViewport(0, 0, this.W, this.H);
    }
  }
}
