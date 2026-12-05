// Minimaler Service Worker: nötig, damit Chrome das Spiel als App installieren kann.
// Er speichert nichts zwischen – Updates kommen immer sofort an.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
