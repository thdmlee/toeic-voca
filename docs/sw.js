const C='toeic-0896362bb0',A='toeic-audio-34861f83f5',F=['./','words.js','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('toeic-')&&x!==C&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  if(e.request.url.endsWith('.bin'))return e.respondWith(caches.open(A).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
  e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
