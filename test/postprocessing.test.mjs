import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import * as THREE from '../vendor/three.module.js';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';

const bundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/postprocessing.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'node', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const post = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const worldBundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/world.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { World, look } = await import('data:text/javascript;base64,' + Buffer.from(worldBundle.outputFiles[0].text).toString('base64'));
const postSource = readFileSync(new URL('../src/postprocessing.js', import.meta.url), 'utf8');
const worldSource = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const coachSource = readFileSync(new URL('../src/coach.js', import.meta.url), 'utf8');
const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('URL quality defaults to high and accepts low explicitly', () => {
  assert.equal(post.qualityFromSearch(''), 'high');
  assert.equal(post.qualityFromSearch('?q=high'), 'high');
  assert.equal(post.qualityFromSearch('?q=low'), 'low');
  assert.equal(post.qualityFromSearch('?q=unknown'), 'high');
});

test('color grading is enabled by default and ?grade=0 disables it', () => {
  assert.deepEqual(post.COLOR_GRADE, { saturation: 1.18, contrast: 1.0, brightness: 1.06 });
  assert.equal(post.gradeEnabledFromSearch(''), true);
  assert.equal(post.gradeEnabledFromSearch('?grade=1'), true);
  assert.equal(post.gradeEnabledFromSearch('?grade=0'), false);
});

test('high quality uses 4x MSAA when supported and otherwise falls back to FXAA', () => {
  assert.deepEqual(post.chooseAntialias('high', true, 4), { samples: 4, fxaa: false });
  assert.deepEqual(post.chooseAntialias('high', true, 2), { samples: 0, fxaa: true });
  assert.deepEqual(post.chooseAntialias('high', false, 8), { samples: 0, fxaa: true });
  assert.deepEqual(post.chooseAntialias('low', true, 8), { samples: 0, fxaa: true });
});

test('low frame rate during a visible match downgrades once after three seconds', () => {
  const monitor = new post.SustainedLowFpsMonitor();
  let switchedAt = null;
  for (let now = 0; now <= 3200; now += 1000 / 30) {
    if (monitor.update(now, true, true)) { switchedAt = now; break; }
  }
  assert.ok(switchedAt >= 3000 && switchedAt < 3100, `downgrade occurred at ${switchedAt}ms`);
  assert.equal(monitor.update(switchedAt + 100, true, true), false, 'downgrade is one-way');
});

test('fast rendering, inactive play and hidden-tab pauses do not trigger a downgrade', () => {
  const fast = new post.SustainedLowFpsMonitor();
  for (let now = 0; now <= 5000; now += 1000 / 60) assert.equal(fast.update(now, true, true), false);

  const paused = new post.SustainedLowFpsMonitor();
  for (let now = 0; now <= 2000; now += 1000 / 30) paused.update(now, true, true);
  assert.equal(paused.update(2100, false, true), false);
  for (let now = 2200; now <= 5000; now += 1000 / 30) assert.equal(paused.update(now, true, true), false);

  const hidden = new post.SustainedLowFpsMonitor();
  for (let now = 0; now <= 2000; now += 1000 / 30) hidden.update(now, true, true);
  assert.equal(hidden.update(2100, true, false), false);
  for (let now = 2200; now <= 5000; now += 1000 / 30) assert.equal(hidden.update(now, true, true), false);
});

test('recovering above 40 fps resets the sustained slow interval', () => {
  const monitor = new post.SustainedLowFpsMonitor();
  for (let now = 0; now <= 1500; now += 1000 / 30) assert.equal(monitor.update(now, true, true), false);
  for (let now = 1500; now <= 6000; now += 1000 / 60) assert.equal(monitor.update(now, true, true), false);
});

