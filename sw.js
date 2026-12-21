const CACHE_VERSION = 'tdw-v7.5-pwa1';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './data/events.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Network-first: always try the network, fall back to the last cached copy when offline.
async function networkFirst(req, fallbackKey) {
  const cache = await caches.open(CACHE_VERSION);
  try {
    const res = await fetch(req);
    if (res && res.ok) {
      await cache.put(req, res.clone());
      if (fallbackKey) await cache.put(fallbackKey, res.clone());
    }
    return res;
  } catch (err) {
    const cached = (await cache.match(req)) || (fallbackKey ? await cache.match(fallbackKey) : null);
    if (cached) return cached;
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isHtmlNavigation = req.mode === 'navigate' ||
    ((req.headers.get('accept') || '').includes('text/html') &&
      (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')));
  if (isHtmlNavigation) {
    event.respondWith(networkFirst(req, './index.html'));
    return;
  }

  if (url.pathname.endsWith('/data/events.json') || url.pathname.endsWith('/manifest.webmanifest')) {
    event.respondWith(networkFirst(req));
    return;
  }

  // Icons and other static files: cache-first with network fallback.
  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      } catch (err) {
        return new Response('', { status: 504, statusText: 'Offline' });
      }
    })
  );
});
