import { ctx2d } from './canvas-guard.js';
import * as THREE from 'three';

const TORSO = new Set(['Hips', 'Spine', 'Spine1', 'Spine2']);
const TORSO_BONES = new Set([...TORSO, 'LeftShoulder', 'RightShoulder', 'Neck']);
const BODY_HEIGHT_BONES = new Set([...TORSO, 'Neck', 'Head', 'LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg', 'LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase']);
const COMPONENTS = ['getX', 'getY', 'getZ', 'getW'];
const VEST_SEGMENTS = 48, VEST_RINGS = 14;
const FRONT_NUMBER_HEIGHT = 0.35, BACK_NUMBER_HEIGHT = 0.45;

function boneRole(name) {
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

function bindFrame(mesh, root) {
  root.updateMatrixWorld(true);
  const rootInverse = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const bindToRoot = new THREE.Matrix4().multiplyMatrices(rootInverse, mesh.bindMatrix);
  const bonePositions = new Map(), bindBoneMatrix = new THREE.Matrix4(), inverseBind = new THREE.Matrix4();
  let minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < mesh.skeleton.bones.length; i++) {
    const bone = mesh.skeleton.bones[i];
    const role = boneRole(bone.name);
    if (bonePositions.has(role)) continue;
    inverseBind.copy(mesh.skeleton.boneInverses[i]).invert();
    bindBoneMatrix.multiplyMatrices(bindToRoot, inverseBind);
    const position = new THREE.Vector3().setFromMatrixPosition(bindBoneMatrix);
    bonePositions.set(role, position);
    if (BODY_HEIGHT_BONES.has(role)) { minY = Math.min(minY, position.y); maxY = Math.max(maxY, position.y); }
  }
  const bodyHeight = maxY - minY;
  return { bindToRoot, bonePositions, bodyHeight };
}

function torsoDirections(bonePositions) {
  let rightward = null;
  for (const [leftRole, rightRole] of [['LeftShoulder', 'RightShoulder'], ['LeftUpLeg', 'RightUpLeg']]) {
    const left = bonePositions.get(leftRole), right = bonePositions.get(rightRole);
    if (!left || !right) continue;
    const candidate = right.clone().sub(left).setY(0);
    if (candidate.lengthSq() > 1e-8) { rightward = candidate.normalize(); break; }
  }
  if (!rightward) return null;
  const forward = new THREE.Vector3(0, 1, 0).cross(rightward).normalize();
  return { rightward, forward };
}

