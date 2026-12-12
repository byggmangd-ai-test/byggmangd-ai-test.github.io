// ByggMängd TEST 0.5.15.1. Ingen delad cache eller hantering av projektdata.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
