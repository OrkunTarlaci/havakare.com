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
function blade({ radius, chord, root, dir, twist = [0.5, 0.14], sweep = 0.45, thick = 0.05, shape = 0.75, N = 14, M = 8, paddle = false }) {
  const pos = [], idx = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), r = root + t * (radius - root);
    const c = paddle // uca doğru genişleyen, köşeli biten kanat
      ? chord * (0.5 + 0.5 * Math.sin((Math.min(1, t / 0.66) * Math.PI) / 2)) * Math.sqrt(Math.max(1e-3, 1 - Math.max(0, (t - 0.66) / 0.34) ** 2.6))
      : chord * Math.sin(Math.PI * (0.13 + 0.77 * t)) ** shape * Math.sqrt(Math.max(4e-4, 1 - t ** 9));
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

/** Kuadrik hata ölçütüyle (Garland-Heckbert) üçgen azaltır; köşeler yüzeye geri oturtulur. */
function simplify(geo, f, target) {
  const P = [...geo.attributes.position.array], T = [...geo.index.array], nv = P.length / 3, nt = T.length / 3;
  const Q = Array.from({ length: nv }, () => new Float64Array(10)), tri = Array.from({ length: nv }, () => new Set()), alive = new Uint8Array(nt).fill(1), ver = new Int32Array(nv);
  const pt = (i) => V(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
  const normal = (a, b, c) => b.clone().sub(a).cross(c.clone().sub(a));
  for (let t = 0; t < nt; t++) {
    const v = [T[t * 3], T[t * 3 + 1], T[t * 3 + 2]], a = pt(v[0]), n = normal(a, pt(v[1]), pt(v[2])), area = n.length() / 2; n.normalize();
    const w = -n.dot(a), k = [n.x, n.y, n.z, w], q = []; for (let i = 0; i < 4; i++) for (let j = i; j < 4; j++) q.push(k[i] * k[j] * area);
    v.forEach((x) => { tri[x].add(t); q.forEach((e, i) => { Q[x][i] += e; }); });
  }
  const err = (q, p) => { const [x, y, z] = [p.x, p.y, p.z]; return q[0] * x * x + 2 * q[1] * x * y + 2 * q[2] * x * z + 2 * q[3] * x + q[4] * y * y + 2 * q[5] * y * z + 2 * q[6] * y + q[7] * z * z + 2 * q[8] * z + q[9]; };
  const heap = []; const less = (a, b) => heap[a][0] < heap[b][0], swap = (a, b) => { [heap[a], heap[b]] = [heap[b], heap[a]]; };
  const push = (e) => { heap.push(e); let i = heap.length - 1; while (i && less(i, (i - 1) >> 1)) { swap(i, (i - 1) >> 1); i = (i - 1) >> 1; } };
  const pop = () => { const top = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && less(c, m)) m = c; if (m === i) break; swap(i, m); i = m; } } return top; };
  const edge = (a, b) => { const q = Q[a].map((e, i) => e + Q[b][i]), A = pt(a), B = pt(b), M = A.clone().add(B).multiplyScalar(0.5), c = [M, A, B].map((p) => [err(q, p), p]).sort((x, y) => x[0] - y[0])[0]; push([c[0] + A.distanceToSquared(B) * 1e-7, a, b, ver[a], ver[b], c[1]]); };
  const ring = (a) => { const s = new Set(); tri[a].forEach((t) => { for (let k = 0; k < 3; k++) if (T[t * 3 + k] !== a) s.add(T[t * 3 + k]); }); return s; };
  for (let a = 0; a < nv; a++) ring(a).forEach((b) => { if (a < b) edge(a, b); });
  let left = nt;
  while (left > target && heap.length) {
    const [, a, b, va, vb, p] = pop();
    if (ver[a] !== va || ver[b] !== vb) continue;
    const ra = ring(a), rb = ring(b); let shared = 0; ra.forEach((x) => { if (rb.has(x)) shared++; });
    if (shared !== 2) continue;
    let flip = false;
    for (const [v, o] of [[a, b], [b, a]]) for (const t of tri[v]) { const c = [0, 1, 2].map((k) => T[t * 3 + k]); if (c.includes(o)) continue; const n0 = normal(...c.map(pt)), n1 = normal(...c.map((x) => (x === v ? p : pt(x)))); if (n0.dot(n1) < 0.3 * n0.length() * n1.length()) flip = true; }
    if (flip) continue;
    P[a * 3] = p.x; P[a * 3 + 1] = p.y; P[a * 3 + 2] = p.z; Q[b].forEach((e, i) => { Q[a][i] += e; });
    for (const t of [...tri[b]]) { const c = [T[t * 3], T[t * 3 + 1], T[t * 3 + 2]]; if (c.includes(a)) { alive[t] = 0; left--; c.forEach((x) => tri[x].delete(t)); } else { for (let k = 0; k < 3; k++) if (c[k] === b) T[t * 3 + k] = a; tri[a].add(t); } }
    tri[b].clear(); ver[b] = -1; ver[a]++;
    ring(a).forEach((x) => edge(a, x));
  }
  const map = new Map(), pos = [], nor = [], idx = [], e = 0.003;
  for (let t = 0; t < nt; t++) if (alive[t]) for (let k = 0; k < 3; k++) { const v = T[t * 3 + k]; if (!map.has(v)) { map.set(v, pos.length / 3); const q = [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]]; pos.push(...q); const g = [0, 1, 2].map((a) => { const u = [...q], w = [...q]; u[a] += e; w[a] -= e; return f(...u) - f(...w); }), l = Math.hypot(...g) || 1; nor.push(...g.map((x) => x / l)); } idx.push(map.get(v)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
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
  // Voksel gölgesinin pütürünü komşu ortalamasıyla yumuşat
  for (let pass = 0; g.smooth && pass < 5; pass++) {
    const sum = [...col], n = col.map(() => 1);
    for (let i = 0; i < tri.length; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { const u = tri[i + a], v = tri[i + b]; sum[u] += col[v]; n[u]++; sum[v] += col[u]; n[v]++; }
    sum.forEach((q, i) => { col[i] = q / n[i]; });
  }
  return { position: pos, normal: nor, uv: uvBox ? uv : undefined, color: col, index: tri };
}

/** Dönüş izi: her kanadın arkasında, geriye doğru saydamlaşan yelpaze (hareket bulanıklığı). */
function trail({ blades, radius, inner, y, span, strength }, dir) {
  const A = 9, B = 6, g = { position: [], normal: [], color: [], alpha: [], index: [] };
  for (let k = 0; k < blades; k++) for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
    const u = i / A, v = j / B, t = -(k / blades) * TAU + dir * u * span * (TAU / blades), r = inner + (radius - inner) * v; // dönüşün gerisi: +dir (Z'ye doğru)
    g.position.push(Math.cos(t) * r, y, Math.sin(t) * r); g.normal.push(0, 1, 0); g.color.push(1);
    g.alpha.push(strength * (0.38 + 0.62 * (1 - u) ** 1.3) * (0.6 + 0.4 * v) * [1, 1, 1, 1, 1, 0.8, 0][j]);
    if (i < A && j < B) { const q = k * (A + 1) * (B + 1) + i * (B + 1) + j; g.index.push(q, q + 1, q + B + 1, q + 1, q + B + 2, q + B + 1); }
  }
  return g;
}

