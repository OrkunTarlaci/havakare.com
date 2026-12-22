// FPV Aksiyon Dronu ve Avata 360 modellerini üretir:  node tools/build-drones.mjs
// Biçimler images/fpv-aksiyon-drone.jpg ve images/avata-360.webp fotoğraflarına göredir.
//   * Avata gövdesi tek kalıp olduğu için hacimsel (SDF) kurulur: halkalar gövdeye akar.
//   * Ortam gölgesi (AO) burada hesaplanıp köşe rengine işlenir; tarayıcıya maliyeti yoktur.
// Burun +Z yönündedir. Pervane pivotları droneProps.js sözleşmesini (extras) taşır.
import fs from 'node:fs';
import * as THREE from '../vendor/three/three.module.min.js';
import { writeGlb } from './lib/glb-write.mjs';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;

// ---- parça toplayıcı ------------------------------------------------------------
class Part {
  constructor() { this.byMat = new Map(); }
  add(geo, mat, matrix = new THREE.Matrix4()) {
    const g = (geo.index ? geo.toNonIndexed() : geo.clone()).applyMatrix4(matrix);
    if (!this.byMat.has(mat)) this.byMat.set(mat, []);
    this.byMat.get(mat).push(g);
    return this;
  }
  at(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    return this.add(geo, mat, new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(1, 1, 1)));
  }
  rod(a, b, r, mat, sides = 8) {
    const A = V(...a), B = V(...b);
    return this.add(new THREE.CylinderGeometry(r, r, A.distanceTo(B), sides, 1), mat,
      new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), B.sub(A).normalize()), V(1, 1, 1)));
  }
  tube(points, r, mat, seg = 24) {
    return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => V(...p))), seg, r, 6), mat);
  }
}

// ---- geometriler -----------------------------------------------------------------
const cyl = (rt, rb, h, s = 28) => new THREE.CylinderGeometry(rt, rb, h, s, 1);
function chamferCyl(r, h, c, s = 32) { // kenarları pahlı silindir
  const p = [[0, -h / 2], [r - c, -h / 2], [r, -h / 2 + c], [r, h / 2 - c], [r - c, h / 2], [0, h / 2]];
  const g = new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), s).toNonIndexed();
  g.computeVertexNormals();
  return creased(g, 0.6);
}
/** Yüz normallerini, aradaki açı `limit` rad altındaysa yumuşatır. */
function creased(g, limit) {
  const p = g.attributes.position, n = p.count, face = [], map = new Map(), out = new Float32Array(n * 3);
  const a = V(), b = V(), c = V();
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    const f = b.clone().sub(a).cross(c.clone().sub(a)); const area = f.length(); f.normalize(); f.area = area; face.push(f);
  }
  const key = (i) => `${Math.round(p.getX(i) * 2e4)},${Math.round(p.getY(i) * 2e4)},${Math.round(p.getZ(i) * 2e4)}`;
  for (let i = 0; i < n; i++) { const k = key(i); if (!map.has(k)) map.set(k, []); map.get(k).push((i / 3) | 0); }
  const cos = Math.cos(limit);
  for (let i = 0; i < n; i++) {
    const f = face[(i / 3) | 0], s = V(0, 0, 0);
    for (const t of map.get(key(i))) if (face[t].dot(f) >= cos) s.addScaledVector(face[t], face[t].area + 1e-9);
    s.normalize().toArray(out, i * 3);
  }
  g.setAttribute('normal', new THREE.BufferAttribute(out, 3));
  return g;
}
function rrect(w, l, r) {
  const s = new THREE.Shape(), x = w / 2, y = l / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}
