// FIX WORLD service worker — install and launch only.
//
// Android Chrome installs the site as a standalone app (no address bar) only
// when the manifest is complete *and* a service worker with a fetch handler is
// registered. This worker therefore handles page navigations only:
//   * navigations: network first, with the last successful copy as an offline fallback
//   * everything else (images, fonts, scripts, API calls): untouched, straight to the network
// Leaving asset requests alone keeps a deployed fix or a refreshed radar feed from ever
// being served stale, and avoids re-encoding image responses in the worker.
const CACHE = "fix-world-pages-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.mode !== "navigate" || request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request).then((hit) => hit ?? Response.error())),
  );
});
