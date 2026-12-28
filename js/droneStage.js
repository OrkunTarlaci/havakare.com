// ==========================================================================
// AERON — droneStage.js
//
// Replaces the old S-curve / screen-space flight-path system entirely.
// There are exactly three 3D drone stages on the whole page, and exactly
// three drone models in the whole project — one per stage, 1:1:
//
//   1. .hero-drone-stage       (inside #hero)       — dji_mini_3_pro.glb
//      "Gökyüzünden bakınca hikâye değişir." — the site's MAIN drone.
//   2. .capture-drone-stage    (inside #manifesto)   — dji_mavic_3.glb
//      "Doğru görüntüyü yakalamak başka bir iş." — drone sits left of text.
//   3. .cinematic-drone-stage  (inside #cinematic, dark section) — dji_mavic_3.glb
//      "KADRAJ BİZİM İÇİN HER ŞEY" / "Görmek değil. Doğru yerden göstermek."
//      — drone sits left of text.
//
// Nowhere else, and no other GLB is ever loaded. Each stage:
//   - gets its OWN <canvas>, scene, camera and renderer, mounted directly
//     inside its own container by normal DOM flow (no fixed full-page
//     canvas, no getBoundingClientRect chasing, no scroll-driven position).
//   - loads its assigned GLB (one of the three model URLs, see
//     droneModel.js) and clones its own rig instance from a per-URL cached
//     template — one network request per unique model URL, however many
//     stages end up using it.
//   - keeps its model's POSITION fixed at the origin forever. Position is
//     set once and never written to again.
//   - only ever animates rotation.y (yaw), using a plain time-based GSAP
//     tween (never tied to scroll progress) so it keeps turning even while
//     the user is standing still on the page. All three stages spin
//     continuously through a full 360°, forever, in one direction — no
//     S-curve, no position animation, no scroll-driven animation.
//   - pauses its render loop while its container is off-screen
//     (IntersectionObserver) and resumes from wherever the yaw currently
//     is — no jump, no reset.
//
// This is the SAME code for mobile and desktop; only the CSS sizing of
// .hero-drone-stage / .cinematic-drone-stage / .capture-drone-stage differs
// per breakpoint. There is no separate "desktop system" / "mobile system"
// any more.
//
// ONE MOBILE-ONLY EXCEPTION — "the hero drone takes over the manifesto
// spot": on mobile (see initDroneStages), stage #2 above (.capture-drone-
// stage, dji_mavic_3.glb) is never instantiated at all — no canvas, no
// model, no second drone instance. Instead, the hero drone's one-time
// intro flight (see playHeroFlightIntro / HERO_FLIGHT_MOBILE) no longer
// stops inside the hero section: it keeps flying, past the hero's own
// old resting spot, down to the exact screen position the manifesto
// stage's drone would otherwise occupy (measured live off
// .capture-drone-stage's own getBoundingClientRect, see
// getMobileHeroScreenPoints), and parks there for good. It is still the
// SAME mini3Pro rig instance the whole time — never a clone, never a
// teleport, never a model swap/crossfade — just one continuous flight
// curve that now happens to be longer. Desktop is completely unaffected:
// stage #2 is always created on desktop and dji_mavic_3.glb still renders
// there exactly as before.
// ==========================================================================

import * as THREE from 'three';
import { gsap } from './tween.js';
import { createRenderer, lightScene, warmUp } from './scene.js';
import {
  loadDroneRig,
  preloadModel,
  computeFrameBox,
  mountDebugPanel,
  MODEL_URL_MINI3,
  LITE,
  isModelCached,
  isModelLoaded,
  releaseModel,
  MODEL_URL_MAVIC3,
  MANUAL_ORIENTATION_OFFSET_Y,
  MANUAL_ORIENTATION_OFFSET_Y_MAVIC3,
} from './droneModel.js';
import { holdPropsAtRest, copyPropAngles } from './droneProps.js';
import { GL, isSlowNet } from './device.js';

const CAMERA_FOV_DEG = 32;
const FRAME_OCCUPANCY = 0.82; // drone fills ~82% of its stage's frustum at rest

const MOBILE_BREAKPOINT_QUERY = '(max-width: 767px)';

// ---------------------------------------------------------------------
// DESKTOP fit multiplier — byte-for-byte the same values/formula this
// project already shipped with. Desktop composition is NOT touched by
// this revision.
const DESKTOP_VISUAL_SCALE = {
  mini3Pro: 1.25, // hero
  manifesto: 1.6, // manifesto ("Doğru görüntüyü yakalamak başka bir iş.") — now dji_mavic_3.glb
  mavic3: 1.0, // cinematic (dark section)
};

// ---------------------------------------------------------------------
// MOBILE fit — a precise, per-model, per-axis camera fit (replaces the
// old single-multiplier-on-a-conservative-radius approach for mobile
// only; desktop is unaffected).
//
// The previous mobile fit bounded every model with one "radius" = half of
// its full 3D bounding-box diagonal. That radius is safe but wasteful for
// a drone shape: a drone is much thinner top-to-bottom than it is wide,
// so a lot of the frustum's vertical headroom was reserved for a height
// the model never actually uses, which is exactly why the drones still
// read small on a real phone despite already having a >1x mobile
// multiplier.
//
// Here we fit height and width independently:
//   halfY       — the model's real half-height. This never changes as
//                 the model spins around Y, so it is an EXACT bound, not
//                 a worst-case guess.
//   halfXWorst  — the true worst-case half-width the model's silhouette
//                 ever reaches on screen during a full continuous 360°
//                 spin. Found by normalizing each GLB exactly the way
//                 buildRig() does (center + scale to NORMALIZED_SIZE),
//                 then numerically sweeping every real mesh vertex
//                 through a full rotation (0.5° steps) and recording the
//                 maximum world-space X extent reached — the actual
//                 measured worst case for this specific, irregular drone
//                 mesh, not an idealized bounding-box-corner estimate
//                 (which is a poor stand-in for a shape this irregular —
//                 arms/props don't sit at the box's corners).
// Both values are already in NORMALIZED_SIZE (1.6) units — the same space
// buildRig() normalizes every model into — so they can be used directly
// with no extra scaling.
//
// These numbers are tied to the exact geometry of the three shipped
// GLBs. They only need to be recalculated (re-run the same offline
// normalize + full-rotation sweep) if one of the three models is ever
// swapped for a different one.
const MOBILE_FIT = {
  mini3Pro: { halfY: 0.2326, halfXWorst: 0.8413 }, // dji_mini_3_pro.glb
  // manifesto stage now renders dji_mavic_3.glb, so it uses the same
  // measured figures as the mavic3 entry below (same GLB, same geometry).
  manifesto: { halfY: 0.1960, halfXWorst: 0.9194 }, // dji_mavic_3.glb
  mavic3: { halfY: 0.1960, halfXWorst: 0.9194 }, // dji_mavic_3.glb
};

// Fraction of the frustum the worst-case footprint above is allowed to
// fill. 0.98 leaves a hair of margin under an exact edge-to-edge fit.
// Because halfXWorst is a real measured worst case (not an
// approximation), this guarantees the drone — props, arms, body — never
// leaves the canvas at ANY point of its continuous spin on mobile, not
// only at the specific angles used for QA.
const MOBILE_TARGET_FILL = 0.98;
// NOT: Mini 3 Pro'nun pervaneleri artık dönüyor (bkz. droneProps.js). Dönen
// pervane diskleri duran modelden biraz daha geniş yer kaplar; yukarıdaki
// halfXWorst değerleri duran pozdan ölçüldü ve bilerek DEĞİŞTİRİLMEDİ (drone
// mobilde aynı boyutta kalsın diye). Pervane uçları belirli bir yaw açısında
// ekran kenarına hafifçe taşarsa mini3Pro.halfXWorst değerini ~1.14'e çıkar.

// Yavaş hatta (3G/2G/veri tasarrufu) diğer sahnelerin modelleri hero videosuyla yarışmasın:
// yalnızca gerçekten yaklaşınca indirilir.
function isSlowConnection() {
  return isSlowNet();
}

function isMobileViewport() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia(MOBILE_BREAKPOINT_QUERY).matches
  );
}

// ---------------------------------------------------------------------
// Per-stage tuning. `startAngleDeg` is the STATIC three-quarter product
// angle each stage holds at rest before its spin picks up from there.
//
// All three stages (hero: dji_mini_3_pro.glb, manifesto + cinematic:
// dji_mavic_3.glb) spin CONTINUOUSLY through a full 360°, forever,
// starting from this angle — never a back-and-forth yoyo, never a
// position change.
//
// These angles are deliberately different per stage: the hero shows a
// front three-quarter (nose + one side + gimbal readable), the manifesto
// stage shows the front camera/gimbal + one side + arms/props at once, and
// the cinematic stage shows a different three-quarter (a bit lower /
// opposite side) so the gimbal/underside reads differently there. All are
// authored on top of each model's own auto-detected forward correction
// (see droneModel.js), so they stay correct even if a GLB is swapped.
//
// Tune these numbers visually (?debug=1 + eyeballing each stage) if the
// angle doesn't look right for a given model.
// ---------------------------------------------------------------------
const HERO_START_ANGLE_DEG = 35; // dji_mini_3_pro.glb — front three-quarter, nose+side+gimbal readable
const MANIFESTO_START_ANGLE_DEG = 35; // dji_mavic_3.glb (manifesto stage) — front three-quarter, gimbal/arms/props readable
const CINEMATIC_START_ANGLE_DEG = -150; // dji_mavic_3.glb (dark stage) — opposite three-quarter, lower/gimbal-forward feel

// Every stage's duration is "seconds per full 360° revolution" — a slow,
// continuous, single-direction turn, never a yoyo.
const HERO_SPIN_DURATION_SEC = 28;
const MANIFESTO_SPIN_DURATION_SEC = 30;
const CINEMATIC_SPIN_DURATION_SEC = 32;

// ---------------------------------------------------------------------
// HERO INTRO FLIGHT — a one-time, position+banking entrance for the hero
// drone only. Manifesto and cinematic stages never use any of this.
//
// Architecture (see createStageScene): mount -> flightRig -> spinRig ->
// orientationGroup. flightRig.position is used ONLY by this intro flight;
// flightRig.rotation.x/z is used ONLY for the very light in-flight
// banking. spinRig.rotation.y keeps doing exactly what it always did
// (the continuous 360° yaw spin) — it is never touched by this system
// except for one static hold (the entry yaw below) and one settle-tween
// into the resting product angle, and those two things always finish
// strictly before startContinuousSpin ever starts, so nothing fights
// over the same property at the same time.
//
// MOTION MODEL — single continuous parametric curve, not three separate
// position tweens. Desktop builds a THREE.CatmullRomCurve3 through its
// existing start/wp1/wp2/final points (same visual route it always had);
// mobile builds a dedicated THREE.CubicBezierCurve3 (see
// createDesktopHeroFlightCurve / createMobileHeroFlightCurve below).
// Either way GSAP only ever animates one scalar progress value
// (flightProgress.t, 0 -> 1); every frame reads flightRig's position off
// curve.getPointAt(t) (arc-length parameterized, so motion doesn't
// silently speed up/slow down at any particular point on the curve
// itself — all deliberate acceleration/deceleration comes from the GSAP
// ease on t, not the curve geometry). This removes any waypoint seam:
// there is no frame at which velocity direction can jump, because there
// is no second tween starting where a first one ends.
//
// Banking (flightRig.rotation.x/z only — spinRig.rotation.y, the
// continuous yaw spin, is untouched by this) is likewise derived from
// the curve itself via curve.getTangentAt(t) instead of a third set of
// waypoint rotation tweens — see updateHeroFlightBanking. It fades out
// (via bankTuning.settleFrom) as the drone nears its final position, and
// the completion handler pins flightRig.rotation to exactly (0,0,0) as a
// safety net against any float drift.
//
// Points are in the same normalized scene units buildRig() uses
// (NORMALIZED_SIZE = 1.6). Desktop's are untouched from the previous
// revision (composition/on-screen route unchanged). Mobile's are a new,
// screen-geometry-specific set: entry from the upper right, cutting down
// and left, settling into the final position — see createMobileHeroFlightCurve.
//
// Tune these visually (?debug=1 + eyeballing the hero stage) — they are
// starting points, not exact required values.
const HERO_ENTRY_YAW_DEG = -50; // static yaw the drone holds while flying in
const HERO_FLIGHT_DESKTOP_DURATION_SEC = 7.5; // desktop intro length (3.0 -> 4.5: 3 sn'de uçuş fark edilmiyordu)
// Mobile intro length. Longer than before (was 2.5s, then 6.0s) because the
// route no longer ends inside the hero section — it now continues all the
// way down to the manifesto stage's screen position (see the "MOBILE
// TAKEOVER" note at the top of this file), so it needs a bit more time to
// still read as a smooth, unhurried glide rather than a rushed dash across
// two sections. Bumped 6.0 -> 7.5s together with the extended control2
// final-approach geometry below (see computeMobileHeroFlightConfig): the
// extra time isn't just "slower," it's time for the now-longer final
// stretch to actually play out at an unhurried pace instead of the drone
// sitting essentially parked while the ease finishes ticking t up to 1.
// Telefonda beyaz dron daha YAVAŞ yükselsin diye 7 -> 10.5 sn (siyah dron da ~aynı sürede iner).
const HERO_FLIGHT_MOBILE_DURATION_SEC = 10.5;

const HERO_FLIGHT_DESKTOP = {
  // Same three route points as before, byte-for-byte — only HOW they're
  // connected changed (one continuous curve instead of two chained
  // tweens). Desktop's on-screen path/composition is unchanged.
  start: { x: 2.05, y: 1.35, z: -0.5 },
  wp1: { x: 1.3, y: 0.85, z: -0.05 },
  wp2: { x: 0.55, y: 0.32, z: 0.16 },
  bank: { start: -0.08 }, // flightRig.rotation.z at t=0
  pitch: { start: 0.05 }, // flightRig.rotation.x at t=0
  startDistanceMultiplier: 1.6, // camera pulled back 60% further at flight start
  bankTuning: {
    bankGainZ: 0.09, // rotation.z response to curve tangent.x
    bankGainX: 0.05, // rotation.x response to curve tangent.z/y
    maxBank: 0.12, // radians — clamp for both axes
    bankLerp: 0.07, // smoothing factor toward target bank each frame
    cruiseLean: 0.7, // sabit hızda kalan eğim (hava direnci)
    accelLean: 0.6, // hızlanırken öne eğilme / frenlerken geri kalkma
    settleFrom: 0.88, // real-time fraction (τ) at which banking starts fading to 0
  },
  // Yaw (spinRig.rotation.y) re-orientation from HERO_ENTRY_YAW_DEG to the
  // resting product angle. Starts well before the banking settle above so
  // the turn is spread across a long, continuous stretch of the flight
  // instead of being squeezed into its last few frames — see
  // updateHeroFlightYaw / the "TAK" fix note above playHeroFlightIntro.
  yawSettle: {
    from: 0.5, // progress (0-1) at which the yaw starts easing toward its resting angle
    lerp: 0.02, // per-frame shortest-angle smoothing factor (lower = slower/heavier turn)
  },
};

const HERO_FLIGHT_MOBILE = {
  // Dedicated mobile entry: starts near the hero title (upper-right of
  // the stage, comfortably INSIDE the camera's actual frustum at flight
  // start — not just "upper-right" in the abstract — so the drone is
  // visibly present from frame one instead of parked outside the visible
  // area and only becoming visible partway through the flight), glides
  // down and slightly left through control1, then control2 pulls
  // horizontal motion in and lets the curve settle vertically into the
  // final position without ever needing to cross over the hero title. A
  // single continuous CubicBezierCurve3 (see createMobileHeroFlightCurve)
  // — NOT three independent waypoint tweens. Existing MOBILE_FIT
  // sizing/visibility and the final (0,0,0) resting position/scale are
  // untouched.
  start: { x: 0.5, y: 0.42, z: -0.22 },
  control1: { x: 0.32, y: 0.22, z: -0.1 },
  control2: { x: 0.1, y: 0.08, z: 0.05 },
  bank: { start: -0.06 }, // flightRig.rotation.z at t=0
  pitch: { start: 0.04 }, // flightRig.rotation.x at t=0
  // Modest pull-back — just enough headroom for the curve's gentle
  // lateral motion. Kept low (vs. desktop's 1.6) so the drone reads at a
  // natural, prominent size immediately at flight start rather than
  // looking distant/zoomed-out.
  // 1.8 -> 1.3: beyaz dron artık çok küçükten başlayıp aşırı büyümüyor; ~%77'den %100'e
  // yavaşça büyüyor, böylece siyah dronla neredeyse aynı boyutta kalıyor.
  startDistanceMultiplier: 1.3,
  bankTuning: {
    bankGainZ: 0.1,
    bankGainX: 0.06,
    maxBank: 0.13,
    bankLerp: 0.08,
    cruiseLean: 0.7,
    accelLean: 0.6,
    settleFrom: 0.86,
  },
  yawSettle: {
    from: 0.45,
    lerp: 0.04,
  },
};

