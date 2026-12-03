self.addEventListener("install", function() {
  self.skipWaiting();
});

self.addEventListener("activate", function(event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function(event) {
  if (event.request.method === "GET" && event.request.url.indexOf(self.location.origin) === 0) {
    event.respondWith(fetch(event.request));
  }
});
