/**
 * Hulpjes voor lestekeningen (viewBox 240 × 120), gedeeld door de tekeningen van de hoofdstukken van 22 dec 2026 en later.
 * Heeft een tekenbestand een vorm nodig die hier al staat, dan haalt het hem hier op (tests/dubbele-hulp.test.ts bewaakt dat);
 * past de naam niet, dan met `as`. De symbolen van de AI-hoofdstukken staan in teken-ai.ts. Tekst op een donker blokje (chip) krijgt vanzelf een lichte kleur.
 */
import { tx } from './term-art.ts';
import { lang } from './i18n.ts';

export type Words = readonly [nl: string, en: string];
export type Art = readonly [caption: Words, svg: string];

export const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
export const pad = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
export const lijn = (x1: number, y1: number, x2: number, y2: number, cls = 'w'): string => pad('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, cls);
export const vak = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
export const rond = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
export const ovaal = (x: number, y: number, rx: number, ry: number, cls = 'part'): string => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + cls + '"/>';
/** Een pijl met een punt van (x1, y1) naar (x2, y2). */
export const pijl = (x1: number, y1: number, x2: number, y2: number): string => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d: number): string => (x2 - 7 * Math.cos(a + d)).toFixed(1) + ' ' + (y2 - 7 * Math.sin(a + d)).toFixed(1);
  return pad('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + p(0.5) + 'L' + x2 + ' ' + y2 + 'L' + p(-0.5), 'arrow');
};
/** Klein bijschrift, gecentreerd op x. */
export const bij = (x: number, y: number, nl: string, en = nl): string => tx(x, y, L(nl, en), 'mid tiny');
/** Een vakje met tekst erin. */
export const kader = (x: number, y: number, w: number, h: number, nl: string, en = nl, cls = 'part'): string => vak(x, y, w, h, cls) + tx(x + w / 2, y + h / 2 + 3, L(nl, en), cls === 'chip' ? 'mid tiny chiptx' : 'mid tiny');
export const goed = (x: number, y: number): string => tx(x, y, '✓', 'mid ok');
export const fout = (x: number, y: number): string => tx(x, y, '✗', 'mid bad');
export const groot = (x: number, y: number, nl: string, en = nl): string => tx(x, y, L(nl, en), 'mid');
/** Een poppetje; (x, y) is het hoofd. */
export const mens = (x: number, y: number, cls = 'part'): string => rond(x, y, 8, cls) + pad('M' + (x - 13) + ' ' + (y + 28) + 'a13 15 0 0 1 26 0Z', cls);
export const telefoon = (x: number, y: number, h = 70): string => '<rect x="' + (x - h * 0.28) + '" y="' + (y - h / 2) + '" width="' + h * 0.56 + '" height="' + h + '" rx="6" class="chip"/><rect x="' + (x - h * 0.22) + '" y="' + (y - h * 0.4) + '" width="' + h * 0.44 + '" height="' + h * 0.74 + '" rx="2" class="part"/>';
export const huis = (x: number, y: number, w = 70): string => pad('M' + x + ' ' + y + 'v' + -w * 0.5 + 'l' + w / 2 + ' ' + -w * 0.4 + 'l' + w / 2 + ' ' + w * 0.4 + 'v' + w * 0.5 + 'Z', 'part');
export const rij = (n: number, f: (i: number) => string): string => Array.from({ length: n }, (_, i) => f(i)).join('');

