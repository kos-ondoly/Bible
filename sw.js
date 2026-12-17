// Keeps the whole Bible on the device so the home-screen icon opens without the internet.
const V = "bible-d3c6cfc41331f4";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "data/b00.bin?v=d3c6cfc4", "data/b01.bin?v=d3c6cfc4", "data/b02.bin?v=d3c6cfc4", "data/b03.bin?v=d3c6cfc4", "data/b04.bin?v=d3c6cfc4", "data/b05.bin?v=d3c6cfc4", "data/b06.bin?v=d3c6cfc4", "data/b07.bin?v=d3c6cfc4", "data/b08.bin?v=d3c6cfc4", "data/b09.bin?v=d3c6cfc4", "data/b10.bin?v=d3c6cfc4", "data/b11.bin?v=d3c6cfc4", "data/b12.bin?v=d3c6cfc4", "data/b13.bin?v=d3c6cfc4", "data/b14.bin?v=d3c6cfc4", "data/b15.bin?v=d3c6cfc4", "data/b16.bin?v=d3c6cfc4", "data/b17.bin?v=d3c6cfc4", "data/b18.bin?v=d3c6cfc4", "data/b19.bin?v=d3c6cfc4", "data/b20.bin?v=d3c6cfc4", "data/b21.bin?v=d3c6cfc4", "data/b22.bin?v=d3c6cfc4", "data/b23.bin?v=d3c6cfc4", "data/b24.bin?v=d3c6cfc4", "data/b25.bin?v=d3c6cfc4", "data/b26.bin?v=d3c6cfc4", "data/b27.bin?v=d3c6cfc4", "data/b28.bin?v=d3c6cfc4", "data/b29.bin?v=d3c6cfc4", "data/b30.bin?v=d3c6cfc4", "data/b31.bin?v=d3c6cfc4", "data/b32.bin?v=d3c6cfc4", "data/b33.bin?v=d3c6cfc4", "data/b34.bin?v=d3c6cfc4", "data/b35.bin?v=d3c6cfc4", "data/b36.bin?v=d3c6cfc4", "data/b37.bin?v=d3c6cfc4", "data/b38.bin?v=d3c6cfc4", "data/b39.bin?v=d3c6cfc4", "data/b40.bin?v=d3c6cfc4", "data/b41.bin?v=d3c6cfc4", "data/b42.bin?v=d3c6cfc4", "data/b43.bin?v=d3c6cfc4", "data/b44.bin?v=d3c6cfc4", "data/b45.bin?v=d3c6cfc4", "data/b46.bin?v=d3c6cfc4", "data/b47.bin?v=d3c6cfc4", "data/b48.bin?v=d3c6cfc4", "data/b49.bin?v=d3c6cfc4", "data/b50.bin?v=d3c6cfc4", "data/b51.bin?v=d3c6cfc4", "data/b52.bin?v=d3c6cfc4", "data/b53.bin?v=d3c6cfc4", "data/b54.bin?v=d3c6cfc4", "data/b55.bin?v=d3c6cfc4", "data/b56.bin?v=d3c6cfc4", "data/b57.bin?v=d3c6cfc4", "data/b58.bin?v=d3c6cfc4", "data/b59.bin?v=d3c6cfc4", "data/b60.bin?v=d3c6cfc4", "data/b61.bin?v=d3c6cfc4", "data/b62.bin?v=d3c6cfc4", "data/b63.bin?v=d3c6cfc4", "data/b64.bin?v=d3c6cfc4", "data/b65.bin?v=d3c6cfc4", "data/check.bin?v=d3c6cfc4", "data/seed.bin?v=d3c6cfc4"];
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