/**
 * Shortest-angle lerp — interpolates from `current` to `target` the short
 * way around the circle (never the "long way" through +-PI), so a yaw
 * re-orientation that straddles the -PI/+PI wraparound never reads as a
 * sudden 180-360° snap to the wrong side. `alpha` is a per-frame damping
 * factor (0-1), not an absolute duration, so the turn naturally eases out
 * as `current` approaches `target`.
 */
function lerpAngle(current, target, alpha) {
  const delta = Math.atan2(Math.sin(target - current), Math.cos(target - current));
  return current + delta * alpha;
}

/**
 * Kare hızından bağımsız hale getirir: `alpha`, 60 fps'te kare başına
 * düşen oran olarak yazılmıştır; 120/144 Hz ekranda aynı gerçek-zaman
 * davranışını verecek şekilde yeniden ölçeklenir. (Önceden 144 Hz'de
 * yatış ve yaw 2.4 kat hızlı oturuyordu → "titrek / hızlı" görünüm.)
 */
function frameAlpha(alpha) {
  const f = gsap.ticker.deltaRatio(60);
  return 1 - Math.pow(1 - alpha, Math.min(f, 4));
}

/** Intro sırasında yaw açısal hızını (rad/sn) ölçer; pilot devralınca miras alır. */
function trackYawVelocity(spinRig) {
  const now = performance.now();
  const tr = spinRig.userData._yawTrack;
  if (tr && now > tr.t) {
    const v = (spinRig.rotation.y - tr.y) / ((now - tr.t) / 1000);
    spinRig.userData.yawVel = (spinRig.userData.yawVel || 0) * 0.6 + v * 0.4;
  }
  spinRig.userData._yawTrack = { y: spinRig.rotation.y, t: now };
}

