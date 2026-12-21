/**
 * Schakelstad: je voortgang als kaart. Elk pad is een wijk, elke les een gebouw.
 * Nog niet begonnen is een lichte omtrek, bezig staat in de steigers, klaar krijgt kleur,
 * en echt gebouwd krijgt een brandende lamp op het dak. De volgende les heeft een markering.
 * city() is zonder DOM en draait ook in de tests; districtSvg() maakt de tekening als losse SVG.
 */
import type { Content } from './content/types';
import { PATHS, lessonStatus, pathItems, pathProgress, statusName, type LessonStatus, type PathDef, type PathKey, type ProgressStore } from './paths';
import { t } from './i18n';

export interface Plot { slug: string; title: string; href: string; status: LessonStatus; next: boolean; last: boolean; u: number; v: number; h: number }
export interface District { key: PathKey; title: string; name: string; plots: Plot[]; done: number; built: number; total: number }

/** De wijknamen: een plek in de stad die past bij wat je er leert. */
export const DISTRICT_NAMES: Record<PathKey, string> = {
  computer: t('De Rekenfabriek'), maken: t('De Makerij'), ai: t('Het Denklab'), 'ai-gebruiken': t('Het Vraagplein'), 'ai-wereld': t('Het Forum'), 'ai-werk': t('De Werkvloer'), 'ai-binnen': t('De Modelwerkplaats'), 'ai-bouwen': t('De Hulpjesfabriek'), samenstellen: t('De Schroevendraaierstraat'), netwerk: t('Het Knooppunt'), apparaten: t('De Zendmast'), beveiliging: t('De Kluis'), ruimtevaart: t('De Lanceerbasis'), energie: t('De Centrale'), wiskunde: t('Het Rekenhuis'),
};

const PER_ROW = 6;

/** Zet de lessen van een pad neer: een rij per hoofdstuk, na zes gebouwen een nieuwe rij. */
export function district(c: Content, s: ProgressStore, p: PathDef): District {
  const items = pathItems(c, p), pr = pathProgress(c, s, p), plots: Plot[] = [];
  let row = -1, col = 0, chapter = '';
  items.forEach((it, i) => {
    if (it.chapter.key !== chapter || col === PER_ROW) { row++; col = 0; chapter = it.chapter.key; }
    const last = i === items.length - 1 || items[i + 1].chapter.key !== it.chapter.key;
    /* De hoogte wisselt per gebouw; het laatste gebouw van een hoofdstuk is een toren. */
    const h = last ? 40 : 18 + ((it.slug.length * 7 + i * 3) % 3) * 6;
    plots.push({ slug: it.slug, title: it.title, href: it.href, status: lessonStatus(s, it.slug), next: pr.next?.slug === it.slug, last, u: col * 1.5, v: row * 1.7, h });
    col++;
  });
  return { key: p.key, title: p.title, name: DISTRICT_NAMES[p.key], plots, done: pr.done, built: pr.built, total: pr.total };
}

export const city = (c: Content, s: ProgressStore): District[] => PATHS.map((p) => district(c, s, p)).filter((d) => d.total);

const W = 22, H = 11, A = 0.5;
const pt = (u: number, v: number, lift = 0): [number, number] => [(u - v) * W, (u + v) * H - lift];
const poly = (ps: [number, number][], cls: string): string => '<polygon class="' + cls + '" points="' + ps.map(([x, y]) => x.toFixed(1) + ',' + y.toFixed(1)).join(' ') + '"/>';