function prepareTorso(mesh, root) {
  const geometry = mesh.geometry, position = geometry.getAttribute('position');
  const skinIndex = geometry.getAttribute('skinIndex'), skinWeight = geometry.getAttribute('skinWeight');
  if (!root || !position || !skinIndex || !skinWeight || !mesh.skeleton) return null;
  const frame = bindFrame(mesh, root), boneNames = mesh.skeleton.bones.map((bone) => boneRole(bone.name));
  const hips = frame.bonePositions.get('Hips'), neck = frame.bonePositions.get('Neck');
  const directions = torsoDirections(frame.bonePositions);
  const spine = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck'].map((name) => frame.bonePositions.get(name)).filter(Boolean);
  const trunkLength = neck && hips ? neck.y - hips.y : 0;
  if (spine.length < 4 || !(trunkLength > 1e-5) || !directions) return null;
  const shoulderBones = ['LeftShoulder', 'RightShoulder'].map((name) => frame.bonePositions.get(name)).filter(Boolean);
  const shoulderHalfWidth = shoulderBones.length === 2
    ? Math.hypot(shoulderBones[0].x - shoulderBones[1].x, shoulderBones[0].z - shoulderBones[1].z) * 0.5
    : trunkLength * 0.22;
  const torsoRadiusLimit = Math.max(shoulderHalfWidth * 1.8, trunkLength * 0.5);
  const radiusLimit = Math.max(shoulderHalfWidth * 2.7, trunkLength * 1.02);
  const lowerY = hips.y + trunkLength * 0.1, upperY = neck.y - trunkLength * 0.025;
  if (!(upperY > lowerY)) return null;
  const axis = spine.sort((a, b) => a.y - b.y);
  const centerAt = (y, out = new THREE.Vector3()) => {
    let upper = axis.findIndex((point) => point.y >= y);
    if (upper <= 0) return out.copy(axis[upper < 0 ? axis.length - 1 : 0]).setY(y);
    const a = axis[upper - 1], b = axis[upper], span = b.y - a.y;
    return out.copy(a).lerp(b, span > 1e-8 ? THREE.MathUtils.clamp((y - a.y) / span, 0, 1) : 0).setY(y);
  };
  const directionAt = (angle, out = new THREE.Vector3()) => out.copy(directions.rightward).multiplyScalar(Math.sin(angle))
    .addScaledVector(directions.forward, Math.cos(angle));
  const rootPositions = new Array(position.count), vertexWeights = new Array(position.count), torsoVertices = [];
  const torsoMask = new Uint8Array(position.count);
  const point = new THREE.Vector3(), axisPoint = new THREE.Vector3();
  const lowerLimit = hips.y - trunkLength * 0.12, upperLimit = neck.y + trunkLength * 0.03;
  for (let vertex = 0; vertex < position.count; vertex++) {
    point.fromBufferAttribute(position, vertex).applyMatrix4(frame.bindToRoot);
    rootPositions[vertex] = point.clone();
    const influences = [];
    let torsoWeight = 0, otherWeight = 0;
    for (let component = 0; component < skinIndex.itemSize; component++) {
      const weight = skinWeight[COMPONENTS[component]](vertex);
      if (weight <= 1e-5) continue;
      const boneIndex = skinIndex[COMPONENTS[component]](vertex), role = boneNames[boneIndex];
      if (TORSO_BONES.has(role)) { torsoWeight += weight; influences.push([boneIndex, weight]); }
      else otherWeight += weight;
    }
    vertexWeights[vertex] = influences;
    if (torsoWeight < 0.6 || otherWeight > 0.4 || point.y < lowerLimit || point.y > upperLimit) continue;
    centerAt(point.y, axisPoint);
    if (Math.hypot(point.x - axisPoint.x, point.z - axisPoint.z) > torsoRadiusLimit * 1.8) continue;
    torsoVertices.push(vertex); torsoMask[vertex] = 1;
  }
  const index = geometry.getIndex(), streamCount = index ? index.count : position.count, triangles = [];
  for (let i = 0; i + 2 < streamCount; i += 3) {
    const ids = [0, 1, 2].map((corner) => index ? index.getX(i + corner) : i + corner);
    if (!ids.every((id) => torsoMask[id])) continue;
    const points = ids.map((id) => rootPositions[id]);
    triangles.push({ points, minY: Math.min(...points.map((point) => point.y)), maxY: Math.max(...points.map((point) => point.y)) });
  }
  if (!torsoVertices.length) return null;
  const binCount = 32, binSize = (upperLimit - lowerLimit) / binCount;
  const triangleBins = Array.from({ length: binCount }, () => []);
  for (const triangle of triangles) {
    const first = THREE.MathUtils.clamp(Math.floor((triangle.minY - trunkLength * 0.08 - lowerLimit) / binSize), 0, binCount - 1);
    const last = THREE.MathUtils.clamp(Math.floor((triangle.maxY + trunkLength * 0.08 - lowerLimit) / binSize), 0, binCount - 1);
    for (let bin = first; bin <= last; bin++) triangleBins[bin].push(triangle);
  }
  const cellSize = Math.max(trunkLength * 0.08, 1e-4), spatialBins = new Map();
  const cellKey = (x, y, z) => `${x},${y},${z}`;
  for (const vertex of torsoVertices) {
    const point = rootPositions[vertex], key = cellKey(Math.floor(point.x / cellSize), Math.floor(point.y / cellSize), Math.floor(point.z / cellSize));
    const bin = spatialBins.get(key) || []; bin.push(vertex); spatialBins.set(key, bin);
  }
  const surfacePoints = [];
  for (const vertex of torsoVertices) {
    const point = rootPositions[vertex]; centerAt(point.y, axisPoint);
    const offset = point.clone().sub(axisPoint).setY(0);
    const angle = Math.atan2(offset.dot(directions.rightward), offset.dot(directions.forward));
    surfacePoints.push({ y: point.y, angle, radius: Math.hypot(point.x - axisPoint.x, point.z - axisPoint.z) });
  }
  const shouldersY = shoulderBones.length ? shoulderBones.reduce((sum, shoulder) => sum + shoulder.y, 0) / shoulderBones.length
    : hips.y + trunkLength * 0.72;
  return { frame, rootPositions, vertexWeights, torsoVertices, triangles, centerAt, directionAt, ...directions, hips, neck, trunkLength,
    lowerY, upperY, shoulderY: shouldersY, radiusLimit, fallbackRadius: shoulderHalfWidth || trunkLength * 0.22,
    lowerLimit, binSize, triangleBins, cellSize, spatialBins, cellKey, surfacePoints };
}

