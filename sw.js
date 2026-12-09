/* Service worker: primero la red (así ves siempre la última versión) y, sin conexión, la copia guardada. */
var CACHE = 'ovo-estudio-3.2.0';
var CORE = [
  "./",
  "./index.html",
  "./app.css",
  "./app.js",
  "./arte.js",
  "./pixel.js",
  "./sonido.js",
  "./manifest.webmanifest",
  "./content/curso.js",
  "./content/tema.js",
  "./content/viajeros.js",
  "./content/zona1.js",
  "./content/zona2.js",
  "./content/zona3.js",
  "./content/zona4.js",
  "./fonts/atkinson-hyperlegible-latin-400-normal.woff2",
  "./fonts/atkinson-hyperlegible-latin-700-normal.woff2",
  "./fonts/eb-garamond-latin-400-italic.woff2",
  "./fonts/eb-garamond-latin-400-normal.woff2",
  "./fonts/eb-garamond-latin-600-normal.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-64.png"
];
/* Las imágenes de los viajeros pesan más: se guardan aparte para no frenar la instalación. */
var ART = [];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(CORE).then(function () {
      return Promise.all(ART.map(function (u) { return c.add(u).catch(function () { /* se guarda cuando se vea */ }); }));
    });
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
