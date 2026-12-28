/**
 * Rekent per les drie verwante lessen uit voor Verder kijken (src/verder-kijken.ts) en schrijft ze in
 * src/content/verder.gen.ts. Het gaat op de hele Nederlandse lestekst: woorden die in weinig lessen staan tellen zwaar,
 * woorden in de titel en het doel extra. Wat met de hand gekozen is gaat voor: src/content/verder-kies.ts en de uitstapjes.
 * tests/verder-kijken.test.ts bewaakt de regels.
 */
import { KIJK_LOAD } from '../../src/content/kijk-index.ts';
import { VERDER_KIES } from '../../src/content/verder-kies.ts';
import { UITSTAPJES } from '../../src/content/uitstapjes.ts';
import { KERNPUNTEN } from '../../src/content/kernpunten.ts';
import { VULWOORDEN } from '../../src/content/zoekwoorden.ts';
import { theoryModules } from '../../src/content/theorie.ts';
import { nl } from '../../src/content/nl.ts';
import { collect } from '../../src/begrippen-plekken.ts';
import { fold, moduleText } from '../../src/begrippen-core.ts';
import { PATHS, codeSet, isExtra, nextInPath, pathItems, pathTabs } from '../../src/paths.ts';
import { loadBouw } from '../../src/bouw-laden.ts';
import { lessonsOf } from '../../src/vindbaar.ts';
import { KOP } from './kijk.ts';

export const VERDER = 'src/content/verder.gen.ts';
const AANTAL = 3;
/** Een les staat hooguit zo vaak in Verder kijken, zodat niet steeds dezelfde lessen terugkomen. */
const HOOGSTENS = 9;

interface Doc { slug: string; path: string; tab: string; extra: boolean; next?: string; tekst: string; kop: string }

const stam = (w: string): string => {
  let s = w.replace(/(tjes|jes|tje|je)$/, '');
  s = s.replace(/(en|e|s|t)$/, '');
  return (s.length >= 3 ? s : w).replace(/([a-z])\1/g, '$1');
};
const vul = new Set([...VULWOORDEN.nl].map(fold));
const woorden = (t: string): string[] => fold(t.replace(/<[^>]*>/g, ' ').replace(/[[\]{}|]/g, ' ')).split(/[^a-z0-9]+/).filter((x) => x.length > 2 && !/^\d+$/.test(x) && !vul.has(x)).map(stam);

async function docs(): Promise<Doc[]> {
  await loadBouw();
  const kijk = new Map<string, string>(), modules = theoryModules(), out = new Map<string, Doc>();
  for (const mod of Object.keys(KIJK_LOAD)) for (const l of await KIJK_LOAD[mod]()) kijk.set(l.slug, collect(l, 'nl', { main: [], bouwer: [], maker: [] }).main.join(' '));
  for (const p of PATHS) {
    const info = new Map(lessonsOf(nl, p).map((x) => [x.slug, x])), tabs = pathTabs(nl, p), code = p.code ? codeSet(p.key).lessons : [];
    for (const it of pathItems(nl, p)) {
      if (out.has(it.slug)) continue;
      const f = info.get(it.slug)!, L = it.lesson, prog = code.find((c) => c.slug === it.slug);
      const tekst = kijk.get(it.slug) ?? (L ? [L.intro.what, L.intro.learn, ...modules.filter((m) => m.lesson === L.slug).map(moduleText)].join(' ') : prog ? collect(prog, 'nl', { main: [], bouwer: [], maker: [] }).main.join(' ') : '');
      out.set(it.slug, {
        slug: it.slug, path: p.key, tab: p.key + '/' + (tabs.find((t) => t.list.some((x) => x.slug === it.slug))?.id ?? it.chapter.key), extra: isExtra(p, it), next: nextInPath(nl, it.slug)?.slug,
        kop: f.title + ' ' + f.goal, tekst: tekst + ' ' + (KERNPUNTEN[it.slug] ?? []).map((k) => k[0]).join(' '),
      });
    }
  }
  return [...out.values()];
}

