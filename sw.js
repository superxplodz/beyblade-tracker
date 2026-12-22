// Bey Vault service worker: makes the site work offline (e.g. at locals with no signal).
// - App files and data (html, js, json): network first, cached copy when offline or slow (4 s).
// - Part and set photos: cache first, refreshed in the background.
// - GitHub API (sync) is never cached.
const SHELL = 'bv-shell-v5', IMGS = 'bv-img-v1';
const CORE = ['./', 'index.html', 'data.js', 'colors.js', 'extras.js', 'meta.json', 'meta-beycrate.json', 'meta-queuex.json', 'prices.json', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => ![SHELL, IMGS].includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const timeout = (ms, p) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
// Cache key without the cache-busting query (?t=...), so "prices.json?t=123" finds "prices.json"
const keyOf = req => { const u = new URL(req.url); u.search = ''; return u.href; };

async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await timeout(4000, fetch(req));
    if (res.ok) cache.put(keyOf(req), res.clone());
    return res;
  } catch (e) {
    const hit = await cache.match(keyOf(req)) || (req.mode === 'navigate' && await cache.match(new URL('index.html', self.registration.scope).href));
    if (hit) return hit;
    throw e;
  }
}
async function cacheFirst(req) {
  const cache = await caches.open(IMGS);
  const hit = await cache.match(req);
  const fresh = fetch(req).then(res => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await fresh) || Response.error();
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.hostname === 'api.github.com') return;
  if (req.destination === 'image') { e.respondWith(cacheFirst(req)); return; }
  if (u.origin === self.location.origin) e.respondWith(networkFirst(req));
});
