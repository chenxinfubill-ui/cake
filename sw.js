// 先联网取最新版，连不上时用缓存
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(caches.open('cake').then(c=>fetch(e.request)
    .then(r=>{if(r.ok)c.put(e.request,r.clone());return r})
    .catch(()=>c.match(e.request))));
});
