/**
 * De rekenkern van een klein tekstmodel met aandacht (een transformer met één laag). Het leest woorden en voorspelt telkens het
 * volgende woord. Geen DOM en geen bibliotheek van buiten. Alle parameters staan in één rij getallen (w), zodat bewaren,
 * leren en bekijken met dezelfde getallen werkt. tests/praat-net.test.ts rekent de hellingen na.
 *
 * Voor elk woord op plaats t: x = woordgetallen + plaatsgetallen; aandacht kijkt terug naar plaats 0 tot en met t;
 * daarna een laagje neuronen; de uitkomst wordt vergeleken met de woordgetallen van elk woord.
 */
import { rng } from './ai-nn.ts';

/** woorden: grootte van de woordenlijst; d: getallen per woord; lang: het langste stuk tekst in woorden. */
export interface PraatMaat { woorden: number; d: number; lang: number }
export interface PraatNet extends PraatMaat { w: Float32Array }
/** De onderdelen van het model, in de volgorde waarin ze in w staan: naam, rijen en kolommen. */
export type Deel = 'woord' | 'plaats' | 'zoek' | 'sleutel' | 'waarde' | 'neuronen' | 'drempel' | 'terug';
export interface Plek { deel: Deel; rijen: number; kol: number; van: number }
export function plekken({ woorden, d, lang }: PraatMaat): Plek[] {
  let van = 0;
  return ([['woord', woorden, d], ['plaats', lang, d], ['zoek', d, d], ['sleutel', d, d], ['waarde', d, d], ['neuronen', 2 * d, d], ['drempel', 1, 2 * d], ['terug', d, 2 * d]] as [Deel, number, number][])
    .map(([deel, rijen, kol]) => { const p = { deel, rijen, kol, van }; van += rijen * kol; return p; });
}
const plek = (m: PraatMaat): Record<Deel, number> => Object.fromEntries(plekken(m).map((p) => [p.deel, p.van])) as Record<Deel, number>;
export const aantalGetallen = (m: PraatMaat): number => plekken(m).reduce((s, p) => s + p.rijen * p.kol, 0);

export function maakPraat(maat: PraatMaat, zaad = 1): PraatNet {
  const r = rng(zaad), w = new Float32Array(aantalGetallen(maat)), g = (): number => (r() + r() + r() + r() - 2) * 1.7;
  for (const p of plekken(maat)) {
    const s = p.deel === 'drempel' ? 0 : p.deel === 'woord' || p.deel === 'plaats' ? 0.25 : p.deel === 'terug' ? 0.3 / Math.sqrt(p.kol) : 1 / Math.sqrt(p.kol);
    for (let i = 0; i < p.rijen * p.kol; i++) w[p.van + i] = g() * s;
  }
  return { ...maat, w };
}

/** Alles wat er bij het lezen van één stuk tekst uitgerekend wordt. aandacht[t * n + s]: hoeveel plaats t naar plaats s kijkt. */
export interface Loop { n: number; x: Float32Array; q: Float32Array; k: Float32Array; v: Float32Array; aandacht: Float32Array; h: Float32Array; z: Float32Array; o: Float32Array }
/** y = M · x, met M als n rijen van m getallen vanaf plek a in w. */
function maal(w: Float32Array, a: number, n: number, m: number, x: Float32Array, ix: number, y: Float32Array, iy: number): void {
  for (let i = 0; i < n; i++) { let s = 0; const r = a + i * m; for (let j = 0; j < m; j++) s += w[r + j] * x[ix + j]; y[iy + i] += s; }
}
/**
 * Het plaatsnummer van elk woord. De vraag telt vanaf 0, het antwoord begint altijd op MAX_VRAAG: zo ziet het derde woord van een
 * antwoord er voor het model hetzelfde uit, hoe lang de vraag ook was.
 */
