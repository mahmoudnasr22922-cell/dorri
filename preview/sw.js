// خدمة بسيطة: تخزن ملفات التطبيق للفتح بدون إنترنت. مواقيت الصلاة تُحفظ داخل التطبيق وتُحسب تقريبيًا بدون إنترنت. الصوت المباشر والتفسير يحتاجان إنترنت.
// cache v107: تحديث كاش التطبيق بعد إزالة قسم القصص
const CACHE = 'amal-v107';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && !k.startsWith('dorri-')).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (/\/md8[34]-[^/]*\.bin$/.test(new URL(req.url).pathname)) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    try { const r = await fetch(req); c.put(req, r.clone()); return r; } catch { return (await c.match(req)) || (await c.match('./')) || Response.error(); }
  }));
});
