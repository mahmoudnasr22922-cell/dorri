/* دُرّي — service worker للتنبيهات فقط (بدون تخزين مؤقت) */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });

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
