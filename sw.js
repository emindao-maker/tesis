/* Aplicación instalable: siempre pide la versión nueva y usa la copia guardada solo sin conexión. */
var CACHE = "tesis-v2";
var BASE = ["./", "moderno.css", "oscuro.css", "moderno.js", "tema-pre.js", "logo.webp", "portada-conejo.webp", "mascota.webp"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASE); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin || r.headers.has("range")) return;
  e.respondWith(fetch(r).then(function (res) {
    if (res.ok && res.status === 200 && !/\.mp4$/.test(r.url)) { var copia = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, copia); }); }
    return res;
  }).catch(function () { return caches.match(r, { ignoreSearch: true }).then(function (c) { return c || (r.mode === "navigate" ? caches.match("./") : Response.error()); }); }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(function (cs) { return cs.length ? cs[0].focus() : self.clients.openWindow("./"); }));
});
