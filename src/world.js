// Court/players/ball; no rules/scores.
import { ctx2d, restoreCanvases } from './canvas-guard.js';
import { PoseSmoother, damp, dampVector, glide } from './motion.js';
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/loaders/GLTFLoader.js';
import * as SkeletonUtils from '../vendor/utils/SkeletonUtils.js';
import { retarget } from './retarget.js';
import { RoomEnvironment } from '../vendor/environments/RoomEnvironment.js';
import { BLOOM_LAYER, gradeEnabledFromSearch, PostProcessing } from './postprocessing.js';
import { createTrainingVest } from './vest.js';
import { automaticPassLane, openWindow, PASS_DEADLINE, passIsOpen } from './offense.js';
const ORIGIN = new THREE.Vector3(), BALL_TRAIL = { segments: 44, life: 0.52, fade: 0.36, width: 0.17 };
const DUNK = { drive: 1.2, flight: 0.86, hang: 0.56, fall: 0.42, takeoff: 2.7, air0: 0.16, air1: 0.5 };
const HEAD_LIMIT = 0.55, SHOT_CLIPS = new Set(['jump', 'jumpshot', 'layup', 'runjump']);
const STOP = { reach: 0.2, end: 0.8, jump: 0.85, stealJump: 0.3, stealEnd: 1.15 };
const AIM = { side: 2.5, back: 2.3, y: 1.5, look: 1.05, fov: 40, blockSide: 4.0, clear: 3.2, blockBack: 4.1, blockLook: 1.45 };
import { createCoverPoseState, updateCoverPoseState, KEYART_CAMERA, KEYART_PLAYER_POSITIONS } from './keyart.js';
import { ONLINE_TEAM_NUMBERS } from './online-teams.js';
import { createParticlePool, createSeededRandom, pickSpecial, specialSeed } from './special.js';

export const LANE_X = [-4.6, 0, 4.6];
export const HOOP = new THREE.Vector3(0, 3.6, -11.6);
const RIM_R = 0.42;
const BALL_R = 0.23, TAU = Math.PI * 2;
const ease = (k) => (k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k));
const FLAME_COLORS = [[1, 0.75, 0.25], [1, 0.52, 0.08], [0.95, 0.22, 0.015], [0.5, 0.03, 0.006]];
export const FLAME_PARTICLE_SIZE = 0.5;
export const FLAME_TRAIL_LENGTH = 2.4;
const FLAME_ARC_RADIUS = 6.75, FLAME_ARC_LIMIT = Math.PI / 2 - 0.21;
const FLAME_GROUND_SPACING = 0.35, FLAME_GROUND_SPEED = 18;
export function createFlameParticleTexture(canvas = document.createElement('canvas')) {
  canvas.width = canvas.height = 64;
  const context = ctx2d(canvas), gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, '#ffffff');
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.72)');
  gradient.addColorStop(0.72, 'rgba(255,255,255,0.18)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  context.fillStyle = gradient; context.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas); texture.encoding = THREE.sRGBEncoding; texture.needsUpdate = true;
  return texture;
}
export function createFlameParticleMaterials(texture = createFlameParticleTexture()) {
  const flame = new THREE.PointsMaterial({ map: texture, size: FLAME_PARTICLE_SIZE, vertexColors: true, transparent: true, opacity: 0.5, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false });
  flame.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float particleScale;').replace('gl_PointSize = size;', 'gl_PointSize = size * particleScale;');
  };
  flame.customProgramCacheKey = () => 'fcp-flame-particle-scale';
  const fx = new THREE.PointsMaterial({ map: texture, size: 0.16, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
  return { texture, flame, fx };
}
export function flameArcPosition(state, direction, distance) {
  const shooter = state.shooter.pos, angle = state.lineAngle;
  const arcX = Math.sin(angle) * FLAME_ARC_RADIUS, arcZ = HOOP.z + Math.cos(angle) * FLAME_ARC_RADIUS;
  const connector = Math.max(0, FLAME_ARC_RADIUS - state.lineRadius);
  if (distance <= connector) {
    const progress = connector > 0 ? distance / connector : 1;
    return { x: THREE.MathUtils.lerp(shooter.x, arcX, progress), y: 0.5, z: THREE.MathUtils.lerp(shooter.z, arcZ, progress) };
  }
  const arcAngle = angle + direction * (distance - connector) / FLAME_ARC_RADIUS;
  if (arcAngle < -FLAME_ARC_LIMIT || arcAngle > FLAME_ARC_LIMIT) return null;
  return { x: Math.sin(arcAngle) * FLAME_ARC_RADIUS, y: 0.5, z: HOOP.z + Math.cos(arcAngle) * FLAME_ARC_RADIUS };
}
export function flameTrailPoint(ball, flight, distance) {
  let dx = HOOP.x - ball.x, dy = HOOP.y - ball.y, dz = HOOP.z - ball.z;
  if (flight && flight.dur > 0) {
    const to = typeof flight.to === 'function' ? flight.to() : flight.to, k = Math.min(1, flight.t / flight.dur);
    dx = (to.x - flight.p0.x) / flight.dur;
    dy = (to.y - flight.p0.y) / flight.dur + Math.cos(k * Math.PI) * Math.PI * flight.arc / flight.dur;
    dz = (to.z - flight.p0.z) / flight.dur;
  }
  const length = Math.hypot(dx, dy, dz) || 1, flatLength = Math.hypot(dx, dz) || 1;
  const backX = -dx / length, backY = -dy / length, backZ = -dz / length;
  return { x: ball.x + backX * distance, y: ball.y + backY * distance, z: ball.z + backZ * distance, sideX: dz / flatLength, sideZ: -dx / flatLength };
}
function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let result = value;
    result = Math.imul(result ^ (result >>> 15), result | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 0x1_0000_0000;
  };
}
export const MIN_CARRIER_GAP = 0.82;
export function separateFromBallCarrier(carrier, defenders, minDistance = MIN_CARRIER_GAP) {
  if (!carrier?.pos || !Array.isArray(defenders)) return 0;
  let separated = 0;
  defenders.forEach((defender, index) => {
    if (!defender?.pos || defender.team === carrier.team) return;
    const dx = defender.pos.x - carrier.pos.x, dz = defender.pos.z - carrier.pos.z;
    const distance = Math.hypot(dx, dz);
    const direction = distance > 1e-5 ? [dx / distance, dz / distance] : [index % 2 ? -1 : 1, 0];
    if (defender.mv) {
      // Compare endpoints with where the ball carrier will finish, not where they are mid-run, or the defender may end up behind them.
      const cx = carrier.mv ? carrier.mv.x1 : carrier.pos.x, cz = carrier.mv ? carrier.mv.z1 : carrier.pos.z;
      const tx = defender.mv.x1 - cx, tz = defender.mv.z1 - cz;
      const targetDistance = Math.hypot(tx, tz);
      if (targetDistance < minDistance) {
        const targetDirection = targetDistance > 1e-5 ? [tx / targetDistance, tz / targetDistance] : direction;
        defender.mv.x1 = cx + targetDirection[0] * minDistance;
        defender.mv.z1 = cz + targetDirection[1] * minDistance;
      }
    }
    if (distance < minDistance) {
      defender.pos.x = carrier.pos.x + direction[0] * minDistance;
      defender.pos.z = carrier.pos.z + direction[1] * minDistance;
      separated++;
    }
  });
  return separated;
}
const loader = new GLTFLoader();
const GRADE_ENABLED = gradeEnabledFromSearch(typeof location === 'undefined' ? '' : location.search);

/** Load a character model and apply all animations; Actor will clone it to create players. */
export async function loadProto(name) {
  // When index.html is opened directly (file://), the browser blocks file requests; load models from base64 in assets/embedded.js instead.
  const emb = window.FCP_GLB && window.FCP_GLB[name];
  let g;
  if (emb) {
    const bin = atob(emb), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    g = await new Promise((ok, no) => loader.parse(u8.buffer, '', ok, no));
  } else g = await loader.loadAsync('assets/' + name + '.glb');
  const R = retarget(g.scene);
  // Tripo materials look metallic and turn black without an environment map, so make them non-reflective.
  g.scene.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) if ('metalness' in m) { m.metalness = 0; m.roughness = 0.85; } });
  return { scene: g.scene, R, modelName: name };
}

export function playerHeight(modelName, modelHeightMultipliers = {}) {
  return 1.95 * (modelHeightMultipliers[modelName] ?? 1);
}

/**
 * Character materials: retain the original textures and add rim lighting (a bright edge that makes characters stand out from the background).
 */
export function look(proto, gradeEnabled = GRADE_ENABLED) {
  if (proto.look?.has(gradeEnabled)) return proto.look.get(gradeEnabled);
  const map = new Map();
  proto.scene.traverse((o) => {
    if (!o.isMesh) return;
    for (const src of [].concat(o.material)) {
      if (map.has(src)) continue;
      const m = src.clone();
      const rimUniform = { value: new THREE.Color(0xcfe6ff) };
      m.userData.fcpRim = rimUniform;
      if (m.map) { m.map.anisotropy = 8; m.map.needsUpdate = true; }
      if ('envMapIntensity' in m) m.envMapIntensity = 0;
      if ('metalness' in m) { m.metalness = 0; m.roughness = 1; }
      m.onBeforeCompile = (sh) => {
        sh.uniforms.fcpRim = rimUniform;
        sh.uniforms.fcpGrade = { value: gradeEnabled ? 1 : 0 };
        const mapChunk = THREE.ShaderChunk.map_fragment.replace('texture2D( map, vUv )', 'texture2D( map, vUv, 1.4 )');
        sh.fragmentShader = ('uniform vec3 fcpRim;uniform float fcpGrade;\n' + sh.fragmentShader).replace('#include <map_fragment>', mapChunk + '\nfloat fcpLuma=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(fcpLuma),diffuseColor.rgb,1.45)*0.93,fcpGrade);');
        // Rim light: brighter near the silhouette (where the normal is perpendicular to the view).
        sh.fragmentShader = sh.fragmentShader.replace('#include <output_fragment>', 'float fr=1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);outgoingLight+=fcpRim*pow(fr,3.)*.2;\n#include <output_fragment>');
      };
      m.customProgramCacheKey = () => 'fcp-char-uniforms';
      map.set(src, m);
    }
  });
  proto.look ||= new Map(); proto.look.set(gradeEnabled, map);
  return map;
}

/** Outline: render the model again with the same skeleton, expand it slightly along the normals, and draw only the back faces for a dark border (matching the sketch lines in the Havenby logo). */
export function outlineMat(thick) {
  const m = new THREE.MeshBasicMaterial({ color: 0x020306, side: THREE.BackSide });
  m.onBeforeCompile = (sh) => { sh.uniforms.fcpOl = { value: thick }; sh.vertexShader = 'uniform float fcpOl;\n' + sh.vertexShader.replace('#include <project_vertex>', '{vec4 fcpMv=modelViewMatrix*vec4(transformed,1.0);float fcpK=clamp(-fcpMv.z/9.0,0.22,1.0);transformed+=normalize(objectNormal)*fcpOl*fcpK;}\n#include <project_vertex>'); };
  m.customProgramCacheKey = () => 'fcp-ol-uniform';
  return m;
}
const FINGERS = ['Index', 'Middle', 'Ring', 'Pinky'], SEG = { 1: 'Proximal', 2: 'Intermediate', 3: 'Distal' }, CURL = [0, 0.45, 0.62, 0.45];

const COVER_BACK = {
  Left: { innocent: [[0.28, -0.9, -0.33], [-0.5, -0.5, -0.7]] },
  Right: { innocent: [[-0.28, -0.9, -0.33], [0.5, -0.5, -0.7]] },
};
const COVER_POSES = {
  4: {
    torso: [[0, 0.985, 0.17], [0, 1, 0]], head: [[0, 0.61, 0], [-Math.PI / 9, 0, 0]],
    arms: {
      Left: { sneak: [[0.62, 0.48, 0.62], [0.58, 0.55, 0.6]], innocent: COVER_BACK.Left.innocent },
      Right: { sneak: [[-0.62, 0.48, 0.62], [-0.58, 0.55, 0.6]], innocent: COVER_BACK.Right.innocent },
    },
  },
  7: {
    torso: [[-0.342, 0.94, 0], [0, 1, 0]], head: [[-0.02, 0.3, 0], [-Math.PI / 9, 0, 0]],
    arms: {
      Left: { sneak: [[0.55, 0.78, 0.3], [-0.62, 0.72, 0.26]], innocent: COVER_BACK.Left.innocent },
      Right: { sneak: [[-0.82, -0.25, 0.51], [0.3, -0.84, 0.45]], innocent: COVER_BACK.Right.innocent },
    },
  },
  11: {
    torso: [[-0.38, 0.906, -0.18], [0, 1, 0]], head: [[-0.02, 0.32, 0], [-Math.PI / 9, 0, 0]],
    arms: {
      Left: { sneak: [[0.88, 0.12, -0.46], [0.92, 0.1, -0.37]], innocent: COVER_BACK.Left.innocent },
      Right: { innocent: COVER_BACK.Right.innocent },
    },
    finger: { side: 'Left', direction: [0.72, 0.1, -0.69] },
  },
};

function coverBone(actor, name) {
  const definition = actor.proto.R.bones[name];
  return definition ? actor.model.getObjectByName(definition.name) : null;
}
export function coverRig(actor, number) {
  const pair = (parent, child) => [coverBone(actor, parent), coverBone(actor, child)];
  return {
    actor, number, pose: COVER_POSES[number], torso: pair('Spine2', 'Neck'), head: coverBone(actor, 'Head'),
    arms: { Left: pair('LeftArm', 'LeftForeArm').concat([coverBone(actor, 'LeftHand')]), Right: pair('RightArm', 'RightForeArm').concat([coverBone(actor, 'RightHand')]) },
    fingers: actor.hands, headOffset: new THREE.Quaternion(),
    headSneak: new THREE.Quaternion().setFromEuler(new THREE.Euler(...COVER_POSES[number].head[0])),
    headInnocent: new THREE.Quaternion().setFromEuler(new THREE.Euler(...COVER_POSES[number].head[1])), direction: new THREE.Vector3(),
    current: [new THREE.Vector3(), new THREE.Vector3()], target: [new THREE.Vector3(), new THREE.Vector3()],
    blend: new THREE.Quaternion(), blendStep: new THREE.Quaternion(),
  };
}


const _cv = new THREE.Vector3(), _ax = new THREE.Vector3(), _ex = new THREE.Vector3();
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _q = new THREE.Quaternion(), _w = new THREE.Quaternion(), _p = new THREE.Quaternion(), _d = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
/** Rotate the bone so the direction from it to its child points toward dir (world coordinates). w: blend amount with the original animation. */
export function aimBone(bone, child, dir, w = 1) {
  bone.getWorldPosition(_a); child.getWorldPosition(_b);
  _q.setFromUnitVectors(_b.sub(_a).normalize(), dir);
  bone.getWorldQuaternion(_w).premultiply(_q);
  bone.parent.getWorldQuaternion(_p).invert(); _p.multiply(_w);
  if (w >= 1) bone.quaternion.copy(_p); else bone.quaternion.slerp(_p, w);
  bone.updateMatrixWorld(true);
}
// Arm directions when raising hands (for a shot or block), in character coordinates: +Z forward, +X left.
const ARMS_UP = [['LeftArm', 'LeftForeArm', 'LeftHand', new THREE.Vector3(0.22, 0.8, 0.55), new THREE.Vector3(-0.06, 0.92, 0.38)], ['RightArm', 'RightForeArm', 'RightHand', new THREE.Vector3(-0.22, 0.8, 0.55), new THREE.Vector3(0.06, 0.92, 0.38)]];

// Walking, running, sliding, and dribbling: choose the animation each frame from speed and direction.
const MOVE_CLIPS = new Set(['jog', 'run', 'runball', 'walkball', 'sideballL', 'sideballR', 'slideL', 'slideR']);
/** Choose a movement animation from speed (meters/second), direction relative to the body (radians; 0 forward, positive left), and whether dribbling. */
export function moveClip(speed, angle, handling) {
  const side = Math.abs(angle);
  if (handling) return side > 0.95 && side < 2.2 && speed < 2.2 ? (angle > 0 ? 'sideballL' : 'sideballR') : speed > 1.5 ? 'runball' : 'walkball';
  return side > 0.95 && side < 2.2 ? (angle > 0 ? 'slideL' : 'slideR') : side >= 2.2 ? 'jog' : speed > 2 ? 'run' : 'jog';
}
const CELEBRATIONS = ['happy', 'hop', 'pump', 'grooveA', 'chicken', 'spinhop', 'kicks', 'grooveB'], LETDOWNS = ['defeated', 'facepalm', 'throwarms'];
/** Assign each player a different celebration (or frustration) move; the same seed gives the same results on both online clients. */
export function pickReactions(names, count, random = Math.random) {
  const pool = [...names], out = [];
  for (let i = 0; i < count; i++) { if (!pool.length) pool.push(...names); out.push(pool.splice(Math.floor(random() * pool.length), 1)[0]); }
  return out;
}

