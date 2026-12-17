/**
 * Vergevend zoeken, zonder pagina erbij, zodat elk zoekscherm en de tests het kunnen gebruiken.
 * - zonder accenten en hoofdletters: "creme" vindt "crème", "nor" vindt "NOR",
 * - meervoud en vervoegingen: "poorten" vindt "poort", "rekent" vindt "rekenen", "gates" vindt "gate",
 * - het begin van een woord: "weer" vindt "weerstand", en een deel van een samengesteld woord in een naam: "lamp" vindt "traplamp",
 * - tikfouten (Damerau-Levenshtein, ook twee verwisselde letters): "transitor" vindt "transistor",
 * - bij geen treffer een voorstel: "Bedoelde je …?".
 * Rangschikking: exact > begin van een woord > vergevend, en een treffer in de titel telt zwaarder dan in de naam of de tekst.
 * Alles staat in een index die je één keer bouwt; daarna kost een zoekopdracht op een telefoon een paar milliseconden.
 */
export type ZoekTaal = 'nl' | 'en';

/** Hoe goed een zoekwoord bij een woord past. Exact en een andere vorm van hetzelfde woord tellen als exact. */
export type MatchKind = 'exact' | 'begin' | 'vergevend';

/** Wat er van een item doorzocht wordt. Titels tellen het zwaarst, dan de namen (andere schrijfwijzen), dan de tekst. */
export interface SearchDoc { titles: string[]; names?: string[]; body?: string }

export interface IndexHit<T> {
  item: T;
  score: number;
  /** De zwakste soort treffer van alle zoekwoorden: één vergevend woord maakt de hele treffer vergevend. */
  how: MatchKind;
  /** Alle zoekwoorden staan in de titel of de naam, niet alleen in de tekst. */
  inName: boolean;
}

export interface SearchIndex<T> {
  items: T[];
  lang: ZoekTaal;
  /** Alle woorden, gesorteerd, voor zoeken op het begin. */
  words: string[];
  /** Per woord de items waarin het staat, als item * 4 + veld (3 titel, 2 naam, 1 tekst). */
  posts: Map<string, number[]>;
  /** Per stam de woorden die erbij horen. */
  stems: Map<string, string[]>;
  /** De woorden uit titels en namen: daarin zoeken we ook midden in een woord en vergevend op het begin. */
  nameWords: string[];
  /** Hoe het woord in een titel of naam geschreven staat, voor Bedoelde je …? */
  shown: Map<string, string>;
  /** Per item de woorden van elke titel en naam, voor de bonus als de zoekwoorden (bijna) de hele titel of naam zijn. */
  titles: { words: string[]; weight: number }[][];
}

const MARKS = /[\u0300-\u036f]/g;
/** Kleine letters, zonder accenten. */
export const foldText = (s: string): string => s.toLowerCase().normalize('NFD').replace(MARKS, '');
/** Tekst zonder opmaak: [[woord|begrip]] wordt woord, HTML-tags verdwijnen. */
export const plainText = (s: string): string => s.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1').replace(/<[^>]+>/g, ' ');

