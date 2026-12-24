/* ZMS 56: a worker that takes itself out.

   Anyone who opened the app on this host before the move still has a worker
   registered at /, and that one can keep serving the old app from its cache.
   This script replaces it: it takes over at once, deletes every cache, claims
   the open pages and then unregisters itself, so the next visit is answered by
   the network and shows the notice. It never caches anything, and it has no
   fetch handler, so nothing is served through it. */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (name) { return caches.delete(name); }));
    } catch (e) {}
    try { await self.clients.claim(); } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
  })());
});
