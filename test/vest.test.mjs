import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import * as THREE from '../vendor/three.module.js';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import { ONLINE_TEAM_NUMBERS } from '../src/online-teams.js';

const bundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/vest.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { createTrainingVest } = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const loaderBundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../vendor/loaders/GLTFLoader.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { GLTFLoader } = await import('data:text/javascript;base64,' + Buffer.from(loaderBundle.outputFiles[0].text).toString('base64'));
const retargetBundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/retarget.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { skinnedBounds } = await import('data:text/javascript;base64,' + Buffer.from(retargetBundle.outputFiles[0].text).toString('base64'));
const worldSource = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const COMPONENTS = ['getX', 'getY', 'getZ', 'getW'];

function getComponent(attribute, vertex, component) {
  return attribute[COMPONENTS[component]](vertex);
}

function fixture(withGrowthCases = false) {
  const root = new THREE.Group(), bones = [];
  const bone = (name, parent, x, y, z) => {
    const b = new THREE.Bone(); b.name = name; b.position.set(x, y, z); parent.add(b); bones.push(b); return b;
  };
  const hips = bone('Hips', root, 0, 0.9, 0), spine = bone('Spine', hips, 0, 0.25, 0);
  const spine1 = bone('Spine1', spine, 0, 0.2, 0), spine2 = bone('Spine2', spine1, 0, 0.15, 0);
  const neck = bone('Neck', spine2, 0, 0.1, 0), head = bone('Head', neck, 0, 0.18, 0);
  const leftShoulder = bone('LeftShoulder', spine2, 0.2, 0.03, 0), rightShoulder = bone('RightShoulder', spine2, -0.2, 0.03, 0);
  const leftArm = bone('LeftArm', leftShoulder, 0.1, 0, 0), rightArm = bone('RightArm', rightShoulder, -0.1, 0, 0);
  const leftForeArm = bone('LeftForeArm', leftArm, 0.2, 0, 0), rightForeArm = bone('RightForeArm', rightArm, -0.2, 0, 0);
  const leftHand = bone('LeftHand', leftForeArm, 0.2, 0, 0), rightHand = bone('RightHand', rightForeArm, -0.2, 0, 0);
  const leftFinger = bone('LeftHandIndex1', leftHand, 0.03, 0, 0);
  const leftUpLeg = bone('LeftUpLeg', hips, 0.1, -0.15, 0), rightUpLeg = bone('RightUpLeg', hips, -0.1, -0.15, 0);
  const leftLeg = bone('LeftLeg', leftUpLeg, 0, -0.35, 0), rightLeg = bone('RightLeg', rightUpLeg, 0, -0.35, 0);
  const leftFoot = bone('LeftFoot', leftLeg, 0, -0.3, 0), rightFoot = bone('RightFoot', rightLeg, 0, -0.3, 0);
  bone('LeftToeBase', leftFoot, 0, -0.08, 0); bone('RightToeBase', rightFoot, 0, -0.08, 0);
  const roleBones = { Hips: hips, Spine: spine, Spine1: spine1, Spine2: spine2, Neck: neck, Head: head,
    LeftShoulder: leftShoulder, RightShoulder: rightShoulder, LeftArm: leftArm, RightArm: rightArm,
    LeftForeArm: leftForeArm, RightForeArm: rightForeArm, LeftHand: leftHand, RightHand: rightHand, LeftHandIndex1: leftFinger,
    LeftUpLeg: leftUpLeg, RightUpLeg: rightUpLeg, LeftLeg: leftLeg, RightLeg: rightLeg,
    LeftFoot: leftFoot, RightFoot: rightFoot };
  const groups = {};
  const positions = [], normals = [], skinIndices = [], skinWeights = [];
  const addTriangle = (label, points, influences) => {
    groups[label] = positions.length / 3;
    for (const [x, y, z] of points) {
      positions.push(x, y, z); normals.push(0, 0, 1);
      const entries = Object.entries(influences), ids = [0, 0, 0, 0], weights = [0, 0, 0, 0];
      entries.forEach(([role, weight], i) => { ids[i] = bones.indexOf(roleBones[role]); weights[i] = weight; });
      skinIndices.push(...ids); skinWeights.push(...weights);
    }
  };
  addTriangle('torso', [[-0.08, 1.08, 0.1], [0.08, 1.08, 0.1], [0, 1.24, 0.1]], { Spine1: 1 });
  addTriangle('shoulder', [[0.12, 1.34, 0.04], [0.2, 1.34, 0.04], [0.16, 1.45, 0.04]], { Spine2: 0.4, LeftShoulder: 0.6 });
  addTriangle('head', [[-0.04, 1.68, 0.04], [0.04, 1.68, 0.04], [0, 1.76, 0.04]], { Head: 1 });
  addTriangle('neck', [[-0.04, 1.48, 0.04], [0.04, 1.48, 0.04], [0, 1.54, 0.04]], { Neck: 1 });
  addTriangle('neckline', [[-0.025, 1.34, 0.08], [0.025, 1.34, 0.08], [0, 1.39, 0.08]], { Spine2: 1 });
  addTriangle('hand', [[0.58, 1.2, 0], [0.66, 1.2, 0], [0.62, 1.28, 0]], { LeftHand: 1 });
  addTriangle('finger', [[-0.04, 1.14, 0.02], [0.04, 1.14, 0.02], [0, 1.22, 0.02]], { Spine1: 0.7, LeftHandIndex1: 0.3 });
  addTriangle('leg', [[-0.08, 0.72, 0], [0.08, 0.72, 0], [0, 0.8, 0]], { LeftUpLeg: 1 });
  addTriangle('cape', [[-0.04, 1.1, 0.48], [0.04, 1.1, 0.48], [0, 1.22, 0.48]], { Spine1: 1 });
  if (withGrowthCases) {
    addTriangle('upperArm', [[0.08, 1.12, 0.08], [0.16, 1.12, 0.08], [0.12, 1.2, 0.08]], { Spine1: 0.4, LeftArm: 0.6 });
    addTriangle('partial', [[-0.08, 1.08, 0.1], [0.08, 1.08, 0.1], [0, 1.48, 0.08]], { Spine1: 1 });
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  const mesh = new THREE.SkinnedMesh(geometry, new THREE.MeshBasicMaterial()); root.add(mesh);
  root.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton(bones));
  return { root, mesh, groups, bones };
}

