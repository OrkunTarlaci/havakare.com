// ==========================================================================
// HAVAKARE — loop.js
// Tek çizim döngüsü ve uyarlamalı kalite. Cihaz yetişemezse önce kare hızı düşer
// (60 → 30; hareketler zaman tabanlıdır, hızları değişmez), sonra çözünürlük kademeli iner.
//
// Tarayıcı, 30 kare/sn'lik video oynarken ekran yenilemesini kendisi 30'a indirebilir. Düzenli
// 33 ms "yavaş cihaz" değildir; bu yüzden karar yalnızca kareler DÜZENSİZSE ya da 38 ms'yi
// aşıyorsa verilir ve iki ölçüm üst üste kötü olmalıdır.
// ==========================================================================

import { gsap } from '../vendor/gsap.min.js';
import { GL } from './device.js';

const STEPS = GL.fps <= 30
  ? [[1, 30], [0.85, 30], [0.7, 30]]
  : [[1, 60], [1, 30], [0.85, 30], [0.7, 30]]; // [çözünürlük, kare/sn]
const KEY = 'hk-quality-v2';

function load() {
  try { return Math.min(STEPS.length - 1, Math.max(0, parseInt(localStorage.getItem(KEY), 10) || 0)); } catch (_) { return 0; }
}
function save(level) {
  try { localStorage.setItem(KEY, String(level)); } catch (_) { /* gizli sekme */ }
}

export function startLoop(system) {
  // Önceki ziyarette inilen basamağın bir üstünden başla: geçici takılma kendini toplar.
  let level = Math.max(0, load() - 1);
  let quietUntil = performance.now() + 3000;
  let last = 0;
  let times = [];
  let bad = 0;
  let raw = 0; // ekranın gerçek yenileme aralığı (yumuşatılmış ms)
  let lastRaw = 0;
  let calm = 0;
  let retries = 2;

  const apply = () => system.setQuality(STEPS[level][0]);
  if (level) apply();

  document.addEventListener('visibilitychange', () => { times = []; quietUntil = performance.now() + 2500; });

  function judge(now) {
    const fps = STEPS[level][1];
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    const jitter = Math.sqrt(times.reduce((a, b) => a + (b - avg) ** 2, 0) / times.length);
    times = [];
    // Yalnızca kare hızı düşmüşse ve ekran yine rahatça 60'ta yenileniyorsa bir daha dene.
    if (level === 1 && fps === 30 && STEPS[1][0] === 1 && retries && raw < 18 && ++calm >= 6) {
      retries--; calm = 0; level = 0; save(0);
      return;
    }
    const slow = fps === 60 ? avg > 38 || (avg > 22 && jitter > 9) : avg > 44;
    bad = slow ? bad + 1 : 0;
    if (bad < 2 || level === STEPS.length - 1) return;
    bad = 0;
    level++;
    save(level);
    apply();
    quietUntil = now + 1500;
  }

  gsap.ticker.add(() => {
    const now = performance.now();
    if (document.hidden) { last = 0; lastRaw = 0; return; }
    if (lastRaw) raw += (Math.min(now - lastRaw, 100) - raw) * 0.05;
    lastRaw = now;
    if (now - last < 1000 / (STEPS[level][1] + 2) - 1) return;
    const drew = system.render();
    if (last && drew && now > quietUntil) {
      times.push(now - last);
      if (times.length >= STEPS[level][1]) judge(now);
    }
    last = now;
  });
}
