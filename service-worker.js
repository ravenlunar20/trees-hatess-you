const CACHE='trees-hate-you-v1';
const CORE=[
 './','./index.html','./manifest.webmanifest','./service-worker.js',
 './Build/TreesHateYou_Web.loader.js',
 './Build/TreesHateYou_Web.framework.js',
 './Build/TreesHateYou_Web.data',
 './Build/TreesHateYou_Web.wasm',
 './TemplateData/style.css','./TemplateData/unity-logo-dark.png',
 './TemplateData/progress-bar-empty-dark.png','./TemplateData/progress-bar-full-dark.png'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 for(const url of CORE){const response=await fetch(url,{cache:'reload'});if(!response.ok)throw new Error('Gagal menyimpan '+url+' ('+response.status+')');await cache.put(url,response);}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
 event.respondWith((async()=>{
  const cached=await caches.match(req);if(cached)return cached;
  try{const response=await fetch(req);if(response.ok){const cache=await caches.open(CACHE);cache.put(req,response.clone());}return response;}
  catch(e){return new Response('Konten belum tersedia offline. Buka game saat online sekali lagi.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
 })());
});