test('bloom stays restricted to tagged emitters and grading is the only sRGB output', () => {
  assert.equal(post.POSTPROCESSING_SETTINGS.samples, 4);
  assert.equal(post.POSTPROCESSING_SETTINGS.bloomStrength, 0.16);
  assert.equal(post.POSTPROCESSING_SETTINGS.vignetteStrength, 0.15);
  assert.match(postSource, /object\.layers\.isEnabled\(BLOOM_LAYER\)/);
  assert.match(postSource, /copy\.colorWrite = false; copy\.depthWrite = true/);
  assert.match(postSource, /bloomThreshold: 0\.6/);
  assert.match(postSource, /target\.texture\.encoding = THREE\.LinearEncoding/);
  assert.match(postSource, /#include <encodings_fragment>/);
  assert.match(postSource, /color = clamp\(color \* brightness, 0\.0, 1\.0\)/);
  assert.match(worldSource, /r\.outputEncoding = THREE\.sRGBEncoding; r\.toneMapping = THREE\.NoToneMapping/);
  const ledFactory = worldSource.match(/const led = .*;/)[0];
  assert.doesNotMatch(ledFactory, /layers\.enable\(BLOOM_LAYER\)/);
  assert.match(worldSource, /this\.fx\.layers\.enable\(BLOOM_LAYER\)/);
  assert.match(coachSource, /bar\.layers\.enable\(BLOOM_LAYER\)/);
});

test('resize updates postprocessing targets and PiP is composited before the final grade pass', () => {
  assert.match(worldSource, /this\.post\.resize\(w, h\)/);
  const renderBody = worldSource.match(/render\(\) \{\s*const r = this\.renderer, p = this\.pipRect;([\s\S]*?)\n  \}/)[1];
  assert.match(renderBody, /this\.post\.render\(this\.pipCam, p\)/);
  assert.doesNotMatch(renderBody, /r\.render\(this\.scene, this\.pipCam\)/);
  assert.match(postSource, /pipTarget\.scissor\.set\(x, y, width, height\);\s*pipTarget\.viewport\.set\(x, y, width, height\);\s*pipTarget\.scissorTest = true;\s*r\.setRenderTarget\(pipTarget\)/);
  assert.ok(postSource.indexOf('this.composer.addPass(this.pipCompositePass)') < postSource.indexOf('this.composer.addPass(this.gradePass)'));
  assert.match(mainSource, /lowFpsMonitor\.update\(now, G\.mode === 'play' && !G\.demo && !G\.paused, document\.visibilityState === 'visible'\)/);
  assert.match(mainSource, /new World\(document\.getElementById\('gl'\), QUALITY\)/);
});

test('character texture hook boosts saturation after map sampling while a separate vest stays untouched', () => {
  const scene = new THREE.Scene(), characterMaterial = new THREE.MeshStandardMaterial({ map: new THREE.Texture() });
  scene.add(new THREE.Mesh(new THREE.BoxGeometry(), characterMaterial));
  const proto = { scene };
  const graded = look(proto, true).get(characterMaterial), plain = look(proto, false).get(characterMaterial);
  assert.equal(graded.roughness, 1);
  assert.equal(graded.metalness, 0);
  assert.equal(graded.envMapIntensity, 0);
  const shaderFor = (material) => {
    const shader = { uniforms: {}, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
    material.onBeforeCompile(shader);
    return shader;
  };
  const gradedShader = shaderFor(graded), plainShader = shaderFor(plain);
  assert.ok(gradedShader.fragmentShader.indexOf('diffuseColor.rgb=mix') > gradedShader.fragmentShader.indexOf('diffuseColor *= sampledDiffuseColor'));
  assert.match(gradedShader.fragmentShader, /texture2D\( map, vUv, 1\.4 \)/);
  assert.match(gradedShader.fragmentShader, /fcpGrade/);
  assert.equal(gradedShader.uniforms.fcpGrade.value, 1);
  assert.match(plainShader.fragmentShader, /texture2D\( map, vUv, 1\.4 \)/, 'mip bias applies even when color grading is disabled');
  assert.match(plainShader.fragmentShader, /fcpLuma/);
  assert.equal(plainShader.uniforms.fcpGrade.value, 0);
  assert.equal(graded.customProgramCacheKey(), plain.customProgramCacheKey());

  const vestMaterial = new THREE.MeshStandardMaterial({ map: new THREE.Texture() });
  const vestShader = shaderFor(vestMaterial);
  assert.doesNotMatch(vestShader.fragmentShader, /fcpLuma/);
  assert.ok(worldSource.indexOf('const map = look(proto)') < worldSource.indexOf('if (number != null) createTrainingVest'));
});

test('court lighting is softened without changing the directional light positions', () => {
  assert.match(worldSource, /new THREE\.HemisphereLight\(0xffffff, 0x54483c, 0\.7\)/);
  assert.match(worldSource, /new THREE\.DirectionalLight\(0xfff6ee, 1\.25\); d\.position\.set\(-8, 12, 0\)/);
  assert.match(worldSource, /new THREE\.DirectionalLight\(0x9fc4ff, 0\.5\); back\.position\.set\(3, 7, -16\)/);
});

test('both quality pipelines keep the grade pass last and quality changes preserve grade settings', () => {
  for (const quality of ['high', 'low']) {
    const processing = new post.PostProcessing(makeRenderer(), new THREE.Scene(), new THREE.PerspectiveCamera(), quality);
    assert.equal(processing.composer.passes.at(-1), processing.gradePass);
    assert.ok(processing.composer.passes.includes(processing.pipCompositePass));
    assert.deepEqual({ saturation: processing.gradePass.uniforms.saturation.value, contrast: processing.gradePass.uniforms.contrast.value,
      brightness: processing.gradePass.uniforms.brightness.value }, post.COLOR_GRADE);
    processing.setQuality(quality === 'high' ? 'low' : 'high');
    assert.equal(processing.composer.passes.at(-1), processing.gradePass);
    assert.deepEqual({ saturation: processing.gradePass.uniforms.saturation.value, contrast: processing.gradePass.uniforms.contrast.value,
      brightness: processing.gradePass.uniforms.brightness.value }, post.COLOR_GRADE);
  }
});

test('?grade=0 keeps grading off after a quality rebuild', () => {
  const processing = new post.PostProcessing(makeRenderer(), new THREE.Scene(), new THREE.PerspectiveCamera(), 'high', post.gradeEnabledFromSearch('?grade=0'));
  const assertUnchanged = () => assert.deepEqual([processing.gradePass.uniforms.saturation.value, processing.gradePass.uniforms.contrast.value,
    processing.gradePass.uniforms.brightness.value], [1, 1, 1]);
  assertUnchanged();
  processing.setQuality('low');
  assertUnchanged();
});

function makeRenderer({ webgl2 = true, depthTextureExtension = false, maxSamples = 4, pixelRatio = 1 } = {}) {
  const gl = { MAX_SAMPLES: 0x8d57, getParameter: () => maxSamples };
  return {
    capabilities: { isWebGL2: webgl2 },
    extensions: { has: (name) => name === 'WEBGL_depth_texture' && depthTextureExtension },
    getContext: () => gl,
    getPixelRatio: () => pixelRatio,
    getRenderTarget: () => null,
    setRenderTarget() {},
  };
}

function composerTargets(composer) {
  return [composer.renderTarget1, composer.renderTarget2];
}

test('composer and source targets preserve 24-bit depth textures through cloning, resize, and quality rebuilds', () => {
  const processing = new post.PostProcessing(makeRenderer(), new THREE.Scene(), new THREE.PerspectiveCamera(), 'high');
  const checkDepthTargets = (targets, samples) => {
    for (const target of targets) {
      assert.equal(target.depthBuffer, true);
      assert.equal(target.depthTexture.type, THREE.UnsignedIntType);
      assert.equal(target.depthTexture.format, THREE.DepthFormat);
      assert.equal(target.samples, samples);
    }
    assert.notEqual(targets[0].depthTexture, targets[1].depthTexture, 'composer clones get independent depth textures');
  };

  checkDepthTargets(composerTargets(processing.composer), 4);
  checkDepthTargets(composerTargets(processing.sourceComposer), 0);
  processing.resize(800, 600);
  assert.equal(processing.composer.renderTarget1.width, 800);
  assert.equal(processing.composer.renderTarget1.height, 600);
  assert.equal(processing.sourceOriginal.depthBuffer, false);
  assert.equal(processing.sourceOriginal.depthTexture, null);
  processing.setQuality('low');
  assert.equal(processing.antialias.fxaa, true);
  assert.equal(processing.composer.renderTarget1.width, 800);
  assert.equal(processing.composer.renderTarget1.height, 600);
  checkDepthTargets(composerTargets(processing.composer), 0);
  checkDepthTargets(composerTargets(processing.sourceComposer), 0);
});

test('WebGL1 uses depth textures when available and packed depth-stencil as the safe fallback', () => {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera();
  const withExtension = new post.PostProcessing(makeRenderer({ webgl2: false, depthTextureExtension: true }), scene, camera);
  for (const target of [...composerTargets(withExtension.composer), ...composerTargets(withExtension.sourceComposer)]) {
    assert.equal(target.depthTexture.type, THREE.UnsignedIntType);
    assert.equal(target.stencilBuffer, false);
  }

  const fallback = new post.PostProcessing(makeRenderer({ webgl2: false }), scene, camera);
  for (const target of [...composerTargets(fallback.composer), ...composerTargets(fallback.sourceComposer)]) {
    assert.equal(target.depthTexture, null);
    assert.equal(target.depthBuffer, true);
    assert.equal(target.stencilBuffer, true);
  }
});

test('sustained low-FPS downgrade forwards through World to the real postprocessor without throwing', () => {
  const processing = new post.PostProcessing(makeRenderer(), new THREE.Scene(), new THREE.PerspectiveCamera(), 'high');
  const world = { post: processing, crowdUniforms: { idle: { value: 1 } } };
  const monitor = new post.SustainedLowFpsMonitor();
  let downgradedAt = null;
  assert.doesNotThrow(() => {
    for (let now = 0; now <= 3200; now += 1000 / 30) {
      if (monitor.update(now, true, true)) {
        World.prototype.setQuality.call(world, 'low');
        downgradedAt = now;
        break;
      }
    }
  });
  assert.ok(downgradedAt >= 3000 && downgradedAt < 3100);
  assert.equal(processing.quality, 'low');
  assert.equal(processing.antialias.fxaa, true);
});

function renderFixture(quality, pipRect = { x: 25, y: 30, w: 200, h: 150 }) {
  const events = [], scene = {}, camera = {};
  const renderer = {
    setScissorTest(enabled) { events.push(['scissorTest', enabled]); },
    setViewport(...rect) { events.push(['viewport', ...rect]); },
  };
  const world = { renderer, pipCam: camera, pipRect, W: 800, H: 600,
    post: { render: (pipCamera, rect) => events.push(['post', quality, pipCamera, rect]) } };
  return { world, events, camera };
}

for (const quality of ['high', 'low']) {
  test(`${quality} quality sends the coach PiP through the shared grading pipeline`, () => {
    const pipRect = { x: 25, y: 30, w: 200, h: 150 };
    const { world, events, camera } = renderFixture(quality, pipRect);
    World.prototype.render.call(world);
    assert.deepEqual(events, [['scissorTest', false], ['viewport', 0, 0, 800, 600], ['post', quality, camera, pipRect]]);
  });
}

function pipRendererFixture() {
  const events = [], target = { width: 1600, height: 1200, viewport: new THREE.Vector4(0, 0, 1600, 1200),
    scissor: new THREE.Vector4(0, 0, 1600, 1200), scissorTest: false }, initialTarget = {}, background = new THREE.Color(0x123456);
  const renderer = {
    target: initialTarget, viewport: new THREE.Vector4(1, 2, 800, 600), scissor: new THREE.Vector4(3, 4, 700, 500), scissorTest: false,
    clearColor: new THREE.Color(0xabcdef), clearAlpha: 0.75,
    autoClear: false, autoClearColor: false, autoClearDepth: false, autoClearStencil: false,
    getRenderTarget() { return this.target; },
    getViewport(out) { return out.copy(this.viewport); },
    getScissor(out) { return out.copy(this.scissor); },
    getScissorTest() { return this.scissorTest; },
    getClearColor(out) { return out.copy(this.clearColor); },
    getClearAlpha() { return this.clearAlpha; },
    setRenderTarget(value) {
      this.target = value;
      if (value === target) {
        this.viewport.copy(value.viewport);
        this.scissor.copy(value.scissor);
        this.scissorTest = value.scissorTest;
      }
      events.push(['target', value]);
    },
    setViewport(...values) { this.viewport = values.length === 1 ? values[0].clone() : new THREE.Vector4(...values); events.push(['viewport', ...this.viewport.toArray()]); },
    setScissor(...values) { this.scissor = values.length === 1 ? values[0].clone() : new THREE.Vector4(...values); events.push(['scissor', ...this.scissor.toArray()]); },
    setScissorTest(value) { this.scissorTest = value; events.push(['scissorTest', value]); },
    setClearColor(value, alpha) { this.clearColor.set(value); this.clearAlpha = alpha; events.push(['clearColor', this.clearColor.getHex(), alpha]); },
    clear() {
      if (this.target === target) {
        assert.deepEqual(target.viewport.toArray(), [0, 0, 1600, 1200]);
        assert.deepEqual(target.scissor.toArray(), [0, 0, 1600, 1200]);
        assert.equal(target.scissorTest, false);
      }
      events.push(['clear', this.target, this.scissorTest]);
    },
    render(scene, camera) {
      assert.equal(scene.background, null);
      assert.equal(this.target, target);
      assert.equal(this.scissorTest, true);
      assert.deepEqual(target.scissor.toArray(), [50, 840, 400, 300]);
      assert.deepEqual(target.viewport.toArray(), [50, 840, 400, 300]);
      assert.equal(target.scissorTest, true);
      assert.deepEqual(this.scissor.toArray(), [50, 840, 400, 300]);
      assert.deepEqual(this.viewport.toArray(), [50, 840, 400, 300]);
      assert.equal(this.autoClear && this.autoClearColor && this.autoClearDepth && this.autoClearStencil, true);
      events.push(['render', scene, camera]);
      if (this.failRender) throw new Error('render failed');
    },
  };
  const scene = { background };
  const processing = { renderer, pipTarget: target, scene, width: 800, height: 600 };
  const camera = { aspect: 1.4, updateProjectionMatrix() { events.push(['projection', this.aspect]); } };
  return { processing, renderer, scene, camera, target, initialTarget, background, events };
}

for (const quality of ['high', 'low']) {
  test(`${quality} PiP renders the coach into a transparent graded overlay and restores renderer state`, () => {
    const f = pipRendererFixture(), rect = { x: 25, y: 30, w: 200, h: 150 };
    f.processing.quality = quality;
    post.PostProcessing.prototype._renderPip.call(f.processing, f.camera, rect);
    assert.ok(f.events.some(([name]) => name === 'render'), 'coach remains visible in the PiP target');
    assert.ok(f.events.some(([name, value, alpha]) => name === 'clearColor' && value === 0 && alpha === 0));
    assert.equal(f.renderer.target, f.initialTarget);
    assert.deepEqual(f.target.viewport.toArray(), [0, 0, 1600, 1200]);
    assert.deepEqual(f.target.scissor.toArray(), [0, 0, 1600, 1200]);
    assert.equal(f.target.scissorTest, false);
    assert.equal(f.renderer.scissorTest, false);
    assert.deepEqual(f.renderer.viewport.toArray(), [1, 2, 800, 600]);
    assert.deepEqual(f.renderer.scissor.toArray(), [3, 4, 700, 500]);
    assert.equal(f.renderer.clearAlpha, 0.75);
    assert.equal(f.camera.aspect, 1.4);
    assert.equal(f.scene.background, f.background);
  });
}

test('missing PiP clears stale overlay content without drawing and restores state after render errors', () => {
  const absent = pipRendererFixture();
  post.PostProcessing.prototype._renderPip.call(absent.processing, absent.camera, null);
  assert.equal(absent.events.some(([name]) => name === 'render'), false);
  assert.equal(absent.events.some(([name, target]) => name === 'clear' && target === absent.target), true);
  assert.deepEqual(absent.target.viewport.toArray(), [0, 0, 1600, 1200]);
  assert.deepEqual(absent.target.scissor.toArray(), [0, 0, 1600, 1200]);
  assert.equal(absent.target.scissorTest, false);

  const failed = pipRendererFixture();
  failed.renderer.failRender = true;
  assert.throws(() => post.PostProcessing.prototype._renderPip.call(failed.processing, failed.camera, { x: 25, y: 30, w: 200, h: 150 }), /render failed/);
  assert.equal(failed.renderer.target, failed.initialTarget);
  assert.deepEqual(failed.target.viewport.toArray(), [0, 0, 1600, 1200]);
  assert.deepEqual(failed.target.scissor.toArray(), [0, 0, 1600, 1200]);
  assert.equal(failed.target.scissorTest, false);
  assert.equal(failed.renderer.scissorTest, false);
  assert.equal(failed.camera.aspect, 1.4);
  assert.equal(failed.scene.background, failed.background);
});
