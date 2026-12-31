/* Remembro service worker. Built by vite.config.ts: the version and file list are filled in at build time. */
const CACHE = 'remembro-d241e4b7f25e'
const FILES = ["./","./assets/index-B1civoiR.css","./assets/index-CXTVk7Lw.js","./assets/PlaceMap-S2Vt4Ilq.js","./assets/PlaceMap-vh-t_kPv.css","./assets/plus-jakarta-sans-extra-wght-normal-D8krLrL-.woff2","./assets/plus-jakarta-sans-latin-ext-wght-normal-lDTdmkD6.woff2","./assets/plus-jakarta-sans-latin-wght-normal-Bt7XTwU7.woff2","./assets/plus-jakarta-sans-vietnamese-wght-normal-DitgXHDQ.woff2","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon.svg","./icons/maskable-512.png","./index.html","./manifest.webmanifest"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('remembro-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  if (request.mode === 'navigate') {
    // Newest page when online, saved page when offline.
    event.respondWith(fetch(request).catch(() => caches.match('./index.html', { ignoreSearch: true, ignoreVary: true })))
    return
  }
  event.respondWith(caches.match(request, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(request)))
})