function clampNum(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Converts a viewport pixel coordinate (`screenX`/`screenY`, e.g. from a
 * DOM `getBoundingClientRect()`) into a world-space X/Y on the flight
 * plane `planeZ`, for a stage's camera. Valid because every stage camera
 * is a plain axis-aligned perspective camera sitting on the +Z axis and
 * looking straight at the origin (see createStageScene) — no rotation,
 * no roll — so screen -> NDC -> world is just the FOV/aspect/distance
 * closed form below, no THREE.Camera.unproject() needed.
 *
 * `distance` is passed explicitly (rather than read off camera.position.z)
 * because the camera's actual live distance can be temporarily pulled
 * back by the hero intro flight's distanceMultiplier — callers need to
 * choose whether a given screen point should be interpreted at the
 * flight-start distance or the resting (1x) fit distance.
 */
function screenToWorldXY(container, camera, distance, screenX, screenY, planeZ) {
  const rect = container.getBoundingClientRect();
  const width = rect.width || 1;
  const height = rect.height || 1;
  const ndcX = ((screenX - rect.left) / width) * 2 - 1;
  const ndcY = -(((screenY - rect.top) / height) * 2 - 1);

  const vFovHalf = THREE.MathUtils.degToRad(camera.fov / 2);
  const distanceToPlane = distance - planeZ; // camera sits at +Z looking toward the origin
  const worldHalfHeight = distanceToPlane * Math.tan(vFovHalf);
  const worldHalfWidth = worldHalfHeight * camera.aspect;

  return { x: ndcX * worldHalfWidth, y: ndcY * worldHalfHeight, z: planeZ };
}

/**
 * Reconstructs, purely from the CURRENT DOM layout, the screen-space
 * START and END points the mobile hero flight should use — instead of
 * hardcoded pixel guesses — now that `.hero-drone-stage` is a full-hero
 * overlay (see the mobile CSS) rather than a small boxed stage:
 *
 *   START — beside "Gökyüzünden bakınca hikâye değişir.", measured off
 *   the title's real boundingClientRect, clamped so it never sits under
 *   the fixed navbar and never falls outside the stage.
 *
 *   END — NOT an arbitrary point: it's where the OLD boxed stage's
 *   center used to be (world (0,0,0) always renders at dead-center of
 *   whatever box a stage camera is looking at). That old box no longer
 *   exists in the DOM, but its geometry is fully determined by values
 *   that still do exist — `.hero-text`'s current rendered bottom edge,
 *   plus the old stage's own `margin-top: 28px` and
 *   `height: clamp(250px, 32svh, 340px)` — so it's reconstructed here
 *   rather than baked in as static numbers, and it keeps working
 *   correctly across every mobile width, not just 390px.
 */
/**
 * BEYAZ (ana) DRONE'un telefondaki YUKARI çıkış noktaları (ekran/viewport koordinatı):
 *   START — ekranın sol alt tarafı (drone tamamen görünür kalacak kadar içeride)
 *   END   — üstteki hero videosunun merkezi (canlı ölçülür)
 * Siyah drone bunun tersini yapar (yukarıdan aşağıya, bkz. createBlackCompanion).
 */
function getMobileRiseScreenPoints(container) {
  const cr = container.getBoundingClientRect();
  if (!cr.width || !cr.height) return null;
  let endX = cr.left + cr.width / 2;
  let endY = cr.top + 180;
  const vid = document.querySelector('.hero-bg-video');
  if (vid) {
    const vr = vid.getBoundingClientRect();
    if (vr.width && vr.height) { endX = vr.left + vr.width / 2; endY = vr.top + vr.height / 2; }
  }
  const startX = cr.left + cr.width * 0.34; // SOL-orta şerit: sağ-sol sallanarak yükselir, siyah dron sağdan inerken çarpışmasın
  const startY = clampNum(window.innerHeight * 0.8, endY + 80, cr.top + cr.height - 20);
  return { startX, startY, endX, endY };
}

function getMobileHeroScreenPoints(container) {
  const heroTitle = document.querySelector('.hero-title');
  const heroText = document.querySelector('.hero-text');
  const containerRect = container.getBoundingClientRect();

  if (!heroTitle || !heroText || !containerRect.width || !containerRect.height) return null;

  const titleRect = heroTitle.getBoundingClientRect();
  const heroTextRect = heroText.getBoundingClientRect();
  const navHeight =
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 64;

  // START — right of the title, first-frame visible, never under the navbar.
  // DOĞAL GİRİŞ: drone her zaman TAMAMEN ekranın içinde başlar (yarım/kesik görünmez).
  // "Işınlanma" hissi başlangıç noktasıyla değil, ani belirmeyle ilgiliydi: bunu canvas'ın
  // yumuşakça açılması ve drone'un uzaktan (küçük) başlayıp yaklaşarak büyümesi çözer.
  const startX = clampNum(
    containerRect.left + containerRect.width * 0.74,
    containerRect.left + containerRect.width * 0.55,
    containerRect.left + containerRect.width * 0.8
  );
  const startY = clampNum(
    titleRect.top + titleRect.height * 0.48,
    containerRect.top + navHeight + 20,
    containerRect.top + containerRect.height - 20
  );

  // END — MOBILE TAKEOVER. The hero drone no longer stops inside the hero
  // section at all: it keeps flying down and parks exactly where the
  // manifesto section's own drone stage (.capture-drone-stage — normally
  // dji_mavic_3.glb, but never instantiated on mobile; see
  // initDroneStages) sits on screen, so the SAME hero drone instance
  // visually takes that second drone's place. This is measured live off
  // .capture-drone-stage's own getBoundingClientRect() center — never a
  // hardcoded pixel guess — so it keeps landing in the right spot across
  // every mobile width and any future copy/layout change. Desktop is
  // untouched: this function is mobile-only, and desktop always
  // instantiates its own dji_mavic_3.glb in that stage instead.
  const captureStage = document.querySelector('.capture-drone-stage');
  let endX;
  let endY;
  if (captureStage) {
    const captureRect = captureStage.getBoundingClientRect();
    endX = captureRect.left + captureRect.width / 2;
    endY = captureRect.top + captureRect.height / 2;
  } else {
    // Fallback only — reconstructs the old in-hero resting spot so the
    // flight still lands somewhere sane if the manifesto stage element
    // isn't present for some reason (e.g. markup changed elsewhere).
    const OLD_STAGE_MARGIN_TOP = 28; // matches the previous `.hero-drone-stage { margin-top: 28px }`
    const oldBoxHeight = clampNum(window.innerHeight * 0.32, 250, 340); // matches clamp(250px, 32svh, 340px)
    const oldBoxTop = heroTextRect.bottom + OLD_STAGE_MARGIN_TOP;
    endX = containerRect.left + containerRect.width / 2;
    endY = oldBoxTop + oldBoxHeight / 2;
  }

  return { startX, startY, endX, endY };
}

// Windows'ta "animasyon efektleri" kapalıysa (veya güç tasarrufu / uzak
// masaüstü / bazı VM'lerde) tarayıcı prefers-reduced-motion: reduce bildirir
// ve intro uçuşu TAMAMEN atlanıp drone doğrudan merkezde dönmeye başlar —
// yani PC'de "drone uçmuyor". Mobilde bu ayar nadiren açık olduğu için
// sorun orada görülmez. Uçuş tek seferlik, 4-5 sn'lik yumuşak bir animasyon
// olduğundan varsayılan olarak OS ayarını yok sayıyoruz. Erişilebilirlik
// için uçuşu OS ayarına bağlamak istersen true yap.
const RESPECT_REDUCED_MOTION = false;

function prefersReducedMotion() {
  if (!RESPECT_REDUCED_MOTION) return false;
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

// ---------------------------------------------------------------------
// MOBILE HERO — bottom-only canvas/frustum extension.
//
// Root cause of the "drone's bottom half gets cut off" problem:
// `.hero-drone-stage` is a full-hero overlay on mobile (position:
// absolute; top: 0; bottom: 0 inside #hero), so its own box is exactly
// as tall as #hero happens to render. The hero drone's FINAL resting
// spot, though, is now the manifesto stage's own live screen position
// (see getMobileHeroScreenPoints / the "MOBILE TAKEOVER" note at the top
// of this file) — a screen point that is, by design, well BELOW
// `.hero-drone-stage`'s own box, since it sits inside the next section
// entirely, not inside the hero.
//
// That is a canvas *raster* problem, not a CSS overflow problem:
// `.hero-drone-stage` already has `overflow: visible`, but a WebGL
// canvas's drawable area is bounded by its own width/height (its pixel
// buffer), not by any parent's CSS overflow value — so once the drone's
// projected position falls past the bottom of that buffer, it is
// genuinely never drawn there, no matter what overflow says.
//
// Fix: on the mobile hero stage only, if the drone's actual final
// resting position would land below the container's own (symmetric)
// vertical frustum, extend ONLY the bottom bound of the frustum — via
// an asymmetric perspective projection matrix — by exactly enough world
// space to cover it (plus a small safety margin), and grow the canvas's
// own pixel buffer + DOM height to match. The top/left/right bounds
// (and therefore the drone's on-screen size at rest) are left byte-for-
// byte identical to the existing symmetric fit — this deliberately does
// NOT touch camera.fov/camera.aspect/distance (that would rescale the
// whole image and change the drone's apparent size). Every other stage,
// and desktop entirely, take the untouched `else` branch in
// fitAndResize below and are unaffected.
const HERO_MOBILE_BOTTOM_SAFETY_PX = 60;

// Hero canvas bleed — how far (as a fraction of the stage's own width /
// height) the hero canvas is drawn beyond its container on each side, so
// the drone is never sliced by a canvas edge during its entry flight.
const HERO_BLEED_X = 0.6;
const HERO_BLEED_TOP = 0.25;
const HERO_BLEED_BOTTOM = 0.1;

// Reused across calls so fitAndResize (which can run repeatedly, e.g. on
// resize/orientation-change) never allocates a fresh Box3/Vector3 set per
// call.
const _mobileBottomExtBox = new THREE.Box3();
const _mobileBottomExtCorner = new THREE.Vector3();

/**
 * Measures the rig's REAL rendered bounding box at its exact final resting
 * pose (position + zero rotation — the same pose playHeroFlightIntro's
 * onComplete settles into) and projects it through the camera exactly the
 * way the GPU will, instead of trusting a single offline-measured
 * half-height constant (MOBILE_FIT.mini3Pro.halfY). A real projected Box3
 * catches anything that constant could miss or under-measure for this
 * specific mesh (landing legs, gimbal, drooping arms, whatever) — it's a
 * direct measurement of what will actually be drawn, not an assumption.
 *
 * `flightRig`/`orientationGroup` are temporarily moved/rotated to the
 * final pose to take the measurement, then restored to their exact prior
 * values before returning — this runs synchronously inside fitAndResize,
 * strictly before the next render() call, so nothing is ever visibly
 * disturbed by the probe.
 */
function computeHeroMobileBottomExtension(container, camera, width, height, distance, flightRig, orientationGroup) {
  const points = getMobileHeroScreenPoints(container);
  if (!points) return null;

  // Same unprojection computeMobileHeroFlightConfig uses for the actual
  // flight's FINAL point (rest distance, z = 0 plane) — kept in sync by
  // construction since both read off the live container rect + camera.
  const final = screenToWorldXY(container, camera, distance, points.endX, points.endY, 0);

  // Measure the rig at its real final pose (position = final, rotation =
  // 0 — exactly what onComplete pins it to) rather than trusting it's
  // still centered at the origin.
  const savedPos = flightRig.position.clone();
  const savedRot = flightRig.rotation.clone();
  flightRig.position.copy(final);
  flightRig.rotation.set(0, 0, 0);
  flightRig.updateMatrixWorld(true);

  // Pervaneler dönerken ölçüm şişmesin: duruş pozunda ölç, sonra geri al.
  const restoreProps = holdPropsAtRest(orientationGroup);
  _mobileBottomExtBox.setFromObject(orientationGroup);
  restoreProps();
  const box = _mobileBottomExtBox;

  // A symmetric baseline projection (matches the "canvas before any
  // extension" frame) so the measured screen-space Y values are relative
  // to the same bottom edge (`height`) the deficit check below compares
  // against.
  camera.updateProjectionMatrix();
  // KESİLME DÜZELTMESİ: Ölçüm, drone'un DURDUĞU andaki kamera uzaklığında (çarpan = 1) yapılmalı.
  // Uçuş başında kamera geride (startDistanceMultiplier > 1) olduğundan, ölçüm o uzaklıkta
  // yapılırsa drone olduğundan küçük hesaplanır, canvas alttan yeterince uzatılmaz ve drone
  // durduğu yerde yatay bir çizgiyle KESİLİR. Burada kamerayı geçici olarak durma uzaklığına alıp
  // ölçümden sonra eski yerine koyuyoruz (render'dan önce, senkron — görünmez).
  const savedCamZ = camera.position.z;
  camera.position.z = distance;
  // camera.position/lookAt were already set earlier this same
  // fitAndResize call, but Vector3.project() reads camera.matrixWorldInverse,
  // which THREE only refreshes inside updateMatrixWorld() — never
  // implicitly on position/quaternion changes — so without this the
  // projection below could still use a stale matrix from the previous
  // frame.
  camera.updateMatrixWorld(true);

  // Only the box's bottom face can clip the bottom edge, so only those 4
  // corners need projecting.
  let worstScreenY = -Infinity;
  for (let xi = 0; xi < 2; xi++) {
    for (let zi = 0; zi < 2; zi++) {
      _mobileBottomExtCorner.set(xi ? box.max.x : box.min.x, box.min.y, zi ? box.max.z : box.min.z);
      _mobileBottomExtCorner.project(camera);
      const screenY = ((1 - _mobileBottomExtCorner.y) / 2) * height; // NDC [-1,1] -> pixels, 0 at top
      if (screenY > worstScreenY) worstScreenY = screenY;
    }
  }

  // Restore the probe's temporary pose immediately — nothing else has
  // rendered a frame in between.
  camera.position.z = savedCamZ;
  camera.updateMatrixWorld(true);
  flightRig.position.copy(savedPos);
  flightRig.rotation.copy(savedRot);
  flightRig.updateMatrixWorld(true);

  const overflowPx = worstScreenY - height;
  if (overflowPx <= 0) return null; // already fully inside — nothing to do

  const worldHalfHeight = distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const pxPerWorld = height / (2 * worldHalfHeight);
  const extraWorld = (overflowPx + HERO_MOBILE_BOTTOM_SAFETY_PX) / pxPerWorld;
  return { extraWorld, worldHalfHeight, pxPerWorld };
}

/**
 * Builds one independent scene/camera/renderer mounted inside `container`,
 * fit to the rig's real bounding-sphere so it fills the container nicely
 * regardless of the container's own aspect ratio.
 */
function createStageScene(container, orientationGroup, { dark = false, stageKey = null } = {}) {
  const scene = new THREE.Scene();
  scene.background = null;

  // `mount` is the ONLY object ever added to the scene. Its position is
  // set once, right here, and never touched again by anything.
  const mount = new THREE.Group();
  mount.position.set(0, 0, 0);
  scene.add(mount);

  // `flightRig` sits between the fixed mount and spinRig. It exists on
  // every stage for structural consistency, but only the hero stage's
  // intro flight (see playHeroFlightIntro) ever animates it — manifesto
  // and cinematic stages leave it at identity (0 position, 0 rotation)
  // forever, so nothing about their existing look or behavior changes.
  const flightRig = new THREE.Group();
  mount.add(flightRig);

  // `spinRig` only ever animates rotation.y. It sits between flightRig
  // and the model's own forward-axis correction group.
  const spinRig = new THREE.Group();
  spinRig.add(orientationGroup);
  // `pilotRig` sits between flightRig and spinRig. It is owned ONLY by the
  // "pilot" idle behaviour (see createPilot): small position drift +
  // tilt (roll/pitch) that makes the drone feel hand-flown. Because it is
  // a separate group, it never fights with the intro flight (flightRig)
  // or the yaw (spinRig).
  const pilotRig = new THREE.Group();
  pilotRig.add(spinRig);
  // `dodgeRig`: beyaz/siyah drone birbirine yaklaşınca yana "fake atma" ofseti (telefon).
  // Sadece createBlackCompanion yazar; uçuş (flightRig) ve pilot ile çakışmaz.
  const dodgeRig = new THREE.Group();
  dodgeRig.add(pilotRig);
  flightRig.add(dodgeRig);
  spinRig.userData.pilotRig = pilotRig;

  const camera = new THREE.PerspectiveCamera(CAMERA_FOV_DEG, 1, 0.1, 100);

  // PERFORMANS: tüm teknik ayarlar cihaz profilinden gelir (bkz. device.js — iOS / Android /
  // masaüstü ayrı). Görüntü ve hareket her cihazda aynıdır; yalnızca çizim çözünürlüğü,
  // kenar yumuşatma ve GPU tercihi cihaza göre ayarlanır. Stencil kullanılmıyor.
  const renderer = createRenderer();
  lightScene(scene, { dark });
  // Hero canvas'ı kenarlardan taşacak kadar büyük çizilir (bleed) → en çok piksel orada;
  // bu yüzden onun yoğunluk tavanı daha düşüktür.
  const dprCap = stageKey === 'mini3Pro' ? GL.heroDpr : GL.dpr;
  let qualityScale = 1; // main.js yavaş cihazı fark ederse 1'in altına çeker
  // PERFORMANS: hero/manifesto canvas'ı görünen alandan çok daha büyük çizilir (drone kenara
  // taşmasın diye). Bu yüzden toplam piksel sayısına ÜST SINIR konur: canvas büyükse çözünürlük
  // otomatik biraz düşer (drone kenarları hafif yumuşar), küçük canvas'larda hiçbir şey değişmez.
  let canvasCssW = 1;
  let canvasCssH = 1;
  const PIXEL_BUDGET = GL.budget;
  const targetPixelRatio = () => {
    const wanted = Math.min(window.devicePixelRatio || 1, dprCap);
    const budgetRatio = Math.sqrt(PIXEL_BUDGET / Math.max(1, canvasCssW * canvasCssH));
    return Math.max(0.6, Math.min(wanted, budgetRatio) * qualityScale);
  };
  renderer.setPixelRatio(targetPixelRatio());
  renderer.domElement.classList.add('drone-stage-canvas');
  container.appendChild(renderer.domElement);

  // DOKU NETLİĞİ: gövde/pervane dokuları dron dönerken eğik açıdan görünür; varsayılan
  // filtre o açılarda dokuyu bulanıklaştırır. Anizotropik filtre (8x) eğik yüzeylerde de
  // keskin tutar. Model dosyasına dokunulmaz; yalnızca GPU'nun dokuyu okuma biçimi değişir.
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 1);
  const sharpen = (root) => {
    if (maxAniso <= 1) return;
    const TEX_KEYS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap'];
    root.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
        TEX_KEYS.forEach((k) => { if (m[k] && m[k].anisotropy < maxAniso) m[k].anisotropy = maxAniso; });
      });
    });
  };
  sharpen(orientationGroup);

  // Camera distance multiplier — always 1 (normal, tight framing) except
  // during the hero stage's intro flight, which temporarily raises it
  // (pulling the camera back so the wider flight path stays inside the
  // frustum) then eases it back to exactly 1 by the time the drone
  // reaches its final position. `lastDistance` caches the last computed
  // "real" fit distance so setDistanceMultiplier can re-apply it
  // instantly, without re-running the fit math on every animation frame.
  let lastDistance = 0;
  const cameraState = { distanceMultiplier: 1 };

  function setDistanceMultiplier(multiplier) {
    cameraState.distanceMultiplier = multiplier;
    camera.position.set(0, 0, lastDistance * multiplier);
    camera.lookAt(0, 0, 0);
  }

  function fitAndResize() {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    camera.aspect = width / height;
    const vFov = THREE.MathUtils.degToRad(camera.fov);

    const mobileFit = stageKey ? MOBILE_FIT[stageKey] : null;
    let distance;

    if (mobileFit && isMobileViewport()) {
      // MOBILE — precise per-axis fit against each model's real half-height
      // and its true measured worst-case half-width across a full spin.
      // See MOBILE_FIT above for how these two numbers were derived.
      const { halfY, halfXWorst } = mobileFit;
      const fill = MOBILE_TARGET_FILL;
      const distanceForHeight = halfY / (fill * Math.tan(vFov / 2));
      const distanceForWidth = halfXWorst / (fill * Math.tan(vFov / 2) * camera.aspect);
      distance = Math.max(distanceForHeight, distanceForWidth);
    } else {
      // DESKTOP — unchanged. Fit distance computed from the rig's REAL
      // geometry (Box3), using the bounding-diagonal as a radius so the
      // fit is correct regardless of whether the container is wider or
      // taller than the model. Computed once, before any spin rotation is
      // applied. Because the model is normalized to be centered exactly
      // at this same origin (see buildRig() in droneModel.js) and every
      // stage only ever rotates around that origin, this radius safely
      // bounds the model at EVERY yaw angle it will ever pass through —
      // a full continuous 360° spin included, not just a 180° yoyo — so
      // the drone (props, arms, body) never clips outside its own canvas
      // at any point in the rotation.
      const { size } = computeFrameBox(orientationGroup);
      const radius = size.length() / 2 || 0.8;
      // Visual-size-only adjustment: multiplies how much of the frustum
      // the drone fills (bigger multiplier = camera sits closer = bigger
      // drone on screen). Does not touch radius/geometry, position, or
      // rotation.
      const desktopMultiplier = (stageKey && DESKTOP_VISUAL_SCALE[stageKey]) || 1.0;
      const occupancy = FRAME_OCCUPANCY * desktopMultiplier;
      const distanceForHeight = radius / (occupancy * Math.tan(vFov / 2));
      const hFovHalfTan = Math.tan(vFov / 2) * camera.aspect;
      const distanceForWidth = radius / (occupancy * hFovHalfTan);
      distance = Math.max(distanceForHeight, distanceForWidth);
    }

    lastDistance = distance;
    camera.position.set(0, 0, distance * cameraState.distanceMultiplier);
    camera.lookAt(0, 0, 0);

    // Mobile hero only — see computeHeroMobileBottomExtension above.
    // Every other stage/breakpoint takes the plain `else` path, byte-
    // for-byte identical to before this fix.
    const heroMobileExt =
      stageKey === 'mini3Pro' && isMobileViewport()
        ? computeHeroMobileBottomExtension(container, camera, width, height, distance, flightRig, orientationGroup)
        : null;

    // HERO CANVAS BLEED (desktop + mobile) — fixes the visible hard "cut
    // line" through the drone on its first frames.
    // Root cause: the intro flight starts the drone at the edge of (or
    // partly outside) the stage's own frustum, so the canvas border
    // sliced the drone in half with a straight vertical edge. The canvas
    // is now drawn BIGGER than its container on the left / right / top
    // (and bottom on desktop) — via an asymmetric frustum, so the
    // drone's on-screen size and resting position are byte-for-byte the
    // same — and the extra area sits outside the visible column
    // (the body already clips horizontal overflow), so the drone is
    // never cut by a canvas edge while it flies in.
    const isHero = stageKey === 'mini3Pro';
    // Manifesto (desktop only): drone is bigger and flies livelier now, so its
    // canvas gets the same kind of bleed the hero has — never cut by an edge.
    const isManifestoDesktop = stageKey === 'manifesto' && !isMobileViewport();
    const hasBleed = isHero || isManifestoDesktop;
    // NETLİK (telefon + masaüstü): taşma payı hiçbir zaman ekranın kenarlarını / sayfanın en
    // üstünü geçmez. Gövde yatay taşmayı kestiği ve hero sayfanın en üstünde olduğu için o
    // bölgeye çizilen her piksel GÖRÜNMEZDİ ama piksel bütçesini yiyordu → dron düşük
    // yoğunlukla (telefonda ~1.1x, masaüstünde %20+ boşa) çiziliyordu. Görünen alan birebir
    // aynı; bütçe artık yalnızca görünen kısma harcanıyor. Sol ve sağ ayrı hesaplanır
    // (masaüstünde hero sağ sütunda: solda yazı tarafına uzanır, sağda ekran kenarında biter).
    const mobileHero = isHero && isMobileViewport();
    let bleedL = 0;
    let bleedR = 0;
    let bleedTop = 0;
    if (hasBleed) {
      const wantX = mobileHero ? Infinity : isHero ? Math.round(width * HERO_BLEED_X) : Math.round(width * 0.4);
      const wantTop = mobileHero ? Infinity : isHero ? Math.round(height * HERO_BLEED_TOP) : Math.round(height * 0.2);
      const cr = container.getBoundingClientRect();
      const viewW = document.documentElement.clientWidth || window.innerWidth;
      bleedL = Math.max(0, Math.min(wantX, Math.round(cr.left)));
      bleedR = Math.max(0, Math.min(wantX, Math.round(viewW - cr.right)));
      bleedTop = Math.max(0, Math.min(wantTop, Math.round(cr.top + window.scrollY)));
    }
    const bleedBottom = hasBleed && !heroMobileExt ? Math.round(height * (isHero ? HERO_BLEED_BOTTOM : 0.2)) : 0;

    if (heroMobileExt || hasBleed) {
      const worldHalfHeight = distance * Math.tan(vFov / 2);
      const worldHalfWidth = worldHalfHeight * camera.aspect;
      const pxPerWorld = height / (2 * worldHalfHeight);
      const extraBottomPx = heroMobileExt ? heroMobileExt.extraWorld * pxPerWorld : 0;

      const nearScale = camera.near / distance;
      const topN = (worldHalfHeight + bleedTop / pxPerWorld) * nearScale;
      const bottomN = -(worldHalfHeight + (extraBottomPx + bleedBottom) / pxPerWorld) * nearScale;
      const leftN = -(worldHalfWidth + bleedL / pxPerWorld) * nearScale;
      const rightN = (worldHalfWidth + bleedR / pxPerWorld) * nearScale;
      camera.projectionMatrix.makePerspective(leftN, rightN, topN, bottomN, camera.near, camera.far);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

      const canvasW = width + bleedL + bleedR;
      const canvasH = height + bleedTop + extraBottomPx + bleedBottom;
      const el = renderer.domElement;
      el.style.left = `${-bleedL}px`;
      el.style.top = `${-bleedTop}px`;
      el.style.width = `${canvasW}px`;
      el.style.height = `${canvasH}px`;
      canvasCssW = canvasW; canvasCssH = canvasH;
      renderer.setPixelRatio(targetPixelRatio());
      renderer.setSize(canvasW, canvasH, false);
    } else {
      const el = renderer.domElement;
      if (el.style.height) {
        el.style.left = '';
        el.style.top = '';
        el.style.width = '';
        el.style.height = '';
      }
      camera.updateProjectionMatrix();
      canvasCssW = width; canvasCssH = height;
      renderer.setPixelRatio(targetPixelRatio());
      renderer.setSize(width, height, false);
    }
  }

  fitAndResize();

  // Ekrana çıkmadan önce GPU hazırlığı; bitene kadar tuval gizli (yarım model görünmesin).
  renderer.domElement.style.visibility = 'hidden';
  const ready = warmUp(renderer, scene, camera, mount).then(() => { renderer.domElement.style.visibility = ''; });

  // Yalnızca GERÇEK boyut değişiminde yeniden hesapla. Telefonda adres çubuğu gizlenip
  // görünürken gelen 1-2 px'lik oynamalar kamerayı/tuvali her kaydırmada yeniden kurmasın.
  let lastObsW = container.clientWidth;
  let lastObsH = container.clientHeight;
  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (Math.abs(w - lastObsW) < 1 && Math.abs(h - lastObsH) < 2) return;
    lastObsW = w;
    lastObsH = h;
    fitAndResize();
  });
  resizeObserver.observe(container);

  function render() {
    renderer.render(scene, camera);
  }

  function setQualityScale(scale) {
    if (scale === qualityScale) return;
    qualityScale = scale;
    fitAndResize();
  }

  function destroy() {
    resizeObserver.disconnect();
    renderer.dispose();
    if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
  }

  // `getRestDistance` returns the plain fit distance (multiplier-free) —
  // i.e. exactly what the camera sits at once distanceMultiplier is back
  // to 1 — so callers unprojecting a screen point that's meant to
  // describe the drone's RESTING size/position (not its intro-flight
  // pulled-back framing) always use the right depth, regardless of
  // whatever the camera's distanceMultiplier happens to be at the moment
  // they're called.
  /** Uçan modeli yenisiyle değiştirir; duruş, konum ve pervane açısı aynen sürer. */
  async function replaceModel(next, onSwap) {
    sharpen(next);
    next.visible = false;
    spinRig.add(next);
    await warmUp(renderer, scene, camera, next, render);
    const old = orientationGroup;
    copyPropAngles(old, next);
    spinRig.remove(old);
    next.visible = true;
    orientationGroup = next;
    onSwap();
  }

  function getRestDistance() {
    return lastDistance;
  }

  return { scene, flightRig, dodgeRig, spinRig, camera, container, canvas: renderer.domElement, ready, setDistanceMultiplier, getRestDistance, setQualityScale, replaceModel, render, destroy };
}

/**
 * Starts (and returns a handle to control) a slow, CONTINUOUS 360° yaw
 * spin — never reverses, never yoyos. Purely time-based (never reads
 * scroll position, never touches position), so the drone stays perfectly
 * still in place and only ever turns in place around its own (already
 * centered) origin. Uses a relative "+=" tween with linear easing and
 * infinite repeat so each lap is identical and seamless — no jump, no
 * pause, no reset — no matter how many laps have already played.
 */
function startContinuousSpin(spinRig, startAngleDeg, durationSecPerRevolution, options = {}) {
  // NOTE: the name is kept for compatibility with all call sites, but the
  // endless 360° spin is gone. The drone now behaves like it is being
  // flown by a pilot — see createPilot below.
  const { preserveCurrentAngle = false } = options;
  if (!preserveCurrentAngle) {
    spinRig.rotation.y = THREE.MathUtils.degToRad(startAngleDeg);
  }
  return createPilot(spinRig, THREE.MathUtils.degToRad(startAngleDeg));
}