const WORD = /[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu;
const SEP = /['’.-]/;

/**
 * De woorden in een tekst, zonder accenten en hoofdletters. Een woord met een streepje telt los en aan elkaar:
 * "NOR-poort" levert nor, poort en norpoort, zodat "norpoort" en "e-mail" als "email" ook passen.
 */
export function tokenize(text: string, joined = true): string[] {
  const out: string[] = [];
  for (const [w] of foldText(plainText(text)).matchAll(WORD)) {
    if (!SEP.test(w)) { out.push(w); continue; }
    const parts = w.split(SEP);
    out.push(...parts);
    if (joined) out.push(parts.join(''));
  }
  return out;
}

/** De woorden van een zoekopdracht: los, zonder de aan elkaar geschreven vorm. */
export const queryWords = (query: string): string[] => [...new Set(tokenize(query, false))];

/* ---------- Meervoud en vervoegingen ---------- */
const NL_ENDS = ['etjes', 'etje', 'tjes', 'tje', 'jes', 'je', 'eren', 'den', 'ten', 'en', 'de', 'te', 's', 't', 'e'];
const EN_ENDS = ['ing', 'ed', 'es', 's', 'e'];

/** Een dubbele medeklinker aan het eind wordt enkel (bitt → bit), een lange klinker voor de laatste letter kort (lees, lez → les). */
function canon(w: string, lang: ZoekTaal): string {
  let c = w.replace(/([b-df-hj-np-tv-z])\1$/, '$1');
  if (lang === 'nl') c = c.replace(/z$/, 's').replace(/v$/, 'f').replace(/([aeou])\1(?=[b-df-hj-np-tv-z]$)/, '$1');
  return c;
}

/**
 * De mogelijke stammen van een woord. Twee woorden horen bij elkaar als ze een stam delen:
 * poort {poort, poor} en poorten {poorten, poort} delen poort.
 * Eenvoudig en vergevend; een enkele valse treffer staat lager dan een exacte.
 */
export function stems(word: string, lang: ZoekTaal): string[] {
  const out = new Set([word]);
  if (word.length <= 3 || /\d/.test(word)) return [...out];
  out.add(canon(word, lang));
  const cuts: string[] = [];
  if (lang === 'en' && word.endsWith('ies') && word.length > 4) cuts.push(word.slice(0, -3) + 'y');
  for (const end of lang === 'en' ? EN_ENDS : NL_ENDS) {
    if (word.endsWith(end) && word.length - end.length >= 3 && !(end === 's' && word.endsWith('ss'))) cuts.push(word.slice(0, -end.length));
  }
  for (const c of cuts) { out.add(c); out.add(canon(c, lang)); }
  return [...out];
}

/* ---------- Tikfouten ---------- */
let rowA: number[] = [], rowB: number[] = [], rowC: number[] = [];
/**
 * Het aantal tikfouten tussen twee woorden: een letter erbij, eraf, anders of twee letters verwisseld (Damerau-Levenshtein, beperkt).
 * Stopt zodra het meer dan max wordt en geeft dan max + 1.
 */
export function editDistance(a: string, b: string, max = 99): number {
  if (a === b) return 0;
  const n = a.length, m = b.length;
  if (Math.abs(n - m) > max) return max + 1;
  if (!n || !m) return Math.max(n, m);
  let prev2 = rowA, prev = rowB, cur = rowC;
  for (let j = 0; j <= m; j++) prev[j] = j;
  for (let i = 1; i <= n; i++) {
    cur[0] = i;
    let low = i;
    const ai = a.charCodeAt(i - 1);
    for (let j = 1; j <= m; j++) {
      const bj = b.charCodeAt(j - 1);
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ai === bj ? 0 : 1));
      if (i > 1 && j > 1 && ai === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === bj && prev2[j - 2] + 1 < v) v = prev2[j - 2] + 1;
      cur[j] = v;
      if (v < low) low = v;
    }
    if (low > max) { rowA = prev2; rowB = prev; rowC = cur; return max + 1; }
    const t = prev2; prev2 = prev; prev = cur; cur = t;
  }
  rowA = prev2; rowB = prev; rowC = cur;
  return Math.min(prev[m], max + 1);
}

/** Hoeveel tikfouten een zoekwoord mag hebben: geen bij korte woorden, één vanaf vier letters, twee vanaf acht. */
export const typoBudget = (word: string): number => (word.length >= 8 ? 2 : word.length >= 4 ? 1 : 0);

/* ---------- De index ---------- */
/** Bouwt de index één keer; zoeken gaat daarna via het woordenboek in plaats van door alle tekst. */
export function buildSearchIndex<T>(items: T[], doc: (item: T) => SearchDoc, lang: ZoekTaal): SearchIndex<T> {
  const posts = new Map<string, number[]>(), shown = new Map<string, string>(), nameSet = new Set<string>(), titles: { words: string[]; weight: number }[][] = [];
  items.forEach((it, i) => {
    const d = doc(it), level = new Map<string, number>();
    const add = (text: string, lvl: number): void => {
      if (lvl < 2) { for (const w of tokenize(text)) if (!level.has(w)) level.set(w, lvl); return; }
      for (const m of plainText(text).matchAll(WORD)) {
        const raw = m[0].split(SEP).filter(Boolean), parts = raw.map(foldText);
        const all = parts.length > 1 ? [...parts, parts.join('')] : parts;
        all.forEach((w, k) => {
          if ((level.get(w) ?? 0) < lvl) level.set(w, lvl);
          nameSet.add(w);
          if (!shown.has(w)) shown.set(w, k < raw.length ? raw[k] : raw.join(''));
        });
      }
    };
    for (const t of d.titles) add(t, 3);
    for (const n of d.names ?? []) add(n, 2);
    if (d.body) add(d.body, 1);
    for (const [w, lvl] of level) { const list = posts.get(w); if (list) list.push(i * 4 + lvl); else posts.set(w, [i * 4 + lvl]); }
    titles.push([...d.titles.map((t) => ({ words: tokenize(t, false), weight: 1 })), ...(d.names ?? []).map((t) => ({ words: tokenize(t, false), weight: 0.8 }))]);
  });
  const words = [...posts.keys()].sort(), stemMap = new Map<string, string[]>();
  for (const w of words) for (const s of stems(w, lang)) { const list = stemMap.get(s); if (list) list.push(w); else stemMap.set(s, [w]); }
  return { items, lang, words, posts, stems: stemMap, nameWords: [...nameSet].sort(), shown, titles };
}

