// ASTRAL HEARTH PWA Service Worker (v8.0.0 EXPEDITION & FINALE — ETag no-cache for code, instant updates!)
const CACHE_NAME = 'astral-hearth-v800';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles/hearth.css?v=800',
  './src/main.js?v=800',
  './src/data/expeditionExpansion70.js',
  './assets/custom/manifest.json',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        CORE_ASSETS.map((u) => fetch(u, { cache: 'no-cache' }).then((r) => r.ok && cache.put(u, r)).catch(() => {}))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Images: Cache-first (fast & offline). HTML/JS/CSS/JSON: Network-first with cache:'no-cache' (bypasses GH Pages 10-min HTTP cache!)
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isImage = /\.(jpg|jpeg|png|webp|svg|ico)$/i.test(url.pathname);
  if (isImage) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(new Request(req.url, { cache: 'no-cache' }))
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
  );
});
