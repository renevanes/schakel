/**
 * Vindbaar: bij elke build maakt Schakel een eigen, gewone webpagina per pad, les en begrip, plus een overzicht
 * van alle lessen en een sitemap. De app zelf leeft op #-adressen; een zoekmachine ziet die als één pagina.
 * Deze pagina's hebben een echte titel, een omschrijving en een korte samenvatting, en een knop die de les in de app opent.
 * Ze zijn Nederlands (de bron) en halen niets van buiten op. vite.config.ts schrijft ze weg; tests/vindbaar.test.ts kijkt ze na.
 */
import type { Content } from './content/types';
import { PATHS, codeSet, kijkLesson, KIJK, pathItems, pathTabs, type PathDef } from './paths';
import { LEER_ROUTES, type LeerRoute } from './content/leerroutes';
import { KERNPUNTEN } from './content/kernpunten';
import { BRONNEN, HOOFDSTUK_BRONNEN, LES_BRONNEN, type BronSoort } from './content/bronnen';
import { plain } from './buddy-knowledge';

export const SITE = 'https://renevanes.github.io/schakel/';

/** Eén pagina: waar hij komt te staan (map met index.html) en de HTML. */
export interface StaticPage { dir: string; title: string; description: string; html: string }

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Hooguit n tekens, afgebroken op een woord. */
export const clip = (s: string, n = 155): string => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:]$/, '') + '…');

const nlW = (x: readonly [string, string] | string): string => (typeof x === 'string' ? x : x[0]);

/** Een les in een pad, met Nederlandse teksten, ook als Node Engels als taal heeft. */
export interface FoundLesson { slug: string; href: string; title: string; goal: string; chapterKey: string; chapter: string; path: PathDef; about: string[]; points: string[] }

export function lessonsOf(c: Content, p: PathDef): FoundLesson[] {
  const P = (s: string) => plain(s, c);
  return pathItems(c, p).map((it) => {
    const kijk = kijkLesson(it.slug);
    const code = p.code ? codeSet(p.key).lessons.find((l) => l.slug === it.slug) : undefined;
    const kChapter = KIJK.find((k) => k.chapter.key === it.chapter.key && k.lessons.some((l) => l.slug === it.slug));
    const cChapter = code ? codeSet(p.key).chapters.find((ch) => ch.key === code.chapter) : undefined;
    const title = it.lesson ? it.lesson.title : kijk ? nlW(kijk.title) : code ? nlW(code.title) : it.title;
    const goal = it.lesson ? it.lesson.goal : kijk ? nlW(kijk.goal) : code ? nlW(code.goal) : it.goal;
    const chapter = it.lesson ? it.chapter.title : kChapter ? nlW(kChapter.chapter.title) : cChapter ? nlW(cChapter.title) : it.chapter.title;
    const about = it.lesson ? [it.lesson.intro.what, it.lesson.intro.learn] : kijk ? [nlW(kijk.learn)] : code ? [nlW(code.what), nlW(code.learn)] : [];
    return { slug: it.slug, href: it.href, title: P(title), goal: P(goal), chapterKey: it.chapter.key, chapter: P(chapter), path: p, about: about.map(P).filter(Boolean), points: (KERNPUNTEN[it.slug] ?? []).map((x) => P(x[0])) };
  });
}

/** Alle lessen, elke les één keer, bij het eerste pad waarin hij staat. */
export function allLessons(c: Content): FoundLesson[] {
  const seen = new Set<string>(), out: FoundLesson[] = [];
  for (const p of PATHS) for (const l of lessonsOf(c, p)) if (!seen.has(l.slug)) { seen.add(l.slug); out.push(l); }
  return out;
}

