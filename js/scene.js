// ==========================================================================
// HAVAKARE — scene.js
// Tüm dron sahnelerinin ortak renderer ayarı ve stüdyo ışığı.
//
// Işık, küçük (128×64) bir stüdyo ortamından gelir: tepe ışığı, iki yan softbox, arka kenar
// ışığı. Metal, cam ve boya bunu yansıtır; hacim hissi buradan gelir. Ortam önceden
// süzülmüştür (tools/bake-env.mjs → envData.js). Üstüne gölge yönünü veren iki ışık eklenir.
// ==========================================================================

import * as THREE from 'three';
import { GL } from './device.js';
import { W, H, DATA } from './envData.js';

export function createRenderer() {
  const renderer = new THREE.WebGLRenderer({ antialias: GL.aa, alpha: true, stencil: false, powerPreference: GL.power });
  // Shader hata denetimi her programda GPU'yu bekletir (yavaş telefonda yüzlerce ms).
  renderer.debug.checkShaderErrors = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  return renderer;
}

let envPixels = null;
function studioEnv() {
  if (!envPixels) {
    const lut = new Uint16Array(256).map((_, i) => THREE.DataUtils.toHalfFloat(6 * Math.pow(i / 255, 2.2)));
    const bin = atob(DATA);
    envPixels = new Uint16Array(W * H * 4);
    for (let i = 0, o = 0; i < bin.length; i++, o += 4) {
      envPixels[o] = envPixels[o + 1] = envPixels[o + 2] = lut[bin.charCodeAt(i)];
      envPixels[o + 3] = 15360; // 1.0
    }
  }
  const t = new THREE.DataTexture(envPixels, W, H, THREE.RGBAFormat, THREE.HalfFloatType);
  t.mapping = THREE.CubeUVReflectionMapping;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

/** `dark`: koyu zeminli sinematik bölüm — kenar ışığı güçlenir, dron zeminden ayrılır. */
export function lightScene(scene, { dark = false } = {}) {
  const env = studioEnv();
  scene.environment = env;
  scene.environmentIntensity = dark ? 0.95 : 0.85;

  const key = new THREE.DirectionalLight(0xffffff, 1.35);
  key.position.set(3.2, 4.2, 3.6);
  const rim = new THREE.DirectionalLight(dark ? 0xfff1e2 : 0xffffff, dark ? 2.2 : 1.1);
  rim.position.set(-2, 2.4, -4);
  scene.add(key, rim);
  return env;
}

const breathe = () => new Promise((r) => setTimeout(r, 0));

/**
 * Modeli ekrana çıkmadan önce GPU'ya hazırlar: shader'lar arka planda derlenir, parçalar tek tek
 * yüklenir. Hepsi ilk karede yüklenseydi yavaş telefon yarım saniyeden uzun donardı.
 * `root` yalnızca her adımın kendi çizimi sırasında görünürdür.
 */
export async function warmUp(renderer, scene, camera, root) {
  const shown = root.visible;
  root.visible = true;
  const compiled = renderer.compileAsync(scene, camera).catch(() => {});
  root.visible = shown;
  await compiled;

  const meshes = [];
  root.traverse((o) => { if (o.isMesh) meshes.push([o, o.visible, o.frustumCulled]); });
  for (const [mesh] of meshes) {
    meshes.forEach(([m]) => { m.visible = m === mesh; });
    mesh.frustumCulled = false;
    root.visible = true;
    renderer.render(scene, camera);
    root.visible = shown;
    meshes.forEach(([m, visible, culled]) => { m.visible = visible; m.frustumCulled = culled; });
    await breathe();
  }
}