// ---------------------------------------------------------------------
// PILOT — "usta bir pilot, kumandayla sakin bir ürün çekimi yapıyor" hissi.
//
// Eski sürüm sürekli sinüs dalgalarıydı (Lissajous): pürüzsüz ama fazla "mükemmel",
// makine gibi — dron hiç durmuyor, hep aynı ritimde salınıyordu. Gerçek bir drone
// böyle uçmaz. Bu sürüm bir pilotun kumanda girdilerini taklit eder:
//
//   * HEDEF NOKTALAR: Pilot arada bir dronu küçük bir alan içinde yeni bir noktaya
//     götürür, sonra orada bekletir (hover). Bazen hiç oynatmaz, sadece bekler.
//   * GERÇEK FİZİK: Hedefe sönümlü yay + ivme/hız sınırıyla gider: yavaşça hızlanır,
//     sabit hızla süzülür, frenleyip durur (çok hafif aşıp geri oturur — gerçek GPS
//     tutunması gibi). Ani sıçrama fiziksel olarak mümkün değil.
//   * YATIŞ İVMEDEN GELİR: Quadcopter hızlanmak için hareket yönüne eğilir, fren için
//     ters yöne kalkar, sabit hızda hafif eğik kalır (hava direnci). Eskiden yatış
//     hızdan türetiliyordu → fren anındaki "geri kalkma" yoktu.
//   * HOVER: GPS ile tutunan dronun mikro kayması + ara sıra küçük rüzgâr itmesi;
//     dron kendini geri toplar.
//   * YAW (dönüş): Pilot kamerayı aralıklarla çevirir: çoğu zaman küçük pan, bazen
//     ürünü göstermek için büyük bir dönüş; her biri yumuşak başlar, yumuşak biter,
//     arada durur. Yön hep izleyiciye yakın kalır.
//   * Eğilirken hafif irtifa kaybı (itki vektörü yatınca) — çok küçük, ama gerçekçi.
//   * Uçuş introsundan devir: açı VE açısal hız miras alınır → dikiş yok.
//   * Kare hızından bağımsız (dt + alt adım): 30/60/120/144 Hz'de aynı görünür.
//
// Masaüstü ve telefon AYRI ayarlıdır (aşağıdaki profiller); hareket alanları eski
// sürümle aynı tutuldu, böylece kompozisyon değişmez.
// ---------------------------------------------------------------------
const PILOT = {
  // hareket alanı (dünya birimi; drone ≈ 1.6) — eski genliklerle aynı
  rangeX: 0.10,
  rangeY: 0.05,
  rangeZ: 0.07,
  heroRangeX: 0.26, // hero'da canvas taşması var → daha geniş süzülebilir
  heroRangeY: 0.07,
  heroRangeZ: 0.08,
  // konum kumandası
  holdMin: 2.6, // sn — bir noktada bekleme (en az)
  holdMax: 6.0, // sn — (en çok)
  hoverChance: 0.3, // bekleme sonrası yer değiştirmeden beklemeye devam etme olasılığı
  posW: 1.15, // yay sertliği (rad/sn) — küçük = daha ağır, sinematik
  posZeta: 0.82, // sönüm (1'in hafif altı: frende çok az aşıp geri oturur)
  maxSpeed: 0.55, // alanın kaçı / sn (sabit süzülme hızı)
  maxAccel: 0.9, // alanın kaçı / sn² (yumuşak hızlanma)
  // yatış
  maxLean: 0.13, // rad (~7.5°) — asla agresif yatmaz
  accelLean: 0.75, // tam ivmede maxLean'in kaçı kadar yatar
  dragLean: 0.3, // sabit hızda kalan eğim
  leanRate: 5.0, // 1/sn — gövdenin yatışa tepki hızı (gecikme)
  altDip: 0.05, // yatış (rad) başına irtifa kaybı (dünya birimi)
  // hover / rüzgâr
  drift: 0.006, // GPS mikro kayma genliği
  gustMin: 9, // sn
  gustMax: 20,
  gust: 0.18, // rüzgâr itmesi (alanın kaçı / sn)
  // yaw kumandası
  yawEveryMin: 3.5, // sn — kamera dönüşleri arası
  yawEveryMax: 8.0,
  panMinDeg: 7,
  panMaxDeg: 24,
  showDeg: 115, // vitrin dönüşü açısı
  showChance: 0.28,
  firstShowSec: 7, // ilk vitrin dönüşü (hazır olduktan sonra)
  yawW: 1.0,
  yawZeta: 0.95,
  yawMaxSpeed: 0.55, // rad/sn
  yawMaxAccel: 0.7, // rad/sn²
  yawDriftDeg: 1.2,
  rampSec: 3.0, // davranışın tamamen devreye girmesi
};

// Manifesto ("Doğru görüntüyü yakalamak başka bir iş.") drone'u — masaüstü.
// Hero'dan farkı: daha hızlı, daha geniş, daha çok yatan, daha sık dönen bir pilot.
const PILOT_LIVELY = {
  rangeX: 0.24,
  rangeY: 0.10,
  rangeZ: 0.10,
  holdMin: 1.2,
  holdMax: 3.0,
  hoverChance: 0.15,
  posW: 1.9,
  posZeta: 0.78,
  maxSpeed: 0.95,
  maxAccel: 2.2,
  maxLean: 0.24,
  accelLean: 0.8,
  dragLean: 0.35,
  leanRate: 6.0,
  gust: 0.25,
  yawEveryMin: 1.8,
  yawEveryMax: 4.2,
  panMinDeg: 10,
  panMaxDeg: 34,
  showDeg: 140,
  showChance: 0.35,
  firstShowSec: 4,
  yawW: 1.6,
  yawMaxSpeed: 1.1,
  yawMaxAccel: 1.8,
};

// TELEFON hero drone'u (manifesto noktasına park eden): canlı ama telefon kadrajı dar →
// yatay/derinlik alanı küçük; hareket çoğunlukla yatış, dönüş ve hafif dikey süzülme.
const PILOT_MOBILE_HERO = {
  rangeX: 0.22,
  rangeY: 0.13,
  rangeZ: 0.05,
  holdMin: 1.4,
  holdMax: 3.2,
  hoverChance: 0.2,
  posW: 1.8,
  posZeta: 0.8,
  maxSpeed: 0.9,
  maxAccel: 2.0,
  maxLean: 0.24,
  accelLean: 0.8,
  dragLean: 0.35,
  leanRate: 5.5,
  gust: 0.22,
  yawEveryMin: 2.0,
  yawEveryMax: 4.5,
  panMinDeg: 8,
  panMaxDeg: 26,
  showDeg: 90,
  showChance: 0.3,
  firstShowSec: 3,
  yawW: 1.5,
  yawMaxSpeed: 1.0,
  yawMaxAccel: 1.6,
};

const rand = (a, b) => a + Math.random() * (b - a);

/**
 * İkinci derece "pilot girdisi" yayı: hedefe sönümlü yayla çekilir ama ivme ve hız
 * sınırlıdır → gerçek bir dronun kumandaya verdiği tepki gibi: yumuşak kalkış, sabit
 * süzülme, kontrollü fren. Dönen değer, bu adımdaki ivme (yatış hesabı için).
 */
function stepAxis(s, target, w, zeta, vmax, amax, dt) {
  let a = w * w * (target - s.p) - 2 * zeta * w * s.v;
  if (a > amax) a = amax; else if (a < -amax) a = -amax;
  s.v += a * dt;
  if (s.v > vmax) s.v = vmax; else if (s.v < -vmax) s.v = -vmax;
  s.p += s.v * dt;
  return a;
}

function createPilot(spinRig, baseYaw) {
  const pilotRig = spinRig.userData.pilotRig;
  const mobile = isMobileViewport();
  const wide = !!spinRig.userData.pilotWide && !mobile;
  const amp = mobile ? 0.4 : 1;
  const TAU = Math.PI * 2;
  const DEG = Math.PI / 180;
  const wrapPi = (a) => Math.atan2(Math.sin(a), Math.cos(a));

  const livelyDesktop = spinRig.userData.pilotProfile === 'lively' && !mobile;
  const livelyMobile = mobile && !!spinRig.userData.pilotWide;
  const cfg = livelyMobile
    ? { ...PILOT, ...PILOT_MOBILE_HERO }
    : livelyDesktop
    ? { ...PILOT, ...PILOT_LIVELY }
    : PILOT;
  const lively = livelyDesktop || livelyMobile;

  // Hareket alanı — eski sürümle aynı eşleme (kompozisyon değişmesin).
  const rx = lively ? cfg.rangeX : wide ? cfg.heroRangeX : cfg.rangeX * (mobile ? 0.45 : 1);
  const ry = lively ? cfg.rangeY : (wide ? cfg.heroRangeY : cfg.rangeY) * amp;
  const rz = lively ? cfg.rangeZ : (wide ? cfg.heroRangeZ : cfg.rangeZ) * amp;
  const R = [rx, ry, rz];

  // Eksen durumları: konum p, hız v. Pilot girdisi tamamen burada; pilotRig'e yazılır.
  const ax = [{ p: pilotRig.position.x, v: 0 }, { p: pilotRig.position.y, v: 0 }, { p: pilotRig.position.z, v: 0 }];
  const target = [0, 0, 0];
  const acc = [0, 0, 0];

  // Intro'dan miras: en yakın eşdeğer açı + açısal hız → yaw yayı oradan devam eder.
  const startYaw = baseYaw + wrapPi(spinRig.rotation.y - baseYaw);
  const yaw = { p: startYaw - baseYaw, v: THREE.MathUtils.clamp(spinRig.userData.yawVel || 0, -1.2, 1.2) };
  let yawTarget = 0;

  const st = {
    time: 0,
    ramp: 0,
    roll: pilotRig.rotation.z,
    pitch: pilotRig.rotation.x,
    nextMove: rand(0.6, 1.6),
    nextYaw: rand(1.2, 2.5),
    nextGust: rand(cfg.gustMin, cfg.gustMax),
    showDone: false,
    lastShowDir: Math.random() < 0.5 ? 1 : -1,
  };

  // GPS mikro kayması: her sahneye farklı rastgele periyot/faz (birbirine bölünmez).
  const dr = [0, 1, 2].map(() => ({ p1: rand(5.5, 9.5), p2: rand(2.3, 3.9), f1: rand(0, TAU), f2: rand(0, TAU) }));
  const drift = (i, t) =>
    cfg.drift * (Math.sin((TAU / dr[i].p1) * t + dr[i].f1) + 0.45 * Math.sin((TAU / dr[i].p2) * t + dr[i].f2));
  const yawDrift = { p: rand(6, 11), f: rand(0, TAU) };

  // Yeni hover noktası: alan içinde, mevcut yerden belirgin uzakta (küçük kıpırtı değil,
  // kararlı bir yer değiştirme). Elips içinde → köşelere sıkışmaz.
  function pickTarget() {
    for (let k = 0; k < 6; k++) {
      const ang = rand(0, TAU);
      const rad = Math.sqrt(rand(0.15, 1));
      const nx = Math.cos(ang) * rad;
      const nz = Math.sin(ang) * rad;
      const ny = rand(-1, 1);
      const dx = nx - target[0] / (rx || 1);
      const dz = nz - target[2] / (rz || 1);
      if (Math.hypot(dx, dz) > 0.55 || k === 5) {
        target[0] = nx * rx;
        target[1] = ny * ry;
        target[2] = nz * rz;
        return;
      }
    }
  }

  // Kamera dönüşü: çoğu zaman küçük pan; bazen ürünü göstermek için büyük dönüş
  // (yön her seferinde değişir); uzaklaştıysa izleyiciye geri döner.
  function pickYaw() {
    const show = cfg.showDeg * DEG;
    const wantShow = !st.showDone ? st.time >= cfg.firstShowSec : Math.random() < cfg.showChance;
    if (Math.abs(yawTarget) > show * 0.45) {
      yawTarget = rand(-1, 1) * cfg.panMinDeg * DEG; // izleyiciye geri dön
    } else if (wantShow) {
      st.showDone = true;
      st.lastShowDir = -st.lastShowDir;
      yawTarget = st.lastShowDir * rand(0.7, 1) * show;
    } else {
      const pan = rand(cfg.panMinDeg, cfg.panMaxDeg) * DEG * (Math.random() < 0.5 ? -1 : 1);
      yawTarget = THREE.MathUtils.clamp(yawTarget + pan, -show * 0.4, show * 0.4);
    }
  }

  function step(dt) {
    st.time += dt;
    st.ramp = Math.min(1, st.ramp + dt / cfg.rampSec);
    const r = st.ramp * st.ramp * (3 - 2 * st.ramp); // smoothstep fade-in
    const t = st.time;

    // --- pilot kararları ---
    st.nextMove -= dt;
    if (st.nextMove <= 0) {
      if (Math.random() >= cfg.hoverChance) pickTarget();
      st.nextMove = rand(cfg.holdMin, cfg.holdMax);
    }
    st.nextYaw -= dt;
    if (st.nextYaw <= 0) {
      pickYaw();
      st.nextYaw = rand(cfg.yawEveryMin, cfg.yawEveryMax);
    }
    st.nextGust -= dt;
    if (st.nextGust <= 0) {
      // rüzgâr itmesi: anlık küçük hız; yay (pilot) dronu kendiliğinden geri toplar
      const g = rand(0, TAU);
      ax[0].v += Math.cos(g) * cfg.gust * rx;
      ax[2].v += Math.sin(g) * cfg.gust * rz * 0.6;
      ax[1].v += rand(-0.5, 0.5) * cfg.gust * ry;
      st.nextGust = rand(cfg.gustMin, cfg.gustMax);
    }

    // --- konum: sınırlı ivme/hızlı sönümlü yay ---
    for (let i = 0; i < 3; i++) {
      acc[i] = stepAxis(ax[i], target[i] * r, cfg.posW, cfg.posZeta, cfg.maxSpeed * R[i] + 1e-6, cfg.maxAccel * R[i] + 1e-6, dt);
    }

    // --- yatış: ivme + hava direnci; gövde kısa gecikmeyle takip eder ---
    const aN = (i) => acc[i] / (cfg.maxAccel * R[i] + 1e-6); // -1..1
    const vN = (i) => ax[i].v / (cfg.maxSpeed * R[i] + 1e-6); // -1..1
    const leanX = cfg.accelLean * aN(0) + cfg.dragLean * vN(0);
    const leanZ = cfg.accelLean * aN(2) + cfg.dragLean * vN(2);
    const wob = 0.006 * Math.sin((TAU / 4.3) * t + dr[0].f2) + 0.003 * Math.sin((TAU / 1.9) * t + dr[1].f1);
    const targetRoll = THREE.MathUtils.clamp(-leanX * cfg.maxLean, -cfg.maxLean, cfg.maxLean) + wob;
    const targetPitch = THREE.MathUtils.clamp(leanZ * cfg.maxLean, -cfg.maxLean, cfg.maxLean) + wob * 0.7;
    const k = 1 - Math.exp(-cfg.leanRate * dt);
    st.roll += (targetRoll * r - st.roll) * k;
    st.pitch += (targetPitch * r - st.pitch) * k;
    pilotRig.rotation.z = st.roll;
    pilotRig.rotation.x = st.pitch;

    // eğilince itki vektörü yatar → çok hafif irtifa kaybı
    const dip = -(Math.abs(st.roll) + Math.abs(st.pitch)) * cfg.altDip;
    pilotRig.position.set(
      ax[0].p + drift(0, t) * r,
      ax[1].p + (drift(1, t) * 0.7 + dip) * r,
      ax[2].p + drift(2, t) * r
    );

    // --- yaw: pilotun kamera dönüşü + çok hafif rüzgâr titreşimi ---
    stepAxis(yaw, yawTarget * r, cfg.yawW, cfg.yawZeta, cfg.yawMaxSpeed, cfg.yawMaxAccel, dt);
    const yDrift = cfg.yawDriftDeg * DEG * Math.sin((TAU / yawDrift.p) * t + yawDrift.f) * r;
    spinRig.rotation.y = baseYaw + yaw.p + yDrift;
  }

  let paused = false;
  let last = performance.now();
  function tick() {
    const now = performance.now();
    let dt = (now - last) / 1000;
    last = now;
    if (paused) return;
    dt = Math.min(dt, 1 / 20); // sekme dönüşünde sıçrama olmasın
    const n = Math.max(1, Math.ceil(dt / (1 / 120))); // yay kararlılığı için alt-adım
    for (let i = 0; i < n; i++) step(dt / n);
  }
  gsap.ticker.add(tick);

  return {
    play() { if (paused) { paused = false; last = performance.now(); } },
    pause() { paused = true; },
    kill() { gsap.ticker.remove(tick); },
  };
}

