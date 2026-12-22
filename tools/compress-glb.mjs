// Sıkıştırılmamış GLB'yi şeklini değiştirmeden küçültür:  node tools/compress-glb.mjs girdi.glb cikti.glb
import fs from 'node:fs';
import { writeGlb } from './lib/glb-write.mjs';
const [, , inp, out] = process.argv;
const b = fs.readFileSync(inp);
const n = b.readUInt32LE(12);
const j = JSON.parse(b.subarray(20, 20 + n));
const bin = b.subarray(28 + n);
const T = { 5123: [Uint16Array, 2], 5125: [Uint32Array, 4], 5126: [Float32Array, 4] };
const N = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
function read(i) {
  const a = j.accessors[i], v = j.bufferViews[a.bufferView], [C, s] = T[a.componentType], k = N[a.type];
  const st = v.byteStride || k * s, o = (v.byteOffset || 0) + (a.byteOffset || 0), r = new C(a.count * k);
  for (let x = 0; x < a.count; x++) for (let y = 0; y < k; y++) { const p = o + x * st + y * s; r[x * k + y] = C === Float32Array ? bin.readFloatLE(p) : s === 2 ? bin.readUInt16LE(p) : bin.readUInt32LE(p); }
  return r;
}
const nodes = j.nodes.map(({ mesh, ...rest }) => {
  if (mesh === undefined) return rest;
  const p = j.meshes[mesh].primitives[0];
  return { ...rest, mesh: { material: p.material, index: read(p.indices), position: read(p.attributes.POSITION), normal: read(p.attributes.NORMAL), uv: read(p.attributes.TEXCOORD_0) } };
});
const images = (j.images || []).map((i) => { const v = j.bufferViews[i.bufferView]; return { mimeType: i.mimeType, data: bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength) }; });
const animations = (j.animations || []).map((a) => ({ ...a, samplers: a.samplers.map((s) => ({ ...s, input: [...read(s.input)], output: [...read(s.output)] })) }));
for (const x of nodes) if (x.mesh && x.mesh.uv.some((v) => v < 0 || v > 1)) throw new Error('UV 0..1 dışında: ' + x.name);
await writeGlb(out, { nodes, roots: j.scenes[j.scene || 0].nodes, materials: j.materials, images, textures: j.textures, samplers: j.samplers, animations });
console.log(b.length, '->', fs.statSync(out).size);
