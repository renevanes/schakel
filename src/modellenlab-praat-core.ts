/**
 * Het Modellenlab, werkbank Leren praten: een klein tekstmodel dat leert van je eigen vragen en antwoorden. Het rekenwerk staat in
 * praat-net.ts. Bij een antwoord horen een paar manieren om de vraag te stellen; één daarvan blijft achter voor de toets.
 * In de opslag van het model staan alleen de tekst en het aantal stappen. De gewichten staan apart op dit toestel; zijn ze er niet,
 * bijvoorbeeld na het openen van een link, dan traint het toestel het model opnieuw.
 */
import { rng } from './ai-nn.ts';
import { controle, isToets, naam } from './modellenlab-basis.ts';
import { DIEREN_GIDS, SCHAKEL_HULP } from './modellenlab-praat-voorbeelden.ts';
import type { Twee } from './modellenlab-basis.ts';
import { MAX_VRAAG, fout, kansenNa, leerStap, lees, maakPraat, nieuwGeheugen, type Leergeheugen, type PraatNet, type Stuk } from './praat-net.ts';

/** Een antwoord met de vragen die erbij horen. */
export interface Blok { v: string[]; a: string }
export interface Praat { bank: 'praat'; titel: string; blokken: Blok[]; /** Hoeveel getallen elk woord krijgt. */ d: number; /** Stappen, en het deel goede antwoorden bij het oefenen en bij de toets. */ m?: { n: number; o: number; t: number } }
export const MATEN = [16, 24, 32], MIN_BLOKKEN = 4, MAX_BLOKKEN = 40, MAX_VRAGEN = 6, MAX_ANTWOORD = 24, MAX_LEREN = 1000, MAX_TEKENS = 160;
export const ONBEKEND = 0, ANTWOORD = 1, EINDE = 2;

/* ---------- Woorden ---------- */
const STUKJES = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*|[.,!?:;]/gu;
/** Een vraag telt zonder hoofdletters en leestekens, een antwoord met. */
export const vraagWoorden = (s: string): string[] => (s.toLowerCase().match(STUKJES) ?? []).filter((x) => !/^[.,!?:;]$/.test(x)).slice(0, MAX_VRAAG);
export const antwoordWoorden = (s: string): string[] => (s.match(STUKJES) ?? []).slice(0, MAX_ANTWOORD);
export const plakWoorden = (w: readonly string[]): string => w.reduce((s, x) => s + (s && !/^[.,!?:;]$/.test(x) ? ' ' : '') + x, '');
/** Van elk antwoord met minstens drie vragen blijft de tweede vraag achter. */
const achter = (b: Blok, i: number): boolean => b.v.length >= 3 && isToets(i);
export interface Paar { vraag: string; antwoord: string }
export function verdeelPraat(p: Praat): { oefen: Paar[]; toets: Paar[] } {
  const oefen: Paar[] = [], toets: Paar[] = [];
  for (const b of p.blokken) b.v.forEach((vraag, i) => (achter(b, i) ? toets : oefen).push({ vraag, antwoord: b.a }));
  return { oefen, toets };
}
/** Alle woorden die het model kent. De eerste drie zijn geen woorden: onbekend, begin van het antwoord en einde. */
export function woordenlijst(p: Praat): string[] {
  const uit = new Set<string>(['\u0000', '\u0001', '\u0002']);
  for (const { vraag, antwoord } of verdeelPraat(p).oefen) { vraagWoorden(vraag).forEach((w) => uit.add(w)); antwoordWoorden(antwoord).forEach((w) => uit.add(w)); }
  return [...uit];
}
/** Wat er nog ontbreekt voordat je kunt trainen. */
export type PraatGebrek = 'weinig' | 'toets' | null;
export const praatGebrek = (p: Praat): PraatGebrek => (p.blokken.length < MIN_BLOKKEN ? 'weinig' : verdeelPraat(p).toets.length < 2 ? 'toets' : null);