// Depth (world Z) the START pose sits at — kept slightly forward of the
// z=0 resting plane (matching the old HERO_FLIGHT_MOBILE.start.z), purely
// for a touch of parallax/depth during the entry; the FINAL point is
// always unprojected at exactly z=0, since that's the plane the
// MOBILE_FIT resting-scale math assumes.
const MOBILE_START_PLANE_Z = -0.22;

/**
 * Builds this run's mobile hero flight config: START, two Bezier control
 * points, and FINAL, all derived from real DOM rects (see
 * getMobileHeroScreenPoints) and converted to world space via
 * screenToWorldXY — instead of the fixed, hand-picked world coordinates
 * HERO_FLIGHT_MOBILE used previously. Falls back to HERO_FLIGHT_MOBILE's
 * static points if the DOM isn't in a measurable state yet (e.g. a
 * layout still at 0×0 during an early paint).
 *
 * START is unprojected at the flight's actual start distance (camera
 * pulled back by startDistanceMultiplier), since that's what the camera
 * is really showing on the very first rendered frame. FINAL is
 * unprojected at the plain resting (1x) distance, since that's what the
 * camera returns to by the time the drone arrives — this is what keeps
 * the old final screen position AND final visual size intact even
 * though the stage container is now the whole hero, not a small box.
 */
function computeMobileHeroFlightConfig(stage) {
  const { camera, container, getRestDistance } = stage;
  const points = getMobileRiseScreenPoints(container);
  if (!points) return { ...HERO_FLIGHT_MOBILE, final: { x: 0, y: 0, z: 0 } };

  const restDistance = getRestDistance();
  const startDistance = restDistance * HERO_FLIGHT_MOBILE.startDistanceMultiplier;

  const start = screenToWorldXY(container, camera, startDistance, points.startX, points.startY, MOBILE_START_PLANE_Z);
  const final = screenToWorldXY(container, camera, restDistance, points.endX, points.endY, 0);

  // Control points are designed in screen-space (per the brief) — lean
  // left-and-down early, then pull back in and settle vertically toward
  // END — then converted to world-space individually. They don't need to
  // sit exactly on the eventual path (Bezier control points never do);
  // they only need to shape it, so a lerp-based screen-space estimate at
  // an interpolated depth is enough.
  const spanX = points.endX - points.startX;
  const spanY = points.endY - points.startY;

  // Beyaz dron sol şeritte kalarak yükselir (siyah dron sağ şeritten inerken yan yana geçerler),
  // ortaya ancak sona doğru kayar.
  const control1Screen = {
    x: points.startX,
    y: points.startY + spanY * 0.3,
  };
  // control2 shapes ONLY the flight's final approach (roughly its last
  // 25-30%, since it's the control point nearest FINAL on a cubic
  // Bezier) — control1 above is untouched, so the first ~70-75% of the
  // route still reads exactly as it did before. Previously control2 sat
  // very close to FINAL (-0.04/-0.08 of span), which starved that final
  // stretch of physical arc-length: because position is read via
  // curve.getPointAt(t) (arc-length parameterized), a short final
  // segment meant the drone had effectively finished its visible travel
  // well before t reached 1, even though the GSAP ease was still slowing
  // t down — reading as an early "TAK" park rather than a long final
  // glide. Pulling control2 further back along -span (more negative x)
  // and further above FINAL (more negative y) gives that last stretch
  // meaningfully more physical distance to cover, so the ease's natural
  // deceleration has room to play out as a real glide instead of an
  // already-arrived hover.
  const control2Screen = {
    x: points.startX + spanX * 0.4,
    y: points.endY + spanY * -0.24,
  };

  const control1Distance = THREE.MathUtils.lerp(startDistance, restDistance, 0.3);
  // Pulled back from 0.75 -> 0.6 in lockstep with control2Screen above:
  // keeps control2 a bit further from the resting camera distance too,
  // so the added final-approach length reads consistently in both
  // screen-space and depth instead of flattening out right at the end.
  const control2Distance = THREE.MathUtils.lerp(startDistance, restDistance, 0.6);
  const control1PlaneZ = THREE.MathUtils.lerp(MOBILE_START_PLANE_Z, 0, 0.3);
  const control2PlaneZ = THREE.MathUtils.lerp(MOBILE_START_PLANE_Z, 0, 0.6);

  const control1 = screenToWorldXY(
    container,
    camera,
    control1Distance,
    control1Screen.x,
    control1Screen.y,
    control1PlaneZ
  );
  const control2 = screenToWorldXY(
    container,
    camera,
    control2Distance,
    control2Screen.x,
    control2Screen.y,
    control2PlaneZ
  );

  return {
    ...HERO_FLIGHT_MOBILE,
    start,
    control1,
    control2,
    final,
  };
}

/**
 * Poses the hero stage at its intro-flight START frame right away
 * (parked, not yet animating): flightRig sits at the off-screen start
 * waypoint, spinRig holds the static entry yaw, and the camera is
 * already pulled back to its flight-start distance. This runs the
 * moment the hero stage is built, well before the shared render loop
 * or the flight timeline itself actually starts — so whenever the
 * first real frame gets rendered, it already shows the correct
 * "about to fly in" pose instead of a flash of the resting composition.
 */
/** Telefonda beyaz dronun boyutunu g (0..1 uçuş ilerlemesi) için ayarlar; kamera uzaklığını telafi eder. */
function setHeroWhiteSize(stage, g) {
  if (!isMobileViewport() || !stage.dodgeRig) return;
  const rest = stage.getRestDistance() || stage.camera.position.z || 1;
  const m = stage.camera.position.z / rest;
  const base = THREE.MathUtils.lerp(WHITE_SIZE_START, WHITE_SIZE_END, g) * m;
  stage.dodgeRig.userData.baseScale = base;
  stage.dodgeRig.scale.setScalar(base * (stage.dodgeRig.userData.passShrink || 1));
}

/**
 * TELEFON, beyaz dron: yükselirken İNSAN PİLOT gibi sağ-sol savrulma (iki irrasyonel yavaş sinüs),
 * savrulduğu yöne doğru yatış. Başta ve sonda sönümlü (zarf), böylece uçuş hedefe tam oturur.
 * Genlik başta küçük (siyah dron sağ şeritten geçerken çakışmasın), sona doğru büyür.
 * dodgeRig'e yazılır (flightRig'in eğrisiyle/banking'iyle çakışmaz).
 */
const _weaveState = { lastPx: 0, roll: 0 };
function updateHeroWeave(stage, t, timeSec, durSec) {
  const dr = stage.dodgeRig;
  if (!dr) return;
  const cam = stage.camera;
  const h = stage.container.clientHeight || 1;
  const w = stage.container.clientWidth || 1;
  const pxPerWorld = h / 2 / (cam.position.z * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)));
  const env = THREE.MathUtils.smoothstep(t, 0, 0.14) * (1 - THREE.MathUtils.smoothstep(t, 0.82, 1));
  const amp = w * (0.015 + 0.08 * THREE.MathUtils.smoothstep(t, 0.5, 0.85)); // siyah geçerken neredeyse sabit (0.015W), sonra 0.095W'ye kadar
  const px = amp * env * (0.68 * Math.sin((Math.PI * 2 / 3.6) * timeSec) + 0.32 * Math.sin((Math.PI * 2 / 2.1) * timeSec + 1.3));
  const vPx = (px - _weaveState.lastPx) * 60; // yaklaşık px/sn (roll için yeterli)
  _weaveState.lastPx = px;
  _weaveState.roll += (THREE.MathUtils.clamp(-vPx * 0.0021, -0.28, 0.28) - _weaveState.roll) * 0.1;
  dr.userData.weaveWorld = px / pxPerWorld;
  dr.position.x = dr.userData.weaveWorld + (dr.userData.sepWorld || 0);
  dr.userData.weaveRoll = _weaveState.roll;
  dr.rotation.z = _weaveState.roll + (dr.userData.sepRoll || 0);
}

function primeHeroFlightStart(stage) {
  const { flightRig, spinRig, setDistanceMultiplier } = stage;
  const mobile = isMobileViewport();

  if (prefersReducedMotion()) {
    if (mobile) {
      // Mobile's resting position is no longer always (0,0,0) — it's
      // wherever the old boxed-stage center maps to in the new overlay's
      // world space (see computeMobileHeroFlightConfig) — so reduced
      // motion still needs to land the drone in the right screen spot.
      const cfg = computeMobileHeroFlightConfig(stage);
      flightRig.position.copy(cfg.final);
    } else {
      flightRig.position.set(0, 0, 0);
    }
    flightRig.rotation.set(0, 0, 0);
    setDistanceMultiplier(1);
    return;
  }

  const cfg = mobile ? computeMobileHeroFlightConfig(stage) : HERO_FLIGHT_DESKTOP;
  flightRig.position.set(cfg.start.x, cfg.start.y, cfg.start.z);
  flightRig.rotation.set(cfg.pitch.start, 0, cfg.bank.start);
  setDistanceMultiplier(cfg.startDistanceMultiplier);
  spinRig.rotation.y = THREE.MathUtils.degToRad(HERO_ENTRY_YAW_DEG);
  setHeroWhiteSize(stage, 0);
}

/**
 * Builds the DESKTOP hero intro flight curve — a CatmullRomCurve3 through
 * the same start -> wp1 -> wp2 -> final(0,0,0) points the previous
 * three-tween system used, so the on-screen route/composition is
 * unchanged. 'centripetal' parameterization avoids the loop/cusp
 * artifacts a plain Catmull-Rom can produce when points aren't evenly
 * spaced (which these aren't — the flight decelerates toward the end).
 */
function createDesktopHeroFlightCurve(cfg) {
  return new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(cfg.start.x, cfg.start.y, cfg.start.z),
      new THREE.Vector3(cfg.wp1.x, cfg.wp1.y, cfg.wp1.z),
      new THREE.Vector3(cfg.wp2.x, cfg.wp2.y, cfg.wp2.z),
      new THREE.Vector3(0, 0, 0),
    ],
    false,
    'centripetal'
  );
}

/**
 * Builds the MOBILE hero intro flight curve — a true CubicBezierCurve3
 * from cfg.start through cfg.control1/control2 into final(0,0,0). Unlike
 * a Catmull-Rom spline, a Bezier's control points don't sit ON the path,
 * which is exactly what's needed here: control1/control2 pull the curve
 * into the "swoop down-and-left, then settle" shape described in the
 * design brief without forcing the drone to actually pass through any
 * literal midpoint on screen.
 */
function createMobileHeroFlightCurve(cfg) {
  const final = cfg.final || { x: 0, y: 0, z: 0 };
  return new THREE.CubicBezierCurve3(
    new THREE.Vector3(cfg.start.x, cfg.start.y, cfg.start.z),
    new THREE.Vector3(cfg.control1.x, cfg.control1.y, cfg.control1.z),
    new THREE.Vector3(cfg.control2.x, cfg.control2.y, cfg.control2.z),
    new THREE.Vector3(final.x, final.y, final.z)
  );
}

/** Picks the right curve builder for the given config/platform. */
function createHeroFlightCurve(cfg, mobile) {
  return mobile ? createMobileHeroFlightCurve(cfg) : createDesktopHeroFlightCurve(cfg);
}

/**
 * Derives flightRig's in-flight banking (rotation.z) and pitch
 * (rotation.x) from the flight curve's own tangent at progress `t`,
 * instead of a separate set of waypoint rotation tweens. Smoothly lerped
 * toward the target each call (not snapped) so banking never jitters
 * frame-to-frame, clamped to tuning.maxBank so it always reads as gentle
 * cinematic product-shot banking rather than FPV-freestyle tilting, and
 * faded out via tuning.settleFrom as the drone nears its final position
 * so it always arrives level. spinRig.rotation.y (the continuous yaw
 * spin) is never touched here.
 */
// GERÇEKÇİ YATIŞ: Quadcopter hızlanmak için gideceği yöne eğilir, sabit hızda hafif eğik
// kalır, durmak için TERS yöne kalkar (fren). Eskiden yatış yalnızca yolun yönünden
// (tangent) geliyordu → dron tüm uçuş boyunca aynı açıyla eğik kayıyor, varışta düz
// biçimde "park ediyordu". Uçuş ilerlemesi sine.inOut ile sürüldüğü için hız ve ivme
// analitik olarak bilinir (gürültüsüz):
//   t = (1 - cos πτ) / 2   →   hız ∝ sin πτ (0→1→0),   ivme ∝ cos πτ (+1 → 0 → -1)
// τ = gerçek zaman oranı. lean = cruiseLean·hız + accelLean·ivme: başta öne eğilir,
// ortada hafif eğik süzülür, sonda geri kalkıp frenler, settleFrom'dan sonra düzleşir.
function updateHeroFlightBanking(flightRig, curve, t, tuning) {
  const clampedT = THREE.MathUtils.clamp(t, 0, 1);
  const tangent = curve.getTangentAt(clampedT);

  const tau = Math.acos(THREE.MathUtils.clamp(1 - 2 * clampedT, -1, 1)) / Math.PI;
  const speedN = Math.sin(Math.PI * tau);
  const accelN = Math.cos(Math.PI * tau);
  const lean = (tuning.cruiseLean ?? 0.7) * speedN + (tuning.accelLean ?? 0.6) * accelN;

  // Yatış yolun yatay bileşeninden (roll), öne/arkaya eğilme derinlik + dikey
  // bileşeninden (pitch) gelir; gain'ler eski değerlerin ~1.4 katı (lean ≤ ~1).
  const targetBankZ = THREE.MathUtils.clamp(-tangent.x * tuning.bankGainZ * 1.4 * lean, -tuning.maxBank, tuning.maxBank);
  const targetPitchX = THREE.MathUtils.clamp((tangent.z + tangent.y * 0.5) * tuning.bankGainX * 1.4 * lean, -tuning.maxBank, tuning.maxBank);

  // 1 for most of the flight, easing down to 0 near the end (in real time τ)
  // so the drone always arrives level, never banked, at its final pose.
  const settleFactor = 1 - THREE.MathUtils.smoothstep(tau, tuning.settleFrom, 1);

  const bankA = frameAlpha(tuning.bankLerp);
  flightRig.rotation.z = THREE.MathUtils.lerp(flightRig.rotation.z, targetBankZ * settleFactor, bankA);
  flightRig.rotation.x = THREE.MathUtils.lerp(flightRig.rotation.x, targetPitchX * settleFactor, bankA);
}

/**
 * Turns spinRig.rotation.y (yaw) from its static HERO_ENTRY_YAW_DEG entry
 * heading toward the resting product angle (`targetYawRad`) — gradually,
 * every frame, via shortest-angle lerp (see lerpAngle above), instead of a
 * separate short/fixed-duration GSAP tween tacked onto the tail of the
 * flight. That previous approach was the actual cause of the "TAK" —
 * because it was its own tween with its own easing curve, squeezed into
 * only the flight's last ~15% (well under a second), a fairly large
 * heading change (entry yaw to product angle) ended up playing out fast
 * enough to read as a sudden snap, right as everything else was settling
 * into place. Driving it from this same per-frame update, starting much
 * earlier (tuning.from) and using a damping factor rather than a fixed
 * duration, spreads the turn across roughly a second or more of real
 * time — long enough to read as a natural, weighted re-orientation
 * instead of an instant flick — and its rate naturally tapers off as it
 * approaches the target instead of stopping abruptly. Before `from`, yaw
 * is left completely untouched (still the static entry heading).
 */
function updateHeroFlightYaw(spinRig, t, targetYawRad, tuning) {
  const clampedT = THREE.MathUtils.clamp(t, 0, 1);
  if (clampedT < tuning.from) return;

  // Re-map [from, 1] -> [0, 1] just to fade the damping factor in gently
  // over the first bit of the window, so the turn itself doesn't have a
  // hard start either.
  const windowT = (clampedT - tuning.from) / (1 - tuning.from);
  const easeIn = THREE.MathUtils.smoothstep(windowT, 0, 0.35);
  const alpha = frameAlpha(tuning.lerp * easeIn);

  spinRig.rotation.y = lerpAngle(spinRig.rotation.y, targetYawRad, alpha);
}

