// Garde l'appli disponible hors ligne (réseau d'abord, cache en secours)
self.addEventListener("fetch",ev=>{if(ev.request.method!=="GET")return;ev.respondWith(fetch(ev.request).then(r=>{const c=r.clone();caches.open("obsidienne").then(k=>k.put(ev.request,c));return r}).catch(()=>caches.match(ev.request)))});