function slot(cx, cy, w, l) {
  const h = new THREE.Path(), r = Math.min(w, l) * 0.45, x = w / 2, y = l / 2;
  h.moveTo(cx - x + r, cy - y); h.lineTo(cx + x - r, cy - y); h.quadraticCurveTo(cx + x, cy - y, cx + x, cy - y + r); h.lineTo(cx + x, cy + y - r);
  h.quadraticCurveTo(cx + x, cy + y, cx + x - r, cy + y); h.lineTo(cx - x + r, cy + y); h.quadraticCurveTo(cx - x, cy + y, cx - x, cy + y - r);
  h.lineTo(cx - x, cy - y + r); h.quadraticCurveTo(cx - x, cy - y, cx - x + r, cy - y);
  return h;
}
const plate = (shape, depth, bevel = 0.003, seg = 6) => new THREE.ExtrudeGeometry(shape, { depth, curveSegments: seg, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1 }).rotateX(Math.PI / 2);
function softBox(w, h, d, r, seg = 3) {
  const g = new THREE.BoxGeometry(w, h, d, seg * 2 + 1, seg * 2 + 1, seg * 2 + 1), p = g.attributes.position, half = [w / 2, h / 2, d / 2], v = [0, 0, 0], nn = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const c = [0, 0, 0], q = [p.getX(i), p.getY(i), p.getZ(i)];
    for (let k = 0; k < 3; k++) { // ızgara çizgilerini köşe yayına topla
      const n = seg * 2 + 1, u = Math.round(((q[k] / half[k] + 1) / 2) * n);
      v[k] = u <= seg ? -half[k] + r - r * Math.cos((u / seg) * Math.PI / 2) : half[k] - r + r * Math.cos(((n - u) / seg) * Math.PI / 2);
      c[k] = Math.max(-half[k] + r, Math.min(half[k] - r, v[k]));
    }
    const d3 = V(v[0] - c[0], v[1] - c[1], v[2] - c[2]);
    if (d3.length() < 1e-9) d3.set(g.attributes.normal.getX(i), g.attributes.normal.getY(i), g.attributes.normal.getZ(i));
    d3.normalize();
    p.setXYZ(i, c[0] + d3.x * r, c[1] + d3.y * r, c[2] + d3.z * r);
    d3.toArray(nn, i * 3);
  }
  g.setAttribute('normal', new THREE.BufferAttribute(nn, 3));
  return g;
}
/** Kamburlu, burulmalı, geriye süpürülmüş kanat (+X yönüne uzanır). */
function blade({ radius, chord, root, dir, twist = [0.5, 0.14], sweep = 0.45, thick = 0.05, shape = 0.75, N = 14, M = 8 }) {
  const pos = [], idx = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), r = root + t * (radius - root);
    const c = chord * Math.sin(Math.PI * (0.13 + 0.77 * t)) ** shape * Math.sqrt(Math.max(4e-4, 1 - t ** 9));
    const tw = -dir * (twist[0] + (twist[1] - twist[0]) * t), zc = dir * sweep * chord * t * t;
    for (let k = 0; k < M; k++) {
      const a = (k / M) * TAU, u = 0.5 * Math.cos(a), z = u * c, y = thick * c * Math.sin(a) + 0.06 * c * (1 - 4 * u * u);
      pos.push(r, z * Math.sin(tw) + y * Math.cos(tw), z * Math.cos(tw) - y * Math.sin(tw) + zc);
    }
  }
  for (let i = 0; i < N - 1; i++) for (let k = 0; k < M; k++) { const a = i * M + k, b = i * M + ((k + 1) % M); idx.push(a, b, a + M, b, b + M, a + M); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// ---- hacimsel modelleme ------------------------------------------------------------
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const smax = (a, b, k) => -smin(-a, -b, k);
const sdBox = (x, y, z, hx, hy, hz, r) => { const a = Math.abs(x) - hx + r, b = Math.abs(y) - hy + r, c = Math.abs(z) - hz + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0) - r; };
const sdSeg2 = (x, y, ax, ay, bx, by, r) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - dx * t, y - ay - dy * t) - r; };
/** Naive surface nets; normaller alanın türevinden gelir (pürüzsüz). */
function polygonize(f, [x0, y0, z0], [x1, y1, z1], h) {
  const nx = Math.ceil((x1 - x0) / h) + 1, ny = Math.ceil((y1 - y0) / h) + 1, nz = Math.ceil((z1 - z0) / h) + 1;
  const id = (i, j, k) => i + nx * (j + ny * k), F = new Float32Array(nx * ny * nz);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[id(i, j, k)] = f(x0 + i * h, y0 + j * h, z0 + k * h);
  const vid = new Int32Array(F.length).fill(-1), pos = [], idx = [];
  const C = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => [c & 1, (c >> 1) & 1, (c >> 2) & 1]);
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v = C.map(([a, b, c]) => F[id(i + a, j + b, k + c)]);
    if (v.every((q) => q > 0) || v.every((q) => q <= 0)) continue;
    let n = 0; const s = [0, 0, 0];
    for (const [a, b] of E) if (v[a] > 0 !== v[b] > 0) { const t = v[a] / (v[a] - v[b]); n++; for (let q = 0; q < 3; q++) s[q] += C[a][q] + t * (C[b][q] - C[a][q]); }
    vid[id(i, j, k)] = pos.length / 3;
    let p = [x0 + (i + s[0] / n) * h, y0 + (j + s[1] / n) * h, z0 + (k + s[2] / n) * h];
    for (let r = 0; r < 2; r++) { const g = grad(p), d = f(...p); p = p.map((q, a) => q - g[a] * d); } // yüzeye oturt
    pos.push(...p);
  }
  function grad(p) { const e = h * 0.25, g = [0, 1, 2].map((a) => { const u = [...p], w = [...p]; u[a] += e; w[a] -= e; return f(...u) - f(...w); }), l = Math.hypot(...g) || 1; return g.map((q) => q / l); }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = F[id(i, j, k)] > 0;
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(([a, b, c], ax) => {
      if (F[id(i + a, j + b, k + c)] > 0 === s) return;
      const u = ax === 0 ? [0, 1, 0] : ax === 1 ? [0, 0, 1] : [1, 0, 0], w = ax === 0 ? [0, 0, 1] : ax === 1 ? [1, 0, 0] : [0, 1, 0];
      const q = [[1, 1], [0, 1], [0, 0], [1, 0]].map(([m, n]) => vid[id(i - m * u[0] - n * w[0], j - m * u[1] - n * w[1], k - m * u[2] - n * w[2])]);
      if (s) idx.push(q[0], q[2], q[1], q[0], q[3], q[2]); else idx.push(q[0], q[1], q[2], q[0], q[2], q[3]);
    });
  }
  const nor = []; for (let i = 0; i < pos.length; i += 3) nor.push(...grad([pos[i], pos[i + 1], pos[i + 2]]));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  // yön denetimi: üçgen normali alan türeviyle aynı yöne bakmalı
  const A = V(...pos.slice(idx[0] * 3, idx[0] * 3 + 3)), B = V(...pos.slice(idx[1] * 3, idx[1] * 3 + 3)), D = V(...pos.slice(idx[2] * 3, idx[2] * 3 + 3));
  if (B.sub(A).cross(D.sub(A)).dot(V(...nor.slice(idx[0] * 3, idx[0] * 3 + 3))) < 0) for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  g.setIndex(idx);
  return g;
}