/* ---------- Leren ---------- */
export interface PraatLeren { net: PraatNet; geheugen: Leergeheugen; n: number; lijst: string[]; nummer: Map<string, number>; stukken: Stuk[]; toeval: () => number; lijn: [n: number, fout: number][] }
export const PER_STAP = 12, WEGLATEN = 0.2;
const codeVraag = (l: Pick<PraatLeren, 'nummer'>, s: string): number[] => vraagWoorden(s).map((w) => l.nummer.get(w) ?? ONBEKEND);
export function beginPraat(p: Praat, w?: Float32Array, n = 0): PraatLeren {
  const lijst = woordenlijst(p), nummer = new Map(lijst.map((x, i) => [x, i])), net = maakPraat({ woorden: lijst.length, d: p.d, lang: MAX_VRAAG + MAX_ANTWOORD + 1 });
  if (w?.length === net.w.length) net.w.set(w);
  const stukken = verdeelPraat(p).oefen.map(({ vraag, antwoord }): Stuk => { const q = codeVraag({ nummer }, vraag); return { tekst: [...q, ANTWOORD, ...antwoordWoorden(antwoord).map((x) => nummer.get(x)!), EINDE], vanaf: q.length }; });
  return { net, geheugen: nieuwGeheugen(net), n, lijst, nummer, stukken, toeval: rng(7 + n), lijn: [] };
}
/** Eén leerstap op twaalf willekeurige voorbeelden. Soms valt een woord uit de vraag weg: zo leert het model op meer dan één woord te letten. */
export function praatStap(l: PraatLeren): boolean {
  if (l.n >= MAX_LEREN) return false;
  const greep = Array.from({ length: PER_STAP }, (): Stuk => { const s = l.stukken[Math.floor(l.toeval() * l.stukken.length)]; return { vanaf: s.vanaf, tekst: s.tekst.map((w, i) => (i < s.vanaf && l.toeval() < WEGLATEN ? ONBEKEND : w)) }; });
  /* Na het openen is het geheugen van de leerregel leeg. Dan eerst kleine stappen, anders raakt een geleerd model even van slag. */
  const rustig = l.geheugen.n < l.n ? Math.min(1, (l.geheugen.n + 1) / 40) : 1;
  const f = leerStap(l.net, l.geheugen, greep, (rustig * 0.01) / (1 + l.n / 250)); l.n++;
  if (l.n % 5 === 0 || l.n === 1) l.lijn.push([l.n, f]);
  return l.n < MAX_LEREN;
}
/** De gemiddelde fout over alle oefenvoorbeelden, zonder weggelaten woorden. */
export const praatFout = (l: PraatLeren): number => l.stukken.reduce((s, x) => s + fout(l.net, x), 0) / l.stukken.length;

/* ---------- Praten ---------- */
export interface Zin { woorden: string[]; /** De kans die het model aan elk gekozen woord gaf. */ kansen: number[]; tekst: string; /** Woorden uit de vraag die het model niet kent. */ onbekend: string[]; code: number[]; start: number }
/** Laat het model antwoorden, woord voor woord, tot het zelf stopt. warmte 0 kiest steeds het waarschijnlijkste woord. */
export function zeg(l: PraatLeren, vraag: string, warmte = 0, toeval: () => number = Math.random): Zin {
  const q = codeVraag(l, vraag), code = [...q, ANTWOORD], woorden: string[] = [], kansen: number[] = [];
  while (woorden.length < MAX_ANTWOORD) {
    const t = code.length - 1, loop = lees(l.net, code, q.length), echt = kansenNa(l.net, loop, t), k = warmte ? kansenNa(l.net, loop, t, warmte) : echt; let kies = 2;
    if (warmte) { let x = toeval(); for (kies = 0; kies < k.length - 1 && (x -= k[kies]) > 0;) kies++; } else for (let i = 0; i < k.length; i++) if (k[i] > k[kies]) kies = i;
    if (kies <= EINDE) break;
    code.push(kies); woorden.push(l.lijst[kies]); kansen.push(echt[kies]);
  }
  return { woorden, kansen, tekst: plakWoorden(woorden), onbekend: vraagWoorden(vraag).filter((w) => !l.nummer.has(w)), code, start: q.length };
}
/** De kansen voor het eerste woord van een antwoord, en welk nummer het goede woord heeft. */
export function eersteWoord(l: PraatLeren, vraag: string, goed: string): { kansen: number[]; goed: number } {
  const code = [...codeVraag(l, vraag), ANTWOORD];
  return { kansen: [...kansenNa(l.net, lees(l.net, code, code.length - 1), code.length - 1)], goed: l.nummer.get(goed) ?? ONBEKEND };
}
export const klopt = (l: PraatLeren, { vraag, antwoord }: Paar): boolean => zeg(l, vraag).tekst === plakWoorden(antwoordWoorden(antwoord));
export function praatToets(p: Praat, l: PraatLeren): NonNullable<Praat['m']> {
  const d = verdeelPraat(p), deel = (x: Paar[]): number => x.filter((y) => klopt(l, y)).length / Math.max(1, x.length);
  return { n: l.n, o: deel(d.oefen), t: deel(d.toets) };
}
export const praatGok = (p: Praat): number => 1 / Math.max(1, p.blokken.length);
export const praatOordeel = (p: Praat): 'goed' | 'matig' | 'gok' => (p.m!.t >= 0.6 ? 'goed' : p.m!.t <= praatGok(p) + 0.1 ? 'gok' : 'matig');
/** Een getal dat hoort bij deze gegevens en deze maat; de gewichten van een ander model passen dan niet per ongeluk. */
export const praatSleutel = (p: Praat): number => controle([p.d, p.blokken]);