function makeDocument(context) {
  return { createElement: () => ({ getContext: () => context }) };
}

function makeRecordingContext() {
  const calls = [];
  const context = {
    calls, font: '', scaleX: 1, offsetX: 0, offsetY: 0, transformStack: [],
    fillRect(...args) { calls.push({ type: 'fillRect', args, fillStyle: this.fillStyle }); },
    save() { this.transformStack.push({ scaleX: this.scaleX, offsetX: this.offsetX, offsetY: this.offsetY }); },
    restore() { Object.assign(this, this.transformStack.pop()); },
    translate(x, y) { this.offsetX += x; this.offsetY += y; },
    scale(x) { this.scaleX *= x; },
    measureText(text) {
      const size = Number(this.font.match(/900 ([\d.]+)px/)?.[1] || 0);
      return { width: String(text).length * size * 0.6, actualBoundingBoxAscent: size * 0.72, actualBoundingBoxDescent: size * 0.08 };
    },
    recordText(type, text, x, y, maxWidth) {
      const metrics = this.measureText(text);
      calls.push({ type, text, x: this.offsetX + x * this.scaleX, y: this.offsetY + y, maxWidth, font: this.font,
        fillStyle: this.fillStyle, strokeStyle: this.strokeStyle, lineWidth: this.lineWidth,
        scaleX: this.scaleX, renderedWidth: metrics.width * this.scaleX,
        textHeight: metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent });
    },
    strokeText(text, x, y, maxWidth) { this.recordText('stroke', text, x, y, maxWidth); },
    fillText(text, x, y, maxWidth) { this.recordText('fill', text, x, y, maxWidth); },
  };
  return context;
}