/** Per les de verwante lessen, de beste eerst. */
export async function verwant(): Promise<Map<string, string[]>> {
  const D = await docs(), nr = new Map(D.map((d, i) => [d.slug, i]));
  const tellen = D.map((d) => {
    const m = new Map<string, number>();
    for (const x of woorden(d.tekst)) m.set(x, (m.get(x) ?? 0) + 1);
    for (const x of woorden(d.kop)) m.set(x, (m.get(x) ?? 0) + 5);
    return m;
  });
  const df = new Map<string, number>();
  for (const m of tellen) for (const x of m.keys()) df.set(x, (df.get(x) ?? 0) + 1);
  const post = new Map<string, [number, number][]>();
  tellen.forEach((m, i) => {
    const gew = [...m].flatMap(([x, n]): [string, number][] => { const d = df.get(x)!; return d < 2 || d > D.length / 5 ? [] : [[x, (1 + Math.log(n)) * Math.log(D.length / d)]]; });
    const len = Math.sqrt(gew.reduce((s, [, g]) => s + g * g, 0)) || 1;
    for (const [x, g] of gew) { const l = post.get(x) ?? []; l.push([i, g / len]); post.set(x, l); }
  });
  const score = D.map(() => new Float32Array(D.length));
  for (const l of post.values()) for (const [a, ga] of l) for (const [b, gb] of l) score[a][b] += ga * gb;

  const keus: number[][] = D.map(() => []), vaak = new Array<number>(D.length).fill(0);
  const mag = (a: number, b: number): boolean => a !== b && D[a].tab !== D[b].tab && D[a].next !== D[b].slug && !keus[a].includes(b);
  /** Drie verschillende hoofdstukken, en minstens één les uit een ander pad. */
  const past = (a: number, b: number, lijst = keus[a]): boolean => mag(a, b) && !lijst.some((x) => D[x].tab === D[b].tab) &&
    (lijst.length < AANTAL - 1 || D[b].path !== D[a].path || lijst.some((x) => D[x].path !== D[a].path));
  const zet = (a: number, b: number): void => { keus[a].push(b); vaak[b]++; };
  for (const [slug, naar] of Object.entries(VERDER_KIES)) for (const s of naar) {
    const a = nr.get(slug), b = nr.get(s);
    if (a === undefined || b === undefined || !past(a, b)) throw new Error('verder-kies.ts: ' + slug + ' naar ' + s + ' kan niet (bestaat niet, zelfde hoofdstuk, volgende les, of geen ander pad)');
    zet(a, b);
  }
  for (const u of UITSTAPJES) { const a = nr.get(u.from), b = nr.get(u.to); if (a !== undefined && b !== undefined && keus[a].length < 2 && past(a, b)) zet(a, b); }

  const paren: [number, number, number][] = [];
  D.forEach((d, a) => {
    const s = [...score[a]].map((x, b): [number, number] => [b, x * (D[b].extra && !d.extra ? 0.75 : 1)]).filter(([b]) => mag(a, b)).sort((x, y) => y[1] - x[1]);
    const ver = s.filter(([b]) => D[b].path !== d.path).slice(0, 25);
    for (const [b, x] of new Map([...s.slice(0, 25), ...ver])) paren.push([a, b, x]);
  });
  paren.sort((x, y) => y[2] - x[2]);
  for (const [a, b] of paren) if (keus[a].length < AANTAL && vaak[b] < HOOGSTENS && past(a, b)) zet(a, b);
  /* Elke les komt minstens één keer bij een andere les langs: hij neemt de plek van een les die vaker voorkomt, waar dat het minst kost. */
  const vast = (a: number, i: number): boolean => i < (VERDER_KIES[D[a].slug]?.length ?? 0) || UITSTAPJES.some((u) => u.from === D[a].slug && u.to === D[keus[a][i]].slug);
  D.forEach((_, b) => {
    if (vaak[b]) return;
    let best: { a: number; i: number; winst: number } | undefined;
    D.forEach((__, a) => keus[a].forEach((weg, i) => {
      const winst = score[a][b] * 1.5 - score[a][weg];
      if (vaak[weg] < 2 || vast(a, i) || (best && winst <= best.winst) || !past(a, b, keus[a].filter((x) => x !== weg))) return;
      best = { a, i, winst };
    }));
    if (best) { vaak[keus[best.a][best.i]]--; keus[best.a][best.i] = b; vaak[b]++; }
  });
  if (process.env.VERDER_KIJK) for (const [a, k] of keus.entries()) console.log(D[a].slug + '\t' + k.map((b) => D[b].slug + ' ' + score[a][b].toFixed(2)).join('\t'));
  return new Map(D.map((d, a) => [d.slug, keus[a].map((b) => D[b].slug)]));
}

/** Het bestand: elke les één keer op naam, de verwante lessen als nummers in die lijst. */
export async function buildVerder(): Promise<Record<string, string>> {
  const m = await verwant(), slugs = [...m.keys()], nr = new Map(slugs.map((s, i) => [s, i]));
  return { [VERDER]: KOP + '/** Alle lessen; de regel van een les staat op dezelfde plek in VERDER_NRS. */\nexport const VERDER_LESSEN = ' + JSON.stringify(slugs.join(' ')) + ".split(' ');\n" +
    '/** Per les de nummers van de verwante lessen. */\nexport const VERDER_NRS: number[][] = ' + JSON.stringify([...m.values()].map((l) => l.map((s) => nr.get(s)))) + ';\n' };
}