/** De opmaak van alle losse pagina's, in één bestand (vindbaar.css) dat de browser één keer ophaalt. */
export const VINDBAAR_CSS = `:root{--ink:#14303a;--soft:#4b6470;--sea:#0d5c75;--line:#d7e3e8;--paper:#f6fafb}
*{box-sizing:border-box}body{margin:0;font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--paper)}
header{display:flex;gap:.6rem;align-items:baseline;padding:.8rem 1rem;background:var(--sea);color:#fff}header a{color:#fff;font-weight:700;text-decoration:none;font-size:1.15rem}header span{opacity:.85;font-size:.9rem}
main{max-width:44rem;margin:0 auto;padding:1.2rem 1rem 7rem}.kicker{margin:0;color:var(--soft);font-size:.85rem;text-transform:uppercase;letter-spacing:.04em}
h1{margin:.2rem 0 .6rem;font-size:1.7rem;line-height:1.2}h2{font-size:1.1rem;margin:1.6rem 0 .4rem}.lead{font-size:1.1rem}
ul{padding-left:1.2rem}li{margin:.25rem 0}a{color:var(--sea)}.list a{display:block;padding:.45rem 0;border-bottom:1px solid var(--line);text-decoration:none}.list small{display:block;color:var(--soft)}
nav.near{display:grid;gap:.6rem;margin-top:1.6rem;font-size:.95rem}@media(min-width:620px){nav.near{grid-template-columns:1fr auto 1fr}nav.near a:last-child{text-align:right}}
.bar{position:fixed;left:0;right:0;bottom:0;padding:.75rem 1rem;background:#fff;border-top:1px solid var(--line);display:flex;justify-content:center}
.btn{display:inline-block;min-height:44px;padding:.6rem 1.4rem;border-radius:999px;background:var(--sea);color:#fff;font-weight:600;text-decoration:none}`;

function page(dir: string, title: string, description: string, body: string, open: { href: string; label: string }): StaticPage {
  const up = dir ? '../'.repeat(dir.split('/').length) : './';
  const url = SITE + (dir ? dir + '/' : '');
  const html = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Schakel</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Schakel">
<meta property="og:title" content="${esc(title)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}icons/icon-512.png">
<meta name="theme-color" content="#0d5c75">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}vindbaar.css">
</head>
<body>
<header><a href="${up}">Schakel</a><span>Snap hoe techniek werkt</span></header>
<main>
${body}
</main>
<div class="bar"><a class="btn" href="${up}${open.href}">${esc(open.label)}</a></div>
</body>
</html>
`;
  return { dir, title, description, html };
}

const lessonDir = (slug: string) => 'les/' + slug;
const pathDir = (key: string) => 'pad/' + key;
const termDir = (id: string) => 'begrip/' + id;
const routeDir = (key: string) => 'route/' + key;

function lessonPage(l: FoundLesson, prev?: FoundLesson, next?: FoundLesson): StaticPage {
  const body = `<p class="kicker">${esc(l.path.title)}${l.chapter !== l.path.title ? ' · ' + esc(l.chapter) : ''}</p>
<h1>${esc(l.title)}</h1>
<p class="lead">${esc(l.goal)}</p>
${l.about.map((a) => `<p>${esc(a)}</p>`).join('\n')}
${l.points.length ? `<h2>Dit weet je na de les</h2>\n<ul>${l.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
<nav class="near">${prev ? `<a href="../${prev.slug}/">← ${esc(prev.title)}</a>` : '<span></span>'}<a href="../../${pathDir(l.path.key)}/">${esc(l.path.title)}</a>${next ? `<a href="../${next.slug}/">${esc(next.title)} →</a>` : '<span></span>'}</nav>`;
  return page(lessonDir(l.slug), l.title, clip([l.goal, ...l.about].join(' ')), body, { href: l.href, label: 'Open de les' });
}

