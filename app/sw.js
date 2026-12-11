/* sis. service worker: shows alerts that arrive while the app is closed.
   It never caches the app itself (app.js, style.css, index.html), so updates always load fresh.
   Only the third-party libraries in /vendor/ are kept, so reopening the app is faster.
   If a file in /vendor/ ever changes, raise the number in VENDOR. */
const VENDOR = 'sis-vendor-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin || !/\/vendor\//.test(u.pathname)) return;
  e.respondWith(caches.open(VENDOR).then(async (c) => {
    const hit = await c.match(e.request);
    if (hit) return hit;
    const res = await fetch(e.request);
    if (res.ok) c.put(e.request, res.clone());
    return res;
  }));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const tag = d.tag || 'sis';
  e.waitUntil((async () => {
    // Every alert gets its own tag. iPhone shows no banner when a new alert replaces an older one
    // with the same tag (all Demo Day messages shared 'topic-<id>', every "is home" of one sister
    // shared 'home-<id>'), so after the first one the rest arrived silently. The chat is kept in data.
    await self.registration.showNotification(d.title || 'sis.', {
      body: d.body || '',
      tag: tag + '~' + (d.mid || Date.now()),
      renotify: true,
      icon: 'apple-touch-icon.png',
      badge: 'apple-touch-icon.png',
      requireInteraction: tag.indexOf('sos') === 0,
      data: { url: d.url || './', mid: d.mid || '', tag },
    });
    // Tell an open app too: iPhone does not show the banner over the open app.
    try {
      const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      wins.forEach((c) => c.postMessage({ type: 'push', title: d.title || '', body: d.body || '', tag, mid: d.mid || '' }));
    } catch (_) { /* no open app */ }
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
    const tag = (e.notification.data && e.notification.data.tag) || (e.notification.tag || '').split('~')[0];
    // 'msg-<id>' opens that chat, 'tester' opens the Tester chat, 'topic-<id>' opens that topic
    const id = tag.indexOf('msg-') === 0 ? tag.slice(4) : tag === 'tester' || tag.indexOf('topic-') === 0 ? tag : null;
    const mid = (e.notification.data && e.notification.data.mid) || '';
    for (const c of all) { if ('focus' in c) { if (id) c.postMessage({ type: 'open-chat', id, mid }); return c.focus(); } }
    const base = ((e.notification.data && e.notification.data.url) || './').split('#')[0];
    const m = mid ? '&m=' + mid : '';
    return self.clients.openWindow(id === 'tester' || (id && id.indexOf('topic-') === 0) ? base + '#' + id + m : id ? base + '#msg-' + id + m : base);
  })());
});
