/* Pub Golf service worker: keeps the app itself on the phone so it opens with no signal.
   App files are fetched fresh when there's signal (so updates arrive straight away) and
   fall back to the saved copy when there isn't. Scorecard data is never cached here;
   the app keeps its own copy and syncs it. */
const CACHE='pubgolf-v1';
const SHELL=['./','index.html','config.js','drinks.js','avatars.js','manifest.webmanifest','icons/icon-192.png','icons/apple-touch-icon.png',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  const same=u.origin===self.location.origin;
  const cdn=u.hostname==='cdn.jsdelivr.net'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(!same&&!cdn)return; /* Supabase, maps etc. go straight to the network */
  if(same&&u.pathname.endsWith('/sw.js'))return;
  const key=same?new Request(u.origin+u.pathname):req;
  if(cdn&&u.hostname!=='fonts.googleapis.com'){ /* versioned files never change: cache first */
    e.respondWith(caches.match(key).then(r=>r||fetch(req).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(key,cp))}return res})));return}
  e.respondWith((async()=>{
    try{
      const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),6000);
      const res=await fetch(same?new Request(req.url,{cache:'no-cache',signal:ctl.signal}):req,same?undefined:{signal:ctl.signal});clearTimeout(t);
      if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(key,cp))}
      return res;
    }catch(err){
      const hit=await caches.match(key)||(req.mode==='navigate'?await caches.match(new Request(self.location.origin+self.location.pathname.replace(/sw\.js$/,''))):null);
      if(hit)return hit;throw err;
    }
  })());
});
