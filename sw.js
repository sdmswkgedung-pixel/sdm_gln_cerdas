/* Service worker SDM GLN Cerdas: halaman tetap bisa dibuka saat sinyal lemah.
   Selalu ambil versi terbaru dari jaringan; cadangan dari cache hanya jika jaringan gagal.
   Naikkan VERSI bila ingin memaksa cache lama dibuang. */
var VERSI = "sdm-gln-v15";
var AWAL = ["./", "./index.html", "./data/layanan.js", "./manifest.webmanifest",
  "./img/header.webp", "./img/header-hp.webp", "./img/masuk.svg", "./img/bekerja.svg", "./img/berkembang.svg", "./img/info.svg"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(AWAL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSI; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;           // OneDrive, Apps Script, font: biarkan lewat
  e.respondWith(
    fetch(e.request).then(function (r) {
      var salinan = r.clone();
      caches.open(VERSI).then(function (c) { c.put(e.request, salinan); });
      return r;
    }).catch(function () {
      return caches.match(e.request).then(function (r) { return r || caches.match("./index.html"); });
    })
  );
});
