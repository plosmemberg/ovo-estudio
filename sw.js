/* Service worker: primero la red (así ves siempre la última versión) y, sin conexión, la copia guardada. */
var CACHE = 'ovo-estudio-v4';
var CORE = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './arte.js',
  './pixel.js',
  './content/curso.js',
  './content/mapa.js',
  './content/conexiones.js',
  './content/unidad1.js',
  './content/unidad2.js',
  './content/unidad3.js',
  './content/unidad4.js',
  './manifest.webmanifest',
  './fonts/jacquard-12-latin-400-normal.woff2',
  './fonts/eb-garamond-latin-400-normal.woff2',
  './fonts/eb-garamond-latin-400-italic.woff2',
  './fonts/eb-garamond-latin-600-normal.woff2',
  './fonts/pixelify-sans-latin-400-normal.woff2',
  './fonts/pixelify-sans-latin-600-normal.woff2',
  './img/cartas.png',
  './img/reliquias.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png'
];
/* Las ilustraciones de los jefes pesan más: se guardan aparte para no frenar la instalación. */
var ART = [
  './img/jefes/oraculo.webp',
  './img/jefes/verdugo.webp',
  './img/jefes/doble.webp',
  './img/jefes/talisman.webp',
  './img/jefes/destino.webp'
];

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
