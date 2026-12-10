const prefix = "coachplan:";
const version = "ebaba4c3a5064dfc5b";
const cacheName = prefix + self.registration.scope + ':' + version;
const index = new URL('index.html', self.registration.scope).href;
const files = new Set(["assets/esm-B2zA-bTD.js","assets/esm-BWuu11Dy.js","assets/esm-DWYCSrMY.js","assets/field-CUUgYK3J.js","assets/index-CH2GQqJk.js","assets/index-Dtu9IB5a.css","assets/misterlab-logo-header-CaAc3cfy.png","assets/web-CY5ZqqFZ.js","assets/web-CokQ_LEJ.js","assets/web-Dl-7UsRl.js","assets/zip-D1mr_MEf.js","favicon.png","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","manifest.webmanifest"].map(path => new URL(path, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...files].map(url => new Request(url, { cache: 'reload' })))));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix + self.registration.scope + ':') && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const url = new URL(request.url);
  const root = new URL(self.registration.scope);
  const home = request.mode === 'navigate' && (url.pathname === root.pathname || url.pathname === new URL(index).pathname);
  if (!home && !files.has(request.url)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    // The local build files are invariant, even when a module request adds an Origin header.
    const response = await cache.match(home ? index : request.url, { ignoreVary: true });
    return response || fetch(request);
  }));
});