/* Waarde van een treffer: veld (titel, naam, tekst) maal soort (exact, stam, begin, midden in een naam, tikfout). */
const FIELD = [0, 1, 5, 10];
const Q = { exact: 10, stem: 8, begin: 5, inside: 3, typo1: 2, typoBegin: 1.5, typo2: 1 } as const;
const KIND_OF = (q: number): MatchKind => (q >= Q.stem ? 'exact' : q >= Q.inside ? 'begin' : 'vergevend');

/** De eerste plek in een gesorteerde lijst waar een woord met dit begin zou staan. */
function lowerBound(list: string[], w: string): number {
  let lo = 0, hi = list.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (list[mid] < w) lo = mid + 1; else hi = mid; }
  return lo;
}

/** Per woord uit het woordenboek hoe goed het bij één zoekwoord past. Veld 0 betekent: in elk veld. */
function wordMatches<T>(ix: SearchIndex<T>, q: string): Map<string, { q: number; minField: number }> {
  const out = new Map<string, { q: number; minField: number }>();
  const put = (w: string, quality: number, minField = 0): void => { const now = out.get(w); if (!now || now.q < quality) out.set(w, { q: quality, minField }); };
  if (ix.posts.has(q)) put(q, Q.exact);
  for (const s of stems(q, ix.lang)) for (const w of ix.stems.get(s) ?? []) put(w, Q.stem);
  const exactish = out.size > 0;
  /* Op het begin: in de tekst pas vanaf drie letters, anders past "a" op de halve site. */
  for (let i = lowerBound(ix.words, q); i < ix.words.length && ix.words[i].startsWith(q); i++) if (ix.words[i] !== q) put(ix.words[i], Q.begin, q.length >= 3 ? 0 : 2);
  if (q.length >= 3) for (const w of ix.nameWords) if (w.length > q.length && !w.startsWith(q) && w.includes(q)) put(w, Q.inside, 2);
  if (!exactish) {
    const budget = typoBudget(q);
    if (budget) {
      const typos: [string, number][] = [];
      for (const w of ix.words) {
        if (Math.abs(w.length - q.length) > budget) continue;
        const d = editDistance(q, w, budget);
        if (d && d <= budget) typos.push([w, d === 1 ? Q.typo1 : Q.typo2]);
      }
      /* Een tikfout in een woord dat je nog aan het typen bent: "trasnis" past op het begin van "transistor". */
      if (q.length >= 5) for (const w of ix.nameWords) if (w.length > q.length && editDistance(q, w.slice(0, q.length), 1) === 1) typos.push([w, Q.typoBegin]);
      for (const [w, quality] of typos) {
        put(w, quality);
        for (const s of stems(w, ix.lang)) for (const other of ix.stems.get(s) ?? []) put(other, quality);
      }
    }
  }
  return out;
}

/**
 * Zoekt in de index. Elk zoekwoord moet ergens in het item staan, exact, als andere vorm, als begin of met een tikfout.
 * De beste treffers komen eerst.
 */
export function searchIndex<T>(ix: SearchIndex<T>, query: string): IndexHit<T>[] {
  const qs = queryWords(query);
  if (!qs.length) return [];
  type Acc = { score: number; worst: number; inName: boolean; found: Map<string, number> };
  let acc = new Map<number, Acc>();
  qs.forEach((q, n) => {
    const best = new Map<number, { v: number; quality: number; field: number; w: string }>();
    for (const [w, m] of wordMatches(ix, q)) {
      for (const p of ix.posts.get(w) ?? []) {
        const i = p >> 2, field = p & 3;
        if (field < m.minField || (n > 0 && !acc.has(i))) continue;
        const v = FIELD[field] * m.q, now = best.get(i);
        if (!now || now.v < v) best.set(i, { v, quality: m.q, field, w });
      }
    }
    const next = new Map<number, Acc>();
    for (const [i, b] of best) {
      const prev = n ? acc.get(i)! : { score: 0, worst: Q.exact, inName: true, found: new Map<string, number>() };
      next.set(i, { score: prev.score + b.v, worst: Math.min(prev.worst, b.quality), inName: prev.inName && b.field >= 2, found: new Map([...prev.found, [b.w, b.quality / Q.exact]]) });
    }
    acc = next;
  });
  const hits: IndexHit<T>[] = [];
  for (const [i, a] of acc) {
    /*
     * Hoe meer van een titel de zoekwoorden beslaan, hoe beter: "transistor" past beter op Transistor dan op "poorten van transistors".
     * Een exacte treffer telt daarbij zwaarder dan een begin of een tikfout, zodat de bonus de volgorde exact > begin > vergevend niet omdraait.
     */
    let cover = 0;
    for (const { words: t, weight } of ix.titles[i]) {
      if (!t.length) continue;
      const part = t.reduce((sum, w) => sum + (a.found.get(w) ?? 0), 0) / t.length;
      const whole = t.length === a.found.size && t.every((w) => a.found.has(w)) ? 1.5 * Math.min(...a.found.values()) : 0;
      cover = Math.max(cover, weight * (part + whole));
    }
    hits.push({ item: ix.items[i], score: a.score + cover * 40, how: KIND_OF(a.worst), inName: a.inName });
  }
  return hits.sort((a, b) => b.score - a.score);
}

