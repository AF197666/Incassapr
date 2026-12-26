const C = 'incassapro-v4' ;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll([
    './',
    './index.html',
    './incassapro2.html',
    './manifest.json',
    'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js'
  ])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k.startsWith('incassapro-') && k !== C)
      .map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(C).then(async c => {
    try {
      const r = await fetch(e.request);
      if (r.ok) await c.put(e.request, r.clone());
      return r;
    } catch {
      return await c.match(e.request) || Response.error();
    }
  }));
});
