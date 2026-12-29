// Mini 3 Pro ve Mavic 3'ü asıllarından üretir:  node tools/build-dji.mjs <mini|mavic> <asıl.glb> <doku klasörü>
//   1. Dron 256 yönden taranır; dışarıdan hiç görünmeyen iç parçalar atılır, aynı taramadan
//      köşe başına ortam gölgesi çıkar.
//   2. Üçgenler, doku dikişleri ve sert kenarlar korunarak azaltılır (kuadrik hata).
//   3. Pervaneler hub ekseninde ayrı düğümlere bölünür (hangi parça pervane: eski modelden okunur).
// Asıllar depoda büyük olduğu için tutulmaz; git geçmişindedir:
//   mini  git cat-file blob 00bf44971be438dfc126bd6b35e03f1af0600fc4
//   mavic git cat-file blob 62cb6926b1f9b9475b253e5ae0207048514f0b3d
import fs from 'node:fs';
import * as THREE from '../vendor/three/three.module.min.js';
import { MeshoptDecoder } from '../vendor/three/addons/libs/meshopt_decoder.module.js';
import { writeGlb } from './lib/glb-write.mjs';

const [, , which, input, tex, only] = process.argv; // only: 'lite' → yalnızca hafif sürüm
const CFG = {
  mini: { ref: '1adc06eec0dad588f9274b0f1e2271fa4d12b8a9', hubs: { FL: [-0.1216, 0.0237, 0.0387, -1], FR: [0.1206, 0.0237, 0.0387, 1], RL: [-0.0871, 0.0509, -0.1222, 1], RR: [0.0861, 0.0509, -0.1222, -1] },
    out: [{ file: 'models/mini.glb', tris: 30000, tex: 'hd', minPix: 6 }, { file: 'models/mini-lite.glb', tris: 5800, tex: 'lite', minPix: 110, bits: 11, coarse: true }] },
  mavic: { ref: 'd5ad32ff50037d2281d95da237e146d66e7bff86', hubs: null, out: [{ file: 'models/mavic.glb', tris: 28000, tex: 'hd', minPix: 6 }, { file: 'models/mavic-lite.glb', tris: 15000, tex: 'lite', minPix: 20, bits: 12, coarse: true }] },
}[which];

