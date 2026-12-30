// HAVAKARE — servis worker. Tekrar ziyarette dron, yazı tipi ve JS ağdan istenmez.
// ASSETS içeriğe göre adlandırılır (?h=...): içerik değişmediyse yeni yayında da önbellekte kalır.
const VERSION = '__VERSION__';
const ASSETS = __ASSETS__;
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
