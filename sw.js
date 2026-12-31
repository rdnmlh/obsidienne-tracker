// Garde l'appli disponible hors ligne (réseau d'abord, cache en secours)
self.addEventListener("fetch",ev=>{const u=new URL(ev.request.url);if(ev.request.method!=="GET"||u.origin!==location.origin)return;ev.respondWith(fetch(ev.request).then(r=>{const c=r.clone();caches.open("obsidienne").then(k=>k.put(ev.request,c));return r}).catch(()=>caches.match(ev.request)))});
self.addEventListener("notificationclick",ev=>{ev.notification.close();ev.waitUntil(clients.matchAll({type:"window"}).then(l=>l[0]?l[0].focus():clients.openWindow("./")))});

// Mise en cache dès l'installation
self.addEventListener("install",ev=>{self.skipWaiting();ev.waitUntil(caches.open("obsidienne").then(k=>k.addAll(["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","three.min.js"])))});