async function save(file, statics, props, mats, decals = []) {
  const names = Object.keys(mats);
  const flat = (part) => [...part.byMat].map(([mat, list]) => ({ mat, position: Float32Array.from(list.flatMap((g) => [...g.attributes.position.array])), normal: Float32Array.from(list.flatMap((g) => [...g.attributes.normal.array])) }));
  const groups = flat(statics);
  groups.forEach((g) => { g.smooth = mats[g.mat].smooth; });
  bakeAO(groups, 1);
  const image = names.map((n) => (mats[n].map ? './carbon.webp' : mats[n].image)).find(Boolean); // dron başına tek doku
  const nodes = groups.map((g) => ({ name: g.mat, mesh: { material: names.indexOf(g.mat), ...weld(g, mats[g.mat].map ? [-1, -1, 2] : null) } }));
  const roots = nodes.map((_, i) => i);
  let verts = nodes.reduce((a, n) => a + n.mesh.position.length / 3, 0);
  props.forEach(({ name, at, dir, part, blur }) => {
    const children = flat(part).map((g) => { nodes.push({ name: 'prop_' + g.mat, mesh: { material: names.indexOf(g.mat), ...weld(g) } }); verts += nodes.at(-1).mesh.position.length / 3; return nodes.length - 1; });
    nodes.push({ name: 'prop_blur_optic', mesh: { material: names.indexOf('prop_blur_optic'), ...trail(blur, dir) } }); children.push(nodes.length - 1);
    nodes.push({ name: 'PROP_' + name, translation: at, extras: { isPropPivot: true, propDir: dir, propBlades: blur.blades }, children });
    roots.push(nodes.length - 1);
  });
  // Baskılar: tek dokunun parçalarını taşıyan dörtgenler
  if (decals.length) {
    const g = { position: [], normal: [], uv: [], index: [] };
    decals.forEach(({ center, right, up, w, uv: [u0, v0, u1, v1] }, k) => {
      const h = (w * (v1 - v0)) / (u1 - u0) / 4, n = V(...right).cross(V(...up)).normalize(); // h: yarı yükseklik, doku 2:1
      [[-1, -1, u0, v1], [1, -1, u1, v1], [1, 1, u1, v0], [-1, 1, u0, v0]].forEach(([a, b, u, v]) => {
        g.position.push(...V(...center).addScaledVector(V(...right), (a * w) / 2).addScaledVector(V(...up).normalize(), b * h).toArray()); g.normal.push(...n.toArray()); g.uv.push(u, v);
      });
      g.index.push(...[0, 1, 2, 0, 2, 3].map((i) => i + k * 4));
    });
    nodes.push({ name: 'decal_optic', mesh: { material: names.indexOf('decal_optic'), ...g } });
    roots.push(nodes.length - 1);
  }
  const materials = names.map((name) => { const m = mats[name], c = new THREE.Color(m.color); return { name, pbrMetallicRoughness: { baseColorFactor: [c.r, c.g, c.b, m.alpha ?? 1], roughnessFactor: m.rough, metallicFactor: m.metal ?? 0,
    ...(m.map ? { baseColorTexture: { index: 0, extensions: { KHR_texture_transform: { scale: [m.map, m.map] } } } } : m.image ? { baseColorTexture: { index: 0 } } : {}) },
    ...(m.alpha ? { alphaMode: 'BLEND', doubleSided: true } : {}), ...(m.glow ? { emissiveFactor: m.glow } : {}) }; });
  await writeGlb(file, { nodes, roots, materials, ...(image ? { images: [{ mimeType: 'image/webp', data: fs.readFileSync(new URL(image, import.meta.url)) }], textures: [{ sampler: 0, source: 0 }], samplers: [{ wrapS: 10497, wrapT: 10497, minFilter: 9987, magFilter: 9729 }] } : {}) });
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
    props.push({ name, at: [mx, 0.147, mz], dir, part: p, blur: { blades: 3, radius: 0.43, inner: 0.05, y: 0.004, span: 1, strength: 0.36 } });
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
    smoke: { color: 0x4a4c4d, rough: 0.35 }, prop_glass: { color: 0x26292b, rough: 0.42, alpha: 0.7 }, prop_blur_optic: { color: 0x26292b, rough: 1, alpha: 1 }, lens_glass: { color: 0x101a30, rough: 0.05, metal: 0.9 },
  });
}

