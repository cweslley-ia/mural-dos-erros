var CACHE_NAME = 'mural-erros-v1';
var ASSETS = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE_NAME).then(function(c) { return c.addAll(ASSETS); }));
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  // Apaga versões antigas do app; 'mural-fotos' guarda as fotos (cifradas) já baixadas.
  e.waitUntil(caches.keys().then(function(names) {
    return Promise.all(names.filter(function(n) {
      return n.indexOf('mural-erros-') === 0 && n !== CACHE_NAME;
    }).map(function(n) { return caches.delete(n); }));
  }));
  self.clients.claim();
});

self.addEventListener('fetch', function(e) {
  // Só os arquivos do próprio app; Firebase e fontes vão direto à rede.
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Rede primeiro: abre sempre a versão mais recente, com o cache como reserva offline.
  e.respondWith(fetch(e.request).then(function(r) {
    if (r.ok) { var copy = r.clone(); caches.open(CACHE_NAME).then(function(c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function() { return caches.match(e.request); }));
});
