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
const { World } = await import('data:text/javascript;base64,' + Buffer.from(worldBundle.outputFiles[0].text).toString('base64'));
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

test('bloom is restricted to tagged emitters and postprocessing keeps linear values until one sRGB output', () => {
  assert.equal(post.POSTPROCESSING_SETTINGS.samples, 4);
  assert.equal(post.POSTPROCESSING_SETTINGS.bloomStrength, 0.16);
  assert.equal(post.POSTPROCESSING_SETTINGS.vignetteStrength, 0.15);
  assert.match(postSource, /object\.layers\.isEnabled\(BLOOM_LAYER\)/);
  assert.match(postSource, /copy\.colorWrite = false; copy\.depthWrite = true/);
  assert.match(postSource, /bloomThreshold: 0\.6/);
  assert.match(postSource, /target\.texture\.encoding = THREE\.LinearEncoding/);
  assert.match(postSource, /#include <encodings_fragment>/);
  assert.match(worldSource, /r\.outputEncoding = THREE\.sRGBEncoding; r\.toneMapping = THREE\.NoToneMapping/);
  const ledFactory = worldSource.match(/const led = .*;/)[0];
  assert.doesNotMatch(ledFactory, /layers\.enable\(BLOOM_LAYER\)/);
  assert.match(worldSource, /this\.fx\.layers\.enable\(BLOOM_LAYER\)/);
  assert.match(coachSource, /this\.glow\.layers\.enable\(BLOOM_LAYER\)/);
});

test('resize updates postprocessing targets and PIP stays a direct scissored render after effects', () => {
  assert.match(worldSource, /this\.post\.resize\(w, h\)/);
  const renderBody = worldSource.match(/render\(\) \{\s*const r = this\.renderer, p = this\.pipRect;([\s\S]*?)\n  \}/)[1];
  assert.ok(renderBody.indexOf('this.post.render()') < renderBody.indexOf('r.render(this.scene, this.pipCam)'));
  assert.match(renderBody, /r\.setScissorTest\(true\)/);
  assert.match(renderBody, /r\.render\(this\.scene, this\.pipCam\)/);
  assert.match(mainSource, /lowFpsMonitor\.update\(now, G\.mode === 'play' && !G\.demo, document\.visibilityState === 'visible'\)/);
  assert.match(mainSource, /new World\(document\.getElementById\('gl'\), QUALITY\)/);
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
  const events = [], offscreen = {}, scene = {}, camera = {
    updateProjectionMatrix() { events.push(['projection', this.aspect]); },
  };
  const renderer = {
    target: offscreen, scissorTest: false, viewport: null, scissor: null,
    autoClear: true, autoClearColor: true, autoClearDepth: true,
    setRenderTarget(target) { this.target = target; events.push(['target', target]); },
    setScissorTest(enabled) { this.scissorTest = enabled; events.push(['scissorTest', enabled]); },
    setScissor(...rect) { this.scissor = rect; events.push(['scissor', ...rect]); },
    setViewport(...rect) { this.viewport = rect; events.push(['viewport', ...rect]); },
    clearDepth() {
      assert.equal(this.target, null, 'depth clear targets the screen');
      assert.equal(this.scissorTest, true, 'depth clear is confined to the PiP');
      assert.deepEqual(this.scissor, [25, 420, 200, 150]);
      events.push(['clearDepth']);
    },
    render(renderedScene, renderedCamera) {
      assert.equal(renderedScene, scene);
      assert.equal(renderedCamera, camera);
      assert.equal(this.target, null, 'PiP is rendered to the screen');
      assert.equal(this.scissorTest, true);
      assert.deepEqual(this.scissor, [25, 420, 200, 150]);
      assert.deepEqual(this.viewport, [25, 420, 200, 150]);
      assert.equal(this.autoClear, true);
      assert.equal(this.autoClearColor, true);
      assert.equal(this.autoClearDepth, true);
      events.push(['pip']);
      if (this.failRender) throw new Error('render failed');
    },
  };
  const processing = {
    quality, renderer, mergePass: { uniforms: { bloomStrength: { value: 1 } } },
    _renderBloom() { events.push(['bloom']); },
    composer: { render() {
      events.push(['composer', quality]);
      // Simulate post-processing leaving a target and disabled clear settings behind.
      renderer.target = offscreen;
      renderer.autoClear = renderer.autoClearColor = renderer.autoClearDepth = false;
    } },
  };
  const world = { renderer, scene, pipCam: camera, pipRect, W: 800, H: 600,
    post: { render: () => post.PostProcessing.prototype.render.call(processing) } };
  return { world, renderer, events };
}

for (const quality of ['high', 'low']) {
  test(`${quality} quality draws a cleared, scissored PiP to the screen after effects`, () => {
    const { world, renderer, events } = renderFixture(quality);
    World.prototype.render.call(world);
    assert.deepEqual(events, [
      ['scissorTest', false], ['viewport', 0, 0, 800, 600],
      ...(quality === 'high' ? [['bloom']] : []), ['target', null], ['composer', quality],
      ['projection', 200 / 150], ['target', null], ['scissorTest', true],
      ['scissor', 25, 420, 200, 150], ['viewport', 25, 420, 200, 150],
      ['clearDepth'], ['pip'], ['scissorTest', false], ['viewport', 0, 0, 800, 600],
    ]);
    assert.equal(renderer.autoClear, false);
    assert.equal(renderer.autoClearColor, false);
    assert.equal(renderer.autoClearDepth, false);
  });
}

test('absent or too-small PiP does not render or clear over the main frame', () => {
  for (const pipRect of [null, { x: 25, y: 30, w: 8, h: 150 }]) {
    const { world, events } = renderFixture('low', pipRect);
    World.prototype.render.call(world);
    assert.deepEqual(events, [
      ['scissorTest', false], ['viewport', 0, 0, 800, 600], ['target', null], ['composer', 'low'],
    ]);
  }
});

test('PiP renderer settings are restored if rendering throws', () => {
  const { world, renderer, events } = renderFixture('low');
  renderer.failRender = true;
  assert.throws(() => World.prototype.render.call(world), /render failed/);
  assert.equal(renderer.autoClear, false);
  assert.equal(renderer.autoClearColor, false);
  assert.equal(renderer.autoClearDepth, false);
  assert.deepEqual(events.slice(-2), [['scissorTest', false], ['viewport', 0, 0, 800, 600]]);
});
