import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin, type UserConfig } from 'vite';
import { en } from './src/content/en.ts';
import { nl } from './src/content/nl.ts';
import { vulBouw } from './src/content/bouw.ts';
import { knowledge } from './src/buddy-knowledge.ts';
import { padKennis } from './src/pad-kennis.ts';
import { kits } from './src/kits.ts';
import { loadKijk } from './src/paths.ts';
import { PAKKETTEN, type Pakket } from './src/pakket.ts';
import type { Catalogus } from './src/content/catalogus.ts';
import type { Bron } from './src/content/bronnen.ts';
import { sitemap, staticPages, SITE, VINDBAAR_CSS } from './src/vindbaar.ts';

/**
 * Schrijft sw.js met de lijst van alle bestanden van deze build. De service worker zet ze bij het
 * eerste bezoek op het toestel, zodat de lessen daarna ook zonder internet werken.
 * Een pagina haalt hij eerst van het net (zo komt een nieuwe versie meteen binnen) en anders uit de opslag.
 */
function offline(): Plugin {
  let files: string[] = [];
  return {
    name: 'schakel-offline',
    // Pas na de CSS-verwerking. Anders staat er nog een leeg JS-bestand in de lijst dat Vite daarna verwijdert.
    enforce: 'post',
    apply: 'build',
    generateBundle(_, bundle) {
      const built = Object.keys(bundle).filter((f) => !f.endsWith('index.html') && !/^(les|pad|begrip|lessen|bronnen)\//.test(f) && !/^(sitemap\.xml|robots\.txt|vindbaar\.css)$/.test(f) && !f.startsWith('kennis-') && (!/\.woff2?$/.test(f) || /-latin-(?!ext)[^/]*\.woff2$/.test(f)));
      files = ['./', 'manifest.webmanifest', 'favicon.svg', 'icons/icon-192.png', 'icons/icon-512.png', ...built.sort()];
      const version = (JSON.parse(readFileSync('changelog.json', 'utf8')) as { version: string }[])[0].version;
      const id = createHash('sha1').update(version + '|' + files.join('|')).digest('hex').slice(0, 10);
      const source = `const CACHE = 'schakel-${id}';
const FILES = ${JSON.stringify(files)};
const keep = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('schakel-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  /* Video's komen altijd van het net: ze worden in stukjes opgehaald, en dat past niet in de opslag. */
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin || new URL(req.url).pathname.includes('/video/')) return;
  /* Alleen de startpagina zelf is de app. De losse pagina's per les (les/, pad/, begrip/) bewaart hij onder hun eigen adres. */
  const app = req.mode === 'navigate' && new URL(req.url).pathname === new URL('./', location).pathname;
  e.respondWith(app
    ? fetch(req).then((res) => keep('./', res)).catch(() => caches.match('./').then((hit) => hit ?? Response.error()))
    : req.mode === 'navigate'
    ? fetch(req).then((res) => keep(req, res)).catch(() => caches.match(req).then((hit) => hit ?? caches.match('./')).then((hit) => hit ?? Response.error()))
    : caches.match(req).then((hit) => hit ?? fetch(req).then((res) => keep(req, res))));
});
`;
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
    writeBundle({ dir }) {
      // Eén ontbrekend bestand laat de hele installatie van de offlineversie mislukken.
      if (!dir) return;
      const missing = files.filter((f) => !existsSync(join(dir, f === './' ? 'index.html' : f)));
      if (missing.length) this.error('Bestanden voor offline gebruik ontbreken: ' + missing.join(', '));
    },
  };
}

/** Laden per pad: in de site laden de bouwlessen pas als je er een opent. Het bouwen heeft ze allemaal nodig, in beide talen. */
let bouw: Promise<void> | undefined;
const bouwAlles = (): Promise<void> => (bouw ??= (async () => {
  const [{ bouwNl }, { bouwEn }] = await Promise.all([import('./src/content/nl-bouw.ts'), import('./src/content/en-bouw.ts')]);
  const lessen = bouwNl();
  vulBouw(en.lessons, bouwEn(lessen));
  vulBouw(nl.lessons, lessen);
})());

/**
 * Schrijft de onderdelen en de startdozen als JSON naast de site. De wekelijkse linkcontrole leest onderdelen.json;
 * startdozen.json is de basis voor een latere webshop.
 */
function data(): Plugin {
  return {
    name: 'schakel-data',
    apply: 'build',
    async generateBundle() {
      await bouwAlles();
      this.emitFile({ type: 'asset', fileName: 'onderdelen.json', source: JSON.stringify({ checked: nl.checked, parts: nl.parts }, null, 2) });
      const boxes = kits(nl).map((k) => ({ ...k, items: k.items.map((i) => ({ ...i, name: nl.parts[i.part].name, price: nl.parts[i.part].price, shop: nl.parts[i.part].shop, url: nl.parts[i.part].url })) }));
      this.emitFile({ type: 'asset', fileName: 'startdozen.json', source: JSON.stringify({ checked: nl.checked, boxes }, null, 2) });
      /* De kennis van het chatmaatje: de chatserver leest hem hier (zie buddy/LEESMIJ.md). Hij hoeft niet offline op het toestel. */
      this.emitFile({ type: 'asset', fileName: 'kennis-nl.txt', source: knowledge(nl, 'nl', padKennis(nl, 'nl')) });
      this.emitFile({ type: 'asset', fileName: 'kennis-en.txt', source: knowledge(en, 'en', padKennis(en, 'en')) });
    },
  };
}

/**
 * Vindbaar (src/vindbaar.ts): een gewone pagina per pad, les en begrip, het overzicht lessen/, sitemap.xml en robots.txt.
 * Zo kan een zoekmachine elke les vinden; de app zelf blijft op #-adressen.
 */
function vindbaar(): Plugin {
  return {
    name: 'schakel-vindbaar',
    apply: 'build',
    async generateBundle() {
      await loadKijk();
      await bouwAlles();
      const pages = staticPages(nl);
      for (const p of pages) this.emitFile({ type: 'asset', fileName: p.dir + '/index.html', source: p.html });
      this.emitFile({ type: 'asset', fileName: 'vindbaar.css', source: VINDBAAR_CSS });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(pages) });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\nSitemap: ' + SITE + 'sitemap.xml\n' });
    },
  };
}

