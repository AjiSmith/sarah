const CACHE_NAME = 'archived-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/Assets/images/profile.jpg',
  '/Assets/images/Memory 1.jpg',
  '/Assets/images/Memory 2.jpg',
  '/Assets/images/Memory 3.jpg',
  '/Assets/images/Memory 4.jpg',
  '/Assets/images/Memory 5.jpg',
  '/Assets/images/Memory 6.jpg',
  '/Assets/images/Memory 7.jpg',
  '/Assets/images/Memory 8.jpg',
  '/Assets/images/Memory 9.jpg',
  '/Assets/images/Memory 10.jpg',
  '/Assets/images/Memory 11.jpg',
  '/Assets/images/Memory 12.jpg',
  '/Assets/images/Memory 13.jpg',
  '/Assets/images/Memory 14.jpg',
  '/Assets/images/Memory 15.jpg',
  '/Assets/images/Memory 16.jpg',
  '/Assets/images/Memory 17.jpg',
  '/Assets/images/Memory 18.jpg',
  '/Assets/images/Memory 19.jpg',
  '/Assets/images/Memory 20.jpg',
  '/Assets/images/Memory 21.jpg',
  '/Assets/images/Memory 22.jpg',
  '/Assets/images/Memory 23.jpg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});