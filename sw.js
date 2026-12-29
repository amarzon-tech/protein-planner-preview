/* Protein Planner service worker: precache shell + offline OCR assets.
   Bump CACHE_VERSION whenever any cached file changes. */
const CACHE_VERSION = "protein-planner-v0.3.28-custom-foods-draft";
const ASSETS = [
  "./",
  "./index.html",
  "./app.js",
  "./content.js",
  "./privacy.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./ocr/tesseract.min.js",
  "./ocr/worker.min.js",
  "./ocr/tesseract-core-lstm.wasm.js",
  "./ocr/eng.traineddata.gz"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // An older cache means this is an update (not a first install): the open page was served the old build.
    const upgraded = keys.some((k) => k !== CACHE_VERSION);
    await Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
    if (upgraded) {
      // The old page runs old JS that cannot reload itself, so refresh open windows onto the new build once.
      const wins = await self.clients.matchAll({ type: "window" });
      for (const c of wins) { try { await c.navigate(c.url); } catch (_) {} }
    }
  })());
});

// Network-first for the app shell so online users get the newest deploy right away;
// the cache is the offline fallback. Other same-origin files (icons, OCR assets) stay cache-first.
const SHELL = new Set(["index.html", "app.js", "content.js", "privacy.html", "manifest.json"]);

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const name = url.pathname.split("/").pop();
  const isShell = req.mode === "navigate" || SHELL.has(name);
  if (isShell) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req.mode === "navigate" ? "./index.html" : req, copy)).catch(() => {});
        }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => cached || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))
      )
    );
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => Response.error());
    })
  );
});
