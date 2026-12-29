// Sahne tanımından sıkıştırılmış GLB yazar: KHR_mesh_quantization + EXT_meshopt_compression.
import fs from 'node:fs';
import { encodeVertices, encodeTriangles } from './meshopt-encode.mjs';
import { MeshoptDecoder } from '../../vendor/three/addons/libs/meshopt_decoder.module.js';

/** Üçgenleri köşe önbelleği dostu sıraya dizer, köşeleri ilk kullanım sırasına alır. */
export function optimizeOrder(index, count) {
  const adj = Array.from({ length: count }, () => []);
  const tris = index.length / 3;
  for (let t = 0; t < tris; t++) for (let k = 0; k < 3; k++) adj[index[t * 3 + k]].push(t);
  const done = new Uint8Array(tris);
  const out = [];
  const recent = [];
  let scan = 0;
  for (let n = 0; n < tris; n++) {
    let best = -1, bestScore = -1;
    for (let r = recent.length - 1; r >= 0 && r >= recent.length - 16; r--) {
      for (const t of adj[recent[r]]) if (!done[t]) {
        let s = 0;
        for (let k = 0; k < 3; k++) { const p = recent.lastIndexOf(index[t * 3 + k]); if (p >= 0) s += 1 + (p - recent.length + 17) / 16; }
        if (s > bestScore) { bestScore = s; best = t; }
      }
    }
    if (best < 0) { while (done[scan]) scan++; best = scan; }
    done[best] = 1;
    for (let k = 0; k < 3; k++) {
      const v = index[best * 3 + k];
      out.push(v);
      const p = recent.indexOf(v); if (p >= 0) recent.splice(p, 1);
      recent.push(v); if (recent.length > 16) recent.shift();
    }
  }
  const remap = new Int32Array(count).fill(-1);
  const order = [];
  const idx = out.map((v) => { if (remap[v] < 0) { remap[v] = order.length; order.push(v); } return remap[v]; });
  return { index: idx, order };
}

const align = (b) => { const r = new Uint8Array((b.length + 3) & ~3); r.set(b); return r; };

/**
 * nodes: [{ name, translation?, rotation?, extras?, children?, mesh? }]
 * mesh: { material, position:Float32Array, normal, uv?, color?(0..1 tek kanal AO), index }
 */
