/*
 * Mohsin Ali Portfolio — Service Worker
 *
 * Strategy (kept intentionally simple and non-invasive):
 *  - Network-first for everything same-origin: when online the site behaves
 *    exactly as normal (fresh responses, no stale data, admin/Supabase unaffected).
 *  - Only GET requests are handled; cross-origin requests (Supabase, Google
 *    Fonts, maps, etc.) are never intercepted.
 *  - When a network request fails:
 *      * cached pages/assets are served from the cache,
 *      * navigation to any uncached page falls back to /offline.
 *
 * Bump CACHE_NAME when you ship changes that need to refresh the cache.
 */

const CACHE_NAME = "mohsin-portfolio-v1";
const OFFLINE_URL = "/offline";
const PRECACHE_URLS = ["/offline", "/my-avatar.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        for (const url of PRECACHE_URLS) {
          try {
            await cache.add(url);
          } catch (error) {
            // Ignore — offline installs or transient failures must not block install.
          }
        }
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Never touch cross-origin traffic (Supabase API, Google Fonts, maps, ...).
  if (url.origin !== self.location.origin) return;

  const isDocument = request.destination === "document";
  const isStaticAsset =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/_next/image/") ||
    url.pathname.startsWith("/fonts/") ||
    /\.(css|js|png|jpe?g|gif|svg|webp|ico|woff2?|ttf|eot)$/.test(url.pathname);

  // Only documents and static assets are cached; RSC prefetch/data fetches pass through.
  if (!isDocument && !isStaticAsset) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        const cached = await cache.match(request);
        if (cached) return cached;

        if (isDocument) {
          const offline = await cache.match(OFFLINE_URL);
          if (offline) return offline;
        }

        return Response.error();
      }
    })
  );
});
