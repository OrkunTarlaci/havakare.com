// Sıkıştırılmamış bir GLB'yi KHR_mesh_quantization ile küçültür (şekil değişmez):
//   POSITION  float32 x3 (12 B) -> int16 normalized x3 (8 B)   [düğüm ölçeğiyle geri açılır]
//   NORMAL    float32 x3 (12 B) -> int8 normalized x3  (4 B)
//   TEXCOORD  float32 x2 (8 B)  -> uint16 normalized x2 (4 B)   [yalnızca 0..1 aralığındaysa]
// İndeksler, dokular, animasyonlar olduğu gibi kopyalanır.
// Kullanım:  node tools/quantize-glb.mjs girdi.glb cikti.glb
import fs from 'node:fs';

const [, , inPath, outPath] = process.argv;
const glb = fs.readFileSync(inPath);
const jsonLen = glb.readUInt32LE(12);
const json = JSON.parse(glb.subarray(20, 20 + jsonLen).toString('utf8'));
const bin = glb.subarray(20 + jsonLen + 8, 20 + jsonLen + 8 + glb.readUInt32LE(20 + jsonLen));
if (json.buffers.length !== 1 || (json.extensionsUsed || []).length) throw new Error('Beklenmeyen GLB yapısı');

const COMPONENTS = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
function readFloats(acc) {
  const view = json.bufferViews[acc.bufferView];
  const n = COMPONENTS[acc.type];
  const stride = view.byteStride || n * 4;
  const base = (view.byteOffset || 0) + (acc.byteOffset || 0);
  const out = new Float32Array(acc.count * n);
  for (let i = 0; i < acc.count; i++) for (let k = 0; k < n; k++) out[i * n + k] = bin.readFloatLE(base + i * stride + k * 4);
  return out;
}

const chunks = [];
let offset = 0;
const newViews = [];
function addView(buffer, extra = {}) {
  const pad = (4 - (offset % 4)) % 4;
  if (pad) { chunks.push(Buffer.alloc(pad)); offset += pad; }
  newViews.push({ buffer: 0, byteOffset: offset, byteLength: buffer.length, ...extra });
  chunks.push(buffer);
  offset += buffer.length;
  return newViews.length - 1;
}

// Hangi accessor hangi rolde? (mesh -> düğüm eşlemesi bire bir olmalı)
const meshNode = new Map();
json.nodes.forEach((node, i) => {
  if (node.mesh === undefined) return;
  if (meshNode.has(node.mesh) || node.matrix) throw new Error('Mesh birden çok düğümde / matrix var');
  meshNode.set(node.mesh, i);
});
const done = new Map(); // accessor index -> işlendi
json.meshes.forEach((mesh, mi) => {
  if (mesh.primitives.length !== 1) throw new Error('Çok parçalı mesh desteklenmiyor');
  const { attributes } = mesh.primitives[0];
  const node = json.nodes[meshNode.get(mi)];

  // POSITION -> int16 normalized, düğümün yerel orijinine göre simetrik
  const pAcc = json.accessors[attributes.POSITION];
  const p = readFloats(pAcc);
  let maxAbs = 0;
  for (const v of p) maxAbs = Math.max(maxAbs, Math.abs(v));
  const pBuf = Buffer.alloc(pAcc.count * 8);
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pAcc.count; i++) {
    for (let k = 0; k < 3; k++) {
      const q = Math.round((p[i * 3 + k] / maxAbs) * 32767);
      pBuf.writeInt16LE(q, i * 8 + k * 2);
      min[k] = Math.min(min[k], q); // glTF: normalized accessor'da min/max ham tamsayıdır
      max[k] = Math.max(max[k], q);
    }
  }
  Object.assign(pAcc, { bufferView: addView(pBuf, { byteStride: 8, target: 34962 }), byteOffset: 0, componentType: 5122, normalized: true, min, max });
  node.scale = (node.scale || [1, 1, 1]).map((s) => s * maxAbs);
  done.set(attributes.POSITION, true);

  // NORMAL -> int8 normalized
  if (attributes.NORMAL !== undefined) {
    const acc = json.accessors[attributes.NORMAL];
    const n = readFloats(acc);
    const buf = Buffer.alloc(acc.count * 4);
    for (let i = 0; i < acc.count; i++) for (let k = 0; k < 3; k++) buf.writeInt8(Math.round(Math.max(-1, Math.min(1, n[i * 3 + k])) * 127), i * 4 + k);
    Object.assign(acc, { bufferView: addView(buf, { byteStride: 4, target: 34962 }), byteOffset: 0, componentType: 5120, normalized: true });
    delete acc.min; delete acc.max;
    done.set(attributes.NORMAL, true);
  }

  // TEXCOORD_0 -> uint16 normalized (0..1 dışına çıkıyorsa dokunma)
  if (attributes.TEXCOORD_0 !== undefined) {
    const acc = json.accessors[attributes.TEXCOORD_0];
    const uv = readFloats(acc);
    if (uv.every((v) => v >= 0 && v <= 1)) {
      const buf = Buffer.alloc(acc.count * 4);
      for (let i = 0; i < uv.length; i++) buf.writeUInt16LE(Math.round(uv[i] * 65535), i * 2);
      Object.assign(acc, { bufferView: addView(buf, { byteStride: 4, target: 34962 }), byteOffset: 0, componentType: 5123, normalized: true });
      delete acc.min; delete acc.max;
      done.set(attributes.TEXCOORD_0, true);
    }
  }
});

// Kalan her şey (indeksler, animasyon, dokunulmayan UV'ler, görseller) aynen kopyalanır.
const viewMap = new Map();
function copyView(oldIndex) {
  if (!viewMap.has(oldIndex)) {
    const v = json.bufferViews[oldIndex];
    const start = v.byteOffset || 0;
    const extra = {};
    if (v.byteStride) extra.byteStride = v.byteStride;
    if (v.target) extra.target = v.target;
    viewMap.set(oldIndex, addView(Buffer.from(bin.subarray(start, start + v.byteLength)), extra));
  }
  return viewMap.get(oldIndex);
}
json.accessors.forEach((acc, i) => { if (!done.has(i) && acc.bufferView !== undefined) acc.bufferView = copyView(acc.bufferView); });
(json.images || []).forEach((img) => { if (img.bufferView !== undefined) img.bufferView = copyView(img.bufferView); });

json.bufferViews = newViews;
const padBin = (4 - (offset % 4)) % 4;
if (padBin) chunks.push(Buffer.alloc(padBin));
const binOut = Buffer.concat(chunks);
json.buffers = [{ byteLength: binOut.length }];
json.extensionsUsed = ['KHR_mesh_quantization'];
json.extensionsRequired = ['KHR_mesh_quantization'];

let jsonBuf = Buffer.from(JSON.stringify(json), 'utf8');
jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc((4 - (jsonBuf.length % 4)) % 4, 0x20)]);
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + jsonBuf.length + 8 + binOut.length, 8);
const jsonHead = Buffer.alloc(8);
jsonHead.writeUInt32LE(jsonBuf.length, 0);
jsonHead.writeUInt32LE(0x4e4f534a, 4);
const binHead = Buffer.alloc(8);
binHead.writeUInt32LE(binOut.length, 0);
binHead.writeUInt32LE(0x004e4942, 4);
fs.writeFileSync(outPath, Buffer.concat([header, jsonHead, jsonBuf, binHead, binOut]));
console.log(`${inPath}: ${glb.length} -> ${fs.statSync(outPath).size} bayt`);
