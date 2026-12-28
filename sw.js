/* B AI — cache de recursos propios; navegación online y respaldo offline. */
'use strict';
const SCOPE = new URL(self.registration.scope);
const CACHE_PREFIX = 'bai-pwa-' + SCOPE.pathname + '-';
const CACHE_NAME = CACHE_PREFIX + 'ad5e3733501c';
const FILES = [
  './index.html', './manifest.webmanifest', './install.css', './install.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'
];
const ABS_FILES = FILES.map(file => new URL(file, SCOPE).href);
const APP_URL = new URL('./index.html', SCOPE).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ABS_FILES.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== SCOPE.origin) return;
  const isAppNavigation = event.request.mode === 'navigate' &&
    (url.pathname === SCOPE.pathname || url.pathname === new URL(APP_URL).pathname);
  if (isAppNavigation) {
    event.respondWith((async () => {
      try {
        const response = await fetch(event.request);
        if (response.ok) return response;
        if (response.status < 500) return response;
      } catch { /* Return the verified install-time app shell offline. */ }
      const cache = await caches.open(CACHE_NAME);
      return await cache.match(APP_URL) || new Response('B AI aún no está disponible sin conexión. Abre la app con Internet.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    })());
    return;
  }
  if (ABS_FILES.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      return await cache.match(event.request) || fetch(event.request);
    })());
  }
});