/* ---------- Kaders, lijnen en stippen met een andere standaardkleur of hoek ---------- */
export const vakRond = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
export const vakPapier = (x: number, y: number, w: number, h: number, cls = 'paper'): string => vakRond(x, y, w, h, cls);
export const vakCode = (x: number, y: number, w: number, h: number, cls = 'code'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" class="' + cls + '"/>';
/** Een rechte lijn in de kleur van een pijl, zonder punt. */
export const streep = (x1: number, y1: number, x2: number, y2: number, cls = 'arrow'): string => lijn(x1, y1, x2, y2, cls);
export const lijnDun = (x1: number, y1: number, x2: number, y2: number, cls = 'w fine'): string => lijn(x1, y1, x2, y2, cls);
export const lijnVlak = (x: number, y: number, w: number, cls = 'w fine'): string => pad('M' + x + ' ' + y + 'h' + w, cls);
/** Een verbinding tussen twee neuronen. */
export const synaps = (x1: number, y1: number, x2: number, y2: number, cls = 'synapse'): string => lijn(x1, y1, x2, y2, cls);
/** Een pad dat nooit gevuld wordt, ook niet als de klasse een vulling heeft. */
export const padOpen = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
export const signaal = (d: string, cls = 'sig'): string => padOpen(d, cls);
export const stip = (x: number, y: number, cls = 'hot', r = 5): string => rond(x, y, r, cls);
export const stipDot = (x: number, y: number, r = 5, cls = 'dot'): string => rond(x, y, r, cls);
export const stipSignaal = (x: number, y: number, r = 3, cls = 'sig'): string => rond(x, y, r, cls);
/** Een horizontale pijl met een punt rechts. */
export const pijlRecht = (x1: number, y: number, x2: number): string => streep(x1, y, x2, y) + pad('M' + (x2 - 6) + ' ' + (y - 5) + 'L' + x2 + ' ' + y + 'L' + (x2 - 6) + ' ' + (y + 5), 'arrow');

/* ---------- Tekst ---------- */
export const klein = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
export const codeTekst = (x: number, y: number, s: string, cls = 'small'): string => tx(x, y, s, 'mid codetx ' + cls);
export const etiket = (x: number, y: number, w: number, s: string, cls = 'paper'): string => vakRond(x, y, w, 18, cls) + tx(x + w / 2, y + 13, s, 'mid tiny');
export const blokLaag = (x: number, y: number, w: number, s: string, cls = 'paper'): string => vak(x, y, w, 18, cls) + tx(x + w / 2, y + 13, s, 'mid tiny' + (cls === 'chip' ? ' chiptx' : ''));
export const blokHoog = (x: number, y: number, w: number, s: string, cls = 'chip'): string => vakRond(x, y, w, 26, cls) + tx(x + w / 2, y + 17, s, 'mid tiny' + (cls === 'chip' ? ' chiptx' : cls === 'code' ? ' codetx' : ''));
export const ballon = (x: number, y: number, w: number, h: number): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" class="bubble"/>';
/** Regels tekst als streepjes; regel hot licht op. */
export const regels = (x: number, y: number, n: number, w = 50, hot = -1): string => rij(n, (i) => padOpen('M' + x + ' ' + (y + i * 10) + 'h' + (w - (i % 2) * 12), i === hot ? 'sig hot' : 'w fine'));
export const blad = (x: number, y: number, hot = false): string => vak(x, y, 34, 42, hot ? 'hot' : 'paper') + regels(x + 6, y + 10, 3, 22);

/* ---------- Mensen en dingen ---------- */
/** Een poppetje; (x, y) is het midden. */
export const poppetje = (x: number, y: number, cls = 'node'): string => rond(x, y - 10, 7, cls) + pad('M' + (x - 11) + ' ' + (y + 12) + 'a11 11 0 0 1 22 0');
export const poppetjeNaam = (x: number, y: number, naam = ''): string => rond(x, y - 14, 7) + pad('M' + (x - 11) + ' ' + (y + 8) + 'a11 11 0 0 1 22 0') + (naam ? klein(x, y + 20, naam) : '');
export const oog = (x: number, y: number): string => pad('M' + (x - 10) + ' ' + y + 'q10 -9 20 0q-10 9 -20 0z', 'part') + rond(x, y, 3, 'chip');
export const hangslot = (x: number, y: number, open = false): string => pad('M' + (x - 8) + ' ' + y + 'v-8a8 8 0 0 1 16 0' + (open ? 'v-4' : 'v8')) + '<rect x="' + (x - 12) + '" y="' + y + '" width="24" height="18" rx="3" class="lockbody"/>';
export const hangslotKlein = (x: number, y: number): string => pad('M' + (x - 6) + ' ' + y + 'v-6a6 6 0 0 1 12 0v6') + '<rect x="' + (x - 9) + '" y="' + y + '" width="18" height="14" rx="3" class="lockbody"/>';
export const scherm = (x: number, y: number, w = 44, h = 28): string => vakRond(x - w / 2, y - h / 2, w, h, 'screen') + pad('M' + (x - w / 2 - 6) + ' ' + (y + h / 2 + 3) + 'h' + (w + 12));
export const telefoonVak = (x: number, y: number, w = 44, h = 84): string => vakRond(x, y, w, h) + vakRond(x + 4, y + 10, w - 8, h - 22, 'screen');
/** Een serverkast; (x, y) is het midden. */
export const server = (x: number, y: number): string => rij(3, (i) => vakRond(x - 16, y - 18 + i * 12, 32, 10, 'chip') + rond(x + 10, y - 13 + i * 12, 1.8, 'hot'));
/** Een brede serverkast; (x, y) is de hoek linksboven. */
export const serverBreed = (x: number, y: number): string => rij(3, (i) => vakRond(x, y + i * 18, 44, 14, 'chip')) + rij(3, (i) => rond(x + 36, y + 7 + i * 18, 2, 'hot'));
export const router = (x: number, y: number): string => rond(x, y, 11, 'router') + klein(x, y + 4, 'R');
export const modelBlok = (x: number, y: number): string => vak(x, y, 56, 44, 'chip') + tx(x + 28, y + 26, 'model', 'mid tiny chiptx');
export const npn = (x: number, y: number): string => pad('M' + (x - 10) + ' ' + (y + 6) + 'V' + (y - 6) + 'a10 10 0 0 1 20 0V' + (y + 6) + 'Z', 'chip') + pad('M' + (x - 6) + ' ' + (y + 6) + 'v18M' + x + ' ' + (y + 6) + 'v18M' + (x + 6) + ' ' + (y + 6) + 'v18');
export const tandwiel = (x: number, y: number, r: number, n: number, cls = 'part'): string => rij(n, (i) => { const a = (i / n) * Math.PI * 2; return rond(+(x + Math.cos(a) * r).toFixed(1), +(y + Math.sin(a) * r).toFixed(1), 3.5, cls); }) + rond(x, y, r, cls) + rond(x, y, 4, 'chip');
export const huisje = (x: number, y: number, w = 40, h = 30): string => pad('M' + x + ' ' + y + 'v' + -h + 'l' + w / 2 + ' ' + -w / 2.5 + 'l' + w / 2 + ' ' + w / 2.5 + 'v' + h + 'z', 'house');
export const warmte = (x: number, y: number): string => [0, 8, 16].map((d) => pad('M' + (x + d) + ' ' + y + 'q-4 -6 0 -12q4 -6 0 -12', 'heat')).join('');
export const lampje = (x: number, y: number): string => rond(x, y, 10, 'lamp on') + vakRond(x - 5, y + 9, 10, 8);

/* ---------- Grafieken, bits en netwerken van neuronen ---------- */
/** De grafiek van f tussen x0 en x1. X en Y zetten een waarde op de assen om in een plek in de tekening. */
export const grafiek = (f: (v: number) => number, x0: number, x1: number, X: (v: number) => number, Y: (v: number) => number, cls = 'w hot'): string => {
  let d = '';
  for (let v = x0; v <= x1 + 1e-9; v += (x1 - x0) / 40) d += (d ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(f(v)).toFixed(1);
  return padOpen(d, cls);
};
export const staaf = (x: number, y: number, w: number, h: number, cls = 'bar'): string => '<rect x="' + x + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" class="' + cls + '"/>';
export const assenVast = lijn(20, 102, 226, 102, 'w fine') + lijn(20, 102, 20, 10, 'w fine');
export const assen = (x0: number, y0: number, w: number, h: number, xl: string, yl: string): string => lijn(x0, y0, x0 + w, y0, 'fine') + lijn(x0, y0, x0, y0 - h, 'fine') + klein(x0 + w - 6, y0 + 12, xl) + tx(x0 - 2, y0 - h - 4, yl, 'tiny');
export const bitRij = (x: number, y: number, bits: string, size = 16): string => [...bits].map((b, i) => vakRond(x + i * (size + 2), y, size, size, b === '1' ? 'code' : 'paper') + tx(x + i * (size + 2) + size / 2, y + size - 4, b, b === '1' ? 'mid tiny codetx' : 'mid tiny')).join('');
export const pixels = (x: number, y: number, rows: string[], s = 12): string => rows.map((r, i) => [...r].map((c, j) => '<rect x="' + (x + j * s) + '" y="' + (y + i * s) + '" width="' + (s - 1) + '" height="' + (s - 1) + '" rx="1.5" class="pixel ' + (c === '1' ? 'on' : 'off') + '"/>').join('')).join('');
/** Een netwerkje: per laag een kolom rondjes, alles verbonden met alles. (x, y) is het midden van de eerste kolom; hot is de laag die opvalt. */
export const net = (x: number, y: number, lagen: readonly number[], dx = 36, dy = 20, r = 6, hot = -1): string => {
  const p = lagen.map((n, k) => Array.from({ length: n }, (_, i) => [x + k * dx, y + (i - (n - 1) / 2) * dy] as const));
  return p.slice(1).map((laag, k) => laag.map(([a, b]) => p[k].map(([c, d]) => lijn(c, d, a, b, 'w fine')).join('')).join('')).join('') + p.map((laag, k) => laag.map(([a, b]) => rond(a, b, r, k === hot ? 'hot' : k ? 'part' : 'chip')).join('')).join('');
};

/* ---------- Ruimte ---------- */
export const satelliet = (x: number, y: number, s = 1): string => vak(x - 26 * s, y - 5 * s, 18 * s, 10 * s, 'screen') + vak(x + 8 * s, y - 5 * s, 18 * s, 10 * s, 'screen') + pad('M' + (x - 8 * s) + ' ' + y + 'h' + 16 * s) + vak(x - 6 * s, y - 7 * s, 12 * s, 14 * s, 'chip');
export const aarde = (x: number, y: number, r: number): string => rond(x, y, r, 'globe') + pad('M' + (x - r * 0.5) + ' ' + (y - r * 0.4) + 'q' + r * 0.3 + ' ' + r * 0.2 + ' ' + r * 0.2 + ' ' + r * 0.6, 'mountain');
export const aardeBoog = (y = 100): string => pad('M-10 120Q120 ' + (y - 24) + ' 250 120z', 'globe');
export const sterren = (pts: [number, number][]): string => pts.map(([x, y]) => rond(x, y, 1.4, 'dot')).join('');
