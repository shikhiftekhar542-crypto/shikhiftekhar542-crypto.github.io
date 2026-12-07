// Cricket Darshak 3D - v3: game ek baar download, phir turant khule. Naya version aane par hi dobara download.
const CACHE='cd3d-v3';
const CORE=['./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{}))))
  .then(async()=>{try{const c=await caches.open(CACHE),k=new URL('./',location.href).href;if(!await c.match(k)){const r=await fetch(k,{cache:'force-cache'});if(r.ok)await c.put(k,r);}}catch(_){}}).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
const tag=r=>r&&(r.headers.get('etag')||r.headers.get('last-modified')||'').replace(/^W\//,'').replace(/-gzip"?$/,'"');
const wait=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(new Error('slow')),ms))]);
async function page(e){const u=new URL(e.request.url),key=u.origin+u.pathname,c=await caches.open(CACHE),old=await c.match(key);
  if(old){try{const h=await wait(fetch(key,{method:'HEAD',cache:'no-store'}),2500);if(!h.ok||!tag(h)||tag(h)===tag(old))return old;}catch(_){return old;}}
  try{const res=await fetch(key,{cache:'no-cache'});if(res.ok){const cp=res.clone();e.waitUntil(c.put(key,cp).catch(()=>{}));}return res;}catch(x){if(old)return old;throw x;}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin||u.pathname.endsWith('.apk')||u.pathname.endsWith('sw.js'))return;
  if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){e.respondWith(page(e));return;}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;})));});
