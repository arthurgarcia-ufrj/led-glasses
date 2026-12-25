// Newest page when online, the last saved copy when there is no signal.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open('panel');
    try {
      const r = await fetch(e.request, {signal: AbortSignal.timeout(5000)});
      if (r.ok) await cache.put(e.request, r.clone());
      return r;
    } catch { return await cache.match(e.request) || Response.error(); }
  })());
});
