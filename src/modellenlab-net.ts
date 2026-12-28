/**
 * Het Modellenlab: een neuraal netwerk als tekening, met lagen, neuronen en bij elke lijn een gewicht. Tik je op een neuron, dan
 * staan de gewichten bij zijn lijnen en zie je hoe hij rekent. De tekening volgt het model, ook terwijl het oefent.
 */
import { forward, type Net } from './ai-nn.ts';
import { fmt } from './ai-motor.ts';
import { t } from './i18n.ts';
import { esc, procent, vul } from './modellenlab-gemeen.ts';
import { kijkvak } from './modellenlab-kijkvak.ts';
import type { Beeld3, Lijn3 } from './net3d-core.ts';
import { kansenNa, lees, plekken, type PraatNet } from './praat-net.ts';

const kort = (v: number): string => fmt(v, 2), rood = (v: number): string => (v < 0 ? 'min' : 'plus');
/** Smal op een telefoon, breed als er plek is: zo blijft de tekst overal leesbaar. */
const breedte = (vak: HTMLElement): number => ((vak.clientWidth || 340) < 560 ? 340 : 660);
const laagNaam = (l: number, L: number): string => (l === 0 ? t('Invoer') : l === L ? t('Uitvoer') : L === 2 ? t('Verborgen laag') : vul(t('Laag {n}'), { n: l }));
export const lijnenUitleg = (): string => '<p class="ml-legenda ml-lijnen"><span><i class="plus"></i>' + t('telt erbij op') + '</span><span><i class="min"></i>' + t('trekt eraf') + '</span><span>' + t('dikker is een groter gewicht') + '</span></p>';

export interface NetBron { net: () => Net; invoer: () => number[]; /** Namen van de metingen, en van wat eruit komt. */ in: string[]; /** Eén naam, of een naam per uitgang. */ uit: string | string[] }
const uitNaam = (b: Pick<NetBron, 'uit'>, i: number): string => (typeof b.uit === 'string' ? b.uit : b.uit[i]);
/** Welk neuron gekozen is: laag (vanaf 1) en nummer. */
type Kies = [laag: number, nr: number];

/** De tekening zelf. Het bolletje 1 onderaan elke laag hoort bij de extraatjes (bias). */
export function netSvg(n: Net, x: number[], b: Pick<NetBron, 'in' | 'uit'>, [kl, kj]: Kies, W: number): string {
  const L = n.w.length, a = forward(n, x).a, tal = n.sizes.map((s, l) => s + (l < L ? 1 : 0)), rij = 44, H = 44 + Math.max(...tal) * rij;
  const X = (l: number): number => 30 + (l / L) * (W - 60), Y = (l: number, i: number): number => 40 + ((H - 44) / tal[l]) * (i + 0.5);
  let lijnen = '', labels = '';
  n.w.forEach((laag, l) => laag.forEach((g, j) => [...g, n.b[l][j]].forEach((v, i) => {
    const mijn = l + 1 === kl && j === kj, y1 = Y(l, i), y2 = Y(l + 1, j), p = 0.45;
    lijnen += '<path d="M' + X(l).toFixed(1) + ' ' + y1.toFixed(1) + 'L' + X(l + 1).toFixed(1) + ' ' + y2.toFixed(1) + '" class="' + rood(v) + (mijn ? ' nu' : '') + '" stroke-width="' + (0.8 + 5 * Math.min(1, Math.abs(v) / 8)).toFixed(1) + '"/>';
    if (mijn) labels += '<text x="' + (X(l) + (X(l + 1) - X(l)) * p).toFixed(1) + '" y="' + (y1 + (y2 - y1) * p + 4).toFixed(1) + '" class="gewicht">' + kort(v) + '</text>';
  })));
  const kolom = n.sizes.map((s, l) => {
    const anker = l === 0 ? 'begin' : l === L ? 'eind' : '', kx = l === 0 ? 4 : l === L ? W - 4 : X(l);
    let k = '<text x="' + kx + '" y="13" class="kop ' + anker + '">' + laagNaam(l, L) + '</text>' + (l ? '<text x="' + kx + '" y="28" class="' + anker + '">' + vul(t('{n} parameters'), { n: s * (n.sizes[l - 1] + 1) }) + '</text>' : '');
    for (let i = 0; i < tal[l]; i++) {
      const vast = i === s, v = vast ? 1 : a[l][i], cx = X(l).toFixed(1), cy = Y(l, i), nu = l === kl && i === kj;
      const bol = '<circle cx="' + cx + '" cy="' + cy.toFixed(1) + '" r="15" class="' + (vast ? 'vast' : 'bol') + '"/>' + (vast ? '' : '<circle cx="' + cx + '" cy="' + cy.toFixed(1) + '" r="15" class="aan" opacity="' + (Math.min(1, Math.abs(v)) * 0.6).toFixed(2) + '"/>') + '<text x="' + cx + '" y="' + (cy + 4).toFixed(1) + '">' + (vast ? '1' : kort(v)) + '</text>';
      k += l && !vast ? '<g class="neuron' + (nu ? ' nu' : '') + '" role="button" tabindex="0" data-neuron="' + l + ',' + i + '" aria-pressed="' + nu + '" aria-label="' + laagNaam(l, L) + ', ' + t('neuron') + ' ' + (i + 1) + '">' + bol + '</g>' : bol;
      if (!l && !vast) k += '<text x="4" y="' + (cy + 28).toFixed(1) + '" class="begin naam">' + esc(b.in[i]) + '</text>';
      if (l === L) k += '<text x="' + (W - 4) + '" y="' + (cy + 30).toFixed(1) + '" class="eind naam">' + esc(uitNaam(b, i)) + '</text>';
    }
    return k;
  }).join('');
  return '<svg class="ml-netwerk" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + t('Het netwerk. Kies een neuron om zijn gewichten te zien.') + '">' + lijnen + kolom + labels + '</svg>';
}