await MeshoptDecoder.ready;
const TY = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
function parts(b) { // GLB → [{ name, material, position, normal, uv, index }] (dünya uzayı)
  const n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n);
  const views = j.bufferViews.map((v) => { const e = v.extensions?.EXT_meshopt_compression; if (!e) return bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength); const o = new Uint8Array(e.count * e.byteStride); MeshoptDecoder.decodeGltfBuffer(o, e.count, e.byteStride, bin.subarray(e.byteOffset || 0, (e.byteOffset || 0) + e.byteLength), e.mode, e.filter); return Buffer.from(o.buffer); });
  const read = (i) => { const a = j.accessors[i], C = TY[a.componentType], k = NC[a.type], s = C.BYTES_PER_ELEMENT, st = j.bufferViews[a.bufferView].byteStride || k * s, v = views[a.bufferView], d = new DataView(v.buffer, v.byteOffset, v.byteLength), r = new Float64Array(a.count * k), g = { 5120: 'getInt8', 5121: 'getUint8', 5122: 'getInt16', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' }[a.componentType], q = a.normalized ? { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 }[a.componentType] : 1;
    for (let x = 0; x < a.count; x++) for (let y = 0; y < k; y++) r[x * k + y] = d[g]((a.byteOffset || 0) + x * st + y * s, true) / q; return r; };
  const out = [];
  (function walk(ids, pm, prop) { for (const id of ids) { const nd = j.nodes[id], m = new THREE.Matrix4(); if (nd.matrix) m.fromArray(nd.matrix); else m.compose(new THREE.Vector3(...(nd.translation || [0, 0, 0])), new THREE.Quaternion(...(nd.rotation || [0, 0, 0, 1])), new THREE.Vector3(...(nd.scale || [1, 1, 1]))); m.premultiply(pm);
    const pr = /^Prop_(..)$/.exec(nd.name || '')?.[1] || prop; if (pr && !prop) hubsFound[pr] = new THREE.Vector3().setFromMatrixPosition(m).toArray();
    if (nd.mesh !== undefined) for (const p of j.meshes[nd.mesh].primitives) { const position = read(p.attributes.POSITION), normal = read(p.attributes.NORMAL), nm = new THREE.Matrix3().getNormalMatrix(m), v = new THREE.Vector3(); const index = p.indices === undefined ? Array.from({ length: position.length / 3 }, (_, i) => i) : [...read(p.indices)];
      for (let i = 0; i < position.length; i += 3) { v.fromArray(position, i).applyMatrix4(m).toArray(position, i); v.fromArray(normal, i).applyMatrix3(nm).normalize().toArray(normal, i); }
      if (m.determinant() < 0) for (let i = 0; i < index.length; i += 3) [index[i + 1], index[i + 2]] = [index[i + 2], index[i + 1]];
      out.push({ name: nd.name, prop: pr, mat: p.material, position, normal, uv: p.attributes.TEXCOORD_0 !== undefined ? read(p.attributes.TEXCOORD_0) : null, index }); }
    walk(nd.children || [], m, pr); } })(j.scenes[j.scene || 0].nodes, new THREE.Matrix4(), null);
  return { parts: out, json: j };
}
const hubsFound = {};
const { execFileSync } = await import('node:child_process');
const ref = parts(execFileSync('git', ['cat-file', 'blob', CFG.ref], { maxBuffer: 1e9 }));
const src = parts(fs.readFileSync(input));
const box = (ps) => { const b = new THREE.Box3(), v = new THREE.Vector3(); ps.forEach((p) => { for (const i of p.index) b.expandByPoint(v.fromArray(p.position, i * 3)); }); return b; };
const rb = box(ref.parts), sb = box(src.parts);
// Aslı eski modelin uzayına oturt (kamera ölçüleri aynı kalsın)
const rs = rb.getSize(new THREE.Vector3()), ss = sb.getSize(new THREE.Vector3()), k0 = rs.x / ss.x, rc = rb.getCenter(new THREE.Vector3()), sc = sb.getCenter(new THREE.Vector3());
console.log('ölçü (eski/asıl)', rs.toArray().map((v, i) => (v / ss.toArray()[i]).toFixed(4)).join(' '));
const S = 1.6 / Math.max(rs.x, rs.y, rs.z); // iş uzayı: en büyük kenar 1.6, merkez 0
const isGlass = (m) => src.json.materials[m].alphaMode === 'BLEND';

// ---- tek ağ: köşeler (konum+malzeme) kaynaklı, "wedge" = konum+normal+uv ----
const wP = [], wN = [], wU = [], wV = [], vKey = new Map(), wKey = new Map(), vPos = [], vMat = []; let T = [], Tm = [];
for (const p of src.parts) { const map = new Int32Array(p.position.length / 3).fill(-1);
  const get = (i) => { if (map[i] >= 0) return map[i]; const q = [0, 1, 2].map((k) => (p.position[i * 3 + k] - sc.getComponent(k)) * k0 * S), n = [0, 1, 2].map((k) => p.normal[i * 3 + k]), u = p.uv ? [p.uv[i * 2], p.uv[i * 2 + 1]] : [0, 0];
    const a = p.mat + '|' + q.map((x) => Math.round(x * 2e5)).join(); let v = vKey.get(a); if (v === undefined) { v = vPos.length / 3; vKey.set(a, v); vPos.push(...q); vMat.push(p.mat); }
    const b = v + '|' + n.map((x) => Math.round(x * 60)).join() + '|' + u.map((x) => Math.round(x * 8192)).join(); let w = wKey.get(b); if (w === undefined) { w = wV.length; wKey.set(b, w); wV.push(v); wN.push(...n); wU.push(...u); } return (map[i] = w); };
  for (let i = 0; i < p.index.length; i += 3) { const a = get(p.index[i]), b = get(p.index[i + 1]), c = get(p.index[i + 2]); if (wV[a] === wV[b] || wV[b] === wV[c] || wV[a] === wV[c]) continue; T.push(a, b, c); Tm.push(p.mat); } }
let nt = Tm.length; const nv = vPos.length / 3; console.log('asıl üçgen', nt, 'köşe', nv);

