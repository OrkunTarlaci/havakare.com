// ==========================================================================
// HAVAKARE — droneProps.js
// Pervaneler. Modellerde her pervane kendi hub ekseninde ayrı bir düğümdür (tools/ altındaki
// araçlar böyle üretir): extras → isPropPivot, propDir (yön), propBlades (kanat sayısı).
// Motoru eğik dronlarda (Mini, Mavic) pivotun üstündeki düğüm eksenin eğimini taşır.
//
// Hareket bulanıklığı: her pervaneye, kanatların arkasında sönen izi taşıyan ince bir disk
// eklenir. Disk pervaneyle döner; kanat ile iz arasında boşluk kalmaz.
// ==========================================================================

import * as THREE from 'three';

// Radians per second. Fast enough to read as a spinning rotor, slow enough
// not to alias into a "backwards" wagon-wheel at 60 fps.
export const PROP_SPIN_RAD_PER_SEC = 38;
// Kanat sayısına göre hız (rad/sn): 2 = Mini 3 Pro, 3 = FPV (en hızlısı), 4 = Avata 360 (sakin).
const SPIN_BY_BLADES = { 2: PROP_SPIN_RAD_PER_SEC, 3: 42, 4: 22 };

export function isPropPivot(node) {
  return node && node.userData && node.userData.isPropPivot === true;
}

const SMEAR = 128; // iz dokusunun kenarı (px)
const smearCache = new Map();

/** Kanat izi: dönüşün gerisine doğru sönen saydamlık. Kanat sayısı ve yön başına tek doku. */
function smearTexture(blades, dir) {
  const key = blades * dir;
  if (smearCache.has(key)) return smearCache.get(key);
  const px = new Uint8Array(SMEAR * SMEAR * 4);
  const pitch = (Math.PI * 2) / blades;
  for (let i = 0; i < SMEAR * SMEAR; i++) {
    const x = ((i % SMEAR) + 0.5) / SMEAR * 2 - 1;
    const z = (Math.floor(i / SMEAR) + 0.5) / SMEAR * 2 - 1;
    const r = Math.hypot(x, z);
    // Kanadın gerisinde kalan açı, 0 (kanat) → 1 (bir sonraki kanat).
    const behind = (((-dir * Math.atan2(x, z)) % pitch) + pitch) % pitch / pitch;
    const edge = Math.min(1, Math.max(0, (1 - r) * 16)) * Math.min(1, Math.max(0, (r - 0.13) * 8));
    const lead = Math.min(1, (1 - behind) * 14); // öndeki kanada yumuşak bağlanır
    const trail = 0.1 + 0.42 * (1 - behind) ** 2.2 * lead;
    const tip = blades === 2 ? Math.min(1, Math.max(0, (r - 0.9) * 20)) : 0; // DJI pervanelerinin turuncu ucu
    px.set([58 + 138 * tip, 60 + 60 * tip, 63 + 7 * tip, 255 * edge * trail * (1.12 - 0.4 * r) * (1 - 0.4 * tip)], i * 4);
  }
  const t = new THREE.DataTexture(px, SMEAR, SMEAR);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  smearCache.set(key, t);
  return t;
}

/** Pervanenin yarıçapını, kanat düzlemini ve kanat açısını geometriden okuyup iz diskini kurar. */
function addSmear(pivot) {
  const { propDir, propBlades = 2 } = pivot.userData;
  const pts = [];
  const v = new THREE.Vector3();
  pivot.children.forEach((m) => {
    if (!m.isMesh) return;
    m.updateMatrix();
    const pos = m.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m.matrix);
      pts.push(v.x, v.y, v.z);
    }
  });
  let radius = 0;
  for (let i = 0; i < pts.length; i += 3) radius = Math.max(radius, Math.hypot(pts[i], pts[i + 2]));
  let c = 0, s = 0, y = 0, n = 0;
  for (let i = 0; i < pts.length; i += 3) {
    const r = Math.hypot(pts[i], pts[i + 2]) / radius;
    if (r < 0.5 || r > 0.9) continue;
    const a = Math.atan2(pts[i], pts[i + 2]) * propBlades;
    c += Math.cos(a); s += Math.sin(a); y += pts[i + 1]; n++;
  }
  if (!n) return null;
  const q = new Float32Array([-1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, 1]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(q, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array([0, 2, 1, 1, 2, 3]), 1));
  const disc = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: smearTexture(propBlades, propDir), transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  disc.scale.setScalar(radius);
  disc.position.y = y / n;
  disc.rotation.y = Math.atan2(s, c) / propBlades;
  return disc;
}

/**
 * Returns a function that spins every propeller pivot found under `root`
 * (a cloned rig). Call it once per rendered frame; it measures its own
 * delta time (clamped, so a tab coming back from the background doesn't
 * produce a giant jump).
 */
export function createPropAnimator(root) {
  const pivots = [];
  root.traverse((n) => { if (isPropPivot(n)) pivots.push(n); });
  if (!pivots.length) return null;
  pivots.forEach((p) => {
    p.userData.smear = addSmear(p);
    if (p.userData.smear) p.add(p.userData.smear);
  });

  let last = performance.now();
  return function animateProps() {
    const now = performance.now();
    const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
    last = now;
    for (let i = 0; i < pivots.length; i++) {
      // Kare başına dönüş sınırlıdır: iki kanat arasının üçte birini geçerse göz pervaneyi
      // titriyor ya da geri dönüyor sanır (araba jantı etkisi).
      const { propDir, propBlades = 2 } = pivots[i].userData;
      const step = Math.min(SPIN_BY_BLADES[propBlades] * dt, (Math.PI * 2) / propBlades / 3);
      pivots[i].rotation.y += propDir * step;
    }
  };
}

/**
 * Temporarily puts all propeller pivots back to rotation 0 so bounding-box
 * measurements (camera fit, mobile layout) always see the same pose as
 * before the props started spinning. Returns a restore function.
 */
export function holdPropsAtRest(root) {
  const saved = [];
  root.traverse((n) => {
    if (isPropPivot(n)) { saved.push([n, n.rotation.y]); n.rotation.y = 0; }
  });
  // İz diski ölçüye girmesin: kare köşeleri pervaneden geniştir.
  saved.forEach(([n]) => { if (n.userData.smear) n.remove(n.userData.smear); });
  if (saved.length) root.updateMatrixWorld(true);
  return () => {
    saved.forEach(([n, y]) => { n.rotation.y = y; if (n.userData.smear) n.add(n.userData.smear); });
    if (saved.length) root.updateMatrixWorld(true);
  };
}

/** Model değişirken pervaneler kaldığı açıdan dönsün. */
export function copyPropAngles(from, to) {
  const list = (root) => { const l = []; root.traverse((n) => { if (isPropPivot(n)) l.push(n); }); return l; };
  const old = list(from);
  list(to).forEach((n, i) => { if (old[i]) n.rotation.y = old[i].rotation.y; });
}
