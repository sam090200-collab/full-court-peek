/**
 * Shared tools for smooth motion:
 *  - PoseSmoother: inertial blending. When a pose changes suddenly (switching moves, raising arms, passing), joints do not jump in one frame;
 *    the difference is recorded and faded out over 0.16 seconds.
 *  - damp / dampVector: critically damped springs. Camera movement and turns accelerate and decelerate instead of lunging on the first frame.
 */
import * as THREE from 'three';

export const BLEND_TIME = 0.16, POP_SPEED = 15, POP_MIN = 0.24;
const IDENTITY = new THREE.Quaternion(), _w = new THREE.Quaternion(), _inv = new THREE.Quaternion();

export class PoseSmoother {
  constructor(bones) {
    this.items = bones.filter(Boolean).map((bone) => ({ bone, raw: bone.quaternion.clone(), out: bone.quaternion.clone(), offset: new THREE.Quaternion(), t: BLEND_TIME }));
    this.ready = false;
  }
  /** Restore the unsmoothed bone pose before calculating the next pose (the animation system does not rewrite unchanged values). */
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

/** state = { value, velocity }; a larger omega reaches the target faster. */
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
/** Movement curve with initial velocity (k 0→1, ending velocity 0); when v0 = 0, this is the usual ease-in/ease-out curve. */
export function glide(from, to, v0, duration, k) {
  k = Math.max(0, Math.min(1, k));
  const k2 = k * k, k3 = k2 * k;
  return from * (2 * k3 - 3 * k2 + 1) + to * (3 * k2 - 2 * k3) + v0 * duration * (k3 - 2 * k2 + k);
}