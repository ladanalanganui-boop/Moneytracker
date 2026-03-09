const CACHE_NAME = 'money-tracker-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/scripter.js',
    '/manifest.json',
    '/icon-192.svg'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
    );
    self.skipWaiting();
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(names => Promise.all(
            names.filter(n => n !== CACHE_NAME).map(c => caches.delete(c))
        ))
    );
    self.clients.claim();
});

