// Guarda só os arquivos do app (nunca dados de clientes). Mexe apenas nos caches deste app.
const PREFIXO = 'edicula-tete-', CACHE = PREFIXO + '1.0.0';
const ARQUIVOS = ['./', 'index.html', 'config.js', 'firebase.js', 'jspdf.js', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(x => { if (x.ok) { const c = x.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(r.url.split(/[?#]/)[0], c))); } return x; })
    .catch(async () => (await caches.open(CACHE)).match(r.url.split(/[?#]/)[0]).then(x => x || Response.error())));
});
