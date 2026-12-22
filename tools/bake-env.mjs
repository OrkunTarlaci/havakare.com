// Stüdyo ışığını (tüm dronların yansıttığı ortam) önceden süzer ve js/envData.js'e yazar.
// Tarayıcıda her açılışta yapılsa yavaş telefonda ~500 ms sürerdi.
// Panelleri değiştirince:  node tools/bake-env.mjs    (Chrome gerekir; CHROME ile yolu verilebilir)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const page = () => {
// [azimut°, yükseklik°, yarı genişlik°, yarı yükseklik°, güç] — azimut 0 = kameranın arkası (+Z)
const PANELS = [
  [0, 78, 60, 16, 3.4],
  [58, 30, 20, 26, 3.6],
  [-72, 18, 12, 34, 2.2],
  [172, 26, 42, 9, 4.4],
  [0, 8, 30, 6, 1],
];

function studioTexture() {
  const W = 128, H = 64;
  const data = new Uint16Array(W * H * 4);
  const rad = Math.PI / 180;
  const soft = (d, half) => { const t = Math.min(1, Math.max(0, (half + 7 - Math.abs(d)) / 14)); return t * t * (3 - 2 * t); };
  for (let y = 0; y < H; y++) {
    const el = ((y + 0.5) / H - 0.5) * 180;
    for (let x = 0; x < W; x++) {
      // equirect: u = atan2(z, x) / 2π + 0.5
      const az = 90 - ((x + 0.5) / W - 0.5) * 360;
      let v = el > 0 ? 0.26 + 0.22 * Math.sin(el * rad) : 0.2 + 0.14 * Math.sin(el * rad);
      for (const [a, e, w, h, p] of PANELS) {
        const da = ((az - a + 540) % 360) - 180;
        v += p * soft(da * Math.cos(Math.min(el, 80) * rad), w) * soft(el - e, h);
      }
      const h = THREE.DataUtils.toHalfFloat(v);
      data.set([h, h, h, 15360], (y * W + x) * 4);
    }
  }
  const t = new THREE.DataTexture(data, W, H, THREE.RGBAFormat, THREE.HalfFloatType);
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

  const renderer = new THREE.WebGLRenderer();
  const target = new THREE.PMREMGenerator(renderer).fromEquirectangular(studioTexture());
  const { width: w, height: h } = target;
  const px = new Uint16Array(w * h * 4);
  renderer.readRenderTargetPixels(target, 0, 0, w, h, px);
  // Ortam gridir: tek kanal, 8 bit, gama 2.2, tavan 6
  let bin = '';
  for (let i = 0; i < w * h; i++) bin += String.fromCharCode(Math.round(255 * Math.pow(Math.min(1, THREE.DataUtils.fromHalfFloat(px[i * 4]) / 6), 1 / 2.2)));
  document.body.textContent = `OUT:${w}:${h}:${btoa(bin)}:END`;
};
const lib = fs.readFileSync('vendor/three/three.module.min.js', 'utf8');
const b64 = Buffer.from(lib).toString('base64');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hkenv-'));
const file = path.join(dir, 'env.html');
fs.writeFileSync(file, `<!doctype html><body><script type="module">const THREE=await import('data:text/javascript;base64,${b64}');(${page})()</script>`);
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const dom = execFileSync(chrome, ['--headless=new', '--enable-gpu', '--virtual-time-budget=8000', `--user-data-dir=${path.join(dir, 'p')}`, '--dump-dom', 'file:///' + file.replace(/\\/g, '/')], { maxBuffer: 1e8 }).toString();
const m = dom.match(/OUT:(\d+):(\d+):([^:]+):END/);
if (!m) throw new Error('Ortam üretilemedi');
fs.writeFileSync('js/envData.js', `// Üretilmiştir (tools/bake-env.mjs).\nexport const W = ${m[1]};\nexport const H = ${m[2]};\nexport const DATA = '${m[3]}';\n`);
console.log(m[1], m[2], fs.statSync('js/envData.js').size, 'bayt');
