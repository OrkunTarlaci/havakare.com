// ==========================================================================
// HAVAKARE — glb.js
// Sitenin kendi model dosyaları için GLB okuyucu (tools/ altındaki araçların yazdığı biçim:
// meshopt sıkıştırma, nicemlenmiş köşeler, webp doku). Genel amaçlı GLTFLoader'ın yerini alır.
// ==========================================================================

import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const TYPED = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array };
const LIMIT = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 };
const ATTR = { POSITION: 'position', NORMAL: 'normal', TEXCOORD_0: 'uv', COLOR_0: 'color' };

// Eski Safari'de createImageBitmap dokuyu bozar ya da yoktur: orada <img> kullanılır.
const safari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) && parseInt((/Version\/(\d+)/.exec(navigator.userAgent) || [])[1], 10);
const useBitmap = typeof createImageBitmap === 'function' && !(safari && safari < 17);

async function decodeImage(bytes, type) {
  const blob = new Blob([bytes], { type });
  if (useBitmap) {
    try { return await createImageBitmap(blob, { colorSpaceConversion: 'none' }); } catch (_) { /* <img> ile dene */ }
  }
  const img = new Image();
  const url = URL.createObjectURL(blob);
  try {
    await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; });
    return img;
  } finally { URL.revokeObjectURL(url); }
}

/** ArrayBuffer → THREE.Group. Düğümlerin `extras` alanı userData olur. */
export async function parseGlb(buffer) {
  const head = new DataView(buffer);
  if (head.getUint32(0, true) !== 0x46546c67) throw new Error('GLB değil');
  const size = head.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, size)));
  const base = 28 + size;
  const raw = (v) => new Uint8Array(buffer, base + (v.byteOffset || 0), v.byteLength);

  const [images] = await Promise.all([
    Promise.all((json.images || []).map((i) => decodeImage(raw(json.bufferViews[i.bufferView]), i.mimeType))),
    MeshoptDecoder.ready,
  ]);

  const accessor = (i) => {
    const a = json.accessors[i];
    const view = json.bufferViews[a.bufferView];
    const m = view.extensions.EXT_meshopt_compression;
    const out = new Uint8Array(m.count * m.byteStride);
    MeshoptDecoder.decodeGltfBuffer(out, m.count, m.byteStride, raw(m), m.mode, m.filter);
    const data = new TYPED[a.componentType](out.buffer);
    return new THREE.BufferAttribute(data, data.length / a.count, Boolean(a.normalized));
  };

  const textures = new Map();
  const texture = (ref, srgb) => {
    const key = ref.index + (srgb ? 's' : '');
    if (textures.has(key)) return textures.get(key);
    const t = new THREE.Texture(images[json.textures[ref.index].source]);
    t.flipY = false;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    const tr = ref.extensions && ref.extensions.KHR_texture_transform;
    if (tr) t.repeat.fromArray(tr.scale);
    t.needsUpdate = true;
    textures.set(key, t);
    return t;
  };

  const materials = json.materials.map((d) => {
    const p = d.pbrMetallicRoughness || {};
    const m = new THREE.MeshStandardMaterial({ roughness: p.roughnessFactor ?? 1, metalness: p.metallicFactor ?? 1 });
    m.name = d.name;
    if (p.baseColorFactor) { m.color.fromArray(p.baseColorFactor); m.opacity = p.baseColorFactor[3]; }
    if (p.baseColorTexture) m.map = texture(p.baseColorTexture, true);
    if (p.metallicRoughnessTexture) m.roughnessMap = m.metalnessMap = texture(p.metallicRoughnessTexture);
    if (d.occlusionTexture) m.aoMap = texture(d.occlusionTexture);
    if (d.normalTexture) { m.normalMap = texture(d.normalTexture); m.normalScale.y = -1; } // teğetler türevden
    if (d.emissiveFactor) m.emissive.fromArray(d.emissiveFactor);
    if (d.doubleSided) m.side = THREE.DoubleSide;
    if (d.alphaMode === 'BLEND') { m.transparent = true; m.depthWrite = false; }
    return m;
  });

  const meshes = json.meshes.map(({ primitives: [p] }) => {
    const g = new THREE.BufferGeometry();
    for (const k of Object.keys(p.attributes)) g.setAttribute(ATTR[k], accessor(p.attributes[k]));
    g.setIndex(accessor(p.indices));
    const a = json.accessors[p.attributes.POSITION];
    const unit = (v) => new THREE.Vector3().fromArray(v).divideScalar(LIMIT[a.componentType]);
    g.boundingBox = new THREE.Box3(unit(a.min), unit(a.max));
    g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    const mat = materials[p.material];
    if (g.attributes.color) mat.vertexColors = true;
    return [g, mat];
  });

  const nodes = json.nodes.map((d) => {
    const o = d.mesh === undefined ? new THREE.Group() : new THREE.Mesh(...meshes[d.mesh]);
    o.name = d.name || '';
    if (d.translation) o.position.fromArray(d.translation);
    if (d.rotation) o.quaternion.fromArray(d.rotation);
    if (d.scale) o.scale.fromArray(d.scale);
    if (d.extras) Object.assign(o.userData, d.extras);
    return o;
  });
  json.nodes.forEach((d, i) => (d.children || []).forEach((c) => nodes[i].add(nodes[c])));

  const scene = new THREE.Group();
  json.scenes[json.scene || 0].nodes.forEach((i) => scene.add(nodes[i]));
  if (json.extras) Object.assign(scene.userData, json.extras);
  return scene;
}
