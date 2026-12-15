import * as THREE from 'three';
import { EffectComposer } from '../vendor/postprocessing/EffectComposer.js';
import { RenderPass } from '../vendor/postprocessing/RenderPass.js';
import { ShaderPass } from '../vendor/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from '../vendor/postprocessing/UnrealBloomPass.js';
import { FXAAShader } from '../vendor/shaders/FXAAShader.js';
import { CopyShader } from '../vendor/shaders/CopyShader.js';

export const BLOOM_LAYER = 1;
export const POSTPROCESSING_SETTINGS = Object.freeze({
  samples: 4,
  bloomThreshold: 0.6,
  bloomStrength: 0.16,
  bloomRadius: 0.35,
  bloomCaptureGain: 4,
  vignetteStrength: 0.15,
  slowFps: 40,
  slowDurationMs: 3000,
});

export function qualityFromSearch(search) {
  return new URLSearchParams(search).get('q') === 'low' ? 'low' : 'high';
}

export function chooseAntialias(quality, webgl2, maxSamples) {
  if (quality === 'high' && webgl2 && maxSamples >= POSTPROCESSING_SETTINGS.samples) return { samples: POSTPROCESSING_SETTINGS.samples, fxaa: false };
  return { samples: 0, fxaa: true };
}

export class SustainedLowFpsMonitor {
  constructor({ fps = POSTPROCESSING_SETTINGS.slowFps, durationMs = POSTPROCESSING_SETTINGS.slowDurationMs, windowMs = 1000, maxFrameGapMs = 500 } = {}) {
    this.fps = fps;
    this.durationMs = durationMs;
    this.windowMs = windowMs;
    this.maxFrameGapMs = maxFrameGapMs;
    this.reset();
  }
  reset() {
    this.lastTime = null;
    this.belowSince = null;
    this.slowRunStart = null;
    this.samples = [];
    this.downgraded = false;
  }
  update(now, activeMatch, visible = true) {
    if (!activeMatch || !visible) { this.reset(); return false; }
    if (this.downgraded) return false;
    if (this.lastTime == null) { this.lastTime = now; return false; }
    const start = this.lastTime, elapsed = now - start;
    this.lastTime = now;
    if (!Number.isFinite(elapsed) || elapsed <= 0 || elapsed > this.maxFrameGapMs) {
      this.samples.length = 0; this.belowSince = null; this.slowRunStart = null; return false;
    }
    if (elapsed > 1000 / this.fps) { if (this.slowRunStart == null) this.slowRunStart = start; }
    else this.slowRunStart = null;
    this.samples.push({ start, end: now });
    const cutoff = now - this.windowMs;
    while (this.samples.length && this.samples[0].end <= cutoff) this.samples.shift();
    let activeMs = 0, frames = 0;
    for (const sample of this.samples) {
      const overlap = Math.max(0, sample.end - Math.max(sample.start, cutoff));
      activeMs += overlap;
      frames += overlap / (sample.end - sample.start);
    }
    if (activeMs < this.windowMs * 0.9) return false;
    const averageFps = frames * 1000 / activeMs;
    if (averageFps < this.fps) {
      if (this.belowSince == null) {
        const hasFastInterval = this.samples.some((sample) => sample.end - sample.start <= 1000 / this.fps);
        this.belowSince = hasFastInterval ? now : this.slowRunStart ?? now - activeMs;
      }
      if (now - this.belowSince >= this.durationMs) {
        this.downgraded = true;
        return true;
      }
    } else this.belowSince = null;
    return false;
  }
}

const BloomCompositeShader = {
  uniforms: {
    tDiffuse: { value: null },
    tBloom: { value: null },
    tBloomSource: { value: null },
    bloomStrength: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform sampler2D tBloom;
    uniform sampler2D tBloomSource;
    uniform float bloomStrength;
    varying vec2 vUv;
    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 color = base.rgb;
      if (bloomStrength > 0.0) {
        vec3 bloomed = texture2D(tBloom, vUv).rgb;
        vec3 source = texture2D(tBloomSource, vUv).rgb;
        color += max(bloomed - source, vec3(0.0)) * bloomStrength;
      }
      gl_FragColor = vec4(color, base.a);
    }
  `,
};

const VignetteShader = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      float corner = smoothstep(0.55, 1.35, length((vUv - 0.5) * 2.0));
      gl_FragColor = vec4(color.rgb * (1.0 - corner * ${POSTPROCESSING_SETTINGS.vignetteStrength.toFixed(2)}), color.a);
      #include <encodings_fragment>
    }
  `,
};

function renderTarget(samples = 0, depthBuffer = true, depthTextureSupported = false, webgl2 = false) {
  const target = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    depthBuffer,
    stencilBuffer: depthBuffer && !depthTextureSupported && !webgl2,
    depthTexture: depthBuffer && depthTextureSupported ? new THREE.DepthTexture(1, 1, THREE.UnsignedIntType) : null,
  });
  if (target.depthTexture) target.depthTexture.format = THREE.DepthFormat;
  target.texture.encoding = THREE.LinearEncoding;
  target.texture.generateMipmaps = false;
  target.samples = samples;
  return target;
}

