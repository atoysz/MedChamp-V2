const CACHE_NAME = 'medchamp-v2-7';
const ANATOLAB_MODEL_CACHE = 'anatolab-models-v1';

// Strictly core MedChamp shell assets — NEVER precache .glb, /models/, or /draco/ at install time.
const CORE_ASSETS = [
  '/',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-192.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png',
  '/favicon-32x32.png',
  '/favicon.ico',
];

function isAnatoLabAssetPath(pathname) {
  return (
    pathname.endsWith('.glb') ||
    pathname === '/models/manifest.json' ||
    pathname.startsWith('/draco/')
  );
}

async function notifyAnatoLabCacheHit(clientId, pathname) {
  const payload = {
    type: 'ANATOLAB_CACHE_HIT',
    pathname,
    cacheName: ANATOLAB_MODEL_CACHE,
  };
  try {
    if (clientId) {
      const client = await self.clients.get(clientId);
      if (client) {
        client.postMessage(payload);
        return;
      }
    }
    const windowClients = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: false,
    });
    for (const c of windowClients) {
      c.postMessage(payload);
    }
  } catch {
    // Ignore client messaging errors
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_NAME && k !== ANATOLAB_MODEL_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  // Never intercept Vite dev server / HMR / source module requests
  if (
    url.pathname.startsWith('/@') ||
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/src/') ||
    url.searchParams.has('v')
  ) {
    return;
  }

  // On-demand runtime Cache-First for AnatoLab .glb models, manifest, and Draco decoders
  if (isAnatoLabAssetPath(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(ANATOLAB_MODEL_CACHE);
        const cached = await cache.match(url.href);
        if (cached) {
          void notifyAnatoLabCacheHit(event.clientId, url.pathname);
          return cached;
        }

        const resp = await fetch(request);
        const contentType = (resp.headers.get('content-type') || '').toLowerCase();
        if (
          resp &&
          resp.ok &&
          resp.type === 'basic' &&
          !contentType.includes('text/html')
        ) {
          try {
            await cache.put(url.href, resp.clone());
          } catch {
            // Ignore quota or transient cache write failures
          }
        }
        return resp;
      })()
    );
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((resp) => {
          if (resp && resp.ok && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return resp;
        })
        .catch(() =>
          caches.match('/').then((cached) => cached || new Response('Offline', { status: 503 }))
        )
    );
    return;
  }

  if (url.pathname === '/manifest.webmanifest') {
    event.respondWith(
      fetch(request)
        .then((resp) => {
          if (resp && resp.ok && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return resp;
        })
        .catch(() =>
          caches
            .match(request)
            .then((cached) => cached || new Response('{}', { status: 503 }))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return resp;
      });
    })
  );
});
