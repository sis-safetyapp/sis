/* sis. service worker: shows alerts that arrive while the app is closed.
   It does not cache anything, so the app always loads fresh. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const tag = d.tag || 'sis';
  e.waitUntil((async () => {
    await self.registration.showNotification(d.title || 'sis.', {
      body: d.body || '',
      tag,
      icon: 'apple-touch-icon.png',
      badge: 'apple-touch-icon.png',
      requireInteraction: tag.indexOf('sos') === 0,
      data: { url: d.url || './' },
    });
    // app icon badge: number of alerts still waiting; the app corrects it when opened
    try {
      if (self.navigator && self.navigator.setAppBadge) {
        const n = (await self.registration.getNotifications()).length;
        await self.navigator.setAppBadge(n || 1);
      }
    } catch (_) { /* badge not supported */ }
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const tag = e.notification.tag || '', id = tag.indexOf('msg-') === 0 ? tag.slice(4) : null;
    for (const c of all) { if ('focus' in c) { if (id) c.postMessage({ type: 'open-chat', id }); return c.focus(); } }
    const base = ((e.notification.data && e.notification.data.url) || './').split('#')[0];
    return self.clients.openWindow(id ? base + '#msg-' + id : base);
  })());
});
