import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import * as THREE from '../vendor/three.module.js';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';

const bundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/vest.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { createTrainingVest, selectVestVertices } = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const loaderBundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../vendor/loaders/GLTFLoader.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { GLTFLoader } = await import('data:text/javascript;base64,' + Buffer.from(loaderBundle.outputFiles[0].text).toString('base64'));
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

function bindLandmarks(mesh, root) {
  root.updateMatrixWorld(true);
  const rootInverse = root.matrixWorld.clone().invert();
  const bindToRoot = rootInverse.multiply(mesh.bindMatrix);
  const bonePositions = new Map(), inverse = new THREE.Matrix4();
  for (let i = 0; i < mesh.skeleton.bones.length; i++) {
    const name = mesh.skeleton.bones[i].name.replace(/^mixamorig:?/, '').replace(/^Chest$/, 'Spine1').replace(/^UpperChest$/, 'Spine2')
      .replace(/^Left_Shoulder$/, 'LeftShoulder').replace(/^Right_Shoulder$/, 'RightShoulder');
    inverse.copy(mesh.skeleton.boneInverses[i]).invert().premultiply(bindToRoot);
    bonePositions.set(name, new THREE.Vector3().setFromMatrixPosition(inverse));
  }
  const hips = bonePositions.get('Hips'), neck = bonePositions.get('Neck');
  const shoulders = [bonePositions.get('LeftShoulder'), bonePositions.get('RightShoulder')].filter(Boolean);
  const bodyBones = [...bonePositions].filter(([name]) => /^(Hips|Spine|Spine1|Spine2|Neck|Head|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftFoot|RightFoot|LeftToeBase|RightToeBase)$/.test(name));
  const bodyHeight = Math.max(...bodyBones.map(([, p]) => p.y)) - Math.min(...bodyBones.map(([, p]) => p.y));
  const shoulderHalfWidth = shoulders.length === 2 ? shoulders[0].distanceTo(shoulders[1]) * 0.5
    : shoulders.length ? shoulders[0].distanceTo(hips) : bodyHeight * 0.14;
  const halfWidth = THREE.MathUtils.clamp(shoulderHalfWidth || bodyHeight * 0.14, bodyHeight * 0.14, bodyHeight * 0.35);
  const shoulderY = shoulders.length ? shoulders.reduce((sum, shoulder) => sum + shoulder.y, 0) / shoulders.length : hips.y + bodyHeight * 0.25;
  return { bindToRoot, bonePositions, hips, neck, bodyHeight, halfWidth, armpitY: shoulderY - bodyHeight * 0.06 };
}

function torsoCoverage(mesh, vest, root) {
  const landmarks = bindLandmarks(mesh, root), { bindToRoot, hips, neck, bodyHeight, armpitY } = landmarks;
  const position = mesh.geometry.getAttribute('position'), index = mesh.geometry.getIndex();
  const skinIndex = mesh.geometry.getAttribute('skinIndex'), skinWeight = mesh.geometry.getAttribute('skinWeight');
  const vertexCount = index ? index.count : position.count, radius = landmarks.halfWidth * 1.3;
  const torsoTop = neck ? neck.y - bodyHeight * 0.035 : hips.y + bodyHeight * 0.32;
  const hem = hips.y - bodyHeight * 0.045, top = Math.min(torsoTop, armpitY);
  const selected = new Set(vest.geometry.userData.vestSourceTriangles);
  const areas = { front: 0, back: 0, coveredFront: 0, coveredBack: 0, interiorCandidates: 0, interiorHoles: 0 };
  for (let i = 0; i + 2 < vertexCount; i += 3) {
    const ids = [index ? index.getX(i) : i, index ? index.getX(i + 1) : i + 1, index ? index.getX(i + 2) : i + 2];
    const safe = ids.every((id) => {
      let excluded = 0, hand = 0;
      for (let component = 0; component < skinIndex.itemSize; component++) {
        const role = mesh.skeleton.bones[getComponent(skinIndex, id, component)]?.name.replace(/^mixamorig:?/, '').replace(/_/g, '');
        const weight = getComponent(skinWeight, id, component);
        if (/^(Neck|Head)|ForeArm|Hand|UpLeg|Leg|Foot|Toe/i.test(role || '')) excluded += weight;
        if (/Hand/i.test(role || '')) hand += weight;
      }
      return excluded <= 0.5 && hand <= 0.2;
    });
    if (!safe) continue;
    const points = ids.map((id) => new THREE.Vector3().fromBufferAttribute(position, id).applyMatrix4(bindToRoot));
    const edgeA = new THREE.Vector3().subVectors(points[1], points[0]), edgeB = new THREE.Vector3().subVectors(points[2], points[0]);
    const face = edgeA.clone().cross(edgeB), area = face.length() * 0.5;
    if (!(area > 1e-8) || Math.abs(face.z) / (2 * area) < 0.25) continue;
    const center = points[0].clone().add(points[1]).add(points[2]).multiplyScalar(1 / 3);
    if (!points.every((point) => point.y >= hem && point.y <= top && Math.hypot(point.x - hips.x, point.z - hips.z) <= radius)) continue;
    const front = face.z > 0, region = front ? 'front' : 'back';
    areas[region] += area;
    if (selected.has(i / 3)) areas[front ? 'coveredFront' : 'coveredBack'] += area;
    if (center.y >= hips.y + bodyHeight * 0.08 && center.y <= top - bodyHeight * 0.08
      && Math.hypot(center.x - hips.x, center.z - hips.z) <= landmarks.halfWidth * 0.9) {
      areas.interiorCandidates++;
      if (!selected.has(i / 3)) areas.interiorHoles++;
    }
  }
  return areas;
}