export class PostProcessing {
  constructor(renderer, scene, camera, quality = 'high') {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    const gl = renderer.getContext();
    const webgl2 = !!renderer.capabilities.isWebGL2;
    this.maxSamples = webgl2 ? gl.getParameter(gl.MAX_SAMPLES) : 0;
    this.webgl2 = webgl2;
    this.depthTextureSupported = webgl2 || !!renderer.extensions?.has?.('WEBGL_depth_texture');
    this.quality = null;
    this.width = 1;
    this.height = 1;
    this.setQuality(quality);
  }
  setQuality(quality) {
    const next = quality === 'low' ? 'low' : 'high';
    if (next === this.quality) return;
    this._disposePipeline();
    this.quality = next;
    this.bloomMaterials = new Map();
    this.depthMaterials = new Map();
    this.antialias = chooseAntialias(next, !!this.renderer.capabilities.isWebGL2, this.maxSamples);
    const mainTarget = renderTarget(this.antialias.samples, true, this.depthTextureSupported, this.webgl2);
    this.composer = new EffectComposer(this.renderer, mainTarget);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.mergePass = new ShaderPass(BloomCompositeShader);
    this.composer.addPass(this.mergePass);
    this.fxaaPass = new ShaderPass(FXAAShader);
    this.fxaaPass.enabled = this.antialias.fxaa;
    this.composer.addPass(this.fxaaPass);
    this.outputPass = new ShaderPass(VignetteShader);
    this.composer.addPass(this.outputPass);

    this.sourceComposer = new EffectComposer(this.renderer, renderTarget(0, true, this.depthTextureSupported, this.webgl2));
    this.sourceComposer.renderToScreen = false;
    this.sourceComposer.addPass(new RenderPass(this.scene, this.camera, null, new THREE.Color(0x000000), 0));
    this.sourceOriginal = renderTarget(0, false);
    this.copyPass = new ShaderPass(CopyShader);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), POSTPROCESSING_SETTINGS.bloomStrength,
      POSTPROCESSING_SETTINGS.bloomRadius, POSTPROCESSING_SETTINGS.bloomThreshold);
    this.bloomPass.renderToScreen = false;
    this.mergePass.uniforms.tBloom.value = this.sourceComposer.readBuffer.texture;
    this.mergePass.uniforms.tBloomSource.value = this.sourceOriginal.texture;
    this.mergePass.uniforms.bloomStrength.value = next === 'high' ? 1 : 0;
    this.resize(this.width, this.height);
  }
  _disposePipeline() {
    for (const material of this.bloomMaterials?.values() || []) material.dispose();
    for (const material of this.depthMaterials?.values() || []) material.dispose();
    this.bloomMaterials?.clear(); this.depthMaterials?.clear();
    if (this.composer) {
      this.mergePass.dispose(); this.fxaaPass.dispose(); this.outputPass.dispose();
      this.composer.dispose(); this.sourceComposer.dispose(); this.copyPass.dispose(); this.bloomPass.dispose();
      this.sourceOriginal.dispose();
    }
  }
  _captureMaterial(material, isBloomSource) {
    if (!material) return material;
    const cache = isBloomSource ? this.bloomMaterials : this.depthMaterials;
    let copy = cache.get(material);
    if (!copy) {
      copy = material.clone();
      if (isBloomSource) cache.set(material, copy);
      else { copy.colorWrite = false; copy.depthWrite = true; copy.depthTest = true; cache.set(material, copy); }
    }
    if (isBloomSource && material.color && copy.color) {
      copy.color.copy(material.color).multiplyScalar(POSTPROCESSING_SETTINGS.bloomCaptureGain);
      if (typeof material.opacity === 'number') copy.opacity = Math.min(1, material.opacity * POSTPROCESSING_SETTINGS.bloomCaptureGain);
    }
    return copy;
  }
  resize(width, height) {
    this.width = width; this.height = height;
    const ratio = this.renderer.getPixelRatio();
    const pixelWidth = Math.max(1, Math.round(width * ratio)), pixelHeight = Math.max(1, Math.round(height * ratio));
    this.composer.setSize(pixelWidth, pixelHeight);
    this.sourceComposer.setSize(pixelWidth, pixelHeight);
    this.sourceOriginal.setSize(pixelWidth, pixelHeight);
    this.bloomPass.setSize(pixelWidth, pixelHeight);
    this.fxaaPass.uniforms.resolution.value.set(1 / pixelWidth, 1 / pixelHeight);
  }
  _renderBloom() {
    const cameraMask = this.camera.layers.mask, background = this.scene.background, originals = [];
    this.scene.traverse((object) => {
      if (!object.material) return;
      const material = object.material;
      originals.push([object, material]);
      const isBloomSource = object.layers.isEnabled(BLOOM_LAYER);
      object.material = Array.isArray(material) ? material.map((part) => this._captureMaterial(part, isBloomSource)) : this._captureMaterial(material, isBloomSource);
    });
    this.camera.layers.mask = cameraMask;
    this.scene.background = null;
    try { this.sourceComposer.render(); }
    finally {
      this.camera.layers.mask = cameraMask;
      this.scene.background = background;
      for (const [object, material] of originals) object.material = material;
    }
    const source = this.sourceComposer.readBuffer;
    this.copyPass.render(this.renderer, this.sourceOriginal, source, 0, false);
    this.bloomPass.render(this.renderer, this.sourceOriginal, source, 0, false);
    this.renderer.setRenderTarget(null);
    this.mergePass.uniforms.tBloom.value = source.texture;
    this.mergePass.uniforms.tBloomSource.value = this.sourceOriginal.texture;
    this.mergePass.uniforms.bloomStrength.value = 1;
  }
  render() {
    if (this.quality === 'high') this._renderBloom();
    else this.mergePass.uniforms.bloomStrength.value = 0;
    this.renderer.setRenderTarget(null);
    this.composer.render();
  }
}