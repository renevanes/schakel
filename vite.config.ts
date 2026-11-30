import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

/**
 * Schrijft sw.js met de lijst van alle bestanden van deze build. De service worker zet ze bij het
 * eerste bezoek op het toestel, zodat de lessen daarna ook zonder internet werken.
 * Een pagina haalt hij eerst van het net (zo komt een nieuwe versie meteen binnen) en anders uit de opslag.
 */
function offline(): Plugin {
  return {
    name: 'schakel-offline',
    apply: 'build',
    generateBundle(_, bundle) {
      const built = Object.keys(bundle).filter((f) => f !== 'index.html' && (!/\.woff2?$/.test(f) || /-latin-(?!ext)[^/]*\.woff2$/.test(f)));
      const files = ['./', 'manifest.webmanifest', 'favicon.svg', 'icons/icon-192.png', 'icons/icon-512.png', ...built.sort()];
      const version = (JSON.parse(readFileSync('changelog.json', 'utf8')) as { version: string }[])[0].version;
      const id = createHash('sha1').update(version + '|' + files.join('|')).digest('hex').slice(0, 10);
      const source = `const CACHE = 'schakel-${id}';
const FILES = ${JSON.stringify(files)};
const keep = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('schakel-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(req.mode === 'navigate'
    ? fetch(req).then((res) => keep('./', res)).catch(() => caches.match('./').then((hit) => hit ?? Response.error()))
    : caches.match(req).then((hit) => hit ?? fetch(req).then((res) => keep(req, res))));
});
`;
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}

export default defineConfig({ base: './', build: { target: 'es2022' }, plugins: [offline()] });
