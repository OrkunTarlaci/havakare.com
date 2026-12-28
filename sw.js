// HAVAKARE — servis worker. Tekrar ziyarette dron, yazı tipi ve JS ağdan istenmez.
// ASSETS içeriğe göre adlandırılır (?h=...): içerik değişmediyse yeni yayında da önbellekte kalır.
const VERSION = '20261229-0150';
const ASSETS = ["./dist/app.js?h=012ab413","./dist/fleetStage-M2VKORBL.js","./dist/drones-D7DQ34RJ.js","./dist/chunk-5XSC2CXY.js","./dist/chunk-MSP6267A.js","./models/dji_mini_3_pro.glb?h=915f2ea2","./models/dji_mavic_3.glb?h=015baf0d","./models/fpv.glb?h=a2a63b43","./models/avata.glb?h=b20d7eaf","./images/hero-960.webp?h=e6f3b378","./images/hero-1600.webp?h=f78b3f28","./fonts/fraunces.woff2?h=8643c145","./fonts/manrope.woff2?h=b0a33fac","./fonts/fraunces-italic.woff2?h=ce77e889","./fonts/jetbrains.woff2?h=905aba3f","./images/manifesto-1600.webp?h=123e1bcd","./images/cinematic-1600.webp?h=2ff7ceae","./images/manifesto-tall.webp?h=e97c9ce4","./images/cinematic-tall.webp?h=078322aa","./images/havakare-logo.webp?h=b1ab7008","./images/hero-drone-poster.webp?h=9e6c778b","./images/fpv-aksiyon-drone.webp?h=89e2c58c","./images/avata-360.webp?h=a2963f16","./images/mavic-2s.webp?h=0308271a","./images/mini-5-pro.webp?h=9b6c2b15"];
const CACHE = 'hk-assets';
const PAGE = 'hk-page';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  const keep = new Set(ASSETS.map((u) => new URL(u, self.location).href));
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && k !== PAGE) await caches.delete(k);
    const cache = await caches.open(CACHE);
    for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
    await self.clients.claim();
  })());
});

// Sayfa, kendi indirdiği dosyaları bildirir; HTTP önbelleğinden alınır, ek veri harcanmaz.
self.addEventListener('message', (e) => {
  if (!e.data || e.data.type !== 'precache') return;
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all((e.data.urls || []).map(async (u) => {
    if (!(await c.match(u))) await c.add(u).catch(() => {});
  }))));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || req.headers.has('range')) return;

  // Sayfa: önce ağ (güncel kalsın), internet yoksa son başarılı kopya.
  if (req.mode === 'navigate') {
    const home = new URL('./', self.location).href;
    e.respondWith(fetch(req).then((res) => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(PAGE).then((c) => c.put(home, copy)); }
      return res;
    }).catch(() => caches.match(home)));
    return;
  }
  // İçerik adresli dosyalar: önce önbellek.
  if (url.searchParams.has('h') || url.pathname.includes('/dist/')) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
  }
});
