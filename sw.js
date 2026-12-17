// Keeps the whole Bible on the device so the home-screen icon opens without the internet.
const V = "bible-26b89d171bb176";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "data/b00.bin?v=26b89d17", "data/b01.bin?v=26b89d17", "data/b02.bin?v=26b89d17", "data/b03.bin?v=26b89d17", "data/b04.bin?v=26b89d17", "data/b05.bin?v=26b89d17", "data/b06.bin?v=26b89d17", "data/b07.bin?v=26b89d17", "data/b08.bin?v=26b89d17", "data/b09.bin?v=26b89d17", "data/b10.bin?v=26b89d17", "data/b11.bin?v=26b89d17", "data/b12.bin?v=26b89d17", "data/b13.bin?v=26b89d17", "data/b14.bin?v=26b89d17", "data/b15.bin?v=26b89d17", "data/b16.bin?v=26b89d17", "data/b17.bin?v=26b89d17", "data/b18.bin?v=26b89d17", "data/b19.bin?v=26b89d17", "data/b20.bin?v=26b89d17", "data/b21.bin?v=26b89d17", "data/b22.bin?v=26b89d17", "data/b23.bin?v=26b89d17", "data/b24.bin?v=26b89d17", "data/b25.bin?v=26b89d17", "data/b26.bin?v=26b89d17", "data/b27.bin?v=26b89d17", "data/b28.bin?v=26b89d17", "data/b29.bin?v=26b89d17", "data/b30.bin?v=26b89d17", "data/b31.bin?v=26b89d17", "data/b32.bin?v=26b89d17", "data/b33.bin?v=26b89d17", "data/b34.bin?v=26b89d17", "data/b35.bin?v=26b89d17", "data/b36.bin?v=26b89d17", "data/b37.bin?v=26b89d17", "data/b38.bin?v=26b89d17", "data/b39.bin?v=26b89d17", "data/b40.bin?v=26b89d17", "data/b41.bin?v=26b89d17", "data/b42.bin?v=26b89d17", "data/b43.bin?v=26b89d17", "data/b44.bin?v=26b89d17", "data/b45.bin?v=26b89d17", "data/b46.bin?v=26b89d17", "data/b47.bin?v=26b89d17", "data/b48.bin?v=26b89d17", "data/b49.bin?v=26b89d17", "data/b50.bin?v=26b89d17", "data/b51.bin?v=26b89d17", "data/b52.bin?v=26b89d17", "data/b53.bin?v=26b89d17", "data/b54.bin?v=26b89d17", "data/b55.bin?v=26b89d17", "data/b56.bin?v=26b89d17", "data/b57.bin?v=26b89d17", "data/b58.bin?v=26b89d17", "data/b59.bin?v=26b89d17", "data/b60.bin?v=26b89d17", "data/b61.bin?v=26b89d17", "data/b62.bin?v=26b89d17", "data/b63.bin?v=26b89d17", "data/b64.bin?v=26b89d17", "data/b65.bin?v=26b89d17", "data/check.bin?v=26b89d17", "data/seed.bin?v=26b89d17"];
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
    // no-cache: always ask GitHub whether the page changed, so the page and its data files never come from two different updates.
    e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(r => { const c = r.clone(); caches.open(V).then(x => x.put("index.html", c)); return r; })
      .catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); }
    return r;
  })));
});
