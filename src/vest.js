import * as THREE from 'three';

const TORSO = new Set(['Hips', 'Spine', 'Spine1', 'Spine2']);
const SHOULDERS = new Set(['LeftShoulder', 'RightShoulder']);
const BODY_HEIGHT_BONES = new Set([...TORSO, 'Neck', 'Head', 'LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg', 'LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase']);
const EXCLUDED = new Set(['Neck', 'Head', 'LeftForeArm', 'RightForeArm', 'LeftHand', 'RightHand',
  'LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg', 'LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase']);
const COMPONENTS = ['getX', 'getY', 'getZ', 'getW'];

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

function selectionData(mesh, { root = mesh.parent } = {}) {
  const geometry = mesh.geometry, position = geometry.getAttribute('position');
  const skinIndex = geometry.getAttribute('skinIndex'), skinWeight = geometry.getAttribute('skinWeight');
  const selected = new Uint8Array(position.count), rootPositions = new Array(position.count);
  if (!root || !skinIndex || !skinWeight) return { selected, rootPositions, triangleCount: 0 };
  const frame = bindFrame(mesh, root), boneNames = mesh.skeleton.bones.map((bone) => boneRole(bone.name));
  let geometryMinY = Infinity, geometryMaxY = -Infinity;
  for (let i = 0; i < position.count; i++) {
    geometryMinY = Math.min(geometryMinY, position.getY(i));
    geometryMaxY = Math.max(geometryMaxY, position.getY(i));
  }
  const geometryBodyHeight = geometryMaxY - geometryMinY;
  const hips = frame.bonePositions.get('Hips');
  const neck = frame.bonePositions.get('Neck');
  const bodyHeight = frame.bodyHeight;
  if (!hips || !(bodyHeight > 1e-6)) return { selected, rootPositions, triangleCount: 0, geometryBodyHeight };
  const shoulders = ['LeftShoulder', 'RightShoulder'].map((name) => frame.bonePositions.get(name)).filter(Boolean);
  const shoulderHalfWidth = shoulders.length === 2 ? shoulders[0].distanceTo(shoulders[1]) * 0.5
    : shoulders.length ? shoulders[0].distanceTo(hips) : bodyHeight * 0.14;
  const chestHalfWidth = THREE.MathUtils.clamp(shoulderHalfWidth || bodyHeight * 0.14, bodyHeight * 0.14, bodyHeight * 0.35);
  const torsoTop = neck ? neck.y - bodyHeight * 0.035 : hips.y + bodyHeight * 0.32;
  const innerNeckTop = neck ? neck.y - bodyHeight * 0.17 : torsoTop - bodyHeight * 0.12;
  const lowerHem = hips.y - bodyHeight * 0.045;
  const shoulderY = shoulders.length ? shoulders.reduce((sum, shoulder) => sum + shoulder.y, 0) / shoulders.length : hips.y + bodyHeight * 0.25;
  const armpitY = shoulderY - bodyHeight * 0.06;
  const selectionRadius = chestHalfWidth * 1.3;
  const allowedRadius = selectionRadius * 1.12;
  const excludedWeights = new Float32Array(position.count);
  const handWeights = new Float32Array(position.count);
  const strapWeights = new Float32Array(position.count);
  const pos = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    pos.fromBufferAttribute(position, i).applyMatrix4(frame.bindToRoot);
    rootPositions[i] = pos.clone();
    let excludedWeight = 0, handWeight = 0, torsoWeight = 0, shoulderWeight = 0;
    for (let j = 0; j < 4; j++) {
      const weight = skinWeight[COMPONENTS[j]](i), role = boneNames[skinIndex[COMPONENTS[j]](i)];
      if (EXCLUDED.has(role) || role?.startsWith('LeftHand') || role?.startsWith('RightHand')) excludedWeight += weight;
      if (role?.startsWith('LeftHand') || role?.startsWith('RightHand')) handWeight += weight;
      if (TORSO.has(role)) torsoWeight += weight;
      if (SHOULDERS.has(role)) shoulderWeight += weight;
    }
    excludedWeights[i] = excludedWeight;
    handWeights[i] = handWeight;
    strapWeights[i] = torsoWeight + shoulderWeight;
    const axisDistance = Math.hypot(pos.x - hips.x, pos.z - hips.z);
    const top = axisDistance < chestHalfWidth * 0.42 ? innerNeckTop : torsoTop;
    const strap = pos.y <= armpitY || strapWeights[i] >= 0.3;
    if (excludedWeight <= 0.5 && handWeight <= 0.2 && strap && pos.y >= lowerHem && pos.y <= top && axisDistance <= selectionRadius) selected[i] = 1;
  }
  const index = geometry.getIndex(), vertexCount = index ? index.count : position.count;
  const candidates = [], triangles = [];
  const edgeTriangles = new Map();
  const weldTolerance = Math.max(bodyHeight * 0.0001, 1e-6);
  const vertexKey = (id) => {
    const point = rootPositions[id];
    return `${Math.round(point.x / weldTolerance)},${Math.round(point.y / weldTolerance)},${Math.round(point.z / weldTolerance)}`;
  };
  const edgeKey = (a, b) => a < b ? `${a}|${b}` : `${b}|${a}`;
  for (let i = 0; i + 2 < vertexCount; i += 3) {
    const ids = [index ? index.getX(i) : i, index ? index.getX(i + 1) : i + 1, index ? index.getX(i + 2) : i + 2];
    const points = ids.map((id) => rootPositions[id]);
    const keys = ids.map(vertexKey);
    const eligible = ids.every((id) => {
      const point = rootPositions[id];
      return excludedWeights[id] <= 0.5 && handWeights[id] <= 0.2 && point.y >= lowerHem - bodyHeight * 0.035 && point.y <= torsoTop + bodyHeight * 0.035
        && (point.y <= armpitY + bodyHeight * 0.035 || strapWeights[id] >= 0.2)
        && Math.hypot(point.x - hips.x, point.z - hips.z) <= allowedRadius;
    });
    const selectedCount = ids.reduce((count, id) => count + selected[id], 0);
    const faceNormal = new THREE.Vector3().subVectors(points[1], points[0]).cross(new THREE.Vector3().subVectors(points[2], points[0])).normalize();
    const group = faceNormal.z > 0.25 ? 1 : faceNormal.z < -0.25 ? 2 : 0;
    const triangle = { ids, keys, group, sourceIndex: i / 3, candidateIndex: candidates.length, eligible, selected: eligible && selectedCount >= 2 };
    candidates.push(triangle);
    for (let edge = 0; edge < 3; edge++) {
      const key = edgeKey(keys[edge], keys[(edge + 1) % 3]);
      const neighbors = edgeTriangles.get(key) || [];
      neighbors.push(candidates.length - 1); edgeTriangles.set(key, neighbors);
    }
  }
  const currentTriangles = new Set();
  for (const triangle of candidates) {
    if (!triangle.selected) continue;
    triangles.push(triangle);
    currentTriangles.add(triangle.candidateIndex);
  }
  const rounds = 2;
  for (let round = 0; round < rounds; round++) {
    const added = new Set();
    for (const selectedIndex of currentTriangles) {
      const triangle = candidates[selectedIndex];
      for (let edge = 0; edge < 3; edge++) {
        const key = edgeKey(triangle.keys[edge], triangle.keys[(edge + 1) % 3]);
        for (const neighbor of edgeTriangles.get(key) || []) {
          if (!candidates[neighbor].selected && candidates[neighbor].eligible) added.add(neighbor);
        }
      }
    }
    if (!added.size) break;
    for (const i of added) {
      const triangle = candidates[i]; triangle.selected = true; triangles.push(triangle); currentTriangles.add(i);
    }
  }

  const selectedByEdge = new Map();
  for (const triangle of triangles) {
    for (let edge = 0; edge < 3; edge++) {
      const key = edgeKey(triangle.keys[edge], triangle.keys[(edge + 1) % 3]);
      const neighbors = selectedByEdge.get(key) || [];
      neighbors.push(triangle); selectedByEdge.set(key, neighbors);
    }
  }
  if (triangles.length > 20) {
    const visited = new Set(), islands = [];
    for (const start of triangles) {
      if (visited.has(start)) continue;
      const island = [], pending = [start]; visited.add(start);
      while (pending.length) {
        const triangle = pending.pop(); island.push(triangle);
        for (let edge = 0; edge < 3; edge++) {
          for (const neighbor of selectedByEdge.get(edgeKey(triangle.keys[edge], triangle.keys[(edge + 1) % 3])) || []) {
            if (!visited.has(neighbor)) { visited.add(neighbor); pending.push(neighbor); }
          }
        }
      }
      islands.push(island);
    }
    const largestIsland = Math.max(...islands.map((island) => island.length));
    const discard = new Set(islands.filter((island) => island.length < Math.max(3, largestIsland * 0.001)).flat());
    if (discard.size) {
      for (let i = triangles.length - 1; i >= 0; i--) if (discard.has(triangles[i])) triangles.splice(i, 1);
    }
  }

  const triangleCount = triangles.length;
  const boundaryNeighbors = new Map(), nodeLocalPositions = new Map(), edgeCounts = new Map();
  for (const triangle of triangles) {
    for (let corner = 0; corner < 3; corner++) {
      const key = triangle.keys[corner], id = triangle.ids[corner];
      const record = nodeLocalPositions.get(key) || { ids: [], point: new THREE.Vector3() };
      record.ids.push(id); record.point.add(new THREE.Vector3().fromBufferAttribute(position, id)); nodeLocalPositions.set(key, record);
      const next = (corner + 1) % 3, nextKey = triangle.keys[next], edge = edgeKey(key, nextKey);
      const recordEdge = edgeCounts.get(edge) || { count: 0, nodes: [key, nextKey] };
      recordEdge.count++; edgeCounts.set(edge, recordEdge);
    }
  }
  for (const record of nodeLocalPositions.values()) record.point.multiplyScalar(1 / record.ids.length);
  for (const { count, nodes } of edgeCounts.values()) {
    if (count !== 1) continue;
    for (let i = 0; i < 2; i++) {
      const neighbors = boundaryNeighbors.get(nodes[i]) || new Set();
      neighbors.add(nodes[1 - i]); boundaryNeighbors.set(nodes[i], neighbors);
    }
  }
  let smoothedPositions = new Map([...nodeLocalPositions].map(([key, record]) => [key, record.point.clone()]));
  for (let pass = 0; pass < 2; pass++) {
    const nextPositions = new Map();
    for (const [key, point] of smoothedPositions) {
      const neighbors = boundaryNeighbors.get(key);
      if (!neighbors?.size) { nextPositions.set(key, point); continue; }
      const average = point.clone();
      for (const neighbor of neighbors) average.add(smoothedPositions.get(neighbor));
      average.multiplyScalar(1 / (neighbors.size + 1));
      nextPositions.set(key, point.clone().lerp(average, 0.35));
    }
    smoothedPositions = nextPositions;
  }
  const smoothedBoundaryCount = [...boundaryNeighbors].reduce((count, [key]) => count
    + (smoothedPositions.get(key).distanceTo(nodeLocalPositions.get(key).point) > 1e-6 ? 1 : 0), 0);

  return { selected, rootPositions, triangleCount, frame, geometryBodyHeight, triangles, smoothedPositions, smoothedBoundaryCount };
}