function pathPage(p: PathDef, lessons: FoundLesson[]): StaticPage {
  const chapters: { title: string; items: FoundLesson[] }[] = [];
  for (const l of lessons) { const last = chapters[chapters.length - 1]; if (last && last.title === l.chapter) last.items.push(l); else chapters.push({ title: l.chapter, items: [l] }); }
  const body = `<p class="kicker">Pad · ${lessons.length} lessen</p>
<h1>${esc(p.title)}</h1>
<p class="lead">${esc(p.sub)}</p>
<p>${esc(p.learn)}</p>
<p>${esc(p.needs)}</p>
${chapters.map((ch) => `<h2>${esc(ch.title)}</h2>\n<div class="list">${ch.items.map((l) => `<a href="../../${lessonDir(l.slug)}/">${esc(l.title)}<small>${esc(l.goal)}</small></a>`).join('')}</div>`).join('\n')}
<p><a href="../../lessen/">Alle paden</a></p>`;
  return page(pathDir(p.key), p.title, clip(p.sub + '. ' + p.learn), body, { href: '#pad-' + p.key, label: 'Open het pad' });
}

/** Een route (plan invalshoeken, 15 dec 2026): de hoofdstukken met hun vraag en de lessen uit alle paden, met de maat erbij. */
const MAAT_NL = { kort: 'Kennismaken', volledig: 'Volledig', vak: 'Technisch' } as const;
function routePage(r: LeerRoute, bySlug: Map<string, FoundLesson>): StaticPage {
  const n = new Set(r.chapters.flatMap((ch) => ch.lessen.map(([s]) => s))).size;
  const body = `<p class="kicker">Route · ${n} lessen</p>
<h1>${esc(r.title[0])}</h1>
<p class="lead">${esc(r.vraag[0])}</p>
<p>${esc(r.doel[0])}</p>
<p>Een route zet lessen uit alle paden van Schakel op een rij. Kies in Schakel hoeveel je wilt weten: Kennismaken, Volledig of Vak.</p>
${r.chapters.map((ch) => `<h2>${esc(ch.title[0])}</h2>\n<p>${esc(ch.vraag[0])}</p>\n<div class="list">${ch.lessen.flatMap(([slug, m]) => { const l = bySlug.get(slug); return l ? [`<a href="../../${lessonDir(l.slug)}/">${esc(l.title)}<small>${esc(MAAT_NL[m])} · uit ${esc(l.path.title)}</small></a>`] : []; }).join('')}</div>`).join('\n')}
<p><a href="../../lessen/">Alle paden en routes</a></p>`;
  return page(routeDir(r.key), r.title[0], clip(r.vraag[0] + ' ' + r.doel[0]), body, { href: '#route-' + r.key, label: 'Open de route' });
}

function termPage(c: Content, id: string): StaticPage {
  const g = c.glossary[id], P = (s: string) => plain(s, c);
  const title = P(g.t), kid = g.kid ? P(g.kid) : '';
  const body = `<p class="kicker">Begrip</p>
<h1>${esc(title)}</h1>
${kid && kid.toLowerCase() !== title.toLowerCase() ? `<p class="lead">In gewone woorden: ${esc(kid)}</p>` : ''}
<p>${esc(P(g.s))}</p>
<p>${esc(P(g.x))}</p>
<p><a href="../../lessen/">Alle lessen</a></p>`;
  return page(termDir(id), title, clip(P(g.s) + ' ' + P(g.x)), body, { href: '#begrip-' + id, label: 'Open in Schakel' });
}

function overview(c: Content): StaticPage {
  const terms = Object.keys(c.glossary).sort((a, b) => plain(c.glossary[a].t, c).localeCompare(plain(c.glossary[b].t, c), 'nl'));
  const body = `<p class="kicker">Overzicht</p>
<h1>Alle paden en lessen</h1>
<p class="lead">Schakel is gratis en werkt ook zonder internet. Je probeert alles eerst op je scherm; waar het kan bouw je het daarna echt.</p>
<div class="list">${PATHS.map((p) => `<a href="../${pathDir(p.key)}/">${esc(p.title)}<small>${esc(p.sub)}</small></a>`).join('')}</div>
<h2>Routes</h2>
<div class="list">${LEER_ROUTES.map((r) => `<a href="../${routeDir(r.key)}/">${esc(r.title[0])}<small>${esc(r.vraag[0])}</small></a>`).join('')}</div>
<p><a href="../bronnen/">Bronnen bij de lessen</a></p>
<h2>Begrippen</h2>
<p>${terms.map((id) => `<a href="../${termDir(id)}/">${esc(plain(c.glossary[id].t, c))}</a>`).join(' · ')}</p>`;
  return page('lessen', 'Alle paden en lessen', 'Alle leerpaden van Schakel op een rij: computer bouwen, hoe AI werkt, netwerk en veiligheid, pc samenstellen, programmeren, robots, sensoren, Pico en ESP32.', body, { href: '#leren', label: 'Open Schakel' });
}

