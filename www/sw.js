const C='vivres-v2';
const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
// copie « propre » : une page ne peut pas être servie avec l'indicateur « redirigée »
const clean=async r=>{if(!r||!r.redirected)return r;const b=await r.blob();return new Response(b,{status:200,statusText:'OK',headers:r.headers})};
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const c=await caches.open(C);
 for(const u of A){try{const r=await fetch(u,{cache:'reload',redirect:'follow'});if(r.ok)await c.put(u,await clean(r))}catch(x){}}
 self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!='GET')return;
 if(r.mode=='navigate'){
  e.respondWith((async()=>{
   const c=await caches.open(C);
   try{
    const res=await Promise.race([fetch(r.url,{redirect:'follow'}),new Promise((_,ko)=>setTimeout(ko,4000))]);
    const cl=await clean(res);
    if(res.ok){c.put('./',cl.clone());c.put('index.html',cl.clone())}
    return cl;
   }catch(err){
    return (await c.match('./'))||(await c.match('index.html'))||Response.error();
   }
  })());
  return;
 }
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res&&(res.ok||res.type=='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>h)));
});
