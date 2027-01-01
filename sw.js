// Keeps the pictures page and the pictures on it so it opens with no network.
// The page loads its style sheets from john0ogletree.github.io/css, so the worker keeps them
// with the page and the pictures it shows.

const CACHE = 'media-page-v54';
const CSS = 'https://john0ogletree.github.io/css/kernel.css';
const MEDIA_CSS = 'https://john0ogletree.github.io/css/media.css';
const SITE = 'https://john0ogletree.github.io/js/site.js?v=1';
const FILES = [
  './',
  './index.html',
  'https://john0ogletree.github.io/jao-phones-android/phones-android.png',
  'https://john0ogletree.github.io/jao-phones/phones.png',
  'https://john0ogletree.github.io/resume-phones-android/phones-android.png',
  'https://john0ogletree.github.io/resume-phones/phones.png',
  'https://john0ogletree.github.io/resume-print-a4/print-a4.png',
  'https://john0ogletree.github.io/resume-print-head/print-head.png',
  'https://john0ogletree.github.io/jao-og/og.png',
  'https://john0ogletree.github.io/resume-og/og.png',
  'https://john0ogletree.github.io/calc-og/og.png',
  'https://john0ogletree.github.io/check-og/og.png',
  'https://john0ogletree.github.io/midnight-og/og.png',
  'https://john0ogletree.github.io/storyline-og/og.png',
  'https://john0ogletree.github.io/video-og/og.png',
  'https://john0ogletree.github.io/review-og/og.png',
  'https://john0ogletree.github.io/review-avengers-doomsday/avengers-doomsday.jpg',
  'https://john0ogletree.github.io/review-frasier/frasier.jpg',
  'https://john0ogletree.github.io/privacy-og/og.png',
  'https://john0ogletree.github.io/minesweeper-screenshot-phone/screenshot-phone.png',
  'https://john0ogletree.github.io/minesweeper-screenshot-wide/screenshot-wide.png',
  'https://john0ogletree.github.io/minesweeper-og/og.png',
  'https://john0ogletree.github.io/snake-screenshot-phone/screenshot-phone.png',
  'https://john0ogletree.github.io/snake-screenshot-wide/screenshot-wide.png',
  'https://john0ogletree.github.io/snake-og/og.png',
  'https://john0ogletree.github.io/2048-screenshot-phone/screenshot-phone.png',
  'https://john0ogletree.github.io/2048-screenshot-wide/screenshot-wide.png',
  'https://john0ogletree.github.io/2048-og/og.png',
  'https://john0ogletree.github.io/markdown-screenshot-phone/screenshot-phone.png',
  'https://john0ogletree.github.io/markdown-screenshot-wide/screenshot-wide.png',
  'https://john0ogletree.github.io/markdown-og/og.png',
  'https://john0ogletree.github.io/tip-og/og-v2.png',
  'https://john0ogletree.github.io/og/og.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    // Keep the shared stylesheet and script too, so the page keeps its look
    // and its footer theme switch offline. A failure here does not stop the
    // page cache.
    for (const url of [CSS, MEDIA_CSS, SITE]) {
      try {
        const res = await fetch(url, { mode: 'no-cors', cache: 'no-cache' });
        if (res.ok || res.type === 'opaque') await cache.put(url, res);
      } catch (error) {}
    }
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
  } else if (request.url === CSS || request.url === MEDIA_CSS || request.url === SITE) {
    event.respondWith(shared(request));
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

// The network first for the shared stylesheet and script, so a changed file
// shows on the next visit. The stored copy answers when there is no network.
async function shared(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh.ok || fresh.type === 'opaque') await cache.put(request.url, fresh.clone());
    return fresh;
  } catch (error) {
    const kept = await cache.match(request.url, { ignoreVary: true });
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
