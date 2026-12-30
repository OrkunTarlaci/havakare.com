// HAVAKARE — servis worker. Tekrar ziyarette dron, yazı tipi ve JS ağdan istenmez.
// ASSETS içeriğe göre adlandırılır (?h=...): içerik değişmediyse yeni yayında da önbellekte kalır.
const VERSION = '20261231-0203';
const ASSETS = ["./fonts/fraunces-italic.woff2?h=ce77e889","./dist/app.js?h=92bd14c4","./dist/fleetStage-S6TN3FZD.js","./dist/drones-DNEJV7Z6.js","./dist/chunk-OQ3O3CK7.js","./dist/chunk-56N57VPJ.js","./models/mini.glb?h=b9412568","./models/mini-lite.glb?h=f9493bc9","./models/mavic.glb?h=ba1e17fe","./models/mavic-lite.glb?h=8a4f4ce4","./models/fpv.glb?h=ca3dea96","./models/avata.glb?h=742953c5","./images/hero-tel.avif?h=0df1bd86","./images/hero-960.avif?h=b275521c","./images/hero-1600.avif?h=a00bd733","./fonts/fraunces.woff2?h=3103c8e5","./fonts/manrope.woff2?h=9a01eda2","./fonts/jetbrains.woff2?h=c0764e42","./images/hero-1600.webp?h=d8f6b434","./images/manifesto-1600.webp?h=db8c66ab","./images/cinematic-1600.webp?h=b8ca064b","./images/hero-960.webp?h=207fe30a","./images/manifesto-tall.webp?h=4a74a807","./images/cinematic-tall.webp?h=345874ba","./images/havakare-logo.avif?h=44305fd1","./images/havakare-logo.webp?h=b1ab7008","./images/hero-still-tel.webp?h=f27766dd","./images/hero-still-pc.webp?h=80e916d9","./images/fpv-aksiyon-drone.webp?h=89e2c58c","./images/avata-360.webp?h=a2963f16","./images/mavic-2s.webp?h=0308271a","./images/mini-5-pro.webp?h=9b6c2b15"];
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
  // İçerik adresli dosyalar: önce önbellek. Videolar hariç — onlar ağır, tarayıcının HTTP önbelleğinde kalır.
  if ((url.searchParams.has('h') || url.pathname.includes('/dist/')) && !url.pathname.startsWith('/video/')) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
  }
});