/** Hoe het gekozen neuron rekent, met alle gewichten die erbij horen. */
function somHtml(n: Net, x: number[], b: NetBron, [l, j]: Kies): string {
  const L = n.w.length, f = forward(n, x), g = n.w[l - 1][j], van = (i: number): string => (l === 1 ? esc(b.in[i]) : t('Neuron') + ' ' + (i + 1)), rij = (naam: string, in_: number, w: number): string => '<tr><td>' + naam + '</td><td>' + kort(in_) + '</td><td><b class="' + rood(w) + '">' + kort(w) + '</b></td><td>' + kort(in_ * w) + '</td></tr>';
  return '<h2>' + laagNaam(l, L) + (l === L ? (typeof b.uit === 'string' ? '' : ': ' + esc(b.uit[j])) : ', ' + t('neuron') + ' ' + (j + 1)) + '</h2><div class="ml-tabel"><table class="groei-tabel ml-log"><thead><tr><th>' + t('Van') + '</th><th>' + t('Krijgt') + '</th><th>× ' + t('gewicht') + '</th><th>=</th></tr></thead><tbody>' + g.map((w, i) => rij(van(i), f.a[l - 1][i], w)).join('') + rij(t('Extraatje (bias)'), 1, n.b[l - 1][j]) +
    '<tr class="nu"><td>' + t('Alles bij elkaar') + '</td><td></td><td></td><td><b>' + kort(f.s[l - 1][j]) + '</b></td></tr></tbody></table></div><p>' + vul(l === L ? t('De bocht (sigmoïde) maakt daar {n} van. Dat is het antwoord: {p} kans.') : t('De bocht (sigmoïde) maakt daar {n} van. Dat gaat door naar de volgende laag.'), { n: '<b>' + kort(f.a[l][j]) + '</b>', p: procent(f.a[l][j]) }) + '</p>';
}

/** Hetzelfde netwerk voor het 3D-beeld. */
export function netBeeld(n: Net, x: number[], b: Pick<NetBron, 'in' | 'uit'>, [kl, kj]: Kies): Beeld3 {
  const L = n.w.length, a = forward(n, x).a, lijnen: Lijn3[] = [];
  n.w.forEach((laag, l) => laag.forEach((g, j) => [...g, n.b[l][j]].forEach((v, i) => { const nu = l + 1 === kl && j === kj; lijnen.push({ laag: l, van: i, naar: j, v, dik: Math.min(1, Math.abs(v) / 8), nu, tekst: nu ? kort(v) : undefined }); })));
  return { lijnen, lagen: n.sizes.map((s, l) => ({
    kop: laagNaam(l, L), sub: l ? vul(t('{n} parameters'), { n: s * (n.sizes[l - 1] + 1) }) : '',
    bollen: [...a[l].map((v, i) => ({ aan: Math.abs(v), tekst: kort(v), naam: l === 0 ? b.in[i].split(',')[0] : l === L ? uitNaam(b, i) : undefined, kies: l ? l + ',' + i : undefined, nu: l === kl && i === kj })), ...(l < L ? [{ aan: 0, vast: true, tekst: '1' }] : [])],
  })) };
}

