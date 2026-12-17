// Keeps the whole Bible on the device so the home-screen icon opens without the internet.
const V = "bible-a1386a7444f156";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "data/b00.bin?v=a1386a74", "data/b01.bin?v=a1386a74", "data/b02.bin?v=a1386a74", "data/b03.bin?v=a1386a74", "data/b04.bin?v=a1386a74", "data/b05.bin?v=a1386a74", "data/b06.bin?v=a1386a74", "data/b07.bin?v=a1386a74", "data/b08.bin?v=a1386a74", "data/b09.bin?v=a1386a74", "data/b10.bin?v=a1386a74", "data/b11.bin?v=a1386a74", "data/b12.bin?v=a1386a74", "data/b13.bin?v=a1386a74", "data/b14.bin?v=a1386a74", "data/b15.bin?v=a1386a74", "data/b16.bin?v=a1386a74", "data/b17.bin?v=a1386a74", "data/b18.bin?v=a1386a74", "data/b19.bin?v=a1386a74", "data/b20.bin?v=a1386a74", "data/b21.bin?v=a1386a74", "data/b22.bin?v=a1386a74", "data/b23.bin?v=a1386a74", "data/b24.bin?v=a1386a74", "data/b25.bin?v=a1386a74", "data/b26.bin?v=a1386a74", "data/b27.bin?v=a1386a74", "data/b28.bin?v=a1386a74", "data/b29.bin?v=a1386a74", "data/b30.bin?v=a1386a74", "data/b31.bin?v=a1386a74", "data/b32.bin?v=a1386a74", "data/b33.bin?v=a1386a74", "data/b34.bin?v=a1386a74", "data/b35.bin?v=a1386a74", "data/b36.bin?v=a1386a74", "data/b37.bin?v=a1386a74", "data/b38.bin?v=a1386a74", "data/b39.bin?v=a1386a74", "data/b40.bin?v=a1386a74", "data/b41.bin?v=a1386a74", "data/b42.bin?v=a1386a74", "data/b43.bin?v=a1386a74", "data/b44.bin?v=a1386a74", "data/b45.bin?v=a1386a74", "data/b46.bin?v=a1386a74", "data/b47.bin?v=a1386a74", "data/b48.bin?v=a1386a74", "data/b49.bin?v=a1386a74", "data/b50.bin?v=a1386a74", "data/b51.bin?v=a1386a74", "data/b52.bin?v=a1386a74", "data/b53.bin?v=a1386a74", "data/b54.bin?v=a1386a74", "data/b55.bin?v=a1386a74", "data/b56.bin?v=a1386a74", "data/b57.bin?v=a1386a74", "data/b58.bin?v=a1386a74", "data/b59.bin?v=a1386a74", "data/b60.bin?v=a1386a74", "data/b61.bin?v=a1386a74", "data/b62.bin?v=a1386a74", "data/b63.bin?v=a1386a74", "data/b64.bin?v=a1386a74", "data/b65.bin?v=a1386a74", "data/check.bin?v=a1386a74", "data/seed.bin?v=a1386a74"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const font = url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com";
  if (url.origin !== location.origin && !font) return;
  // The page itself: try the network first so updates show up, fall back to the saved copy offline.
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(V).then(x => x.put("index.html", c)); return r; })
      .catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); }
    return r;
  })));
});