// ---------------------------------------------------------------------
// MOBILE-ONLY cinematic orbit — layered ON TOP of updateHeroFlightYaw
// above (which is completely untouched: it still owns the entry-yaw ->
// product-angle re-orientation exactly as it always did). Without this,
// the mobile drone's heading barely changes across the whole flight, so
// it reads as a flat object sliding across the screen rather than a
// drone actually flying. This adds a slow, continuous Y-axis turn — not
// an aggressive spin — so the user sees different sides of the model as
// it travels.
//
// It is a pure function of flight progress `t`, never accumulated
// frame-to-frame, so it can never drift or compound: `orbitAngleForT(t)`
// rises smoothly across the first `fadeOutFrom` (~72%) of the flight,
// then eases back down to EXACTLY 0 over the final ~28% — at the same
// stretch updateHeroFlightYaw's own lerp is converging on the resting
// angle — so the two blend into one smooth turn into the park pose
// instead of fighting, and there is never a snap when the flight's
// onComplete pins the final angle. Each frame only the DELTA between
// this frame's and last frame's orbit angle is added to
// spinRig.rotation.y (via `orbitState.applied`), so it layers cleanly on
// top of whatever updateHeroFlightYaw already wrote that same frame.
// Desktop is entirely unaffected — this is only ever called when mobile.
const MOBILE_ORBIT_TUNING = {
  totalRad: THREE.MathUtils.degToRad(300), // ~270-360deg total requested; mid-range pick
  // Was 0.78. The final-approach segment (see computeMobileHeroFlightConfig's
  // control2) now spans roughly the flight's last 25-30% instead of a
  // shorter tail, so the fade start is pulled back to 0.72 to match: the
  // orbit still winds down smoothly over a comparable real-time window
  // (now ~28% of a 7.5s flight instead of ~22% of a 6.0s one), but that
  // window now lines up with the actual final-approach stretch instead of
  // only the last sliver of it — so the spin has fully settled to 0
  // *before* the heaviest part of the park deceleration, rather than still
  // finishing its own fade at the same moment position is settling.
  fadeOutFrom: 0.72, // progress at which the orbit starts easing back to 0
};

// DESKTOP orbit — mobildeki gibi, uçuş sırasında drone'un farklı yüzlerini
// göstererek "kayan nesne" yerine "uçan drone" hissi verir.
const DESKTOP_ORBIT_TUNING = {
  totalRad: THREE.MathUtils.degToRad(160),
  fadeOutFrom: 0.6,
};

function orbitAngleForT(t, tuning) {
  const clampedT = THREE.MathUtils.clamp(t, 0, 1);
  const eased = THREE.MathUtils.smoothstep(clampedT, 0, tuning.fadeOutFrom);
  const fade = 1 - THREE.MathUtils.smoothstep(clampedT, tuning.fadeOutFrom, 1);
  return eased * tuning.totalRad * fade;
}

function updateHeroFlightOrbit(spinRig, t, orbitState, tuning) {
  const target = orbitAngleForT(t, tuning);
  spinRig.rotation.y += target - orbitState.applied;
  orbitState.applied = target;
}

/**
 * Plays the hero drone's one-time intro flight along a single continuous
 * curve (desktop: CatmullRomCurve3 through the existing route points;
 * mobile: a dedicated CubicBezierCurve3 — see the two curve builders
 * above) into its existing resting position, with light curve-tangent-
 * driven banking, then hands off to the exact same startContinuousSpin()
 * every other stage uses. Not scroll-linked, not repeated, not a yoyo —
 * it runs once, driven purely by GSAP time.
 *
 * GSAP animates exactly ONE scalar — flightProgress.t, 0 -> 1 — never
 * flightRig.position directly. Every onUpdate reads the current point
 * (curve.getPointAt(t), arc-length parameterized) and tangent off the
 * curve and applies them. Because there is only one tween driving
 * position, there is no waypoint boundary anywhere in time where
 * velocity direction can discontinuously change.
 *
 * flightRig.position, flightRig.rotation.x/z, and spinRig.rotation.y are
 * all touched here. spinRig.rotation.y is held static for the entry, then
 * gradually re-oriented toward the resting product angle from within the
 * same per-frame onUpdate as position/banking (see updateHeroFlightYaw)
 * — not a separate tween — so the turn is smooth and continuous rather
 * than a fixed-duration segment bolted onto the tail of the flight. It
 * always finishes (or is imperceptibly close) before `onComplete` fires
 * startContinuousSpin, so the two never visibly fight over the same
 * property at the same time.
 *
 * If prefers-reduced-motion is on, the flight is skipped entirely: the
 * drone starts directly at its final (0,0,0) position/rotation and the
 * continuous spin begins immediately, exactly like every other stage.
 *
 * Returns the active GSAP tween/timeline so the caller can pause/resume
 * it via the same IntersectionObserver visibility logic every stage
 * already uses.
 */
// DESKTOP ONLY — progress at which rotation.y ownership hands off from
// the yaw settle (updateHeroFlightYaw, untouched) to the idle continuous
// spin, a little before the flight timeline itself actually completes.
// See the "stop then spin" note on the onUpdate branch below and on the
// tl onComplete handler for why this exists. Mobile's own yaw
// settle/orbit timing is completely unaffected by this constant.
const DESKTOP_IDLE_HANDOFF_T = 0.92;

// MOBILE ONLY — its own separate handoff threshold (NOT shared with
// DESKTOP_IDLE_HANDOFF_T above — the two platforms' flights have
// different durations, curves, and rotation systems, so tying them to
// the same constant would be a coincidence, not a real relationship).
// updateHeroFlightYaw's lerp and updateHeroFlightOrbit's fade (see
// MOBILE_ORBIT_TUNING.fadeOutFrom) both asymptotically approach their
// resting values as t -> 1: by roughly t=0.95+ their combined angular
// velocity is already imperceptibly close to zero, well before the
// flight timeline's onComplete actually fires. Previously mobile let
// this play out all the way to t=1 and then jumped straight to
// startContinuousSpin() from onComplete — i.e. rotation.y genuinely sat
// at ~0 angular velocity for a real, visible stretch of time before the
// idle spin's constant-rate rotation kicked in, which is exactly the
// "geldi -> durdu -> döndü" pause this constant removes. Handing
// ownership to the idle spin at 0.88 instead — before that velocity
// decay happens — means rotation.y is always being actively driven by
// *something* (flight yaw+orbit, then idle spin) with no in-between
// frame where nothing is animating it. The trade-off (see updateHeroFlightOrbit's
// call site below) is a step change in *speed* right at the handoff —
// the cinematic orbit is turning noticeably faster than the idle spin's
// resting rate at 0.88 — but a speed change while still visibly
// rotating reads as far less jarring than motion actually stopping, and
// this is the same trade-off DESKTOP_IDLE_HANDOFF_T above already
// accepts. 0.88 is a starting point within the 0.85-0.92 range that
// still reads well on a real 390x844 render test; nudge it within that
// range if a specific device reads otherwise.
const MOBILE_IDLE_HANDOFF_T = 0.88;

function playHeroFlightIntro(stage, startAngleDeg, spinDurationSec, onComplete, idleHandoff = {}) {
  const { flightRig, spinRig, setDistanceMultiplier } = stage;
  const mobile = isMobileViewport();

  if (prefersReducedMotion()) {
    // Mobile's resting position is derived from live DOM geometry (see
    // computeMobileHeroFlightConfig), not always the origin — desktop is
    // unchanged.
    const restPosition = mobile ? computeMobileHeroFlightConfig(stage).final : { x: 0, y: 0, z: 0 };
    flightRig.position.set(restPosition.x, restPosition.y, restPosition.z);
    flightRig.rotation.set(0, 0, 0);
    setDistanceMultiplier(1);
    spinRig.rotation.y = THREE.MathUtils.degToRad(startAngleDeg);
    const tween = startContinuousSpin(spinRig, startAngleDeg, spinDurationSec);
    if (onComplete) onComplete();
    return tween;
  }

  const cfg = mobile ? computeMobileHeroFlightConfig(stage) : HERO_FLIGHT_DESKTOP;
  const flightDurationSec = mobile ? HERO_FLIGHT_MOBILE_DURATION_SEC : HERO_FLIGHT_DESKTOP_DURATION_SEC;
  const curve = createHeroFlightCurve(cfg, mobile);
  const finalPosition = mobile ? cfg.final : { x: 0, y: 0, z: 0 };

  // Re-assert the start pose (primeHeroFlightStart already set this, but
  // this keeps the function correct/self-contained on its own too).
  flightRig.position.set(cfg.start.x, cfg.start.y, cfg.start.z);
  flightRig.rotation.set(cfg.pitch.start, 0, cfg.bank.start);
  setDistanceMultiplier(cfg.startDistanceMultiplier);
  spinRig.rotation.y = THREE.MathUtils.degToRad(HERO_ENTRY_YAW_DEG);
  setHeroWhiteSize(stage, 0);

  const flightProgress = { t: 0 };
  const distProxy = { m: cfg.startDistanceMultiplier };
  const targetYawRad = THREE.MathUtils.degToRad(startAngleDeg);
  const orbitState = { applied: 0 }; // mobile-only cinematic orbit (see updateHeroFlightOrbit)

  const tl = gsap.timeline({
    onComplete: () => {
      // Safety net: pin every animated value to its exact rest state so
      // easing float-drift never leaves the composition a hair off. By
      // this point updateHeroFlightYaw/updateHeroFlightBanking have
      // already brought rotation visually all the way (or all but
      // imperceptibly close) to this exact pose, so this assignment
      // itself is never seen as a jump.
      flightRig.position.set(finalPosition.x, finalPosition.y, finalPosition.z);
      flightRig.rotation.set(0, 0, 0);
      setDistanceMultiplier(1);
      setHeroWhiteSize(stage, 1);
      if (mobile && stage.dodgeRig) { stage.dodgeRig.userData.weaveWorld = 0; stage.dodgeRig.userData.weaveRoll = 0; _weaveState.roll = 0; _weaveState.lastPx = 0; }
      // Pin the resting yaw here ONLY if neither platform's early idle-
      // spin handoff actually fired (safety net for an extremely short/
      // throttled flight where onUpdate never got a frame past its
      // handoff threshold). Both MOBILE_IDLE_HANDOFF_T and
      // DESKTOP_IDLE_HANDOFF_T normally start idleHandoff.tween a little
      // before this fires — once that tween exists it already owns
      // spinRig.rotation.y and is actively mid-revolution, so forcing it
      // back to this fixed value here would itself reintroduce a visible
      // snap (this used to run unconditionally for mobile — `mobile ||
      // !idleHandoff.tween` — which is exactly what caused the reported
      // arrive -> pause -> spin seam: it stomped the early-handoff
      // tween's rotation right as it was already turning).
      if (!idleHandoff.tween) {
        spinRig.rotation.y = targetYawRad;
      }
      if (onComplete) onComplete();
    },
  });

  // The ONE position tween: progress along the curve, 0 -> 1. No
  // bounce/elastic/back/steps — power2.inOut gives a gentle controlled
  // entry that builds speed through the middle of the flight and
  // decelerates smoothly into the final position, with no overshoot.
  tl.to(
    flightProgress,
    {
      t: 1,
      duration: flightDurationSec,
      // Mobile: power2.inOut (was sine.inOut). Both are smooth, built-in,
      // zero-velocity-at-the-ends eases — no bounce/elastic/back, nothing
      // custom — but power2's cubic falloff spends more relative time at
      // low speed near t=1 than sine's gentler curve does, which is
      // exactly what the longer control2 final-approach segment above
      // needs: a heavier, longer glide into the park position instead of
      // the flight reading as "done" a beat before t actually reaches 1.
      // This is also the same ease family desktop already uses below, so
      // it's a well-understood curve, not a new one-off variant.
      ease: 'sine.inOut',
      onUpdate: () => {
        const t = flightProgress.t;
        flightRig.position.copy(curve.getPointAt(t));
        updateHeroFlightBanking(flightRig, curve, t, cfg.bankTuning);
        if (mobile) updateHeroWeave(stage, t, tl.time(), flightDurationSec);
        if (mobile && t < MOBILE_IDLE_HANDOFF_T) {
          // Yaw is re-oriented here too — same per-frame onUpdate as
          // position/banking, not a separate tween — so there is no
          // second timeline segment that can start abruptly partway
          // through the flight. See updateHeroFlightYaw for why this
          // replaced the old fixed-duration end-of-flight yaw tween.
          updateHeroFlightYaw(spinRig, t, targetYawRad, cfg.yawSettle);
          // Mobile-only cinematic orbit layered on top (see
          // updateHeroFlightOrbit) — purely additive, never fights the
          // line above. Stops being called entirely once t crosses
          // MOBILE_IDLE_HANDOFF_T below, so orbitState.applied's delta
          // bookkeeping is simply frozen at whatever it last reached —
          // it never gets to write spinRig.rotation.y again after the
          // idle spin takes ownership.
          updateHeroFlightOrbit(spinRig, t, orbitState, MOBILE_ORBIT_TUNING);
        } else if (mobile && !idleHandoff.tween) {
          // MOBILE ONLY — hand rotation.y ownership to the idle
          // continuous spin at MOBILE_IDLE_HANDOFF_T, continuing from
          // whatever angle the yaw settle + orbit have already reached
          // (preserveCurrentAngle: true — never reset to a fixed value).
          // From this frame on, neither updateHeroFlightYaw nor
          // updateHeroFlightOrbit is called again for the rest of this
          // timeline (see the branch above) — ownership of
          // spinRig.rotation.y is one-way: flight rotation system ->
          // idle continuous spin, never back, never both at once.
          idleHandoff.tween = startContinuousSpin(spinRig, startAngleDeg, spinDurationSec, {
            preserveCurrentAngle: true,
          });
        } else if (!mobile && t < DESKTOP_IDLE_HANDOFF_T) {
          updateHeroFlightYaw(spinRig, t, targetYawRad, cfg.yawSettle);
          updateHeroFlightOrbit(spinRig, t, orbitState, DESKTOP_ORBIT_TUNING);
        } else if (!mobile && !idleHandoff.tween) {
          // DESKTOP ONLY — hand rotation.y ownership to the idle
          // continuous spin a little before this timeline actually
          // completes, continuing from whatever angle the settle lerp
          // has already reached (never reset to a fixed value — see
          // startContinuousSpin's preserveCurrentAngle option). The
          // settle lerp's angular velocity naturally decays toward 0 as
          // it converges on its target, while a plain constant-rate idle
          // spin is already at full speed on its very first frame — left
          // to start only once this timeline fully finishes, that
          // mismatch reads as a tiny stop-then-go. Starting it here
          // instead, slightly early and from the current angle, removes
          // the seam: the settle lerp and the idle spin overlap for a
          // moment instead of handing off with a beat of silence.
          idleHandoff.tween = startContinuousSpin(spinRig, startAngleDeg, spinDurationSec, {
            preserveCurrentAngle: true,
          });
        }
        if (!idleHandoff.tween) trackYawVelocity(spinRig);
      },
    },
    0
  );

  // Camera eases from its wider flight-start distance back to exactly 1x
  // (its normal resting distance) across the whole flight, so there is
  // never a visible "pop" the instant position reaches (0,0,0).
  tl.to(
    distProxy,
    {
      m: 1,
      duration: flightDurationSec,
      ease: 'sine.inOut',
      onUpdate: () => setDistanceMultiplier(distProxy.m),
    },
    0
  );

  // SÜREKLİ BOYUT DEĞİŞİMİ (telefon, beyaz drone): uçuş boyunca düz hızla WHITE_SIZE_START -> END.
  const sizeProxy = { g: 0 };
  tl.to(
    sizeProxy,
    { g: 1, duration: flightDurationSec, ease: 'power1.in', onUpdate: () => setHeroWhiteSize(stage, sizeProxy.g) },
    0
  );

  return tl;
}

