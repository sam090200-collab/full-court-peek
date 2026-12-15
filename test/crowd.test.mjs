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
const { World, crowdMaterial, crowdInstances } = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const worldSource = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const threeSource = readFileSync(new URL('../vendor/three.module.js', import.meta.url), 'utf8');
const r150MapChunk = JSON.parse(threeSource.match(/^var map_fragment = ("(?:\\.|[^"\\])*");$/m)[1]);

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

test('low quality disables idle motion and restoring high quality re-enables it', () => {
  const world = crowdState(), qualities = [];
  world.post = { setQuality: (quality) => qualities.push(quality) };
  World.prototype.setQuality.call(world, 'low');
  assert.equal(world.crowdUniforms.idle.value, 0);
  World.prototype.setQuality.call(world, 'high');
  assert.equal(world.crowdUniforms.idle.value, 1);
  assert.deepEqual(qualities, ['low', 'high']);
});

test('scoring burst cheers the color-matched team and defensive hooks create smaller ripples', () => {
  const cheerCalls = [];
  const world = {
    fx: { geometry: { attributes: { position: { count: 0, needsUpdate: false } } }, material: { color: { set() {} } } },
    fxV: [], usColor: { getHex: () => 0x19b5fe }, themColor: { getHex: () => 0xff5a1f },
    crowdCheer: (...args) => cheerCalls.push(args),
  };
  World.prototype.burst.call(world, 0x19b5fe);
  World.prototype.burst.call(world, 0xff5a1f);
  assert.deepEqual(cheerCalls, [['us', 1], ['them', 1]]);
  assert.match(mainSource, /if \(!mine && pw\) world\.crowdCheer\('us', 0\.95\)/);
  assert.match(mainSource, /how === 'steal' \|\| how === 'block'\) world\.crowdCheer\(mine \? 'them' : 'us', 0\.32\)/);
  assert.match(mainSource, /world\.crowdCheer\('them', 0\.9\)/, 'technical foul points cheer RIVALS');
});

test('fans and nine signs use instanced meshes and shader attributes over a static seeded stands texture', () => {
  assert.equal((worldSource.match(/new THREE\.InstancedMesh\(/g) || []).length, 2);
  assert.match(worldSource, /R = rng\(7\), fans = \[\], signs = \[\]/);
  assert.match(worldSource, /SIGN_TEXT = \['GO HOME!', 'PEEK!', 'D-FENSE', '♥', 'SPLASH!', "LET'S GO", 'MVP', 'OPEN!', '★★★'\]/);
  assert.match(worldSource, /attribute float crowdPhase;attribute float crowdSpeed;attribute float crowdTeamId/);
  assert.match(worldSource, /crowdIdle \* 0\.014/);
  assert.match(worldSource, /crowdReaction \* 0\.18/);
  assert.match(worldSource, /FAN_TOP = \['#ff5a1f', '#19b5fe'/);
  assert.match(worldSource, /i % 2 \? '#19b5fe' : '#ff5a1f'/);
  assert.match(mainSource, /themColor: 0xff5a1f/);
  assert.match(worldSource, /marker\(usColor, 'HOME', true\)/);
  const staticTexture = worldSource.match(/function crowdTexture\(\) \{([\s\S]*?)\n\}/)[1];
  assert.doesNotMatch(staticTexture, /fillText|ellipse\(/, 'static wall texture contains stands but no painted fans or signs');
});

test('fan and sign shader hooks sample their atlas coordinates with the original r150 map decode', () => {
  const expectedMapChunk = r150MapChunk.replace('texture2D( map, vUv )', 'texture2D( map, vCrowdUv )');
  for (const kind of ['fan', 'sign']) {
    const material = crowdMaterial(new THREE.Texture(), crowdState().crowdUniforms, kind);
    const shader = { uniforms: {}, vertexShader: THREE.ShaderLib.basic.vertexShader, fragmentShader: THREE.ShaderLib.basic.fragmentShader };
    material.onBeforeCompile(shader);
    const expandedFragment = shader.fragmentShader.replaceAll('#include <map_fragment>', r150MapChunk);
    assert.ok(shader.fragmentShader.includes(expectedMapChunk), `${kind} keeps the r150 map decode while changing atlas UVs`);
    assert.doesNotMatch(expandedFragment, /texture2D\( map, vUv \)/, `${kind} does not sample the whole atlas`);
    assert.match(expandedFragment, /texture2D\( map, vCrowdUv \)/, `${kind} samples its atlas cell`);
  }
});

test('fan instance quads preserve atlas-cell aspect across wall rotations', () => {
  const assets = {
    fans: [{ x: 512, y: 180, scale: 0.72, row: 0, variant: 0, team: 0, raised: false, phase: 0, speed: 1 }],
    signs: [{ x: 120, y: 150, width: 100, tilt: 0, variant: 0, phase: 0, speed: 1 }],
    fanTexture: new THREE.Texture(), signTexture: new THREE.Texture(), width: 2048, height: 512,
  };
  const walls = [{ w: 40, x: 0, z: -18, ry: 0 }, { w: 30, x: -15, z: -6, ry: Math.PI / 2 }, { w: 30, x: 15, z: -6, ry: -Math.PI / 2 }];
  const { fans } = crowdInstances(assets, crowdState().crowdUniforms, walls);
  for (let i = 0; i < walls.length; i++) {
    const matrix = new THREE.Matrix4().fromArray(fans.instanceMatrix.array, i * 16);
    const { elements } = matrix;
    const width = Math.hypot(elements[0], elements[1], elements[2]);
    const height = Math.hypot(elements[4], elements[5], elements[6]);
    assert.ok(Math.abs(width - height) < 1e-6, `fan quad ${i} is square on wall rotation ${walls[i].ry}`);
  }
});