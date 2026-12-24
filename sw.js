/* Network first keeps the games and shared puzzle data current; cached copies work offline. */
const SENTENCE_ARENA_VERSION = '1.3.2-2026.11.07';
const CACHE = `edu-games-v25-sentence-${SENTENCE_ARENA_VERSION}`;
const ASSETS = [
  "./game-prompts.js",
  "./game-prompts.css",
  "./shared/math.js",
  "./shared/games.css",
  "./shared/race.js",
  "./shared/super-maths.js",
  "./equivalent-superheroes/index.html",
  "./equivalent-superheroes/game.js",
  "./equivalent-superheroes/thumbnail.svg",
  "./super-maths-junior/index.html",
  "./super-maths-junior/game.js",
  "./super-maths-junior/thumbnail.svg",
  "./super-maths-senior/index.html",
  "./super-maths-senior/game.js",
  "./super-maths-senior/thumbnail.svg",
  "./roll-convert/index.html",
  "./roll-convert/game.js",
  "./roll-convert/thumbnail.svg",
  "./prime-jump/index.html",
  "./prime-jump/game.js",
  "./prime-jump/thumbnail.svg",

  "./deck-discovery/index.html",
  "./deck-discovery/style.css",
  "./deck-discovery/game.js",
  "./deck-discovery/thumbnail.svg",
  "./safari-whole/index.html",
  "./safari-whole/style.css",
  "./safari-whole/game.js",
  "./safari-whole/thumbnail.svg",
  "./fraction-splash/index.html",
  "./fraction-splash/style.css",
  "./fraction-splash/game.js",
  "./fraction-splash/thumbnail.svg",
  "./gradient-clash/index.html",
  "./gradient-clash/style.css",
  "./gradient-clash/game.js",
  "./gradient-clash/thumbnail.svg",
  "./half-way-race/index.html",
  "./half-way-race/style.css",
  "./half-way-race/game.js",
  "./half-way-race/thumbnail.svg",
  "./factorisation-race/index.html",
  "./factorisation-race/style.css",
  "./factorisation-race/game.js",
  "./factorisation-race/thumbnail.svg",
  "./shape-expedition/index.html",
  "./shape-expedition/style.css",
  "./shape-expedition/game.js",
  "./shape-expedition/thumbnail.svg",
  "./root-quest/index.html",
  "./root-quest/style.css",
  "./root-quest/game.js",
  "./root-quest/thumbnail.svg",
  "./memory-safari/index.html",
  "./memory-safari/style.css",
  "./memory-safari/game.js",
  "./memory-safari/thumbnail.svg",
  "./fraction-four/index.html",
  "./fraction-four/style.css",
  "./fraction-four/game.js",
  "./fraction-four/thumbnail.svg",
  "./sentence-arena/index.html",
  `./sentence-arena/style.css?v=${SENTENCE_ARENA_VERSION}`,
  `./sentence-arena/game.js?v=${SENTENCE_ARENA_VERSION}`,
  `./sentence-arena/questions.json?v=${SENTENCE_ARENA_VERSION}`,
  "./sentence-arena/thumbnail.svg",
  "./little-keys/index.html",
  "./little-keys/style.css",
  "./little-keys/game.js",
  "./little-keys/tones.js",
  "./little-keys/notation.js",
  "./little-keys/variations.js",
  "./little-keys/layouts.js",
  "./little-keys/recorder.js",
  "./little-keys/harmonica.js",
  "./little-keys/percussion.js",
  "./little-keys/play-screen.js",
  "./little-keys/thumbnail.svg",
  "./",
  "./index.html",
  "./games.json",
  "./manifest.webmanifest",
  "./pwa.js",
  "./icons/icon-192.png",
  "./icons/icon-180.png",
  "./icons/icon-512.png",
  "./crossword/index.html",
  "./crossword/pdf.js",
  "./crossword/puzzles.json",
  "./crossword/script.js",
  "./crossword/style.css",
  "./crossword/thumbnail.svg",
  "./crossword/vendor/qrcode.js",
  "./word-search/game.js",
  "./word-search/index.html",
  "./word-search/pdf.js",
  "./word-search/pdf-options.js",
  "./word-search/style.css",
  "./word-search/thumbnail.svg",
  "./word-scramble/game.js",
  "./word-scramble/index.html",
  "./word-scramble/pdf.js",
  "./word-scramble/pdf-options.js",
  "./word-scramble/style.css",
  "./word-scramble/thumbnail.svg",
  "./spelling-detectives/index.html",
  "./spelling-detectives/style.css",
  "./spelling-detectives/game.js",
  "./spelling-detectives/thumbnail.svg"
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url => new Request(url, {cache: 'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('edu-games-') && key !== CACHE).map(key => caches.delete(key)))));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Sentence Arena versions have separate entries; other games retain their existing keys.
    const arenaPath = new URL('./sentence-arena/', self.registration.scope).pathname;
    const cacheKey = new Request(url.pathname.startsWith(arenaPath) ? url.href : url.origin + url.pathname);
    try {
      const response = await fetch(event.request, {cache: 'no-cache'});
      if (response.ok) {
        try { await cache.put(cacheKey, response.clone()); } catch {}
      }
      return response;
    } catch {
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
      if (url.pathname.endsWith('/')) {
        const index = await cache.match(new URL('index.html', url).href);
        if (index) return index;
      }
      return new Response('This page is not available offline. Reconnect and try again.', {status: 503, headers: {'Content-Type': 'text/plain'}});
    }
  })());
});
