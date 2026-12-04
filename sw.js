/* High Arctic Good News: offline support.
   Live first: every request goes to the live site. If the live site
   hasn't answered within 5 seconds (or there is no connection), the
   saved copy is shown instead, and the live copy still replaces it in
   the background when it arrives.
   Built and maintained by From Gravel Hill Enterprises, https://fromgravelhill.ca/
   To force every visitor to refresh their saved copies, raise VERSION. */
const VERSION = "v2";
const CACHE = "hagn-" + VERSION;
const TIMEOUT_MS = 5000; // wait time in milliseconds before using the saved copy (5000 = 5 seconds)

const PRECACHE = [
  "/", "/gospel/", "/verses/", "/videos/", "/contact/", "/privacy/", "/offline.html",
  "/v/john-3-16/", "/v/romans-6-23/", "/v/john-14-6/", "/v/acts-16-31/",
  "/v/john-5-24/", "/v/1-peter-3-18/", "/v/psalm-34-8/",
  "/video/story-of-jesus-english/", "/video/story-of-jesus-inuktitut/", "/video/good-test/",
  "/assets/css/site.css", "/assets/js/verse-nav.js", "/assets/js/video.js", "/assets/js/analytics.js",
  "/assets/icons/favicon.svg", "/assets/icons/icon-192.png", "/manifest.webmanifest",
  "/assets/img/home-900.webp", "/assets/img/john-3-16-900.webp", "/assets/img/romans-6-23-900.webp",
  "/assets/img/john-14-6-900.webp", "/assets/img/acts-16-31-900.webp", "/assets/img/john-5-24-900.webp",
  "/assets/img/1-peter-3-18-900.webp", "/assets/img/psalm-34-8-900.webp"
];

// Never saved offline: the large private galleries and their images.
const SKIP = [/^\/printables\.html/, /^\/originals\.html/, /^\/assets\/img\/(Originals|8\.5x11|5x7|thumbnails|previews|Printables)\//i];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(PRECACHE.map(u => c.add(new Request(u, { cache: "reload" })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("hagn-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;            // Google Analytics, YouTube, etc.
  if (SKIP.some(r => r.test(url.pathname))) return;      // always live, never saved
  event.respondWith(liveFirst(event, req));
});

async function liveFirst(event, req) {
  const cache = await caches.open(CACHE);
  // Pages are saved without the query string (e.g. "/?source=app" uses the "/" copy).
  const key = req.mode === "navigate" ? new URL(req.url).pathname : req;

  // Pages always check with the live site (no stale browser-cache copies).
  const network = fetch(req, { cache: req.mode === "navigate" ? "no-cache" : "default" }).then(res => {
    if (res && res.ok && res.type === "basic") cache.put(key, res.clone());
    return res;
  });
  event.waitUntil(network.catch(() => {}));               // keep updating the saved copy

  const saved = () => cache.match(key, { ignoreSearch: req.mode === "navigate" });
  const timeout = new Promise(resolve => setTimeout(resolve, TIMEOUT_MS, "timeout"));

  try {
    const first = await Promise.race([network, timeout]);
    if (first !== "timeout") return first;                // live site answered in time
    const copy = await saved();
    return copy || await network;                         // slow: use saved copy if we have one
  } catch (err) {
    const copy = await saved();                           // offline or failed
    if (copy) return copy;
    if (req.mode === "navigate") return (await cache.match("/offline.html")) || Response.error();
    return Response.error();
  }
}
