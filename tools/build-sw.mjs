// Génère sw.js avec la liste des fichiers à mettre en cache (à relancer avant chaque publication).
import { readdirSync, statSync, writeFileSync, readFileSync } from 'fs';
import { join } from 'path';
import { createHash } from 'crypto';
const root = new URL('..', import.meta.url).pathname;
const skip = new Set(['tools', '.git', 'node_modules', 'sw.js', 'README.md', '.nojekyll', 'tests']);
const files = []; const h = createHash('sha1');
(function walk(d) { for (const f of readdirSync(join(root, d))) { if (skip.has(f)) continue; const p = join(d, f); if (statSync(join(root, p)).isDirectory()) walk(p); else { files.push('./' + p); h.update(readFileSync(join(root, p))); } } })('');
const ver = h.digest('hex').slice(0, 10);
writeFileSync(join(root, 'sw.js'), `// Généré par tools/build-sw.mjs — ne pas modifier à la main.
const CACHE = 'sdb-${ver}';
const FILES = ${JSON.stringify(['./', ...files.sort()], null, 0)};
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
`);
console.log('sw.js', ver, files.length, 'fichiers');
