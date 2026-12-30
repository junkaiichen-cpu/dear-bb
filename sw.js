const VERSION='dear-kui-v095';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('dear-bb')||k.startsWith('dear-kui'))await caches.delete(k);await self.clients.claim()})()));
// Intentionally no fetch cache: never cache private content or API responses.