/**
 * Bedoelde je …? Vervangt elk zoekwoord dat nergens op past door het dichtstbijzijnde woord uit het woordenboek
 * (eerst uit titels en namen, dan het vaakst gebruikte). Een woord zonder voorstel valt weg, als er iets overblijft.
 * Geeft null als er geen beter voorstel is.
 */
export function suggestQuery<T>(ix: SearchIndex<T>, query: string): string | null {
  const qs = queryWords(query);
  if (!qs.length) return null;
  let changed = false;
  const out: string[] = [];
  for (const q of qs) {
    const m = wordMatches(ix, q);
    if ([...m.values()].some((x) => x.q >= Q.begin)) { out.push(q); continue; }
    const max = Math.max(2, Math.floor(q.length / 3));
    let pick = '', score = Infinity;
    for (const w of ix.words) {
      if (Math.abs(w.length - q.length) > max || w.length < 3) continue;
      const d = editDistance(q, w, max);
      if (d > max) continue;
      const posts = ix.posts.get(w)!, inName = ix.shown.has(w) ? 0 : 0.5;
      const s = d + inName - Math.min(posts.length, 50) / 1000;
      if (s < score) { score = s; pick = w; }
    }
    changed = true;
    if (pick) out.push(ix.shown.get(pick) ?? pick);
  }
  if (!changed || !out.length) return null;
  const fixed = out.join(' ');
  return searchIndex(ix, fixed).length ? fixed : null;
}

/**
 * Hoe goed een woord uit een tekst bij een zoekwoord past, zonder index: voor een stukje tekst onder een treffer.
 * 0 is geen treffer.
 */
export function matchWord(q: string, word: string, lang: ZoekTaal): number {
  if (word === q) return Q.exact;
  const a = stems(q, lang), b = new Set(stems(word, lang));
  if (a.some((s) => b.has(s))) return Q.stem;
  if (q.length >= 3 && word.startsWith(q)) return Q.begin;
  if (q.length >= 3 && word.includes(q)) return Q.inside;
  const budget = typoBudget(q);
  if (!budget) return 0;
  const d = editDistance(q, word, budget);
  return d <= budget ? (d === 1 ? Q.typo1 : Q.typo2) : q.length >= 5 && word.length > q.length && editDistance(q, word.slice(0, q.length), 1) === 1 ? Q.typoBegin : 0;
}

/** Een tekst in stukjes, met hit: true voor de woorden die bij de zoekopdracht passen. Om ze op het scherm te laten oplichten. */
export function highlight(text: string, query: string, lang: ZoekTaal): { text: string; hit: boolean }[] {
  const qs = queryWords(query), out: { text: string; hit: boolean }[] = [];
  let at = 0;
  if (qs.length) for (const m of text.matchAll(/[\p{L}\p{N}]+/gu)) {
    const w = foldText(m[0]);
    if (!qs.some((q) => matchWord(q, w, lang) > 0)) continue;
    if (m.index > at) out.push({ text: text.slice(at, m.index), hit: false });
    out.push({ text: m[0], hit: true });
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push({ text: text.slice(at), hit: false });
  return out;
}

/** Waar in een tekst het best passende woord staat: de eerste plek met de beste treffer, of -1. */
export function bestPlace(text: string, query: string, lang: ZoekTaal): number {
  const qs = queryWords(query);
  let best = 0, at = -1;
  for (const m of text.matchAll(/[\p{L}\p{N}]+/gu)) {
    const w = foldText(m[0]);
    for (const q of qs) { const v = matchWord(q, w, lang); if (v > best) { best = v; at = m.index; } }
    if (best >= Q.exact) break;
  }
  return at;
}
