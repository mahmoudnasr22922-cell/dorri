// خدمة بسيطة: تخزن ملفات التطبيق للفتح بدون إنترنت. مواقيت الصلاة تُحفظ داخل التطبيق وتُحسب تقريبيًا بدون إنترنت. الصوت المباشر والتفسير يحتاجان إنترنت.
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

/* التنبيهات: حدث push وفتح الإشعار */
self.addEventListener('push', function(e){
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) {
    try { d = { body: e.data ? e.data.text() : '' }; } catch (e2) { d = {}; }
  }
  var opts = {
    body: d.body || '',
    tag: d.tag || 'dorri-prayer',
    dir: 'rtl',
    lang: 'ar',
    icon: './icon-192.png',
    badge: './icon-192.png',
    data: { url: d.url || './' }
  };
  e.waitUntil(self.registration.showNotification(d.title || 'دُرّي', opts));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list){
    for (var i = 0; i < list.length; i++){
      var c = list[i];
      if (c.url && c.url.indexOf('/dorri/preview/') > -1){
        if (c.focus) c.focus();
        if (c.navigate) return c.navigate(url);
        return;
      }
    }
    return self.clients.openWindow(url);
  }));
});