/** Is de Android-app al uitgebracht? Dan toont de site onder Meer de downloadknop. */
const HAS_APP = existsSync('app/Schakel.apk');
/**
 * Reacties via giscus (zie src/reacties-core.ts). De workflow Publiceren vraagt de categorieën van GitHub Discussions op
 * en zet het antwoord in het bestand GISCUS_CATEGORIEEN. Zonder dat bestand, of zonder de categorieën, staat reageren uit.
 * Voor de lessen: Reacties op lessen of anders Announcements; voor ideeën: Ideeën of anders Ideas.
 */
function giscus(): { repo: string; repoId: string; les?: { name: string; id: string }; idee?: { name: string; id: string } } | null {
  const file = process.env.GISCUS_CATEGORIEEN;
  if (!file || !existsSync(file)) return null;
  try {
    const repo = JSON.parse(readFileSync(file, 'utf8')).data?.repository;
    const cats: { id: string; slug: string; name: string }[] = repo?.hasDiscussionsEnabled ? repo.discussionCategories?.nodes ?? [] : [];
    const pick = (...slugs: string[]) => { const c = slugs.map((s) => cats.find((x) => x.slug === s)).find(Boolean); return c ? { name: c.name, id: c.id } : undefined; };
    const les = pick('reacties-op-lessen', 'announcements'), idee = pick('ideeen', 'ideas');
    return les || idee ? { repo: 'renevanes/schakel', repoId: repo.id, les, idee } : null;
  } catch { return null; }
}

/**
 * Een pakket (src/pakket.ts) is de hele site in één map om zelf neer te zetten. Er gaat niets naar buiten: de instellingen
 * van statistiek, chatmaatje, accounts en Google-login zijn leeg, de winkels staan erin zonder links, en de losse vindbare
 * pagina's en de lijsten voor de chatserver en de linkcontrole komen er niet in. Alles staat in één script zonder
 * type="module" (src/pakket-start.ts), zodat het ook werkt als je index.html van een gedeelde schijf opent (file://):
 * daar laadt een browser geen modules.
 */
function pakket(naam: Pakket): Plugin {
  const leeg: Record<string, string> = {
    'buddy-config.json': '{"url":""}',
    'statistiek-config.json': '{"token":""}',
    'firebase-config.json': '{"apiKey":"","authDomain":"","projectId":"","appId":""}',
  };
  return {
    name: 'schakel-pakket-' + naam,
    load(id) {
      const f = Object.keys(leeg).find((x) => id.endsWith('/src/' + x));
      if (f) return leeg[f];
      /* Winkels en prijzen blijven als tekst, zonder links naar de winkel. */
      if (id.endsWith('/src/content/catalogus.json')) {
        const c = JSON.parse(readFileSync(id, 'utf8')) as Catalogus;
        for (const w of Object.values(c.winkels)) { w.site = ''; if (w.verzending) w.verzending.bron = ''; }
        for (const o of Object.values(c.onderdelen)) for (const a of o.aanbod) a.url = '';
        return JSON.stringify(c);
      }
      /* De bronnen blijven staan met naam en maker, zonder link. */
      if (id.endsWith('/src/content/bronnen.json')) return JSON.stringify((JSON.parse(readFileSync(id, 'utf8')) as Bron[]).map((b) => ({ ...b, url: '' })));
      return null;
    },
    enforce: 'pre',
    resolveId(source) {
      return /(^|\/)src\/start\.ts$/.test(source) ? fileURLToPath(new URL('./src/pakket-start.ts', import.meta.url)) : null;
    },
    transformIndexHtml: {
      order: 'post',
      handler: (html) => html
        .replace(/<link rel="sitemap"[^>]*>\n?/, '')
        .replace(/ Zonder JavaScript kun je wel <a href="lessen\/">alle paden en lessen<\/a> lezen\./, '')
        .replace(/<script type="module" crossorigin/g, '<script defer')
        .replace(/ crossorigin/g, ''),
    },
  };
}

export function siteConfig(mode: string): UserConfig {
  const naam = (PAKKETTEN as readonly string[]).includes(mode) ? (mode as Pakket) : null;
  return {
    base: './',
    build: naam
      ? { target: 'es2022', outDir: 'dist-' + naam, cssCodeSplit: false, modulePreload: false, chunkSizeWarningLimit: 20000, rolldownOptions: {
        output: { format: 'iife', codeSplitting: false },
        /* Alleen de laadhulp van Vite gebruikt import.meta; zonder losse stukken roept hij het nooit aan. */
        onLog: (level, log, next) => { if (log.code !== 'EMPTY_IMPORT_META') next(level, log); },
      } }
      : { target: 'es2022' },
    define: { __PAKKET__: JSON.stringify(naam), __HAS_APP__: JSON.stringify(!naam && HAS_APP), __GISCUS__: JSON.stringify(naam ? null : giscus()) },
    plugins: naam ? [pakket(naam), offline()] : [data(), vindbaar(), offline()],
  };
}

export default defineConfig(({ mode }) => siteConfig(mode));
