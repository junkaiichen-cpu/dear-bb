const VERSION='dear-kui-v099';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('dear-bb')||k.startsWith('dear-kui'))await caches.delete(k);await self.clients.claim()})()));
// Never cache authenticated HTML/API/media responses or private content.
self.addEventListener('push',e=>{let p={};try{p=e.data?.json()||{}}catch{};const test=p.tag==='kui-test';e.waitUntil(self.registration.showNotification('dear. kui',{body:test?'后台通知测试成功。':'小屋里有新消息，方便的时候再来看看。',icon:'./icon-192.png',badge:'./icon-192.png',tag:test?'kui-test':'kui-new',renotify:false,data:{url:self.registration.scope}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const url=self.registration.scope;const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const tab of tabs){if(tab.url.startsWith(url)){await tab.focus();tab.postMessage({type:'kui-push-open'});return}}await self.clients.openWindow(url)})())});