// ---- ortam gölgesi: voksel ızgarada ışın yürütme ---------------------------------------
function bakeAO(groups, scale) {
  const h = 0.011 * scale, solid = new Set(), key = (x, y, z) => `${Math.floor(x / h)},${Math.floor(y / h)},${Math.floor(z / h)}`;
  const a = V(), b = V(), c = V();
  for (const g of groups) { const p = g.position; for (let i = 0; i < p.length; i += 9) {
    a.fromArray(p, i); b.fromArray(p, i + 3); c.fromArray(p, i + 6);
    const n = Math.max(1, Math.ceil(Math.max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)) / (h * 0.7)));
    for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const s = u / n, t = v / n, r = 1 - s - t; solid.add(key(a.x * r + b.x * s + c.x * t, a.y * r + b.y * s + c.y * t, a.z * r + b.z * s + c.z * t)); }
  } }
  const dirs = Array.from({ length: 40 }, (_, i) => { const y = 1 - (2 * i + 1) / 40, r = Math.sqrt(1 - y * y), t = i * 2.39996; return V(Math.cos(t) * r, y, Math.sin(t) * r); });
  const cache = new Map();
  for (const g of groups) { g.ao = new Float32Array(g.position.length / 3);
    for (let i = 0; i < g.ao.length; i++) {
      const p = g.position, n = g.normal, x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], nx = n[i * 3], ny = n[i * 3 + 1], nz = n[i * 3 + 2];
      const k = [x, y, z, nx, ny, nz].map((q) => Math.round(q * 500)).join();
      let v = cache.get(k);
      if (v === undefined) { let sum = 0, tot = 0;
        for (const d of dirs) { const w = d.x * nx + d.y * ny + d.z * nz; if (w <= 0.12) continue; tot += w; let occ = 0;
          for (let s = 2.4; s < 24; s += 1) { const q = s * h; if (solid.has(key(x + nx * h * 1.2 + d.x * q, y + ny * h * 1.2 + d.y * q, z + nz * h * 1.2 + d.z * q))) { occ = 1 - s / 26; break; } }
          sum += w * (1 - occ); }
        v = 0.22 + 0.78 * (sum / tot) ** 1.15; cache.set(k, v); }
      g.ao[i] = v;
    } }
}

