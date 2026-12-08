// Cricket Darshak 3D - v5: hamesha sabse naya version. Net slow ho to purana nahi khulta, ruk kar naya lata hai. App ke andar ka bahut purana game bhi nahi khulta.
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
// net slow/band: chhota sa intezaar wala page (status 200, isliye app apna purana andar wala game nahi kholta)
function rest(old){const h=`<!DOCTYPE html><html lang="hi-Latn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cricket Darshak 3D</title><style>html,body{margin:0;height:100%;background:#0a1d4a;color:#fff;font:600 16px/1.5 Arial,sans-serif}body{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 20px;box-sizing:border-box}i{width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#ff7a6b,#b3121b 60%,#5c0716);animation:s 1s linear infinite;border:2px dashed #fff;box-sizing:border-box}@keyframes s{to{transform:rotate(360deg)}}b{font-size:21px;margin-top:14px}button{margin:14px 6px 0;min-height:46px;padding:0 20px;border:0;border-radius:12px;font:800 15px Arial,sans-serif;background:#ffd23f;color:#0a1d4a}#k{background:#24407f;color:#fff;display:none}</style></head><body><i></i><b id="t">Naya version la rahe hain...</b><span id="m">Net thoda slow hai. Band mat karo, apne aap khulega.</span><div><button id="r">Dobara try karo</button><button id="k">Phone me rakha game kholo</button></div><script>var go=function(){location.replace(location.pathname+'?new=1'+location.hash)};document.getElementById('r').onclick=go;document.getElementById('k').onclick=function(){location.replace(location.pathname+'?keep=1')};${old?"setTimeout(function(){document.getElementById('k').style.display='inline-block'},6000);":""}(function f(){if(!navigator.onLine){document.getElementById('t').textContent='Internet band hai';document.getElementById('m').textContent='Net chalu karo, game apne aap khulega.';}var c=window.AbortController?new AbortController():null,x=setTimeout(function(){if(c)c.abort()},15000),n=function(){clearTimeout(x);setTimeout(f,3000)};fetch(location.pathname+'?t='+Date.now(),{method:'HEAD',cache:'no-store',signal:c?c.signal:undefined}).then(function(r){if(r.ok)go();else n();},n);})();</script></body></html>`;return new Response(h,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});}
async function page(e){const u=new URL(e.request.url),k=u.origin+u.pathname,c=await caches.open(CACHE),old=await c.match(k);
  if(old&&u.searchParams.has('keep')){e.waitUntil(check(k));return old;}
  if(old){if(!navigator.onLine){return old;}
    let h;try{h=await wait(head(k),u.searchParams.has('new')?25000:9000);}catch(_){return rest(1);}
    if(!h.ok||!tag(h)||tag(h)===tag(old))return old;}
  try{const r=await pull(k),cp=r.clone();e.waitUntil(c.put(k,cp).catch(()=>{}));return r;}catch(x){return old&&!navigator.onLine?old:rest(old);}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin||u.pathname.endsWith('.apk')||u.pathname.endsWith('sw.js')||r.mode!=='navigate'&&u.searchParams.has('t'))return;
  if(r.mode==='navigate'){e.respondWith(page(e));return;}
  if(u.pathname.endsWith('.html')||u.pathname.endsWith('/'))return;
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;})));});
