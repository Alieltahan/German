/* Offline support: cache the whole game the first time it is opened, then serve it without internet.
   Bump CACHE when files change so devices fetch the new version. */
const CACHE = 'korb-liga-v14';
/* the recorded voice has its own cache, so game updates don't download it again. Bump it when audio/ changes. */
const AUDIO = 'korb-liga-audio-v1';
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/icon.svg',
  'guide.html',
  'stickers.html',
  'review.html',
  'js/guide.js',
  'js/stickers.js',
  'js/review.js',
  'css/guide.css',
  'css/stickers.css',
  'css/review.css',
  'js/namespace.js',
  'js/data/schema.js',
  'js/data/sounds.js',
  'js/data/songs.js',
  'js/data/courses.js',
  'js/data/videos.js',
  'js/data/shop.js',
  'js/data/level1.js',
  'js/data/level2.js',
  'js/data/level3.js',
  'js/data/level4.js',
  'js/data/level5.js',
  'js/data/level6.js',
  'js/data/level7.js',
  'js/data/level8.js',
  'js/data/level9.js',
  'js/data/level10.js',
  'js/data/level11.js',
  'js/data/level12.js',
  'js/data/level13.js',
  'js/data/level14.js',
  'js/data/level15.js',
  'js/data/level16.js',
  'js/data/level17.js',
  'js/data/level18.js',
  'js/data/level19.js',
  'js/data/level20.js',
  'js/data/level21.js',
  'js/data/level22.js',
  'js/data/level23.js',
  'js/data/level24.js',
  'js/data/level25.js',
  'js/data/level26.js',
  'js/data/level27.js',
  'js/data/words2.js',
  'js/data/grammar.js',
  'js/data/grammar2.js',
  'js/data/grammar3.js',
  'js/data/grammar4.js',
  'js/data/grammar5.js',
  'js/data/grammar6.js',
  'js/data/grammar7.js',
  'js/core/utils.js',
  'js/core/storage.js',
  'js/data/voice-index.js',
  'js/core/voice.js',
  'js/core/speech.js',
  'js/core/router.js',
  'js/core/textmatch.js',
  'js/core/badges.js',
  'js/core/progress.js',
  'js/components/ui.js',
  'js/components/sports.js',
  'js/components/typing.js',
  'js/components/tiles.js',
  'js/screens/home.js',
  'js/screens/levelMenu.js',
  'js/screens/packMenu.js',
  'js/screens/learn.js',
  'js/screens/result.js',
  'js/screens/game.js',
  'js/screens/talk.js',
  'js/screens/read.js',
  'js/screens/parent.js',
  'js/screens/album.js',
  'js/screens/mission.js',
  'js/screens/practice.js',
  'js/screens/listen.js',
  'js/screens/memory.js',
  'js/screens/blitz.js',
  'js/screens/trophies.js',
  'js/screens/sounds.js',
  'js/screens/voice.js',
  'js/screens/echo.js',
  'js/screens/songs.js',
  'js/screens/boss.js',
  'js/screens/shop.js',
  'js/screens/scramble.js',
  'js/screens/profile.js',
  'js/screens/grammar.js',
  'js/app.js',
  'css/base.css',
  'css/components.css',
  'css/screens.css',
  'css/parent.css',
  'css/album.css',
  'css/trophies.css',
  'css/sounds.css',
  'css/shop.css',
  'css/profile.css',
  'css/sports.css',
  'css/echo.css',
  'css/mission.css',
  'css/practice.css',
  'css/grammar.css',
  'assets/img/anzeigetafel.svg',
  'assets/img/fang.svg',
  'assets/img/halle.svg',
  'assets/img/homepage.svg',
  'assets/img/lineal.svg',
  'assets/img/mannschaft.svg',
  'assets/img/trainer.svg',
  'assets/img/trikot.svg',
  'assets/img/wirf.svg',
  'assets/img/wurf.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== AUDIO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; /* fonts etc. fall back to the browser */
  const audio = /\/audio\/[^/]+\.js$/.test(url.pathname);
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
    if (audio && res.ok) { const copy = res.clone(); e.waitUntil(caches.open(AUDIO).then((c) => c.put(e.request, copy))); }
    return res;
  })));
});

/* The page sends the list of voice bundles once it is running; fetch the missing ones one at a time. */
self.addEventListener('message', (e) => {
  const list = e.data && e.data.audio;
  if (!Array.isArray(list)) return;
  e.waitUntil(caches.open(AUDIO).then(async (c) => {
    for (const u of list) {
      try { if (!(await c.match(u))) await c.add(u); } catch (err) { /* offline: try again next time */ }
    }
  }));
});
