// Keeps the pictures page and the pictures on it so it opens with no network.
// The page has its styles inside it, so the page and the pictures it shows
// are the only files it keeps.

const CACHE = 'media-page-v26';
const FILES = [
  './',
  './index.html',
  './jao/phones-android.png',
  './jao/phones.png',
  './resume/phones-android.png',
  './resume/phones.png',
  './resume/print-a4.png',
  './resume/print-head.png',
  './jao/og.png',
  './resume/og.png',
  './calc/og.png',
  './check/og.png',
  './midnight/og.png',
  './frame/og.png',
  './video/og.png',
  './privacy/og.png',
  './og.png',
  './favicon.svg',
  './jao/favicon.svg',
  './tip/favicon.svg',
  './banner/favicon.svg',
  './css/favicon.svg',
  './check/favicon.svg',
  './privacy/favicon.svg',
  './resume/favicon.svg',
  './calc/favicon.svg',
  './midnight/favicon.svg',
  './frame/favicon.svg',
  './video/favicon.svg',
  './links/gofundme.svg',
  './links/chuffed.svg',
  './links/github.svg',
  './links/bluesky.svg',
  './links/facebook.svg',
  './links/instagram.svg',
  './links/threads.svg',
  './links/tiktok.svg',
  './links/x.svg',
  './links/twitch.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    event.respondWith(page(request));
  } else if (new URL(request.url).origin === self.location.origin) {
    event.respondWith(asset(request));
  }
});

// The network first, so a new page shows when there is a link. The cache
// second, so the page opens with no link at all.
async function page(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh.ok) {
      const type = fresh.headers.get('content-type') || '';
      if (type.indexOf('html') !== -1) await cache.put(request.url, fresh.clone());
    }
    return fresh;
  } catch (error) {
    const kept = await cache.match(request, { ignoreSearch: true, ignoreVary: true })
      || await cache.match('./index.html', { ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}

// The stored picture answers first. A picture not stored yet comes from the
// network and is kept for the next visit.
async function asset(request) {
  const cache = await caches.open(CACHE);
  const kept = await cache.match(request, { ignoreSearch: true });
  if (kept) return kept;
  try {
    const fresh = await fetch(request);
    if (fresh.ok) await cache.put(request, fresh.clone());
    return fresh;
  } catch (error) {
    return Response.error();
  }
}
