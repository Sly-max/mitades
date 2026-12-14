const C="mitades-v3";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.json","icon-192.png","icon-512.png"].map(u=>new Request(u,{cache:"reload"})))));});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
// primero lo guardado: sigue funcionando aunque se apague la página
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