function weld(g, uvBox) {
  const map = new Map(), pos = [], nor = [], uv = [], col = [], index = [];
  for (let i = 0; i < g.position.length / 3; i++) {
    const v = [0, 1, 2].map((k) => g.position[i * 3 + k]), n = [0, 1, 2].map((k) => g.normal[i * 3 + k]), t = uvBox ? [(v[0] - uvBox[0]) / uvBox[2], (v[2] - uvBox[1]) / uvBox[2]] : null;
    const k = [...v.map((q) => Math.round(q * 1e4)), ...n.map((q) => Math.round(q * 24))].join();
    let j = map.get(k);
    if (j === undefined) { j = pos.length / 3; map.set(k, j); pos.push(...v); nor.push(...n); if (t) uv.push(...t); col.push(g.ao ? g.ao[i] : 1); }
    index.push(j);
  }
  const tri = []; for (let i = 0; i < index.length; i += 3) if (index[i] !== index[i + 1] && index[i + 1] !== index[i + 2] && index[i] !== index[i + 2]) tri.push(index[i], index[i + 1], index[i + 2]);
  return { position: pos, normal: nor, uv: uvBox ? uv : undefined, color: col, index: tri };
}

async function save(file, statics, props, mats) {
  const names = Object.keys(mats);
  const flat = (part) => [...part.byMat].map(([mat, list]) => ({ mat, position: Float32Array.from(list.flatMap((g) => [...g.attributes.position.array])), normal: Float32Array.from(list.flatMap((g) => [...g.attributes.normal.array])) }));
  const groups = flat(statics);
  bakeAO(groups, 1);
  const image = fs.readFileSync(new URL('./carbon.webp', import.meta.url));
  const textured = names.some((n) => mats[n].map);
  const nodes = groups.map((g) => ({ name: g.mat, mesh: { material: names.indexOf(g.mat), ...weld(g, mats[g.mat].map ? [-1, -1, 2] : null) } }));
  const roots = nodes.map((_, i) => i);
  let verts = nodes.reduce((a, n) => a + n.mesh.position.length / 3, 0);
  props.forEach(({ name, at, dir, part }) => {
    const children = flat(part).map((g) => { nodes.push({ name: 'prop_' + g.mat, mesh: { material: names.indexOf(g.mat), ...weld(g) } }); verts += nodes.at(-1).mesh.position.length / 3; return nodes.length - 1; });
    nodes.push({ name: 'PROP_' + name, translation: at, extras: { isPropPivot: true, propDir: dir }, children });
    roots.push(nodes.length - 1);
  });
  const materials = names.map((name) => { const m = mats[name], c = new THREE.Color(m.color); return { name, pbrMetallicRoughness: { baseColorFactor: [c.r, c.g, c.b, m.alpha ?? 1], roughnessFactor: m.rough, metallicFactor: m.metal ?? 0,
    ...(m.map ? { baseColorTexture: { index: 0, extensions: { KHR_texture_transform: { scale: [m.map, m.map] } } } } : {}) },
    ...(m.alpha ? { alphaMode: 'BLEND', doubleSided: true } : {}), ...(m.glow ? { emissiveFactor: m.glow } : {}) }; });
  await writeGlb(file, { nodes, roots, materials, ...(textured ? { images: [{ mimeType: 'image/webp', data: image }], textures: [{ sampler: 0, source: 0 }], samplers: [{ wrapS: 10497, wrapT: 10497, minFilter: 9987, magFilter: 9729 }] } : {}) });
  console.log(file, fs.statSync(file).size, 'bayt', verts, 'köşe', nodes.reduce((a, n) => a + (n.mesh ? n.mesh.index.length / 3 : 0), 0), 'üçgen');
}

const CORNERS = [['FL', 1, 1, -1], ['FR', -1, 1, 1], ['RL', 1, -1, 1], ['RR', -1, -1, -1]];

