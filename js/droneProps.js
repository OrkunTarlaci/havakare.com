// ==========================================================================
// HAVAKARE — droneProps.js
// Pervaneler. Modellerde her pervane kendi hub ekseninde ayrı bir düğümdür (tools/ altındaki
// araçlar böyle üretir): extras → isPropPivot, propDir (yön), propBlades (kanat sayısı).
// Motoru eğik dronlarda (Mini, Mavic) pivotun üstündeki düğüm eksenin eğimini taşır.
// ==========================================================================

// Radians per second. Fast enough to read as a spinning rotor, slow enough
// not to alias into a "backwards" wagon-wheel at 60 fps.
export const PROP_SPIN_RAD_PER_SEC = 38;
// Kanat sayısına göre hız (rad/sn): 2 = Mini 3 Pro, 3 = FPV (en hızlısı), 4 = Avata 360 (sakin).
const SPIN_BY_BLADES = { 2: PROP_SPIN_RAD_PER_SEC, 3: 42, 4: 22 };

export function isPropPivot(node) {
  return node && node.userData && node.userData.isPropPivot === true;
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

/** Model değişirken pervaneler kaldığı açıdan dönsün. */
export function copyPropAngles(from, to) {
  const list = (root) => { const l = []; root.traverse((n) => { if (isPropPivot(n)) l.push(n); }); return l; };
  const old = list(from);
  list(to).forEach((n, i) => { if (old[i]) n.rotation.y = old[i].rotation.y; });
}
