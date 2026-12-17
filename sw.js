// Keeps the whole Bible on the device so the home-screen icon opens without the internet.
const V = "bible-f1875ed2620a49";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "data/b00.bin", "data/b01.bin", "data/b02.bin", "data/b03.bin", "data/b04.bin", "data/b05.bin", "data/b06.bin", "data/b07.bin", "data/b08.bin", "data/b09.bin", "data/b10.bin", "data/b11.bin", "data/b12.bin", "data/b13.bin", "data/b14.bin", "data/b15.bin", "data/b16.bin", "data/b17.bin", "data/b18.bin", "data/b19.bin", "data/b20.bin", "data/b21.bin", "data/b22.bin", "data/b23.bin", "data/b24.bin", "data/b25.bin", "data/b26.bin", "data/b27.bin", "data/b28.bin", "data/b29.bin", "data/b30.bin", "data/b31.bin", "data/b32.bin", "data/b33.bin", "data/b34.bin", "data/b35.bin", "data/b36.bin", "data/b37.bin", "data/b38.bin", "data/b39.bin", "data/b40.bin", "data/b41.bin", "data/b42.bin", "data/b43.bin", "data/b44.bin", "data/b45.bin", "data/b46.bin", "data/b47.bin", "data/b48.bin", "data/b49.bin", "data/b50.bin", "data/b51.bin", "data/b52.bin", "data/b53.bin", "data/b54.bin", "data/b55.bin", "data/b56.bin", "data/b57.bin", "data/b58.bin", "data/b59.bin", "data/b60.bin", "data/b61.bin", "data/b62.bin", "data/b63.bin", "data/b64.bin", "data/b65.bin", "data/check.bin", "data/seed.bin"];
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