function roleForTest(name) {
  return name.replace(/^mixamorig:?/, '').replace(/^Chest$/, 'Spine1').replace(/^UpperChest$/, 'Spine2')
    .replace(/^Left_Shoulder$/, 'LeftShoulder').replace(/^Right_Shoulder$/, 'RightShoulder')
    .replace(/^Left_UpperArm$/, 'LeftArm').replace(/^Right_UpperArm$/, 'RightArm')
    .replace(/^Left_LowerArm$/, 'LeftForeArm').replace(/^Right_LowerArm$/, 'RightForeArm')
    .replace(/^Left_Hand$/, 'LeftHand').replace(/^Right_Hand$/, 'RightHand')
    .replace(/^Left_UpperLeg$/, 'LeftUpLeg').replace(/^Right_UpperLeg$/, 'RightUpLeg')
    .replace(/^Left_LowerLeg$/, 'LeftLeg').replace(/^Right_LowerLeg$/, 'RightLeg')
    .replace(/^Left_Foot$/, 'LeftFoot').replace(/^Right_Foot$/, 'RightFoot')
    .replace(/^Left_Toes$/, 'LeftToeBase').replace(/^Right_Toes$/, 'RightToeBase');
}

function torsoSurface(mesh, root) {
  root.updateMatrixWorld(true);
  const bindToRoot = new THREE.Matrix4().multiplyMatrices(new THREE.Matrix4().copy(root.matrixWorld).invert(), mesh.bindMatrix);
  const bonePositions = new Map();
  mesh.skeleton.bones.forEach((bone, index) => {
    const role = roleForTest(bone.name);
    if (!bonePositions.has(role)) bonePositions.set(role, new THREE.Vector3().setFromMatrixPosition(
      new THREE.Matrix4().multiplyMatrices(bindToRoot, new THREE.Matrix4().copy(mesh.skeleton.boneInverses[index]).invert())));
  });
  const axis = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck'].map((name) => bonePositions.get(name)).filter(Boolean).sort((a, b) => a.y - b.y);
  const hips = bonePositions.get('Hips'), neck = bonePositions.get('Neck'), trunkLength = neck.y - hips.y;
  const centerAt = (y) => {
    let upper = axis.findIndex((point) => point.y >= y);
    if (upper <= 0) return (axis[upper < 0 ? axis.length - 1 : 0]).clone().setY(y);
    const a = axis[upper - 1], b = axis[upper], span = b.y - a.y;
    return a.clone().lerp(b, span > 1e-8 ? THREE.MathUtils.clamp((y - a.y) / span, 0, 1) : 0).setY(y);
  };
  const shoulders = ['LeftShoulder', 'RightShoulder'].map((name) => bonePositions.get(name)).filter(Boolean);
  const shoulderHalfWidth = shoulders.length === 2 ? Math.hypot(shoulders[0].x - shoulders[1].x, shoulders[0].z - shoulders[1].z) * 0.5 : trunkLength * 0.22;
  const shoulderY = shoulders.length ? shoulders.reduce((sum, shoulder) => sum + shoulder.y, 0) / shoulders.length : hips.y + trunkLength * 0.72;
  const radiusLimit = Math.max(shoulderHalfWidth * 1.8, trunkLength * 0.5);
  const position = mesh.geometry.getAttribute('position'), skinIndex = mesh.geometry.getAttribute('skinIndex'), skinWeight = mesh.geometry.getAttribute('skinWeight');
  const allowed = new Set(['Hips', 'Spine', 'Spine1', 'Spine2', 'LeftShoulder', 'RightShoulder', 'Neck']);
  const points = [], rootPositions = new Array(position.count), torsoMask = new Uint8Array(position.count);
  for (let vertex = 0; vertex < position.count; vertex++) {
    let torsoWeight = 0, otherWeight = 0;
    for (let component = 0; component < skinIndex.itemSize; component++) {
      const weight = getComponent(skinWeight, vertex, component);
      if (weight <= 1e-5) continue;
      if (allowed.has(roleForTest(mesh.skeleton.bones[getComponent(skinIndex, vertex, component)].name))) torsoWeight += weight;
      else otherWeight += weight;
    }
    if (torsoWeight < 0.6 || otherWeight > 0.4) continue;
    const point = new THREE.Vector3().fromBufferAttribute(position, vertex).applyMatrix4(bindToRoot), center = centerAt(point.y);
    rootPositions[vertex] = point;
    if (point.y < hips.y - trunkLength * 0.12 || point.y > neck.y + trunkLength * 0.03) continue;
    const radius = Math.hypot(point.x - center.x, point.z - center.z);
    if (radius > radiusLimit * 1.8) continue;
    points.push({ vertex, y: point.y, radius, angle: Math.atan2(point.x - center.x, point.z - center.z) });
    torsoMask[vertex] = 1;
  }
  const index = mesh.geometry.getIndex(), streamCount = index ? index.count : position.count, triangles = [];
  for (let i = 0; i + 2 < streamCount; i += 3) {
    const ids = [0, 1, 2].map((corner) => index ? index.getX(i + corner) : i + corner);
    if (!ids.every((id) => torsoMask[id])) continue;
    const trianglePoints = ids.map((id) => rootPositions[id]);
    triangles.push({ points: trianglePoints, minY: Math.min(...trianglePoints.map((point) => point.y)), maxY: Math.max(...trianglePoints.map((point) => point.y)) });
  }
  const lowerLimit = hips.y - trunkLength * 0.12, upperLimit = neck.y + trunkLength * 0.03;
  const binSize = (upperLimit - lowerLimit) / 32, triangleBins = Array.from({ length: 32 }, () => []);
  for (const triangle of triangles) {
    const first = THREE.MathUtils.clamp(Math.floor((triangle.minY - trunkLength * 0.08 - lowerLimit) / binSize), 0, 31);
    const last = THREE.MathUtils.clamp(Math.floor((triangle.maxY + trunkLength * 0.08 - lowerLimit) / binSize), 0, 31);
    for (let bin = first; bin <= last; bin++) triangleBins[bin].push(triangle);
  }
  return { bindToRoot, points, triangles, triangleBins, lowerLimit, binSize, centerAt, bonePositions, hips, shoulderY, trunkLength };
}