function skinnedModelBounds(root) {
  root.updateMatrixWorld(true);
  const bounds = new THREE.Box3(), position = new THREE.Vector3();
  root.traverse((mesh) => {
    if (!mesh.isSkinnedMesh || mesh.name.startsWith('TrainingVest-')) return;
    mesh.skeleton.update();
    const attribute = mesh.geometry.getAttribute('position');
    for (let i = 0; i < attribute.count; i++) {
      position.fromBufferAttribute(attribute, i);
      bounds.expandByPoint(mesh.boneTransform(i, position).applyMatrix4(mesh.matrixWorld));
    }
  });
  return bounds;
}

test('vest selection keeps torso and shoulder vertices while excluding head, neck, hands, legs, and distant cape', () => {
  const f = fixture(true), selected = selectVestVertices(f.mesh, { root: f.root });
  for (const group of ['torso', 'shoulder']) {
    const start = f.groups[group];
    assert.deepEqual(Array.from(selected.slice(start, start + 3)), [1, 1, 1], `${group} remains covered`);
  }
  for (const group of ['head', 'neck', 'neckline', 'hand', 'finger', 'leg', 'cape']) {
    const start = f.groups[group];
    assert.deepEqual(Array.from(selected.slice(start, start + 3)), [0, 0, 0], `${group} is excluded`);
  }
  const arm = f.groups.upperArm;
  assert.deepEqual(Array.from(selected.slice(arm, arm + 3)), [1, 1, 1], 'upper-arm weighting is allowed close to the torso');
  const partial = f.groups.partial;
  assert.deepEqual(Array.from(selected.slice(partial, partial + 3)), [1, 1, 0], 'region selection preserves the two in-region vertices of an edge triangle');
});

