// Cricket Darshak 3D - v4: hamesha sabse naya version. Phone me rakhi copy tabhi khulti hai jab wo sabse nayi ho, ya net na ho.
const CACHE='cd3d-v4';
const CORE=['./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const tag=r=>r?(r.headers.get('etag')||r.headers.get('last-modified')||'').replace(/^W\//,'').replace(/-gzip"?$/,'"'):'';
const bust=k=>k+'?t='+Date.now();
const wait=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(new Error('slow')),ms))]);
const head=k=>fetch(bust(k),{method:'HEAD',cache:'no-store'});
async function pull(k){const r=await fetch(bust(k),{cache:'no-store'});if(!r.ok)throw new Error('http '+r.status);return r;}
let busy=null;
// peeche se jaancho: naya ho to poora download karke page ko batao
function check(k){return busy||(busy=(async()=>{try{const c=await caches.open(CACHE),old=await c.match(k),h=await head(k);if(!h.ok||!tag(h))return;if(!old||tag(h)!==tag(old)){let r=null;if(!old){r=await fetch(k,{cache:'force-cache'});if(!r.ok||tag(r)!==tag(h))r=null;}await c.put(k,r||await pull(k));}for(const w of await self.clients.matchAll({type:'window'}))w.postMessage({cd:'ver',tag:tag(h)});}catch(_){}finally{busy=null;}})());}
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('message',e=>{if(e.data&&e.data.cd==='check'){const u=new URL(e.source.url);e.waitUntil(check(u.origin+u.pathname));}});
async function page(e){const u=new URL(e.request.url),k=u.origin+u.pathname,c=await caches.open(CACHE),old=await c.match(k);
  if(old){let h;try{h=await wait(head(k),6000);}catch(_){e.waitUntil(check(k));return old;}
    if(!h.ok||!tag(h)||tag(h)===tag(old))return old;}
  try{const r=await pull(k),cp=r.clone();e.waitUntil(c.put(k,cp).catch(()=>{}));return r;}catch(x){if(old)return old;return fetch(e.request);}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin||u.pathname.endsWith('.apk')||u.pathname.endsWith('sw.js'))return;
  if(r.mode==='navigate'){e.respondWith(page(e));return;}
  if(u.pathname.endsWith('.html')||u.pathname.endsWith('/'))return;
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;})));});
