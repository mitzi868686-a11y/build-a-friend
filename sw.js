// Keeps a copy of the game and its voices on the iPad. Online, it fetches the newest version first; offline, it uses the copy.
const LINES = 'bye done ears eyes feet hair hands hello mouth nice nose old pick sing where-ears where-eyes where-feet where-hair where-hands where-mouth where-nose wow'.split(' ');
const FILES = ['./', './manifest.webmanifest', './icon-180.png', './icon-512.png', './audio/songs.json', './audio/en-song.mp3', ...LINES.flatMap(l => [`./audio/en-${l}.mp3`, `./audio/zh-${l}.mp3`])];
self.addEventListener('install', e => e.waitUntil(caches.open('build-a-friend').then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open('build-a-friend').then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