function angleDistance(a, b) { return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))); }

function nearestVertices(point, data, yWeight = 1) {
  const nearest = [{ id: -1, distance: Infinity }, { id: -1, distance: Infinity }, { id: -1, distance: Infinity }];
  const { cellSize, cellKey } = data, cx = Math.floor(point.x / cellSize), cy = Math.floor(point.y / cellSize), cz = Math.floor(point.z / cellSize);
  const maxRadius = Math.ceil(data.radiusLimit / cellSize) + 4;
  for (let radius = 0; radius <= maxRadius; radius++) {
    for (let x = -radius; x <= radius; x++) for (let y = -radius; y <= radius; y++) for (let z = -radius; z <= radius; z++) {
      if (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) !== radius) continue;
      const bin = data.spatialBins.get(cellKey(cx + x, cy + y, cz + z));
      if (!bin) continue;
      for (const id of bin) {
        const source = data.rootPositions[id], dx = source.x - point.x, dy = source.y - point.y, dz = source.z - point.z;
        const distance = dx * dx + dy * dy * yWeight + dz * dz;
        if (distance >= nearest[2].distance) continue;
        let slot = 2;
        while (slot > 0 && distance < nearest[slot - 1].distance) { nearest[slot] = nearest[slot - 1]; slot--; }
        nearest[slot] = { id, distance };
      }
    }
    if (nearest[2].id >= 0 && nearest[2].distance < (radius * cellSize) ** 2) break;
  }
  return nearest;
}

