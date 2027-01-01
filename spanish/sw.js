// Network first, and always checked with the server, so an update never mixes old and new files. The saved copy is only for when there is no signal.
const CACHE = 'spanish-town';
const FILES = ['./', 'words.js', 'sound.js', 'voice.js', 'pics.js', 'voice.mp3', 'voice-es.js', 'voice-es.mp3', 'daily.js', 'daily-voice.js', 'daily-voice.mp3', 'verbs.js', 'frases-voice.js', 'topics.js', 'temas-voice.js', 'scenes.js', 'escenas-voice.js', 'open.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const keep = async (req, res) => { const c = await caches.open(CACHE); await c.delete(req, { ignoreSearch: true }); await c.put(req, res); };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request, e.request.cache === 'reload' ? {} : { cache: 'no-cache' }).then(r => { if (r.ok) e.waitUntil(keep(e.request, r.clone())); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