/**
 * Creates one full drone stage inside `container`: loads its own rig
 * clone, mounts its own scene/camera/renderer, and starts its own
 * time-based yaw spin. Rendering (and the spin tween) pause while the
 * container is off-screen and resume — from whatever angle they were
 * already at — once it's back in view.
 *
 * EXCEPTION: the mobile hero flight stage (flightIntro: true, mobile
 * viewport) never pauses this way. Its `container` stays up in the hero
 * section while the drone itself is visually carried down into the
 * manifesto park spot by the mobile takeover overlay, so `container`'s
 * own on/off-screen state has nothing to do with whether the drone is
 * actually visible. See the `keepMobileHeroAlive` comment below.
 */
// ---------------------------------------------------------------------------
// SİYAH YOLDAŞ DRONE (yalnızca telefon, hero sahnesi)
// Beyaz (ana) drone sol alttan YUKARI çıkıp (çıkarken büyür) hero videosunun ORTASINA giderken,
// siyah drone yukarıdan AŞAĞI inip manifesto bölümündeki noktaya yerleşir (zıt yönlü hareket).
// Yeni model indirilmez: ana dronun önbellekteki modeli klonlanır ve malzemeleri koyulaştırılır.
// Konum ekran (piksel) koordinatında tanımlanır ve her karede mevcut kamera uzaklığına göre
// dünyaya çevrilir; böylece ana dronun kamera yaklaşması yolunu kaydırmaz.
// ---------------------------------------------------------------------------
// --- TELEFON BOYUTLARI (kolayca ayarlanır) ---
// Uçuş boyunca boyut SÜREKLİ ve düz bir hızla değişir (başta/sonda yavaşlamaz):
//   beyaz (yukarı çıkan):  WHITE_SIZE_START -> WHITE_SIZE_END
//   siyah (aşağı inen):    BLACK_SIZE_START -> BLACK_SIZE_END
// 1.0 = modelin tam kadraja sığdığı boy. Büyüme azalsın istersen START'ı END'e yaklaştır.
const WHITE_SIZE_START = 0.62;
const WHITE_SIZE_END = 0.74;
const BLACK_SIZE_START = 0.42;
const BLACK_SIZE_END = 0.6;
const MOBILE_WHITE_SCALE = WHITE_SIZE_END; // telefonda beyaz dron çok büyüktü (kadrajı dolduruyordu) -> küçültüldü, etrafında süzülecek yer kaldı
const COMPANION_SCALE = BLACK_SIZE_END;
const COMPANION_DARKEN = 0.1;    // renk çarpanı (siyaha yakın)
const COMPANION_FLIGHT_SEC = 10; // iniş süresi (6.5 -> 10: daha yavaş iniş)
const COMPANION_DELAY_SEC = 0.5; // ana uçuş başladıktan kaç sn sonra

async function createBlackCompanion(stage, modelUrl, manualOrientationOffsetY) {
  const { scene, camera, container } = stage;
  let rig = await loadDroneRig(modelUrl, manualOrientationOffsetY);

  const holder = new THREE.Group();
  const bankRig = new THREE.Group();
  const yawRig = new THREE.Group();
  yawRig.add(rig.orientationGroup);
  bankRig.add(yawRig);
  holder.add(bankRig);
  holder.scale.setScalar(BLACK_SIZE_START);
  holder.visible = false;
  scene.add(holder);

  // Malzemeleri bu drone'a özel klonla (ana drone etkilenmez), koyulaştır, şeffaf başlat.
  const mats = [];
  const darken = (m) => {
    const c = m.clone();
    if (c.color) c.color.multiplyScalar(COMPANION_DARKEN);
    c.userData.origOpacity = m.opacity;
    c.userData.origTransparent = m.transparent;
    c.transparent = true;
    c.opacity = 0;
    mats.push(c);
    return c;
  };
  const paint = (root) => root.traverse((o) => { if (o.isMesh) o.material = darken(o.material); });
  paint(rig.orientationGroup);

  /** Ultra model gelince siyah dron da onu giyer. Belirme bittikten sonra çağrılır. */
  async function upgrade(url) {
    const next = await loadDroneRig(url, manualOrientationOffsetY);
    while (!st.finalized) await new Promise((r) => setTimeout(r, 200));
    mats.splice(0).forEach((m) => m.dispose());
    paint(next.orientationGroup);
    mats.forEach((m) => { m.opacity = m.userData.origOpacity; m.transparent = m.userData.origTransparent; });
    copyPropAngles(rig.orientationGroup, next.orientationGroup);
    yawRig.remove(rig.orientationGroup);
    yawRig.add(next.orientationGroup);
    rig = next;
  }

  const st = { p: 0, g: 0, fade: 0, settle: 0, active: false, finalized: false };
  let path = null;

  function measure() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    const cr = container.getBoundingClientRect();
    // İNİŞ: başlangıç = sağ üst (başlığın yanı), bitiş = aşağıdaki manifesto bölümündeki drone noktası.
    // İkisi de ana dronun eski yolunun noktalarıdır; konteyner koordinatına çevrilir (scroll'dan etkilenmez).
    const pts = getMobileHeroScreenPoints(container);
    const sx = pts ? pts.startX - cr.left : w * 0.74;
    const sy = pts ? pts.startY - cr.top : h * 0.2;
    const ex = pts ? pts.endX - cr.left : w * 0.5;
    const ey = pts ? pts.endY - cr.top : h * 0.9;
    const sxL = Math.max(sx, w * 0.78); // sağ şerit (beyazdan uzak)
    path = {
      w, h,
      curve: new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(sxL, sy, 0),
          new THREE.Vector3(sxL, sy + (ey - sy) * 0.33, 0), // SAĞ şeritte neredeyse dümdüz iner
          new THREE.Vector3(sxL + (ex - sxL) * 0.4, sy + (ey - sy) * 0.66, 0),
          new THREE.Vector3(ex, ey, 0),
        ],
        false,
        'centripetal'
      ),
    };
  }

  function toWorld(lx, ly, camZ) {
    const ndcX = (lx / path.w) * 2 - 1;
    const ndcY = -((ly / path.h) * 2 - 1);
    const halfH = camZ * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    return { x: ndcX * halfH * camera.aspect, y: ndcY * halfH };
  }

  // ORTADA YUMUŞAK AÇILMA: dronlar ekranda yaklaşınca BEYAZ hafifçe SOLA, SİYAH hafifçe SAĞA kayar;
  // ortada küçük bir boşluk kalır, değmezler. Dronlar elips (geniş-yassı) sayılır; kayma miktarı
  // anlık gereken boşluğa göre hesaplanır, dikey olarak uzaklarsa 0'dır. Fake yok, sadece yumuşak süzülme.
  const sep = { bx: 0, wx: 0, bxPrev: 0, wxPrev: 0, roll: 0, wroll: 0, shrink: 1, wshrink: 1 };
  // Geçiş anında (telefon dar, iki dron yan yana sığmıyor) siyah belirgin, beyaz hafifçe küçülür; geçince eski boylarına döner.
  const PASS_SHRINK = 0.62;       // siyah
  const PASS_SHRINK_WHITE = 0.88; // beyaz (yine de siyahtan büyük kalır)
  const _wp = new THREE.Vector3();
  const SEP_REACT = 0.09;  // kare başına yumuşatma (küçük = daha yumuşak/ağır süzülme)
  function updateSeparation(pt, camZ) {
    const sf = stage.flightRig;
    camera.updateMatrixWorld();
    _wp.copy(sf.position).project(camera);
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const pxPerWorld = path.h / 2 / (camZ * tanH);
    const dr = stage.dodgeRig;
    const weavePx = (dr.userData.weaveWorld || 0) * pxPerWorld; // beyazın hafif savrulması
    const wx = ((_wp.x + 1) / 2) * path.w + weavePx;
    const wy = ((1 - _wp.y) / 2) * path.h;
    // yaklaşık yarı-genişlik / yarı-yükseklik (px): model ~0.84 / ~0.23 dünya birimi * ölçek
    const aw = 0.84 * dr.scale.x * pxPerWorld * 0.9;
    const ab = 0.84 * holder.scale.x * pxPerWorld * 0.9;
    const hw = 0.23 * dr.scale.x * pxPerWorld * 1.15;
    const hb = 0.23 * holder.scale.x * pxPerWorld * 1.15;
    const needX = aw + ab + 18;                 // yatayda gereken en geniş boşluk (ortada)
    const needY = (hw + hb) * 1.3 + 10;         // dikeyde gereken boşluk
    const dx = pt.x - wx;                       // siyah sağdaysa pozitif
    const dy = pt.y - wy;
    // Yaklaşma: elips mesafesi küçüldükçe siyah, derinlikte uzaklaşıyormuş gibi yumuşakça küçülür
    // (kadraj dar: iki dron yan yana sığmadığında asıl değmeyi bu önler), geçince eski boyuna döner.
    const nd = Math.hypot(dx / needX, dy / needY);
    const close = 1 - THREE.MathUtils.smoothstep(nd, 1.0, 2.6);
    sep.shrink += (THREE.MathUtils.lerp(1, PASS_SHRINK, close) - sep.shrink) * 0.06;
    sep.wshrink += (THREE.MathUtils.lerp(1, PASS_SHRINK_WHITE, close) - sep.wshrink) * 0.06;
    dr.userData.passShrink = sep.wshrink;
    if (dr.userData.baseScale) dr.scale.setScalar(dr.userData.baseScale * sep.wshrink);
    const xc = needX * Math.sqrt(Math.max(0, 1 - (dy / needY) * (dy / needY)));
    const need = Math.max(0, xc * 1.06 - dx);   // toplam açılması gereken yatay mesafe
    let tb = need * 0.5;                        // siyah sağa
    let tw = -need * 0.5;                       // beyaz sola
    // yer sınırları (canvas kenarları): taşan kısmı diğerine devret
    const roomR = Math.max(0, path.w - ab - pt.x);
    const roomL = Math.max(0, wx - aw);
    if (tb > roomR) { tw -= (tb - roomR); tb = roomR; }
    if (-tw > roomL) { tb += (-tw - roomL); tw = -roomL; }
    tb = Math.min(tb, roomR + 0); // son güvenlik: sağ kenarı aşma
    sep.bx += (tb - sep.bx) * SEP_REACT;
    sep.wx += (tw - sep.wx) * SEP_REACT;
    // hafif yatış: kayma yönüne doğru (çok az, gerçekçi)
    const vb = (sep.bx - sep.bxPrev) * 60, vw = (sep.wx - sep.wxPrev) * 60;
    sep.bxPrev = sep.bx; sep.wxPrev = sep.wx;
    sep.roll += (THREE.MathUtils.clamp(-vb * 0.003, -0.2, 0.2) - sep.roll) * 0.1;
    sep.wroll += (THREE.MathUtils.clamp(-vw * 0.003, -0.2, 0.2) - sep.wroll) * 0.1;
    dr.userData.sepWorld = sep.wx / pxPerWorld;
    dr.userData.sepRoll = sep.wroll;
    dr.position.set((dr.userData.weaveWorld || 0) + sep.wx / pxPerWorld, 0, 0);
    dr.rotation.z = (dr.userData.weaveRoll || 0) + sep.wroll;
  }

  // Telefonda (iOS Safari + Android Chrome) kaydırırken adres çubuğu gizlenip göründükçe
  // 'resize' olayı gelir; uçuş yolu her seferinde yeniden ölçülürse siyah dron uçarken
  // sıçrar. Yalnızca GENİŞLİK değişince (ekran döndürme vb.) yeniden ölç.
  let resizeT = null;
  let measuredW = window.innerWidth;
  const onResize = () => {
    if (path && Math.abs(window.innerWidth - measuredW) < 2) return;
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { measuredW = window.innerWidth; measure(); }, 150);
  };
  window.addEventListener('resize', onResize);
  window.addEventListener('load', onResize, { once: true });

  function update(nowMs) {
    if (!st.active || !path) return;
    const pt = path.curve.getPointAt(st.p);
    const hover = Math.sin((nowMs / 1000) * 1.5) * 5 * st.settle; // varınca hafif havada asılı
    // İNSAN PİLOT SALLANTISI: birbirine oranı irrasyonel iki yavaş sinüs (yanlara hafif savrulma),
    // hareketin İÇİNE yatış ve hafif burun eğme. Başlangıçta 0'dan yumuşakça girer (sıçrama yok).
    if (st.t0 == null) st.t0 = nowMs;
    const tS = (nowMs - st.t0) / 1000;
    const swEnv = THREE.MathUtils.smoothstep(tS, 0, 1.6) * (1 - 0.5 * st.settle);
    const swX = (7.5 * (Math.sin(1.1 * tS + 0.6) - Math.sin(0.6)) + 3.5 * (Math.sin(2.6 * tS + 2.1) - Math.sin(2.1))) * swEnv;
    const swVx = (7.5 * 1.1 * Math.cos(1.1 * tS + 0.6) + 3.5 * 2.6 * Math.cos(2.6 * tS + 2.1)) * swEnv;
    const swY = 3.2 * Math.sin(1.9 * tS + 0.9) * swEnv;
    updateSeparation(pt, camera.position.z);
    const w = toWorld(pt.x + sep.bx + swX, pt.y + hover + swY, camera.position.z);
    // SÜREKLİ BOYUT DEĞİŞİMİ: iniş boyunca düz (ease yok) küçükten büyüğe; kamera yaklaşmasını telafi eder
    const camM = camera.position.z / (stage.getRestDistance() || camera.position.z || 1);
    holder.scale.setScalar(THREE.MathUtils.lerp(BLACK_SIZE_START, BLACK_SIZE_END, st.g) * camM * sep.shrink);
    holder.position.set(w.x, w.y, 0);

    const tan = path.curve.getTangentAt(Math.min(st.p, 0.999));
    const swayRoll = THREE.MathUtils.clamp(-swVx * 0.0045, -0.16, 0.16) + sep.roll; // savrulduğu / fake attığı yöne yatar
    const targetRoll = THREE.MathUtils.clamp(-tan.x * 0.35, -0.18, 0.18) * (1 - st.settle) + swayRoll;
    bankRig.rotation.z += (targetRoll - bankRig.rotation.z) * 0.07;
    const targetPitch = 0.14 * (1 - st.settle) + 0.035 * Math.sin(1.7 * tS + 0.4) * swEnv;
    bankRig.rotation.x += (targetPitch - bankRig.rotation.x) * 0.07;

    if (!st.finalized) {
      for (let i = 0; i < mats.length; i++) mats[i].opacity = mats[i].userData.origOpacity * st.fade;
      if (st.fade >= 1) {
        for (let i = 0; i < mats.length; i++) {
          mats[i].opacity = mats[i].userData.origOpacity;
          mats[i].transparent = mats[i].userData.origTransparent;
        }
        st.finalized = true;
      }
    }
  }

  function start() {
    if (st.active) return;
    measure();
    st.active = true;
    holder.visible = true;
    yawRig.rotation.y = THREE.MathUtils.degToRad(-35);
    spinTween = gsap.to(yawRig.rotation, { y: yawRig.rotation.y + Math.PI * 2, duration: 18, ease: 'none', repeat: -1 });
    const tl = gsap.timeline({ delay: COMPANION_DELAY_SEC });
    tl.to(st, { fade: 1, duration: 0.9, ease: 'power1.out' }, 0);
    tl.to(st, { p: 1, duration: COMPANION_FLIGHT_SEC, ease: 'sine.inOut' }, 0);
    tl.to(st, { g: 1, duration: COMPANION_FLIGHT_SEC, ease: 'power1.in' }, 0); // boyut: sürekli büyür (yan yana geçiş anında hâlâ küçük)
    tl.to(st, { settle: 1, duration: 1.4, ease: 'sine.inOut' }, COMPANION_FLIGHT_SEC - 1.6);
  }

  let spinTween = null;
  function destroy() {
    window.removeEventListener('resize', onResize);
    if (spinTween) spinTween.kill();
    scene.remove(holder);
    mats.forEach((m) => m.dispose());
  }

  return { update, start, destroy, upgrade, animateProps: () => rig.animateProps() };
}

