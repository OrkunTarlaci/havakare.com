// EXT_meshopt_compression kodlayıcısı (vertex codec v0, index codec v1).
// Biçim: github.com/zeux/meshoptimizer. Çıktı, vendor/three içindeki çözücüyle doğrulanır.

const zigzag8 = (d) => { const s = (d << 24) >> 24; return ((s << 1) ^ (s >> 7)) & 255; };

function encodeGroup(v, o, bits, out) {
  if (bits === 0) return;
  if (bits === 8) { for (let i = 0; i < 16; i++) out.push(v[o + i]); return; }
  const sentinel = (1 << bits) - 1;
  const per = 8 / bits;
  for (let i = 0; i < 16; i += per) {
    let b = 0;
    for (let k = 0; k < per; k++) b = (b << bits) | Math.min(v[o + i + k], sentinel);
    out.push(b);
  }
  for (let i = 0; i < 16; i++) if (v[o + i] >= sentinel) out.push(v[o + i]);
}
function groupSize(v, o, bits) {
  if (bits === 0) { for (let i = 0; i < 16; i++) if (v[o + i]) return Infinity; return 0; }
  if (bits === 8) return 16;
  let n = 2 * bits;
  for (let i = 0; i < 16; i++) if (v[o + i] >= (1 << bits) - 1) n++;
  return n;
}

/** bytes: count*stride bayt (stride 4'ün katı). */
export function encodeVertices(bytes, count, stride) {
  const out = [0xa0];
  const last = bytes.slice(0, stride);
  const block = Math.min((8192 / stride) & ~15, 256);
  for (let start = 0; start < count; start += block) {
    const n = Math.min(block, count - start);
    const padded = (n + 15) & ~15;
    for (let k = 0; k < stride; k++) {
      const v = new Uint8Array(padded);
      let p = last[k];
      for (let i = 0; i < n; i++) { const c = bytes[(start + i) * stride + k]; v[i] = zigzag8(c - p); p = c; }
      const groups = padded / 16;
      const head = out.length;
      for (let i = 0; i < (groups + 3) >> 2; i++) out.push(0);
      for (let g = 0; g < groups; g++) {
        const modes = [0, 2, 4, 8].map((b) => groupSize(v, g * 16, b));
        const m = modes.indexOf(Math.min(...modes));
        out[head + (g >> 2)] |= m << ((g & 3) * 2);
        encodeGroup(v, g * 16, [0, 2, 4, 8][m], out);
      }
    }
    for (let k = 0; k < stride; k++) last[k] = bytes[(start + n - 1) * stride + k];
  }
  for (let i = stride; i < 32; i++) out.push(0);
  for (let k = 0; k < stride; k++) out.push(bytes[k]);
  return Uint8Array.from(out);
}

const AUX = [0x00, 0x76, 0x87, 0x56, 0x67, 0x78, 0xa9, 0x86, 0x65, 0x89, 0x68, 0x98, 0x01, 0x69, 0, 0];
const ORDER = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];

/** Üçgen listesi. Üçgen sırası korunur (köşe başlangıcı dönebilir). */
export function encodeTriangles(indices) {
  const code = [];
  const data = [];
  const ef = Array.from({ length: 16 }, () => [-1, -1]);
  const vf = new Array(16).fill(-1);
  let eo = 0, vo = 0, next = 0, last = 0;
  const varint = (index) => {
    const d = (index - last) | 0;
    let v = ((d << 1) ^ (d >> 31)) >>> 0;
    do { data.push((v & 127) | (v > 127 ? 128 : 0)); v >>>= 7; } while (v);
    last = index;
  };
  const pushV = (v) => { vf[vo] = v; vo = (vo + 1) & 15; };
  const pushE = (a, b) => { ef[eo] = [a, b]; eo = (eo + 1) & 15; };
  const getV = (v) => { for (let i = 0; i < 16; i++) if (vf[(vo - 1 - i) & 15] === v) return i; return -1; };
  const getE = (a, b, c) => {
    for (let i = 0; i < 16; i++) {
      const [x, y] = ef[(eo - 1 - i) & 15];
      if (x === a && y === b) return (i << 2) | 0;
      if (x === b && y === c) return (i << 2) | 1;
      if (x === c && y === a) return (i << 2) | 2;
    }
    return -1;
  };
  for (let i = 0; i < indices.length; i += 3) {
    const t = [indices[i], indices[i + 1], indices[i + 2]];
    const fer = getE(...t);
    if (fer >= 0 && fer >> 2 < 15) {
      const [a, b, c] = ORDER[fer & 3].map((k) => t[k]);
      const fc = getV(c);
      let fec = fc >= 1 && fc < 13 ? fc : c === next ? (next++, 0) : 15;
      if (fec === 15) { if (c + 1 === last) { fec = 13; last = c; } else if (c === last + 1) { fec = 14; last = c; } }
      code.push(((fer >> 2) << 4) | fec);
      if (fec === 15) varint(c);
      if (fec === 0 || fec >= 13) pushV(c);
      pushE(c, b); pushE(a, c);
    } else {
      const rot = t[0] === next ? 0 : t[1] === next ? 1 : t[2] === next ? 2 : 0;
      const [a, b, c] = ORDER[rot].map((k) => t[k]);
      const fb = getV(b), fc = getV(c);
      const fea = a === next ? (next++, 0) : 15;
      const feb = fb >= 0 && fb < 14 ? fb + 1 : b === next ? (next++, 0) : 15;
      const fec = fc >= 0 && fc < 14 ? fc + 1 : c === next ? (next++, 0) : 15;
      const aux = (feb << 4) | fec;
      const ai = AUX.indexOf(aux);
      // aux==0 && fea!=0 "sıfırlama" kodudur; bu durumda 15 ile açıkça yazılır.
      if (fea === 0 && ai >= 0 && ai < 14) code.push(0xf0 | ai);
      else { code.push(0xfe | (fea ? 1 : 0)); data.push(aux); }
      if (fea === 15) varint(a);
      if (feb === 15) varint(b);
      if (fec === 15) varint(c);
      if (fea === 0 || fea === 15) pushV(a);
      if (feb === 0 || feb === 15) pushV(b);
      if (fec === 0 || fec === 15) pushV(c);
      pushE(b, a); pushE(c, b); pushE(a, c);
    }
  }
  return Uint8Array.from([0xe1, ...code, ...data, ...AUX]);
}
