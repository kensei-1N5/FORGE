const prefix='forge-'+self.registration.scope+'-',key=prefix+'1.2.0'
const files=['./','./index.html','./manifest.webmanifest','./icons/canape-192.png','./icons/canape-512.png','./icons/canape-180.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).pathname===new URL(e.request.url).pathname))return
 e.respondWith(caches.open(key).then(async c=>{try{let r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch{return await c.match(e.request,{ignoreSearch:true})||Response.error()}}))
})
