// Network first. Keeps only the app's own files for offline use, never products, photos or sign-in pages.
const CACHE='skapet-v1',SHELL=['/','/style.css','/app.js','/manifest.webmanifest','/icon-192.png','/icon-512.png','/icon-apple.png'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!SHELL.includes(u.pathname))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const c=r.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(u.pathname,c)))}return r}).catch(async()=>(await caches.match(u.pathname))||Response.error()));
});