// ---- parçalar (bağlı bileşen) ve pervane sahipliği: eski modelde en yakın noktanın sahibi ----
const par = Int32Array.from({ length: nv }, (_, i) => i), find = (x) => { while (par[x] !== x) x = par[x] = par[par[x]]; return x; };
for (let i = 0; i < T.length; i += 3) { const r = find(wV[T[i]]); par[find(wV[T[i + 1]])] = r; par[find(wV[T[i + 2]])] = find(r); }
const names = ['FL', 'FR', 'RL', 'RR'], grid = new Map(), G = 0.02, gk = (x, y, z) => ((x + 99) | 0) * 40000 + ((y + 99) | 0) * 200 + ((z + 99) | 0);
if (which === 'mini') { // eski modelde pervane üçgenleri tablodaydı
  const table = JSON.parse(fs.readFileSync('tools/mini-prop-table.json', 'utf8'));
  for (const p of ref.parts) { const runs = table[ref.json.materials[p.mat].name]; if (!runs) continue; p.own = []; for (let i = 0; i < runs.length; i += 2) for (let k = 0; k < runs[i + 1]; k++) p.own.push(runs[i]); }
}
for (const p of ref.parts) for (let i = 0; i < p.index.length; i++) { const o = p.own ? p.own[(i / 3) | 0] : p.prop ? names.indexOf(p.prop) + 1 : 0, q = [0, 1, 2].map((k) => (p.position[p.index[i] * 3 + k] - rc.getComponent(k)) * S), key = gk(...q.map((x) => x / G)); if (!grid.has(key)) grid.set(key, []); grid.get(key).push(...q, o); }
const vote = new Map();
for (let v = 0; v < nv; v++) { const q = [vPos[v * 3], vPos[v * 3 + 1], vPos[v * 3 + 2]]; let bd = 1e9, bo = 0;
  for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const l = grid.get(gk(q[0] / G + a, q[1] / G + b, q[2] / G + c)); if (l) for (let i = 0; i < l.length; i += 4) { const d = (l[i] - q[0]) ** 2 + (l[i + 1] - q[1]) ** 2 + (l[i + 2] - q[2]) ** 2; if (d < bd) { bd = d; bo = l[i + 3]; } } }
  const r = find(v); if (!vote.has(r)) vote.set(r, [0, 0, 0, 0, 0]); vote.get(r)[bo]++; }
const owner = new Map([...vote].map(([r, c]) => [r, c.indexOf(Math.max(...c))])), own = Uint8Array.from({ length: nt }, (_, t) => owner.get(find(wV[T[t * 3]])));
console.log('pervane üçgenleri', [1, 2, 3, 4].map((o) => own.reduce((s, x) => s + (x === o), 0)).join(' '), 'parça', owner.size);