async function createStage(
  container,
  {
    startAngleDeg,
    durationSec,
    debugLabel,
    dark = false,
    modelUrl = MODEL_URL_MAVIC3,
    manualOrientationOffsetY = MANUAL_ORIENTATION_OFFSET_Y_MAVIC3,
    debugConstantName = 'MANUAL_ORIENTATION_OFFSET_Y_MAVIC3',
    stageKey = null,
    flightIntro = false,
  }
) {
  // İlk ziyarette önce hafif sürüm uçar; ultra sürüm inince havada yerine geçer.
  const lite = !(__DEV__ && location.search.includes('hd')) && !isModelLoaded(modelUrl) && !(await isModelCached(modelUrl));
  const firstUrl = lite ? LITE[modelUrl] : modelUrl;
  let rig = await loadDroneRig(firstUrl, manualOrientationOffsetY);
  const stage = createStageScene(container, rig.orientationGroup, { dark, stageKey });
  await stage.ready; // shader'lar hazır olmadan ilk kare çizilmez (ilk karede takılma olmaz)

  // Telefonda hero sahnesine siyah yoldaş drone (bkz. createBlackCompanion). Hata olursa sessizce atlanır.
  let companion = null;
  if (flightIntro && isMobileViewport() && !prefersReducedMotion()) {
    try { companion = await createBlackCompanion(stage, firstUrl, manualOrientationOffsetY); }
    catch (err) { console.error('Black companion drone failed:', err); }
  }
  const settled = () => { if (flightIntro) window.dispatchEvent(new Event('havakare:hero-hd')); };
  async function upgradeModel(attempt = 0) {
    try {
      const next = await loadDroneRig(modelUrl, manualOrientationOffsetY);
      await stage.replaceModel(next.orientationGroup, () => { rig = next; });
      settled();
      if (companion) await companion.upgrade(modelUrl);
      if (flightIntro) releaseModel(firstUrl); // Mavic'in hafif sürümü iki bölümde ortak
    } catch (err) {
      console.warn('Ultra model gelmedi, hafif sürüm uçuyor:', err);
      settled(); // sıradaki indirmeler beklemesin
      if (attempt < 3) setTimeout(() => upgradeModel(attempt + 1), 4000 * (attempt + 1));
    }
  }
  if (stageKey === 'manifesto') stage.spinRig.userData.pilotProfile = 'lively'; // hızlı/canlı pilot (yalnızca masaüstü)
  if (flightIntro && isMobileViewport()) stage.dodgeRig.scale.setScalar(MOBILE_WHITE_SCALE);
  if (flightIntro) stage.spinRig.userData.pilotWide = true; // hero has canvas bleed -> can glide wide

  // MOBILE HERO VISIBILITY EXCEPTION
  // --------------------------------
  // On mobile the hero flight's final "parked" pose is NOT inside
  // `container` (the original .hero-drone-stage element) any more — the
  // mobile takeover overlay (see getMobileHeroScreenPoints / the "MOBILE
  // TAKEOVER" note at the top of this file) visually carries the drone
  // down into the manifesto section's screen position, while `container`
  // itself stays put in normal document flow, up near the top of the
  // page. So once the user scrolls the hero section itself out of view,
  // an IntersectionObserver watching `container` reports
  // entry.isIntersecting === false even though the drone is still
  // clearly on screen (parked over the manifesto copy) — which used to
  // pause both the continuous spin tween and stage.render(), making the
  // drone freeze solid until a small upward scroll brought `container`
  // back into view and snapped the spin back on.
  //
  // This is only ever true for the one flightIntro stage, and only on
  // mobile: on desktop the hero drone never leaves its own container, so
  // desktop's IntersectionObserver-driven pause/resume is left completely
  // untouched below. Computed once at stage-creation time — same as the
  // existing mobile/desktop split in initDroneStages() (e.g. the
  // captureContainer mobile-skip), which is also a one-time snapshot, not
  // rebuilt on resize.
  // GÜNCELLEME (performans): Eskiden bu aşama ekran dışındayken bile sonsuza dek
  // render ediyordu (telefonda sayfa aşağıda ısınma/kasma sebebi). Artık konteyner
  // yerine drone'un KENDİ canvas'ı gözlemleniyor: canvas hero'dan manifesto'ya kadar
  // uzandığı için drone görünürken çalışır, canvas tamamen ekran dışına çıkınca durur.
  const keepMobileHeroAlive = false;
  const visibilityTarget = flightIntro && isMobileViewport() ? stage.canvas : container;

  let isVisible = true;
  const tweenRef = { current: null };

  function applyVisibility() {
    if (!tweenRef.current) return;
    // Mobile hero stage: never let IntersectionObserver pause the spin —
    // see the keepMobileHeroAlive comment above.
    if (keepMobileHeroAlive) {
      tweenRef.current.play();
      return;
    }
    if (isVisible) tweenRef.current.play();
    else tweenRef.current.pause();
  }

  // `startIntro` stays null for every stage except the hero one. It is
  // deliberately NOT called here: if it ran immediately, the GSAP
  // timeline would start advancing on its own ticker while
  // initDroneStages() might still be awaiting the OTHER stages' model
  // loads — before main.js's shared render loop has even started calling
  // render() once. That would silently "eat" part of the flight before a
  // single frame of it ever got drawn. Instead the hero stage is primed
  // to its parked flight-start pose right away (so the first real
  // rendered frame is already correct), and initDroneStages() hands the
  // actual start trigger back to main.js to fire once rendering begins.
  let startIntro = null;

  // Telefonda drone'un ilk karesi aniden belirmesin: canvas şeffaf başlar, uçuş başlarken
  // yumuşakça açılır. (Masaüstü etkilenmez. Uçuş hiç başlamazsa 6 sn'de kendiliğinden açılır.)
  // Durağan ilk kare ekrandaysa (yavaş hat) tuval aynı pozda doğrudan devralır.
  const still = flightIntro ? container.querySelector('.hero-still') : null;
  const stillImg = still && still.querySelector('img');
  const stillShown = Boolean(stillImg && stillImg.complete && stillImg.naturalWidth && stillImg.offsetWidth);
  const fadeInCanvas = flightIntro && !stillShown && isMobileViewport() && !prefersReducedMotion() && stage.canvas;
  if (fadeInCanvas) {
    stage.canvas.style.opacity = '0';
    setTimeout(() => { if (stage.canvas.style.opacity === '0') stage.canvas.style.opacity = '1'; }, 6000);
  }

  if (flightIntro) {
    primeHeroFlightStart(stage);
    stage.render(); // first frame at the start pose, off the animation path
    if (still) still.remove();
    if (__DEV__) window.__heroStill = () => { stage.render(); return stage.canvas.toDataURL(); }; // tools/bake-still.mjs
    window.dispatchEvent(new Event('havakare:hero-ready'));
    if (lite) upgradeModel();
    else settled();
    startIntro = () => {
      if (companion) companion.start();
      if (fadeInCanvas) {
        gsap.to(stage.canvas.style, { opacity: 1, duration: 1.4, ease: 'power1.out' });
      }
      // playHeroFlightIntro may already have started the idle continuous
      // spin itself a little before its timeline finishes — desktop via
      // DESKTOP_IDLE_HANDOFF_T, mobile via its own MOBILE_IDLE_HANDOFF_T
      // — writing its tween into this shared object as soon as it does.
      // That's what closes the stop-then-spin gap on both platforms. The
      // `idleHandoff.tween ||` fallback below only ever matters as a
      // safety net (e.g. an extremely short/throttled flight where
      // onUpdate never got a frame past its handoff threshold) — in the
      // normal case idleHandoff.tween is already set by the time this
      // callback runs, so this just adopts that same tween rather than
      // creating a second one.
      const idleHandoff = { tween: null };
      tweenRef.current = playHeroFlightIntro(
        stage,
        startAngleDeg,
        durationSec,
        () => {
          tweenRef.current = idleHandoff.tween || startContinuousSpin(stage.spinRig, startAngleDeg, durationSec);
          applyVisibility();
        },
        idleHandoff
      );
      applyVisibility();
    };
  } else {
    tweenRef.current = startContinuousSpin(stage.spinRig, startAngleDeg, durationSec);
    if (lite) upgradeModel();
  }

  if (debugLabel) mountDebugPanel(rig.orientationGroup, rig.autoYawCorrection, debugConstantName);

  // Mobile hero stage deliberately gets no observer at all: `container`
  // (the original .hero-drone-stage element) is the wrong thing to watch
  // once the drone has visually handed off to the manifesto park spot, so
  // we don't even wire up isIntersecting for it. Desktop, and every other
  // stage (manifesto, cinematic), are completely unaffected — they keep
  // this exact IntersectionObserver-driven pause/resume as before.
  if ('IntersectionObserver' in window && !keepMobileHeroAlive) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          applyVisibility();
        });
      },
      { threshold: 0, rootMargin: '120px 0px 120px 0px' }
    );
    io.observe(visibilityTarget);
  }

  function render() {
    // Mobile hero stage: keep rendering regardless of `isVisible` — the
    // drone is visually parked over the manifesto section even while
    // `container` itself (up in the hero section) is scrolled off-screen.
    if (keepMobileHeroAlive || isVisible) {
      if (rig.animateProps) rig.animateProps(); // pervaneleri döndür
      if (companion) {
        if (companion.animateProps) companion.animateProps();
        companion.update(performance.now());
      }
      stage.render();
      return true;
    }
    return false;
  }

  function destroy() {
    if (tweenRef.current) tweenRef.current.kill();
    if (companion) companion.destroy();
    stage.destroy();
  }

  return { render, destroy, startIntro, setQualityScale: stage.setQualityScale };
}

/**
 * Boots the whole (three-stage) drone system: one stage per real container
 * found in the DOM. Safe to call once at startup; there is no
 * mobile/desktop split any more, so this never needs to be rebuilt on
 * resize/breakpoint changes.
 */
export async function initDroneStages() {
  // HIZLI YÜKLEME: Bu fonksiyon artık modelleri BEKLEMEDEN hemen döner.
  // Hero drone'u arka planda yüklenir ve hazır olunca sahneye girer; diğer
  // iki drone (manifesto + sinematik) yalnızca ekrana yaklaşınca yüklenir.
  const heroContainer = document.querySelector('.hero-drone-stage');
  const cinematicContainer = document.querySelector('.cinematic-drone-stage');
  const captureContainer = document.querySelector('.capture-drone-stage');

  const stages = [];
  let heroStartIntro = null;
  let introRequested = false;
  let introStarted = false;

  function tryStartIntro() {
    if (introRequested && heroStartIntro && !introStarted) {
      introStarted = true;
      heroStartIntro();
    }
  }

  // Bir konteyner ekrana yaklaşınca (≈ 1 ekran önce) bir kez çalıştırır.
  const heroSettled = Promise.race([
    new Promise((r) => window.addEventListener('havakare:hero-hd', r, { once: true })),
    new Promise((r) => setTimeout(r, 12000)),
  ]);
  async function whenNear(container, fn) {
    if (!container) return;
    await heroSettled; // diğer modeller hero dronuyla bant genişliği için yarışmasın
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    }, { rootMargin: isSlowConnection() ? '1400px 0px 1400px 0px' : '1000px 0px 1000px 0px' });
    io.observe(container);
  }

  // Yavaş / kopuk hatta model inmezse dron sonsuza dek kaybolmasın: artan beklemeyle
  // birkaç kez yeniden dener (droneModel.js başarısız indirmeyi önbellekten siler).
  function createStageWithRetry(container, opts, label, attempt = 0) {
    return createStage(container, opts).catch((err) => {
      if (attempt >= 3) throw err;
      console.warn(label + ' drone stage failed, retrying:', err);
      return new Promise((r) => setTimeout(r, 2500 * (attempt + 1)))
        .then(() => createStageWithRetry(container, opts, label, attempt + 1));
    });
  }

  function addStage(container, opts, label) {
    createStageWithRetry(container, opts, label)
      .then((st) => { stages.push(st); if (currentQuality !== 1) st.setQualityScale(currentQuality); })
      .catch((err) => console.error(label + ' drone stage failed:', err));
  }

  // Hero hazır olunca Mavic 3 modelini (1,7 MB) önceden indir + ayrıştır — ama hero videosu
  // akıcı oynayacak kadar tamponlandıktan SONRA (video ile bant genişliği için yarışmasın).
  // Video hiç gelmezse (veri tasarrufu, otomatik oynatma engeli) güvenlik süresiyle yine iner.
  // Kullanıcı o sırada bölüme yaklaşırsa whenNear zaten hemen yükler (aynı indirme paylaşılır).
  function prefetchLater() {
    if (!cinematicContainer && !captureContainer) return;
    const slow = isSlowConnection();
    let done = false;
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
    const go = () => { if (done) return; done = true; idle(() => preloadModel(LITE[MODEL_URL_MAVIC3]).then(() => preloadModel(MODEL_URL_MAVIC3)), { timeout: 3000 }); };
    window.addEventListener('havakare:video-ready', (e) => {
      if (e.detail === 'hero') setTimeout(go, slow ? 3000 : 1000);
    });
    setTimeout(go, slow ? 25000 : 12000);
  }

  if (heroContainer) {
    createStageWithRetry(heroContainer, {
      startAngleDeg: HERO_START_ANGLE_DEG,
      durationSec: HERO_SPIN_DURATION_SEC,
      modelUrl: MODEL_URL_MINI3,
      manualOrientationOffsetY: MANUAL_ORIENTATION_OFFSET_Y,
      debugLabel: 'hero',
      debugConstantName: 'MANUAL_ORIENTATION_OFFSET_Y',
      stageKey: 'mini3Pro',
      flightIntro: true,
    }, 'Hero')
      .then((heroStage) => {
        stages.push(heroStage);
        if (currentQuality !== 1) heroStage.setQualityScale(currentQuality);
        heroStartIntro = heroStage.startIntro;
        tryStartIntro();
        prefetchLater();
      })
      .catch((err) => { console.error('Hero drone stage failed:', err); prefetchLater(); });
  }

  // Manifesto: mobilde hiç oluşturulmaz (bkz. yukarıdaki MOBILE notu).
  if (captureContainer && !isMobileViewport()) {
    whenNear(captureContainer, () =>
      addStage(captureContainer, {
        startAngleDeg: MANIFESTO_START_ANGLE_DEG,
        durationSec: MANIFESTO_SPIN_DURATION_SEC,
        modelUrl: MODEL_URL_MAVIC3,
        manualOrientationOffsetY: MANUAL_ORIENTATION_OFFSET_Y_MAVIC3,
        debugLabel: 'manifesto',
        debugConstantName: 'MANUAL_ORIENTATION_OFFSET_Y_MAVIC3',
        stageKey: 'manifesto',
        }, 'Manifesto')
    );
  }

  if (cinematicContainer) {
    whenNear(cinematicContainer, () =>
      addStage(cinematicContainer, {
        startAngleDeg: CINEMATIC_START_ANGLE_DEG,
        durationSec: CINEMATIC_SPIN_DURATION_SEC,
        modelUrl: MODEL_URL_MAVIC3,
        manualOrientationOffsetY: MANUAL_ORIENTATION_OFFSET_Y_MAVIC3,
        dark: true,
        debugLabel: 'cinematic',
        debugConstantName: 'MANUAL_ORIENTATION_OFFSET_Y_MAVIC3',
        stageKey: 'mavic3',
        }, 'Cinematic')
    );
  }

  // Filo kartları ("Her çekime doğru drone."): tek renderer, kartlar görünürken çizilir.
  // Çizim bu dosyadaki stages listesine girdiği için kare hızı ve kalite kararları ortaktır.
  whenNear(document.querySelector('.fleet-grid'), () => {
    import('./fleetStage.js')
      .then(({ initFleetStage }) => initFleetStage())
      .then((st) => {
        if (!st) return;
        stages.push(st);
        if (currentQuality !== 1) st.setQualityScale(currentQuality);
      })
      .catch((err) => console.error('Fleet stage failed:', err)); // kartlarda fotoğraflar kalır
  });

  function render() {
    let drew = false;
    for (let i = 0; i < stages.length; i++) drew = stages[i].render() || drew;
    return drew; // loop.js: hiçbir sahne görünmüyorsa kalite ölçülmez
  }

  // Yavaş cihazlarda çözünürlüğü kademeli düşürür (stage'ler sonradan eklenebildiği için
  // son ölçek saklanır ve yeni gelen stage'e de uygulanır).
  let currentQuality = 1;
  function setQuality(scale) {
    currentQuality = scale;
    stages.forEach((s) => s.setQualityScale && s.setQualityScale(scale));
  }

  function destroy() {
    stages.forEach((s) => s.destroy());
  }

  // main.js çağırır; hero modeli henüz inmediyse hazır olunca otomatik başlar.
  function startHeroIntro() {
    introRequested = true;
    tryStartIntro();
  }

  return { render, destroy, startHeroIntro, setQuality, getQuality: () => currentQuality };
}
