/* sw.js — IELTS Hazırlık Masası service worker (çevrimdışı çalışma)
   · Sayfa (index.html): önce ağ, ağ yoksa önbellekteki son sürüm → yeni sürüm yayınlanınca otomatik gelir
   · /assets/* (adında hash olan JS/CSS): önce önbellek; dosya adı değişmediği sürece içerik de değişmez
   · İkonlar, manifest, Google Fonts: önbellekten hemen ver, arka planda tazele
   · Supabase (bulut eşitleme) ve diğer dış istekler: hiç önbelleğe alınmaz */
const VERSION = 'v2';
const SHELL = `ielts-shell-${VERSION}`;
const ASSETS = 'ielts-assets';
const FONTS = 'ielts-fonts';
const SHELL_FILES = ['/', '/manifest.webmanifest', '/favicon.svg', '/icon-192.png', '/icon-512.png', '/icon-maskable-512.png', '/apple-touch-icon.png'];
const MAX_ASSETS = 60;

/* index.html'in yüklediği JS/CSS dosyalarını da önbelleğe al (ilk ziyarette SW henüz devrede değildir) */
const cacheAppAssets = async (page) => {
  try {
    const res = page || await fetch('/', { cache: 'no-store' });
    if (!res.ok) return;
    const html = await res.clone().text();
    await (await caches.open(SHELL)).put('/', res);
    const urls = [...new Set([...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(m => m[1]))];
    const cache = await caches.open(ASSETS);
    await Promise.all(urls.map(async (u) => { if (!(await cache.match(u))) { const r = await fetch(u); if (r.ok) await cache.put(u, r); } }));
  } catch (e) { /* çevrimdışıyken kurulum: sonraki ziyarette tamamlanır */ }
};

const trim = async (name, max) => {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
};

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await Promise.all(SHELL_FILES.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await cacheAppAssets();
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keep = [SHELL, ASSETS, FONTS];
    for (const k of await caches.keys()) if (!keep.includes(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

const networkFirstPage = async (req) => {
  try {
    const res = await fetch(req);
    if (res.ok && (res.headers.get('content-type') || '').includes('text/html')) cacheAppAssets(res.clone());
    return res;
  } catch (e) {
    return (await caches.match('/', { cacheName: SHELL })) || new Response('<h1>Çevrimdışı</h1><p>Uygulama henüz bu cihaza kaydedilmedi. İnternete bağlanıp bir kez aç.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
};

const cacheFirst = async (req, name) => {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) { await cache.put(req, res.clone()); trim(name, MAX_ASSETS); }
  return res;
};

const staleWhileRevalidate = async (req, name) => {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  const fresh = fetch(req).then(res => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || fresh;
};

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') { e.respondWith(networkFirstPage(req)); return; }
    if (url.pathname.startsWith('/assets/')) { e.respondWith(cacheFirst(req, ASSETS)); return; }
    if (SHELL_FILES.includes(url.pathname)) { e.respondWith(staleWhileRevalidate(req, SHELL)); return; }
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') { e.respondWith(staleWhileRevalidate(req, FONTS)); return; }
  /* Supabase ve diğer her şey: tarayıcının normal davranışı */
});
