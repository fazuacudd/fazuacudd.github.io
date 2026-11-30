/* Disk Label · página del celular: siempre pide lo último a internet; sin señal, muestra lo último que se vio */
var C='disklabel-v1';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res})
    .catch(function(){return caches.match(r).then(function(m){return m||(r.mode==='navigate'?caches.match(r,{ignoreSearch:true}):undefined)}).then(function(m){return m||Response.error()})}));
});
