// Hitline service worker: serve solo a rendere l'app installabile.
// Non salva nulla in cache: ogni richiesta va in rete, cosi' carte e app sono sempre aggiornate.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
