// ==========================================================================
// HAVAKARE — droneProps.js
//
// dji_mini_3_pro.glb ships as 8 merged meshes with NO animation and NO
// separate propeller nodes: the 4 propellers (blades + spinner/hub caps)
// are loose triangles fused into the big "waike" / "jinshu" / "black-paint"
// meshes. To make the propellers spin without touching the file, this module
// splits those triangles out at load time:
//
//   1-2. Which triangle belongs to which rotor is precomputed offline
//      (tools/bake-props.mjs -> propTable.js).
//   3. For every rotor a pivot Group (named PROP_xx, positioned exactly on the
//      hub axis) gets one child Mesh per source mesh. Those child meshes
//      SHARE the original vertex buffers and only carry their own index
//      buffer, so no vertex data is duplicated. The source mesh keeps only
//      the remaining (static) triangles.
//
// Visually nothing changes at rest — every triangle still renders exactly
// where it was — the pivots just get rotation.y advanced every frame.
//
// The hub coordinates below were measured from this exact GLB (model space,
// before droneModel.js normalizes it). If the model is ever swapped, they
// have to be re-measured and tools/bake-props.mjs re-run.
// ==========================================================================

import * as THREE from 'three';
import propTable from './propTable.js';

// Rotor hubs in the GLB's own space. dir = spin direction (+1 = counter-
// clockwise seen from above). Diagonal rotors share a direction, like a
// real quadcopter.
export const PROP_HUBS_MINI3 = [
  { name: 'FL', x: -0.1216, y: 0.0237, z: 0.0387, dir: -1 },
  { name: 'FR', x: 0.1206, y: 0.0237, z: 0.0387, dir: 1 },
  { name: 'RL', x: -0.0871, y: 0.0509, z: -0.1222, dir: 1 },
  { name: 'RR', x: 0.0861, y: 0.0509, z: -0.1222, dir: -1 },
];

// Radians per second. Fast enough to read as a spinning rotor, slow enough
// not to alias into a "backwards" wagon-wheel at 60 fps.
export const PROP_SPIN_RAD_PER_SEC = 38;
// Kanat sayısına göre hız (rad/sn): 2 = Mini 3 Pro, 3 = FPV (en hızlısı), 4 = Avata 360 (sakin).
const SPIN_BY_BLADES = { 2: PROP_SPIN_RAD_PER_SEC, 3: 42, 4: 22 };

export function isPropPivot(node) {
  return node && node.userData && node.userData.isPropPivot === true;
}

/**
 * Splits the propeller triangles of `root` (the freshly loaded glTF scene)
 * into spinning pivot groups. Mutates `root`. Returns the pivots.
 */
export function splitPropellers(root, hubs = PROP_HUBS_MINI3) {
  root.updateMatrixWorld(true);
  const rootInv = new THREE.Matrix4().copy(root.matrixWorld).invert();

  const pivots = hubs.map((h) => {
    const g = new THREE.Group();
    g.name = 'PROP_' + h.name;
    g.position.set(h.x, h.y, h.z);
    g.userData.isPropPivot = true;
    g.userData.propDir = h.dir;
    return g;
  });

  const sources = [];
  root.traverse((o) => { if (o.isMesh && propTable[o.material.name]) sources.push(o); });

  const v = new THREE.Vector3();

  for (const mesh of sources) {
    const geo = mesh.geometry;
    const pos = geo.attributes.position;
    const n = pos.count;
    const index = geo.index.array;
    const toRoot = new THREE.Matrix4().multiplyMatrices(rootInv, mesh.matrixWorld);

    // Tablo: [sahip, üçgen sayısı, ...] — hangi üçgen hangi pervanenin (bkz. tools/bake-props.mjs)
    const runs = propTable[mesh.material.name];
    const buckets = hubs.map(() => []);
    const rest = [];
    for (let i = 0, at = 0; i < runs.length; i += 2) {
      const dst = runs[i] ? buckets[runs[i] - 1] : rest;
      const end = at + runs[i + 1] * 3;
      for (; at < end; at++) dst.push(index[at]);
    }
    if (buckets.every((b) => b.length === 0)) continue;

    const IndexArray = n > 65535 ? Uint32Array : Uint16Array;

    buckets.forEach((tris, h) => {
      if (!tris.length) return;
      const g = new THREE.BufferGeometry();
      for (const name of Object.keys(geo.attributes)) g.setAttribute(name, geo.attributes[name]);
      g.setIndex(new THREE.BufferAttribute(new IndexArray(tris), 1));

      // Tight bounds from just the vertices this rotor uses (in attribute
      // space, same as computeBoundingBox) — the default would cover the
      // whole shared buffer.
      const box = new THREE.Box3();
      for (let i = 0; i < tris.length; i++) {
        box.expandByPoint(v.set(pos.getX(tris[i]), pos.getY(tris[i]), pos.getZ(tris[i])));
      }
      g.boundingBox = box;
      g.boundingSphere = box.getBoundingSphere(new THREE.Sphere());

      const child = new THREE.Mesh(g, mesh.material);
      child.name = mesh.name + '_prop_' + hubs[h].name;
      child.castShadow = mesh.castShadow;
      child.receiveShadow = mesh.receiveShadow;
      // child local = T(-hub) * (mesh -> root), so it lands at the same
      // root-space place it had before while the pivot sits on the hub axis.
      const local = new THREE.Matrix4()
        .makeTranslation(-hubs[h].x, -hubs[h].y, -hubs[h].z)
        .multiply(toRoot);
      local.decompose(child.position, child.quaternion, child.scale);
      pivots[h].add(child);
    });

    // Original mesh keeps only the static triangles. Its bounding volumes
    // (whole buffer) stay as they were, so overall model bounds don't move.
    if (!geo.boundingBox) geo.computeBoundingBox();
    if (!geo.boundingSphere) geo.computeBoundingSphere();
    geo.setIndex(new THREE.BufferAttribute(new IndexArray(rest), 1));
  }

  pivots.forEach((p) => { if (p.children.length) root.add(p); });
  return pivots;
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
 * GLB'nin içinde hazır pervane animasyonu varsa (dji_mavic_3.glb -> "SpinProps",
 * Prop_FL/FR/RL/RR düğümleri) onu AnimationMixer ile oynatır. Hız, Mini 3 Pro
 * pervaneleriyle aynı olacak şekilde PROP_SPIN_RAD_PER_SEC'e göre ölçeklenir.
 * Hedef düğümler isPropPivot ile işaretlenir; böylece holdPropsAtRest kamera
 * ölçümlerinde bunları duruş pozunda tutar.
 */
export function createClipPropAnimator(root, clips, clipRevolutionSec = 0.5) {
  const mixer = new THREE.AnimationMixer(root);
  clips.forEach((clip) => {
    clip.tracks.forEach((t) => {
      const node = root.getObjectByName(t.name.split('.')[0]);
      if (node) node.userData.isPropPivot = true;
    });
    const action = mixer.clipAction(clip);
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.play();
  });
  // Klip 0.5 sn'de tam tur atıyor (2π / 0.5 rad/s); Mini 3 Pro hızına eşitle.
  mixer.timeScale = PROP_SPIN_RAD_PER_SEC / ((Math.PI * 2) / clipRevolutionSec);

  let last = performance.now();
  return function animateProps() {
    const now = performance.now();
    const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
    last = now;
    mixer.update(dt);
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
  if (saved.length) root.updateMatrixWorld(true);
  return () => {
    saved.forEach(([n, y]) => { n.rotation.y = y; });
    if (saved.length) root.updateMatrixWorld(true);
  };
}