// =============================== FPV ================================================
{
  const s = new Part(), props = [], L = 0.74;
  const arm = new THREE.Shape();
  arm.moveTo(0, -0.06); arm.lineTo(0.16, -0.047); arm.lineTo(L - 0.1, -0.034); arm.absarc(L, 0, 0.08, Math.PI + 0.42, Math.PI - 0.42 + TAU, false); arm.lineTo(0.16, 0.047); arm.lineTo(0, 0.06); arm.closePath();
  arm.holes.push(slot(0.36, 0, 0.22, 0.026));
  const armG = plate(arm, 0.03, 0.003, 10);
  for (const [name, x, z, dir] of CORNERS) {
    const a = Math.atan2(z, x), mx = Math.cos(a) * L, mz = Math.sin(a) * L, out = (d, off = 0) => [Math.cos(a) * d - Math.sin(a) * off, Math.sin(a) * d + Math.cos(a) * off];
    s.at(armG, 'carbon', 0, 0.03, 0, 0, -a, 0);
    // motor: taban, turkuaz sargı, gümüş çan (fotoğraftaki gibi), üst halka
    s.at(chamferCyl(0.07, 0.018, 0.004), 'black', mx, 0.043, mz);
    s.at(cyl(0.05, 0.05, 0.03, 24), 'copper', mx, 0.066, mz);
    for (let i = 0; i < 9; i++) { const t = (i / 9) * TAU; s.at(new THREE.BoxGeometry(0.016, 0.024, 0.014), 'teal', mx + Math.cos(t) * 0.054, 0.066, mz + Math.sin(t) * 0.054, 0, -t, 0); }
    s.at(chamferCyl(0.068, 0.036, 0.005, 40), 'silver', mx, 0.099, mz);
    s.at(chamferCyl(0.0685, 0.007, 0.002, 40), 'teal', mx, 0.089, mz);
    s.at(cyl(0.05, 0.062, 0.012, 32), 'black', mx, 0.122, mz);
    for (let i = 0; i < 4; i++) { const t = Math.PI / 4 + (i / 4) * TAU; s.at(cyl(0.0075, 0.0075, 0.006, 6), 'steel', mx + Math.cos(t) * 0.06, 0.054, mz + Math.sin(t) * 0.06); }
    s.at(softBox(0.075, 0.07, 0.1, 0.014, 2), 'rubber', mx, -0.03, mz, 0, -a, 0); // iniş takozu
    [-0.011, 0, 0.011].forEach((o) => { const p = out(0.17, o), q = out(0.4, o * 1.1), r = out(L - 0.07, o); s.tube([[p[0], 0.05, p[1]], [q[0], 0.0365, q[1]], [r[0], 0.0365, r[1]], [out(L - 0.04, o)[0], 0.052, out(L - 0.04, o)[1]]], 0.0046, 'rubber', 10); });
    const bnd = out(0.55); s.at(softBox(0.03, 0.05, 0.085, 0.006, 1), 'rubber', bnd[0], 0.017, bnd[1], 0, -a, 0); // kablo bandı
    const p = new Part(), b = blade({ radius: 0.43, chord: 0.112, root: 0.028, dir });
    for (let i = 0; i < 3; i++) p.at(b, 'prop_glass', 0, 0, 0, 0, (i / 3) * TAU, 0);
    p.at(chamferCyl(0.033, 0.032, 0.005, 24), 'smoke', 0, 0, 0); p.at(chamferCyl(0.02, 0.024, 0.004, 6), 'steel', 0, 0.026, 0); p.at(cyl(0.007, 0.007, 0.012, 8), 'steel', 0, 0.042, 0);
    props.push({ name, at: [mx, 0.147, mz], dir, part: p });
  }
  // yan destekler (ön ve arka kolu bağlar)
  for (const x of [1, -1]) s.rod([x * 0.34, 0.014, 0.34], [x * 0.34, 0.014, -0.34], 0.007, 'black', 8);
  // gövde plakaları: altıgen/yarık hafifletmeli
  const top = new THREE.Shape(); top.moveTo(-0.105, -0.43); top.lineTo(0.105, -0.43); top.lineTo(0.14, -0.37); top.lineTo(0.14, 0.22); top.lineTo(0.1, 0.38); top.lineTo(-0.1, 0.38); top.lineTo(-0.14, 0.22); top.lineTo(-0.14, -0.37); top.closePath();
  const hex = (cx, cy, r) => { const p = new THREE.Path(); for (let i = 0; i < 6; i++) { const t = (i / 6) * TAU + Math.PI / 6; p[i ? 'lineTo' : 'moveTo'](cx + Math.cos(t) * r, cy + Math.sin(t) * r); } p.closePath(); return p; };
  [-0.27, -0.13, 0.01, 0.15].forEach((y) => { top.holes.push(hex(-0.062, y, 0.05), hex(0.062, y, 0.05)); });
  [-0.2, -0.06, 0.08].forEach((y) => top.holes.push(hex(0, y, 0.022)));
  top.holes.push(slot(0, 0.29, 0.1, 0.05));
  s.at(plate(top, 0.018, 0.003), 'carbon', 0, 0.206, 0);
  s.at(plate(rrect(0.29, 0.8, 0.05), 0.02, 0.003), 'carbon', 0, 0.056, -0.02);
  // yan paneller: uzun yarıklı
  const side = rrect(0.62, 0.092, 0.012); [-0.2, -0.07, 0.06, 0.19].forEach((x) => side.holes.push(slot(x, 0, 0.09, 0.05)));
  for (const x of [1, -1]) s.at(new THREE.ExtrudeGeometry(side, { depth: 0.008, bevelEnabled: false, curveSegments: 5 }), 'black', x * 0.13 - 0.004, 0.123, -0.06, 0, Math.PI / 2, 0);
  // elektronik yığını
  s.at(softBox(0.17, 0.014, 0.17, 0.003, 1), 'board', 0, 0.08, 0.02); s.at(softBox(0.17, 0.014, 0.17, 0.003, 1), 'board', 0, 0.125, 0.02);
  s.at(softBox(0.06, 0.012, 0.06, 0.002, 1), 'black', 0, 0.138, 0.02); s.at(softBox(0.15, 0.07, 0.2, 0.01, 2), 'black', 0, 0.115, -0.22);
  [[0.05, 0.08], [-0.05, 0.08], [0.05, -0.04]].forEach(([x, z]) => s.at(cyl(0.012, 0.012, 0.022, 12), 'copper', x, 0.143, z));
  s.at(softBox(0.05, 0.036, 0.05, 0.006, 1), 'yellow', 0.0, 0.2, -0.425); // XT60 güç soketi
  s.tube([[0.012, 0.19, -0.41], [0.02, 0.15, -0.37], [0.03, 0.11, -0.3]], 0.011, 'red', 10); s.tube([[-0.012, 0.19, -0.41], [-0.02, 0.15, -0.37], [-0.03, 0.11, -0.3]], 0.011, 'rubber', 10);
  // ayaklar ve cıvatalar
  [[0.108, -0.36], [0.118, -0.1], [0.118, 0.19], [0.085, 0.34]].forEach(([x, z]) => [x, -x].forEach((q) => { s.at(cyl(0.0125, 0.0125, 0.15, 6), 'teal', q, 0.12, z); s.at(chamferCyl(0.0165, 0.009, 0.003, 14), 'steel', q, 0.212, z); s.at(cyl(0.007, 0.007, 0.002, 6), 'black', q, 0.217, z); }));
  // kamera: yan levhalar, kafes, eğik gövde, çok halkalı lens
  const cage = new THREE.Shape(); cage.moveTo(-0.1, -0.07); cage.lineTo(0.07, -0.07); cage.quadraticCurveTo(0.16, -0.02, 0.13, 0.05); cage.quadraticCurveTo(0.09, 0.11, 0.0, 0.1); cage.lineTo(-0.1, 0.09); cage.closePath(); cage.holes.push(slot(0.035, 0.01, 0.075, 0.075));
  for (const x of [1, -1]) s.at(new THREE.ExtrudeGeometry(cage, { depth: 0.014, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 1, curveSegments: 8 }), 'black', x * 0.105 + (x > 0 ? 0 : -0.014) + 0.007, 0.12, 0.4, 0, -Math.PI / 2, 0);
  s.rod([-0.11, 0.045, 0.45], [0.11, 0.045, 0.45], 0.011, 'black', 10); s.rod([-0.11, 0.205, 0.41], [0.11, 0.205, 0.41], 0.011, 'black', 10);
  const cam = new THREE.Matrix4().compose(V(0, 0.125, 0.44), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.4, 0, 0)), V(1, 1, 1));
  const on = (g, m, z, rx = Math.PI / 2, y = 0) => s.add(g, m, cam.clone().multiply(new THREE.Matrix4().makeTranslation(0, y, z)).multiply(new THREE.Matrix4().makeRotationX(rx)));
  on(softBox(0.17, 0.15, 0.13, 0.022, 3), 'black', 0, 0);
  on(chamferCyl(0.068, 0.03, 0.006, 40), 'rubber', 0.075); on(chamferCyl(0.06, 0.028, 0.004, 40), 'silver', 0.098); on(chamferCyl(0.055, 0.02, 0.003, 40), 'black', 0.112);
  on(new THREE.SphereGeometry(0.047, 32, 10, 0, TAU, 0, Math.PI / 2).scale(1, 0.42, 1), 'lens_glass', 0.119);
  // aksiyon kamerası yuvası
  [-0.036, -0.012, 0.012, 0.036].forEach((x) => { const t = new THREE.Shape(); t.moveTo(-0.035, 0); t.lineTo(0.035, 0); t.lineTo(0.03, 0.05); t.absarc(0, 0.055, 0.03, 0, Math.PI, false); t.closePath(); s.at(new THREE.ExtrudeGeometry(t, { depth: 0.012, bevelEnabled: false, curveSegments: 10 }), 'black', x - 0.006, 0.206, 0.28, 0, Math.PI / 2, 0); });
  s.rod([-0.06, 0.262, 0.28], [0.06, 0.262, 0.28], 0.009, 'steel', 12); s.at(softBox(0.12, 0.012, 0.09, 0.004, 1), 'black', 0, 0.211, 0.28);
  // antenler
  s.at(softBox(0.17, 0.05, 0.05, 0.012, 2), 'rubber', 0, 0.215, -0.37);
  for (const x of [1, -1]) { s.rod([x * 0.05, 0.22, -0.38], [x * 0.085, 0.36, -0.44], 0.0085, 'rubber', 8); const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(x * 0.035, 0.14, -0.06).normalize()); s.add(chamferCyl(0.036, 0.085, 0.01, 24), 'rubber', new THREE.Matrix4().compose(V(x * 0.095, 0.4, -0.457), q, V(1, 1, 1))); }
  await save('models/fpv.glb', s, props, {
    carbon: { color: 0xb4b4ba, rough: 0.46, metal: 0.15, map: 18 }, black: { color: 0x17171a, rough: 0.45, metal: 0.25 }, rubber: { color: 0x141416, rough: 0.85 }, silver: { color: 0xc9ccd0, rough: 0.26, metal: 0.95 },
    steel: { color: 0x9da0a6, rough: 0.3, metal: 1 }, teal: { color: 0x1fa3b8, rough: 0.32, metal: 0.6 }, copper: { color: 0xa9683a, rough: 0.4, metal: 0.8 }, board: { color: 0x14202c, rough: 0.6 }, yellow: { color: 0xd9a514, rough: 0.55 }, red: { color: 0x9c1c14, rough: 0.6 },
    smoke: { color: 0x4a4c4d, rough: 0.35 }, prop_glass: { color: 0x26292b, rough: 0.3, alpha: 0.7 }, lens_glass: { color: 0x101a30, rough: 0.05, metal: 0.9 },
  });
}

