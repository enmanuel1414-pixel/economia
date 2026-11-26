// Service worker mínimo: permite instalar la app. No guarda copias viejas,
// así cada actualización llega en cuanto se vuelve a abrir la app.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
