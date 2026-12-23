import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import * as THREE from '../vendor/three.module.js';

const bundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/world.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { World, crowdMaterial, crowdInstances, crowdStands } = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const worldSource = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const styleSource = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
const r150MapChunk = THREE.ShaderChunk.map_fragment;

function crowdState() {
  return {
    crowdUniforms: { time: { value: 0 }, idle: { value: 1 }, team: { value: -1 }, cheer: { value: 0 }, strength: { value: 0 } },
    crowdCheerLife: 0, crowdCheerDuration: 1.5,
  };
}

test('crowdCheer selects HOME and RIVALS and rejects unknown teams or zero strength', () => {
  const world = crowdState();
  assert.equal(World.prototype.crowdCheer.call(world, 'home'), true);
  assert.equal(world.crowdUniforms.team.value, 0);
  assert.equal(world.crowdUniforms.cheer.value, 1);
  assert.equal(world.crowdCheerDuration, 1.5);

  assert.equal(World.prototype.crowdCheer.call(world, 'rivals', 0.32), true);
  assert.equal(world.crowdUniforms.team.value, 1);
  assert.equal(world.crowdUniforms.strength.value, 0.32);
  assert.equal(world.crowdCheerDuration, 0.9);
  assert.equal(World.prototype.crowdCheer.call(world, 'visitors', 1), false);
  assert.equal(World.prototype.crowdCheer.call(world, 'us', 0), false);
  assert.equal(world.crowdUniforms.team.value, 1, 'invalid cheers do not replace the active team');
});

test('crowd cheer decays using real elapsed time and clears reaction strength at expiry', () => {
  const world = crowdState();
  World.prototype.crowdCheer.call(world, 'us', 1);
  World.prototype.updateCrowd.call(world, 0.375);
  assert.equal(world.crowdCheerLife, 1.125);
  assert.equal(world.crowdUniforms.cheer.value, 0.75);
  assert.equal(world.crowdUniforms.time.value, 0.375);

  World.prototype.updateCrowd.call(world, 2);
  assert.equal(world.crowdCheerLife, 0);
  assert.equal(world.crowdUniforms.cheer.value, 0);
  assert.equal(world.crowdUniforms.strength.value, 0);
});

test('low quality reduces crowd instances and restoring high quality restores them', () => {
  const world = crowdState(), qualities = [];
  world.crowdMeshes = { setQuality: (quality) => qualities.push(quality) };
  world.post = { setQuality: (quality) => qualities.push(quality) };
  World.prototype.setQuality.call(world, 'low');
  assert.equal(world.crowdUniforms.idle.value, 0);
  World.prototype.setQuality.call(world, 'high');
  assert.equal(world.crowdUniforms.idle.value, 1);
  assert.deepEqual(qualities, ['low', 'low', 'high', 'high']);
});

test('scoring burst cheers the color-matched team and defensive hooks create smaller ripples', () => {
  const cheerCalls = [];
  const world = {
    fx: { geometry: { attributes: { position: { count: 0, needsUpdate: false } } }, material: { color: { set() {} } } },
    fxV: [], usColor: { getHex: () => 0x2f7bff }, themColor: { getHex: () => 0xff5a1f },
    crowdCheer: (...args) => cheerCalls.push(args),
  };
  World.prototype.burst.call(world, 0x2f7bff);
  World.prototype.burst.call(world, 0xff5a1f);
  assert.deepEqual(cheerCalls, [['us', 1], ['them', 1]]);
  assert.match(mainSource, /if \(!mine && \(online \? G\.onlinePlay\?\.defensePower : pw\)\) world\.crowdCheer\('us', 0\.95\)/);
  assert.match(mainSource, /how === 'steal' \|\| how === 'block'\) world\.crowdCheer\(mine \? 'them' : 'us', 0\.32\)/);
  assert.match(mainSource, /world\.crowdCheer\('them', 0\.9\)/, 'technical foul points cheer RIVALS');
});