// ============================== AVATA 360 ============================================
{
  const s = new Part(), props = [], CX = 0.5, CZ = 0.3, R = 0.272;
  const shell = (X, y, Z) => {
    const x = Math.abs(X);
    // gövde: arkaya alçalan uzun kutu
    const top = 0.15 - 0.05 * Math.max(0, -Z / 0.42) ** 2;
    let d = sdBox(x, y - (top - 0.075) / 2, Z + 0.02, 0.128 - 0.022 * Math.max(0, -Z / 0.42) ** 2, (top + 0.075) / 2, 0.41, 0.05);
    // ön yanaklar (sensörlerin olduğu yer)
    d = smin(d, sdBox(x - 0.14, y + 0.022, Z - 0.335, 0.075, 0.062, 0.055, 0.035), 0.06);
    // kanal halkaları: dışa kıvrılan yuvarlak dudak + ince etek
    for (const c of [CZ, -CZ]) {
      const r = Math.hypot(x - CX, Z - c);
      const wall = sdSeg2(r, y, R + 0.02, -0.058, R + 0.022, 0.045, 0.02), lip = Math.hypot((r - R - 0.02) / 1.15, y - 0.05) - 0.023;
      d = smin(d, smin(wall, lip, 0.03), c > 0 ? 0.075 : 0.065);
    }
    // halkaların içi daima boş kalsın
    for (const c of [CZ, -CZ]) d = smax(d, R - Math.hypot(x - CX, Z - c), 0.022);
    // kamera kutusunun yuvası
    d = smax(d, -sdBox(x, y + 0.02, Z - 0.42, 0.106, 0.155, 0.135, 0.045), 0.012);
    return d;
  };
  s.add(polygonize(shell, [-0.84, -0.13, -0.66], [0.84, 0.2, 0.66], 0.0175), 'shell');
  // kamera kutusu: gövdeden öne ve aşağı taşar
  const pod = (x, y, z) => { let d = sdBox(x, y + 0.028, z - 0.4, 0.097, 0.158, 0.105, 0.05); d = smax(d, -(Math.hypot(x, y + 0.045, z - 0.53) - 0.093), 0.02); d = smax(d, -sdBox(x, y - 0.062, z - 0.505, 0.04, 0.012, 0.02, 0.006), 0.004); return d; };
  s.add(polygonize(pod, [-0.13, -0.22, 0.26], [0.13, 0.16, 0.54], 0.0135), 'pod');
  const front = (g, m, z, y = -0.045, x = 0) => s.at(g, m, x, y, z, Math.PI / 2, 0, 0);
  front(chamferCyl(0.082, 0.05, 0.006, 48), 'metal', 0.478); front(chamferCyl(0.075, 0.04, 0.004, 48), 'pod', 0.49);
  front(new THREE.SphereGeometry(0.066, 40, 14, 0, TAU, 0, Math.PI / 2).scale(1, 0.5, 1), 'lens_glass', 0.507);
  s.at(softBox(0.11, 0.006, 0.012, 0.002, 1), 'metal', 0, 0.108, 0.488); s.at(softBox(0.1, 0.005, 0.01, 0.002, 1), 'metal', 0, -0.165, 0.492);
  for (const x of [1, -1]) { // ön görüş sensörleri ve havalandırma
    s.at(softBox(0.062, 0.042, 0.02, 0.008, 2), 'pod', x * 0.158, 0.003, 0.386); s.at(chamferCyl(0.022, 0.02, 0.004, 28), 'pod', x * 0.158, -0.05, 0.387, Math.PI / 2, 0, 0); s.at(new THREE.SphereGeometry(0.0145, 18, 12), 'lens_glass', x * 0.158, -0.05, 0.392); s.at(cyl(0.0085, 0.0085, 0.012, 14), 'pod', x * 0.213, 0.012, 0.366, Math.PI / 2, 0, 0);
    for (let i = 0; i < 4; i++) s.at(softBox(0.008, 0.034, 0.022, 0.003, 1), 'pod', x * (0.118 - i * 0.003), 0.055, -0.1 - i * 0.045);
  }
  // üst: güç düğmesi ve dört doluluk ışığı
  s.at(chamferCyl(0.017, 0.006, 0.002, 24), 'metal', 0, 0.1475, -0.1, -0.06, 0, 0); [-0.03, -0.01, 0.01, 0.03].forEach((x) => s.at(cyl(0.0035, 0.0035, 0.004, 8), 'led_top', x, 0.1405, -0.15, -0.08, 0, 0));
  // kıç: batarya kapağı, kavrama yarıkları, durum ışıkları
  s.at(softBox(0.15, 0.13, 0.03, 0.014, 2), 'pod', 0, 0.012, -0.425); [-0.03, 0, 0.03].forEach((y) => s.at(softBox(0.1, 0.008, 0.008, 0.002, 1), 'metal', 0, y + 0.02, -0.442));
  [-0.03, -0.01, 0.01, 0.03].forEach((x) => s.at(softBox(0.01, 0.006, 0.006, 0.002, 1), 'led', x, -0.03, -0.441));
  for (const [name, x, z, dir] of CORNERS) {
    const cx = x * CX, cz = z * CZ;
    // alt kafes: üç kol ve motor yuvası
    for (let i = 0; i < 3; i++) { const t = (i / 3) * TAU + (z > 0 ? 0.5 : -0.5) * x, ex = Math.cos(t), ez = Math.sin(t); s.at(softBox(R - 0.02, 0.022, 0.026, 0.007, 2), 'frame', cx + ex * (R + 0.03) * 0.5, -0.052, cz + ez * (R + 0.03) * 0.5, 0, -t, 0); }
    s.at(chamferCyl(0.07, 0.03, 0.008, 36), 'frame', cx, -0.05, cz); s.at(chamferCyl(0.058, 0.045, 0.005, 36), 'pod', cx, -0.018, cz); s.at(chamferCyl(0.0592, 0.006, 0.002, 36), 'copper', cx, -0.026, cz);
    s.at(softBox(0.03, 0.035, 0.05, 0.01, 2), 'pod', cx + x * (R + 0.006), -0.075, cz); // iniş ayağı
    const p = new Part(), b = blade({ radius: 0.258, chord: 0.155, root: 0.035, dir, twist: [0.62, 0.24], sweep: 0.32, thick: 0.032, shape: 0.6, N: 12 });
    for (let i = 0; i < 3; i++) p.at(b, 'prop', 0, 0, 0, 0, (i / 3) * TAU, 0);
    p.at(chamferCyl(0.056, 0.036, 0.008, 36), 'pod', 0, 0.004, 0);
    for (const q of [1, -1]) { p.at(cyl(0.013, 0.013, 0.004, 16), 'frame', q * 0.026, 0.0225, 0); p.at(new THREE.TorusGeometry(0.0145, 0.0028, 6, 20).rotateX(Math.PI / 2), 'copper', q * 0.026, 0.023, 0); }
    props.push({ name, at: [cx, 0.026, cz], dir, part: p });
  }
  await save('models/avata.glb', s, props, {
    led_top: { color: 0x0a2a14, rough: 0.4, glow: [0.1, 0.75, 0.3] }, shell: { color: 0x7b7c7a, rough: 0.52 }, pod: { color: 0x121214, rough: 0.32, metal: 0.1 }, frame: { color: 0x2a2b2c, rough: 0.6 }, metal: { color: 0x54575a, rough: 0.28, metal: 0.9 }, copper: { color: 0xd07a2a, rough: 0.35, metal: 0.85 },
    prop: { color: 0x141517, rough: 0.42 }, lens_glass: { color: 0x0c3b30, rough: 0.04, metal: 0.9 }, led: { color: 0x300604, rough: 0.4, glow: [0.9, 0.1, 0.06] },
  });
}
