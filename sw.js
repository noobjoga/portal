// The site is now a simple landing page, not the old AGORA PWA.
// Remove the previous offline cache and unregister this worker.
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.map(key => caches.delete(key)));
  await self.registration.unregister();
  await self.clients.claim();
})()));
