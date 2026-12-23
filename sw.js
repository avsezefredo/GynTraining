// Service worker opcional: só é usado quando o app está hospedado em https (nunca em file://).
var C='gyn-treino-v7';
var FILES=['./','./index.html','./alimentos.js','./versiculos.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(FILES.map(function(f){return c.add(new Request(f,{cache:'reload'})).catch(function(){});}));}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  /* confere sempre com o servidor: sem isto o navegador pode devolver a versão antiga por alguns minutos */
  var own=e.request.url.indexOf(self.location.origin)===0;
  e.respondWith((own?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp);});}return r;}).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match('./index.html');});}));
});