/** De index van alle bronnen, per soort, met de paden waar een bron bij hoort. */
const SOORT_NL: Record<BronSoort, string> = { boek: 'Boeken en cursussen', uitleg: 'Uitleg en naslag', onderzoek: 'Onderzoek', instantie: 'Overheid en instanties', standaard: 'Standaarden', maker: 'Van de maker', museum: 'Museum en geschiedenis' };
function sourcesPage(c: Content, bySlug: Map<string, FoundLesson>): StaticPage {
  const paden = new Map<string, Set<PathDef>>(BRONNEN.map((b) => [b.id, new Set()]));
  for (const p of PATHS) for (const tab of pathTabs(c, p)) for (const id of HOOFDSTUK_BRONNEN[tab.id] ?? []) paden.get(id)?.add(p);
  for (const [slug, ids] of Object.entries(LES_BRONNEN)) for (const id of ids) { const l = bySlug.get(slug); if (l) paden.get(id)?.add(l.path); }
  const body = `<p class="kicker">Index</p>
<h1>Bronnen</h1>
<p class="lead">De lessen van Schakel zijn in eigen woorden geschreven. Bij deze bronnen kun je de uitleg nakijken en verder lezen.</p>
${(Object.keys(SOORT_NL) as BronSoort[]).map((s) => `<h2>${SOORT_NL[s]}</h2>\n<ul>${BRONNEN.filter((b) => b.soort === s).sort((a, b) => a.naam[0].localeCompare(b.naam[0], 'nl')).map((b) => `<li><a href="${esc(b.url)}">${esc(b.naam[0])}</a> · ${esc(b.maker[0])}. ${esc(b.wat[0])} Bij ${[...paden.get(b.id)!].map((p) => `<a href="../${pathDir(p.key)}/">${esc(p.title)}</a>`).join(', ')}.</li>`).join('')}</ul>`).join('\n')}
<p><a href="../lessen/">Alle paden en lessen</a></p>`;
  return page('bronnen', 'Bronnen', 'Boeken, onderzoek, instanties, standaarden en makers bij de lessen van Schakel, met de paden waar ze bij horen.', body, { href: '#bronnen', label: 'Open in Schakel' });
}

/** Alle losse pagina's: het overzicht, de bronnen, per pad, per les en per begrip. */
export function staticPages(c: Content): StaticPage[] {
  const out: StaticPage[] = [overview(c)];
  const done = new Set<string>();
  for (const p of PATHS) {
    const lessons = lessonsOf(c, p);
    out.push(pathPage(p, lessons));
    lessons.forEach((l, i) => { if (done.has(l.slug)) return; done.add(l.slug); out.push(lessonPage(l, lessons[i - 1], lessons[i + 1])); });
  }
  const bySlug = new Map(allLessons(c).map((l) => [l.slug, l]));
  out.push(sourcesPage(c, bySlug));
  for (const r of LEER_ROUTES) out.push(routePage(r, bySlug));
  for (const id of Object.keys(c.glossary)) out.push(termPage(c, id));
  return out;
}

/** sitemap.xml met de startpagina en alle losse pagina's, zonder lastmod: de bouwdatum zegt niet wanneer een les veranderde. */
export function sitemap(pages: StaticPage[]): string {
  const urls = ['', ...pages.map((p) => p.dir + '/')];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`;
}
