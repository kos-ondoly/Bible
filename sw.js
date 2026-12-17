// Keeps the whole Bible on the device so the home-screen icon opens without the internet.
const V = "bible-06ecf3ff47b11e";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "data/b00.bin?v=06ecf3ff", "data/b01.bin?v=06ecf3ff", "data/b02.bin?v=06ecf3ff", "data/b03.bin?v=06ecf3ff", "data/b04.bin?v=06ecf3ff", "data/b05.bin?v=06ecf3ff", "data/b06.bin?v=06ecf3ff", "data/b07.bin?v=06ecf3ff", "data/b08.bin?v=06ecf3ff", "data/b09.bin?v=06ecf3ff", "data/b10.bin?v=06ecf3ff", "data/b11.bin?v=06ecf3ff", "data/b12.bin?v=06ecf3ff", "data/b13.bin?v=06ecf3ff", "data/b14.bin?v=06ecf3ff", "data/b15.bin?v=06ecf3ff", "data/b16.bin?v=06ecf3ff", "data/b17.bin?v=06ecf3ff", "data/b18.bin?v=06ecf3ff", "data/b19.bin?v=06ecf3ff", "data/b20.bin?v=06ecf3ff", "data/b21.bin?v=06ecf3ff", "data/b22.bin?v=06ecf3ff", "data/b23.bin?v=06ecf3ff", "data/b24.bin?v=06ecf3ff", "data/b25.bin?v=06ecf3ff", "data/b26.bin?v=06ecf3ff", "data/b27.bin?v=06ecf3ff", "data/b28.bin?v=06ecf3ff", "data/b29.bin?v=06ecf3ff", "data/b30.bin?v=06ecf3ff", "data/b31.bin?v=06ecf3ff", "data/b32.bin?v=06ecf3ff", "data/b33.bin?v=06ecf3ff", "data/b34.bin?v=06ecf3ff", "data/b35.bin?v=06ecf3ff", "data/b36.bin?v=06ecf3ff", "data/b37.bin?v=06ecf3ff", "data/b38.bin?v=06ecf3ff", "data/b39.bin?v=06ecf3ff", "data/b40.bin?v=06ecf3ff", "data/b41.bin?v=06ecf3ff", "data/b42.bin?v=06ecf3ff", "data/b43.bin?v=06ecf3ff", "data/b44.bin?v=06ecf3ff", "data/b45.bin?v=06ecf3ff", "data/b46.bin?v=06ecf3ff", "data/b47.bin?v=06ecf3ff", "data/b48.bin?v=06ecf3ff", "data/b49.bin?v=06ecf3ff", "data/b50.bin?v=06ecf3ff", "data/b51.bin?v=06ecf3ff", "data/b52.bin?v=06ecf3ff", "data/b53.bin?v=06ecf3ff", "data/b54.bin?v=06ecf3ff", "data/b55.bin?v=06ecf3ff", "data/b56.bin?v=06ecf3ff", "data/b57.bin?v=06ecf3ff", "data/b58.bin?v=06ecf3ff", "data/b59.bin?v=06ecf3ff", "data/b60.bin?v=06ecf3ff", "data/b61.bin?v=06ecf3ff", "data/b62.bin?v=06ecf3ff", "data/b63.bin?v=06ecf3ff", "data/b64.bin?v=06ecf3ff", "data/b65.bin?v=06ecf3ff", "data/check.bin?v=06ecf3ff", "data/seed.bin?v=06ecf3ff"];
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
