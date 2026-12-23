/**
 * 動作流暢度的共用工具：
 *  - PoseSmoother：慣性銜接。姿勢突然換掉時（換動作、舉手、傳球），不讓關節一格就跳過去，
 *    而是把差距記下來，在 0.16 秒內消掉。
 *  - damp / dampVector：臨界阻尼彈簧。鏡頭和轉身有加速、有減速，不會第一格就猛衝。
 */
import * as THREE from 'three';

export const BLEND_TIME = 0.16, POP_SPEED = 15, POP_MIN = 0.24;
const IDENTITY = new THREE.Quaternion(), _w = new THREE.Quaternion(), _inv = new THREE.Quaternion();

export class PoseSmoother {
  constructor(bones) {
    this.items = bones.filter(Boolean).map((bone) => ({ bone, raw: bone.quaternion.clone(), out: bone.quaternion.clone(), offset: new THREE.Quaternion(), t: BLEND_TIME }));
    this.ready = false;
  }
  /** 算新姿勢之前，先把骨頭還原成沒平滑過的樣子（動畫系統數值沒變時不會重寫骨頭） */
  restore() { if (this.ready) for (const s of this.items) s.bone.quaternion.copy(s.raw); }
  reset() { this.ready = false; }
  apply(dt) {
    const limit = Math.max(POP_MIN, POP_SPEED * dt);
    for (const s of this.items) {
      const q = s.bone.quaternion;
      if (!this.ready) { s.raw.copy(q); s.out.copy(q); s.t = BLEND_TIME; continue; }
      if (q.angleTo(s.raw) > limit) { s.offset.copy(s.out).multiply(_inv.copy(q).invert()); s.t = 0; }
      s.raw.copy(q);
      if (s.t < BLEND_TIME) {
        s.t += dt;
        const k = Math.min(1, s.t / BLEND_TIME), weight = 1 - k * k * (3 - 2 * k);
        q.premultiply(_w.copy(IDENTITY).slerp(s.offset, weight));
      }
      s.out.copy(q);
    }
    this.ready = true;
  }
}

/** state = { value, velocity }，omega 越大越快到位 */
export function damp(state, target, omega, dt) {
  const decay = Math.exp(-omega * dt), d = state.value - target, temp = (state.velocity + omega * d) * dt;
  state.velocity = (state.velocity - omega * temp) * decay;
  state.value = target + (d + temp) * decay;
  return state.value;
}
export function dampVector(value, velocity, target, omega, dt) {
  const decay = Math.exp(-omega * dt);
  for (const axis of ['x', 'y', 'z']) {
    const d = value[axis] - target[axis], temp = (velocity[axis] + omega * d) * dt;
    velocity[axis] = (velocity[axis] - omega * temp) * decay;
    value[axis] = target[axis] + (d + temp) * decay;
  }
  return value;
}
/** 有起始速度的移動曲線（k 0→1，終點速度 0）；v0 = 0 時就是原本的緩進緩出 */
export function glide(from, to, v0, duration, k) {
  k = Math.max(0, Math.min(1, k));
  const k2 = k * k, k3 = k2 * k;
  return from * (2 * k3 - 3 * k2 + 1) + to * (3 * k2 - 2 * k3) + v0 * duration * (k3 - 2 * k2 + k);
}