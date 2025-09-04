const CACHE_NAME = "fight-game-cache-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/knight.png",
  "/knight_punch.png",
  "/knight_kick.png",
  "/knight_jump.png",
  "/ninja.png",
  "/ninja_punch.png",
  "/ninja_kick.png",
  "/ninja_jump.png"
];

// Install Service Worker
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch from Cache
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
