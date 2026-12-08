/* Service worker: primero la red (así ves siempre la última versión) y, sin conexión, la copia guardada. */
var CACHE = 'ovo-aduana-2.1.0';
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
  "./content/zona-u1.js",
  "./content/zona-u4.js",
  "./content/zona1.js",
  "./content/zona2.js",
  "./fonts/ibm-plex-serif-latin-400-italic.woff2",
  "./fonts/ibm-plex-serif-latin-400-normal.woff2",
  "./fonts/ibm-plex-serif-latin-600-normal.woff2",
  "./fonts/pixelify-sans-latin-400-normal.woff2",
  "./fonts/pixelify-sans-latin-600-normal.woff2",
  "./fonts/saira-stencil-one-latin-400-normal.woff2",
  "./fonts/share-tech-mono-latin-400-normal.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-64.png"
];
/* Las imágenes de los viajeros pesan más: se guardan aparte para no frenar la instalación. */
var ART = [
  "./img/viajeros/pasan/01.webp",
  "./img/viajeros/pasan/02.webp",
  "./img/viajeros/pasan/03.webp",
  "./img/viajeros/pasan/04.webp",
  "./img/viajeros/pasan/05.webp",
  "./img/viajeros/pasan/06.webp",
  "./img/viajeros/pasan/07.webp",
  "./img/viajeros/pasan/08.webp",
  "./img/viajeros/pasan/09.webp",
  "./img/viajeros/pasan/10.webp",
  "./img/viajeros/pasan/11.webp",
  "./img/viajeros/pasan/12.webp",
  "./img/viajeros/consultan/01.webp",
  "./img/viajeros/consultan/02.webp",
  "./img/viajeros/consultan/03.webp",
  "./img/viajeros/consultan/04.webp",
  "./img/viajeros/consultan/05.webp",
  "./img/viajeros/consultan/06.webp",
  "./img/viajeros/casos/01.webp",
  "./img/viajeros/casos/02.webp",
  "./img/viajeros/casos/03.webp",
  "./img/escena/cerrada.webp",
  "./img/escena/abierta.webp"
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
