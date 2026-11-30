// Généré par tools/build-sw.mjs — ne pas modifier à la main.
const CACHE = 'sdb-1c512caa05';
const FILES = ["./","./css/style.css","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable.png","./index.html","./js/app.js","./js/art.js","./js/config.js","./js/engine/avatars.js","./js/engine/calc.js","./js/engine/keypad.js","./js/engine/num.js","./js/engine/rng.js","./js/engine/sigma.js","./js/engine/sound.js","./js/engine/state.js","./js/levels/level1-gen.js","./js/levels/level1.js","./js/levels/library.js","./js/puzzles/liars.js","./js/puzzles/pipes.js","./js/puzzles/widgets.js","./manifest.webmanifest","./vendor/katex/LICENSE.txt","./vendor/katex/fonts/KaTeX_AMS-Regular.woff2","./vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2","./vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2","./vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2","./vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2","./vendor/katex/fonts/KaTeX_Main-Bold.woff2","./vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2","./vendor/katex/fonts/KaTeX_Main-Italic.woff2","./vendor/katex/fonts/KaTeX_Main-Regular.woff2","./vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2","./vendor/katex/fonts/KaTeX_Math-Italic.woff2","./vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2","./vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2","./vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2","./vendor/katex/fonts/KaTeX_Script-Regular.woff2","./vendor/katex/fonts/KaTeX_Size1-Regular.woff2","./vendor/katex/fonts/KaTeX_Size2-Regular.woff2","./vendor/katex/fonts/KaTeX_Size3-Regular.woff2","./vendor/katex/fonts/KaTeX_Size4-Regular.woff2","./vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2","./vendor/katex/katex.min.css","./vendor/katex/katex.min.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
// Réseau d'abord (on voit toujours la dernière version), cache en secours (hors ligne).
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => {
    if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
