/* Service worker: cache the small offline shell, then cache assets as visited. */
const VERSION = __VERSION__;
const BASE = __BASE__;
const OFFLINE_URL = __OFFLINE_URL__;
const PRECACHE = __PRECACHE__;

const CACHE_PREFIX = "ma-portfolio-";
const CACHE_NAME = CACHE_PREFIX + VERSION;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(
        PRECACHE.map(async (url) => {
          try {
            const request = new Request(url, { cache: "reload" });
            const response = await fetch(request);
            if (response && response.ok) {
              await cache.put(request, response);
            }
          } catch (error) {
            /* One failed precache entry must not block the rest. */
          }
        })
      );
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

const isStaticAsset = (pathname) =>
  pathname.startsWith(BASE + "/assets/") ||
  pathname === BASE + "/Resume.pdf" ||
  pathname === BASE + "/favicon.svg" ||
  pathname === BASE + "/manifest.webmanifest" ||
  pathname === BASE + "/resume.json";

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === BASE + "/sw.js") return;

  if (request.mode === "navigate") {
    const cachePromise = caches.open(CACHE_NAME);
    const networkPromise = fetch(request).then(async (response) => {
      if (response && response.ok) {
        const cache = await cachePromise;
        await cache.put(url.pathname, response.clone());
      }
      return response;
    });
    // Keep the background revalidation alive even when we answer from cache.
    event.waitUntil(networkPromise.catch(() => undefined));
    event.respondWith(
      (async () => {
        const cache = await cachePromise;
        const cached = await cache.match(url.pathname);
        if (cached) return cached;
        try {
          const fresh = await networkPromise;
          if (fresh) return fresh;
        } catch (error) {
          /* Fall back to the offline page below. */
        }
        const offline = await cache.match(OFFLINE_URL);
        if (offline) return offline;
        return new Response(
          "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><title>Offline</title><h1>You are offline</h1>",
          {
            status: 503,
            headers: { "Content-Type": "text/html; charset=utf-8" },
          }
        );
      })()
    );
    return;
  }

  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        // Match exact URLs (including version queries) so stale assets cannot
        // satisfy a new build after the cache version changes.
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && response.ok) {
            await cache.put(request, response.clone());
          }
          return response;
        } catch (error) {
          return Response.error();
        }
      })()
    );
  }
});