// ---- tarama: 256 yön, z-tampon ----
const R = 1100, DIRS = 256, seen = new Float64Array(nt), nw = wV.length, aoS = new Float64Array(nw), aoT = new Float64Array(nw), wo = new Uint8Array(nw);
for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) wo[T[t * 3 + k]] = own[t];
const X = new Float64Array(nv), Y = new Float64Array(nv), Z = new Float64Array(nv);
for (let d = 0; d < DIRS; d++) {
  const y = 1 - (2 * d + 1) / DIRS, r = Math.sqrt(1 - y * y), a = d * 2.39996, D = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), A = new THREE.Vector3(Math.abs(y) > 0.9 ? 1 : 0, Math.abs(y) > 0.9 ? 0 : 1, 0).cross(D).normalize(), B = D.clone().cross(A);
  for (let v = 0; v < nv; v++) { const x = vPos[v * 3], q = vPos[v * 3 + 1], z = vPos[v * 3 + 2]; X[v] = (x * A.x + q * A.y + z * A.z) * R / 2.2 + R / 2; Y[v] = (x * B.x + q * B.y + z * B.z) * R / 2.2 + R / 2; Z[v] = x * D.x + q * D.y + z * D.z; }
  for (const props of [false, true]) { // gövde ile pervane birbirini örtmez: pervane döner
    const zb = new Float32Array(R * R).fill(-9), id = new Int32Array(R * R).fill(-1);
    for (const glass of [false, true]) for (let t = 0; t < nt; t++) { if ((own[t] > 0) !== props || isGlass(Tm[t]) !== glass) continue;
      const i = wV[T[t * 3]], j = wV[T[t * 3 + 1]], k = wV[T[t * 3 + 2]], x0 = X[i], y0 = Y[i], x1 = X[j], y1 = Y[j], x2 = X[k], y2 = Y[k], ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(ar) < 1e-9) continue;
      const xa = Math.max(0, Math.ceil(Math.min(x0, x1, x2) - 0.5)), xb = Math.min(R - 1, Math.floor(Math.max(x0, x1, x2) + 0.5)), ya = Math.max(0, Math.ceil(Math.min(y0, y1, y2) - 0.5)), yb = Math.min(R - 1, Math.floor(Math.max(y0, y1, y2) + 0.5));
      for (let py = ya; py <= yb; py++) for (let px = xa; px <= xb; px++) { let u = ((px - x0) * (y2 - y0) - (x2 - x0) * (py - y0)) / ar, v = ((x1 - x0) * (py - y0) - (px - x0) * (y1 - y0)) / ar; const e = 0.35 / Math.sqrt(Math.abs(ar) + 0.01); if (u < -e || v < -e || u + v > 1 + e) continue; u = Math.min(1, Math.max(0, u)); v = Math.min(1 - u, Math.max(0, v));
        const z = Z[i] + (Z[j] - Z[i]) * u + (Z[k] - Z[i]) * v, o = py * R + px; if (glass) { if (z > zb[o]) seen[t]++; } else if (z > zb[o]) { zb[o] = z; id[o] = ar > 0 ? t : -2 - t; } } }
    for (let o = 0; o < R * R; o++) { const t = id[o]; if (t >= 0) seen[t]++; else if (t < -1) seen[-2 - t] += 0.5; }
    for (let w = 0; w < nw; w++) { if ((wo[w] > 0) !== props) continue; const c = wN[w * 3] * D.x + wN[w * 3 + 1] * D.y + wN[w * 3 + 2] * D.z; if (c < 0.08) continue; const v = wV[w], bias = 0.006, px = X[v] + (wN[w * 3] * A.x + wN[w * 3 + 1] * A.y + wN[w * 3 + 2] * A.z) * bias * R / 2.2, py = Y[v] + (wN[w * 3] * B.x + wN[w * 3 + 1] * B.y + wN[w * 3 + 2] * B.z) * bias * R / 2.2, q = Math.round(py) * R + Math.round(px); aoT[w] += c; if (Z[v] + bias * 1.6 >= zb[q]) aoS[w] += c; }
  }
}
const ao = Float64Array.from(aoT, (t, i) => (t ? 0.3 + 0.7 * (aoS[i] / t) : 1));
const compSeen = new Map(); for (let t = 0; t < nt; t++) { const r = find(wV[T[t * 3]]); compSeen.set(r, (compSeen.get(r) || 0) + seen[t]); }

