// Service worker: guarda la app en caché para que funcione sin conexión.
// Sube el número de versión cada vez que cambies el contenido para que el iPhone lo actualice.
const CACHE = 'swisshostress-v5';
const AUDIO_CACHE = 'swisshostress-audio-v1'; // los MP3 no cambian: se conservan entre versiones
const FILES = [
  './', './index.html', './styles.css', './app.js',
  './data/fr.js', './data/de.js', './data/fr-advanced.js', './data/de-advanced.js', './data/fr-eng.js', './data/de-eng.js',
  './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/splash-1206x2622.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== AUDIO_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  // Audios: caché primero (se guardan la primera vez que se escuchan)
  if (url.pathname.includes('/audio/')) {
    e.respondWith(
      caches.open(AUDIO_CACHE).then((c) => c.match(url.pathname).then((hit) => hit || fetch(url.pathname).then((res) => {
        if (res.ok) c.put(url.pathname, res.clone());
        return res;
      })))
    );
    return;
  }

  // Resto: red primero (para recibir actualizaciones) y caché si no hay conexión
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
  );
});