/* ---------- Lezen en nakijken ---------- */
const netjes = (s: string): string => s.replace(/\s+/g, ' ').trim().slice(0, MAX_TEKENS);
export function maakBlok(vragen: string, antwoord: string): Blok | null {
  const v = [...new Set(vragen.split(/\r?\n/).map(netjes).filter((x) => vraagWoorden(x).length))].slice(0, MAX_VRAGEN), a = netjes(antwoord);
  return v.length && antwoordWoorden(a).length ? { v, a } : null;
}
/** Leest een heel gesprek: vragen elk op een regel, dan een regel met een streepje en het antwoord. */
export function leesGesprek(tekst: string): Blok[] {
  const uit: Blok[] = []; let v: string[] = [];
  for (const regel of tekst.split(/\r?\n/)) {
    const m = /^\s*[-–—]\s*(.+)$/.exec(regel);
    if (m) { const b = maakBlok(v.join('\n'), m[1]); if (b) uit.push(b); v = []; } else if (regel.trim()) v.push(regel);
  }
  return uit.slice(0, MAX_BLOKKEN);
}
export function zuiverPraat(x: unknown): Praat | null {
  const p = x as Partial<Praat> | null;
  if (!p || p.bank !== 'praat' || !Array.isArray(p.blokken) || p.blokken.length > MAX_BLOKKEN || !MATEN.includes(p.d!)) return null;
  const blokken: Blok[] = [];
  for (const b of p.blokken as Partial<Blok>[]) {
    if (!b || !Array.isArray(b.v) || !b.v.every((s) => typeof s === 'string') || typeof b.a !== 'string') return null;
    const goed = maakBlok(b.v.join('\n'), b.a); if (!goed) return null; blokken.push(goed);
  }
  const m = p.m, deel = (v: unknown): boolean => typeof v === 'number' && v >= 0 && v <= 1, uit: Praat = { bank: 'praat', titel: naam(p.titel), blokken, d: p.d! };
  if (m && Number.isInteger(m.n) && m.n > 0 && m.n <= MAX_LEREN && deel(m.o) && deel(m.t) && !praatGebrek(uit)) uit.m = { n: m.n, o: m.o, t: m.t };
  return uit;
}

/* ---------- Voorbeelden ---------- */
export interface PraatVoorbeeld { sleutel: string; titel: Twee; vraag: Twee; tekst: Twee }
export const PRAAT_VOORBEELDEN: PraatVoorbeeld[] = [
  { sleutel: 'dieren', titel: ['Gids in het dierenpark', 'Guide in the animal park'], vraag: ['Een hulpje dat vragen van bezoekers beantwoordt', 'A helper that answers visitors’ questions'], tekst: DIEREN_GIDS },
  { sleutel: 'computer', titel: ['Hulp bij computers', 'Computer help'], vraag: ['Een hulpje dat uitlegt wat er in een computer zit', 'A helper that explains what is inside a computer'], tekst: SCHAKEL_HULP },
];
export const vanPraatVoorbeeld = (v: PraatVoorbeeld, taal: 0 | 1): Praat => ({ bank: 'praat', titel: v.titel[taal].slice(0, 24), blokken: leesGesprek(v.tekst[taal]), d: 24 });
export const leegPraat = (): Praat => ({ bank: 'praat', titel: '', blokken: [], d: 24 });