function angleDistance(a, b) { return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))); }

function torsoDirections(surface) {
  const left = surface.bonePositions.get('LeftShoulder') || surface.bonePositions.get('LeftUpLeg');
  const right = surface.bonePositions.get('RightShoulder') || surface.bonePositions.get('RightUpLeg');
  assert.ok(left && right, 'left and right landmarks define the torso orientation');
  const rightward = right.clone().sub(left).setY(0).normalize();
  const forward = new THREE.Vector3(0, 1, 0).cross(rightward).normalize();
  return { rightward, forward };
}

function rayTriangle(origin, dx, dz, { points }) {
  const [a, b, c] = points;
  const e1x = b.x - a.x, e1y = b.y - a.y, e1z = b.z - a.z;
  const e2x = c.x - a.x, e2y = c.y - a.y, e2z = c.z - a.z;
  const px = -dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y;
  const det = e1x * px + e1y * py + e1z * pz;
  if (Math.abs(det) < 1e-9) return Infinity;
  const inv = 1 / det, tx = origin.x - a.x, ty = origin.y - a.y, tz = origin.z - a.z;
  const u = (tx * px + ty * py + tz * pz) * inv;
  if (u < -1e-6 || u > 1.000001) return Infinity;
  const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x;
  const v = (dx * qx + dz * qz) * inv;
  if (v < -1e-6 || u + v > 1.000001) return Infinity;
  const distance = (e2x * qx + e2y * qy + e2z * qz) * inv;
  return distance > 1e-6 ? distance : Infinity;
}

