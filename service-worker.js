const CACHE_NAME = "shopeasy-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap",
  "https://cdn-icons-png.flaticon.com/512/1041/1041884.png",
  "https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
  "https://cdn-icons-png.flaticon.com/512/3039/3039403.png",
  "https://cdn-icons-png.flaticon.com/512/3163/3163231.png"
];

// Pre-caching on Install
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Clean up old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
});

// Serve from Cache (Offline First)
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});