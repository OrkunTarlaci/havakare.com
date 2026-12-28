// Gri ışık haritasını metne paketler: her piksel, komşularından tahminden (Paeth) farkıyla yazılır;
// gzip bunu ham veriden %40 küçük sıkıştırır. Çözücüsü js/scene.js içindedir.
export function packEnv(d, W) {
  let s = '';
  for (let i = 0; i < d.length; i++) {
    const l = i % W ? d[i - 1] : 0, u = i >= W ? d[i - W] : 0, c = i % W && i >= W ? d[i - W - 1] : 0;
    const p = l + u - c, a = Math.abs(p - l), b = Math.abs(p - u), e = Math.abs(p - c);
    const v = ((d[i] - (a <= b && a <= e ? l : b <= e ? u : c) + 128) & 255) - 128;
    const code = 80 + v;
    s += v > -41 && v < 45 ? (code === 92 ? '!' : String.fromCharCode(code)) : '~' + (v & 255).toString(16).padStart(2, '0');
  }
  return s;
}
export const envFile = (W, H, d) => `// Üretilmiştir (tools/bake-env.mjs). Paket biçimi: tools/lib/env-pack.mjs\nexport const W = ${W};\nexport const H = ${H};\nexport const DATA = '${packEnv(d, W)}';\n`;
