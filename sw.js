const V='7a61b1879bbd',C='ta-'+V,F=['./','index.html','manifest.json','icon.png',V+'.bin'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ta-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
 if(u.pathname.endsWith('.bin'))return e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
 e.respondWith(Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(j,4000))]).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./')).then(r=>r||fetch(e.request))))});