function rayTriangle(origin, dx, dz, { points }) {
  const a = points[0], b = points[1], c = points[2];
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

function percentile(values, fraction) {
  if (!values.length) return NaN;
  values.sort((a, b) => a - b);
  const index = (values.length - 1) * fraction, lower = Math.floor(index), upper = Math.ceil(index);
  return values[lower] + (values[upper] - values[lower]) * (index - lower);
}

function nearbyRadiusPercentile(y, angle, data) {
  const radii = [];
  for (const point of data.surfacePoints) {
    if (Math.abs(point.y - y) > data.trunkLength * 0.04 || angleDistance(angle, point.angle) > 0.16) continue;
    radii.push(point.radius);
  }
  return percentile(radii, 0.85);
}

function topAt(angle, data) {
  const { lowerY, upperY, shoulderY, trunkLength } = data;
  const notch = (distance, width) => distance >= width ? 0 : (1 + Math.cos(Math.PI * distance / width)) * 0.5;
  const side = Math.max(notch(angleDistance(angle, Math.PI / 2), 0.48), notch(angleDistance(angle, -Math.PI / 2), 0.48));
  const neckline = notch(angleDistance(angle, 0), 0.62);
  const armpitY = Math.max(lowerY + trunkLength * 0.2, shoulderY - trunkLength * 0.055);
  return upperY - Math.max(0, upperY - armpitY) * side - trunkLength * 0.095 * neckline;
}

function surfaceRadius(center, angle, y, data, gap) {
  const direction = data.directionAt(angle), origin = center.clone().setY(y);
  const hits = [];
  const bin = data.triangleBins[THREE.MathUtils.clamp(Math.floor((y - data.lowerLimit) / data.binSize), 0, data.triangleBins.length - 1)];
  for (const triangle of bin) {
    if (y < triangle.minY - data.trunkLength * 0.08 || y > triangle.maxY + data.trunkLength * 0.08) continue;
    const hit = rayTriangle(origin, direction.x, direction.z, triangle);
    if (Number.isFinite(hit)) hits.push(hit);
  }
  let distance = hits.length ? hits.reduce((outer, hit) => Math.max(outer, hit), 0) : nearbyRadiusPercentile(y, angle, data);
  if (!Number.isFinite(distance) || distance > data.radiusLimit) {
    const nearest = nearestVertices(origin, data, 2.5)[0];
    const point = nearest.id >= 0 ? data.rootPositions[nearest.id] : null;
    distance = point ? Math.hypot(point.x - center.x, point.z - center.z) : data.fallbackRadius;
  }
  return Math.max(distance + gap, data.trunkLength * 0.025);
}

function smoothRadii(radii) {
  let current = radii;
  for (let pass = 0; pass < 3; pass++) {
    const next = new Float32Array(current.length);
    for (let row = 0; row < VEST_RINGS; row++) for (let segment = 0; segment < VEST_SEGMENTS; segment++) {
      const at = row * VEST_SEGMENTS + segment;
      const left = row * VEST_SEGMENTS + (segment + VEST_SEGMENTS - 1) % VEST_SEGMENTS;
      const right = row * VEST_SEGMENTS + (segment + 1) % VEST_SEGMENTS;
      const below = Math.max(0, row - 1) * VEST_SEGMENTS + segment;
      const above = Math.min(VEST_RINGS - 1, row + 1) * VEST_SEGMENTS + segment;
      next[at] = current[at] * 0.7 + (current[left] + current[right] + current[below] + current[above]) * 0.075;
    }
    current = next;
  }
  return current;
}

function nearestThreeWeights(point, data) {
  const nearest = nearestVertices(point, data);
  const combined = new Map(); let sum = 0;
  for (const item of nearest) {
    if (item.id < 0) continue;
    const blend = 1 / (Math.sqrt(item.distance) + data.trunkLength * 0.005);
    sum += blend;
    for (const [bone, weight] of data.vertexWeights[item.id]) combined.set(bone, (combined.get(bone) || 0) + blend * weight);
  }
  const influences = [...combined].map(([bone, weight]) => [bone, weight / Math.max(sum, 1e-8)])
    .sort((a, b) => b[1] - a[1]).slice(0, 4);
  const total = influences.reduce((value, influence) => value + influence[1], 0) || 1;
  return { indices: influences.map(([bone]) => bone), weights: influences.map(([, weight]) => weight / total) };
}

function makeVestGeometry(mesh, data, { gap }) {
  const vertexCount = VEST_SEGMENTS * VEST_RINGS, positions = new Float32Array(vertexCount * 3);
  const skinIndex = new Uint16Array(vertexCount * 4), skinWeight = new Float32Array(vertexCount * 4), uv = new Float32Array(vertexCount * 2);
  const radii = new Float32Array(vertexCount);
  const angles = new Float32Array(VEST_SEGMENTS), rowHeights = new Float32Array(vertexCount);
  const bindToMesh = data.frame.bindToRoot.clone().invert(), center = new THREE.Vector3(), shellPoint = new THREE.Vector3();
  for (let segment = 0; segment < VEST_SEGMENTS; segment++) angles[segment] = Math.PI * 2 * (segment / VEST_SEGMENTS - 0.25);
  for (let row = 0; row < VEST_RINGS; row++) for (let segment = 0; segment < VEST_SEGMENTS; segment++) {
    const at = row * VEST_SEGMENTS + segment, angle = angles[segment];
    const top = topAt(angle, data), v = row / (VEST_RINGS - 1), y = data.lowerY + (top - data.lowerY) * v;
    data.centerAt(y, center);
    rowHeights[at] = y;
    radii[at] = surfaceRadius(center, angle, y, data, gap);
  }
  const smooth = smoothRadii(radii), finalRadii = new Float32Array(vertexCount);
  const minRadius = data.trunkLength * 0.025;
  for (let row = 0; row < VEST_RINGS; row++) {
    const rowRadii = Array.from({ length: VEST_SEGMENTS }, (_, segment) => {
      const at = row * VEST_SEGMENTS + segment;
      return Math.max(smooth[at], radii[at], minRadius);
    });
    for (let segment = 0; segment < VEST_SEGMENTS; segment++) {
      const at = row * VEST_SEGMENTS + segment, angle = angles[segment];
      const radius = finalRadii[at] = rowRadii[segment];
      data.centerAt(rowHeights[at], center);
      const direction = data.directionAt(angle);
      shellPoint.copy(center).addScaledVector(direction, radius).setY(rowHeights[at]);
      shellPoint.applyMatrix4(bindToMesh);
      positions.set(shellPoint.toArray(), at * 3);
      const blend = nearestThreeWeights(shellPoint, data);
      for (let i = 0; i < blend.indices.length; i++) {
        skinIndex[at * 4 + i] = blend.indices[i]; skinWeight[at * 4 + i] = blend.weights[i];
      }
      // Reversed U keeps increasing U on the viewer's right on both panels.
      uv[at * 2] = 1 - segment / VEST_SEGMENTS; uv[at * 2 + 1] = row / (VEST_RINGS - 1);
    }
  }
  const indices = new Uint16Array((VEST_RINGS - 1) * VEST_SEGMENTS * 6); let cursor = 0;
  for (let row = 0; row < VEST_RINGS - 1; row++) for (let segment = 0; segment < VEST_SEGMENTS; segment++) {
    const next = (segment + 1) % VEST_SEGMENTS, a = row * VEST_SEGMENTS + segment, b = row * VEST_SEGMENTS + next;
    const c = (row + 1) * VEST_SEGMENTS + next, d = (row + 1) * VEST_SEGMENTS + segment;
    indices.set([a, b, c, a, c, d], cursor); cursor += 6;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('skinIndex', new THREE.BufferAttribute(skinIndex, 4));
  geometry.setAttribute('skinWeight', new THREE.BufferAttribute(skinWeight, 4));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1)); geometry.computeVertexNormals();
  geometry.computeBoundingBox(); geometry.computeBoundingSphere();
  geometry.userData.vestVertexCount = vertexCount;
  geometry.userData.vestSegmentCount = VEST_SEGMENTS; geometry.userData.vestRingCount = VEST_RINGS;
  geometry.userData.vestRadiusRange = [Math.min(...finalRadii), Math.max(...finalRadii)];
  geometry.userData.vestTrunkLength = data.trunkLength; geometry.userData.vestRadiusLimit = data.radiusLimit;
  geometry.userData.vestSourceUUID = mesh.uuid;
  geometry.userData.vestSourcePointCount = data.surfacePoints.length;
  geometry.userData.vestFrontCenterU = 0.75; geometry.userData.vestBackCenterU = 0.25;
  return geometry;
}

