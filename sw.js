const CACHE='khata-v1';
const FB='https://www.gstatic.com/firebasejs/13.4.0/firebase-';
const FILES=['./','index.html','config.js','manifest.json','icon.svg',FB+'app.js',FB+'auth.js',FB+'firestore.js',
'https://cdn.jsdelivr.net/npm/nepali-date-converter@3.3.4/dist/nepali-date-converter.umd.js'];
const HOSTS=[self.location.hostname,'www.gstatic.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Network first so updates arrive; cached copy when offline
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!HOSTS.includes(new URL(r.url).hostname))return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}
    return res;
  }).catch(()=>caches.match(r,{ignoreVary:true}).then(hit=>hit||Response.error())));
});