/** Eén gebouw: een blok met een dak, twee zijkanten en ramen. */
function building(b: Plot): string {
  const { u, v } = b, h = b.status === 'bezig' ? b.h * 0.6 : b.h;
  const n = pt(u - A, v - A), e = pt(u + A, v - A), s = pt(u + A, v + A), w = pt(u - A, v + A);
  const up = (q: [number, number]): [number, number] => [q[0], q[1] - h];
  let out = poly([w, s, up(s), up(w)], 'b-l') + poly([s, e, up(e), up(s)], 'b-r') + poly([up(n), up(e), up(s), up(w)], 'b-top');
  if (b.status === 'klaar' || b.status === 'gebouwd') {
    /* Ramen: een rij per verdieping op beide zijkanten. */
    for (let y = 8; y < h - 4; y += 9) for (const f of [0.3, 0.7]) {
      const lx = w[0] + (s[0] - w[0]) * f, ly = w[1] + (s[1] - w[1]) * f - y, rx = s[0] + (e[0] - s[0]) * f, ry = s[1] + (e[1] - s[1]) * f - y;
      out += '<path class="win" d="M' + lx.toFixed(1) + ' ' + ly.toFixed(1) + 'v-4M' + rx.toFixed(1) + ' ' + ry.toFixed(1) + 'v-4"/>';
    }
  }
  if (b.status === 'bezig') {
    /* Steigers: twee palen en een kraanarm. */
    const [x, y] = up(s);
    out += '<path class="scaffold" d="M' + w[0] + ' ' + w[1] + 'V' + (w[1] - h - 10) + 'M' + e[0] + ' ' + e[1] + 'V' + (e[1] - h - 10) + 'M' + (w[0] - 2) + ' ' + (w[1] - h - 10) + 'H' + (e[0] + 6) + '"/>' +
      '<path class="scaffold" d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l0 -6"/>';
  }
  if (b.status === 'gebouwd') {
    const [x, y] = pt(u, v, h);
    out += '<g class="glow"><circle cx="' + x.toFixed(1) + '" cy="' + (y - 4).toFixed(1) + '" r="7" class="lamp-halo"/><circle cx="' + x.toFixed(1) + '" cy="' + (y - 4).toFixed(1) + '" r="3.2" class="lamp-dot"/></g>';
  }
  return '<a href="' + b.href + '" class="plot st-' + b.status + (b.next ? ' is-next' : '') + '" aria-label="' + esc(b.title + ': ' + statusName(b.status)) + '"><title>' + esc(b.title + ' · ' + statusName(b.status)) + '</title>' + out + '</a>';
}

/** De markering boven de volgende les. Hij komt als laatste, zodat geen gebouw ervoor staat. */
function pin(b: Plot): string {
  const h = b.status === 'bezig' ? b.h * 0.6 : b.h, [x, y] = pt(b.u, b.v, h);
  return '<g class="next-pin" aria-hidden="true"><path d="M' + x.toFixed(1) + ' ' + (y - 6).toFixed(1) + 'l-8 -14h16z"/><circle cx="' + x.toFixed(1) + '" cy="' + (y - 26).toFixed(1) + '" r="8.5"/></g>';
}

const esc = (x: string): string => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** De tekening van een wijk. De gebouwen achteraan eerst, zodat de voorste ervoor staan. */
export function districtSvg(d: District): string {
  const us = d.plots.map((p) => p.u), vs = d.plots.map((p) => p.v);
  const u0 = Math.min(...us) - 1, u1 = Math.max(...us) + 1, v0 = Math.min(...vs) - 1, v1 = Math.max(...vs) + 1;
  const corners = [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)];
  const xs = corners.map((c) => c[0]), ys = corners.map((c) => c[1]);
  const x0 = Math.min(...xs) - 4, y0 = Math.min(...ys) - 64, x1 = Math.max(...xs) + 4, y1 = Math.max(...ys) + 8;
  /* Straten: een lichte strook tussen de rijen. */
  const rows = [...new Set(vs)];
  const streets = rows.slice(1).map((v) => poly([pt(u0 + 0.3, v - 0.95), pt(u1 - 0.3, v - 0.95), pt(u1 - 0.3, v - 0.75), pt(u0 + 0.3, v - 0.75)], 'street')).join('');
  const order = [...d.plots].sort((a, b) => a.u + a.v - (b.u + b.v));
  /* Overal dezelfde maat gebouwen: een kleine wijk wordt niet opgeblazen tot de hele breedte. */
  return '<svg class="city-map pad-' + d.key + '" style="max-width:' + Math.round((x1 - x0) * 0.9) + 'px" viewBox="' + [x0, y0, x1 - x0, y1 - y0].map((n) => n.toFixed(0)).join(' ') + '" role="group" aria-label="' + esc(d.name + ': ' + d.done + t(' van ') + d.total + t(' lessen klaar')) + '">' +
    poly([pt(u0, v0, -6), pt(u1, v0, -6), pt(u1, v1, -6), pt(u0, v1, -6)], 'ground-edge') + poly(corners, 'ground') + streets + order.map(building).join('') + d.plots.filter((p) => p.next).map(pin).join('') + '</svg>';
}

/** Uitleg bij de kaart: wat de soorten gebouwen betekenen. */
export function cityLegend(): string {
  const item = (cls: string, label: string): string => '<li><span class="legend-sw ' + cls + '" aria-hidden="true"></span>' + label + '</li>';
  return '<ul class="city-legend">' + item('st-nieuw', statusName('nieuw')) + item('st-bezig', statusName('bezig')) + item('st-bekeken', statusName('bekeken')) + item('st-klaar', statusName('klaar')) + item('st-gebouwd', statusName('gebouwd') + t(' (lamp op het dak)')) + item('is-next', t('Volgende les')) + '</ul>';
}
