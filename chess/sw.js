// Network first, and always checked with the server, so an update never mixes old and new files. The saved copy is only for when there is no signal.
const CACHE = 'chess-trainer';
const FILES = ['./', 'engine.js', 'coach.js', 'puzzles.js', 'lessons.js', 'tactics.csv'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const keep = async (req, res) => { const c = await caches.open(CACHE); await c.delete(req, { ignoreSearch: true }); await c.put(req, res); };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request, e.request.cache === 'reload' ? {} : { cache: 'no-cache' }).then(r => { if (r.ok) e.waitUntil(keep(e.request, r.clone())); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

// "Your turn" from server/worker.js. If the game is already on screen there's nothing to announce, except on Apple phones, which insist on it.
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(all => {
    const open = all.filter(c => c.url.startsWith(self.registration.scope));
    open.forEach(c => c.postMessage({ sync: 1 }));
    if (open.some(c => c.visibilityState === 'visible') && !/iPhone|iPad|Macintosh/.test(navigator.userAgent)) return;
    return self.registration.showNotification(d.t || 'Your turn', { tag: d.g || 'chess', renotify: true, icon: 'icon-192.png', data: d.g });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const id = /^[a-z0-9]{8}$/.test(e.notification.data) ? e.notification.data : '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(all => {
    const c = all.find(c => c.url.startsWith(self.registration.scope));
    if (!c) return self.clients.openWindow(id ? './#o.' + id : './');
    if (id) c.postMessage({ open: id });
    return c.focus();
  }));
});