// ---- azaltma: yarım kenar çökertme; köşe konumları asıldan gelir, normal/uv/gölge taşınır ----
function reduce(target, minPix) {
  // görünen üçgenler + bir komşu halkası kalır
  const vis = new Uint8Array(nv); for (let t = 0; t < nt; t++) if (seen[t] >= 1) for (let k = 0; k < 3; k++) vis[wV[T[t * 3 + k]]] = 1;
  const F = [], M = [], O = [];
  for (let t = 0; t < nt; t++) { const v = [0, 1, 2].map((k) => wV[T[t * 3 + k]]); if (compSeen.get(find(v[0])) < minPix * 25) continue; if (seen[t] < 1 && !(vis[v[0]] && vis[v[1]] && vis[v[2]])) continue; F.push(T[t * 3], T[t * 3 + 1], T[t * 3 + 2]); M.push(Tm[t]); O.push(own[t]); }
  const n = M.length; let left = n; console.log('  görünen üçgen', n);
  const tri = Array.from({ length: nv }, () => []), Q = new Float64Array(nv * 10), ver = new Int32Array(nv), alive = new Uint8Array(n).fill(1);
  const plane = (v, a, b, c, d, w) => { const q = [a * a, a * b, a * c, a * d, b * b, b * c, b * d, c * c, c * d, d * d]; for (let i = 0; i < 10; i++) Q[v * 10 + i] += q[i] * w; };
  const at = (v) => [vPos[v * 3], vPos[v * 3 + 1], vPos[v * 3 + 2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const fn = (a, b, c) => cr(sub(b, a), sub(c, a)), ek = new Map();
  for (let t = 0; t < n; t++) { const v = [0, 1, 2].map((k) => wV[F[t * 3 + k]]), p = v.map(at), N = fn(...p), l = Math.hypot(...N); v.forEach((x) => tri[x].push(t)); if (l < 1e-14) continue; const u = N.map((x) => x / l); v.forEach((x) => plane(x, ...u, -dot(u, p[0]), l / 2 + 1e-7));
    for (let k = 0; k < 3; k++) { const a = v[k], b = v[(k + 1) % 3], key = a < b ? a * nv + b : b * nv + a; const e = ek.get(key); if (e) { e.n++; const s1 = F[t * 3 + k], s2 = F[t * 3 + (k + 1) % 3]; if (e.w[0] !== s2 || e.w[1] !== s1) e.seam = 1; } else ek.set(key, { n: 1, a, b, u, w: [F[t * 3 + k], F[t * 3 + (k + 1) % 3]], seam: 0 }); } }
  const locked = new Uint8Array(nv); // 1 = kenar/dikiş üzerinde
  for (const e of ek.values()) if (e.n !== 2 || e.seam) { const p = at(e.a), d = sub(at(e.b), p), l = Math.hypot(...d) || 1, m = cr(d, e.u), ml = Math.hypot(...m) || 1, u = m.map((x) => x / ml), w = l * l * (e.n !== 2 ? 8 : 1); plane(e.a, ...u, -dot(u, p), w); plane(e.b, ...u, -dot(u, p), w); locked[e.a] = locked[e.b] = 1; }
  const heap = []; const push = (e) => { let i = heap.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= e[0]) break; heap[i] = heap[p]; i = p; } heap[i] = e; };
  const pop = () => { const top = heap[0], l = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= l[0]) break; heap[i] = heap[c]; i = c; } heap[i] = l; } return top; };
  const ring = (v) => { const s = new Set(); for (const t of tri[v]) for (let k = 0; k < 3; k++) { const x = wV[F[t * 3 + k]]; if (x !== v) s.add(x); } return s; };
  const cost = (u, v) => { const [x, y, z] = at(v); let e = 0; const c = [x * x, 2 * x * y, 2 * x * z, 2 * x, y * y, 2 * y * z, 2 * y, z * z, 2 * z, 1]; for (let i = 0; i < 10; i++) e += (Q[u * 10 + i] + Q[v * 10 + i]) * c[i]; const d = sub(at(u), at(v)); return Math.max(e, 0) + dot(d, d) * 2e-8; };
  const add = (u, v) => push([cost(u, v), u, v, ver[u], ver[v]]);
  for (let v = 0; v < nv; v++) if (tri[v].length) ring(v).forEach((x) => add(v, x));
  while (left > target && heap.length) {
    const [, u, v, a, b] = pop(); if (ver[u] !== a || ver[v] !== b) continue;
    const both = tri[u].filter((t) => { const o = t * 3; return wV[F[o]] === v || wV[F[o + 1]] === v || wV[F[o + 2]] === v; }); if (!both.length) continue;
    if (locked[u] && !locked[v]) continue;
    const ru = ring(u), rv = ring(v); let sh = 0; ru.forEach((x) => { if (rv.has(x)) sh++; }); if (sh !== both.length) continue;
    const mapw = new Map(); for (const t of both) { let wu, wv; for (let k = 0; k < 3; k++) { const w = F[t * 3 + k]; if (wV[w] === u) wu = w; else if (wV[w] === v) wv = w; } if (mapw.has(wu) && mapw.get(wu) !== wv) { mapw.set(wu, -1); } else mapw.set(wu, wv); }
    let ok = true; const pv = at(v), moves = [];
    for (const t of tri[u]) { if (both.includes(t)) continue; const o = t * 3, w = [F[o], F[o + 1], F[o + 2]], k = w.findIndex((x) => wV[x] === u); let nw = mapw.get(w[k]);
      if (nw === undefined || nw < 0) { let best = 0.86; nw = undefined; for (const t2 of tri[v]) for (let q = 0; q < 3; q++) { const c = F[t2 * 3 + q]; if (wV[c] !== v) continue; if (Math.hypot(wU[c * 2] - wU[w[k] * 2], wU[c * 2 + 1] - wU[w[k] * 2 + 1]) > 0.004) continue; const d = wN[c * 3] * wN[w[k] * 3] + wN[c * 3 + 1] * wN[w[k] * 3 + 1] + wN[c * 3 + 2] * wN[w[k] * 3 + 2]; if (d > best) { best = d; nw = c; } } if (nw === undefined) { ok = false; break; } }
      const p = w.map((x) => at(wV[x])), n0 = fn(...p); p[k] = pv; const n1 = fn(...p), l1 = Math.hypot(...n1); if (l1 < 1e-12 || dot(n0, n1) < 0.45 * Math.hypot(...n0) * l1) { ok = false; break; } moves.push([o + k, nw]); }
    if (!ok) continue;
    for (const [o, w] of moves) F[o] = w;
    for (const t of both) { alive[t] = 0; left--; for (let k = 0; k < 3; k++) { const x = wV[F[t * 3 + k]]; if (x !== u) tri[x] = tri[x].filter((q) => q !== t); } }
    for (const t of tri[u]) if (alive[t]) tri[v].push(t); tri[u] = []; ver[u] = -1; ver[v]++; for (let i = 0; i < 10; i++) Q[v * 10 + i] += Q[u * 10 + i];
    ring(v).forEach((x) => { add(v, x); add(x, v); });
  }
  console.log('  kalan', left);
  return { F, M, O, alive, n };
}

