const CACHE_NAME = 'math-duel-pwa-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // ถ้าระบบเจอไฟล์ใน Cache ให้ดึงมาใช้ก่อน (เพื่อให้เว็บโหลดเร็ว) 
        // ถ้าไม่เจอให้ไปดึงจาก Network
        return response || fetch(event.request);
      })
  );
});