export const MAX_VRAAG = 12;
export const plaatsVan = (t: number, start: number): number => (t < start ? Math.min(t, MAX_VRAAG - 1) : MAX_VRAAG + t - start);
/** start: de plaats waar het antwoord begint. */
export function lees(m: PraatNet, tekst: readonly number[], start: number): Loop {
  const { d, w } = m, P = plek(m), n = tekst.length, f = (k: number): Float32Array => new Float32Array(k);
  const l: Loop = { n, x: f(n * d), q: f(n * d), k: f(n * d), v: f(n * d), aandacht: f(n * n), h: f(n * d), z: f(n * 2 * d), o: f(n * d) };
  const schaal = 1 / Math.sqrt(d);
  for (let t = 0; t < n; t++) {
    const T = t * d;
    for (let i = 0; i < d; i++) l.x[T + i] = w[P.woord + tekst[t] * d + i] + w[P.plaats + plaatsVan(t, start) * d + i];
    maal(w, P.zoek, d, d, l.x, T, l.q, T); maal(w, P.sleutel, d, d, l.x, T, l.k, T); maal(w, P.waarde, d, d, l.x, T, l.v, T);
    let top = -Infinity, som = 0;
    for (let s = 0; s <= t; s++) { let a = 0; for (let i = 0; i < d; i++) a += l.q[T + i] * l.k[s * d + i]; a *= schaal; l.aandacht[t * n + s] = a; if (a > top) top = a; }
    for (let s = 0; s <= t; s++) { const a = Math.exp(l.aandacht[t * n + s] - top); l.aandacht[t * n + s] = a; som += a; }
    for (let i = 0; i < d; i++) l.h[T + i] = l.x[T + i];
    for (let s = 0; s <= t; s++) { const a = (l.aandacht[t * n + s] /= som); for (let i = 0; i < d; i++) l.h[T + i] += a * l.v[s * d + i]; }
    for (let j = 0; j < 2 * d; j++) l.z[t * 2 * d + j] = w[P.drempel + j];
    maal(w, P.neuronen, 2 * d, d, l.h, T, l.z, t * 2 * d);
    for (let j = 0; j < 2 * d; j++) if (l.z[t * 2 * d + j] < 0) l.z[t * 2 * d + j] = 0;
    for (let i = 0; i < d; i++) l.o[T + i] = l.h[T + i];
    maal(w, P.terug, d, 2 * d, l.z, t * 2 * d, l.o, T);
  }
  return l;
}
/** De kans op elk woord als volgende, na plaats t. */
export function kansenNa(m: PraatNet, l: Loop, t: number, warmte = 1): Float32Array {
  const { d, w, woorden } = m, uit = new Float32Array(woorden); let top = -Infinity, som = 0;
  for (let k = 0; k < woorden; k++) { let s = 0; for (let i = 0; i < d; i++) s += w[k * d + i] * l.o[t * d + i]; uit[k] = s / warmte; if (uit[k] > top) top = uit[k]; }
  for (let k = 0; k < woorden; k++) { uit[k] = Math.exp(uit[k] - top); som += uit[k]; }
  for (let k = 0; k < woorden; k++) uit[k] /= som;
  return uit;
}

