const CACHE_NAME='alarma-v5';
const FILES=['./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES).catch(()=>{})));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('./index.html'))));});
self.addEventListener('message',e=>{
  if(e.data.type==='SHOW_STATUS')
    self.registration.showNotification(e.data.title,{body:e.data.body,icon:'./icon-192.png',tag:'sleep-status',silent:true,requireInteraction:false});
  else if(e.data.type==='CLOSE_STATUS')
    self.registration.getNotifications({tag:'sleep-status'}).then(ns=>ns.forEach(n=>n.close()));
});