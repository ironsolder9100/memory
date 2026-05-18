const CACHE_NAME = 'arabic-memory-game-v1';
const ASSETS_TO_CACHE = [
  'index.html',
  'manifest.json',
  'background.png',
  'win_bg.png',
  'lose_bg.png',
  'icon-192.png',
  'icon-512.png',
  'https://mixkit.co',
  'https://mixkit.co',
  'https://mixkit.co',
  'https://mixkit.co',
  'https://mixkit.co'
];

// تثبيت ملفات اللعبة في الذاكرة المؤقتة
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// تفعيل وتحديث الذاكرة عند وجود إصدار جديد
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// استدعاء الملفات من الذاكرة المحلية مباشرة لتشغيلها بدون إنترنت
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