// ============================== AVATA 360 ============================================
// Ölçüler ürün görsellerinden: düz geniş gövde, ince halkalar, kamerayı iki yandan saran yanaklar.
{
  const s = new Part(), props = [], CX = 0.475, CZ = 0.3, R = 0.268, TOP = 0.122;
  const shell = (X, y, Z) => {
    const x = Math.abs(X);
    // halkalar: üstü düz ince çember, alta doğru içe pahlanan etek
    let d = 1e9;
    for (const c of [CZ, -CZ]) {
      const r = Math.hypot(x - CX, Z - c) - (R + 0.024), q = Math.max(0, -y - 0.004) * 0.42;
      const a = Math.abs(r + q * 0.5) - 0.022 + q * 0.12, b = Math.abs(y + 0.008) - 0.044, e = 0.017;
      d = Math.min(d, Math.hypot(Math.max(a + e, 0), Math.max(b + e, 0)) + Math.min(Math.max(a, b) + e, 0) - e);
    }
    // iki halkanın birleştiği yerden gövdeye uzanan köprü
    d = smin(d, smax(sdSeg2(x, Z, 0.1, -0.02, CX - 0.03, 0, 0.022), Math.abs(y + 0.002) - 0.03, 0.016), 0.05);
    // gövde: arka yüzü dik, kenarları yuvarlak uzun kutu
    const w = 0.146 + 0.006 * Math.min(1, Math.max(0, (Z + 0.5) / 0.7));
    d = smin(d, sdBox(x, y - (TOP - 0.088) / 2, Z + 0.055, w, (TOP + 0.088) / 2, 0.475, 0.036), 0.055);
    // ön yanaklar: halkadan başlayıp kameranın iki yanında öne ve aşağı iner
    const low = 0.105 + 0.02 * Math.min(1, Math.max(0, (Z - 0.2) / 0.25));
    d = smin(d, sdBox(x - 0.186, y - (0.082 - low) / 2, Z - 0.335, 0.064, (0.082 + low) / 2, 0.15, 0.034), 0.075);
    d = smin(d, smax(sdSeg2(x, Z, 0.2, 0.44, CX - 0.12, 0.53, 0.035), Math.abs(y + 0.018) - 0.038, 0.02), 0.05);
    // halkaların içi daima boş
    for (const c of [CZ, -CZ]) d = smax(d, R - 0.007 - Math.hypot(x - CX, Z - c), 0.014);
    // kamera yuvası: önü açık, arkası yuvarlak kanal
    const u = Math.max(x - 0.118 + 0.05, 0), v = Math.max(0.225 + 0.05 - Z, 0);
    d = smax(d, -(Math.hypot(u, v) - 0.05), 0.014);
    return d;
  };
  s.add(simplify(polygonize(shell, [-0.82, -0.17, -0.65], [0.82, 0.16, 0.65], 0.0115), shell, 21000), 'shell');

  // kamera kutusu: köşeli kapsül; üstü geriye eğimli, alt köşeleri pahlı
  const pod = (X, y, z) => {
    const x = Math.abs(X);
    let d = sdBox(x, y + 0.01, z - 0.4, 0.1, 0.152, 0.16, 0.026);
    d = smax(d, (y - 0.13) * 0.966 + (z - 0.3) * 0.259, 0.014); // hafif eğimli tepe
    d = smax(d, (z - 0.548) * 0.951 + (y + 0.06) * 0.309, 0.014); // geriye yatık ön yüz
    d = smax(d, (x - 0.1) * 0.8 - (y + 0.088) * 0.6, 0.012); // alt köşeler
    d = smax(d, (x - 0.1) * 0.7 + (y - 0.06) * 0.71, 0.018); // üst omuzlar
    d = smax(d, -sdBox(x, y - 0.056, z - 0.522, 0.045, 0.014, 0.022, 0.004), 0.004); // ön pencere
    return d;
  };
  s.add(simplify(polygonize(pod, [-0.13, -0.2, 0.21], [0.13, 0.17, 0.59], 0.0085), pod, 4200), 'pod');
  // eğimli yüzdeki ısı kanatçıkları ve yazı
  const slope = -Math.atan2(0.259, 0.966), on = (t) => [0.13 - 0.259 * t, 0.3 + 0.966 * t]; // yüzey boyunca t (öne +)
  for (const t of [-0.022, 0.006, 0.034]) { const [y, z] = on(t); s.at(softBox(0.07, 0.012, 0.013, 0.004, 1), 'rib', 0, y, z, -slope, 0, 0); for (const x of [1, -1]) { s.at(softBox(0.03, 0.012, 0.012, 0.004, 1), 'rib', x * 0.042, y - 0.004, z + 0.008, -slope, x * -0.75, 0); } }
  for (const t of [0.072, 0.094, 0.116]) { const [y, z] = on(t); for (const x of [1, -1]) s.at(softBox(0.018, 0.008, 0.007, 0.003, 1), 'rib', x * 0.07, y - 0.008, z, -slope, 0, 0); }
  // lens: tırtıklı halka, yeşil kaplamalı kubbe
  const LY = -0.05, tilt = 0.314, front = (g, m, z) => { const k = z - 0.543; s.at(g, m, 0, LY + k * Math.sin(tilt), z + 0.002 - k * (1 - Math.cos(tilt)), Math.PI / 2 - tilt, 0, 0); };
  front(chamferCyl(0.078, 0.02, 0.005, 48), 'pod', 0.543);
  for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU; s.at(softBox(0.01, 0.004, 0.012, 0.0015, 1), 'pod', Math.cos(a) * 0.0785, LY + Math.sin(a) * 0.0785 * Math.cos(tilt), 0.545 - Math.sin(a) * 0.0785 * Math.sin(tilt), -tilt, 0, a + Math.PI / 2); }
  front(chamferCyl(0.066, 0.012, 0.003, 48), 'metal', 0.55);
  front(new THREE.SphereGeometry(0.062, 40, 14, 0, TAU, 0, Math.PI / 2).scale(1, 0.55, 1), 'lens_glass', 0.553);
  front(new THREE.TorusGeometry(0.041, 0.0016, 6, 40).rotateX(Math.PI / 2), 'metal', 0.5785);

  // Parçayı yanağın ön yüzüne, yüzeyin eğimine göre oturtur (geometrinin +Z'si dışa bakar)
  const stick = (g, mat, x, y, lift) => {
    let z = 0.62; while (shell(x, y, z) > 0 && z > 0.3) z -= 0.0005;
    const e = 0.012, n = V(shell(x + e, y, z) - shell(x - e, y, z), shell(x, y + e, z) - shell(x, y - e, z), shell(x, y, z + e) - shell(x, y, z - e)).normalize();
    s.add(g, mat, new THREE.Matrix4().compose(V(x, y, z).addScaledVector(n, lift), new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), n), V(1, 1, 1)));
  };
  for (const x of [1, -1]) {
    // yanak yüzü: siyah pencere, nokta sensör, oval görüş lensi
    stick(softBox(0.068, 0.048, 0.02, 0.0095, 3), 'seam', x * 0.182, 0.012, -0.0085); stick(softBox(0.057, 0.037, 0.02, 0.0095, 3), 'pod', x * 0.182, 0.012, -0.0068);
    stick(cyl(0.0095, 0.0095, 0.01, 18).rotateX(Math.PI / 2), 'pod', x * 0.236, 0.008, -0.0035);
    stick(chamferCyl(0.0235, 0.014, 0.004, 28).rotateX(Math.PI / 2).scale(1.2, 0.85, 1), 'pod', x * 0.192, -0.052, -0.0035);
    stick(new THREE.SphereGeometry(0.0165, 20, 12).scale(1.2, 0.85, 0.4), 'lens_glass', x * 0.192, -0.052, 0.0025);
    s.at(cyl(0.0065, 0.0065, 0.01, 12), 'pod', x * 0.176, 0.073, 0.2, 0.2, 0, x * -0.6);
    // yan batarya mandalı
    s.at(softBox(0.014, 0.07, 0.085, 0.006, 3), 'shell', x * 0.147, 0.012, -0.455); s.at(softBox(0.005, 0.05, 0.062, 0.002, 1), 'seam', x * 0.1535, 0.012, -0.455);
    s.at(cyl(0.0085, 0.0085, 0.006, 14), 'pod', x * 0.147, 0.0, -0.385, 0, 0, Math.PI / 2);
  }
  // arka yüz: güç düğmesi ve şarj ışıkları (3 dolu, 1 boş)
  s.at(softBox(0.068, 0.047, 0.004, 0.0019, 1), 'seam', 0.058, 0.03, -0.529); s.at(softBox(0.063, 0.042, 0.006, 0.0025, 2), 'shell', 0.058, 0.03, -0.5295);
  [-0.012, -0.033, -0.054, -0.075].forEach((x, i) => s.at(softBox(0.0095, 0.021, 0.004, 0.0018, 1), i < 3 ? 'led' : 'seam', x, 0.03, -0.5295));
  s.at(softBox(0.022, 0.003, 0.005, 0.0012, 1), 'led_top', 0, TOP, 0.165);

  for (const [name, x, z, dir] of CORNERS) {
    const cx = x * CX, cz = z * CZ;
    // alt kollar gövde renginde; motor yuvası kaideli
    for (const t of [0.35, 2.45, 4.55].map((a) => (x > 0 ? a : Math.PI - a) * (z > 0 ? 1 : -1))) s.at(softBox(R - 0.03, 0.02, 0.034, 0.008, 2), 'shell', cx + Math.cos(t) * (R + 0.04) * 0.5, -0.036, cz + Math.sin(t) * (R + 0.04) * 0.5, 0, -t, 0);
    s.at(chamferCyl(0.066, 0.034, 0.012, 32), 'shell', cx, -0.034, cz);
    s.at(chamferCyl(0.05, 0.03, 0.004, 32), 'pod', cx, -0.004, cz);
    s.at(softBox(0.05, 0.03, 0.03, 0.01, 2), 'shell', cx + x * (R - 0.01), -0.062, cz + z * 0.05); // iniş ayağı
    // pervane: geniş, sivri uçlu dört kanat; yüksek göbek
    const p = new Part(), b = blade({ radius: 0.257, chord: 0.138, root: 0.036, dir, twist: [0.78, 0.24], sweep: 0.5, thick: 0.026, paddle: true, N: 14 });
    for (let i = 0; i < 4; i++) p.at(b, 'prop', 0, 0, 0, 0, (i / 4) * TAU, 0);
    p.at(chamferCyl(0.051, 0.05, 0.005, 36), 'prop', 0, 0.006, 0); p.at(cyl(0.042, 0.042, 0.002, 30), 'pod', 0, 0.0315, 0);
    p.at(softBox(0.074, 0.006, 0.024, 0.0025, 1), 'rib', 0, 0.034, 0);
    for (const q of [1, -1]) p.at(chamferCyl(0.0095, 0.006, 0.002, 14), 'metal', q * 0.026, 0.037, 0);
    if (dir === 1) for (const q of [0, Math.PI]) p.at(new THREE.TorusGeometry(0.0475, 0.0034, 6, 14, 1.7).rotateX(Math.PI / 2), 'orange', 0, 0.032, 0, 0, q + 0.7, 0);
    props.push({ name, at: [cx, 0.024, cz], dir, part: p, blur: { blades: 4, radius: 0.262, inner: 0.05, y: 0.004, span: 1, strength: 0.72 } });
  }
  // baskılar: gövdedeki logo (üst yarı) ve kamera kutusundaki yazı (alt yarı)
  const [ty, tz] = on(0.082);
  const decals = [
    { center: [0, TOP + 0.0012, -0.27], right: [-1, 0, 0], up: [0, 0, 1], w: 0.135, uv: [0.17, 0, 0.83, 0.52] },
    { center: [0, ty + 0.005, tz + 0.001], right: [1, 0, 0], up: [0, 0.259, -0.966], w: 0.1, uv: [0.0, 0.62, 1, 0.92] },
  ];
  await save('models/avata.glb', s, props, {
    shell: { color: 0x4c4d4d, rough: 0.62, smooth: true }, seam: { color: 0x2b2c2c, rough: 0.6 }, pod: { color: 0x111112, rough: 0.36, metal: 0.05, smooth: true }, rib: { color: 0x0b0b0c, rough: 0.5 }, metal: { color: 0x3a3c3d, rough: 0.35, metal: 0.8 }, orange: { color: 0xd9761a, rough: 0.4, metal: 0.4 },
    prop: { color: 0x121214, rough: 0.78 }, prop_blur_optic: { color: 0x101012, rough: 1, alpha: 1 }, lens_glass: { color: 0x0d2f22, rough: 0.04, metal: 0.85 }, led: { color: 0x0a3a16, rough: 0.4, glow: [0.08, 0.62, 0.2] }, led_top: { color: 0x1c4a2c, rough: 0.5 },
    decal_optic: { color: 0xffffff, rough: 0.6, alpha: 1, image: './avata-decal.webp' },
  }, decals);
}
