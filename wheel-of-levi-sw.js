// Wheel of Levi offline support. Saves the game and its art on the device the first time it
// loads over wifi, so it keeps working with no connection. Scoped to Wheel_of_Levi.html only;
// the other games in this repo are untouched. Bump VERSION when the file list changes.
const VERSION = 'wheel-of-levi-v2';
const FILES = [
  "Wheel_of_Levi.html",
  "wheel-of-levi/manifest.json",
  "wheel-of-levi/icon-192.png",
  "wheel-of-levi/icon-512.png",
  "wheel-of-levi/fonts/lilita-one-latin-400-normal.woff2",
  "wheel-of-levi/fonts/nunito-latin-700-normal.woff2",
  "wheel-of-levi/fonts/nunito-latin-800-normal.woff2",
  "wheel-of-levi/fonts/nunito-latin-900-normal.woff2",
  "wheel-of-levi/fonts/unbounded-latin-900-normal.woff2",
  "wheel-of-levi/scare-angler.jpg",
  "wheel-of-levi/scare-moth.jpg",
  "wheel-of-levi/scare-owl.jpg",
  "wheel-of-levi/cards/card-00.jpg",
  "wheel-of-levi/cards/card-01.jpg",
  "wheel-of-levi/cards/card-02.jpg",
  "wheel-of-levi/cards/card-03.jpg",
  "wheel-of-levi/cards/card-04.jpg",
  "wheel-of-levi/cards/card-05.jpg",
  "wheel-of-levi/cards/card-06.jpg",
  "wheel-of-levi/cards/card-07.jpg",
  "wheel-of-levi/cards/card-08.jpg",
  "wheel-of-levi/cards/card-09.jpg",
  "wheel-of-levi/cards/card-10.jpg",
  "wheel-of-levi/cards/card-11.jpg",
  "wheel-of-levi/cards/card-12.jpg",
  "wheel-of-levi/cards/card-13.jpg",
  "wheel-of-levi/cards/card-14.jpg",
  "wheel-of-levi/cards/card-15.jpg",
  "wheel-of-levi/cards/card-16.jpg",
  "wheel-of-levi/cards/card-17.jpg",
  "wheel-of-levi/cards/card-18.jpg",
  "wheel-of-levi/cards/card-19.jpg",
  "wheel-of-levi/cards/card-20.jpg",
  "wheel-of-levi/cards/card-21.jpg",
  "wheel-of-levi/cards/card-22.jpg",
  "wheel-of-levi/cards/card-23.jpg",
  "wheel-of-levi/cards/card-24.jpg",
  "wheel-of-levi/cards/card-25.jpg",
  "wheel-of-levi/cards/card-26.jpg",
  "wheel-of-levi/cards/card-27.jpg",
  "wheel-of-levi/cards/card-28.jpg",
  "wheel-of-levi/cards/card-29.jpg",
  "wheel-of-levi/cards/card-30.jpg",
  "wheel-of-levi/cards/card-31.jpg",
  "wheel-of-levi/cards/card-32.jpg",
  "wheel-of-levi/cards/card-33.jpg",
  "wheel-of-levi/cards/card-34.jpg",
  "wheel-of-levi/cards/card-35.jpg",
  "wheel-of-levi/cards/card-36.jpg",
  "wheel-of-levi/cards/card-37.jpg",
  "wheel-of-levi/cards/card-38.jpg",
  "wheel-of-levi/cards/card-39.jpg",
  "wheel-of-levi/cards/card-40.jpg",
  "wheel-of-levi/cards/card-41.jpg",
  "wheel-of-levi/cards/card-42.jpg",
  "wheel-of-levi/cards/card-43.jpg",
  "wheel-of-levi/cards/card-44.jpg",
  "wheel-of-levi/cards/card-45.jpg",
  "wheel-of-levi/cards/card-46.jpg",
  "wheel-of-levi/cards/card-47.jpg",
  "wheel-of-levi/cards/card-48.jpg",
  "wheel-of-levi/cards/card-49.jpg",
  "wheel-of-levi/cards/card-50.jpg",
  "wheel-of-levi/cards/card-51.jpg",
  "wheel-of-levi/cards/card-52.jpg",
  "wheel-of-levi/cards/card-53.jpg",
  "wheel-of-levi/cards/card-54.jpg",
  "wheel-of-levi/cards/card-55.jpg",
  "wheel-of-levi/cards/card-56.jpg",
  "wheel-of-levi/cards/card-57.jpg",
  "wheel-of-levi/cards/card-58.jpg",
  "wheel-of-levi/cards/card-59.jpg",
  "wheel-of-levi/cards/card-60.jpg",
  "wheel-of-levi/cards/card-61.jpg",
  "wheel-of-levi/cards/card-62.jpg"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('wheel-of-levi-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // The game page: try the network first so updates arrive on wifi; fall back to the saved copy.
  if (req.mode === 'navigate' || req.url.split('?')[0].endsWith('/Wheel_of_Levi.html')) {
    e.respondWith((async () => {
      try {
        const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
        const res = await fetch(req, {signal: ctl.signal}); clearTimeout(t);
        if (res.ok) (await caches.open(VERSION)).put('Wheel_of_Levi.html', res.clone());
        return res;
      } catch (err) {
        return (await caches.match('Wheel_of_Levi.html')) || Response.error();
      }
    })());
    return;
  }
  // Art, fonts and icons: use the saved copy, fetch only if it is missing.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