export function selectVestVertices(mesh, options = {}) {
  return selectionData(mesh, options).selected;
}

function makeVestGeometry(mesh, data, { offset }) {
  const source = mesh.geometry, position = source.getAttribute('position');
  const normal = source.getAttribute('normal') || source.clone().computeVertexNormals().getAttribute('normal');
  const skinIndex = source.getAttribute('skinIndex'), skinWeight = source.getAttribute('skinWeight');
  const bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
  const triangles = data.triangles;
  for (const { ids } of triangles) {
    const points = ids.map((id) => data.rootPositions[id]);
    for (const point of points) {
      bounds.minX = Math.min(bounds.minX, point.x); bounds.maxX = Math.max(bounds.maxX, point.x);
      bounds.minY = Math.min(bounds.minY, point.y); bounds.maxY = Math.max(bounds.maxY, point.y);
    }
  }
  if (!triangles.length) return null;
  const chunks = [[], [], []];
  const sourceNormal = new THREE.Vector3();
  for (const triangle of triangles) {
    for (let corner = 0; corner < triangle.ids.length; corner++) {
      const id = triangle.ids[corner];
      const p = data.smoothedPositions.get(triangle.keys[corner]).clone();
      sourceNormal.fromBufferAttribute(normal, id).normalize();
      p.addScaledVector(sourceNormal, offset);
      const rootPoint = data.rootPositions[id];
      const u = (rootPoint.x - bounds.minX) / Math.max(1e-6, bounds.maxX - bounds.minX);
      const v = (rootPoint.y - bounds.minY) / Math.max(1e-6, bounds.maxY - bounds.minY);
      const chunk = chunks[triangle.group];
      chunk.push(p.x, p.y, p.z, sourceNormal.x, sourceNormal.y, sourceNormal.z);
      for (let k = 0; k < skinIndex.itemSize; k++) chunk.push(skinIndex[COMPONENTS[k]](id));
      for (let k = 0; k < skinWeight.itemSize; k++) chunk.push(skinWeight[COMPONENTS[k]](id));
      chunk.push(u, v);
    }
  }
  const geometry = new THREE.BufferGeometry();
  let start = 0;
  const stride = 3 + 3 + skinIndex.itemSize + skinWeight.itemSize + 2;
  const positions = new Float32Array(triangles.length * 3 * 3), normals = new Float32Array(triangles.length * 3 * 3);
  const indices = new Uint16Array(triangles.length * 3 * skinIndex.itemSize);
  const weights = new Float32Array(triangles.length * 3 * skinWeight.itemSize), uv = new Float32Array(triangles.length * 3 * 2);
  let vertex = 0;
  for (let group = 0; group < chunks.length; group++) {
    const chunk = chunks[group], count = chunk.length / stride;
    for (let v = 0; v < count; v++) {
      const at = v * stride;
      positions.set(chunk.slice(at, at + 3), vertex * 3); normals.set(chunk.slice(at + 3, at + 6), vertex * 3);
      indices.set(chunk.slice(at + 6, at + 6 + skinIndex.itemSize), vertex * skinIndex.itemSize);
      const weightStart = at + 6 + skinIndex.itemSize;
      weights.set(chunk.slice(weightStart, weightStart + skinWeight.itemSize), vertex * skinWeight.itemSize);
      uv.set(chunk.slice(weightStart + skinWeight.itemSize, weightStart + skinWeight.itemSize + 2), vertex * 2);
      vertex++;
    }
    if (count) { geometry.addGroup(start, count, group); start += count; }
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('skinIndex', new THREE.BufferAttribute(indices, skinIndex.itemSize));
  geometry.setAttribute('skinWeight', new THREE.BufferAttribute(weights, skinWeight.itemSize));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometry.computeBoundingBox(); geometry.computeBoundingSphere();
  geometry.userData.vestTriangleCount = triangles.length;
  geometry.userData.vestSourceTriangles = triangles.map((triangle) => triangle.sourceIndex);
  geometry.userData.vestSmoothedBoundaryCount = data.smoothedBoundaryCount;
  return geometry;
}

function grainTexture(color, number, size, mirror = false) {
  const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 768;
  const ctx = canvas.getContext('2d'), hex = '#' + new THREE.Color(color).getHexString();
  ctx.fillStyle = hex; ctx.fillRect(0, 0, canvas.width, canvas.height);
  let seed = 0x39a71;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 0x100000000; };
  for (let i = 0; i < 1800; i++) {
    const pale = rand() > 0.47;
    ctx.fillStyle = pale ? 'rgba(255,255,255,.035)' : 'rgba(12,28,48,.025)';
    const w = 1 + rand() * 5, h = 1 + rand() * 9;
    ctx.fillRect(rand() * canvas.width, rand() * canvas.height, w, h);
  }
  ctx.save();
  if (mirror) { ctx.translate(canvas.width, 0); ctx.scale(-1, 1); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.font = `900 ${size}px system-ui, sans-serif`;
  ctx.lineWidth = size > 200 ? 22 : 16; ctx.strokeStyle = '#161b2e'; ctx.strokeText(String(number), 256, 384, 440);
  ctx.fillStyle = '#fff'; ctx.fillText(String(number), 256, 384, 440);
  ctx.restore();
  const texture = new THREE.CanvasTexture(canvas); texture.encoding = THREE.sRGBEncoding; texture.anisotropy = 8;
  return texture;
}

function vestMaterials(color, number) {
  const base = grainTexture(color, '', 0), front = grainTexture(color, number, 166), back = grainTexture(color, number, 258, true);
  return [base, front, back].map((map) => new THREE.MeshStandardMaterial({
    color: 0xffffff, map, metalness: 0, roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  }));
}

export function createTrainingVest(root, { color, number, offsetRatio = 0.025 } = {}) {
  let source = null, selection = null;
  root.traverse((object) => {
    if (!object.isSkinnedMesh || !object.geometry.getAttribute('skinIndex') || !object.geometry.getAttribute('skinWeight')) return;
    const candidate = selectionData(object, { root });
    if (candidate.triangleCount && (!selection || candidate.triangleCount > selection.triangleCount)) { source = object; selection = candidate; }
  });
  if (!source) return null;
  const geometry = makeVestGeometry(source, selection, { offset: selection.geometryBodyHeight * offsetRatio });
  if (!geometry) return null;
  const vest = new THREE.SkinnedMesh(geometry, vestMaterials(color, number));
  vest.name = `TrainingVest-${number}`; vest.position.copy(source.position); vest.quaternion.copy(source.quaternion); vest.scale.copy(source.scale);
  vest.matrix.copy(source.matrix); vest.matrixAutoUpdate = source.matrixAutoUpdate;
  vest.frustumCulled = false; vest.castShadow = true; vest.receiveShadow = true;
  source.parent.add(vest); vest.bind(source.skeleton, source.bindMatrix);
  return vest;
}