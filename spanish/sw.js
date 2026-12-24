// Network first, so updates arrive at once; the saved copy is only for when there is no signal.
const CACHE = 'spanish-town';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'words.js', 'sound.js', 'voice.js', 'pics.js', 'voice.mp3', 'voice-es.js', 'voice-es.mp3', 'daily.js', 'daily-voice.js', 'daily-voice.mp3']))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(e.request, c))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
