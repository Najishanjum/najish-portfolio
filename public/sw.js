const VERSION = "v1.0.0";
const SHELL_CACHE = `na-shell-${VERSION}`;
const ASSETS_CACHE = `na-assets-${VERSION}`;
const FONTS_CACHE = `na-fonts-${VERSION}`;

const VALID_CACHES = new Set([SHELL_CACHE, ASSETS_CACHE, FONTS_CACHE]);
const MAX_ASSET_ENTRIES = 80;

const PRECACHE_URLS = [
  "/",
  "/offline.html",
  "/manifest.webmanifest",
  "/favicon.ico",
  "/apple-touch-icon.png",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "/icons/icon-maskable-192x192.png",
  "/icons/icon-maskable-512x512.png",
];

// Hostnames and path prefixes that must never be cached (APIs, auth, dynamic functions)
function isExcludedRequest(request, url) {
  if (request.method !== "GET") return true;
  if (url.protocol !== "http:" && url.protocol !== "https:") return true;
  if (request.headers.has("range") || request.headers.has("authorization")) return true;

  // Never intercept Supabase, auth, dynamic Edge Functions, or API endpoints
  if (
    url.hostname.endsWith(".supabase.co") ||
    url.hostname.endsWith(".supabase.in") ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/auth/") ||
    url.pathname.startsWith("/functions/") ||
    url.pathname.startsWith("/rest/") ||
    url.pathname.startsWith("/storage/") ||
    url.pathname.startsWith("/_vercel/")
  ) {
    return true;
  }

  return false;
}

async function trimCache(cacheName, maxEntries) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length <= maxEntries) return;
    const excess = keys.length - maxEntries;
    for (let i = 0; i < excess; i++) {
      await cache.delete(keys[i]);
    }
  } catch {
    // Ignore cache trim errors
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: "reload" }))
        )
      );
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((key) => (!VALID_CACHES.has(key) ? caches.delete(key) : null))
      );
      await trimCache(ASSETS_CACHE, MAX_ASSET_ENTRIES);
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (isExcludedRequest(request, url)) {
    return;
  }

  // 1. HTML Navigation requests: Network-first with cached app shell -> offline fallback
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const networkResp = await fetch(request);
          if (networkResp && networkResp.ok && networkResp.type === "basic") {
            const shellCache = await caches.open(SHELL_CACHE);
            shellCache.put("/", networkResp.clone());
          }
          return networkResp;
        } catch {
          const cachedHome = await caches.match("/");
          if (cachedHome) return cachedHome;
          const offlinePage = await caches.match("/offline.html");
          if (offlinePage) return offlinePage;
          return new Response("Offline", {
            status: 503,
            statusText: "Service Unavailable",
            headers: { "Content-Type": "text/plain" },
          });
        }
      })()
    );
    return;
  }

  // 2. Google Fonts: Stale-While-Revalidate (public static stylesheets & woff2 fonts)
  if (
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com"
  ) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(FONTS_CACHE);
        const cached = await cache.match(request);
        const fetchPromise = fetch(request)
          .then((resp) => {
            if (resp && resp.ok) {
              cache.put(request, resp.clone());
            }
            return resp;
          })
          .catch(() => cached);
        return cached || fetchPromise;
      })()
    );
    return;
  }

  // Ignore any other cross-origin requests cleanly
  if (url.origin !== self.location.origin) {
    return;
  }

  // Do not cache streaming media/PDF downloads
  if (
    url.pathname.endsWith(".mp4") ||
    url.pathname.endsWith(".webm") ||
    url.pathname.endsWith(".pdf")
  ) {
    return;
  }

  // 3. Immutable hashed Vite bundles & PWA icons: Cache-First
  if (
    (url.pathname.startsWith("/assets/") &&
      (url.pathname.endsWith(".js") || url.pathname.endsWith(".css"))) ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/manifest.webmanifest" ||
    url.pathname === "/apple-touch-icon.png" ||
    url.pathname === "/favicon.ico"
  ) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        const resp = await fetch(request);
        if (resp && resp.ok && resp.type === "basic") {
          const cache = await caches.open(ASSETS_CACHE);
          cache.put(request, resp.clone());
        }
        return resp;
      })()
    );
    return;
  }

  // 4. Other static same-origin images: Stale-While-Revalidate with bounded cache
  if (
    /\.(png|jpe?g|webp|svg|ico|woff2?)$/i.test(url.pathname)
  ) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(ASSETS_CACHE);
        const cached = await cache.match(request);
        const fetchPromise = fetch(request)
          .then(async (resp) => {
            if (resp && resp.ok && resp.type === "basic") {
              await cache.put(request, resp.clone());
              trimCache(ASSETS_CACHE, MAX_ASSET_ENTRIES);
            }
            return resp;
          })
          .catch(() => cached);
        return cached || fetchPromise;
      })()
    );
  }
});
