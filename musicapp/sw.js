/* ==========================================================
   New Worlds / Service worker
   Lets the app open offline (or on a bad connection) once you've visited.
   Network first: when you're online you always get the newest files,
   and the saved copy is only used when the network fails.
   Only runs on the live site (https), not when opening files from your drive.
   Bump CACHE when you change the list of pages below.
   ========================================================== */

var CACHE = "nw-1218c";
var PAGES = ["./", "index.html", "library.html", "artist.html", "discovery.html", "manifest.webmanifest"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PAGES); }));
  self.skipWaiting();
});

// clear out caches from older versions
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});

// network first, saved copy as the fallback
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: e.request.mode === "navigate" });
    })
  );
});
