const C='tessere-v1',F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const n=fetch(e.request).then(res=>{if(res.ok){const k=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return res});e.waitUntil(n.catch(()=>{}));e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||n))});