export async function writeGlb(file, { nodes, roots, materials, images = [], textures = [], samplers, animations, extra = {}, keepOrder = false, bits = 14, coarse = false }) {
  await MeshoptDecoder.ready;
  const chunks = [];
  let off = 0, fallback = 0;
  const views = [], accessors = [], meshes = [];
  const push = (b) => { const p = align(b); const at = off; chunks.push(p); off += p.length; return at; };
  const vview = (raw, count, stride) => {
    const enc = encodeVertices(raw, count, stride);
    const test = new Uint8Array(count * stride);
    MeshoptDecoder.decodeGltfBuffer(test, count, stride, enc, 'ATTRIBUTES');
    if (Buffer.compare(Buffer.from(test), Buffer.from(raw))) throw new Error('vertex codec doğrulanamadı');
    views.push({ buffer: 1, byteOffset: fallback, byteLength: count * stride, byteStride: stride, target: 34962,
      extensions: { EXT_meshopt_compression: { buffer: 0, byteOffset: push(enc), byteLength: enc.length, mode: 'ATTRIBUTES', byteStride: stride, count } } });
    fallback += count * stride;
    return views.length - 1;
  };
  const outNodes = nodes.map(({ mesh, ...n }) => {
    if (!mesh) return n;
    const count0 = mesh.position.length / 3;
    const { index, order } = keepOrder ? { index: [...mesh.index], order: [...Array(count0).keys()] } : optimizeOrder(mesh.index, count0);
    const count = order.length;
    let m = 0;
    for (const v of mesh.position) m = Math.max(m, Math.abs(v));
    const attributes = {};
    const step = 2 ** (16 - bits), half = 2 ** (bits - 1) - 1;
    const pos = new Int16Array(count * 4), mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    order.forEach((v, i) => { for (let k = 0; k < 3; k++) { const q = Math.round((mesh.position[v * 3 + k] / m) * half) * step; pos[i * 4 + k] = q; mn[k] = Math.min(mn[k], q); mx[k] = Math.max(mx[k], q); } });
    accessors.push({ bufferView: vview(new Uint8Array(pos.buffer), count, 8), componentType: 5122, normalized: true, count, type: 'VEC3', min: mn, max: mx });
    attributes.POSITION = accessors.length - 1;
    const nor = new Int8Array(count * 4);
    order.forEach((v, i) => { for (let k = 0; k < 3; k++) nor[i * 4 + k] = Math.round(Math.max(-1, Math.min(1, mesh.normal[v * 3 + k])) * (coarse ? 15 : 127)) * (coarse ? 8 : 1); });
    accessors.push({ bufferView: vview(new Uint8Array(nor.buffer), count, 4), componentType: 5120, normalized: true, count, type: 'VEC3' });
    attributes.NORMAL = accessors.length - 1;
    if (mesh.uv) {
      const uv = new Uint16Array(count * 2);
      order.forEach((v, i) => { for (let k = 0; k < 2; k++) uv[i * 2 + k] = Math.round(Math.max(0, Math.min(1, mesh.uv[v * 2 + k])) * (coarse ? 2047 : 65535)) * (coarse ? 32 : 1); });
      accessors.push({ bufferView: vview(new Uint8Array(uv.buffer), count, 4), componentType: 5123, normalized: true, count, type: 'VEC2' });
      attributes.TEXCOORD_0 = accessors.length - 1;
    }
    if (mesh.color) {
      const c = new Uint8Array(count * 4);
      order.forEach((v, i) => { const q = coarse ? Math.round(mesh.color[v] * 31) * 8 : Math.round(mesh.color[v] * 255); c.set([q, q, q, mesh.alpha ? Math.round(mesh.alpha[v] * 255) : 255], i * 4); });
      accessors.push({ bufferView: vview(c, count, 4), componentType: 5121, normalized: true, count, type: 'VEC4' });
      attributes.COLOR_0 = accessors.length - 1;
    }
    const enc = encodeTriangles(index);
    const test = new Uint16Array(index.length);
    MeshoptDecoder.decodeGltfBuffer(new Uint8Array(test.buffer), index.length, 2, enc, 'TRIANGLES');
    for (let i = 0; i < index.length; i += 3) {
      const a = [index[i], index[i + 1], index[i + 2]], b = [test[i], test[i + 1], test[i + 2]];
      if (![0, 1, 2].some((r) => a[0] === b[r] && a[1] === b[(r + 1) % 3] && a[2] === b[(r + 2) % 3])) throw new Error('index codec doğrulanamadı @' + i);
    }
    if (count > 65535) throw new Error('65535 köşe sınırı');
    views.push({ buffer: 1, byteOffset: fallback, byteLength: index.length * 2, target: 34963,
      extensions: { EXT_meshopt_compression: { buffer: 0, byteOffset: push(enc), byteLength: enc.length, mode: 'TRIANGLES', byteStride: 2, count: index.length } } });
    fallback += (index.length * 2 + 3) & ~3;
    accessors.push({ bufferView: views.length - 1, componentType: 5123, count: index.length, type: 'SCALAR' });
    meshes.push({ primitives: [{ attributes, indices: accessors.length - 1, material: mesh.material }] });
    return { ...n, mesh: meshes.length - 1, scale: (n.scale || [1, 1, 1]).map((s) => (s * m * 32767) / (half * step)) };
  });
  const outImages = images.map((b) => { views.push({ buffer: 0, byteOffset: push(b.data), byteLength: b.data.length }); return { mimeType: b.mimeType, bufferView: views.length - 1 }; });
  const outAnims = (animations || []).map((a) => ({ name: a.name, channels: a.channels, samplers: a.samplers.map((s) => {
    const f = (arr, type, n) => { const b = new Uint8Array(new Float32Array(arr).buffer); views.push({ buffer: 0, byteOffset: push(b), byteLength: b.length }); accessors.push({ bufferView: views.length - 1, componentType: 5126, count: arr.length / n, type, ...(n === 1 ? { min: [Math.min(...arr)], max: [Math.max(...arr)] } : {}) }); return accessors.length - 1; };
    return { interpolation: s.interpolation, input: f(s.input, 'SCALAR', 1), output: f(s.output, 'VEC4', 4) };
  }) }));
  const ext = ['EXT_meshopt_compression', 'KHR_mesh_quantization'];
  const json = { asset: { version: '2.0', generator: 'havakare tools' }, extensionsUsed: ext, extensionsRequired: ext, scene: 0,
    scenes: [{ nodes: roots || outNodes.map((_, i) => i) }], nodes: outNodes, meshes, materials, accessors, bufferViews: views,
    buffers: [{ byteLength: off }, { byteLength: fallback, extensions: { EXT_meshopt_compression: { fallback: true } } }], ...extra };
  if (outImages.length) Object.assign(json, { images: outImages, textures, samplers });
  if (outAnims.length) json.animations = outAnims;
  let jb = Buffer.from(JSON.stringify(json)); jb = Buffer.concat([jb, Buffer.alloc((4 - (jb.length % 4)) % 4, 32)]);
  const u32 = (...n) => { const b = Buffer.alloc(n.length * 4); n.forEach((v, i) => b.writeUInt32LE(v, i * 4)); return b; };
  fs.writeFileSync(file, Buffer.concat([u32(0x46546c67, 2, 28 + jb.length + off), u32(jb.length, 0x4e4f534a), jb, u32(off, 0x004e4942), ...chunks.map((c) => Buffer.from(c))]));
}