test('3D crowd parts use shared instanced meshes over a static seeded stands texture', () => {
  assert.match(worldSource, /crowd\.parts = \[crowd\.body, crowd\.head, crowd\.hair, crowd\.arms, crowd\.face, crowd\.signs\]/);
  assert.match(worldSource, /R = rng\(7\), F = rng\(37\), fans = \[\], signs = \[\]/);
  assert.match(worldSource, /SIGN_TEXT = \['GO HOME!', 'PEEK!', 'D-FENSE', '♥', 'SPLASH!', "LET'S GO", 'MVP', 'OPEN!', '★★★'\]/);
  assert.match(worldSource, /SIGN_VARIANTS = \[0, 1, 2, 4, 5\]/);
  assert.match(worldSource, /x\.lineWidth = 6; x\.strokeStyle = INK; x\.strokeText\(SIGN_TEXT\[i\], 0, 3, 200\)/);
  assert.match(worldSource, /x\.font = '900 64px system-ui,sans-serif'/);
  assert.match(worldSource, /new THREE\.PlaneGeometry\(1\.8, 0\.9\)/);
  assert.match(worldSource, /y: 1\.02, z: 0\.055/);
  assert.match(worldSource, /FAN_HOME = '#40618f', FAN_RIVAL = '#96553f'/);
  for (const hex of worldSource.match(/FAN_NEUTRAL = \[([^\]]+)\]/)[1].match(/#[0-9a-f]{6}/g)) {
    const hsl = new THREE.Color(hex).getHSL({});
    assert.ok(hsl.s < 0.3, `${hex} stays low in saturation so the crowd never competes with the players`);
  }
  assert.match(worldSource, /FAN_SKIN = \['#ecd2bf', '#cc9f7c', '#8f6248', '#6a4a3b'\]/);
  assert.match(worldSource, /FAN_HAIR = \['#211d24', '#211d24', '#211d24', '#3b2b25', '#3b2b25', '#68432f'/);
  assert.match(worldSource, /x\.ellipse\(22, 29, 2\.9, 3\.9, 0, 0, TAU\); x\.ellipse\(42, 29, 2\.9, 3\.9, 0, 0, TAU\)/);
  assert.match(worldSource, /step = 38 \* sc/);
  assert.match(worldSource, /if \(R\(\) < 0\.025\) continue/);
  assert.match(worldSource, /scale\.setScalar\(fanScale\)/);
  assert.match(worldSource, /new THREE\.PlaneGeometry\(1\.8, 0\.9\)/);
  assert.match(worldSource, /i % 2 \? '#3d639c' : '#b5583b'/);
  assert.match(mainSource, /usColor: 0x2f7bff/);
  assert.match(styleSource, /:root\{--us:#2f7bff;/);
  assert.match(mainSource, /themColor: 0xff5a1f/);
  assert.match(worldSource, /marker\(usColor, 'HOME', true\)/);
  assert.match(worldSource, /ring: color/);
  const staticTexture = worldSource.match(/function crowdTexture\(\) \{([\s\S]*?)\n\}/)[1];
  assert.doesNotMatch(staticTexture, /fillText|ellipse\(/, 'static wall texture contains stands but no painted fans or signs');
});

function crowdAssets() {
  const fans = [
    { x: 180, y: 170, scale: 0.72, row: 0, team: 0, top: '#2f7bff', skin: '#f7d7bf', hair: '#2b2730', low: true, sign: 0, raised: true, phase: 0, speed: 1 },
    { x: 520, y: 235, scale: 0.79, row: 1, team: 1, top: '#ff5a1f', skin: '#d9a06a', hair: '#3b2b25', low: true, sign: -1, phase: 1, speed: 1.2 },
    { x: 860, y: 300, scale: 0.86, row: 2, team: 2, top: '#ffd400', skin: '#8a5132', hair: null, low: false, sign: 1, raised: false, phase: 2, speed: 0.8 },
    { x: 1200, y: 365, scale: 0.93, row: 3, team: 0, top: '#2f7bff', skin: '#f7d7bf', hair: '#d9b26a', low: false, sign: -1, phase: 3, speed: 1.1 },
  ];
  return { fans, fanTexture: new THREE.Texture(), faceTexture: new THREE.Texture(), signTexture: new THREE.Texture(), width: 2048, height: 512 };
}

const testWalls = [
  { w: 40, x: 0, z: -18, ry: 0 },
  { w: 30, x: -15, z: -6, ry: Math.PI / 2 },
  { w: 30, x: 15, z: -6, ry: -Math.PI / 2 },
];

test('crowd has one instanced mesh per part, preserves team colors, and prioritizes low-quality fans', () => {
  const crowd = crowdInstances(crowdAssets(), crowdState().crowdUniforms, testWalls);
  const parts = ['body', 'head', 'hair', 'arms', 'face', 'signs'];
  assert.deepEqual(crowd.parts.map((mesh) => mesh.name), parts.map((part) => `crowd-${part}`));
  assert.ok(crowd.parts.every((mesh) => mesh.isInstancedMesh));
  assert.deepEqual(parts.map((part) => crowd[part].count), [12, 12, 12, 24, 12, 6]);
  const firstFanMatrix = new THREE.Matrix4().fromArray(crowd.body.instanceMatrix.array, 0);
  assert.ok(Math.abs(firstFanMatrix.elements[13] - (4.2 + 4.5 - 170 * 9 / 512 - 0.08 * 0.9)) < 1e-6, 'crowd stays anchored to the bleacher wall height after scaling');
  assert.ok(Math.abs(Math.hypot(firstFanMatrix.elements[0], firstFanMatrix.elements[1], firstFanMatrix.elements[2]) - 0.9) < 1e-6, 'crowd figures are 1.25x larger');
  assert.equal(crowd.body.material.color.getHex(), 0xbcbcbc, 'muted material tint prevents the stronger lighting from washing out crowd colors');
  assert.equal(crowd.body.material.envMapIntensity, 0);
  assert.equal(crowd.face.geometry.parameters.width, 0.38);
  assert.equal(crowd.signs.geometry.parameters.width, 1.8);
  assert.equal(crowd.signs.geometry.parameters.height, 0.9);
  const firstHeadMatrix = new THREE.Matrix4().fromArray(crowd.head.instanceMatrix.array, 0);
  const firstFaceMatrix = new THREE.Matrix4().fromArray(crowd.face.instanceMatrix.array, 0);
  assert.ok(firstFaceMatrix.elements[14] - firstHeadMatrix.elements[14] > 0.225 * 0.9, 'face texture sits just in front of the head surface');
  const firstSignMatrix = new THREE.Matrix4().fromArray(crowd.signs.instanceMatrix.array, 0);
  assert.ok(firstSignMatrix.elements[13] - 0.45 * 0.9 > firstHeadMatrix.elements[13] + 0.225 * 0.9, 'enlarged signs sit above the head');

  const teamIds = crowd.body.geometry.getAttribute('crowdTeamId').array;
  assert.deepEqual([0, 1, 2].map((team) => Array.from(teamIds).filter((value) => value === team).length), [6, 3, 3]);
  const color = new THREE.Color();
  crowd.body.getColorAt(0, color);
  assert.equal(color.getHex(), 0x2f7bff, 'blue-team tops use FAN_TOP blue');
  crowd.body.getColorAt(1, color);
  assert.equal(color.getHex(), 0xff5a1f, 'opponent tops use FAN_TOP orange');
  crowd.head.getColorAt(0, color);
  assert.equal(color.getHex(), 0xf7d7bf, 'heads use the shared skin palette');
  crowd.head.getColorAt(1, color);
  assert.equal(color.getHex(), 0xd9a06a, 'skin palette includes a visible wheat tone');
  crowd.head.getColorAt(2, color);
  assert.equal(color.getHex(), 0x8a5132, 'skin palette includes a visible brown tone');
  assert.equal(crowd.hair.geometry.getAttribute('crowdHasHair').array[2], 0);
  assert.equal(crowd.hair.geometry.getAttribute('crowdDarkHair').array[0], 0, 'non-palette hair keeps its original lighting');
  assert.equal(crowd.hair.geometry.getAttribute('crowdDarkHair').array[1], 1, 'dark brown hair receives the hair-only shading');
  assert.equal(crowd.hair.geometry.getAttribute('crowdDarkHair').array[3], 0, 'blond hair keeps its original lighting');
  assert.equal(crowd.signs.geometry.getAttribute('crowdVariant').array[0], 0);
  assert.equal(crowd.signs.geometry.getAttribute('crowdRaised').array[0], 1, 'sign holders keep their arms raised');

  crowd.setQuality('low');
  assert.deepEqual(parts.map((part) => crowd[part].count), [6, 6, 6, 12, 6, 3]);
  crowd.setQuality('high');
  assert.deepEqual(parts.map((part) => crowd[part].count), [12, 12, 12, 24, 12, 6]);
});

test('cheer shader raises only the selected team and swings its arms and signs', () => {
  const uniforms = crowdState().crowdUniforms;
  const material = crowdMaterial(null, uniforms, 'arms');
  const shader = { uniforms: {}, vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
  material.onBeforeCompile(shader);
  const expandedVertex = shader.vertexShader.replaceAll('#include <begin_vertex>', THREE.ShaderChunk.begin_vertex);
  assert.equal(shader.uniforms.crowdTeam, uniforms.team);
  assert.match(expandedVertex, /float crowdMatch = 1\.0 - step\(0\.5, abs\(crowdTeamId - crowdTeam\)\);/);
  assert.match(expandedVertex, /float crowdMatchedCheer = crowdMatch \* crowdCheer \* crowdStrength;/);
  assert.match(expandedVertex, /crowdJump = abs\(sin\(crowdTime \* \(5\.2 \+ crowdSpeed\) \+ crowdPhase\)\) \* crowdMatchedCheer/);
  assert.match(expandedVertex, /crowdArmRaise = max\(crowdRaised, step\(0\.01, crowdMatchedCheer\)\)/);
  assert.match(expandedVertex, /mat2\(cos\(crowdArmAngle\), sin\(crowdArmAngle\), -sin\(crowdArmAngle\), cos\(crowdArmAngle\)\)/);
  const signMaterial = crowdMaterial(new THREE.Texture(), uniforms, 'sign');
  const signShader = { uniforms: {}, vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
  signMaterial.onBeforeCompile(signShader);
  const expandedSignVertex = signShader.vertexShader.replaceAll('#include <begin_vertex>', THREE.ShaderChunk.begin_vertex);
  assert.match(expandedSignVertex, /crowdSignSway/);
  assert.match(expandedSignVertex, /vCrowdUv = vec2\([\s\S]*?\);/);
});

test('crowd hooks replace real r150 MeshStandard shader chunks and retain atlas decode', () => {
  assert.equal(THREE.REVISION, '150');
  assert.ok(THREE.ShaderLib.standard.vertexShader.includes('#include <begin_vertex>'));
  const expectedMapChunk = r150MapChunk.replace('texture2D( map, vUv )', 'texture2D( map, vCrowdUv )');
  for (const kind of ['body', 'head', 'arms', 'face', 'sign']) {
    const material = crowdMaterial(new THREE.Texture(), crowdState().crowdUniforms, kind);
    assert.ok(material.isMeshStandardMaterial, `${kind} is matte-lit with the standard material`);
    assert.equal(material.roughness, 1);
    assert.equal(material.metalness, 0);
    const shader = { uniforms: {}, vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
    material.onBeforeCompile(shader);
    const expandedVertex = shader.vertexShader.replaceAll('#include <begin_vertex>', THREE.ShaderChunk.begin_vertex);
    assert.match(expandedVertex, /attribute float crowdTeamId;/, `${kind} receives per-instance attributes`);
    assert.match(expandedVertex, /transformed\.y \+= crowdIdleBob \+ crowdJump;/, `${kind} shader hook runs after r150 begin_vertex`);
    if (kind === 'sign') {
      const expandedFragment = shader.fragmentShader.replaceAll('#include <map_fragment>', r150MapChunk);
      assert.ok(shader.fragmentShader.includes(expectedMapChunk), 'sign shader keeps the r150 map decode while selecting atlas UVs');
      assert.doesNotMatch(expandedFragment, /texture2D\( map, vUv \)/, 'sign does not sample the whole atlas');
      assert.match(expandedFragment, /texture2D\( map, vCrowdUv \)/, 'sign samples its atlas cell');
    }
  }
  const hairMaterial = crowdMaterial(null, crowdState().crowdUniforms, 'hair');
  const hairShader = { uniforms: {}, vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
  hairMaterial.onBeforeCompile(hairShader);
  assert.match(hairShader.vertexShader, /attribute float crowdDarkHair;[\s\S]*varying float vCrowdDarkHair;/);
  assert.match(hairShader.vertexShader, /vCrowdDarkHair = crowdDarkHair;/);
  assert.match(hairShader.fragmentShader, /outgoingLight \*= mix\(1\.0, 0\.8, vCrowdDarkHair\);/);
});

test('crowd instances rotate to face the court on all stand walls', () => {
  const crowd = crowdInstances(crowdAssets(), crowdState().crowdUniforms, testWalls);
  for (const wall of testWalls) {
    const matrixIndex = testWalls.indexOf(wall) * crowdAssets().fans.length;
    const matrix = new THREE.Matrix4().fromArray(crowd.body.instanceMatrix.array, matrixIndex * 16);
    const { elements } = matrix;
    const scaleX = Math.hypot(elements[0], elements[1], elements[2]);
    const scaleY = Math.hypot(elements[4], elements[5], elements[6]);
    assert.ok(Math.abs(scaleX - scaleY) < 1e-6, `body scale stays uniform on wall rotation ${wall.ry}`);
  }
});

test('every crowd part stays within the 16 vertex attributes that all graphics cards guarantee', () => {
  for (const kind of ['body', 'head', 'hair', 'arms', 'face', 'sign']) {
    const material = crowdMaterial(new THREE.Texture(), crowdState().crowdUniforms, kind);
    const shader = { uniforms: {}, vertexShader: '#include <begin_vertex>', fragmentShader: '#include <output_fragment>' };
    material.onBeforeCompile(shader);
    const own = shader.vertexShader.match(/attribute (float|vec3) /g).length;
    // three.js itself declares position, normal, uv, instanceMatrix (4 slots) and instanceColor
    assert.ok(8 + own + (material.vertexColors ? 1 : 0) <= 16, `${kind} uses ${own} crowd attributes`);
  }
});

test('jumping fans keep arms attached: the jump is added after every limb rotation', () => {
  for (const kind of ['arms', 'hair', 'head', 'sign']) {
    const shader = { uniforms: {}, vertexShader: '#include <begin_vertex>', fragmentShader: '#include <output_fragment>' };
    crowdMaterial(new THREE.Texture(), crowdState().crowdUniforms, kind).onBeforeCompile(shader);
    assert.ok(shader.vertexShader.indexOf('crowdIdleBob + crowdJump;') > shader.vertexShader.lastIndexOf('mat2('), kind);
  }
});

test('stands add rails for six rows and one seat per fan on every wall', () => {
  const assets = crowdAssets(), [rails, seats] = crowdStands(assets, testWalls);
  assert.equal(rails.count, testWalls.length * 6 * 5 * 2, 'six rows, five blocks between aisles, wall plus top edge');
  assert.equal(seats.count, testWalls.length * assets.fans.length);
});