/** Tekent het netwerk in vak en de som van het gekozen neuron in som, plat of in 3D. Geeft een functie die opnieuw tekent. */
export function toonNetwerk(vak: HTMLElement, som: HTMLElement, b: NetBron, drie = false): () => void {
  let kies: Kies = [1, 0];
  const neem = (d: string): void => { kies = d.split(',').map(Number) as Kies; teken(); };
  const k = kijkvak({ drie, kies: neem, plat: (el) => { el.innerHTML = netSvg(b.net(), b.invoer(), b, kies, breedte(vak)); }, beeld: () => netBeeld(b.net(), b.invoer(), b, kies) });
  const teken = () => {
    const n = b.net();
    if (kies[0] > n.w.length || kies[1] >= n.sizes[kies[0]]) kies = [1, 0];
    k.teken(); som.innerHTML = somHtml(n, b.invoer(), b, kies);
  };
  vak.replaceChildren(k.el);
  const tik = (e: Event): void => {
    const d = (e.target as Element).closest('[data-neuron]')?.getAttribute('data-neuron');
    if (!d) return;
    e.preventDefault(); neem(d); vak.querySelector<SVGElement>('[data-neuron="' + d + '"]')?.focus({ preventScroll: true });
  };
  vak.addEventListener('click', tik);
  vak.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') tik(e); });
  teken();
  return teken;
}