/** Eén oefenstuk: de tekst, en vanaf welke plaats het model het volgende woord moet voorspellen. */
export interface Stuk { tekst: number[]; vanaf: number }
/** De fout van één stuk, per voorspeld woord. Met g erbij komen ook de hellingen van alle parameters daarin (terugrekenen). */
export function fout(m: PraatNet, { tekst, vanaf }: Stuk, g?: Float32Array): number {
  const { d, w, woorden } = m, P = plek(m), n = tekst.length - 1, l = lees(m, tekst.slice(0, n), vanaf), aantal = n - vanaf, D = 2 * d;
  const dh = new Float32Array(n * d), dx = new Float32Array(n * d), dq = new Float32Array(n * d), dk = new Float32Array(n * d), dv = new Float32Array(n * d); let som = 0;
  for (let t = n - 1; t >= vanaf; t--) {
    const T = t * d, p = kansenNa(m, l, t), do_ = new Float32Array(d);
    som -= Math.log(Math.max(1e-9, p[tekst[t + 1]]));
    if (!g) continue;
    for (let k = 0; k < woorden; k++) {
      const e = (p[k] - (k === tekst[t + 1] ? 1 : 0)) / aantal; if (Math.abs(e) < 1e-7) continue;
      for (let i = 0; i < d; i++) { do_[i] += e * w[k * d + i]; g[k * d + i] += e * l.o[T + i]; }
    }
    for (let i = 0; i < d; i++) dh[T + i] += do_[i];
    for (let j = 0; j < D; j++) {
      const z = l.z[t * D + j]; if (z <= 0) continue;
      let dz = 0; for (let i = 0; i < d; i++) { dz += do_[i] * w[P.terug + i * D + j]; g[P.terug + i * D + j] += do_[i] * z; }
      g[P.drempel + j] += dz;
      for (let i = 0; i < d; i++) { g[P.neuronen + j * d + i] += dz * l.h[T + i]; dh[T + i] += dz * w[P.neuronen + j * d + i]; }
    }
    /* Terug door de aandacht: eerst wat elke plaats s bijdroeg, dan hoe de verdeling verschuift. */
    const ds = new Float32Array(t + 1); let gemid = 0;
    for (let s = 0; s <= t; s++) { const a = l.aandacht[t * n + s]; let e = 0; for (let i = 0; i < d; i++) { e += dh[T + i] * l.v[s * d + i]; dv[s * d + i] += a * dh[T + i]; } ds[s] = e; gemid += a * e; }
    for (let s = 0; s <= t; s++) { const e = (l.aandacht[t * n + s] * (ds[s] - gemid)) / Math.sqrt(d); for (let i = 0; i < d; i++) { dq[T + i] += e * l.k[s * d + i]; dk[s * d + i] += e * l.q[T + i]; } }
    for (let i = 0; i < d; i++) dx[T + i] += dh[T + i];
  }
  if (g) for (let t = 0; t < n; t++) {
    const T = t * d;
    for (const [a, e] of [[P.zoek, dq], [P.sleutel, dk], [P.waarde, dv]] as const) for (let i = 0; i < d; i++) { const c = e[T + i]; if (c) for (let j = 0; j < d; j++) { g[a + i * d + j] += c * l.x[T + j]; dx[T + j] += c * w[a + i * d + j]; } }
    for (let i = 0; i < d; i++) { g[tekst[t] * d + i] += dx[T + i]; g[P.plaats + plaatsVan(t, vanaf) * d + i] += dx[T + i]; }
  }
  return som / aantal;
}

/** Het geheugen van de leerregel (Adam): per parameter hoe de helling de laatste tijd was. */
export interface Leergeheugen { a: Float32Array; b: Float32Array; n: number }
export const nieuwGeheugen = (m: PraatNet): Leergeheugen => ({ a: new Float32Array(m.w.length), b: new Float32Array(m.w.length), n: 0 });
/** Eén leerstap op een paar stukken; past m.w aan en geeft de gemiddelde fout van vóór de stap. */
export function leerStap(m: PraatNet, geheugen: Leergeheugen, stukken: readonly Stuk[], stap = 0.01): number {
  const g = new Float32Array(m.w.length); let som = 0;
  for (const s of stukken) som += fout(m, s, g);
  geheugen.n++;
  const { a, b, n } = geheugen, ca = 1 - 0.9 ** n, cb = 1 - 0.999 ** n;
  for (let i = 0; i < g.length; i++) {
    const h = g[i] / stukken.length;
    a[i] = 0.9 * a[i] + 0.1 * h; b[i] = 0.999 * b[i] + 0.001 * h * h;
    m.w[i] -= (stap * (a[i] / ca)) / (Math.sqrt(b[i] / cb) + 1e-8);
  }
  return som / stukken.length;
}
