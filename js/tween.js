// ==========================================================================
// HAVAKARE — tween.js
// Dronların kullandığı kadar animasyon: saat (ticker), to() ve timeline(). GSAP'ın sitede
// kullanılan bölümünün karşılığıdır (aynı adlar, aynı eğriler), 28 KB yerine 1 KB iner.
// ==========================================================================

const EASE = {
  none: (t) => t,
  'power1.in': (t) => t * t,
  'power1.out': (t) => t * (2 - t),
  'sine.inOut': (t) => (1 - Math.cos(Math.PI * t)) / 2,
};

const listeners = new Set();
let last = 0;
let delta = 1000 / 60;
let raf = 0;

function frame(now) {
  raf = requestAnimationFrame(frame);
  delta = now - last;
  last = now;
  if (delta > 500 || delta <= 0) delta = 33; // sekme dönüşü: uçuş kaldığı yerden sürer
  listeners.forEach((fn) => fn(delta / 1000));
}

const ticker = {
  add(fn) {
    listeners.add(fn);
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  },
  remove(fn) { listeners.delete(fn); },
  /** Son karenin, `fps` hızındaki bir kareye oranı. */
  deltaRatio: (fps) => (delta * fps) / 1000,
};

function timeline({ delay = 0, onComplete } = {}) {
  const parts = [];
  let time = -delay;
  let end = 0;
  let paused = false;

  function tick(dt) {
    if (paused) return;
    time += dt;
    if (time < 0) return;
    for (const p of parts) {
      if (p.done || time < p.at) continue;
      if (!p.from) p.from = p.keys.map((k) => parseFloat(p.target[k]) || 0);
      let t = (time - p.at) / p.duration;
      if (p.repeat) t %= 1;
      else if (t >= 1) { t = 1; p.done = true; }
      const e = p.ease(t);
      p.keys.forEach((k, i) => { p.target[k] = p.from[i] + (p.vars[k] - p.from[i]) * e; });
      if (p.onUpdate) p.onUpdate();
    }
    if (time >= end) {
      ticker.remove(tick);
      if (onComplete) onComplete();
    }
  }

  const tl = {
    to(target, { duration, ease, repeat, onUpdate, ...vars }, at = 0) {
      parts.push({ target, duration, ease: EASE[ease], repeat, onUpdate, vars, keys: Object.keys(vars), at });
      end = Math.max(end, repeat ? Infinity : at + duration);
      return tl;
    },
    time: () => Math.min(Math.max(time, 0), end),
    play() { paused = false; },
    pause() { paused = true; },
    kill() { ticker.remove(tick); },
  };
  ticker.add(tick);
  return tl;
}

/** repeat: -1 → kesintisiz sürer. */
const to = (target, vars) => timeline().to(target, vars);

export const gsap = { ticker, timeline, to };