/* ---------- Het netwerk in het tekstmodel ---------- */
/** Zoveel lijnen per neuron en per uitgang; alle duizenden lijnen samen is één grijze vlek. */
const PER = 3;
const sterkste = (n: number, f: (i: number) => number, k: number): number[] => Array.from({ length: n }, (_, i) => i).sort((p, q) => Math.abs(f(q)) - Math.abs(f(p))).slice(0, k);
/** De laag neuronen van het tekstmodel op plaats plek in de tekst: getallen erin, neuronen, getallen eruit, en de woorden met de meeste kans. */
export function praatNetSvg(m: PraatNet, code: readonly number[], start: number, plek: number, kies: number, naam: (k: number) => string, W: number): { svg: string; beeld: Beeld3; som: number; uit: number; zwaar: [nr: number, gewicht: number, bijdrage: number][] } {
  const { d, w } = m, D = 2 * d, l = lees(m, code, start), P = Object.fromEntries(plekken(m).map((p) => [p.deel, p.van])), h = l.h.subarray(plek * d, plek * d + d), z = l.z.subarray(plek * D, plek * D + D), o = l.o.subarray(plek * d, plek * d + d);
  const kans = kansenNa(m, l, plek), top = [...kans.keys()].sort((a, b) => kans[b] - kans[a]).slice(0, 5), in_ = (j: number, i: number): number => w[P.neuronen + j * d + i], terug = (i: number, j: number): number => w[P.terug + i * D + j];
  const H = 40 + D * 9, X = [14, W * 0.36, W * 0.66, W - 74], Y = (n: number, i: number): number => 36 + ((H - 40) / n) * (i + 0.5);
  const tal = [d, D, d, 5], lijnen: Lijn3[] = [];
  const lijn = (k: number, van: number, naar: number, v: number, max: number, nu: boolean): string => { const y1 = Y(tal[k], van), y2 = Y(tal[k + 1], naar), dik = Math.min(1, Math.abs(v) / max); lijnen.push({ laag: k, van, naar, v, dik: dik * 0.6, nu }); return '<path d="M' + X[k].toFixed(1) + ' ' + y1.toFixed(1) + 'L' + X[k + 1].toFixed(1) + ' ' + y2.toFixed(1) + '" class="' + rood(v) + (nu ? ' nu' : '') + '" stroke-width="' + (0.5 + 2.5 * dik).toFixed(1) + '"/>'; };
  let s = '', voor = '';
  for (let j = 0; j < D; j++) if (z[j] > 0 || j === kies) for (const i of j === kies ? h.keys() : sterkste(d, (q) => in_(j, q) * h[q], PER)) { const r = lijn(0, i, j, in_(j, i) * h[i], 1.5, j === kies); if (j === kies) voor += r; else s += r; }
  for (let i = 0; i < d; i++) { const best = sterkste(D, (q) => terug(i, q) * z[q], PER); for (let j = 0; j < D; j++) if (z[j] > 0 && (best.includes(j) || j === kies)) { const r = lijn(1, j, i, terug(i, j) * z[j], 1.5, j === kies); if (j === kies) voor += r; else s += r; } }
  for (const [r, k] of top.entries()) for (const i of sterkste(d, (q) => w[k * d + q] * o[q], PER)) s += lijn(2, i, r, w[k * d + i] * o[i], 3, false);
  const bol = (k: number, n: number, v: (i: number) => number, max: number): string => Array.from({ length: n }, (_, i) => '<circle cx="' + X[k].toFixed(1) + '" cy="' + Y(n, i).toFixed(1) + '" r="4" class="bol"/><circle cx="' + X[k].toFixed(1) + '" cy="' + Y(n, i).toFixed(1) + '" r="4" class="' + rood(v(i)) + '" opacity="' + Math.min(1, Math.abs(v(i)) / max).toFixed(2) + '"/>').join('');
  const kop = (k: number, naam_: string, n: string, c = ''): string => '<text x="' + (k ? (k === 3 ? W - 4 : X[k]) : 4).toFixed(1) + '" y="13" class="kop ' + c + '">' + naam_ + '</text><text x="' + (k ? (k === 3 ? W - 4 : X[k]) : 4).toFixed(1) + '" y="27" class="' + c + '">' + n + '</text>';
  const svg = '<svg class="ml-netwerk ml-praatnet" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t('De neuronen van het tekstmodel. Kies er een met de knoppen eronder.') + '">' + s + voor + bol(0, d, (i) => h[i], 2) + bol(1, D, (i) => z[i], 2) + bol(2, d, (i) => o[i], 3) +
    '<circle cx="' + X[1].toFixed(1) + '" cy="' + Y(D, kies).toFixed(1) + '" r="7" class="ring"/>' + Array.from({ length: D }, (_, j) => '<rect x="' + (X[1] - 16).toFixed(1) + '" y="' + (Y(D, j) - 4.5).toFixed(1) + '" width="32" height="9" class="raak" data-n="' + j + '"/>').join('') +
    kop(0, t('Erin'), String(d), 'begin') + kop(1, t('Neuronen'), String(D)) + kop(2, t('Eruit'), String(d)) + kop(3, t('Woorden'), String(m.woorden), 'eind') + top.map((k, r) => '<text x="' + (X[3] + 6).toFixed(1) + '" y="' + (Y(5, r) + 1).toFixed(1) + '" class="begin naam">' + esc(naam(k).slice(0, 11)) + '</text><text x="' + (X[3] + 6).toFixed(1) + '" y="' + (Y(5, r) + 15).toFixed(1) + '" class="begin">' + procent(kans[k]) + '</text>').join('') + '</svg>';
  const som = h.reduce((q, v, i) => q + v * in_(kies, i), w[P.drempel + kies]);
  const rij = (v: Float32Array, max: number, kies_: boolean): Beeld3['lagen'][number]['bollen'] => [...v].map((q, i) => ({ aan: Math.min(1, Math.abs(q) / max), min: q < 0, kies: kies_ ? String(i) : undefined, nu: kies_ && i === kies }));
  const beeld: Beeld3 = { klein: true, lijnen, lagen: [{ kop: t('Erin'), sub: String(d), bollen: rij(h, 2, false) }, { kop: t('Neuronen'), sub: String(D), bollen: rij(z, 2, true) }, { kop: t('Eruit'), sub: String(d), bollen: rij(o, 3, false) }, { kop: t('Woorden'), sub: String(m.woorden), bollen: top.map((k) => ({ aan: kans[k], naam: naam(k) + ' ' + procent(kans[k]) })) }] };
  return { svg, beeld, som, uit: z[kies], zwaar: sterkste(d, (i) => in_(kies, i) * h[i], 4).map((i) => [i, in_(kies, i), in_(kies, i) * h[i]]) };
}