function assertVestGeometry(vest, { frontDirection = false } = {}) {
  const { geometry } = vest, position = geometry.getAttribute('position');
  assert.equal(position.count, 48 * 14);
  assert.equal(geometry.userData.vestVertexCount, 48 * 14);
  assert.equal(geometry.userData.vestSegmentCount, 48);
  assert.equal(geometry.userData.vestRingCount, 14);
  assert.ok(Array.from(position.array).every(Number.isFinite), 'all shell positions are finite');
  assert.ok(Array.from(geometry.getAttribute('normal').array).every(Number.isFinite), 'all normals are finite');
  const [minRadius, maxRadius] = geometry.userData.vestRadiusRange;
  assert.ok(Number.isFinite(minRadius) && Number.isFinite(maxRadius) && minRadius > 0);
  assert.ok(maxRadius <= geometry.userData.vestRadiusLimit + 1e-6);
  assert.ok(maxRadius <= geometry.userData.vestTrunkLength * 1.05, 'radius remains bounded close to the torso');
  const uv = geometry.getAttribute('uv');
  for (let row = 0; row < 14; row++) {
    assert.equal(uv.getX(row * 48 + 12), 0.75, 'front number center uses a dedicated UV center');
    assert.equal(uv.getX(row * 48 + 36), 0.25, 'back number center uses a dedicated UV center');
  }
  if (frontDirection) {
    const front = new THREE.Vector3().fromBufferAttribute(position, 12 * 48 + 6);
    const back = new THREE.Vector3().fromBufferAttribute(position, 36);
    assert.ok(front.z > back.z, 'u=0.75 faces +Z, the character front');
  }
  const skinIndex = geometry.getAttribute('skinIndex'), skinWeight = geometry.getAttribute('skinWeight');
  const allowed = /^(Hips|Spine|Spine1|Spine2|Neck|LeftShoulder|RightShoulder)$/;
  for (let vertex = 0; vertex < position.count; vertex++) {
    let total = 0;
    for (let component = 0; component < skinIndex.itemSize; component++) {
      const weight = getComponent(skinWeight, vertex, component);
      total += weight;
      if (weight > 1e-6) assert.match(boneRoleForTest(vest.skeleton.bones[getComponent(skinIndex, vertex, component)].name), allowed);
    }
    assert.ok(Math.abs(total - 1) < 1e-4, `vertex ${vertex} skin weights are normalized`);
  }
}

function assertNumberSurfaceGap(vest, root, side, label, scale) {
  let surface = null;
  root.traverse((object) => {
    if (object.uuid === vest.geometry.userData.vestSourceUUID) surface = torsoSurface(object, root);
  });
  assert.ok(surface?.points.length, `${label}: a weighted torso surface is available`);
  const position = vest.geometry.getAttribute('position'), front = side === 'front';
  const { rightward, forward } = torsoDirections(surface);
  const centerAngle = front ? 0 : Math.PI, firstRow = front ? 4 : 5, lastRow = front ? 9 : 8;
  const gaps = [];
  for (let row = firstRow; row <= lastRow; row++) for (let segment = 0; segment < 48; segment++) {
    const vertex = row * 48 + segment;
    const point = new THREE.Vector3().fromBufferAttribute(position, vertex).applyMatrix4(surface.bindToRoot);
    const center = surface.centerAt(point.y), radius = Math.hypot(point.x - center.x, point.z - center.z);
    const offset = point.clone().sub(center).setY(0);
    const angle = Math.atan2(offset.dot(rightward), offset.dot(forward));
    if (angleDistance(angle, centerAngle) > 0.62) continue;
    const bin = surface.triangleBins[THREE.MathUtils.clamp(Math.floor((point.y - surface.lowerLimit) / surface.binSize), 0, surface.triangleBins.length - 1)];
    const hits = [];
    for (const triangle of bin) {
      if (point.y < triangle.minY - surface.trunkLength * 0.08 || point.y > triangle.maxY + surface.trunkLength * 0.08) continue;
      const direction = rightward.clone().multiplyScalar(Math.sin(angle)).addScaledVector(forward, Math.cos(angle));
      const hit = rayTriangle(center, direction.x, direction.z, triangle);
      if (Number.isFinite(hit)) hits.push(hit);
    }
    assert.ok(hits.length, `${label}: number-area vertex ${vertex} has an underlying torso surface`);
    const bodyRadius = hits.reduce((outer, hit) => Math.max(outer, hit), 0);
    gaps.push({ vertex, gap: radius - bodyRadius });
  }
  assert.ok(gaps.length >= 25, `${label}: every vertex in the number area is checked against the torso mesh`);
  const min = gaps.reduce((best, item) => item.gap < best.gap ? item : best);
  const max = gaps.reduce((best, item) => item.gap > best.gap ? item : best);
  const minGap = min.gap, maxGap = max.gap;
  assert.ok(minGap * scale >= 0.003,
    `${label}: every number-area vertex stays at least 3mm outside the torso (vertex ${min.vertex}, minimum ${minGap * scale}m after player fitting)`);
  assert.ok(maxGap * scale <= 0.012,
    `${label}: every number-area vertex stays within 12mm of the torso (vertex ${max.vertex}, maximum ${maxGap * scale}m after player fitting)`);
}