test('vest triangle closure includes two-of-three faces and smooths their exposed boundary', () => {
  const f = fixture(true), previousDocument = globalThis.document;
  const context = { fillRect() {}, save() {}, restore() {}, translate() {}, scale() {}, strokeText() {}, fillText() {} };
  globalThis.document = { createElement: () => ({ getContext: () => context }) };
  try {
    const vest = createTrainingVest(f.root, { color: 0x19b5fe, number: 4 });
    assert.ok(vest.geometry.userData.vestSourceTriangles.includes(f.groups.partial / 3), 'two selected vertices close the triangle');
    assert.ok(vest.geometry.userData.vestTriangleCount >= 4, 'disconnected torso/strap pieces survive alongside the connected region');
    assert.ok(vest.geometry.userData.vestSmoothedBoundaryCount > 0, 'boundary vertices are Laplacian-smoothed');
    assert.ok(vest.material.every((material) => material.polygonOffset && material.polygonOffsetFactor < 0), 'depth bias keeps the vest above clothing');
  } finally {
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
});

test('vest selection measures bones in bind space when mesh and live skeleton scales differ', () => {
  const f = fixture(), position = f.mesh.geometry.getAttribute('position');
  for (let i = 0; i < position.count; i++) {
    position.setXYZ(i, position.getX(i) * 4, position.getY(i) * 4, position.getZ(i) * 4);
  }
  position.needsUpdate = true;
  f.bones.forEach((bone, i) => {
    const bindPose = bone.matrixWorld.clone();
    bindPose.elements[12] *= 4; bindPose.elements[13] *= 4; bindPose.elements[14] *= 4;
    f.mesh.skeleton.boneInverses[i].copy(bindPose.invert());
  });
  const selected = selectVestVertices(f.mesh, { root: f.root });
  for (const group of ['torso', 'shoulder']) {
    const start = f.groups[group];
    assert.deepEqual(Array.from(selected.slice(start, start + 3)), [1, 1, 1], `${group} remains covered in bind space`);
  }
});

test('selection uses bind-pose bone positions even when the live skeleton is posed', () => {
  const f = fixture(), before = selectVestVertices(f.mesh, { root: f.root });
  f.bones[0].position.y += 1;
  f.root.updateMatrixWorld(true);
  const after = selectVestVertices(f.mesh, { root: f.root });
  assert.deepEqual(after, before);
});

test('generated vest is offset over the clothes and shares the source skeleton and skin weights', () => {
  const f = fixture(), previousDocument = globalThis.document;
  const context = { fillRect() {}, save() {}, restore() {}, translate() {}, scale() {}, strokeText() {}, fillText() {} };
  globalThis.document = { createElement: () => ({ getContext: () => context }) };
  try {
    f.root.scale.setScalar(1.7);
    f.root.updateMatrixWorld(true);
    const vest = createTrainingVest(f.root, { color: 0x19b5fe, number: 4 });
    assert.ok(vest, 'selected torso triangles produce a vest');
    assert.equal(vest.skeleton, f.mesh.skeleton);
    assert.equal(vest.geometry.getAttribute('skinIndex').count, vest.geometry.getAttribute('position').count);
    assert.equal(vest.geometry.getAttribute('skinWeight').count, vest.geometry.getAttribute('position').count);
    assert.deepEqual(Array.from(vest.geometry.getAttribute('skinWeight').array), [
      ...f.mesh.geometry.getAttribute('skinWeight').array.slice(0, 12),
      ...f.mesh.geometry.getAttribute('skinWeight').array.slice(12, 24),
    ]);
    assert.ok(Math.abs(vest.geometry.getAttribute('position').getZ(0) - 0.126) < 1e-6, 'shell offset is 2.5% of source geometry height despite a scaled root');
    assert.equal(vest.geometry.userData.vestTriangleCount, 2);
  } finally {
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
});

test('six fixed player numbers are assigned at team creation and vest creation stays opt-in', () => {
  assert.match(worldSource, /team \? \[3, 8, 23\] : \[4, 7, 11\]/);
  assert.match(worldSource, /if \(number != null\) createTrainingVest/);
  assert.doesNotMatch(worldSource, /fcpBand|fcpPlane|fcpHand|fcp-jersey/);
});

test('all six real player GLBs produce a substantial vest sharing their skeleton', async () => {
  const previousDocument = globalThis.document;
  const previousImage = globalThis.Image;
  const previousSelf = globalThis.self;
  const context = { fillRect() {}, save() {}, restore() {}, translate() {}, scale() {}, strokeText() {}, fillText() {} };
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
  globalThis.document = {
    createElement: () => ({ getContext: () => context }),
    createElementNS: () => image(),
  };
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
      const sourceSkinIndex = source.geometry.getAttribute('skinIndex'), sourceSkinWeight = source.geometry.getAttribute('skinWeight');
      for (let vertex = 0; vertex < sourceSkinIndex.count; vertex++) {
        for (let component = 0; component < sourceSkinIndex.itemSize; component++) {
          if (getComponent(sourceSkinWeight, vertex, component) > 0) {
            const boneIndex = getComponent(sourceSkinIndex, vertex, component);
            assert.ok(source.skeleton.bones[boneIndex], `class ${i} source vertex ${vertex} references bone ${boneIndex} of ${source.skeleton.bones.length}`);
          }
        }
      }
      const vest = createTrainingVest(gltf.scene, { color: 0x19b5fe, number: i });
      assert.ok(vest, `class ${i} produces a vest`);
      assert.equal(vest.skeleton, source.skeleton, `class ${i} vest shares its skeleton`);
      assert.ok(vest.geometry.userData.vestTriangleCount >= 100, `class ${i} vest has enough triangles (${vest.geometry.userData.vestTriangleCount})`);
      assert.ok(vest.geometry.userData.vestTriangleCount < source.geometry.getIndex().count / 3, `class ${i} vest is a torso subset`);

      source.geometry.computeBoundingBox();
      const sourcePosition = source.geometry.getAttribute('position'), sourceIndex = source.geometry.getIndex();
      const acceptedBounds = new THREE.Box3();
      for (const triangle of vest.geometry.userData.vestSourceTriangles) {
        for (let corner = 0; corner < 3; corner++) {
          const streamIndex = triangle * 3 + corner, vertex = sourceIndex ? sourceIndex.getX(streamIndex) : streamIndex;
          acceptedBounds.expandByPoint(new THREE.Vector3().fromBufferAttribute(sourcePosition, vertex));
        }
      }
      const geometryHeight = source.geometry.boundingBox.max.y - source.geometry.boundingBox.min.y, margin = geometryHeight * 0.05;
      for (const axis of ['x', 'y', 'z']) {
        assert.ok(vest.geometry.boundingBox.min[axis] >= acceptedBounds.min[axis] - margin, `class ${i} vest minimum ${axis} stays near selected source geometry`);
        assert.ok(vest.geometry.boundingBox.max[axis] <= acceptedBounds.max[axis] + margin, `class ${i} vest maximum ${axis} stays near selected source geometry`);
      }
      const coverage = torsoCoverage(source, vest, gltf.scene);
      assert.ok(coverage.front > 0 && coverage.back > 0, `class ${i} has measurable front and back torso-band areas`);
      assert.ok(coverage.front > 0 && coverage.coveredFront / coverage.front >= 0.7,
        `class ${i} front vest covers >=70% of torso-band surface (${(100 * coverage.coveredFront / coverage.front).toFixed(1)}%)`);
      assert.ok(coverage.back > 0 && coverage.coveredBack / coverage.back >= 0.7,
        `class ${i} back vest covers >=70% of torso-band surface (${(100 * coverage.coveredBack / coverage.back).toFixed(1)}%)`);
      assert.ok(coverage.interiorCandidates > 0, `class ${i} has measurable interior torso faces`);
      assert.ok(coverage.interiorHoles <= 3, `class ${i} has no interior gaps larger than three triangles (${coverage.interiorHoles}/${coverage.interiorCandidates})`);

      const modelBounds = skinnedModelBounds(gltf.scene);
      const fit = new THREE.Group(); fit.scale.setScalar(1.95 / modelBounds.getSize(new THREE.Vector3()).y);
      fit.position.y = -modelBounds.min.y * fit.scale.y; fit.add(gltf.scene); fit.updateMatrixWorld(true);
      source.skeleton.update();
      const spine1 = source.skeleton.bones.find((bone) => /(?:Spine1|Chest)$/i.test(bone.name));
      assert.ok(spine1, `class ${i} has a Spine1 bone`);
      const vestBounds = new THREE.Box3(), skinnedPosition = new THREE.Vector3();
      const vestPosition = vest.geometry.getAttribute('position'), vestSkinIndex = vest.geometry.getAttribute('skinIndex'), vestSkinWeight = vest.geometry.getAttribute('skinWeight');
      for (let vertex = 0; vertex < vestPosition.count; vertex++) {
        for (let component = 0; component < vestSkinIndex.itemSize; component++) {
          if (getComponent(vestSkinWeight, vertex, component) > 0) {
            const boneIndex = getComponent(vestSkinIndex, vertex, component);
            assert.ok(vest.skeleton.bones[boneIndex], `class ${i} vertex ${vertex} references bone ${boneIndex} of ${vest.skeleton.bones.length}`);
          }
        }
        skinnedPosition.fromBufferAttribute(vestPosition, vertex);
        vest.boneTransform(vertex, skinnedPosition);
        assert.ok([skinnedPosition.x, skinnedPosition.y, skinnedPosition.z].every(Number.isFinite), `class ${i} vertex ${vertex} has finite skinned coordinates (${skinnedPosition.toArray()})`);
        skinnedPosition.applyMatrix4(vest.matrixWorld);
        assert.ok([skinnedPosition.x, skinnedPosition.y, skinnedPosition.z].every(Number.isFinite), `class ${i} vertex ${vertex} has finite world coordinates (${skinnedPosition.toArray()}; matrix=${vest.matrixWorld.elements})`);
        vestBounds.expandByPoint(skinnedPosition);
      }
      const vestCenter = vestBounds.getCenter(new THREE.Vector3());
      const spinePosition = spine1.getWorldPosition(new THREE.Vector3());
      const spineDistance = vestCenter.distanceTo(spinePosition);
      assert.ok(spineDistance <= 0.15, `class ${i} skinned vest center is within 15 cm of Spine1 (${spineDistance.toFixed(3)} m; center=${vestCenter.toArray().map((n) => n.toFixed(3))}, spine=${spinePosition.toArray().map((n) => n.toFixed(3))}, modelHeight=${modelBounds.getSize(new THREE.Vector3()).y.toFixed(3)}, fitScale=${fit.scale.y.toFixed(3)})`);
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