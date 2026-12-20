// Retire the old root-scoped reader after the site moved to /academic/.
// Only the new, narrower registration handles protected content.
self.addEventListener("install",event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event => event.waitUntil((async () => {
  await self.clients.claim();
  await self.registration.unregister();
  const pages = await self.clients.matchAll({type:"window"});
  for(const page of pages) page.postMessage({type:"halk-root-retired"});
})()));