function assertNumberDirections(vest, surface, label) {
  const { rightward, forward } = torsoDirections(surface);
  const position = vest.geometry.getAttribute('position');
  for (const [side, segment, expected] of [['front', 12, forward], ['back', 36, forward.clone().negate()]]) {
    const vertex = side === 'front' ? 7 * 48 + segment : 7 * 48 + segment;
    const point = new THREE.Vector3().fromBufferAttribute(position, vertex).applyMatrix4(surface.bindToRoot);
    const center = surface.centerAt(point.y), offset = point.sub(center).setY(0).normalize();
    const angle = Math.atan2(offset.dot(rightward), offset.dot(expected));
    assert.ok(Math.abs(angle) <= THREE.MathUtils.degToRad(10),
      `${label}: ${side} number center is within 10 degrees of its shoulder-derived forward axis (${THREE.MathUtils.radToDeg(angle)}deg)`);
  }
}

function assertNumberUOrientation(vest, surface, label) {
  const { rightward } = torsoDirections(surface);
  const position = vest.geometry.getAttribute('position'), uv = vest.geometry.getAttribute('uv');
  const segments = vest.geometry.userData.vestSegmentCount, row = 7;
  for (const [side, centerSegment, expectedSign] of [['front', segments / 4, -1], ['back', segments * 3 / 4, 1]]) {
    const pair = [-1, 1].map((delta) => row * segments + (centerSegment + delta + segments) % segments);
    const vertices = pair.map((vertex) => {
      const point = new THREE.Vector3().fromBufferAttribute(position, vertex).applyMatrix4(surface.bindToRoot);
      const center = surface.centerAt(point.y);
      return { u: uv.getX(vertex), side: point.sub(center).dot(rightward) };
    });
    assert.notEqual(vertices[0].u, vertices[1].u, `${label}: ${side} number samples have different U coordinates`);
    const increasingU = vertices[0].u > vertices[1].u ? vertices[0] : vertices[1];
    assert.ok(expectedSign * increasingU.side > 0,
      `${label}: increasing U moves toward the viewer's right on the ${side} (${increasingU.side})`);
  }
}

function assertNumberArtwork(calls, number, label) {
  const fill = calls.filter((call) => call.type === 'fill'), stroke = calls.filter((call) => call.type === 'stroke');
  assert.equal(fill.length, 2, `${label}: front and back numbers are filled`);
  assert.equal(stroke.length, 2, `${label}: front and back numbers are outlined`);
  for (const [type, draws, color] of [['fill', fill, '#fff'], ['stroke', stroke, '#172338']]) {
    assert.deepEqual(draws.map((call) => call.text), [String(number), String(number)], `${label}: both sides show number ${number}`);
    assert.ok(draws.every((call) => call[type === 'fill' ? 'fillStyle' : 'strokeStyle'] === color), `${label}: ${type} color is retained`);
    assert.ok(draws.every((call) => Math.abs(call.y - 512 * 0.52) < 1e-6), `${label}: both numbers are centered vertically on the panels`);
    assert.deepEqual(draws.map((call) => call.x), [768, 256], `${label}: numbers are centered on chest and back`);
  }
  assert.ok(Math.abs(fill[0].textHeight / 512 - 0.35) < 0.01, `${label}: front glyph height is about 35% of the panel`);
  assert.ok(Math.abs(fill[1].textHeight / 512 - 0.45) < 0.01, `${label}: back glyph height is about 45% of the panel`);
  assert.ok(fill[1].textHeight > fill[0].textHeight, `${label}: back glyph is taller than the front glyph`);
  assert.equal(calls.filter((call) => call.type === 'fillRect').length, 0, `${label}: no opaque vest panels or trim are painted`);
}

function boneRoleForTest(name) {
  return name.replace(/^mixamorig:?/, '').replace(/^Chest$/, 'Spine1').replace(/^UpperChest$/, 'Spine2')
    .replace(/^Left_Shoulder$/, 'LeftShoulder').replace(/^Right_Shoulder$/, 'RightShoulder');
}