export class Actor {
  constructor(proto, { height = 1.75, ring = null, number = null, idle = 'ready' } = {}) {
    this.proto = proto;
    const model = SkeletonUtils.clone(proto.scene), s = height / proto.R.height;
    const map = look(proto), localMaterials = new Map();
    const actorMaterial = (source) => {
      const shared = map.get(source) || source, sharedRim = shared.userData?.fcpRim;
      if (!sharedRim) return shared;
      if (localMaterials.has(shared)) return localMaterials.get(shared);
      const material = shared.clone(), rimUniform = { value: sharedRim.value.clone() }, compile = shared.onBeforeCompile;
      material.userData.fcpRim = rimUniform;
      material.onBeforeCompile = (shader, renderer) => { compile.call(material, shader, renderer); shader.uniforms.fcpRim = rimUniform; };
      localMaterials.set(shared, material);
      return material;
    };
    model.traverse((o) => { if (o.isMesh) { o.material = Array.isArray(o.material) ? o.material.map(actorMaterial) : actorMaterial(o.material); o.frustumCulled = false; o.castShadow = true; } });
    if (number != null) createTrainingVest(model, { number, scale: s });
    const fit = new THREE.Group(); fit.scale.setScalar(s); fit.position.y = -proto.R.minY * s; fit.add(model);
    // Outline: about 2.4 cm thick at the baseline, narrowing with viewing distance up close.
    fit.updateMatrixWorld(true); const ws = new THREE.Vector3(), skinned = []; model.traverse((o) => { if (o.isSkinnedMesh) skinned.push(o); });
    for (const o of skinned) { if (o.userData.skipOutline) continue; o.getWorldScale(ws); const ol = new THREE.SkinnedMesh(o.geometry, outlineMat(0.02 / (ws.x || 1))); ol.frustumCulled = false; ol.position.copy(o.position); ol.quaternion.copy(o.quaternion); ol.scale.copy(o.scale); o.parent.add(ol); ol.bind(o.skeleton, o.bindMatrix); }
    // Finger motion is absent from the animation data; leaving fingers at rest makes the hand stiff and spread, so curl them slightly each frame.
    const byName = {}; model.traverse((o) => { if (o.name) byName[o.name] = o; });
    const fb = (side, f, i) => byName['mixamorig' + side + 'Hand' + f + i] || byName['mixamorig:' + side + 'Hand' + f + i] || byName[side + '_' + f + SEG[i]];
    this.hands = ['Left', 'Right'].map((side) => {
      const hand = model.getObjectByName(proto.R.bones[side + 'Hand'].name), ch = FINGERS.map((f) => [1, 2, 3].map((i) => fb(side, f, i)));
      if (!ch.every((c) => c.every(Boolean))) return null;
      for (const c of ch) for (const b of c) b.userData.rq = b.quaternion.clone();   // Finger rest pose (animations do not move fingers; recalculate from here each frame or they keep curling and jittering).
      return { side, hand, ch };
    }).filter(Boolean);
    this.curl = 1;
    this.root = new THREE.Group(); this.root.add(fit); this.fit = fit;
    const blob = this.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.14, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.012; this.root.add(blob);
    if (ring) { const r = this.groundRing = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.58, 28), new THREE.MeshBasicMaterial({ color: ring, transparent: true, opacity: 0.9, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.y = 0.016; this.root.add(r); }
    this.height = height; this.model = model;
    this.arms = ARMS_UP.map(([a, f, h, d1, d2]) => [model.getObjectByName(proto.R.bones[a].name), model.getObjectByName(proto.R.bones[f].name), model.getObjectByName(proto.R.bones[h].name), d1, d2]);
    this.pose = new PoseSmoother(Object.values(proto.R.bones).map((b) => model.getObjectByName(b.name)));
    this.turn = { value: 0, velocity: 0 }; this.vx = 0; this.vz = 0;
    this.armsK = 0; this.armsT = 0;   // Arm-raise amount (current/target).
    this.passPose = null;
    this._passChest = new THREE.Vector3(); this._passTarget = new THREE.Vector3(); this._passReceiver = new THREE.Vector3();
    this._passForward = new THREE.Vector3(); this._passSide = new THREE.Vector3();
    this._passShoulder = new THREE.Vector3(); this._passElbow = new THREE.Vector3(); this._passWrist = new THREE.Vector3(); this._passReach = new THREE.Vector3();
    this._passAxis = new THREE.Vector3(); this._passBend = new THREE.Vector3(); this._passDown = new THREE.Vector3(0, -0.35, 0); this._passEnd = new THREE.Vector3(); this._passDir = new THREE.Vector3();
    this._passPalm = new THREE.Vector3(); this._passAcross = new THREE.Vector3(); this._passFinger = new THREE.Vector3();
    this._passQuaternion = new THREE.Quaternion(); this._passWorldQuaternion = new THREE.Quaternion(); this._passParentQuaternion = new THREE.Quaternion();
    // Direction of the head's "up" when standing: shots tilt it too far back, making big-headed characters look like their necks are broken, so limit the tilt.
    this.headBone = proto.R.bones.Head ? model.getObjectByName(proto.R.bones.Head.name) : null;
    if (this.headBone) { this.root.updateMatrixWorld(true); this.headUp = new THREE.Vector3(0, 1, 0).applyQuaternion(this.headBone.getWorldQuaternion(new THREE.Quaternion()).invert()); }
    this.mixer = new THREE.AnimationMixer(model);
    this.actions = {}; this.cur = null; this.curName = '';
    this.hand = model.getObjectByName(proto.R.bones.RightHand.name); this.leftHand = model.getObjectByName(proto.R.bones.LeftHand.name); this.hipHeight = proto.R.hipsH * s;
    this.pos = this.root.position; this.yaw = 0; this.tyaw = 0; this.mv = null; this.look = null;
    this.idle = idle; this.loco = 'jog';
    this.play(idle, { fade: 0 });
    this.mixer.update(Math.random() * 2);
  }
  /** Play an animation. once: play once and hold the final frame; ts: playback speed. */
  play(name, { fade = 0.16, once = false, ts = 1, force = false } = {}) {
    if (this.curName === name && !once && !force) return;
    const clip = this.proto.R.clips[name]; if (!clip) return;
    const a = this.actions[name] || (this.actions[name] = this.mixer.clipAction(clip));
    a.reset(); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = once;
    a.setEffectiveTimeScale(ts).setEffectiveWeight(1);
    if (this.cur && this.cur !== a && fade > 0) { a.fadeIn(fade); this.cur.fadeOut(fade); } else if (this.cur && this.cur !== a) this.cur.stop();
    a.play(); this.cur = a; this.curName = name;
  }
  /** Measure how far the soles sit below the floor in the standing pose and raise the whole character so shoes and outlines do not sink into the floor (varies by 1–5 cm per model). */
  plantFeet() {
    const v = new THREE.Vector3(); let low = Infinity;
    this.root.updateMatrixWorld(true);
    this.model.traverse((o) => {
      if (!o.isSkinnedMesh || o.material.side === THREE.BackSide) return;
      const p = o.geometry.attributes.position;
      for (let i = 0; i < p.count; i += 2) { v.fromBufferAttribute(p, i); o.boneTransform(i, v); v.applyMatrix4(o.matrixWorld); if (v.y < low) low = v.y; }
    });
    if (Number.isFinite(low)) this.fit.position.y += THREE.MathUtils.clamp(this.root.position.y - low + 0.014, 0, 0.12);
    // Record toe-bone height above the floor while standing, for comparison each frame.
    this.root.updateMatrixWorld(true); this.fitY = this.fit.position.y;
    this.toes = ['LeftToeBase', 'RightToeBase'].map((b) => this.proto.R.bones[b] && this.model.getObjectByName(this.proto.R.bones[b].name)).filter(Boolean);
    this.toeY = this.toes.length ? Math.min(...this.toes.map((b) => b.getWorldPosition(v).y)) - this.root.position.y : 0;
  }
  /** If the feet are lower than in the standing pose during a slide or crouch, raise the whole character so the shoes do not sink into the floor. */
  keepFeetUp() {
    if (!this.toes?.length) return;
    this.fit.position.y = this.fitY; if (!MOVE_CLIPS.has(this.curName) && this.curName !== 'guard' && this.curName !== 'dribble') return; this.root.updateMatrixWorld(true);
    const low = Math.min(...this.toes.map((b) => b.getWorldPosition(_a).y)) - this.root.position.y;
    this.fit.position.y = this.fitY + THREE.MathUtils.clamp(this.toeY - low, 0, 0.12);
  }
  /** Move to (x,z) over dur seconds. face: point to face while moving (defaults to the direction of travel). */
  moveTo(x, z, dur, { face = null, loco = null, then = null, keep = false } = {}) {
    // If the direction changes while running, carry the current velocity forward so movement does not jerk.
    const carry = this.mv ? Math.min(1, 1.2 * Math.hypot(x - this.pos.x, z - this.pos.z) / (Math.max(0.01, dur) * Math.hypot(this.vx, this.vz) || 1)) : 0;
    this.mv = { x0: this.pos.x, z0: this.pos.z, vx: (this.vx || 0) * carry, vz: (this.vz || 0) * carry, x1: x, z1: z, t: 0, dur: Math.max(0.01, dur), face, then };
    const distance = Math.hypot(x - this.pos.x, z - this.pos.z), pace = distance / Math.max(0.01, dur), clips = this.proto?.R?.clips;
    // For a longer run, face the direction of travel first, then turn back toward the hoop near the end instead of gliding sideways.
    this.mv.run = !!(clips?.run && face && !loco && pace > 1.7 && distance > 0.9);
    // keep: move the position without changing animations (move forward while jumping for a shot or layup).
    if (distance > 0.15 && !keep) this.play(loco || (clips?.run ? moveClip(pace, 0, this.handling) : this.loco), { ts: 1.15 });
  }
  /** Whether this actor is currently dribbling. */
  get handling() { const b = this.ball; return !!b && b.owner === this && b.dribble && b.mode === 'held'; }
  /** Meters traveled per second when the current animation plays at its original speed, based on this character's leg length. */
  clipPace(name) { const c = this.proto?.R?.clips[name]; return c?.userData?.travel ? c.userData.travel * this.hipHeight / c.duration : name === 'jog' ? 2.1 : name === 'slideL' || name === 'slideR' ? 1.7 : 0; }
  /** Match running animations to actual speed and direction: switch clips and adjust playback speed to prevent foot sliding. */
  updateStride(dt) {
    if (!MOVE_CLIPS.has(this.curName)) return;
    const speed = Math.hypot(this.vx, this.vz); let angle = 0;
    this.strideHold = Math.max(0, (this.strideHold || 0) - dt);
    if (this.proto?.R?.clips?.run && speed > 0.3) {
      if (this.mv?.face && !(this.mv.run && this.mv.t < this.mv.dur * 0.7)) { angle = Math.atan2(this.vx, this.vz) - this.yaw; angle = ((angle + Math.PI) % TAU + TAU) % TAU - Math.PI; }
      const next = moveClip(speed, angle, this.handling);
      if (next !== this.curName && !this.strideHold) { this.play(next, { fade: 0.18 }); this.strideHold = 0.2; }
    }
    const pace = this.clipPace(this.curName);
    if (pace) this.cur?.setEffectiveTimeScale?.(THREE.MathUtils.clamp(speed / pace, 0.55, this.curName === 'jog' ? 2.3 : 1.7) * (this.curName === 'jog' && Math.abs(angle) >= 2.2 ? -1 : 1));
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
      if (pose.kind === 'side' && i === 0) continue;
      const [arm, fore, hand] = this.arms[i], sign = i === 0 ? 1 : -1;
      if (pose.kind === 'pass') {
        this._passTarget.copy(this._passChest).addScaledVector(fwd, 0.12 + pose.extension * 0.34).addScaledVector(side, sign * 0.14);
      } else if (pose.kind === 'reach') this._passTarget.copy(pose.target);
      else if (pose.kind === 'side') this._passTarget.copy(this._passChest).addScaledVector(fwd, 0.12).addScaledVector(side, -0.36).add(this._passDown);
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
    this.pose?.restore();
    if (this.mv) {
      const m = this.mv; m.t += dt; const k = m.t / m.dur, px = this.pos.x, pz = this.pos.z;
      this.pos.x = glide(m.x0, m.x1, m.vx || 0, m.dur, k); this.pos.z = glide(m.z0, m.z1, m.vz || 0, m.dur, k);
      if (dt > 0) {
        this.vx = (this.pos.x - px) / dt; this.vz = (this.pos.z - pz) / dt;
        this.updateStride(dt);
      }
      const target = this.passPose && this.passPose.target, face = target && target.pos ? target.pos : target;
      if (face) this.tyaw = Math.atan2(face.x - this.pos.x, face.z - this.pos.z);
      else if (m.run && k < 0.7) this.tyaw = Math.atan2(m.x1 - m.x0, m.z1 - m.z0);
      else if (m.face) this.tyaw = Math.atan2(m.face.x - this.pos.x, m.face.z - this.pos.z);
      else if (Math.hypot(m.x1 - m.x0, m.z1 - m.z0) > 0.15) this.tyaw = Math.atan2(m.x1 - m.x0, m.z1 - m.z0);
      if (m.t >= m.dur) { this.mv = null; if (m.then) m.then(); else if (MOVE_CLIPS.has(this.curName)) this.play(this.idle); }
    } else if (this.look) this.tyaw = Math.atan2(this.look.x - this.pos.x, this.look.z - this.pos.z);
    if (!this.mv) { this.vx = 0; this.vz = 0; }
    let d = this.tyaw - this.yaw; d = ((d + Math.PI) % TAU + TAU) % TAU - Math.PI;
    if (this.turn.value !== this.yaw) { this.turn.value = this.yaw; this.turn.velocity = 0; }
    this.yaw = damp(this.turn, this.yaw + d, 13, dt); this.root.rotation.y = this.yaw;
    this.mixer.update(dt); this.keepFeetUp(); this.levelHead();
    this.armsK += (this.armsT - this.armsK) * Math.min(1, dt * 12);
    if (this.armsK > 0.02) {
      this.root.updateMatrixWorld(true);
      for (const [a, f, h, d1, d2] of this.arms) { aimBone(a, f, _d.copy(d1).normalize().applyAxisAngle(UP, this.yaw), this.armsK); aimBone(f, h, _d.copy(d2).normalize().applyAxisAngle(UP, this.yaw), this.armsK); }
    }
    if (this.passPose) { const p = this.passPose; p.extension += (p.targetExtension - p.extension) * Math.min(1, dt * 32); this.applyPassPose(); }
    this.curlFingers(this.curl * (1 - 0.65 * this.armsK));   // Open the palm slightly when raising the arms for a shot or block.
  }
  curlFingers(amt) {
    if (!this.hands.length) return;
    for (const H of this.hands) for (const c of H.ch) for (const b of c) b.quaternion.copy(b.userData.rq);
    if (amt <= 0.01) return;
    this.root.updateMatrixWorld(true);
    const P = _a, across = _b, dir = _d, palm = _cv, axis = _ax;
    for (const H of this.hands) {
      H.hand.getWorldPosition(P); H.ch[1][0].getWorldPosition(dir).sub(P).normalize();          // Palm → base of middle finger.
      H.ch[3][0].getWorldPosition(across); H.ch[0][0].getWorldPosition(_ex); across.sub(_ex).normalize();   // Base of index finger → base of pinky.
      if (H.side === 'Right') palm.crossVectors(across, dir); else palm.crossVectors(dir, across);      // Palm-facing direction.
      axis.crossVectors(dir, palm).normalize();                                                         // Rotation axis for curling toward the palm.
      for (const c of H.ch) for (let i = 0; i < 3; i++) {
        const b = c[i]; _q.setFromAxisAngle(axis, CURL[i + 1] * amt);
        b.getWorldQuaternion(_w).premultiply(_q); b.parent.getWorldQuaternion(_p).invert(); b.quaternion.copy(_p.multiply(_w)); b.updateMatrixWorld(true);
      }
    }
  }
  /** Slide sideways to (x,z), always facing face; choose a left or right slide from the direction. */
  slideTo(x, z, dur, face) {
    const fx = face.x - this.pos.x, fz = face.z - this.pos.z, fl = Math.hypot(fx, fz) || 1, mx = x - this.pos.x, mz = z - this.pos.z, ml = Math.hypot(mx, mz) || 1;
    const left = (mx * fz - mz * fx) / (fl * ml);   // >0 means toward the actor's left.
    this.moveTo(x, z, dur, { face, loco: Math.abs(left) < 0.45 ? 'jog' : left > 0 ? 'slideL' : 'slideR', then: () => this.play(this.idle) });
  }
  handPos(out) { this.hand.getWorldPosition(out); return out; }
  /** Head's angular difference from upright, in radians. */
  headTilt() { return this.headBone ? _d.copy(this.headUp).applyQuaternion(this.headBone.getWorldQuaternion(_w)).angleTo(UP) : 0; }
  /** Keep the ball from pressing into the face during a shot: push it away from a large head and move both hands with it. */
  clearBallOfHead(ball) {
    if (!this.headBone || !SHOT_CLIPS.has(this.curName)) return;
    const size = this.height * this.root.scale.x, centre = _d.copy(this.headUp).applyQuaternion(this.headBone.getWorldQuaternion(_w)).multiplyScalar(size * 0.2).add(this.headBone.getWorldPosition(_a));
    const near = size * 0.235 + BALL_R, away = _ax.copy(ball).sub(centre), d = away.length();
    if (d >= near || d < 1e-4) return;
    // Push forward in the facing direction and slightly upward, not sideways.
    away.multiplyScalar(1 / d).addScaledVector(_cv.set(Math.sin(this.yaw), 0.25, Math.cos(this.yaw)), 0.8).normalize();
    ball.copy(centre).addScaledVector(away, near);
    const side = this._passSide.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    this.arms.forEach(([arm, fore, hand], i) => {
      const sign = i === 0 ? 1 : -1;
      this._passTarget.copy(ball).addScaledVector(side, sign * BALL_R * 0.75).addScaledVector(_cv, -BALL_R * 0.55);
      this.aimPassArm(arm, fore, hand, this._passTarget, side, sign);
    });
  }
  /** Maximum head tilt during a jump or shot; rotate it back if it exceeds this limit. */
  levelHead(limit = HEAD_LIMIT) {
    if (!this.headBone || !SHOT_CLIPS.has(this.curName)) return;
    this.root.updateMatrixWorld(true);
    const tilt = this.headTilt(); if (tilt <= limit) return;   // _d is the head's current up direction; _w is its current orientation.
    _ax.crossVectors(_d, UP); if (_ax.lengthSq() < 1e-8) return;
    _w.premultiply(_q.setFromAxisAngle(_ax.normalize(), tilt - limit));
    this.headBone.quaternion.copy(this.headBone.parent.getWorldQuaternion(_p).invert().multiply(_w)); this.headBone.updateMatrixWorld(true);
  }
}

export class Ball {
  constructor(scene) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 64; const x = ctx2d(c);
    x.fillStyle = '#e8792b'; x.fillRect(0, 0, 128, 64); x.strokeStyle = '#3a1c08'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(0, 32); x.lineTo(128, 32); x.moveTo(32, 0); x.lineTo(32, 64); x.moveTo(96, 0); x.lineTo(96, 64); x.stroke();
    x.beginPath(); x.ellipse(64, 32, 18, 32, 0, 0, TAU); x.stroke();
    const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 20, 14), new THREE.MeshLambertMaterial({ map: tex }));
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.3, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = 0.014;
    scene.add(this.mesh, this.blob);
    this.pos = this.mesh.position; this.pos.set(0, BALL_R, -5);
    this.mode = 'free'; this.vel = new THREE.Vector3(); this.owner = null; this.dribble = false; this.handAttachment = null; this.ph = 0; this.onBounce = null;
    this._v = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._offset = new THREE.Vector3();
  }
  hold(actor, dribble) { this.catchFrom = this.pos?.clone?.() || null; this.catchT = 0; this.mode = 'held'; this.owner = actor; this.dribble = dribble; this.handAttachment = null; }
  attachToHand(actor, offset = new THREE.Vector3()) { this.hold(actor, false); this.handAttachment = { actor, offset: offset.clone() }; }
  gather(actor, dur) { this.mode = 'gather'; this.owner = actor; this.dribble = false; this.handAttachment = null; this.f = { p0: this.pos.clone(), t: 0, dur }; }
  /**
   * Realistic dribbling: animation data records when and which hand touches the ball; it bounces once between touches.
   * Return false for animations without touch data and use the original fixed rhythm.
   */
  dribbleByTouch(a) {
    const touch = a.cur?.getClip?.().userData?.touch; if (!touch?.length || !a.leftHand) return false;
    const clip = a.cur.getClip(), dur = clip.duration, loop = clip.userData.loop, t = a.cur.time, n = touch.length, hold = 0.075;
    let i = -1; for (let k = 0; k < n; k++) if (touch[k][0] <= t) i = k;
    const prev = i >= 0 ? touch[i] : loop ? touch[n - 1] : touch[0], next = i + 1 < n ? touch[i + 1] : loop ? touch[0] : touch[n - 1];
    const t0 = i >= 0 ? prev[0] : loop ? prev[0] - dur : t, t1 = i + 1 < n ? next[0] : loop ? next[0] + dur : t0;
    const palm = (side, out) => { (side ? a.leftHand : a.hand).getWorldPosition(out); out.x += Math.sin(a.yaw) * 0.1; out.z += Math.cos(a.yaw) * 0.1; out.y = Math.max(BALL_R, out.y - BALL_R * 0.55); return out; };
    const gap = t1 - t0, u = t - t0, p = this.pos, from = this._from ||= new THREE.Vector3();
    if (gap <= hold * 2 || u <= hold || u >= gap - hold) {
      const late = gap > hold * 2 && u >= gap - hold;
      palm(late ? next[1] : prev[1], p); from.copy(p).sub(a.pos); this._down = false;
      return true;
    }
    if (from.lengthSq() < 1e-6 || from.lengthSq() > 2.5) palm(prev[1], from).sub(a.pos);
    const k = (u - hold) / (gap - hold * 2), end = palm(next[1], this._v), fall = Math.abs(1 - 2 * k);
    if (k >= 0.5 && !this._down) { this._down = true; this.onBounce?.(); }
    p.set(THREE.MathUtils.lerp(a.pos.x + from.x, end.x, k), BALL_R + ((k < 0.5 ? a.pos.y + from.y : end.y) - BALL_R) * (1 - (1 - fall) ** 1.35), THREE.MathUtils.lerp(a.pos.z + from.z, end.z, k));
    return true;
  }
  /** Fly to to (a Vector3 or a function returning one) over dur seconds, with arc as the arc height. */
  fly(to, dur, arc, then, onProgress = null) { this.mode = 'fly'; this.f = { p0: this.pos.clone(), to, t: 0, dur, arc, then, onProgress }; this.owner = null; this.handAttachment = null; }
  free(vx, vy, vz) { this.mode = 'free'; this.owner = null; this.handAttachment = null; this.vel.set(vx, vy, vz); }
  update(dt) {
    const p = this.pos;
    if (this.mode === 'gather') {
      const f = this.f; f.t += dt; const k = Math.min(1, f.t / f.dur), eased = k * k * (3 - 2 * k);
      p.lerpVectors(f.p0, this.owner.passBallPos(this._v), eased);
      if (k >= 1) { this.mode = 'held'; this.f = null; }
    } else if (this.mode === 'held') {
      const a = this.owner, h = a.handPos(this._v), fx = Math.sin(a.yaw), fz = Math.cos(a.yaw);
      if (this.handAttachment?.actor === a) {
        p.copy(a.hand.getWorldPosition(this._v)); a.hand.getWorldQuaternion(this._q);
        p.add(this._offset.copy(this.handAttachment.offset).applyQuaternion(this._q));
      } else if (!this.dribble && a.passPose && (a.passPose.kind === 'pass' || a.passPose.kind === 'receive')) p.copy(a.passBallPos(this._v));
      else if (this.dribble && this.dribbleByTouch(a)) { /* Position already calculated. */ }
      else if (this.dribble) {
        const prev = Math.cos(this.ph); this.ph += dt * 7.2; const c = Math.cos(this.ph);
        if (prev * c < 0 && this.onBounce) this.onBounce();
        const top = Math.max(BALL_R + 0.25, h.y - 0.05);
        p.set(h.x + fx * 0.22, BALL_R + (top - BALL_R) * (1 - Math.abs(c)), h.z + fz * 0.22);
      } else { p.set(h.x + fx * 0.12, h.y + 0.06, h.z + fz * 0.12); a.clearBallOfHead?.(p); }
      // Hand switch or catch: ease over 0.12 seconds instead of jumping to the new position.
      if (this.catchFrom && !this.handAttachment) {
        this.catchT += dt; const k = ease(this.catchT / 0.12);
        if (k >= 1 || this.catchFrom.distanceTo(p) > 3.5) this.catchFrom = null; else p.lerpVectors(this.catchFrom, p, k);
      }
    } else if (this.mode === 'fly') {
      const f = this.f; f.t += dt; const k = Math.min(1, f.t / f.dur), to = typeof f.to === 'function' ? f.to() : f.to;
      p.lerpVectors(f.p0, to, k); p.y += Math.sin(k * Math.PI) * f.arc;
      f.onProgress?.(k);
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

// ---------- Court and crowd: hand-painted watercolor style, matching Havenby character art and the sketch lines of its logo ----------
// Havenby CIS colors: paper white, ink black, misty sky blue, window-light yellow, and Havenby pink.
const INK = '#2b2730', PAPER = '#faf8f3', MIST = '#c1cfd0';
function rng(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
/** Draw a slightly wobbly line twice, like a pencil sketch (let the ends overshoot slightly). */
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
/** Watercolor wash: layer very faint circular patches. */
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
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const x = ctx2d(c), R = rng(11);
  const X = (wx) => (wx + 8) / 16 * S, Z = (wz) => (wz + 14) / 16 * S, U = S / 16;
  // Out of bounds: misty sky-blue paper.
  x.fillStyle = MIST; x.fillRect(0, 0, S, S); wash(x, R, S, S, ['#d5e0e0', '#aebfc2', '#e8eeec'], 40, 60, 200, 0.5);
  // Wooden floor: warm watercolor, with each plank drawn as a faint brushstroke.
  const fx0 = X(-7), fz0 = Z(-13), fw = 14 * U, fh = 16 * U;
  x.fillStyle = '#e9bf8c'; x.fillRect(fx0, fz0, fw, fh);
  x.save(); x.beginPath(); x.rect(fx0, fz0, fw, fh); x.clip();
  wash(x, R, S, S, ['#f2d2a6', '#dca874', '#efc995', '#d49a62'], 90, 40, 160, 0.35);
  for (let px = fx0; px < fx0 + fw; px += U * 0.45) { x.globalAlpha = 0.18; x.fillStyle = R() < 0.5 ? '#b77b45' : '#fbe3c0'; x.fillRect(px, fz0, 1.5, fh); }
  x.globalAlpha = 1;
  // Key: Havenby-pink watercolor.
  x.fillStyle = '#d9625c'; x.fillRect(X(-2.45), Z(-13), 4.9 * U, 5.8 * U); wash(x, R, S, S, ['#e47a70', '#c94f55'], 0, 30, 60, 0.4);
  x.save(); x.beginPath(); x.rect(X(-2.45), Z(-13), 4.9 * U, 5.8 * U); x.clip(); wash(x, R, S, S, ['#e8857a', '#c8505a', '#dd6f68'], 60, 20, 70, 0.45); x.restore();
  // Center circle: window-light yellow.
  x.fillStyle = 'rgba(255,214,120,.55)'; x.beginPath(); x.arc(X(0), Z(2), 1.8 * U, Math.PI, Math.PI * 2); x.fill();
  paperGrain(x, R, S, S, 9000, 0.05);
  x.restore();
  // Make the out-of-court floor dark blue; lay down the base, then draw the full court lines with the same random sequence.
  const edgeGap = U * 0.15, edgeWidth = U * 0.15, baselineY = Z(-13);
  x.fillStyle = '#16213D';
  x.fillRect(0, 0, X(-7) - edgeGap, S); x.fillRect(X(7) + edgeGap, 0, S - X(7) - edgeGap, S);
  x.fillRect(X(-7) - edgeGap, 0, X(7) - X(-7) + edgeGap * 2, baselineY - edgeGap);
  // White and ink lines: draw a thick white line first, then a thin ink sketch line with slightly overshooting ends, like the Havenby logo.
  const L = (pts) => { sketchLine(x, pts, R, 9, PAPER, 1); sketchLine(x, pts, R, 3.2, INK, 2); };
  const ext = 10;
  L([[X(-7) - ext, Z(-13)], [X(7) + ext, Z(-13)]]); L([[X(-7), Z(-13) - ext], [X(-7), Z(2) + ext]]); L([[X(7), Z(-13) - ext], [X(7), Z(2) + ext]]);
  L([[X(-2.45), Z(-13)], [X(-2.45), Z(-7.2) + ext]]); L([[X(2.45), Z(-13)], [X(2.45), Z(-7.2) + ext]]); L([[X(-2.45) - ext, Z(-7.2)], [X(2.45) + ext, Z(-7.2)]]);
  L(arcPts(X(0), Z(-7.2), 1.8 * U, 0, Math.PI));
  L([[X(-6.6), Z(-13)], [X(-6.6), Z(-10.2)]].concat(arcPts(X(0), Z(-11.6), 6.75 * U, Math.PI - 0.21, 0.21, 60)).concat([[X(6.6), Z(-10.2)], [X(6.6), Z(-13)]]));
  L(arcPts(X(0), Z(2), 1.8 * U, Math.PI, Math.PI * 2));
  // Center-court lettering: handwritten in ink.
  x.save(); x.translate(X(0), Z(-2.4)); x.rotate(-0.02); x.globalAlpha = 0.22; x.fillStyle = INK; x.font = '900 78px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText('FULL-COURT PEEK', 0, 0); x.restore();
  // Keep the white outer boundary lines from covering the existing inner court lines.
  x.fillStyle = '#ffffff';
  x.fillRect(X(-7) - edgeGap - edgeWidth, 0, edgeWidth, S); x.fillRect(X(7) + edgeGap, 0, edgeWidth, S);
  x.fillRect(X(-7) - edgeGap, baselineY - edgeGap - edgeWidth, X(7) - X(-7) + edgeGap * 2, edgeWidth);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
}

const FAN_SKIN = ['#ecd2bf', '#cc9f7c', '#8f6248', '#6a4a3b'], FAN_HAIR = ['#211d24', '#211d24', '#211d24', '#3b2b25', '#3b2b25', '#68432f', '#68432f', '#a98a5e', '#9aa3ac'];
// Crowd clothing: use muted blue-gray, beige, and charcoal as the base; use only subdued blue and brick red for team fans so they do not compete with players.
const FAN_HOME = '#40618f', FAN_RIVAL = '#96553f';
const FAN_NEUTRAL = ['#6d7687', '#4d566a', '#8b8d92', '#a39c90', '#39425a', '#736c66', '#5d6f7a', '#b3aca0'];
// Stand aisles (texture x coordinates): divide the crowd into sections.
const AISLES = [214, 618, 1430, 1834], AISLE_HALF = 25;
/** Position and size of each row, shared by the texture, crowd, and seats. */
const standRow = (row) => ({ y: 120 + row * 66, sc: 0.72 + row * 0.07 });
const SIGN_CELL_W = 256, SIGN_CELL_H = 128;
const SIGN_TEXT = ['GO HOME!', 'PEEK!', 'D-FENSE', '♥', 'SPLASH!', "LET'S GO", 'MVP', 'OPEN!', '★★★'];
const SIGN_VARIANTS = [0, 1, 2, 4, 5];
/** Nine distinct hand-drawn cheering signs, arranged in one transparent texture atlas. */
function signAtlas() {
  const c = document.createElement('canvas'); c.width = SIGN_CELL_W * 3; c.height = SIGN_CELL_H * 3;
  const x = ctx2d(c), R = rng(89);
  for (let i = 0; i < SIGN_TEXT.length; i++) {
    const ox = i % 3 * SIGN_CELL_W, oy = Math.floor(i / 3) * SIGN_CELL_H, w = 220;
    x.save(); x.translate(ox + SIGN_CELL_W / 2, oy + SIGN_CELL_H / 2); x.rotate((R() - 0.5) * 0.08);
    x.fillStyle = PAPER; x.fillRect(-w / 2, -42, w, 84);
    sketchLine(x, [[-w / 2 - 4, -42], [w / 2 + 4, -42], [w / 2, 42], [-w / 2, 42], [-w / 2, -46]], R, 4.4, INK, 2);
    x.fillStyle = i % 2 ? '#3d639c' : '#b5583b'; x.font = '900 64px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.lineWidth = 6; x.strokeStyle = INK; x.strokeText(SIGN_TEXT[i], 0, 3, 200); x.fillText(SIGN_TEXT[i], 0, 3, 200);
    x.restore();
  }
  x.globalCompositeOperation = 'source-atop';
  wash(x, R, c.width, c.height, ['#fff4dd', '#e4d1b3', '#faf8f3'], 55, 10, 42, 0.12);
  paperGrain(x, R, c.width, c.height, 1200, 0.045);
  x.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t;
}

function faceTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const x = ctx2d(c);
  x.fillStyle = '#211d24'; x.beginPath(); x.ellipse(22, 29, 2.9, 3.9, 0, 0, TAU); x.ellipse(42, 29, 2.9, 3.9, 0, 0, TAU); x.fill();
  x.strokeStyle = 'rgba(33,29,36,.75)'; x.lineWidth = 2; x.lineCap = 'round';
  x.beginPath(); x.moveTo(17, 21); x.quadraticCurveTo(22, 18.5, 26, 20.5); x.moveTo(38, 20.5); x.quadraticCurveTo(42, 18.5, 47, 21); x.stroke();
  x.beginPath(); x.arc(32, 38, 5, 0.25, Math.PI - 0.25); x.stroke();
  x.fillStyle = 'rgba(206,104,96,.28)'; x.beginPath(); x.arc(14, 38, 5, 0, TAU); x.arc(50, 38, 5, 0, TAU); x.fill();
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
}

/** Static stand and stair backdrop with deterministic fan/sign placement; all spectators are rendered as 3D InstancedMesh objects. */
function crowdTexture() {
  const W = 2048, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = ctx2d(c), R = rng(7), F = rng(37), fans = [], signs = [];
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b2233'); g.addColorStop(0.45, '#2b3549'); g.addColorStop(1, '#424e65'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  wash(x, R, W, H, ['#3a465e', '#222b3e', '#4a566d'], 60, 60, 220, 0.3);
  for (let row = 0; row < 6; row++) {
    const { y, sc } = standRow(row), step = 38 * sc;
    x.fillStyle = `rgba(30,36,52,${0.25 + row * 0.05})`; x.fillRect(0, y + 34 * sc, W, 14 * sc);
    x.fillStyle = row % 2 ? 'rgba(197,207,218,.22)' : 'rgba(25,31,47,.2)'; x.fillRect(0, y + 45 * sc, W, 6 * sc);
    x.fillStyle = 'rgba(20,25,40,.22)'; x.fillRect(0, y + 53 * sc, W, 3 * sc);
    for (let px = (row % 2) * step * 0.5 + R() * 10; px < W + 40; px += step * (0.9 + R() * 0.35)) {
      if (R() < 0.025) continue;
      const hy = y + (R() - 0.5) * 6, pick = F(), skin = FAN_SKIN[Math.floor(F() * FAN_SKIN.length)];
      const hair = F() < 0.06 ? null : FAN_HAIR[Math.floor(F() * FAN_HAIR.length)];
      // Most fans on the left are home supporters, most on the right are away supporters, and the rest wear neutral clothes.
      const homeShare = px < W / 2 ? 0.42 : 0.08, rivalShare = px < W / 2 ? 0.08 : 0.42;
      const team = pick < homeShare ? 0 : pick < homeShare + rivalShare ? 1 : 2;
      const top = team === 0 ? FAN_HOME : team === 1 ? FAN_RIVAL : FAN_NEUTRAL[Math.floor(F() * FAN_NEUTRAL.length)];
      const style = Math.floor(F() * 5), raised = F() < 0.08, phase = F() * TAU, speed = 0.65 + F() * 0.8;
      if (AISLES.some((aisle) => Math.abs(px - aisle) < AISLE_HALF + 11 * sc)) continue;
      fans.push({ x: px, y: hy + 10.5 * sc, scale: sc, row, top, skin, hair, team, style,
        shade: 0.7 + row * 0.06, low: row % 2 === 0, sign: -1, raised, phase, speed });
    }
  }
  // Aisle steps.
  for (const aisle of AISLES) {
    x.fillStyle = '#343f55'; x.fillRect(aisle - AISLE_HALF, 96, AISLE_HALF * 2, H - 96);
    for (let y = 96; y < H; y += 16.5) {
      x.fillStyle = 'rgba(158,172,194,.34)'; x.fillRect(aisle - AISLE_HALF, y, AISLE_HALF * 2, 3);
      x.fillStyle = 'rgba(12,16,28,.34)'; x.fillRect(aisle - AISLE_HALF, y + 3, AISLE_HALF * 2, 5);
    }
  }
  const usedFans = new Set();
  for (const [slot, variant] of SIGN_VARIANTS.entries()) {
    const targetX = (slot + 0.5) * W / SIGN_VARIANTS.length;
    let fanIndex = -1, distance = Infinity;
    for (let j = 0; j < fans.length; j++) {
      const d = Math.abs(fans[j].x - targetX);
      if (!usedFans.has(j) && d < distance) { fanIndex = j; distance = d; }
    }
    if (fanIndex >= 0) { fans[fanIndex].sign = variant; fans[fanIndex].low = true; fans[fanIndex].raised = true; usedFans.add(fanIndex); }
    signs.push({ variant, fanIndex });
  }
  fans.sort((a, b) => Number(b.low) - Number(a.low));
  paperGrain(x, R, W, H, 14000, 0.06);
  const texture = new THREE.CanvasTexture(c); texture.encoding = THREE.sRGBEncoding; texture.anisotropy = 4;
  return { texture, faceTexture: faceTexture(), signTexture: signAtlas(), fans, signs, width: W, height: H };
}

export function crowdMaterial(map, uniforms, kind) {
  const isSign = kind === 'sign', isHair = kind === 'hair', isTransparent = isSign || kind === 'face';
  const material = new THREE.MeshStandardMaterial({ map: isSign || kind === 'face' ? map : null, color: 0xbcbcbc, roughness: 1, metalness: 0, envMapIntensity: 0,
    transparent: isTransparent, vertexColors: kind === 'body', alphaTest: isTransparent ? 0.025 : 0, depthWrite: !isTransparent, side: THREE.DoubleSide });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { crowdTime: uniforms.time, crowdIdle: uniforms.idle, crowdTeam: uniforms.team, crowdCheer: uniforms.cheer, crowdStrength: uniforms.strength });
    // GPUs support at most 16 vertex attributes; declare only those needed for each part.
    const own = { arms: 'attribute float crowdRaised;attribute float crowdSide;attribute vec3 crowdSkin;attribute float crowdPart;',
      hair: 'attribute float crowdHasHair;attribute float crowdStyle;attribute float crowdPart;attribute float crowdDarkHair;varying float vCrowdDarkHair;',
      sign: 'attribute float crowdVariant;' }[kind] || '';
    shader.vertexShader = `attribute float crowdPhase;attribute float crowdSpeed;attribute float crowdTeamId;attribute float crowdShade;varying float vCrowdShade;${own}uniform float crowdTime;uniform float crowdIdle;uniform float crowdTeam;uniform float crowdCheer;uniform float crowdStrength;${isSign ? 'varying vec2 vCrowdUv;' : ''}\n` + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float crowdPhaseNow = crowdPhase + crowdTime * crowdSpeed;
      float crowdMatch = 1.0 - step(0.5, abs(crowdTeamId - crowdTeam));
      float crowdMatchedCheer = crowdMatch * crowdCheer * crowdStrength;
      float crowdIdleBob = sin(crowdTime * (5.2 + crowdSpeed) + crowdPhase) * crowdIdle * 0.035;
      float crowdJump = abs(sin(crowdTime * (5.2 + crowdSpeed) + crowdPhase)) * crowdMatchedCheer * 0.17;
      vCrowdShade = crowdShade;
      ${isHair ? 'vCrowdDarkHair = crowdDarkHair;' : ''}
      ${kind === 'arms' ? `
      float crowdArmRaise = max(crowdRaised, step(0.01, crowdMatchedCheer));
      float crowdArmAngle = crowdSide * (0.65 + crowdArmRaise * 1.7);
      transformed.xy = mat2(cos(crowdArmAngle), sin(crowdArmAngle), -sin(crowdArmAngle), cos(crowdArmAngle)) * transformed.xy;
      ` : ''}
      ${kind === 'head' || kind === 'face' || kind === 'hair' ? `
      float crowdNod = max(0.0, sin(crowdPhaseNow * 0.36 - 1.4)) * 0.11;
      transformed.yz = mat2(cos(crowdNod), sin(crowdNod), -sin(crowdNod), cos(crowdNod)) * transformed.yz;
      ` : ''}
      ${kind === 'hair' ? `
      // part: 0 hair, 1 bun, 2 long hair, 3 cap brim; style: 0,1 short, 2 bun, 3 long, 4 baseball cap
      transformed *= crowdHasHair * max(1.0 - step(0.5, crowdPart), 1.0 - step(0.5, abs(crowdStyle - crowdPart - 1.0)));` : ''}
      ${isSign ? `
      float crowdSignSway = sin(crowdPhaseNow) * (crowdIdle * 0.16 + crowdMatchedCheer * 0.26);
      transformed.xy = mat2(cos(crowdSignSway), -sin(crowdSignSway), sin(crowdSignSway), cos(crowdSignSway)) * transformed.xy;
      vCrowdUv = vec2((mod(crowdVariant, 3.0) + mix(0.025, 0.975, uv.x)) / 3.0, (2.0 - floor(crowdVariant / 3.0) + mix(0.025, 0.975, uv.y)) / 3.0);
      ` : ''}
      // apply the offset after the rotation, so arms, hair and signs follow the body when a fan jumps
      transformed.y += crowdIdleBob + crowdJump;
      transformed.x += sin(crowdPhaseNow * 0.72) * crowdIdle * 0.035;
      ${kind === 'arms' ? 'vColor = mix(vColor, crowdSkin, crowdPart);' : ''}
      ${isTransparent ? '' : 'vColor = pow(vColor, vec3(2.2));'}`);
    shader.fragmentShader = `varying float vCrowdShade;\n` + shader.fragmentShader.replace('#include <output_fragment>', 'outgoingLight *= vCrowdShade;\n#include <output_fragment>');
    if (isSign) {
      shader.fragmentShader = `varying vec2 vCrowdUv;\n` + shader.fragmentShader;
      const mapChunk = THREE.ShaderChunk.map_fragment.replace('texture2D( map, vUv )', 'texture2D( map, vCrowdUv )');
      shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', mapChunk);
    }
    if (isHair) {
      shader.fragmentShader = `varying float vCrowdDarkHair;\n` + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace('#include <output_fragment>', 'outgoingLight *= mix(1.0, 0.8, vCrowdDarkHair);\n#include <output_fragment>');
    }
  };
  material.customProgramCacheKey = () => `fcp-crowd-r150b-${kind}`;
  return material;
}

/** Merge several small geometries and record which part each vertex belongs to (crowdPart). */
function mergeCrowdParts(list) {
  const position = [], normal = [], part = [];
  for (const [source, id] of list) {
    const geometry = source.index ? source.toNonIndexed() : source;
    position.push(...geometry.attributes.position.array); normal.push(...geometry.attributes.normal.array);
    for (let i = 0; i < geometry.attributes.position.count; i++) part.push(typeof id === 'function' ? id(geometry.attributes.position.getY(i)) : id);
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  merged.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  merged.setAttribute('crowdPart', new THREE.Float32BufferAttribute(part, 1));
  return merged;
}

/** Upper body with shoulders, waist, and neckline; shade it darker nearer the seats. */
function crowdBodyGeometry() {
  const outline = [[0.15, -0.3], [0.175, -0.2], [0.17, -0.06], [0.2, 0.08], [0.195, 0.14], [0.14, 0.2], [0.075, 0.225], [0.07, 0.25]];
  const geometry = new THREE.LatheGeometry(outline.map(([px, py]) => new THREE.Vector2(px, py)), 12); geometry.scale(1.12, 1, 0.8);
  const color = [], position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i), tone = y > 0.215 ? 0.62 : 0.55 + 0.45 * THREE.MathUtils.smoothstep(y, -0.3, 0.05);
    color.push(tone, tone, tone);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  return geometry;
}

/** 3D stands: a low wall per row to hide lower bodies, plus a seat back for each person, with gaps at the aisles. */
export function crowdStands(assets, walls) {
  const blocks = [], seats = [], edges = [0, ...AISLES.flatMap((aisle) => [aisle - AISLE_HALF, aisle + AISLE_HALF]), assets.width];
  for (const wall of walls) {
    for (let row = 0; row < 6; row++) {
      const { y, sc } = standRow(row), size = sc * 1.25, shade = 0.62 + row * 0.076;
      const base = 4.5 - (y + 10.5 * sc) * 9 / assets.height;
      for (let i = 0; i < edges.length; i += 2) {
        const middle = ((edges[i] + edges[i + 1]) / 2 / assets.width - 0.5) * wall.w, length = (edges[i + 1] - edges[i]) / assets.width * wall.w;
        blocks.push({ wall, x: middle, y: base - 0.35 * size, z: 0.3 * size, w: length, h: 0.3 * size, d: 0.08, color: '#2d374d', shade });
        blocks.push({ wall, x: middle, y: base - 0.19 * size, z: 0.3 * size, w: length, h: 0.035 * size, d: 0.12, color: '#8793a8', shade });
      }
    }
    for (const fan of assets.fans) {
      const size = fan.scale * 1.25;
      seats.push({ wall, x: (fan.x / assets.width - 0.5) * wall.w, y: 4.5 - fan.y * 9 / assets.height - 0.1 * size, z: 0.02, w: 0.5 * size, h: 0.46 * size, d: 0.1, color: '#36425b', shade: fan.shade ?? 1 });
    }
  }
  const build = (name, items) => {
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xbcbcbc }), items.length); mesh.name = name;
    const position = new THREE.Vector3(), scale = new THREE.Vector3(), matrix = new THREE.Matrix4(), turn = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), color = new THREE.Color();
    items.forEach((item, i) => {
      position.set(item.x, item.y, item.z).applyAxisAngle(up, item.wall.ry); position.x += item.wall.x; position.y += 4.2; position.z += item.wall.z;
      matrix.compose(position, turn.setFromAxisAngle(up, item.wall.ry), scale.set(item.w, item.h, item.d)); mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color.set(item.color).convertSRGBToLinear().multiplyScalar(item.shade));
    });
    mesh.frustumCulled = false; return mesh;
  };
  return [build('stand-rails', blocks), build('stand-seats', seats)];
}

export function crowdInstances(assets, uniforms, walls, quality = 'high') {
  const explicitLow = assets.fans.some((fan) => typeof fan.low === 'boolean');
  const orderedFans = explicitLow
    ? [...assets.fans.filter((fan) => fan.low), ...assets.fans.filter((fan) => !fan.low)]
    : [...assets.fans.filter((fan, i) => i % 2 === 0), ...assets.fans.filter((fan, i) => i % 2 !== 0)];
  const lowFans = explicitLow ? orderedFans.filter((fan) => fan.low) : orderedFans.slice(0, Math.ceil(orderedFans.length / 2));
  const entries = walls.flatMap((wall) => orderedFans.map((fan) => ({ fan, wall })));
  const signEntries = entries.filter(({ fan }) => fan.sign >= 0);
  const setAttributes = (geometry, instances) => {
    const values = { crowdPhase: [], crowdSpeed: [], crowdTeamId: [], crowdRaised: [], crowdSide: [], crowdVariant: [], crowdHasHair: [], crowdDarkHair: [], crowdShade: [], crowdStyle: [] }, skin = [], skinColor = new THREE.Color();
    for (const { fan, side = 0 } of instances) {
      values.crowdPhase.push(fan.phase); values.crowdSpeed.push(fan.speed); values.crowdTeamId.push(fan.team);
      values.crowdRaised.push(fan.raised ? 1 : 0); values.crowdSide.push(side); values.crowdVariant.push(fan.sign >= 0 ? fan.sign : 0);
      values.crowdHasHair.push(fan.hair ? 1 : 0);
      values.crowdDarkHair.push(fan.hair === '#211d24' || fan.hair === '#3b2b25' ? 1 : 0);
      values.crowdShade.push(fan.shade ?? 1); values.crowdStyle.push(fan.style ?? 0);
      skinColor.set(fan.skin); skin.push(skinColor.r, skinColor.g, skinColor.b);
    }
    geometry.setAttribute('crowdSkin', new THREE.InstancedBufferAttribute(new Float32Array(skin), 3));
    for (const [name, data] of Object.entries(values)) geometry.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(data), 1));
  };
  const makePart = (name, geometry, material, instances, offset) => {
    setAttributes(geometry, instances);
    const mesh = new THREE.InstancedMesh(geometry, material, instances.length); mesh.name = `crowd-${name}`;
    const position = new THREE.Vector3(), scale = new THREE.Vector3(), matrix = new THREE.Matrix4(), yAxis = new THREE.Vector3(0, 1, 0);
    const topColor = new THREE.Color(), skinColor = new THREE.Color(), hairColor = new THREE.Color();
    for (let i = 0; i < instances.length; i++) {
      const { fan, wall, side = 0 } = instances[i], q = new THREE.Quaternion().setFromAxisAngle(yAxis, wall.ry), local = offset(fan, side), fanScale = fan.scale * 1.25;
      position.set((fan.x / assets.width - 0.5) * wall.w + (local.x || 0) * fanScale, 4.5 - fan.y * 9 / assets.height + local.y * fanScale, local.z * fanScale);
      position.applyAxisAngle(yAxis, wall.ry).add(new THREE.Vector3(wall.x, 4.2, wall.z));
      scale.setScalar(fanScale); matrix.compose(position, q, scale); mesh.setMatrixAt(i, matrix);
      if (name === 'body' || name === 'arms') mesh.setColorAt(i, topColor.set(fan.top));
      else if (name === 'head') mesh.setColorAt(i, skinColor.set(fan.skin));
      else if (name === 'hair') mesh.setColorAt(i, hairColor.set(fan.style === 4 ? fan.top : fan.hair || '#2b2730'));
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.frustumCulled = false;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    return mesh;
  };
  const bodyGeometry = crowdBodyGeometry();
  const headGeometry = new THREE.SphereGeometry(0.2, 14, 10); headGeometry.scale(1, 1.06, 0.98);
  // Hair: cover the back of the head and leave the forehead clear; show the other three parts according to hairstyle.
  const scalp = new THREE.SphereGeometry(0.218, 14, 7, 0, TAU, 0, Math.PI * 0.56); scalp.rotateX(-0.5); scalp.translate(0, 0.012, -0.012);
  const bun = new THREE.SphereGeometry(0.085, 8, 6); bun.translate(0, 0.25, -0.05);
  const longHair = new THREE.SphereGeometry(1, 10, 8); longHair.scale(0.225, 0.27, 0.13); longHair.translate(0, -0.08, -0.11);
  const brim = new THREE.CylinderGeometry(0.165, 0.165, 0.025, 12, 1, false, -Math.PI / 2, Math.PI); brim.scale(1, 1, 1.05); brim.rotateX(0.12); brim.translate(0, 0.105, 0.13);
  const hairGeometry = mergeCrowdParts([[scalp, 0], [bun, 1], [longHair, 2], [brim, 3]]);
  // Arms: a sleeve with a skin-colored hand.
  const sleeve = new THREE.CapsuleGeometry(0.052, 0.2, 3, 8); sleeve.translate(0, -0.1, 0);
  const hand = new THREE.SphereGeometry(0.05, 8, 6); hand.translate(0, -0.265, 0);
  const armGeometry = mergeCrowdParts([[sleeve, 0], [hand, 1]]);
  const faceGeometry = new THREE.PlaneGeometry(0.38, 0.32, 8, 4);
  for (let i = 0; i < faceGeometry.attributes.position.count; i++) {
    const px = faceGeometry.attributes.position.getX(i), py = faceGeometry.attributes.position.getY(i);
    faceGeometry.attributes.position.setZ(i, Math.sqrt(Math.max(0.004, 0.0462 - px * px - py * py)) - 0.235);   // Curve the face mesh to fit against the head.
  }
  const signGeometry = new THREE.PlaneGeometry(1.8, 0.9);
  const armEntries = entries.flatMap((entry) => [{ ...entry, side: -1 }, { ...entry, side: 1 }]);
  const crowd = {
    body: makePart('body', bodyGeometry, crowdMaterial(null, uniforms, 'body'), entries, () => ({ y: -0.08, z: 0 })),
    head: makePart('head', headGeometry, crowdMaterial(null, uniforms, 'head'), entries, () => ({ y: 0.29, z: 0.015 })),
    hair: makePart('hair', hairGeometry, crowdMaterial(null, uniforms, 'hair'), entries, () => ({ y: 0.29, z: 0.015 })),
    arms: makePart('arms', armGeometry, crowdMaterial(null, uniforms, 'arms'), armEntries, (_fan, side) => ({ y: 0.045, z: 0.035 + Math.abs(side) * 0.006, x: side * 0.195 })),
    face: makePart('face', faceGeometry, crowdMaterial(assets.faceTexture, uniforms, 'face'), entries, () => ({ y: 0.29, z: 0.25 })),
    signs: makePart('signs', signGeometry, crowdMaterial(assets.signTexture, uniforms, 'sign'), signEntries, () => ({ y: 1.02, z: 0.055 })),
  };
  const signLowCount = signEntries.filter(({ fan }) => lowFans.includes(fan)).length;
  crowd.parts = [crowd.body, crowd.head, crowd.hair, crowd.arms, crowd.face, crowd.signs];
  crowd.setQuality = (next) => {
    const low = next === 'low';
    const visibleFans = (low ? lowFans.length : orderedFans.length) * walls.length;
    const visibleSigns = low ? signLowCount : signEntries.length;
    for (const part of [crowd.body, crowd.head, crowd.hair, crowd.face]) part.count = visibleFans;
    crowd.arms.count = visibleFans * 2; crowd.signs.count = visibleSigns;
  };
  crowd.setQuality(quality);
  return crowd;
}

/** Defensive stance: lower the center of gravity and spread the arms; use the usual stance if this clip is unavailable. */
const stance = (a) => a.proto?.R?.clips?.guard ? 'guard' : 'ready';

export class World {
  constructor(canvas, quality = 'high') {
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.NoToneMapping; r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    // After a GPU reset (sleep or driver restart), rebuild environment lighting and shadows, and restore texture canvases from backups (canvas-guard.js).
    canvas.addEventListener?.('webglcontextrestored', () => this.restoreGpuResources());
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    const sc = this.scene = new THREE.Scene(); sc.background = new THREE.Color('#1b2233').convertSRGBToLinear(); sc.fog = new THREE.Fog(sc.background.getHex(), 30, 60);
    // Environment lighting: use a virtual interior as the reflection source for softer, more dimensional character shading.
    this.buildEnvironment();
    sc.add(new THREE.HemisphereLight(0xffffff, 0x54483c, 0.7));
    const d = new THREE.DirectionalLight(0xfff6ee, 1.25); d.position.set(-8, 12, 0); d.target.position.set(0, 0, -7); sc.add(d, d.target);
    d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0004; d.shadow.normalBias = 0.03;
    Object.assign(d.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 2, far: 40 }); d.shadow.camera.updateProjectionMatrix();
    const back = new THREE.DirectionalLight(0x9fc4ff, 0.5); back.position.set(3, 7, -16); sc.add(back);   // Backlight from the hoop side to outline the characters.
    this.cam = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
    this.cam.layers.enable(BLOOM_LAYER);
    this.camBase = { pos: new THREE.Vector3(0.4, 6.4, 6.0), at: new THREE.Vector3(0.9, 1.3, -7.6), fov: 46 };
    this.camPeek = { pos: new THREE.Vector3(5.9, 3.1, -3.6), at: new THREE.Vector3(7.9, 1.15, -7.0), fov: 36 };
    this.keyartCamera = { pos: new THREE.Vector3().fromArray(KEYART_CAMERA.position), at: new THREE.Vector3().fromArray(KEYART_CAMERA.target), fov: KEYART_CAMERA.fov };
    this.keyartActive = false; this.keyartFixed = false; this.coverPoseState = createCoverPoseState();
    this.coverBallOffset = new THREE.Vector3(0, 0.04, 0.12);
    this.peekK = 0; this.shake = 0; this._at = new THREE.Vector3();
    // Camera direction: wide (full court during play calls), follow (track the ball), shot (push in while the ball is airborne), celebrate (close-up of the scorer or defender).
    this.camMode = 'wide'; this.star = null; this.celA = 0; this.camT = 0; this.slow = 0; this.ts = 1;
    this.slowEffect = null; this.specialCamera = null; this._introFace = new THREE.Vector3(); this.intro = null; this.flameState = null; this.dunkState = null; this.specialMarkerVisibility = null; this.flameBloomLife = 0; this.flameBloomBase = 0;
    this.particlePool = createParticlePool(quality === 'low'); this.onSpecialComplete = null;
    this.dPos = this.camBase.pos.clone(); this.dAt = this.camBase.at.clone(); this.dFov = this.camBase.fov; this._wp = new THREE.Vector3(); this._wa = new THREE.Vector3();
    this.pipCam = new THREE.PerspectiveCamera(34, 1, 0.1, 60); this.pipCam.position.set(4.4, 2.2, -3.0); this.pipCam.lookAt(7.9, 1.5, -7.0); this.pipRect = null;
    this.crowdUniforms = { time: { value: 0 }, idle: { value: quality === 'low' ? 0 : 1 }, team: { value: -1 }, cheer: { value: 0 }, strength: { value: 0 } };
    this.crowdCheerLife = 0; this.crowdCheerDuration = 1.5; this.crowdQuality = quality;
    const specialParticles = createFlameParticleMaterials();
    this.flameTexture = specialParticles.texture; this.flameParticleMaterial = specialParticles.flame; this.fxMaterial = specialParticles.fx;
    this.buildCourt();
    this.ball = new Ball(sc);
    this.flameLight = new THREE.PointLight(0xff7626, 0, 4, 2); this.flameLight.layers.enable(BLOOM_LAYER); sc.add(this.flameLight);
    this.particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(400 * 3), particleColors = new Float32Array(400 * 3), particleScales = new Float32Array(400);
    for (let i = 0; i < 400; i++) { particlePositions[i * 3 + 1] = -100; particleScales[i] = 1; }
    this.particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    this.particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    this.particleGeometry.setAttribute('particleScale', new THREE.BufferAttribute(particleScales, 1));
    this.particleGeometry.setDrawRange(0, this.particlePool.capacity);
    this.flameParticles = new THREE.Points(this.particleGeometry, this.flameParticleMaterial);
    this.flameParticles.frustumCulled = false; this.flameParticles.renderOrder = 20; this.flameParticles.layers.enable(BLOOM_LAYER); sc.add(this.flameParticles);
    this.flameAccumulator = 0; this.flameFlashLife = 0;
    this.us = []; this.them = []; this.actors = []; this.events = []; this.playT = 0; this.playing = false; this.offensePlay = null; this.openLane = -1; this.shotFocus = null;
    this._v = new THREE.Vector3();
    this.post = new PostProcessing(r, sc, this.cam, quality);
  }
  buildCourt() {
    const sc = this.scene;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshLambertMaterial({ map: courtTexture() }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -6); floor.receiveShadow = true; sc.add(floor);
    const out = new THREE.Mesh(new THREE.PlaneGeometry(60, 50), new THREE.MeshLambertMaterial({ color: 0x16213d })); out.rotation.x = -Math.PI / 2; out.position.set(0, -0.01, -6); sc.add(out);
    const edge = new THREE.Mesh(new THREE.PlaneGeometry(14.15, 0.15), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    edge.rotation.x = -Math.PI / 2; edge.position.set(0, 0.002, 2.075); sc.add(edge);
    const sponsorCanvas = this.courtSponsorCanvas = document.createElement('canvas'); sponsorCanvas.width = sponsorCanvas.height = 1920;
    const sponsorTexture = this.courtSponsorTexture = new THREE.CanvasTexture(sponsorCanvas); sponsorTexture.encoding = THREE.sRGBEncoding;
    const sponsor = this.courtSponsor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ map: sponsorTexture, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    sponsor.rotation.x = -Math.PI / 2; sponsor.position.set(0, 0.004, -6); sponsor.renderOrder = 1; sc.add(sponsor);
    const crowd = crowdTexture(), walls = [{ w: 40, x: 0, z: -18, ry: 0 }, { w: 30, x: -15, z: -6, ry: Math.PI / 2 }, { w: 30, x: 15, z: -6, ry: -Math.PI / 2 }];
    for (const wall of walls) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(wall.w, 9), new THREE.MeshBasicMaterial({ map: crowd.texture, color: 0xd8dde6 }));
      m.position.set(wall.x, 4.2, wall.z); m.rotation.y = wall.ry; sc.add(m);
    }
    this.crowdMeshes = crowdInstances(crowd, this.crowdUniforms, walls, this.crowdQuality);
    sc.add(...crowdStands(crowd, walls), ...this.crowdMeshes.parts);
    // Hoop.
    this.buildHoop();
    const shockwave = this.shockwave = new THREE.Mesh(new THREE.RingGeometry(0.88, 1, 64), new THREE.MeshBasicMaterial({ color: 0xff9a32, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
    shockwave.rotation.x = -Math.PI / 2; shockwave.position.set(HOOP.x, 0.06, HOOP.z); shockwave.visible = false; shockwave.layers.enable(BLOOM_LAYER); sc.add(shockwave);
    // Hand-drawn impact star when a block or steal hits the ball.
    const hc = document.createElement('canvas'); hc.width = hc.height = 256; const hx = ctx2d(hc); hx.translate(128, 128); hx.lineJoin = 'round';
    const star = (r1, r2, fill, stroke) => { hx.beginPath(); for (let i = 0; i < 24; i++) { const r = (i % 2 ? r2 : r1) * (i % 4 === 0 ? 1 : i % 2 ? 1 : 0.84), a = i / 24 * TAU; hx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } hx.closePath(); hx.fillStyle = fill; hx.fill(); if (stroke) { hx.lineWidth = 9; hx.strokeStyle = INK; hx.stroke(); } };
    star(118, 66, '#ffc22e', true); star(74, 42, '#ffffff', false);
    const ht = new THREE.CanvasTexture(hc); ht.encoding = THREE.sRGBEncoding;
    this.hitStar = new THREE.Sprite(new THREE.SpriteMaterial({ map: ht, transparent: true, depthTest: false, depthWrite: false }));
    this.hitStar.renderOrder = 12; this.hitStar.visible = false; this.hitStarLife = 0; sc.add(this.hitStar);
    // Sideline scrolling boards (text is set by setBoards).
    const bc = this.boardCanvas = document.createElement('canvas'); bc.width = 2048; bc.height = 96;
    const bt = this.boardTex = new THREE.CanvasTexture(bc); bt.encoding = THREE.sRGBEncoding; bt.wrapS = THREE.RepeatWrapping; bt.repeat.x = 0.5;
    const bm = new THREE.MeshBasicMaterial({ map: bt });
    const led = (w, x, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.85), bm); m.position.set(x, 0.5, z); m.rotation.y = ry; sc.add(m); };
    led(15, 0, -13.75, 0); led(15, -7.75, -6.2, Math.PI / 2);
    this.setBoards(['FULL-COURT PEEK'], '#ffffff', '#0b1020');
    // Confetti bursting from the hoop on a score.
    const N = 120, fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    this.fx = new THREE.Points(fg, this.fxMaterial); this.fx.frustumCulled = false; this.fx.layers.enable(BLOOM_LAYER);
    this.fxV = new Float32Array(N * 3); this.fxLife = 0; sc.add(this.fx);
    // Opponent's bench.
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.45, 5), new THREE.MeshLambertMaterial({ color: 0x0e1626 })); bench.position.set(10.0, 0.22, -7.0); sc.add(bench);
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.035, 5), new THREE.MeshLambertMaterial({ color: 0xff5a1f })); cushion.position.set(10.0, 0.45, -7.0); sc.add(cushion);
  }
  /** Hoop assembly: glass backboard with white frame, orange target box, lower padding, rim supports, diamond-woven net, padded post, and overhead sign. */
  buildHoop() {
    const sc = this.scene, H = HOOP, zb = H.z - 0.58;
    const mat = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
    const navy = mat(0x0c2145), steel = mat(0xdfe6ee), pad = mat(0x1a55d6), amber = mat(0xffb52e), orange = mat(0xff5a1f), ink = mat(0x161a26);
    const box = (parent, w, h, d, x, y, z, m, rx = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.rotation.x = rx; b.castShadow = true; parent.add(b); return b; };
    const board = this.backboard = new THREE.Group(); board.position.set(0, H.y + 0.5, zb); sc.add(board);
    const W = 2.1, T = 1.28;
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(W, T), new THREE.MeshLambertMaterial({ color: 0xcfe6f2, transparent: true, opacity: 0.62, side: THREE.DoubleSide })); board.add(glass);
    for (const y of [-1, 1]) box(board, W + 0.1, 0.1, 0.09, 0, y * T / 2, 0, steel);
    for (const x of [-1, 1]) box(board, 0.1, T + 0.1, 0.09, x * W / 2, 0, 0, steel);
    // Target box: outline only.
    const sw = 0.66, sh = 0.5, sy = -0.16;
    for (const y of [-1, 1]) box(board, sw + 0.065, 0.065, 0.03, 0, sy + y * sh / 2, 0.03, orange);
    for (const x of [-1, 1]) box(board, 0.065, sh, 0.03, x * sw / 2, sy, 0.03, orange);
    // Lower padding.
    box(board, W + 0.16, 0.15, 0.17, 0, -T / 2 - 0.05, 0, pad);
    for (const x of [-1, 1]) box(board, 0.15, 0.36, 0.17, x * (W / 2 + 0.005), -T / 2 + 0.13, 0, pad);
    // Overhead sign.
    const lc = document.createElement('canvas'); lc.width = 256; lc.height = 112; const lx = ctx2d(lc);
    lx.fillStyle = '#10131c'; lx.fillRect(0, 0, 256, 112); lx.fillStyle = '#ffb52e'; lx.font = 'italic 900 76px system-ui,sans-serif'; lx.textAlign = 'center'; lx.textBaseline = 'middle'; lx.fillText('PEEK', 126, 60);
    const lt = new THREE.CanvasTexture(lc); lt.encoding = THREE.sRGBEncoding;
    box(board, 0.86, 0.42, 0.14, 0, T / 2 + 0.31, -0.02, ink); box(board, 0.08, 0.14, 0.06, 0, T / 2 + 0.08, -0.02, ink);
    const led = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.34), new THREE.MeshBasicMaterial({ map: lt })); led.position.set(0, T / 2 + 0.31, 0.052); board.add(led);
    // Rim and supports.
    const rim = this.rim = new THREE.Group(); rim.position.copy(H); sc.add(rim);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(RIM_R, 0.042, 12, 40), orange); ring.rotation.x = Math.PI / 2; ring.castShadow = true; rim.add(ring);
    box(rim, 0.34, 0.05, 0.2, 0, -0.01, -0.49, orange); box(rim, 0.3, 0.24, 0.05, 0, -0.08, -0.55, orange);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, hook = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), steel); hook.position.set(Math.cos(a) * 0.42, -0.045, Math.sin(a) * 0.42); rim.add(hook); }
    // Diamond-woven net: two sets of ropes cross and narrow toward the bottom.
    const net = this.net = new THREE.Group(); net.position.set(H.x, H.y - 0.05, H.z); sc.add(net);
    const cord = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x8a8f98 }), LV = 6, N = 12, drop = 0.66;
    const at = (a, l) => { const k = l / LV, r = 0.41 - 0.19 * Math.sin(Math.min(1, k * 1.15) * Math.PI / 2) + 0.03 * k * k; return new THREE.Vector3(Math.cos(a / N * TAU) * r, -k * drop, Math.sin(a / N * TAU) * r); };
    for (let i = 0; i < N; i++) for (const dir of [-0.5, 0.5]) {
      const pts = []; for (let l = 0; l <= LV; l++) pts.push(at(i + l * dir, l));
      net.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.0125, 4, false), cord));
    }
    // Post: base, padded upright, and two angled braces supporting the backboard.
    const zp = H.z - 1.72, top = H.y + 0.35;
    box(sc, 1.15, 0.16, 0.8, 0, 0.08, zp, navy);
    box(sc, 0.26, top, 0.26, 0, top / 2, zp, navy);
    box(sc, 0.44, 1.9, 0.44, 0, 1.03, zp, pad); box(sc, 0.46, 0.12, 0.46, 0, 1.62, zp, amber);
    const strut = (y0, y1) => { const dz = zb - 0.06 - zp, dy = y1 - y0, L = Math.hypot(dz, dy); for (const x of [-0.16, 0.16]) box(sc, 0.09, 0.09, L, x, (y0 + y1) / 2, zp + dz / 2, navy, -Math.atan2(dy, dz)); };
    strut(top - 0.12, H.y + 0.78); strut(top - 0.75, H.y + 0.18);
  }
  /** Text on the boards (scrolls continuously sideways). */
  setBoards(texts, fg, bg) {
    const c = this.boardCanvas, x = ctx2d(c); x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = fg; x.font = '900 58px system-ui,sans-serif'; x.textBaseline = 'middle';
    const line = texts.join('   ●   ') + '   ●   '; let w = x.measureText(line).width, px = 0;
    while (px < c.width) { x.fillText(line, px, c.height / 2 + 3); px += w; }
    this.boardTex.needsUpdate = true;
    if (this.courtSponsorCanvas) {
      const sc = this.courtSponsorCanvas, sx = ctx2d(sc), sponsorLine = texts.join('   ');
      sx.clearRect(0, 0, sc.width, sc.height); sx.fillStyle = 'rgba(255,255,255,0.85)'; sx.font = 'italic 900 76px system-ui,sans-serif';
      sx.textAlign = 'center'; sx.textBaseline = 'middle';
      const row = (wx, wz, angle, flipY = false) => { sx.save(); sx.translate((wx + 15) / 30 * sc.width, (wz + 21) / 30 * sc.height); sx.rotate(angle); if (flipY) sx.scale(1, -1); sx.fillText(sponsorLine, 0, 0, 1404); sx.restore(); };
      row(-10.0, -2.5, Math.PI / 2); row(8.1, -5.5, -Math.PI / 2); row(0, 3.0, 0, true);
      this.courtSponsorTexture.needsUpdate = true;
    }
  }
  /** Burst confetti from the hoop. */
  burst(color, random = Math.random) {
    const p = this.fx.geometry.attributes.position, v = this.fxV;
    for (let i = 0; i < p.count; i++) { p.setXYZ(i, HOOP.x, HOOP.y - 0.1, HOOP.z); const a = random() * TAU, r = 2 + random() * 5.2; v[i * 3] = Math.cos(a) * r; v[i * 3 + 1] = 2 + random() * 5; v[i * 3 + 2] = Math.sin(a) * r; }
    p.needsUpdate = true; this.fx.material.color.set(color); this.fxLife = 0.9;
    const scored = new THREE.Color(color).getHex();
    if (this.usColor && scored === this.usColor.getHex()) this.crowdCheer('us', 1);
    else if (this.themColor && scored === this.themColor.getHex()) this.crowdCheer('them', 1);
  }
  /** Create 3 players per team, using different characters for each team. */
  addTeams(usProtos, themProtos, usColor, themColor, modelHeightMultipliers = {}) {
    const mk = (team, color, i) => {
      const side = team ? 'them' : 'us', number = ONLINE_TEAM_NUMBERS[side][i];
      const proto = (team ? themProtos : usProtos)[i];
      const a = new Actor(proto, { height: playerHeight(proto.modelName, modelHeightMultipliers), ring: color, number });
      a.team = team; a.number = number; a.ball = this.ball; this.scene.add(a.root); this.actors.push(a); return a;
    };
    for (let i = 0; i < 3; i++) { this.us.push(mk(0, usColor, i)); this.them.push(mk(1, themColor, i)); }
    for (const a of this.actors) { a.play?.('ready', { force: true, fade: 0 }); a.update?.(0.01); a.plantFeet?.(); }
    // Overhead markers stay with the blue home team and orange away team; mark YOU only on the local seat's team.
    const marker = (color, text, big) => {
      const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; const x = ctx2d(cv), hex = '#' + new THREE.Color(color).getHexString();
      const draw = (label) => {
        x.clearRect(0, 0, cv.width, cv.height); x.fillStyle = hex; x.strokeStyle = INK; x.lineWidth = 6; x.lineJoin = 'round';
        x.beginPath(); x.moveTo(20, big ? 52 : 40); x.lineTo(108, big ? 52 : 40); x.lineTo(64, 120); x.closePath(); x.fill(); x.stroke();
        if (label) { x.fillStyle = hex; x.beginPath(); x.roundRect(8, 4, 112, 44, 14); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.font = '900 30px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, 64, 27); }
      };
      draw(text);
      const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding;
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
      sp.userData.setLabel = (label) => { draw(label); t.needsUpdate = true; };
      sp.renderOrder = 9; return sp;
    };
    const openCv = document.createElement('canvas'); openCv.width = 256; openCv.height = 96;
    const openCtx = ctx2d(openCv);
    openCtx.fillStyle = '#39d98a'; openCtx.strokeStyle = INK; openCtx.lineWidth = 7;
    openCtx.beginPath(); openCtx.roundRect(8, 8, 240, 80, 20); openCtx.fill(); openCtx.stroke();
    openCtx.fillStyle = '#03200f'; openCtx.font = '900 54px system-ui,sans-serif'; openCtx.textAlign = 'center'; openCtx.textBaseline = 'middle'; openCtx.fillText('OPEN!', 128, 49);
    const openTexture = new THREE.CanvasTexture(openCv); openTexture.encoding = THREE.sRGBEncoding;
    for (const a of this.us) {
      const m = a.homeMark = marker(usColor, 'HOME', true); m.position.y = a.height + 0.55; m.scale.setScalar(0.7); a.root.add(m);
      a.openMark = new THREE.Sprite(new THREE.SpriteMaterial({ map: openTexture, depthTest: false, transparent: true }));
      a.openMark.renderOrder = 10; a.openMark.position.y = a.height + 1.45; a.openMark.scale.set(1.35, 0.52, 1); a.openMark.visible = false; a.root.add(a.openMark);
      a.openRing = new THREE.Mesh(new THREE.RingGeometry(0.58, 0.78, 48), new THREE.MeshBasicMaterial({ color: 0x39d98a, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }));
      a.openRing.rotation.x = -Math.PI / 2; a.openRing.position.y = 0.045; a.openRing.renderOrder = 3; a.openRing.visible = false; a.root.add(a.openRing);
    }
    for (const a of this.them) { const m = a.teamMark = marker(themColor, '', false); m.position.y = a.height + 0.4; m.scale.setScalar(0.42); a.root.add(m); }
    this.coverPoses = this.us.map((a, i) => {
      const rig = coverRig(a, ONLINE_TEAM_NUMBERS.us[i]);
      return rig;
    });
    this.formation('us', 0);
    this.ball.hold(this.us[1], true);
  }
  setOnlinePerspective(seat) {
    this.onlineSeat = seat === 0 || seat === 1 ? seat : null;
    const localTeam = this.onlineSeat === 1 ? this.them : this.us;
    const awayTeam = this.onlineSeat === 1 ? this.us : this.them;
    const localMark = this.onlineSeat === 1 ? 'teamMark' : 'homeMark';
    const awayMark = this.onlineSeat === 1 ? 'homeMark' : 'teamMark';
    localTeam.forEach((actor, index) => {
      const marker = actor[localMark];
      marker?.userData.setLabel(index === 1 && this.onlineSeat != null ? 'YOU' : 'HOME');
      marker?.position.set(0, actor.height + 0.55, 0); marker?.scale.setScalar(0.7);
    });
    awayTeam.forEach((actor) => {
      const marker = actor[awayMark];
      marker?.userData.setLabel('');
      marker?.position.set(0, actor.height + 0.4, 0); marker?.scale.setScalar(0.42);
    });
    // Both seats share the same court orientation; the opponent Coach remains on the right sideline.
    this.camBase.pos.set(0.4, 6.4, 6.0); this.camBase.at.set(0.9, 1.3, -7.6);
    this.camPeek.pos.set(5.9, 3.1, -3.6); this.camPeek.at.set(7.9, 1.15, -7.0);
    this.dPos.copy(this.camBase.pos); this.dAt.copy(this.camBase.at); this.dFov = this.camBase.fov;
  }
  setKeyart(active, fixed = false) {
    if (active) this.finishIntro(false);
    fixed = active && fixed;
    if (this.keyartActive === active && this.keyartFixed === fixed) return;
    this.keyartActive = active; this.keyartFixed = fixed;
    Object.assign(this.coverPoseState, { weight: fixed ? 1 : 0, from: fixed ? 1 : 0, target: fixed ? 1 : 0, elapsed: 0, duration: 0 });
    this.clearSpecialEffects();
    this.events.length = 0; this.playing = false; this.offensePlay = null; this.star = null; this.peekK = 0; this.setPeek(0);
    this.camMode = active ? 'keyart' : 'wide'; this.pipRect = null; this.setOpenLane(-1);
    for (const a of this.actors) {
      a.root.visible = !active || a.team === 0;
      if (a.shadow) a.shadow.visible = !active;
      if (a.groundRing) a.groundRing.visible = !active;
      if (a.homeMark) a.homeMark.visible = !active;
      if (a.teamMark) a.teamMark.visible = !active;
      if (a.openMark) a.openMark.visible = false;
      if (a.openRing) a.openRing.visible = false;
    }
    if (!active) {
      this.ball.mesh.visible = this.ball.blob.visible = true;
      if (this.ball.owner === this.us[1]) this.ball.hold(this.us[1], true);
      return;
    }
    this.us.forEach((a, i) => {
      a.pos.fromArray(KEYART_PLAYER_POSITIONS[i]); a.mv = null; a.faceTo(null); a.yaw = a.tyaw = 0; a.armsT = 0; a.clearPassPose();
      a.idle = 'ready'; a.play(a.idle, { force: true, fade: 0.1 });
      if (i === 1) a.setPassPose(null, 'side', 0);
    });
    this.them.forEach((a) => { a.mv = null; a.faceTo(null); });
    this.ball.hold(this.us[1], false); this.ball.mesh.visible = this.ball.blob.visible = false;
    this.dPos.copy(this.keyartCamera.pos); this.dAt.copy(this.keyartCamera.at); this.dFov = this.keyartCamera.fov;
    this.cam.position.copy(this.keyartCamera.pos); this.cam.lookAt(this.keyartCamera.at); this.cam.fov = this.keyartCamera.fov; this.cam.updateProjectionMatrix();
  }
  applyCoverPair(actor, pair, sneak, innocent, weight, rig) {
    if (!pair || pair.length < 2) return;
    for (let i = 0; i < 2; i++) {
      const bone = pair[i], child = pair[i + 1];
      if (!bone || !child) continue;
      bone.getWorldPosition(rig.current[i]); child.getWorldPosition(rig.target[i]);
      rig.current[i].sub(rig.target[i]).negate().normalize();
      if (sneak && sneak[i]) rig.current[i].fromArray(sneak[i]).normalize();
      else rig.current[i].applyAxisAngle(UP, -actor.yaw);
    }
    for (let i = 0; i < 2; i++) {
      const bone = pair[i], child = pair[i + 1];
      if (!bone || !child || !innocent || !innocent[i]) continue;
      rig.target[i].fromArray(innocent[i]).normalize();
      rig.blend.setFromUnitVectors(rig.current[i], rig.target[i]);
      rig.blendStep.identity().slerp(rig.blend, 1 - weight);
      rig.current[i].applyQuaternion(rig.blendStep).applyAxisAngle(UP, actor.yaw);
      aimBone(bone, child, rig.current[i], 1);
    }
  }
  applyCoverPose(rig, weight) {
    const actor = rig.actor, pose = rig.pose;
    this.applyCoverPair(actor, rig.torso, [pose.torso[0]], [pose.torso[1]], weight, rig);
    for (const side of ['Left', 'Right']) {
      const arm = pose.arms[side];
      this.applyCoverPair(actor, rig.arms[side], arm.sneak, arm.innocent, weight, rig);
    }
    if (rig.head) {
      rig.headOffset.copy(rig.headInnocent).slerp(rig.headSneak, weight);
      rig.head.quaternion.multiply(rig.headOffset);
    }
    if (pose.finger && weight > 0) {
      const hand = rig.fingers.find((h) => h.side === pose.finger.side);
      if (hand) {
        rig.direction.fromArray(pose.finger.direction).normalize().applyAxisAngle(UP, actor.yaw);
        for (let i = 0; i < 2; i++) {
          const bone = hand.ch[0][i], child = hand.ch[0][i + 1];
          aimBone(bone, child, rig.direction, weight);
        }
      }
    }
  }
  resize(w, h) {
    this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.W = w; this.H = h;
    this.post.resize(w, h);
    this.camZoom = Math.max(1, 1.7 / (w / h));   // Pull the camera back on narrower screens.
    this.cam.updateProjectionMatrix();
  }
  setQuality(quality) {
    this.crowdUniforms.idle.value = quality === 'low' ? 0 : 1;
    this.crowdMeshes?.setQuality(quality); this.post.setQuality(quality);
    if (this.particlePool) this.particlePool.setLimit(quality === 'low' ? 200 : this.particlePool.capacity);
    if (this.particlePool) this.particleGeometry?.setDrawRange(0, this.particlePool.limit);
  }
  setSlow(multiplier = 1, duration = 0, recovery = 0.16) {
    multiplier = THREE.MathUtils.clamp(multiplier, 0.1, 1);
    if (multiplier === 1 || duration <= 0) {
      this.slowEffect = null; this.slow = 0; this.ts = 1;
      return;
    }
    this.slowEffect = { multiplier, duration, recovery, elapsed: 0 };
    this.slow = duration;
  }
  updateSlow(rdt) {
    const effect = this.slowEffect;
    if (!effect) { this.ts = 1; this.slow = 0; return; }
    effect.elapsed += rdt;
    this.slow = Math.max(0, effect.duration - effect.elapsed);
    if (effect.elapsed < effect.duration) {
      const fadeIn = ease(Math.min(1, effect.elapsed / 0.04));
      this.ts = THREE.MathUtils.lerp(1, effect.multiplier, fadeIn);
    } else {
      const fadeOut = ease(Math.min(1, (effect.elapsed - effect.duration) / Math.max(0.01, effect.recovery)));
      this.ts = THREE.MathUtils.lerp(effect.multiplier, 1, fadeOut);
      if (fadeOut >= 1) { this.slowEffect = null; this.slow = 0; this.ts = 1; }
    }
  }
  setSpecialMarkersVisible(visible) {
    if (!visible) {
      if (this.specialMarkerVisibility) return;
      this.specialMarkerVisibility = [];
      for (const actor of this.actors || []) for (const key of ['homeMark', 'teamMark', 'openMark', 'openRing']) {
        const marker = actor[key];
        if (!marker) continue;
        this.specialMarkerVisibility.push([marker, marker.visible]); marker.visible = false;
      }
      return;
    }
    for (const [marker, wasVisible] of this.specialMarkerVisibility || []) marker.visible = wasVisible;
    this.specialMarkerVisibility = null;
  }
  beginFlameThree(shooter, lane, round, team = 'us', seed = null) {
    this.finishFlameThree(false);
    this.setSpecialMarkersVisible(false);
    const random = createSeededRandom(seed ?? specialSeed(round, lane, team));
    const rimUniforms = [];
    shooter.model.traverse((object) => {
      if (!object.isMesh) return;
      for (const material of [].concat(object.material)) {
        const uniform = material.userData?.fcpRim;
        if (!uniform) continue;
        rimUniforms.push([uniform, uniform.value.clone()]);
        uniform.value.set(0xff7b24);
      }
    });
    this.flameState = { shooter, lane, round, team, random, rimUniforms, stage: 'charge', elapsed: 0, impactSlow: false, emitted: 0, groundDistance: 0, nextGroundDistance: 0 };
    this.setFlameCameraStage('charge');
    this.setSlow(0.25, 0.4, 0.12);
    return this.flameState;
  }
  setFlameCameraStage(stage) {
    const state = this.flameState;
    if (!state) return;
    if (stage === 'charge') {
      const orbitAngle = state.lane === 0 ? -2.35 : state.lane === 2 ? 2.35 : Math.PI;
      this.specialCamera = { stage, targetKind: 'shooter', target: state.shooter, distance: 3.8, height: 1.55, lookHeight: 1.2, fov: 46, orbitAngle };
    } else if (stage === 'flight') {
      const shooter = state.shooter.pos, dx = HOOP.x - shooter.x, dz = HOOP.z - shooter.z, length = Math.hypot(dx, dz) || 1;
      const midX = (shooter.x + HOOP.x) / 2, midZ = (shooter.z + HOOP.z) / 2;
      let sideX = -dz / length, sideZ = dx / length;
      if (sideZ < 0) { sideX = -sideX; sideZ = -sideZ; }
      if (sideZ < 0.08) { sideX = 0; sideZ = 1; }
      this.specialCamera = {
        stage, targetKind: 'court',
        position: new THREE.Vector3(midX + sideX * 6.4, 2.3, midZ + sideZ * 6.4),
        midpoint: new THREE.Vector3(midX, 2.65, midZ), fov: 44, rate: 16,
      };
    } else if (stage === 'impact') {
      this.specialCamera = { stage, targetKind: 'hoop', distance: 4.1, height: 1.35, fov: 50, orbitAngle: state.lane === 0 ? -0.68 : state.lane === 2 ? 0.68 : 0 };
    }
    this.camMode = 'special';
  }
  launchFlameThree() {
    const state = this.flameState;
    if (!state) return;
    state.stage = 'flight';
    this.setFlameCameraStage('flight');
    this.setSlow(0.5, 1.6, 0.12);
    state.lineAngle = Math.atan2(state.shooter.pos.x, state.shooter.pos.z - HOOP.z);
    state.lineRadius = Math.hypot(state.shooter.pos.x, state.shooter.pos.z - HOOP.z);
    state.groundDistance = 0; state.nextGroundDistance = 0;
  }
  spawnFlameParticle(x, y, z, random, life = 0.75, spread = 0.3, rise = 1.2, depthSpread = spread, scale = 1, flameProgress = null) {
    return this.particlePool.spawn({
      x, y, z, vx: (random() - 0.5) * spread, vy: rise + random() * rise,
      vz: (random() - 0.5) * depthSpread, life, maxLife: life, hue: random(), scale, flameProgress,
    });
  }
  impactFlameThree(onSpecialEvent = null) {
    const state = this.flameState;
    if (!state || state.stage === 'impact') return;
    state.stage = 'impact';
    this.setFlameCameraStage('impact');
    this.setSlow(0.2, 0.35, 0.18);
    this.netKick = 1.5; this.burst(0xffa52a, state.random); this.crowdCheer(state.team, 1.5);
    this.shake = 0.35; this.shockwave.visible = true; this.shockwaveLife = 0.42;
    this.shockwave.scale.setScalar(0.65); this.shockwave.material.opacity = 0.9;
    this.flameFlashLife = 0.12;
    this.flameBloomBase = this.post?.bloomPass?.strength ?? 0.16;
    this.post?.setBloomStrength?.(0.6); this.flameBloomLife = 0.5;
    for (let i = 0; i < 180; i++) this.spawnFlameParticle(HOOP.x, HOOP.y - 0.12, HOOP.z, state.random, 0.45 + state.random() * 0.65, 5.8, 2.2 + state.random() * 4.2, 5.8);
    onSpecialEvent?.('impact');
  }
  updateFlameThree(rdt) {
    const state = this.flameState;
    if (state && (state.stage === 'charge' || state.stage === 'flight')) {
      state.elapsed += rdt;
      this.flameAccumulator += rdt;
      while (this.flameAccumulator >= 0.02) {
        this.flameAccumulator -= 0.02;
        const ball = this.ball.pos, random = state.random;
        if (state.stage === 'charge') {
          for (let i = 0; i < 12; i++) {
            const angle = random() * TAU, radius = 0.08 + random() * 0.32;
            this.spawnFlameParticle(ball.x + Math.cos(angle) * radius, ball.y - 0.05 + random() * 0.4, ball.z + Math.sin(angle) * radius,
              random, 0.38 + random() * 0.16, 0.2, 0.08 + random() * 0.12, 0.2, 0.8 + random() * 0.35, random() * 0.2);
          }
        } else {
          const flight = this.ball.mode === 'fly' ? this.ball.f : null;
          for (let i = 0; i < 4; i++) this.spawnFlameParticle(ball.x, ball.y, ball.z, random, 0.28 + random() * 0.18, 0.16, 0.3 + random() * 0.25, 0.16, 1.65 + random() * 0.2, 0);
          for (let i = 0; i < 12; i++) {
            const progress = (i + 1) / 12, distance = FLAME_TRAIL_LENGTH * progress, jitter = (random() - 0.5) * 0.09;
            const point = flameTrailPoint(ball, flight, distance);
            this.spawnFlameParticle(point.x + point.sideX * jitter, point.y, point.z + point.sideZ * jitter,
              random, 0.34 + random() * 0.08, 0.06, 0.08, 0.06, 1.65 - progress * 1.25, progress);
          }
          state.groundDistance += 0.02 * FLAME_GROUND_SPEED;
          while (state.nextGroundDistance <= state.groundDistance) {
            for (const direction of [-1, 1]) {
              const point = flameArcPosition(state, direction, state.nextGroundDistance);
              if (point) this.spawnFlameParticle(point.x, point.y, point.z, random, 0.85, 0.08, 0.05, 0.08, 0.95, 0.55);
            }
            state.nextGroundDistance += FLAME_GROUND_SPACING;
          }
        }
      }
      this.flameLight.position.copy(this.ball.pos);
      this.flameLight.intensity = state.stage === 'charge' ? 1.8 + Math.sin(state.elapsed * 24) * 0.3 : 2.8;
    } else this.flameLight.intensity = Math.max(0, this.flameLight.intensity - rdt * 8);
    const position = this.particleGeometry.attributes.position, color = this.particleGeometry.attributes.color, scale = this.particleGeometry.attributes.particleScale;
    for (let i = 0; i < this.particlePool.capacity; i++) {
      const particle = this.particlePool.particles[i];
      if (!particle.active) { position.setXYZ(i, 0, -100, 0); color.setXYZ(i, 0, 0, 0); scale.setX(i, 0); continue; }
      particle.life -= rdt;
      if (particle.life <= 0) { this.particlePool.release(i); position.setXYZ(i, 0, -100, 0); color.setXYZ(i, 0, 0, 0); scale.setX(i, 0); continue; }
      particle.x += particle.vx * rdt; particle.y += particle.vy * rdt; particle.z += particle.vz * rdt;
      particle.vy += rdt * 0.25;
      position.setXYZ(i, particle.x, particle.y, particle.z);
      const age = 1 - particle.life / particle.maxLife, point = (particle.flameProgress ?? age) * 3, segment = Math.min(2, Math.floor(point)), blend = point - segment;
      const brightness = 0.72 * Math.max(0, 1 - age * 0.35) * Math.max(0.25, 1 - (particle.flameProgress ?? age) * 0.5) * (0.75 + particle.hue * 0.25);
      scale.setX(i, particle.scale ?? 1);
      color.setXYZ(i, THREE.MathUtils.lerp(FLAME_COLORS[segment][0], FLAME_COLORS[segment + 1][0], blend) * brightness,
        THREE.MathUtils.lerp(FLAME_COLORS[segment][1], FLAME_COLORS[segment + 1][1], blend) * brightness,
        THREE.MathUtils.lerp(FLAME_COLORS[segment][2], FLAME_COLORS[segment + 1][2], blend) * brightness);
    }
    position.needsUpdate = true; color.needsUpdate = true; scale.needsUpdate = true;
    if (this.shockwaveLife > 0) {
      this.shockwaveLife = Math.max(0, this.shockwaveLife - rdt);
      const progress = 1 - this.shockwaveLife / 0.42;
      this.shockwave.scale.setScalar(0.65 + progress * 5.2); this.shockwave.material.opacity = 0.9 * (1 - progress);
      if (!this.shockwaveLife) this.shockwave.visible = false;
    }
    if (this.flameFlashLife > 0) this.flameFlashLife = Math.max(0, this.flameFlashLife - rdt);
    if (this.flameBloomLife > 0) {
      this.flameBloomLife = Math.max(0, this.flameBloomLife - rdt);
      const blend = ease(1 - this.flameBloomLife / 0.5);
      this.post?.setBloomStrength?.(THREE.MathUtils.lerp(0.6, this.flameBloomBase, blend));
    }
  }
  finishFlameThree(notify = true) {
    const state = this.flameState;
    if (state) for (const [uniform, color] of state.rimUniforms) uniform.value.copy(color);
    this.flameState = null; this.specialCamera = null; this.flameAccumulator = 0;
    if (this.flameLight) this.flameLight.intensity = 0;
    if (this.particlePool) this.particlePool.clear();
    if (this.particleGeometry) {
      const position = this.particleGeometry.attributes.position, color = this.particleGeometry.attributes.color, scale = this.particleGeometry.attributes.particleScale;
      for (let i = 0; i < 400; i++) { position.setXYZ(i, 0, -100, 0); color.setXYZ(i, 0, 0, 0); scale?.setX(i, 0); }
      position.needsUpdate = true; color.needsUpdate = true; if (scale) scale.needsUpdate = true;
    }
    if (this.shockwave) { this.shockwave.visible = false; this.shockwave.material.opacity = 0; }
    this.shockwaveLife = 0; this.flameFlashLife = 0; this.flameBloomLife = 0;
    this.setSpecialMarkersVisible(true);
    if (this.post?.setBloomStrength) this.post.setBloomStrength(this.flameBloomBase || this.post.bloomPass?.strength || 0.16);
    if (this.camMode === 'special') this.camMode = 'follow';
    if (notify) this.onSpecialComplete?.();
  }
  beginDunk360(shooter, lane, team = 'us', seed = null, onSpecialEvent = null, onComplete = null, onScore = null) {
    this.finishDunk360(false);
    this.setSpecialMarkersVisible(false);
    const root = shooter.root, color = team === 'us' ? this.usColor : this.themColor;
    const start = shooter.pos.clone(); start.y = 0;
    // Jump to roughly shoulder height relative to the hoop; with short arms and a large head, a lower target cannot reach the rim.
    const target = new THREE.Vector3(HOOP.x, Math.max(0.6, HOOP.y - shooter.height * 0.71), HOOP.z + RIM_R + 0.6);
    const back = new THREE.Vector3(start.x - target.x, 0, start.z - target.z), backLength = back.length();
    const takeoff = target.clone().add(backLength > 1e-6 ? back.multiplyScalar(Math.min(DUNK.takeoff, backLength) / backLength) : back);
    takeoff.y = 0;
    const random = createSeededRandom(seed ?? specialSeed(this.offensePlay?.round ?? 0, lane, team));
    this.dunkState = {
      shooter, lane, team, random, color: color?.getHex?.() ?? (team === 'us' ? 0x2f7bff : 0xff5a1f),
      stage: 'charge', elapsed: 0, flightProgress: 0, start, target, takeoff,
      handTarget: new THREE.Vector3(), impactBallStart: new THREE.Vector3(), ballDropTarget: new THREE.Vector3(HOOP.x, HOOP.y - 0.65, HOOP.z),
      saved: {
        position: root.position.clone(), rotation: root.rotation.clone(), scale: root.scale.clone(), visible: root.visible,
        yaw: shooter.yaw, tyaw: shooter.tyaw, armsT: shooter.armsT, curName: shooter.curName, idle: shooter.idle,
        mv: shooter.mv, look: shooter.look, passPose: shooter.passPose,
        rimPosition: this.rim?.position.clone(), rimRotation: this.rim?.rotation.clone(),
        backboardPosition: this.backboard?.position.clone(), backboardRotation: this.backboard?.rotation.clone(),
        netPosition: this.net?.position.clone(), netRotation: this.net?.rotation.clone(), netScale: this.net?.scale.clone(),
      },
      onSpecialEvent, onComplete, onScore,
    };
    shooter.mv = null; shooter.look = null; shooter.clearPassPose?.(); shooter.faceTo?.(null);
    if (start.distanceTo(takeoff) > 0.4) shooter.play?.('jog', { force: true, fade: 0.12, ts: 1.7 });
    if (this.aim) this.endAim();
    // Dribble move.
    const guard = (team === 'us' ? this.them : this.us)?.[lane];
    // Do not let the defender move aside: use consecutive direction changes to fake him out. Feint one way, make him lunge, then burst the other way.
    const side = lane === 2 ? -1 : 1, mid = start.clone().lerp(takeoff, 0.5);
    this.dunkState.guard = guard || null;
    this.dunkState.path = new THREE.CatmullRomCurve3([
      start.clone(), new THREE.Vector3(start.x - side * 0.75, 0, start.z + (takeoff.z - start.z) * 0.12),
      new THREE.Vector3(mid.x + side * 0.85, 0, mid.z), takeoff.clone()], false, 'centripetal');
    if (guard?.pos) {
      guard.mv = null; guard.faceTo?.(null); guard.clearPassPose?.();
      this.dunkState.guardFrom = guard.pos.clone(); this.dunkState.guardBite = new THREE.Vector3(mid.x - side * 0.95, 0, mid.z - 0.1);
      guard.play?.(side > 0 ? 'slideL' : 'slideR', { force: true, fade: 0.08, ts: 1.6 });
    }
    this.dunkState.move = this.pickDunkMove(shooter, side, start, takeoff, random);
    shooter.armsT = 0; this.ball.hold(shooter, true); this.setDunkCameraStage('charge'); this.setSlow(1);
    this.dunkState.trail = this.makeBallTrail();
    onSpecialEvent?.('charge');
    return this.dunkState;
  }
  /** Choose a real dribble move (spin, crossover, or double crossover) and its travel path so the footwork matches; return null if data is missing. */
  pickDunkMove(shooter, side, start, takeoff, random) {
    const clips = shooter.proto?.R?.clips, kind = ['spin', 'burst', 'double'][Math.floor(random() * 3)];
    const gone = Math.hypot(takeoff.x - start.x, takeoff.z - start.z);
    if (!clips?.[kind + 'L']?.userData?.path || gone < 0.8) return null;
    // Choose the left/right version that actually moves toward side (when facing the hoop, animation-left is court -x).
    const swing = (name) => clips[name].userData.path.reduce((m, p) => Math.abs(p[0]) > Math.abs(m) ? p[0] : m, 0);
    const name = Math.sign(swing(kind + 'L')) === -side ? kind + 'L' : kind + 'R', clip = clips[name];
    shooter.play(name, { force: true, once: true, fade: 0.1 }); shooter.cur?.setEffectiveTimeScale(0);
    return { name, clip, path: clip.userData.path, yaw: Math.atan2(takeoff.x - start.x, takeoff.z - start.z), gone };
  }
  placeDunkMove(state, k, out) {
    const { path, yaw, gone } = state.move, f = k * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), w = f - i, last = path[path.length - 1];
    const scale = gone / last[1], x = THREE.MathUtils.lerp(path[i][0], path[i + 1][0], w) * scale, z = THREE.MathUtils.lerp(path[i][1], path[i + 1][1], w) * scale;
    return out.set(state.start.x + Math.sin(yaw) * z + Math.cos(yaw) * x, 0, state.start.z + Math.cos(yaw) * z - Math.sin(yaw) * x);
  }
  /** Dunk trail: a ribbon following the ball, wide at the head, pointed at the tail, and fading toward the back. */
  makeBallTrail() {
    const n = BALL_TRAIL.segments + 1, geometry = new THREE.BufferGeometry(), index = [];
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 6), 3));
    for (let i = 0; i < n - 1; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    geometry.setIndex(index);
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    mesh.name = 'ball-trail'; mesh.frustumCulled = false; mesh.visible = false; mesh.layers.enable(BLOOM_LAYER); this.scene?.add(mesh);
    return { mesh, points: [], time: 0, fade: 1 };
  }
  updateBallTrail(trail, dt, growing) {
    if (!trail) return;
    trail.time += dt;
    if (growing) trail.points.push({ p: this.ball.pos.clone(), t: trail.time }); else trail.fade = Math.max(0, trail.fade - dt / BALL_TRAIL.fade);
    while (trail.points.length && trail.time - trail.points[0].t > BALL_TRAIL.life) trail.points.shift();
    const { mesh, points } = trail; mesh.visible = points.length > 2 && trail.fade > 0;
    if (!mesh.visible) return;
    // Resample as a smooth curve so it has no sharp corners at low frame rates.
    const curve = new THREE.CatmullRomCurve3(points.map((o) => o.p)), n = BALL_TRAIL.segments, position = mesh.geometry.attributes.position, color = mesh.geometry.attributes.color;
    const at = new THREE.Vector3(), tangent = new THREE.Vector3(), view = new THREE.Vector3(), side = new THREE.Vector3(), eye = this.cam?.position || ORIGIN;
    for (let i = 0; i <= n; i++) {
      const u = i / n; curve.getPoint(u, at); curve.getTangent(u, tangent);
      side.crossVectors(tangent, view.subVectors(eye, at)); if (side.lengthSq() > 1e-8) side.normalize();
      const w = BALL_TRAIL.width * u ** 0.8, glow = 1.25 * u ** 1.25 * trail.fade;
      position.setXYZ(i * 2, at.x + side.x * w, at.y + side.y * w, at.z + side.z * w); position.setXYZ(i * 2 + 1, at.x - side.x * w, at.y - side.y * w, at.z - side.z * w);
      // Amber, shifting to warm white near the ball.
      for (const k of [0, 1]) color.setXYZ(i * 2 + k, glow, glow * (0.44 + 0.3 * u), glow * (0.1 + 0.34 * u * u));
    }
    position.needsUpdate = true; color.needsUpdate = true;
  }
  setDunkCameraStage(stage) {
    const state = this.dunkState;
    if (!state) return;
    const { shooter, lane } = state;
    if (stage === 'charge') {
      // Track the entire dunk with one camera on the same side as the shot close-up; do not cut or cross the line.
      this.specialCamera = { stage, targetKind: 'dunkTrack', target: shooter, fov: 44, rate: 9, side: lane === 2 ? -1 : 1, orbitProgress: 0, cut: true };
    } else if (this.specialCamera) this.specialCamera.stage = stage;
    this.camMode = 'special';
  }
  /** Right-hand dribble: as armK goes 0→1, sweep the ball outward from the chest and over the head while turning with the body. */
  updateDunk360Hand(state, armK = 1, slam = 0) {
    const { shooter, handTarget } = state, root = shooter.root, h = shooter.height, yaw = root.rotation.y, k = ease(armK);
    const right = THREE.MathUtils.lerp(0.2, 0.06, k) + Math.sin(k * Math.PI) * 0.42, up = THREE.MathUtils.lerp(h * 0.42, h + 0.3, k), front = THREE.MathUtils.lerp(0.34, 0.16, k);
    handTarget.set(root.position.x + Math.sin(yaw) * front - Math.cos(yaw) * right, root.position.y + up, root.position.z + Math.cos(yaw) * front + Math.sin(yaw) * right);
    if (slam > 0) handTarget.lerp(state.slamPoint ||= new THREE.Vector3(HOOP.x, HOOP.y + 0.34, HOOP.z + 0.12), slam);   // Finish by driving the ball into the hoop.
    shooter.setPassPose?.(handTarget, 'reach');
    root.updateMatrixWorld?.(true);
    shooter.applyPassPose?.();
    root.updateMatrixWorld?.(true);
    if (shooter.handPos) {
      shooter.handPos(this.ball.pos);
      this.ball.pos.x += Math.sin(yaw) * 0.12; this.ball.pos.z += Math.cos(yaw) * 0.12; this.ball.pos.y += 0.1 * k;
    } else this.ball.pos.copy(handTarget);
  }
  /** Hang from the rim with both hands after the dunk: keep hands fixed on the rim and position the body from arm length so it follows the rim as it drops. */
  hangOnRim(state) {
    const { shooter } = state, root = shooter.root, yaw = root.rotation.y, rim = this.rim.position;
    const front = this._hangFront ||= new THREE.Vector3(), side = this._hangSide ||= new THREE.Vector3(), grip = this._hangGrip ||= new THREE.Vector3(), fix = this._hangFix ||= new THREE.Vector3();
    front.set(Math.sin(yaw), 0, Math.cos(yaw)); side.set(Math.cos(yaw), 0, -Math.sin(yaw));
    shooter.clearPassPose(); root.updateMatrixWorld(true);
    const [left, right] = shooter.arms, reach = right[0].getWorldPosition(fix).distanceTo(right[1].getWorldPosition(this._v)) + this._v.distanceTo(right[2].getWorldPosition(grip));
    fix.add(left[0].getWorldPosition(grip)).multiplyScalar(-0.5);                                       // Midpoint between the shoulders.
    fix.add(rim).addScaledVector(front, -RIM_R - reach * 0.9); fix.y -= 0.07;
    root.position.add(fix); root.updateMatrixWorld(true);
    shooter.arms.forEach(([arm, fore, hand], i) => {
      const sign = i === 0 ? 1 : -1, across = 0.17;
      grip.copy(rim).addScaledVector(side, sign * across).addScaledVector(front, -Math.sqrt(RIM_R * RIM_R - across * across) - 0.03); grip.y += 0.06;
      shooter.aimPassArm(arm, fore, hand, grip, side, sign);
    });
  }
  /** Drive the body animation from progress instead of letting the clip play through to landing. */
  setDunkClip(state, f) {
    const a = state.shooter.actions?.runjump; if (!a) return;
    a.setEffectiveTimeScale(0); a.time = THREE.MathUtils.clamp(f, 0, 0.99) * a.getClip().duration;
  }
  updateDunkGroundMarkers(state) {
    const { shooter } = state;
    if (shooter.groundRing) shooter.groundRing.position.y = 0.016 - shooter.root.position.y;
    if (shooter.shadow) shooter.shadow.position.y = 0.012 - shooter.root.position.y;
  }
  launchDunk360() {
    const state = this.dunkState;
    if (!state || state.stage !== 'charge') return false;
    state.stage = 'flight'; state.elapsed = 0;
    state.shooter.root.position.copy(state.takeoff); if (state.shooter.root.rotation) state.shooter.root.rotation.z = 0;
    state.spinStart = state.shooter.root.rotation.y;
    state.shooter.play?.('runjump', { force: true, once: true, fade: 0.14, ts: 1 }); this.setDunkClip(state, DUNK.air0); state.shooter.armsT = 0;
    this.ball.hold(state.shooter, false); this.updateDunk360Hand(state, 0); this.updateDunkGroundMarkers(state);
    this.setDunkCameraStage('flight'); this.setSlow(1); state.onSpecialEvent?.('flight');
    return true;
  }
  impactDunk360() {
    const state = this.dunkState;
    if (!state || state.stage === 'impact') return false;
    state.stage = 'impact'; state.elapsed = 0;
    state.shooter.armsT = 0; state.shooter.root.position.copy(state.target);
    this.updateDunk360Hand(state, 1, 1); state.impactBallStart.copy(this.ball.pos);
    this.ball.mode = 'free'; this.ball.owner = null; this.ball.handAttachment = null; this.ball.vel?.set?.(0, 0, 0);
    this.updateDunkGroundMarkers(state);
    this.setDunkCameraStage('impact'); this.setSlow(1);
    this.netKick = 1.5; this.burst(state.color, state.random); this.crowdCheer(state.team, 1.5);
    this.shake = 0.5; this.shockwave.position.set(state.target.x, 0.06, state.target.z); this.shockwave.visible = true;
    this.shockwave.scale.setScalar(0.45); this.shockwave.material.color?.set?.(state.color); this.shockwave.material.opacity = 1; this.shockwaveLife = 0.55;
    this.flameFlashLife = 0.18; this.flameBloomBase = this.post?.bloomPass?.strength ?? 0.16;
    this.post?.setBloomStrength?.(0.7); this.flameBloomLife = 0.55;
    const points = [];
    for (let i = 0; i < 28; i++) {
      const angle = i / 28 * TAU, radius = 0.45 + state.random() * 0.65;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, 0.08 + state.random() * 0.24, Math.sin(angle) * radius));
    }
    const dustGeometry = new THREE.BufferGeometry().setFromPoints(points);
    const dustMaterial = new THREE.PointsMaterial({ ...(this.flameTexture ? { map: this.flameTexture } : {}), color: 0xb9a58c, size: 0.42, transparent: true, opacity: 0.7, depthWrite: false });
    state.dust = new THREE.Points(dustGeometry, dustMaterial); state.dust.position.set(state.target.x, 0, state.target.z); this.scene?.add(state.dust);
    state.onScore?.(); state.onSpecialEvent?.('impact');
    return true;
  }
  /** Between-the-legs crossover: as k goes 0→1, bounce the ball from right hand to left and back, keeping it below the knees each time. */
  crossoverBall(actor, k) {
    if (k >= 1 || this.ball.owner !== actor) return;
    const swing = Math.cos(Math.max(0, k) * TAU), low = Math.abs(swing), yaw = actor.root.rotation.y, h = actor.height, side = swing * 0.42, front = 0.4;
    this.ball.pos.set(actor.pos.x - Math.cos(yaw) * side + Math.sin(yaw) * front, BALL_R + 0.03 + (h * 0.34 - BALL_R) * low * low, actor.pos.z + Math.sin(yaw) * side + Math.cos(yaw) * front);
    this.ball.catchFrom = null;
  }
  /** Beaten defender: lunge the wrong way → lose balance → fall backward into a seated position → get up after the dunk. */
  updateBeatenGuard(dt) {
    const s = this.dunkState, g = s?.guard; if (!g || !s.guardFrom) return;
    s.guardT = (s.guardT || 0) + dt;
    const bite = THREE.MathUtils.clamp(s.guardT / 0.34, 0, 1), fall = THREE.MathUtils.clamp((s.guardT - 0.36) / 0.42, 0, 1), up = THREE.MathUtils.clamp((s.guardT - 2.0) / 0.5, 0, 1);
    g.pos.lerpVectors(s.guardFrom, s.guardBite, ease(bite)); g.pos.z -= 0.55 * ease(fall);
    const down = fall * fall * (3 - 2 * fall) * (1 - ease(up));
    g.root.rotation.x = -1.32 * down; g.root.rotation.z = (s.lane === 2 ? 1 : -1) * 0.22 * Math.sin(bite * Math.PI) * (1 - down);
    g.pos.y = 0.2 * down + Math.sin(fall * Math.PI) * 0.12;
    g.armsT = fall > 0 && up < 0.3 ? 0.75 : 0;
    if (fall > 0 && !s.guardDown) { s.guardDown = true; g.play?.('defeated', { force: true, once: true, fade: 0.2 }); }
    for (const flat of [g.groundRing, g.shadow]) if (flat) flat.visible = down < 0.05;
  }
  resetBeatenGuard() {
    const g = this.dunkState?.guard; if (!g || !this.dunkState.guardFrom) return;
    g.root.rotation.x = 0; g.root.rotation.z = 0; g.pos.y = 0; g.armsT = 0;
    for (const flat of [g.groundRing, g.shadow]) if (flat) flat.visible = true;
  }
  /** Fooled by a feint: stagger with a side-to-side sway and spread arms for balance. */
  stumble(actor, dir = 1) { if (actor?.root) { this.stumbles ||= new Map(); this.stumbles.set(actor, { t: 0, dir }); } }
  updateMoves(dt) {
    const c = this.crossover;
    if (c) { c.t += dt; if (c.t >= 0.55 || this.ball.owner !== c.actor || !this.ball.dribble) this.crossover = null; else this.crossoverBall(c.actor, c.t / 0.55); }
    if (this.stumbles) for (const [a, s] of this.stumbles) {
      s.t += dt; const k = Math.min(1, s.t / 0.7);
      a.root.rotation.z = s.dir * Math.sin(k * Math.PI * 2.5) * 0.3 * (1 - k); a.armsT = k < 0.55 ? 0.6 : 0;
      if (k >= 1) { a.root.rotation.z = 0; this.stumbles.delete(a); }
    }
  }
  clearMoves() {
    this.crossover = null;
    if (this.stumbles) { for (const a of this.stumbles.keys()) { a.root.rotation.z = 0; a.armsT = 0; } this.stumbles.clear(); }
  }
  updateDunk360(rdt) {
    const state = this.dunkState;
    if (!state) return;
    const { shooter, start, takeoff, target, saved } = state, root = shooter.root;
    state.elapsed += rdt;
    if (state.stage === 'charge') {
      const k = THREE.MathUtils.clamp(state.elapsed / DUNK.drive, 0, 1);
      // 0–0.28 feint → 0.62 crossover through → 1 takeoff point.
      const u = k < 0.28 ? k / 0.28 / 3 : k < 0.62 ? (1 + (k - 0.28) / 0.34) / 3 : (2 + (k - 0.62) / 0.38) / 3;
      const px = root.position.x, pz = root.position.z;
      if (k >= 1) root.position.copy(takeoff); else if (state.move) this.placeDunkMove(state, k, root.position); else state.path.getPoint(u, root.position);
      root.position.y = 0;
      if (this.specialCamera) this.specialCamera.orbitProgress = 0.35 * k;
      const vx = rdt > 0 ? (root.position.x - px) / rdt : 0;
      shooter.yaw = Math.atan2(HOOP.x - root.position.x, HOOP.z - root.position.z); shooter.tyaw = shooter.yaw; root.rotation.y = shooter.yaw;
      // Lean the body with the direction change.
      state.lean = (state.lean || 0) + (THREE.MathUtils.clamp(-vx * Math.cos(shooter.yaw) * 0.1, -0.38, 0.38) - (state.lean || 0)) * Math.min(1, rdt * 16);
      root.rotation.z = state.lean * (1 - THREE.MathUtils.smoothstep(k, 0.8, 1));
      if (state.move) {
        const { clip, yaw } = state.move;
        if (shooter.cur) shooter.cur.time = Math.min(clip.duration - 1e-3, k * clip.duration);
        shooter.yaw = shooter.tyaw = root.rotation.y = yaw; root.rotation.z = 0;
        this.ball.pos.x += root.position.x - px; this.ball.pos.z += root.position.z - pz;
      } else this.crossoverBall(shooter, k / 0.62);
      this.updateBeatenGuard(rdt);
      if (k >= 0.3 && !state.ankle) { state.ankle = true; this.setSlow(0.4, 0.3, 0.18); state.onSpecialEvent?.('ankle'); }
      if (state.elapsed >= DUNK.drive) this.launchDunk360();
    } else if (state.stage === 'flight') {
      this.updateBeatenGuard(rdt);
      const k = THREE.MathUtils.clamp(state.elapsed / DUNK.flight, 0, 1), glide = 1 - (1 - k) ** 1.5, e = ease(k);
      if (k >= 0.3 && !state.apexSlow) { state.apexSlow = true; this.setSlow(0.42, 0.5, 0.25); }
      state.flightProgress = e;
      root.position.set(THREE.MathUtils.lerp(takeoff.x, target.x, glide), target.y * glide + Math.sin(k * Math.PI) * 0.42, THREE.MathUtils.lerp(takeoff.z, target.z, glide));
      root.rotation.y = state.spinStart + TAU * e; shooter.yaw = root.rotation.y;
      this.specialCamera.orbitProgress = 0.35 + 0.65 * k; this.setDunkClip(state, THREE.MathUtils.lerp(DUNK.air0, DUNK.air1, Math.min(1, k * 1.6)));
      this.updateDunk360Hand(state, THREE.MathUtils.clamp((k - 0.05) / 0.6, 0, 1), THREE.MathUtils.smoothstep(k, 0.72, 0.98)); this.updateBallTrail(state.trail, rdt, true); this.updateDunkGroundMarkers(state);
      if (k >= 1) this.impactDunk360();
    } else if (state.stage === 'impact') {
      this.updateBeatenGuard(rdt);
      const hang = DUNK.hang, fall = DUNK.fall, total = hang + fall, t = Math.min(1, state.elapsed / total), settle = THREE.MathUtils.clamp((state.elapsed - hang) / fall, 0, 1);
      const bounce = Math.sin(state.elapsed * 42) * Math.exp(-state.elapsed * 9) * 0.18;
      if (this.rim && saved.rimPosition) this.rim.position.y = saved.rimPosition.y - 0.2 * Math.exp(-state.elapsed * 17) + bounce;
      if (this.backboard && saved.backboardPosition) this.backboard.position.x = saved.backboardPosition.x + Math.sin(state.elapsed * 36) * 0.035 * Math.exp(-state.elapsed * 7);
      if (this.net && saved.netScale) { this.net.scale.set(saved.netScale.x * (1 + bounce), saved.netScale.y * (1 + Math.max(0, bounce) * 2.4), saved.netScale.z * (1 + bounce)); this.net.rotation.z = Math.sin(state.elapsed * 32) * 0.22 * Math.exp(-state.elapsed * 5); }
      const fallEase = settle * settle, swing = Math.sin(Math.min(1, state.elapsed / hang) * Math.PI) * 0.28 * (1 - settle);
      const hung = state.hangAt || target;
      if (settle) root.position.set(hung.x, hung.y * (1 - fallEase), hung.z + 0.35 * settle); else root.position.copy(target);
      root.rotation.y = state.spinStart + TAU; root.rotation.x = -swing; shooter.yaw = root.rotation.y; shooter.tyaw = shooter.yaw;
      // Swing from the rim briefly, then release to land; lower the arms gradually and continue into the landing animation.
      this.setDunkClip(state, THREE.MathUtils.lerp(DUNK.air1, 0.95, settle));
      const ballAt = state.ballNow ||= new THREE.Vector3(); ballAt.copy(this.ball.pos);
      if (!settle && this.rim && shooter.arms?.length === 2) { this.hangOnRim(state); (state.hangAt ||= new THREE.Vector3()).copy(root.position); } else this.updateDunk360Hand(state, 1 - settle);
      this.ball.pos.copy(ballAt);
      // Bring the ball directly above the rim before dropping through the net, rather than passing through the rim's edge.
      const over = THREE.MathUtils.clamp(state.elapsed / 0.07, 0, 1), through = ease(THREE.MathUtils.clamp((state.elapsed - 0.05) / 0.17, 0, 1));
      this.ball.pos.copy(state.impactBallStart).lerp((state.overRim ||= new THREE.Vector3(HOOP.x, HOOP.y + 0.2, HOOP.z)), over).lerp(state.ballDropTarget, through);
      const drop = Math.max(0, state.elapsed - 0.2);   // Continue falling after passing through the net.
      this.ball.pos.y = Math.max(BALL_R, this.ball.pos.y - 4.9 * drop * drop);
      this.updateBallTrail(state.trail, rdt, false);
      this.specialCamera.orbitProgress = 1;
      if (state.dust) state.dust.material.opacity = Math.max(0, 0.7 * (1 - t));
      this.updateDunkGroundMarkers(state);
      if (state.elapsed >= total) this.finishDunk360(true);
    }
  }
  finishDunk360(notify = true) {
    const state = this.dunkState;
    if (!state) { this.setSpecialMarkersVisible(true); return false; }
    const { shooter, saved } = state, root = shooter.root;
    this.resetBeatenGuard(); if (root.rotation) root.rotation.z = 0;
    // After a dunk, leave the player under the hoop instead of teleporting back to the shot location; restore position only if canceled mid-play.
    if (notify) { root.position.y = 0; root.rotation.x = 0; root.rotation.y = state.spinStart ?? saved.yaw; }
    else { root.position.copy(saved.position); root.rotation.copy(saved.rotation); }
    root.scale.copy(saved.scale); root.visible = saved.visible;
    if (shooter.groundRing) shooter.groundRing.position.y = 0.016;
    if (shooter.shadow) shooter.shadow.position.y = 0.012;
    shooter.yaw = notify ? root.rotation.y : saved.yaw; shooter.tyaw = notify ? shooter.yaw : saved.tyaw; shooter.armsT = saved.armsT; shooter.idle = saved.idle;
    shooter.mv = null; shooter.look = null; shooter.passPose = notify ? null : saved.passPose;
    if (!notify && saved.curName) shooter.play?.(saved.curName, { force: true, fade: 0.05 });
    if (this.rim && saved.rimPosition) { this.rim.position.copy(saved.rimPosition); this.rim.rotation.copy(saved.rimRotation); }
    if (this.backboard && saved.backboardPosition) { this.backboard.position.copy(saved.backboardPosition); this.backboard.rotation.copy(saved.backboardRotation); }
    if (this.net && saved.netPosition) { this.net.position.copy(saved.netPosition); this.net.rotation.copy(saved.netRotation); this.net.scale.copy(saved.netScale); }
    if (state.trail) { const { mesh } = state.trail; this.scene?.remove(mesh); mesh.geometry.dispose(); mesh.material.dispose(); }
    if (state.dust) { this.scene?.remove(state.dust); state.dust.geometry.dispose(); state.dust.material.dispose(); }
    this.ball.free?.(0.4, notify ? 2.2 : -1.2, 0.6); this.netKick = 0; this.dunkState = null; this.specialCamera = null;
    if (this.camMode === 'special') this.camMode = 'follow';
    this.setSpecialMarkersVisible(true); this.setSlow(1);
    if (notify) state.onComplete?.();
    return true;
  }
  clearSpecialEffects() {
    this.clearMoves(); this.endAim(); this.finishStop(false);
    this.finishDunk360(false); this.finishFlameThree(true); this.slowEffect = null; this.slow = 0; this.ts = 1;
    this.fxLife = 0; if (this.fx) this.fx.material.opacity = 0;
  }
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
  /** Move both teams to their opening positions. off: 'us' or 'them' on offense; dur: seconds to get there. */
  formation(off, dur, seed = null, instantBall = false) {
    const O = off === 'us' ? this.us : this.them, D = off === 'us' ? this.them : this.us, so = this.spots(true), sd = this.spots(false);
    const random = seed == null ? Math.random : seededRandom(seed);
    this.clearSpecialEffects();
    this.events.length = 0; this.playing = false; this.offensePlay = null; this.defenseTiming = null; this.setOpenLane(-1); this.camMode = 'wide';
    for (let i = 0; i < 3; i++) {
      const o = O[i], g = D[i];
      o.clearPassPose(); g.clearPassPose();
      o.idle = i === 1 ? 'dribble' : 'ready'; g.idle = stance(g); o.armsT = 0; g.armsT = 0; o.home = so[i]; g.home = sd[i];
      o.faceTo(HOOP); g.faceTo(o.pos);
      if (dur > 0) { 
        // Set the time to return based on distance instead of sprinting at 10 meters per second.
        const time = (a, spot) => Math.max(dur * (0.75 + 0.25 * random()), Math.min(1.8, Math.hypot(spot[0] - a.pos.x, spot[1] - a.pos.z) / 4.6));
        o.moveTo(so[i][0], so[i][1], time(o, so[i])); g.moveTo(sd[i][0], sd[i][1], time(g, sd[i]), { then: () => g.play(g.idle) }); }
      else { o.pos.set(so[i][0], 0, so[i][1]); g.pos.set(sd[i][0], 0, sd[i][1]); o.play(o.idle, { fade: 0 }); g.play(g.idle, { fade: 0 }); }
    }
    const h = O[1];
    if (dur > 0 && !instantBall && this.ball.owner !== h) this.ball.fly(() => h.handPos(this._v), Math.min(0.7, dur), 1.2, () => this.ball.hold(h, true)); else this.ball.hold(h, true);
  }
  runIntro(offense = 'us', onShot = null, onDone = null) {
    this.finishIntro(false);
    const line = (team, sign) => team.forEach((a, i) => {
      const order = 2 - i;
      a.mv = null; a.clearPassPose(); a.armsT = 0; a.faceTo(null);
      // Walk in from the sideline inside the court (the sideline board is at x = -7.75; farther out would pass through the wall).
      a.pos.set(sign * (4.5 + order * 1.1), 0, -4.4);
      a.introPlan = { x: sign * (1.2 + order * 1.1), z: -4.4, start: (sign < 0 ? 0.05 : 1.85) + order * 0.1, dur: 1.45, started: false };
      a.play(a.idle === 'dribble' ? 'dribble' : 'ready', { force: true, fade: 0 });
    });
    line(this.us, -1); line(this.them, 1);
    this.intro = { t: 0, shot: -1, offense, broke: false, onShot, onDone };
    this.setSpecialMarkersVisible(false);
    this.camMode = 'intro';
  }
  /** Keep players moving while the coach calls a play: off-ball players reposition, defenders slide along, and the carrier makes a small lateral dribble. */
  updateIdleLife(dt) {
    if (this.playing || this.intro || this.keyartActive || this.camMode !== 'wide' || !this.actors.length) return;
    const O = this.ball.owner?.team === 1 ? this.them : this.us, D = O === this.us ? this.them : this.us;
    if (!O[1]?.proto?.R?.clips?.run || !O[1].home) return;
    this.lifeT = (this.lifeT ?? 0.4) - dt;
    if (this.lifeT > 0) return;
    const i = this.lifeI = ((this.lifeI ?? 0) + 1 + Math.floor(Math.random() * 2)) % 3, o = O[i], g = D[i];
    this.lifeT = 0.45 + Math.random() * 0.5;
    if (o.mv || g.mv || !o.home || !g.home) return;
    const wide = i === 1 ? 0.55 : 0.8, side = o.pos.x - o.home[0] > 0 ? -1 : 1, dx = side * wide * (0.6 + Math.random() * 0.4), dz = i === 1 ? 0 : (Math.random() - 0.5) * 0.9;
    o.moveTo(o.home[0] + dx, o.home[1] + dz, 0.6, { face: HOOP });
    g.slideTo(g.home[0] + dx * 0.85, g.home[1] + dz * 0.5, 0.62, o.pos);
  }
  /** Shot animation: use a real jump shot or layup and align its release frame with lead seconds; use the fallback animation if unavailable. */
  playShot(actor, real, plain, lead, ts) {
    if (actor.proto?.R?.clips?.[real]) actor.play(real, { once: true, fade: 0.08, ts: THREE.MathUtils.clamp(0.4 / Math.max(0.1, lead), 0.6, 1.8) });
    else actor.play(plain, { once: true, fade: 0.08, ts });
  }
  /** After a score or defensive stop, give each winner a different celebration and each loser a different frustrated reaction. */
  react(winners, losers, star, random = Math.random) {
    const rnd = typeof random === 'function' ? random : Math.random, rich = (a, name) => a.proto?.R?.clips?.[name];
    const good = pickReactions(CELEBRATIONS, winners.length, rnd), bad = pickReactions(LETDOWNS, losers.length, rnd);
    const act = (a, name, plain) => {
      const clip = rich(a, name) ? name : plain;
      a.look = null; a.clearPassPose?.(); a.armsT = 0;
      a.play(clip, { once: true, ts: clip === 'defeated' ? 1.6 : 1 });
    };
    winners.forEach((a, i) => act(a, good[i], 'cheer')); losers.forEach((a, i) => act(a, bad[i], 'defeated'));
  }
  updateIntro(rdt) {
    const s = this.intro;
    if (!s) return;
    s.t += rdt;
    for (const a of [...this.us, ...this.them]) {
      const plan = a.introPlan;
      if (plan && !plan.started && s.t >= plan.start) {
        plan.started = true;
        a.moveTo(plan.x, plan.z, plan.dur, { then: () => { a.faceTo(this._introFace.set(a.pos.x * 0.6, 0, 4)); a.play(a.idle); } });
      }
    }
    const shot = s.t < 1.9 ? 0 : s.t < 3.5 ? 1 : 2;
    if (shot !== s.shot) { s.shot = shot; s.cut = true; s.onShot?.(shot); }
    if (shot === 2 && !s.broke) { s.broke = true; this.formation(s.offense, 1.3); this.camMode = 'intro'; this.setSpecialMarkersVisible(false); }
    if (s.t >= 5) this.finishIntro(true);
  }
  finishIntro(notify = true) {
    const s = this.intro;
    if (!s) return false;
    this.intro = null;
    for (const a of [...this.us, ...this.them]) { a.introPlan = null; a.mv = null; }
    this.formation(s.offense, 0);
    if (this.camMode === 'intro') this.camMode = 'wide';
    this.setSpecialMarkersVisible(true);
    if (notify) s.onDone?.();
    return true;
  }
  /** Give this team's ball carrier (middle-lane #7/#8) the ball; do nothing if they already have it, and return whether ownership changed. */
  holdCarrier(team) {
    const carrier = (team === 'them' ? this.them : this.us)[1];
    if (!carrier || (this.ball.owner === carrier && this.ball.mode === 'held')) return false;
    this.ball.hold(carrier, true);
    return true;
  }
  at(t, fn) { this.events.push({ t, fn }); this.events.sort((a, b) => a.t - b.t); }
  setOpenLane(lane, team = 'us') {
    this.openLane = lane;
    this.openTeam = team;
    for (const [name, actors] of [['us', this.us], ['them', this.them]]) actors.forEach((a, i) => {
      const active = name === team && i === lane;
      if (a.openMark) a.openMark.visible = active;
      if (a.openRing) { a.openRing.visible = active; a.openRing.scale.setScalar(1); a.openRing.material.opacity = 0.8; }
    });
  }
  focusShot(actor) {
    if (this.shotFocus?.actor === actor) { this.shotFocus.target = 1; return; }
    this.clearShotFocus();
    this.shotFocus = { actor, scale: actor.root.scale.clone(), amount: 0, target: 1 };
  }
  /** Shot/defense timing: cut straight to a close-up. kind: 'shoot' shows the shooter; 'block' shows the defender and shooter. */
  aimAt(kind, lane, team = 'us') {
    const O = team === 'us' ? this.us : this.them, D = team === 'us' ? this.them : this.us, side = lane === 2 ? -1 : 1;
    this.aim = { kind, shooter: O[lane] || O[1], guard: D[lane] || D[1], passer: O[1], side, cut: true };
    this.camMode = 'aim'; this.setSpecialMarkersVisible(false);
  }
  endAim() {
    if (!this.aim) return;
    this.aim = null; this.actors.forEach((o) => { o.root.visible = true; }); this.setSpecialMarkersVisible(true); if (this.camMode === 'aim') this.camMode = 'shot';
  }
  clearShotFocus(actor = null) {
    if (!this.shotFocus || actor && this.shotFocus.actor !== actor) return;
    this.shotFocus.target = 0;
  }
  laneAtScreen(clientX, clientY, team = 'us') {
    const players = team === 'them' ? this.them : this.us;
    if (!players.length) return -1;
    const rect = this.renderer.domElement.getBoundingClientRect(), point = new THREE.Vector3(), max = Math.max(54, rect.width * 0.055);
    let lane = -1, nearest = max;
    this.cam.updateMatrixWorld(true);
    players.forEach((a, i) => {
      a.root.getWorldPosition(point); point.y += a.height * 0.55; point.project(this.cam);
      const x = rect.left + (point.x + 1) * rect.width / 2, y = rect.top + (1 - point.y) * rect.height / 2, d = Math.hypot(clientX - x, clientY - y);
      if (point.z >= -1 && point.z <= 1 && d < nearest) { nearest = d; lane = i; }
    });
    return lane;
  }
  runOffense(plannedLane, openLane, on, three = false, options = {}) {
    this.clearSpecialEffects();
    this.events.length = 0; this.playT = 0; this.playing = true; this.offensePlay = null; this.defenseTiming = null; this.setOpenLane(-1); this.camMode = 'follow';
    for (const p of this.actors) p.clearPassPose();
    const team = options.team === 'them' ? 'them' : 'us';
    const offense = team === 'us' ? this.us : this.them, defense = team === 'us' ? this.them : this.us;
    const window = options.window || openWindow(plannedLane, openLane);
    this.openStart = window.start; this.openEnd = window.end;
    const state = this.offensePlay = { plannedLane, openLane, window, on, three, team, round: options.round, seed: options.seed, guarded: !!options.guarded, online: !!options.online, trace: !!options.trace, tolerance: options.tolerance || 0, random: options.seed == null ? Math.random : seededRandom(options.seed), autoPass: options.autoPass !== false, stage: 'pass', passRequested: false, shotAnimationStarted: false, shotAnimationDone: false, shotCallbacks: [] };
    if (state.trace) console.info('[online:world] tactic started', { round: state.round, team, plannedLane, openLane, window, seed: options.seed, autoPass: state.autoPass });
    const receiver = offense[openLane], defender = defense[openLane], ax = LANE_X[openLane];
    // Create the opening instead of having the defender step aside: crossover with the middle carrier, cut behind the defender from the wings, or fake a cut and pull out for a three.
    state.move = openLane === 1 ? 'crossover' : three ? 'stepback' : 'backdoor';
    offense.forEach((a, i) => {
      a.idle = i === 1 ? 'dribble' : 'ready'; a.faceTo(HOOP);
      if (i !== 1) a.play('ready');
    });
    defense.forEach((a, i) => { a.idle = stance(a); a.faceTo(offense[i].pos); });
    this.ball.hold(offense[1], true);
    this.at(0.2, () => {
      offense.forEach((a, i) => { if (i !== 1 && i !== plannedLane) a.moveTo(i === 1 ? -2.4 : LANE_X[i] * 1.2, i === 1 ? -5.6 : -9.0, 1.1, { face: HOOP }); });
      defense.forEach((a, i) => { if (i !== openLane) a.slideTo(offense[i].pos.x * 0.9, offense[i].pos.z - 0.4, 0.75, offense[i].pos); });
    });
    // Have the ball carrier dribble a step toward the open lane while the defender follows.
    if (openLane !== 1 && offense[1].proto?.R?.clips?.run) this.at(0.22, () => { if (!state.passRequested) { offense[1].moveTo(Math.sign(ax) * 0.6, -4.7, 0.5, { face: HOOP }); defense[1].slideTo(Math.sign(ax) * 0.5, -6.3, 0.5, offense[1].pos); } });
    if (!state.guarded) {
      // Setup: the defender closes in first. Before a backdoor cut, move out to ask for the ball and draw him across the passing lane; before a three, cut inward so he retreats with you.
      const setup = Math.max(0.06, window.start - 0.42);
      this.at(setup, () => {
        if (state.passRequested) return;
        if (state.move === 'backdoor') { receiver.moveTo(ax * 1.02, -6.3, 0.36, { face: offense[1].pos }); defender.slideTo(ax * 0.84, -5.9, 0.38, receiver.pos); }
        else if (state.move === 'stepback') { receiver.moveTo(ax * 0.78, -8.1, 0.36, { face: HOOP }); defender.slideTo(ax * 0.68, -9.1, 0.38, receiver.pos); }
        else defender.slideTo(offense[1].pos.x, offense[1].pos.z - 1.15, 0.36, offense[1].pos);
      });
    }
    if (!state.guarded) this.at(window.start, () => {
      if (!state.passRequested) {
        this.setOpenLane(openLane, team);
        // The defender lunges the wrong way, stumbles, then turns to chase.
        const wrong = openLane === 1 ? (window.start * 100 % 2 < 1 ? -1 : 1) : Math.sign(ax);
        if (openLane === 1) {
          const carrier = offense[1], move = wrong > 0 ? 'doubleR' : 'doubleL';
          if (carrier.proto?.R?.clips?.[move]) { carrier.moveTo(carrier.pos.x - wrong * 0.45, carrier.pos.z - 0.5, 0.6, { face: HOOP }); carrier.play(move, { once: true, fade: 0.1, ts: 1.5 }); }
          else this.crossover = { actor: carrier, t: 0 };
          defender.slideTo(carrier.pos.x + wrong * 1.15, carrier.pos.z - 0.75, 0.34, receiver.pos);
        } else if (state.move === 'backdoor') {
          // While he is still contesting the passing lane, the player cuts behind him to the basket.
          receiver.moveTo(ax * 0.5, -9.2, 0.5, { face: HOOP }); defender.slideTo(ax * 0.7, -5.4, 0.34, offense[1].pos);
          this.at(this.playT + 0.5, () => { if (this.offensePlay === state && state.stage !== 'shot') defender.moveTo(ax * 0.74, -7.9, 0.7, { face: receiver.pos }); });
        } else {
          // While he retreats toward the basket, the player pulls back to the three-point line.
          receiver.moveTo(ax * 0.98, -7.3, 0.42, { face: HOOP }); defender.slideTo(ax * 0.5, -9.7, 0.36, receiver.pos);
          this.at(this.playT + 0.55, () => { if (this.offensePlay === state && state.stage !== 'shot') defender.moveTo(ax * 0.72, -8.5, 0.6, { face: receiver.pos }); });
        }
        this.stumble(defender, wrong);
        on('open', openLane); on('juke', openLane);
      }
    });
    if (!state.guarded) this.at(window.end, () => { this.setOpenLane(-1); if (!state.passRequested) on('closed', openLane); });
    if (state.autoPass) {
      const autoPassTime = state.online ? Math.min(PASS_DEADLINE, Math.max(window.start, window.end - 0.02)) : PASS_DEADLINE;
      const autoPassLane = state.online ? openLane : automaticPassLane(plannedLane);
      this.at(autoPassTime, () => { if (!state.passRequested) this.passOffense(autoPassLane, this.playT); });
    }
  }
  passOffense(lane, passTime = this.playT) {
    const state = this.offensePlay;
    if (!state || state.passRequested || state.stage !== 'pass' || lane < 0 || lane > 2) return false;
    state.passRequested = true; state.stage = 'travel'; this.setOpenLane(-1);
    const O = state.team === 'us' ? this.us : this.them;
    const { on, three, openLane, window } = state;
    const valid = state.guarded ? lane === state.plannedLane : passIsOpen(lane, openLane, passTime, window, state.tolerance);
    state.passValid = valid;
    if (state.trace) console.info('[online:world] pass processed', { round: state.round, lane: lane + 1, passTime, openLane: openLane + 1, window, valid });
    on('pass', lane, passTime, valid);
    if (!valid) {
      this.runPlay(state.team, lane, false, (ev, how) => { this.offensePlay = null; this.setOpenLane(-1); on(ev, how); }, three, 'block', false, false, state.random, false);
      return true;
    }
    const from = O[1], to = O[lane], ball = this.ball, v = this._v, start = this.playT;
    const caught = () => {
      if (this.offensePlay !== state) return;
      to.setPassExtension(0.38); ball.hold(to, false); state.stage = 'shoot'; on('catch', lane);
      if (state.trace) console.info('[online:world] catch processed', { round: state.round, lane: lane + 1, playT: this.playT });
      this.at(this.playT + 0.16, () => to.clearPassPose());
    };
    if (lane === 1) {
      this.at(start + 0.12, caught);
      return true;
    }
    this.at(start + 0.02, () => {
      from.faceTo(to.pos); to.faceTo(from.pos); from.setPassPose(to, 'pass'); to.setPassPose(from, 'receive', 1); ball.gather(from, 0.06);
      this.at(this.playT + 0.055, () => from.setPassExtension(1));
      this.at(this.playT + 0.14, () => {
        from.setPassExtension(1); from.applyPassPose(); ball.pos.copy(from.passBallPos(v));
        ball.fly(() => to.passPose ? to.passBallPos(v) : to.handPos(v), 0.38, state.move === 'backdoor' ? 1.0 : 0.55, caught);
      });
      this.at(this.playT + 0.26, () => {
        from.clearPassPose();
        // Reposition after passing instead of dribbling in place; his defender slides along with him.
        from.idle = 'ready'; from.moveTo(-Math.sign(LANE_X[lane]) * 1.5, -6.7, 0.75, { face: HOOP });
        const mark = (state.team === 'us' ? this.them : this.us)[1]; mark?.slideTo?.(-Math.sign(LANE_X[lane]) * 1.1, -7.9, 0.8, from.pos);
      });
    });
    return true;
  }
  shootOffense(lane, made, on, three = false, options = {}) {
    const state = this.offensePlay;
    if (!state || state.stage !== 'shoot') return false;
    state.stage = 'shot'; state.shotAnimationStarted = true; state.shotAnimationDone = false; state.shotCallbacks ||= [];
    if (options.onComplete) state.shotCallbacks.push(options.onComplete);
    this.setOpenLane(-1);
    const O = state.team === 'us' ? this.us : this.them, D = state.team === 'us' ? this.them : this.us;
    const shooter = O[lane], guard = D[lane], ball = this.ball, ax = LANE_X[lane], wing = lane !== 1;
    const rim = new THREE.Vector3(HOOP.x, HOOP.y + 0.3, HOOP.z), miss = new THREE.Vector3(HOOP.x + (ax >= 0 ? 0.75 : -0.75), HOOP.y + 0.05, HOOP.z + 0.35);
    const start = this.playT, flight = three ? 0.8 : 0.68;
    let special = options.special === 'flame3' && three ? 'flame3' : options.special === 'dunk360' && !three ? 'dunk360' : null;
    const actualMade = () => state.authoritativeOutcome == null ? made : state.authoritativeOutcome === 'score';
    const beginFlameCharge = () => {
      if (special !== 'flame3' || state.flameChargeStarted) return;
      state.flameChargeStarted = true;
      this.clearShotFocus(shooter);
      this.beginFlameThree(shooter, lane, options.round ?? state.round, state.team, options.seed);
      options.onSpecialEvent?.('ignite');
    };
    const beginDunkCharge = () => {
      if (special !== 'dunk360' || state.dunkChargeStarted || !actualMade()) return;
      state.dunkChargeStarted = true; state.dunk360Active = true;
      this.clearShotFocus(shooter);
      this.beginDunk360(shooter, lane, state.team, options.seed ?? specialSeed(options.round ?? state.round, lane, state.team), options.onSpecialEvent,
        () => { state.dunk360Active = false; completeAnimation(); }, () => on('score'));
    };
    state.activateFlameThree = () => {
      if (!three || !actualMade()) return false;
      special = 'flame3';
      if (state.shotStartedAt) beginFlameCharge();
      return true;
    };
    state.activateDunk360 = () => {
      if (three || !actualMade() || state.shotAnimationDone) return false;
      special = 'dunk360';
      if (state.shotStartedAt) {
        if (this.ball.mode === 'fly') this.ball.hold(shooter, true);
        beginDunkCharge();
      }
      return true;
    };
    if (state.trace) console.info('[online:world] shot scheduled', { round: state.round, lane: lane + 1, made, playT: start, timedDefense: !!options.timedDefense });
    const completeAnimation = () => {
      if (state.shotAnimationDone) return;
      if (state.dunk360Active && this.dunkState) { state.shotCompletionPending = true; return; }
      const scored = actualMade();
      const specialRandom = special === 'flame3' && typeof this.flameState?.random === 'function' ? this.flameState.random
        : special === 'dunk360' && typeof this.dunkState?.random === 'function' ? this.dunkState.random : undefined;
      if (special === 'flame3') this.finishFlameThree(false);
      if (special === 'dunk360') this.finishDunk360(false);
      const celebrationSeed = options.celebrationSeed ?? state.seed;
      const celebrationRandom = Number.isFinite(celebrationSeed) ? seededRandom(celebrationSeed ^ 0x6d2b79f5) : specialRandom;
      this.react(scored ? O : D, scored ? D : O, scored ? shooter : guard, celebrationRandom);
      this.celebrate(scored ? shooter : guard, celebrationRandom); this.clearShotFocus(shooter);
      state.shotAnimationDone = true;
      for (const callback of state.shotCallbacks.splice(0)) callback();
      if (special) this.onSpecialComplete?.();
      if (this.offensePlay === state) this.offensePlay = null;
    };
    const scheduleCompletion = (delay) => {
      state.shotCompletionAt = this.playT + delay;
      this.at(state.shotCompletionAt, completeAnimation);
    };
    this.at(start + 0.06, () => {
      state.shotStartedAt = true;
      if (!special) this.focusShot(shooter);
      shooter.clearPassPose(); shooter.faceTo(HOOP);
      if (special === 'dunk360' && actualMade()) { beginDunkCharge(); return; }
      const real = wing ? 'jumpshot' : 'layup';
      if (shooter.proto?.R?.clips?.[real]) shooter.play(real, { once: true, fade: 0.08, ts: 1.4 }); else shooter.play(wing ? 'jump' : 'runjump', { once: true, fade: 0.08, ts: 1.2 });
      shooter.armsT = 1;
      if (three) shooter.moveTo(ax * 0.95, -7.5, 0.34, { face: HOOP, keep: true });
      else shooter.moveTo(ax * 0.32, -10.0, 0.34, { face: HOOP, keep: true });
      if (special === 'dunk360') beginDunkCharge();
      else if (special === 'flame3') beginFlameCharge();
      else { this.camMode = 'shot'; this.setSlow(0.4, 0.18); }
      ball.hold(shooter, special === 'dunk360');
    });
    const stuffShot = () => {
      state.shotCompletionAt = Infinity;   // Wait for the close-up to finish before ending the play.
      this.beginStop({ kind: 'stuffed', shooter, guard, lane, on, onDone: () => scheduleCompletion(0) });
    };
    const finishShot = () => {
      if (options.waitForOutcome && state.authoritativeOutcome == null) { state.shotCompletionPending = true; return; }
      if (special === 'dunk360' && actualMade()) return;
      shooter.armsT = 0;
      if (special === 'flame3' && actualMade()) this.launchFlameThree();
      ball.fly(actualMade() ? rim : miss, flight, three ? 2.2 : 1.15, () => {
        if (actualMade()) {
          ball.free(0, -2.5, 0); this.netKick = 1;
          if (!special) this.burst(state.team === 'us' ? this.usColor : this.themColor);
          if (state.trace) console.info('[online:world] shot scored', { round: state.round, team: state.team });
          on('score');
          if (special === 'flame3') this.impactFlameThree(options.onSpecialEvent);
        }
        else { ball.free(wing ? ax * 2.2 : 0.8, 3.2, 2.4); this.shake = 0.18; if (state.trace) console.info('[online:world] shot missed', { round: state.round, team: state.team, outcome: state.authoritativeOutcome }); on('stop', state.authoritativeOutcome === 'stuffed' ? 'block' : 'miss'); }
      }, (progress) => {
        if (special === 'flame3' && progress >= 0.82 && !this.flameState?.impactSlow) {
          if (this.flameState) this.flameState.impactSlow = true;
          this.setFlameCameraStage('impact');
          this.setSlow(0.2, 0.35, 0.18);
        }
      });
    };
    this.at(start + (special ? 0.16 : 0.34), () => {
      if (state.authoritativeOutcome === 'stuffed') {
        state.timedDefenseResolved = true;
        stuffShot();
        return;
      }
      if (state.authoritativeOutcome === 'foul') {
        this.at(this.playT, () => { shooter.armsT = 0; guard.armsT = 0; ball.free(0, 2.5, 0); this.shake = 0.18; on('foul'); });
        state.timedDefenseResolved = true;
        scheduleCompletion(0.35);
        return;
      }
      const resolveDefense = (result) => {
        this.defenseTiming = null;
        state.timedDefenseResolved = true;
        if (result === 'stuffed' || result === 'double-team') {
          stuffShot();
          return;
        }
        if (result === 'foul') {
          this.at(this.playT, () => { shooter.armsT = 0; guard.armsT = 0; ball.free(0, 2.5, 0); this.shake = 0.18; on('foul'); });
          scheduleCompletion(0.35);
          return;
        }
        finishShot();
        scheduleCompletion(flight + (special ? 0.45 : 0.24));
      };
      if (state.authoritativeOutcome != null) {
        resolveDefense(state.authoritativeOutcome === 'stuffed' || state.authoritativeOutcome === 'double-team'
          ? 'stuffed' : state.authoritativeOutcome === 'foul' ? 'foul' : 'normal');
      } else if (!options.timedDefense && !options.waitForOutcome) { finishShot(); }
      else {
        state.timedDefenseResolve = resolveDefense;
        this.defenseTiming = { resolve: resolveDefense, waitRemaining: options.waitForOutcome ? 1.4 : null };
        if (options.timedDefense) on('block-window');
      }
    });
    this.at(start + 0.34 + flight + 0.24, () => {
      if ((options.timedDefense || options.waitForOutcome) && !state.timedDefenseResolved) { state.shotCompletionPending = true; return; }
      if (state.shotCompletionAt !== undefined && this.playT < state.shotCompletionAt) return;
      completeAnimation();
    });
    return true;
  }
  onShotComplete(callback) {
    const state = this.offensePlay;
    if (!state?.shotAnimationStarted || state.shotAnimationDone) { callback?.(); return false; }
    (state.shotCallbacks ||= []).push(callback);
    return true;
  }
  setShotOutcome(outcome, special = null) {
    if (this.offensePlay && ['score', 'miss', 'contest', 'stuffed', 'foul', 'double-team', 'closed-pass'].includes(outcome)) {
      this.offensePlay.authoritativeOutcome = outcome;
      if (outcome === 'score' && special === 'flame3') this.offensePlay.activateFlameThree?.();
      if (outcome === 'score' && special === 'dunk360') this.offensePlay.activateDunk360?.();
      const resolve = this.defenseTiming?.resolve || this.offensePlay.timedDefenseResolve;
      if ((outcome === 'stuffed' || outcome === 'double-team') && resolve) resolve('stuffed');
      else if (outcome === 'foul' && resolve) resolve('foul');
      else if (resolve) resolve('normal');
    }
  }
  ensureShotAnimation(lane, made, on, three = false, options = {}) {
    const state = this.offensePlay;
    if (state?.shotAnimationStarted) return false;
    if (state?.stage === 'travel' && state.passRequested && state.passValid) {
      this.at(this.playT + (lane === 1 ? 0.2 : 0.9), () => {
        if (this.offensePlay !== state || state.shotAnimationStarted) return;
        if (state.stage === 'shoot') this.shootOffense(lane, made, on, three, options);
        else this.ensureShotAnimation(lane, made, on, three, options);
      });
      return true;
    }
    if (!state || state.stage !== 'shoot') {
      this.events.length = 0; this.playT = 0; this.playing = true; this.defenseTiming = null; this.camMode = 'follow'; this.setSlow(1);
      for (const actor of this.actors) actor.clearPassPose();
      const team = options.team === 'them' ? 'them' : 'us';
      this.offensePlay = { team, round: options.round, online: true, trace: !!options.trace, three, authoritativeOutcome: options.authoritativeOutcome ?? null, stage: 'shoot', shotAnimationStarted: false, shotAnimationDone: false, shotCallbacks: [] };
      const players = team === 'them' ? this.them : this.us;
      this.ball.hold(players[lane], true);
    }
    const started = this.shootOffense(lane, made, on, three, options);
    return started;
  }
  /**
   * Stage an offensive possession. off: which team is attacking; lane: which lane (0 left, 1 middle, 2 right); scored: whether it scores; three: whether this is a three-pointer.
   * on(type, how): notify the caller when 'pass', 'score', or 'stop' occurs; timedDefense waits for the result when the opponent jumps.
   * Randomly choose a play: driving layup, pull-up jumper, cut for a lob, or three-pointer; there are also three ways to defend.
   */
  runPlay(off, lane, scored, on, three, forcedHow, timedDefense = false, timedThree = false, random = Math.random, notifyPass = true) {
    const O = off === 'us' ? this.us : this.them, D = off === 'us' ? this.them : this.us, ball = this.ball;
    const A = O[lane], H = O[1], G = D[lane], ax = LANE_X[lane], v = this._v, side = ax > 0 ? 1 : ax < 0 ? -1 : (random() < 0.5 ? 1 : -1), R = random();
    const flameThree = pickSpecial({ three, made: scored }) === 'flame3';
    const dunk360 = off === 'them' && scored && !three && random() < 0.2;
    const dunkSeed = dunk360 ? Math.floor(random() * 0x1_0000_0000) : null;
    this.events.length = 0; this.playT = 0; this.playing = true; this.defenseTiming = null; this.camMode = 'follow';
    for (const p of this.actors) p.clearPassPose();
    const wing = lane !== 1;
    const kind = three ? 'three' : !wing ? (R < 0.5 ? 'drive' : 'pullup') : R < 0.38 ? 'drive' : R < 0.68 ? 'pullup' : 'cut';
    const timed = timedDefense && off === 'them' && !scored && (!three || timedThree);
    const how = scored || timed ? '' : forcedHow || (kind === 'drive' ? (wing && random() < 0.4 ? 'steal' : 'block') : kind === 'cut' ? (random() < 0.6 ? 'steal' : 'block') : random() < 0.5 ? 'block' : 'miss');
    const rim = new THREE.Vector3(HOOP.x, HOOP.y + 0.3, HOOP.z);
    const done = (t, offWon) => this.at(t, () => {
      this.clearShotFocus(A);
      const specialRandom = flameThree && typeof this.flameState?.random === 'function' ? this.flameState.random : undefined;
      if (flameThree) this.finishFlameThree(false);
      this.react(offWon ? O : D, offWon ? D : O, offWon ? A : G, specialRandom || random);
      this.celebrate(offWon ? A : G, specialRandom);
      if (flameThree) this.onSpecialComplete?.();
    });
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
          const shooting = to.armsT > 0.3 || to.curName === 'jump' || to.curName === 'runjump' || to.curName === 'jumpshot' || to.curName === 'layup';
          if (!steal && !shooting) {
            if (to.passPose) to.setPassExtension(0.38); else to.setPassPose(from, 'receive', 0.38);
            this.at(this.playT + 0.16, () => { to.clearPassPose(); if (!then && ball.owner === to) ball.hold(to, true); });
          }
          if (then) then(); else ball.hold(to, shooting || steal);
        });
      });
      this.at(start + 0.25, () => from.clearPassPose());
      if (notifyPass) on('pass');
    });
    const score = (t, dur, arc) => {
      if (dunk360) {
        this.at(t, () => this.beginDunk360(A, lane, off, dunkSeed,
          (event) => on(`dunk360-${event}`), () => {
            this.react(O, D, A, random); this.clearShotFocus(A); this.celebrate(A, random); this.onSpecialComplete?.();
          }, () => on('score')));
        return;
      }
      if (flameThree) this.at(t - 0.1, () => { this.beginFlameThree(A, lane, this.offensePlay?.round || 0, off); on('flame-ignite'); });
      this.at(t, () => {
        if (flameThree) this.clearShotFocus(A); else this.focusShot(A);
        if (flameThree) { this.launchFlameThree(); }
        else { this.camMode = 'shot'; this.setSlow(dur > 0.5 ? 0.45 : 0.25, dur > 0.5 ? 0.45 : 0.25); }
        let impactSlow = false;
        ball.fly(rim.clone(), dur, arc, () => {
          ball.free(0, -2.5, 0); this.netKick = 1;
          if (!flameThree) this.burst(off === 'us' ? this.usColor : this.themColor);
          on('score');
          if (flameThree) { this.impactFlameThree(); on('flame-three'); }
        }, (progress) => {
          if (flameThree && !impactSlow && progress >= 0.82) {
            impactSlow = true;
            if (this.flameState) this.flameState.impactSlow = true;
            this.setFlameCameraStage('impact');
            this.setSlow(0.2, 0.35, 0.18);
          }
        });
      });
      done(t + dur + 0.45, true);
    };
    const swat = (t, from) => { this.at(t - 0.12, () => { this.focusShot(A); this.camMode = 'shot'; this.setSlow(0.4, 0.22); }); this.at(t, () => ball.fly(from, 0.1, 0.05, () => { ball.free(side * (wing ? 5.5 : 4), 3.5, 5); this.shake = 0.25; on('stop', 'block'); })); done(t + 0.6, false); };
    const stolen = (t) => { this.at(t, () => { G.clearPassPose(); ball.hold(G, true); G.idle = 'dribble'; G.play('dribble'); this.shake = 0.15; on('stop', 'steal'); }); done(t + 0.55, false); };
    const timedShot = (t, finishTiming) => this.at(t, () => {
      this.focusShot(A);
      this.camMode = 'shot'; this.setSlow(0.4, 0.22);
      this.defenseTiming = { resolve: (result) => { this.defenseTiming = null; finishTiming(result); } };
      on('block-window');
    });
    // Off-ball players spread out to the sides; defenders slide to follow.
    for (let i = 0; i < 3; i++) if (i !== lane) {
      const o = O[i], tx = i === 1 ? -side * 2.4 : LANE_X[i] * 1.2, tz = i === 1 ? -5.6 : -9.0;
      this.at(0.3, () => { if (!(kind === 'cut' && i === 1)) o.moveTo(tx, tz, 1.3, { face: HOOP }); D[i].slideTo(tx * 0.82, tz - 1.5, 1.4, o.pos); });
    }
    // On a score, the defender closes in first, gets faked out and falls behind, then chases (rather than stepping aside).
    const fooled = (t, spot, tRel) => {
      this.at(t, () => { if (kind === 'cut') G.slideTo(ax * 0.84, -6.1, 0.4, H.pos); else G.slideTo(A.pos.x * 0.9, A.pos.z - 1.05, 0.34, A.pos); });
      const beat = kind === 'cut' ? 0.55 : Math.max(0.5, tRel - (kind === 'drive' ? 1.1 : 0.62));
      this.at(beat, () => {
        if (kind === 'three') G.slideTo(ax * 0.62, spot[1] - 1.5, 0.3, A.pos); else G.slideTo(A.pos.x + side * 1.15, A.pos.z - 0.5, 0.3, A.pos);
        this.stumble(G, side); on('juke', lane);
      });
      this.at(Math.max(beat + 0.35, tRel - 0.35), () => { G.moveTo(spot[0] + side * 0.95, spot[1] + (kind === 'three' ? -1.0 : 0.75), 0.42, { face: A.pos }); });
    };

    if (kind === 'drive' || kind === 'cut') {
      const spot = [ax * 0.3, -10.0];
      let tJump;
      if (kind === 'drive') {
        const t0 = wing ? 0.5 : 0.15;
        if (wing && how === 'steal' && !timed) { this.at(0, () => G.moveTo((A.pos.x + H.pos.x) / 2, (A.pos.z + H.pos.z) / 2, 0.4, { face: H.pos })); pass(0.12, H, G, 0.33, 0.3, () => {}, true); stolen(0.45); return; }
        if (wing) pass(0.05, H, A, 0.4, 0.5);
        this.at(t0, () => { A.idle = 'ready'; A.moveTo(spot[0], spot[1], 1.2, { then: () => {} }); });
        tJump = t0 + 1.08;
      } else {
        // Cut: run to the basket first, then receive a lob.
        this.at(0.1, () => { A.idle = 'ready'; A.moveTo(spot[0], spot[1], 1.05, { then: () => {} }); });
        if (how === 'steal' && !timed) { this.at(0.25, () => G.moveTo(ax * 0.45, -8.2, 0.7, { face: H.pos })); pass(0.75, H, G, 0.45, 1.3, () => {}, true); stolen(1.2); return; }
        pass(0.72, H, A, 0.45, 1.4, () => ball.hold(A, false));
        tJump = 1.08;
      }
      const tRel = tJump + 0.4;
      this.at(tJump, () => { A.clearPassPose(); this.playShot(A, 'layup', 'runjump', tRel - tJump, 1); if (ball.owner === A) ball.hold(A, false); A.faceTo(HOOP); A.armsT = 1; });
      if (!dunk360) this.at(tRel + 0.25, () => { A.armsT = 0; });
      if (timed) {
        this.at(0.12, () => G.moveTo(ax * 0.22, -10.9, tJump - 0.3, { face: A.pos, then: () => {} }));
        timedShot(tRel, (result) => this.finishTimedDefense(result, kind, A, G, ball, side, wing, on, done, {}, random));
      } else if (scored) { fooled(0.12, spot, tRel); score(tRel, 0.3, 0.45); }
      else { this.at(0.12, () => G.moveTo(ax * 0.22, -10.9, tJump - 0.3, { face: A.pos, then: () => {} })); this.at(tRel - 0.8, () => { G.play('jump', { once: true, fade: 0.1, ts: 1.25 }); G.armsT = 1; }); swat(tRel, new THREE.Vector3(ax * 0.26, 2.9, -10.45)); }
    } else {
      // Jump shot: pull up from mid-range or catch and shoot from beyond the three-point line.
      const t0 = wing ? 0.5 : 0.15, far = kind === 'three';
      const spot = far ? [A.pos.x, A.pos.z] : [ax * 0.62, wing ? -8.9 : -7.6];
      if (wing) pass(0.05, H, A, 0.4, 0.5);
      if (!far) this.at(t0, () => { A.idle = 'ready'; A.moveTo(spot[0], spot[1], 0.65, { then: () => {} }); });
      const tJump = far ? t0 + 0.05 : t0 + 0.6, tRel = tJump + 0.6, dur = far ? 0.95 : 0.75, arc = far ? 2.6 : 1.7;
      this.at(tJump, () => { A.clearPassPose(); this.playShot(A, 'jumpshot', 'jump', tRel - tJump, 1.35); ball.hold(A, false); A.faceTo(HOOP); A.armsT = 1; });
      if (!dunk360) this.at(tRel + 0.3, () => { A.armsT = 0; });
      const gx = spot[0] * 0.86, gz = spot[1] - 1.0;
      if (timed) {
        this.at(0.1, () => G.moveTo(gx, gz, tJump - 0.05, { face: A.pos, then: () => {} }));
        timedShot(tRel, (result) => this.finishTimedDefense(result, kind, A, G, ball, side, wing, on, done, { dur, arc }, random));
      } else if (scored) { fooled(0.12, spot, tRel); score(tRel, dur, arc); }
      else if (how === 'block') { this.at(0.1, () => G.moveTo(gx, gz, tJump - 0.05, { face: A.pos, then: () => {} })); this.at(tRel - 0.62, () => { G.play('jump', { once: true, fade: 0.1, ts: 1.35 }); G.armsT = 1; }); swat(tRel + 0.06, new THREE.Vector3(gx, 3.0, gz)); }
      else {
        // Raise a hand to contest; the ball hits the rim and bounces out.
        this.at(0.1, () => G.moveTo(gx, gz, tJump, { face: A.pos, then: () => { G.play('ready'); G.armsT = 1; } }));
        this.at(tRel, () => { this.focusShot(A); this.camMode = 'shot'; this.setSlow(0.45, 0.22); });
        this.at(tRel, () => ball.fly(new THREE.Vector3(HOOP.x + side * 0.4, HOOP.y + 0.12, HOOP.z + 0.3), dur, arc, () => { ball.free(side * 3.2, 4.2, 3.6); this.netKick = 0.4; on('stop', 'miss'); }));
        done(tRel + dur + 0.5, false);
      }
    }
  }
  finishTimedDefense(result, kind, shooter, defender, ball, side, wing, on, done, shot = {}, random = Math.random) {
    const t = this.playT, lane = shooter.pos.x > 1 ? 2 : shooter.pos.x < -1 ? 0 : 1;
    const stop = (stopKind) => this.beginStop({ kind: stopKind, shooter, guard: defender, lane, on, onDone: () => done(this.playT, false) });
    if (result === 'stuffed') {
      stop('stuffed');
      return;
    }
    if (result === 'foul') {
      this.at(t, () => { shooter.armsT = 0; defender.armsT = 0; ball.free(0, 2.5, 0); this.shake = 0.18; on('foul'); });
      done(t + 0.55, true);
      return;
    }
    const how = kind === 'drive' ? (wing && random() < 0.4 ? 'steal' : 'block') : kind === 'cut' ? (random() < 0.6 ? 'steal' : 'block') : random() < 0.5 ? 'block' : 'miss';
    if (how === 'steal' || how === 'block') stop(how);
    else {
      const { dur = 0.75, arc = 1.7, spot = [LANE_X[1], -8.9] } = shot;
      const miss = new THREE.Vector3(HOOP.x + (side > 0 ? 0.75 : -0.75), HOOP.y + 0.05, HOOP.z + 0.35);
      this.at(t, () => {
        this.camMode = 'shot';
        ball.fly(miss, dur, arc, () => { ball.free(side * 3.2, 4.2, 3.6); this.netKick = 0.4; on('stop', 'miss'); });
      });
      done(t + dur + 0.5, false);
    }
  }
  resolveDefenseTiming(result) {
    if (!this.defenseTiming) return false;
    this.defenseTiming.resolve(result);
    return true;
  }
  advanceDefenseWait(rdt) {
    const timing = this.defenseTiming;
    if (!timing || timing.waitRemaining == null) return;
    timing.waitRemaining = Math.max(0, timing.waitRemaining - Math.max(0, rdt));
    if (!timing.waitRemaining && this.defenseTiming === timing) this.defenseTiming = null;
  }
  /**
   * Block/steal close-up: defender lunges and swings → slow motion and impact star at contact → ball flies away (or is caught).
   * kind：'stuffed'（PERFECT）、'block'、'steal'
   */
  beginStop({ kind, shooter, guard, lane = 1, on = null, onDone = null }) {
    this.finishStop(false);
    const dx = HOOP.x - shooter.pos.x, dz = HOOP.z - shooter.pos.z, d = Math.hypot(dx, dz) || 1;
    this.stopState = {
      kind, shooter, guard, side: lane === 2 ? -1 : 1, on, onDone, t: 0, hit: false, caught: false, dir: new THREE.Vector3(dx / d, 0, dz / d),
      from: guard.pos.clone(), to: new THREE.Vector3(shooter.pos.x + dx / d * 0.85, 0, shooter.pos.z + dz / d * 0.85), hand: new THREE.Vector3(), swing: new THREE.Vector3(),
    };
    const s = this.stopState;
    // Hold the shooter at the jump's apex while the defender lunges; jump height depends on the ball's position.
    if (this.ball.owner !== shooter && this.ball.mode !== 'fly') this.ball.hold(shooter, false);
    if (this.ball.owner === shooter) shooter.cur?.setEffectiveTimeScale?.(0);
    // The shooter was enlarged during timing; restore normal size immediately at the camera cut. Shrinking gradually would make the ball drop into the defender's face.
    this.clearShotFocus(shooter);
    if (this.shotFocus?.actor === shooter) {
      shooter.root.scale.copy(this.shotFocus.scale); this.shotFocus = null; shooter.root.updateMatrixWorld?.(true);
      if (this.ball.owner === shooter) { this.ball.catchFrom = null; this.ball.update?.(0); }
    }
    s.shooterY = 0; s.ballY = this.ball.pos.y; s.shoulder = new THREE.Vector3(); s.fix = new THREE.Vector3();
    s.jump = kind === 'steal' ? STOP.stealJump : THREE.MathUtils.clamp(s.ballY - guard.height + 0.25, 0.45, STOP.jump);
    guard.mv = null; guard.faceTo(null); guard.clearPassPose(); guard.armsT = 0;
    guard.play('runjump', { force: true, once: true, fade: 0.08 });
    this.setSpecialMarkersVisible(false);
    this.specialCamera = { targetKind: 'stopTrack', fov: 34, rate: 9, side: lane === 2 ? -1 : 1, cut: true };
    this.camMode = 'special'; this.setSlow(0.5, 0.3, 0.1);
    on?.('stop-charge');
  }
  updateStop(dt, rdt) {
    if (this.hitStarLife > 0) {
      this.hitStarLife = Math.max(0, this.hitStarLife - rdt); const k = 1 - this.hitStarLife / 0.42;
      this.hitStar.scale.setScalar(0.5 + 0.85 * (1 - (1 - k) ** 3)); this.hitStar.material.opacity = k < 0.4 ? 1 : 1 - (k - 0.4) / 0.6; this.hitStar.visible = this.hitStarLife > 0;
    }
    const s = this.stopState; if (!s) return;
    s.t += dt;
    const { guard, shooter } = s, steal = s.kind === 'steal', end = steal ? STOP.stealEnd : STOP.end, air = steal ? 0.5 : STOP.end;
    const k = THREE.MathUtils.clamp(s.t / STOP.reach, 0, 1), fall = THREE.MathUtils.clamp((s.t - STOP.reach) / (air - STOP.reach), 0, 1);
    if (!s.caught) {
      guard.pos.lerpVectors(s.from, s.to, ease(k)); guard.pos.y = s.jump * (k < 1 ? ease(k) : 1 - fall * fall);
      guard.yaw = guard.tyaw = Math.atan2(shooter.pos.x - guard.pos.x, shooter.pos.z - guard.pos.z); guard.root.rotation.y = guard.yaw;
      if (guard.curName === 'runjump') this.setDunkClip({ shooter: guard }, THREE.MathUtils.lerp(0.2, 0.5, k) + 0.4 * fall);
      this.keepArmsLength(s, k);
      if (guard.groundRing) guard.groundRing.position.y = 0.016 - guard.pos.y;
      if (guard.shadow) guard.shadow.position.y = 0.012 - guard.pos.y;
      // Hand: swing toward the ball from high behind, then follow through downward after contact.
      if (!s.hit) { s.swing.copy(this.ball.pos); if (!steal) { s.swing.addScaledVector(s.dir, BALL_R * 0.75); s.swing.y += BALL_R * 0.5; } }   // Place the palm just above and in front of the ball, not inside it.
      const back = 1 - ease(steal ? k : Math.min(1, k * 1.6));
      s.hand.copy(s.swing).addScaledVector(s.dir, 0.7 * back - 0.75 * fall); s.hand.y += 0.55 * back - (steal ? 0.9 : 1.1) * fall;
      guard.setPassPose(s.hand, 'reach', 1); guard.root.updateMatrixWorld?.(true); guard.applyPassPose?.();
    }
    if (!s.hit && k >= 1) this.hitStop(s);
    if (s.t >= end) this.finishStop(true);
  }
  /** Block with the palm: keep the right shoulder one arm's length in front of the ball so a large head does not hit it first. */
  keepArmsLength(s, k) {
    const { guard } = s; if (s.kind === 'steal' || !guard.arms?.[1]) return;
    const [arm, fore, hand] = guard.arms[1], shoulder = s.shoulder;
    if (!s.hit) {
      guard.root.updateMatrixWorld(true); arm.getWorldPosition(shoulder);
      const reach = shoulder.distanceTo(fore.getWorldPosition(this._v)) + this._v.distanceTo(hand.getWorldPosition(s.hand));
      s.fix.copy(this.ball.pos).addScaledVector(s.dir, reach * 0.92 + BALL_R).sub(shoulder); s.fix.y += 0.2;   // Keep the shoulder above the ball to swat downward.
      s.fix.multiplyScalar(ease(k));
    }
    guard.pos.x += s.fix.x; guard.pos.z += s.fix.z; guard.pos.y = Math.max(0, guard.pos.y + s.fix.y * (s.hit ? guard.pos.y / s.jump : 1));
  }
  hitStop(s) {
    s.hit = true;
    const ball = this.ball, big = s.kind === 'stuffed';
    this.hitStar.position.copy(ball.pos); this.hitStar.material.rotation = big ? 0.2 : -0.15; this.hitStarLife = 0.42; this.hitStar.visible = true;
    this.shake = big ? 0.5 : 0.32; this.setSlow(0.14, big ? 0.5 : 0.36, 0.22);
    s.shooter.armsT = 0; s.shooter.cur?.setEffectiveTimeScale?.(1);
    if (s.kind === 'steal') {
      ball.fly(() => s.guard.handPos(this._v), 0.32, 0.35, () => {
        if (this.stopState !== s) return;
        s.caught = true; s.guard.clearPassPose(); s.guard.pos.y = 0; s.guard.idle = 'dribble';
        if (s.guard.groundRing) s.guard.groundRing.position.y = 0.016; if (s.guard.shadow) s.guard.shadow.position.y = 0.012;
        ball.hold(s.guard, true);
        s.guard.moveTo(s.guard.pos.x - s.dir.x * 1.6 + s.side * 1.5, s.guard.pos.z - s.dir.z * 1.6 + 0.6, 0.6, { loco: 'jog' });
      });
    } else ball.free(-s.dir.x * (big ? 7.5 : 5) - s.side * (big ? 4.5 : 3), big ? 4.2 : 2.6, -s.dir.z * (big ? 7.5 : 5));
    s.on?.('stop', s.kind);
  }
  finishStop(notify = true) {
    const s = this.stopState; if (!s) return false;
    this.stopState = null;
    const { guard } = s; guard.pos.y = 0; guard.clearPassPose(); s.shooter.cur?.setEffectiveTimeScale?.(1);
    for (const o of this.actors) if (o.root) o.root.visible = true;
    if (guard.groundRing) guard.groundRing.position.y = 0.016; if (guard.shadow) guard.shadow.position.y = 0.012;
    if (this.specialCamera?.targetKind === 'stopTrack') { this.specialCamera = null; if (this.camMode === 'special') this.camMode = 'follow'; }
    this.setSpecialMarkersVisible(true); this.setSlow(1);
    if (notify) { s.onDone?.(); this.onSpecialComplete?.(); }
    return true;
  }
  /** Cut to a player close-up (the scorer or defender) and slowly orbit the camera around them. */
  celebrate(actor, random = Math.random) {
    if (typeof random !== 'function') random = Math.random;
    const s = actor.pos, b = this.camBase.pos;
    this.camMode = 'celebrate'; this.star = actor; if (actor.root) actor.root.visible = true; this.celA = Math.atan2(b.x - s.x, b.z - s.z) + (random() < 0.5 ? -0.5 : 0.5);
    actor.tyaw = Math.atan2(b.x - s.x, b.z - s.z);   // Face the camera.
    this.dPos.set(s.x + Math.sin(this.celA) * 3.9, 1.5, Math.max(s.z + Math.cos(this.celA) * 3.9, HOOP.z + 2.5)); this.dAt.set(s.x, 1.3, s.z); this.dFov = 38;
  }
  setPeek(k) { this.peekK = k; }
  /** Blend poses after they are all calculated; move the ball along with the carrier's hand. */
  smoothPoses(rdt, cover) {
    const dunk = this.dunkState && this.dunkState.stage !== 'impact' ? this.dunkState.shooter : null, carrier = dunk || (this.ball.dribble ? null : this.ball.owner);
    const before = this._handA ||= new THREE.Vector3(), after = this._handB ||= new THREE.Vector3();
    for (const a of this.actors) {
      if (!a.pose) continue;
      if (cover) { a.pose.reset(); continue; }
      const carry = a === carrier && a.handPos;
      if (carry) { a.root.updateMatrixWorld(true); a.handPos(before); }
      a.pose.apply(rdt);
      if (carry) { a.root.updateMatrixWorld(true); a.handPos(after); this.ball.pos.add(after.sub(before)); }
    }
  }
  buildEnvironment() {
    const pm = new THREE.PMREMGenerator(this.renderer); this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  }
  restoreGpuResources() {
    restoreCanvases(); this.buildEnvironment(); this.renderer.shadowMap.needsUpdate = true;
    this.scene.traverse((o) => { for (const m of Array.isArray(o.material) ? o.material : o.material ? [o.material] : []) { for (const v of Object.values(m)) if (v?.isTexture && v.image) v.needsUpdate = true; m.needsUpdate = true; } });
  }
  /** dt: game time (smaller during slow motion); rdt: real time (used by the camera). */
  update(dt, rdt = dt, coachState = 'away') {
    this.advanceDefenseWait(rdt);
    if (this.playing) { if (!this.defenseTiming) this.playT += dt; while (this.events.length && this.events[0].t <= this.playT) this.events.shift().fn(); }
    const motionDt = this.defenseTiming ? 0 : dt;
    const cover = this.keyartActive && !this.playing;
    const coverWeight = updateCoverPoseState(this.coverPoseState, coachState, rdt, cover, this.keyartFixed);
    for (const a of this.actors) {
      a.update(motionDt);
      if (cover && a.team === 0) this.applyCoverPose(this.coverPoses[a.number === 4 ? 0 : a.number === 7 ? 1 : 2], coverWeight);
    }
    if (this.shotFocus) {
      const focus = this.shotFocus;
      focus.amount += (focus.target - focus.amount) * (1 - Math.exp(-rdt * (focus.target ? 10 : 6)));
      focus.actor.root.scale.copy(focus.scale).multiplyScalar(1 + 0.45 * focus.amount);
      if (!focus.target && focus.amount < 0.01) {
        focus.actor.root.scale.copy(focus.scale);
        this.shotFocus = null;
      }
    }
    if (this.ball.owner) separateFromBallCarrier(this.ball.owner, this.ball.owner.team === 0 ? this.them : this.us);
    if (this.openLane >= 0) {
      const actors = this.openTeam === 'them' ? this.them : this.us;
      const ring = actors[this.openLane]?.openRing;
      if (ring) { const pulse = (Math.sin(this.playT * 8) + 1) / 2; ring.scale.setScalar(0.92 + pulse * 0.2); ring.material.opacity = 0.55 + pulse * 0.4; }
    }
    this.ball.update(motionDt);
    this.updateFlameThree(rdt);
    if (this.netKick > 0) { this.netKick = Math.max(0, this.netKick - dt * 2.5); this.net.scale.set(1 - this.netKick * 0.25, 1 + this.netKick * 0.5, 1 - this.netKick * 0.25); }
    this.updateMoves(motionDt);
    this.updateIdleLife(motionDt);
    this.updateDunk360(dt);
    this.updateStop(dt, rdt);
    this.smoothPoses(rdt, cover);
    this.updateIntro(rdt);
    this.boardTex.offset.x = (this.boardTex.offset.x + rdt * 0.03) % 1;
    this.updateCrowd(rdt);
    if (this.fxLife > 0) {
      this.fxLife -= dt; const p = this.fx.geometry.attributes.position, v = this.fxV;
      for (let i = 0; i < p.count; i++) { v[i * 3 + 1] -= 9 * dt; p.setXYZ(i, p.getX(i) + v[i * 3] * dt, p.getY(i) + v[i * 3 + 1] * dt, p.getZ(i) + v[i * 3 + 2] * dt); }
      p.needsUpdate = true; this.fx.material.opacity = Math.max(0, Math.min(1, this.fxLife * 2));
    }
    this.updateSlow(rdt);
    // Camera direction.
    this.camT += rdt;
    const a = this.camBase, b = this.camPeek, z = this.camZoom || 1, c = this.cam, bp = this.ball.pos, m = this.camMode, want = this._wp, wat = this._wa;
    let fov = a.fov, rate = 3.5;
    if (this.celebrateHidden && m !== 'celebrate') { this.celebrateHidden = false; if (!this.keyartActive) for (const o of this.actors) o.root.visible = true; }
    if (m === 'intro' && this.intro && this.intro.shot < 2) {
      const s = this.intro, home = s.shot === 0, sign = home ? -1 : 1, u = home ? s.t / 1.9 : (s.t - 1.9) / 1.6;
      const team = home ? this.us : this.them, cx = (team[0].pos.x + team[1].pos.x + team[2].pos.x) / 3;
      want.set(cx - sign * 2.3, 1.05, -1.25); wat.set(cx - sign * 0.3, 1.3, -4.4); fov = 42; rate = 14;
      if (s.cut) { s.cut = false; this.dPos.copy(want); this.dAt.copy(wat); this.dFov = fov; }
    } else if (m === 'keyart') {
      want.copy(this.keyartCamera.pos); wat.copy(this.keyartCamera.at); fov = this.keyartCamera.fov; rate = 2.5;
    } else if (m === 'celebrate' && this.star) {
      const s = this.star.pos; this.celA += rdt * 0.35;
      want.set(s.x + Math.sin(this.celA) * 3.9, 1.5, Math.max(s.z + Math.cos(this.celA) * 3.9, HOOP.z + 2.5)); wat.set(s.x, 1.3, s.z); fov = 38; rate = 6;
      for (const o of this.actors) if (o !== this.star) o.root.visible = Math.hypot(o.pos.x - want.x, o.pos.z - want.z) > 3.4;
      this.celebrateHidden = true;
    } else if (m === 'aim' && this.aim) {
      const s = this.aim, p = s.shooter.pos, q = s.guard.pos, dx = HOOP.x - p.x, dz = HOOP.z - p.z, d = Math.hypot(dx, dz) || 1, fx = dx / d, fz = dz / d;
      if (s.kind === 'shoot') {
        want.set(p.x + fz * s.side * -AIM.side - fx * AIM.back, AIM.y, p.z + fx * s.side * AIM.side - fz * AIM.back);
        wat.set(p.x + fx * 0.5, p.y + AIM.look, p.z + fz * 0.5); fov = AIM.fov;
      } else if (s.kind === 'pass') {
        // Look over the passer's shoulder so the ball, faked-out defender, and cutting teammate are all in frame.
        const h = s.passer.pos;
        want.set(h.x - s.side * 1.5, 2.7, h.z + 3.0); wat.set((p.x + q.x) * 0.4 + h.x * 0.2, 1.3, (p.z + q.z) / 2); fov = 40;
      } else {
        const mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2;
        want.set(mx + s.side * AIM.blockSide, AIM.y, mz + AIM.blockBack); wat.set(mx, AIM.blockLook, mz); fov = AIM.fov;
      }
      rate = 9;
      if (s.cut) { s.cut = false; this.dPos.copy(want); this.dAt.copy(wat); this.dFov = fov + 7; }
      // Hide other players blocking the camera; endAim will restore them.
      for (const o of this.actors) if (o !== s.shooter && o !== s.guard && !(s.kind === 'pass' && o === s.passer)) o.root.visible = Math.hypot(o.pos.x - want.x, o.pos.z - want.z) > AIM.clear;
    } else if (m === 'special' && this.specialCamera) {
      const special = this.specialCamera;
      if (special.targetKind === 'shooter') {
        const target = special.target.pos, orbit = special.orbitAngle + Math.sin(this.camT * 0.28) * 0.025;
        want.set(target.x + Math.sin(orbit) * special.distance, target.y + special.height, target.z + Math.cos(orbit) * special.distance);
        wat.set(target.x, target.y + special.lookHeight, target.z);
      } else if (special.targetKind === 'stopTrack' && this.stopState) {
        const s = this.stopState, p = s.shooter.pos, q = s.guard.pos, mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2;
        want.set(mx + special.side * 3.5, 1.75, mz + 2.9);
        wat.set(mx, 1.9 + Math.max(0, q.y) * 0.4, mz);
        for (const o of this.actors) if (o !== s.shooter && o !== s.guard) o.root.visible = Math.hypot(o.pos.x - want.x, o.pos.z - want.z) > AIM.clear;
        if (special.cut) { special.cut = false; if (this.dPos.distanceTo(want) > 4) { this.dPos.copy(want); this.dAt.copy(wat); this.dFov = special.fov; } }
      } else if (special.targetKind === 'dunkTrack') {
        const target = special.target.pos, p = ease(special.orbitProgress ?? 0), orbit = THREE.MathUtils.lerp(0.83, 0.62, p) * special.side, distance = THREE.MathUtils.lerp(3.6, 5.3, p);
        const cx = THREE.MathUtils.lerp(target.x, (target.x + HOOP.x) / 2, p), cz = THREE.MathUtils.lerp(target.z, (target.z + HOOP.z) / 2, p);
        want.set(cx + Math.sin(orbit) * distance, THREE.MathUtils.lerp(1.5, 2.7, p), cz + Math.cos(orbit) * distance);
        wat.set(cx, THREE.MathUtils.lerp(1.15, 2.65, p) + target.y * 0.8 * (1 - p), cz);
        if (special.cut) { special.cut = false; if (this.dPos.distanceTo(want) > 4) { this.dPos.copy(want); this.dAt.copy(wat); this.dFov = special.fov; } }
      } else if (special.targetKind === 'hoop') {
        const orbit = special.orbitAngle + Math.sin(this.camT * 0.28) * 0.025;
        want.set(HOOP.x + Math.sin(orbit) * special.distance, HOOP.y + special.height, HOOP.z + Math.abs(Math.cos(orbit)) * special.distance);
        wat.set(HOOP.x, HOOP.y - 0.12, HOOP.z);
      } else if (special.targetKind === 'court') {
        want.copy(special.position);
        wat.copy(special.midpoint).lerp(bp, 0.35);
      } else {
        const target = special.target || bp, dx = HOOP.x - target.x, dz = HOOP.z - target.z, length = Math.hypot(dx, dz) || 1;
        const backX = -dx / length, backZ = -dz / length, sideX = -backZ * special.side, sideZ = backX * special.side;
        want.set(target.x + backX * special.distance + sideX * 0.7, target.y + special.height, target.z + backZ * special.distance + sideZ * 0.7);
        wat.copy(target);
      }
      fov = special.fov; rate = special.rate ?? 5;
    } else {
      want.set(a.pos.x + Math.sin(this.camT * 0.5) * 0.35, a.pos.y * z, a.pos.z + (z - 1) * 9); wat.copy(a.at);
      if (m === 'follow' || m === 'shot') {
        // Follow the ball sideways and push in as it approaches the hoop; move closer again while it is airborne.
        const depth = THREE.MathUtils.clamp((-bp.z - 4) / 8, 0, 1);
        want.x += bp.x * 0.4; want.y -= 0.9 * depth; want.z -= 2.4 * depth;
        if (m === 'shot') { want.y -= 0.4; want.z -= 1.8; }
        wat.set(bp.x * 0.65 + 0.3, 1.2 + bp.y * 0.25, THREE.MathUtils.lerp(a.at.z, bp.z, 0.6));
        fov = m === 'shot' ? 23 : a.fov - 2 * depth; rate = m === 'shot' ? 5 : 4;
      } else wat.x += bp.x * 0.15;
    }
    const cv = this.camVel ||= { pos: new THREE.Vector3(), at: new THREE.Vector3(), fov: { value: 0, velocity: 0 }, last: new THREE.Vector3(1e9, 0, 0), special: null };
    // If a special move changes to a distant camera angle, cut directly to it like a broadcast instead of flying across the court.
    if (m === 'special' && cv.special !== this.specialCamera && this.dPos.distanceTo(want) > 4.5) { this.dPos.copy(want); this.dAt.copy(wat); this.dFov = fov; }
    cv.special = m === 'special' ? this.specialCamera : null;
    if (cv.last.distanceToSquared(this.dPos) > 1e-8) { cv.pos.set(0, 0, 0); cv.at.set(0, 0, 0); cv.fov.velocity = 0; }   // Just cut cameras: start from rest.
    const omega = rate * 1.7;
    dampVector(this.dPos, cv.pos, want, omega, rdt); dampVector(this.dAt, cv.at, wat, omega, rdt); cv.fov.value = this.dFov; this.dFov = damp(cv.fov, fov, omega, rdt); cv.last.copy(this.dPos);
    // Push in toward the opposing coach while peeking.
    const k = ease(this.peekK);
    c.position.copy(this.dPos).lerp(b.pos, k); this._at.lerpVectors(this.dAt, b.at, k);
    if (this.shake > 0) { const random = this.flameState?.random || Math.random; this.shake = Math.max(0, this.shake - rdt); c.position.x += (random() - 0.5) * this.shake * 0.5; c.position.y += (random() - 0.5) * this.shake * 0.5; }
    c.lookAt(this._at); c.fov = this.dFov + (b.fov - this.dFov) * k; c.updateProjectionMatrix();
  }
  /** Render the main view and upper-right opposing-coach inset (pipRect: {x, y, w, h}, with y measured from the top of the screen). */
  render() {
    const r = this.renderer, p = this.pipRect;
    r.setScissorTest(false); r.setViewport(0, 0, this.W, this.H); this.post.render(this.pipCam, p);
  }
}
