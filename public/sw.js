// FIX WORLD service worker — install and launch only, no content cache.
//
// A registered fetch handler is what lets Android Chrome install the site as a
// standalone app instead of a browser shortcut. This worker deliberately does
// not pre-cache anything: every request goes to the network, so a deployed fix
// or a refreshed radar feed is never served from a stale shell. The cache is
// used only as an offline fallback for pages the visitor already opened.
const CACHE = "fix-world-shell-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (request.mode === "navigate" && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request).then((hit) => hit ?? Response.error())),
  );
});