test('vest uses a fixed, smooth cylindrical shell with front-facing UVs and torso-only weights', () => {
  const f = fixture(true), previousDocument = globalThis.document, context = makeRecordingContext();
  globalThis.document = makeDocument(context);
  try {
    const vest = createTrainingVest(f.root, { number: 4 });
    assert.ok(vest, 'fixture produces a vest');
    assert.equal(vest.skeleton, f.mesh.skeleton);
    assertVestGeometry(vest, { frontDirection: true });
    assert.ok(vest.material.side === THREE.DoubleSide && vest.material.roughness > 0.8);
    assert.ok(vest.material.transparent && vest.material.alphaTest > 0, 'transparent pixels do not render as a vest base');
    assert.ok(vest.material.polygonOffset && vest.material.polygonOffsetFactor === -2 && vest.material.polygonOffsetUnits === -4,
      'number artwork is offset toward the camera');
    assert.equal(vest.material.depthWrite, false, 'transparent shell does not write depth over the jersey');
    assert.ok(vest.material.map, 'the number-only texture is applied to the cylindrical shell');
    assert.equal(vest.castShadow, false, 'the transparent shell does not cast a solid vest shadow');
    assertNumberArtwork(context.calls, 4, 'fixture number 4');
    const front = context.calls.find((call) => call.type === 'fill' && call.x === 768);
    const back = context.calls.find((call) => call.type === 'fill' && call.x === 256);
    assert.ok(front.renderedWidth <= 1024 * 0.25 * 0.6 + 1e-6, 'front number width is capped at 60% of the front panel');
    assert.ok(Math.abs(front.textHeight / 512 - 0.35) < 0.01, 'front number glyph height remains about 35% of the front panel height');
    assert.ok(Math.abs(back.textHeight / 512 - 0.45) < 0.01, 'back number glyph height is about 45% of the back panel height');
    assert.ok(back.textHeight > front.textHeight, 'back number is taller than the front number');
    assert.ok(back.renderedWidth <= 1024 * 0.18 + 1e-6, 'back number width remains within the back panel limit');
  } finally {
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
});

test('front numbers 11 and 23 use a shared height-based size within the panel width limit', () => {
  const heights = [];
  for (const number of [11, 23]) {
    const f = fixture(), previousDocument = globalThis.document, context = makeRecordingContext();
    globalThis.document = makeDocument(context);
    try {
      assert.ok(createTrainingVest(f.root, { number }), `fixture produces vest number ${number}`);
      const front = context.calls.find((call) => call.type === 'fill' && call.x === 768);
      assert.ok(front, `front number ${number} is drawn`);
      assert.ok(Math.abs(front.textHeight / 512 - 0.35) < 0.01, `number ${number} glyph height remains about 35% of the front panel`);
      assert.equal(front.maxWidth, undefined, `number ${number} preserves font height without Canvas maxWidth resizing`);
      assert.ok(front.renderedWidth <= 1024 * 0.25 * 0.6 + 1e-6, `number ${number} stays within 60% of the front panel width`);
      assert.ok(front.scaleX < 1, `two-digit number ${number} is compressed horizontally without shrinking its font`);
      heights.push(front.textHeight);
    } finally {
      if (previousDocument === undefined) delete globalThis.document;
      else globalThis.document = previousDocument;
    }
  }
  assert.equal(heights[0], heights[1], 'two-digit numbers retain the same glyph height');
});

test('vest geometry is based on bind-pose landmarks rather than the live pose', () => {
  const f = fixture(), previousDocument = globalThis.document;
  globalThis.document = makeDocument(makeRecordingContext());
  try {
    const before = createTrainingVest(f.root, { number: 7 }).geometry.getAttribute('position').array.slice();
    f.bones[0].position.y += 1; f.root.updateMatrixWorld(true);
    const after = createTrainingVest(f.root, { number: 7 }).geometry.getAttribute('position').array;
    assert.deepEqual(after, before);
  } finally {
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
});

test('vest orientation falls back to left and right upper-leg positions when shoulders are unavailable', () => {
  const f = fixture(), previousDocument = globalThis.document;
  f.bones[6].name = 'UnmappedLeftShoulder'; f.bones[7].name = 'UnmappedRightShoulder';
  globalThis.document = makeDocument(makeRecordingContext());
  try {
    const vest = createTrainingVest(f.root, { number: 7 });
    assert.ok(vest, 'fallback landmarks still produce a vest');
    let surface;
    f.root.traverse((object) => {
      if (object.uuid === vest.geometry.userData.vestSourceUUID) surface = torsoSurface(object, f.root);
    });
    assert.ok(surface, 'fallback torso landmarks are available to the direction assertion');
    assertNumberDirections(vest, surface, 'upper-leg direction fallback');
  } finally {
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
});

test('six fixed player numbers use the shared opt-in vest factory', () => {
  assert.deepEqual(ONLINE_TEAM_NUMBERS, { us: [4, 7, 11], them: [3, 8, 23] });
  assert.match(worldSource, /const side = team \? 'them' : 'us', number = ONLINE_TEAM_NUMBERS\[side\]\[i\]/);
  assert.match(worldSource, /if \(number != null\) createTrainingVest\(model, \{ number, scale: s \}\)/);
  assert.match(worldSource, /userData\.skipOutline/);
  assert.match(worldSource, /ring: color, number \}\)/, 'team colors still drive the ground rings');
  assert.doesNotMatch(worldSource, /color:\s*new THREE\.Color\(color\)/, 'player model colors are not overridden for vest artwork');
  assert.doesNotMatch(worldSource, /fcpBand|fcpPlane|fcpHand|fcp-jersey/);
});

test('all six player GLBs produce fixed-topology vests sharing only torso bones and clear nearby clothing', async () => {
  const previousDocument = globalThis.document, previousImage = globalThis.Image, previousSelf = globalThis.self;
  const context = makeRecordingContext();
  const image = () => {
    const listeners = new Map();
    return {
      height: 1, width: 1,
      addEventListener(name, callback) { listeners.set(name, callback); },
      removeEventListener(name) { listeners.delete(name); },
      set src(value) { queueMicrotask(() => { this.onload?.(); listeners.get('load')?.call(this); }); },
    };
  };
  globalThis.Image = class { constructor() { return image(); } };
  globalThis.self = globalThis;
  globalThis.document = { ...makeDocument(context), createElementNS: () => image() };
  const numberByClass = [null, 7, 23, 11, 3, 8, 4];
  try {
    for (let i = 1; i <= 6; i++) {
      const filename = readdirSync(new URL('../assets/', import.meta.url)).find((name) => name.startsWith(`m3d-npc-class${i}-`) && name.endsWith('.glb'));
      assert.ok(filename, `class ${i} GLB asset exists`);
      const bytes = readFileSync(new URL(`../assets/${filename}`, import.meta.url));
      const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
      const gltf = await new Promise((resolve, reject) => new GLTFLoader().parse(buffer, '', resolve, reject));
      let source;
      gltf.scene.traverse((object) => { if (!source && object.isSkinnedMesh) source = object; });
      assert.ok(source, `class ${i} contains a skinned mesh`);
      const number = numberByClass[i];
      const playerHeight = skinnedBounds(gltf.scene).getSize(new THREE.Vector3()).y;
      const scale = 1.75 / playerHeight;
      const callStart = context.calls.length;
      const vest = createTrainingVest(gltf.scene, { number, scale });
      assert.ok(vest, `class ${i} produces a vest`);
      assert.equal(vest.skeleton, source.skeleton);
      assertVestGeometry(vest);
      let surface;
      gltf.scene.traverse((object) => {
        if (object.uuid === vest.geometry.userData.vestSourceUUID) surface = torsoSurface(object, gltf.scene);
      });
      assert.ok(surface, `class ${i}: torso surface is available for direction checks`);
      assertNumberDirections(vest, surface, `class ${i} number ${number}`);
      assertNumberUOrientation(vest, surface, `class ${i} number ${number}`);
      assertNumberArtwork(context.calls.slice(callStart), number, `class ${i} number ${number}`);
      assertNumberSurfaceGap(vest, gltf.scene, 'front', `class ${i} front number ${number}`, scale);
      assertNumberSurfaceGap(vest, gltf.scene, 'back', `class ${i} back number ${number}`, scale);
    }
  } finally {
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
    if (previousImage === undefined) delete globalThis.Image;
    else globalThis.Image = previousImage;
    if (previousSelf === undefined) delete globalThis.self;
    else globalThis.self = previousSelf;
  }
});