function vestTexture(number) {
  const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 512;
  const ctx = ctx2d(canvas);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const drawNumber = (u, size, targetWidth, front) => {
    const text = String(number), x = canvas.width * u, y = canvas.height * 0.52;
    ctx.font = `900 ${size}px system-ui, sans-serif`;
    const metrics = ctx.measureText(text);
    const measuredHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    const targetHeight = canvas.height * (front ? FRONT_NUMBER_HEIGHT : BACK_NUMBER_HEIGHT);
    size = measuredHeight > 0 ? size * targetHeight / measuredHeight : targetHeight / 0.75;
    ctx.font = `900 ${size}px system-ui, sans-serif`;
    const horizontalScale = Math.min(1, targetWidth / Math.max(ctx.measureText(text).width, 1));
    ctx.lineWidth = Math.max(4, size * 0.12);
    const drawText = (method) => {
      if (horizontalScale < 1) {
        ctx.save(); ctx.translate(x, y); ctx.scale(horizontalScale, 1);
        ctx[method](text, 0, 0); ctx.restore();
      } else ctx[method](text, x, y);
    };
    ctx.strokeStyle = '#172338'; drawText('strokeText');
    ctx.fillStyle = '#fff'; drawText('fillText');
  };
  drawNumber(0.75, 100, canvas.width * 0.25 * 0.6, true);
  drawNumber(0.25, 120, canvas.width * 0.18, false);
  const texture = new THREE.CanvasTexture(canvas); texture.encoding = THREE.sRGBEncoding; texture.anisotropy = 8;
  return texture;
}

function vestMaterial(number) {
  return new THREE.MeshStandardMaterial({ color: 0xffffff, map: vestTexture(number), metalness: 0, roughness: 0.92,
    side: THREE.DoubleSide, transparent: true, alphaTest: 0.01, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
}

export function createTrainingVest(root, { number, scale = 1 } = {}) {
  let source = null, sourceData = null;
  root.traverse((object) => {
    if (!object.isSkinnedMesh || object.name.startsWith('TrainingVest-')
      || !object.geometry.getAttribute('skinIndex') || !object.geometry.getAttribute('skinWeight')) return;
    const candidate = prepareTorso(object, root);
    if (candidate && candidate.torsoVertices.length > (sourceData?.torsoVertices.length || 0)) { source = object; sourceData = candidate; }
  });
  if (!source || !sourceData) return null;
  const geometry = makeVestGeometry(source, sourceData, { gap: 0.006 / scale });
  const vest = new THREE.SkinnedMesh(geometry, vestMaterial(number));
  vest.name = `TrainingVest-${number}`; vest.position.copy(source.position); vest.quaternion.copy(source.quaternion); vest.scale.copy(source.scale);
  vest.matrix.copy(source.matrix); vest.matrixAutoUpdate = source.matrixAutoUpdate;
  vest.userData.skipOutline = true;
  vest.frustumCulled = false; vest.castShadow = false; vest.receiveShadow = false;
  source.parent.add(vest); vest.bind(source.skeleton, source.bindMatrix);
  return vest;
}