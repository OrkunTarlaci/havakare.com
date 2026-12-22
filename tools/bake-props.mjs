// Mini 3 Pro GLB'sinde pervaneler gövdeyle birleşik. Hangi üçgenin hangi pervaneye ait olduğu
// burada bir kez hesaplanır ve js/propTable.js'e yazılır (tarayıcıda ~160 ms'lik iş ortadan kalkar).
// Model dosyası değişirse yeniden çalıştır:  node tools/bake-props.mjs
import fs from 'node:fs';
import * as THREE from '../vendor/three/three.module.min.js';
import { MeshoptDecoder } from '../vendor/three/addons/libs/meshopt_decoder.module.js';

const HUBS = [[-0.1216, 0.0387], [0.1206, 0.0387], [-0.0871, -0.1222], [0.0861, -0.1222]];
const MATERIALS = new Set(['waike', 'jinshu', 'black-paint']);
const PROP_RADIUS = 0.055, HUB_RADIUS = 0.02, BLADE_MAX_TRIS = 150;

await MeshoptDecoder.ready;
const b = fs.readFileSync('models/dji_mini_3_pro.glb');
const n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n);
const views = j.bufferViews.map((v) => { const e = v.extensions?.EXT_meshopt_compression; if (!e) return null; const o = new Uint8Array(e.count * e.byteStride); MeshoptDecoder.decodeGltfBuffer(o, e.count, e.byteStride, bin.subarray(e.byteOffset || 0, (e.byteOffset || 0) + e.byteLength), e.mode, e.filter); return o; });
const table = {};
for (const node of j.nodes) {
  const prim = j.meshes[node.mesh].primitives[0], name = j.materials[prim.material].name;
  if (!MATERIALS.has(name)) continue;
  const pa = j.accessors[prim.attributes.POSITION], ia = j.accessors[prim.indices];
  const raw = new Int16Array(views[pa.bufferView].buffer, pa.byteOffset || 0), idx = new Uint16Array(views[ia.bufferView].buffer, ia.byteOffset || 0, ia.count);
  const m = new THREE.Matrix4().compose(new THREE.Vector3(...(node.translation || [0, 0, 0])), new THREE.Quaternion(...(node.rotation || [0, 0, 0, 1])), new THREE.Vector3(...(node.scale || [1, 1, 1])));
  const pts = [], rep = [], weld = new Map();
  for (let i = 0; i < pa.count; i++) { const p = [raw[i * 4], raw[i * 4 + 1], raw[i * 4 + 2]], k = p.join(); if (!weld.has(k)) weld.set(k, i); rep.push(weld.get(k)); pts.push(new THREE.Vector3(...p).divideScalar(32767).applyMatrix4(m)); }
  const parent = pts.map((_, i) => i), find = (x) => { while (parent[x] !== x) x = parent[x] = parent[parent[x]]; return x; };
  for (let t = 0; t < idx.length; t += 3) { const r = find(rep[idx[t]]); parent[find(rep[idx[t + 1]])] = r; parent[find(rep[idx[t + 2]])] = find(r); }
  const pieces = new Map();
  for (let t = 0; t < idx.length; t += 3) { const r = find(rep[idx[t]]); if (!pieces.has(r)) pieces.set(r, { tris: 0, box: new THREE.Box3() }); const p = pieces.get(r); p.tris++; for (let k = 0; k < 3; k++) p.box.expandByPoint(pts[idx[t + k]]); }
  const c = new THREE.Vector3();
  for (const p of pieces.values()) { p.box.getCenter(c); const d = HUBS.map(([x, z]) => Math.hypot(c.x - x, c.z - z)), h = d.indexOf(Math.min(...d)); p.owner = d[h] < PROP_RADIUS && (d[h] < HUB_RADIUS || p.tris < BLADE_MAX_TRIS) ? h + 1 : 0; }
  const runs = []; let cur = -1;
  for (let t = 0; t < idx.length; t += 3) { const o = pieces.get(find(rep[idx[t]])).owner; if (o === cur) runs[runs.length - 1]++; else { runs.push(o, 1); cur = o; } }
  table[name] = runs;
}
fs.writeFileSync('js/propTable.js', `// Üretilmiştir (tools/bake-props.mjs). Malzeme → [sahip, üçgen sayısı, ...]; sahip 0 = gövde, 1-4 = FL FR RL RR.\nexport default ${JSON.stringify(table).replace(/"([a-z]+)":/g, '$1:').replace(/"/g, "'")};\n`);
console.log(Object.entries(table).map(([k, v]) => k + ' ' + v.length / 2 + ' parça'), fs.statSync('js/propTable.js').size, 'bayt');
