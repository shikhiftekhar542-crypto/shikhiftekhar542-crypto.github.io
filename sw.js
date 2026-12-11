// Offline cache band: game sirf internet se chalega
var OFF='<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#061230;color:#fff;font-family:sans-serif;text-align:center"><div style="padding:24px;max-width:320px;width:100%"><h2 style="margin:0 0 8px">Aap offline ho</h2><p style="opacity:.8;margin:0 0 16px">Internet chalu karke Retry dabao</p><button onclick="location.reload()" style="margin-top:12px;width:100%;padding:12px;font-size:16px;border:0;border-radius:8px;background:#ffb300;font-weight:700">Retry</button></div><script>addEventListener("online",function(){location.reload()})<\/script></body></html>';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(new Request(e.request,{cache:'no-store'})).catch(function(){
    return e.request.mode==='navigate'?new Response(OFF,{headers:{'Content-Type':'text/html; charset=utf-8'}}):Response.error();
  }));
});
