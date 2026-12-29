const V='613f4d217d62',C='ta-'+V,F=['./','index.html','manifest.json','icon.png',V+'.bin'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ta-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
 if(u.pathname.endsWith('.apk'))return;
 if(u.pathname.endsWith('.bin'))return e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
 e.respondWith(Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(j,4000))]).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./')).then(r=>r||fetch(e.request))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(Promise.all([self.registration.showNotification('Навчання',{body:d.b||'Є нове в додатку.',icon:'icon.png',tag:d.b||'n',renotify:true,data:d.u||'#home'}),self.clients.matchAll({type:'window'}).then(l=>l.forEach(c=>c.postMessage('pull')))]))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(c=>c.url.startsWith(self.registration.scope));if(c){c.postMessage('pull');return c.focus()}return self.clients.openWindow('./')}))});