const hub = (o) => (CFG.hubs ? [0, 1, 2].map((k) => (CFG.hubs[names[o - 1]][k] - rc.getComponent(k)) * S) : [0, 1, 2].map((k) => (hubsFound[names[o - 1]][k] - rc.getComponent(k)) * S));
// ---- motor ekseni: motorlar eğik durur; dik eksende dönen pervane yalpalar. İki kanatlı pervane
// kendi ekseninde 180° dönünce kendisiyle çakışır: çakışmayı en iyi yapan eksen yinelemeyle bulunur ----
const axes = [1, 2, 3, 4].map((o) => {
  const ids = new Set(); for (let t = 0; t < nt; t++) if (own[t] === o) for (let k = 0; k < 3; k++) ids.add(wV[T[t * 3 + k]]);
  const h = hub(o), P = [...ids].map((v) => [0, 1, 2].map((k) => vPos[v * 3 + k] - h[k])), far = Math.max(...P.map((p) => Math.hypot(...p)));
  const eig = (M, sign) => { const sh = Math.hypot(...M.flat()); let v = [0.1, 1, 0.1]; for (let i = 0; i < 4000; i++) { const w = [0, 1, 2].map((r) => sh * v[r] + sign * (M[r][0] * v[0] + M[r][1] * v[1] + M[r][2] * v[2])), l = Math.hypot(...w); v = w.map((x) => x / l); } return v[1] < 0 ? v.map((x) => -x) : v; };
  const cov = (A, B) => [0, 1, 2].map((r) => [0, 1, 2].map((c) => A.reduce((q, a, i) => q + a[r] * B[i][c] + a[c] * B[i][r], 0) / 2 / A.length));
  const mean = (A) => [0, 1, 2].map((k) => A.reduce((q, a) => q + a[k], 0) / A.length), minus = (A, m) => A.map((a) => a.map((x, k) => x - m[k]));
  const blade = P.filter((p) => Math.hypot(...p) > far * 0.3), m0 = mean(blade), B0 = minus(blade, m0);
  let n = eig(cov(B0, B0), -1), c = m0, err = 0; const pick = P.filter((_, i) => i % Math.ceil(P.length / 900) === 0);
  for (let it = 0; it < 40; it++) {
    const pairs = pick.map((p) => { const d = p.map((x, k) => x - c[k]), a = 2 * (d[0] * n[0] + d[1] * n[1] + d[2] * n[2]), q = d.map((x, k) => c[k] + a * n[k] - x); let bd = 9, bp; for (const r of P) { const e = (r[0] - q[0]) ** 2 + (r[1] - q[1]) ** 2 + (r[2] - q[2]) ** 2; if (e < bd) { bd = e; bp = r; } } return [bd, p, bp]; }).sort((x, y) => x[0] - y[0]).slice(0, Math.floor(pick.length * 0.85));
    err = Math.sqrt(pairs.reduce((q, x) => q + x[0], 0) / pairs.length); const A = pairs.map((x) => x[1]), Q = pairs.map((x) => x[2]), ma = mean(A), mq = mean(Q);
    n = eig(cov(minus(A, ma), minus(Q, mq)), 1); c = ma.map((x, k) => (x + mq[k]) / 2);
  }
  const along = -(c[0] * n[0] + c[1] * n[1] + c[2] * n[2]), at = c.map((x, k) => h[k] + x + along * n[k]); // eksenin eski merkeze en yakın noktası
  console.log('eksen', names[o - 1], 'eğim', (Math.acos(n[1]) * 57.2958).toFixed(2) + '°', 'merkez kayması', Math.hypot(...at.map((x, k) => x - h[k])).toFixed(4), 'çakışma hatası', err.toFixed(5));
  return { at, q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...n)) };
});
const DIR = { FL: -1, FR: 1, RL: 1, RR: -1 };
for (const o of CFG.out.filter((x) => !only || x.tex === only)) {
  console.log(o.file); const r = reduce(o.tris, o.minPix), groups = new Map();
  for (let t = 0; t < r.n; t++) if (r.alive[t]) { const k = r.O[t] + '|' + r.M[t]; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(t); }
  const textured = (m) => !!src.json.materials[m].pbrMetallicRoughness?.baseColorTexture, nodes = [{ name: 'Body', children: [] }, ...names.map((n, i) => ({ name: 'Axis_' + n, translation: axes[i].at, rotation: axes[i].q.toArray(), children: [5 + i] })), ...names.map((n) => ({ name: 'Prop_' + n, extras: { isPropPivot: true, propDir: DIR[n], propBlades: 2 }, children: [] }))];
  for (const [k, ts] of [...groups].sort()) { const [w, m] = k.split('|').map(Number), ax = w ? axes[w - 1] : { at: [0, 0, 0], q: new THREE.Quaternion() }, iq = ax.q.clone().invert(), tmp = new THREE.Vector3(), map = new Map(), mesh = { material: m, position: [], normal: [], uv: textured(m) ? [] : undefined, color: [], index: [] };
    for (const t of ts) for (let c = 0; c < 3; c++) { const x = r.F[t * 3 + c]; if (!map.has(x)) { map.set(x, map.size); mesh.position.push(...tmp.set(...[0, 1, 2].map((a) => vPos[wV[x] * 3 + a] - ax.at[a])).applyQuaternion(iq).toArray()); mesh.normal.push(...tmp.set(wN[x * 3], wN[x * 3 + 1], wN[x * 3 + 2]).applyQuaternion(iq).toArray()); if (mesh.uv) mesh.uv.push(wU[x * 2], wU[x * 2 + 1]); mesh.color.push(ao[x]); } mesh.index.push(map.get(x)); }
    if (mesh.uv?.some((x) => x < -1e-3 || x > 1.001)) { let lo = 9, hi = -9; mesh.uv.forEach((x) => { lo = Math.min(lo, x); hi = Math.max(hi, x); }); console.log('  UV aralığı', lo, hi); }
    nodes[w && 4 + w].children.push(nodes.length); nodes.push({ name: (w ? 'prop_' : 'body_') + src.json.materials[m].name, mesh }); }
  const img = (f) => ({ mimeType: 'image/webp', data: fs.readFileSync(`${tex}/${which}-${o.tex}-${f}.webp`) });
  const materials = src.json.materials.map((m) => { const p = m.pbrMetallicRoughness || {}, r = { name: m.name, pbrMetallicRoughness: Object.fromEntries(Object.entries(p).filter(([, v]) => typeof v !== 'object' || Array.isArray(v))) }; if (m.alphaMode) r.alphaMode = m.alphaMode; if (p.baseColorTexture) { r.pbrMetallicRoughness.baseColorTexture = { index: 0 }; r.pbrMetallicRoughness.metallicRoughnessTexture = { index: 1 }; if (o.tex !== 'lite') r.normalTexture = { index: 2 }; r.occlusionTexture = { index: 1 }; } return r; });
  if (which === 'mavic') materials[1] = { name: 'glass', pbrMetallicRoughness: { baseColorFactor: [0.02, 0.02, 0.025, 1], roughnessFactor: 0.12, metallicFactor: 0 } };
  const images = [img('base'), img('orm')]; if (o.tex !== 'lite') images.push(img('normal'));
  await writeGlb(o.file, { nodes, roots: [0, 1, 2, 3, 4], materials, images, textures: images.map((_, i) => ({ source: i, sampler: 0 })), samplers: [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }], bits: o.bits, coarse: o.coarse, extra: { extras: { box: [...rs.clone().multiplyScalar(-S / 2).toArray(), ...rs.clone().multiplyScalar(S / 2).toArray()] } } });
  console.log('  ', fs.statSync(o.file).size, 'bayt');
}
