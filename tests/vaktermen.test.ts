import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { stripTerms, type Lang } from '../src/begrippen-core.ts';
import { VAKTERMEN } from '../src/content/vaktermen.ts';
import { vaktermenEn } from '../src/content/en-vaktermen.ts';
import { GEWOON, NAMEN } from './gewone-woorden.ts';

/* Alle tekst uit src/content, per taal, gesplitst in niveauteksten (Met vakwoorden en Technisch) en de rest. */
const mods = import.meta.glob(['../src/content/*.ts', '../src/content/*/*.ts', '!../src/content/vaktermen/*.ts'], { eager: true }) as Record<string, Record<string, unknown>>;
interface Text { lang: Lang; level: boolean; where: string; s: string }
const texts: Text[] = [];
const seen = new WeakSet<object>();
/* Teksten als [Nederlands, Engels] staan in de leslijsten van de andere paden; deze bestanden zijn alleen Nederlands. */
const NL_ONLY = /^(nl|nl-uitleg|theorie|niveaus|catalogus|computer|rekenmachine|workshop-nl)\.ts$/;
const walk = (x: unknown, file: string, path: string, lang: Lang): void => {
  if (typeof x === 'string') {
    if (/\s/.test(x.trim())) texts.push({ lang, level: /niveaus/.test(file) || /\.levels\./.test(path), where: file + ' ' + path, s: x });
    return;
  }
  if (!x || typeof x !== 'object' || seen.has(x)) return;
  seen.add(x);
  const pair = Array.isArray(x) && x.length === 2 && x.every((v) => typeof v === 'string') && !NL_ONLY.test(file) && lang === 'nl';
  if (Array.isArray(x)) x.forEach((v, i) => walk(v, file, path + '[' + i + ']', pair && i === 1 ? 'en' : lang));
  else for (const [k, v] of Object.entries(x)) walk(v, file, path + '.' + k, k === 'en' ? 'en' : k === 'nl' ? 'nl' : lang);
};
/* De schrijfwijzen van begrippen en de uitleg van de pootjes van een chip (die zelf de namen uitlegt) tellen niet mee. */
for (const [f, m] of Object.entries(mods)) for (const [k, v] of Object.entries(m)) if (k !== 'TERM_WORDS') { const file = f.replace('../src/content/', ''); walk(v, file, k, /^en[.-]/.test(file) ? 'en' : 'nl'); }
/* De bouwlessen staan elk in een eigen bestand (lesformaat): de les en de Engelse tekst, en de uitleg die alleen Nederlands is. */
const bouw = import.meta.glob(['../src/lessen/computer/bouw/*.ts', '!../src/lessen/computer/bouw/index.ts', '!../src/lessen/computer/bouw/hulp.ts'], { eager: true, import: 'default' }) as Record<string, { nl: unknown; uitleg: unknown; en: unknown }>;
for (const [f, l] of Object.entries(bouw)) { const file = 'bouw/' + f.split('/').pop(); walk(l.nl, file, 'nl', 'nl'); walk(l.uitleg, 'nl-uitleg.ts', file, 'nl'); walk(l.en, 'en-' + file, 'en', 'en'); }
const skip = (t: Text): boolean => /\.pins$|\.w\.(nl|en)\[/.test(t.where);

const glossary = { nl: nl.glossary, en: en.glossary };
/** Code (display.show(), read_u16, Pin.IRQ_RISING, /a) en formules tellen niet als woord. */
const prose = (s: string): string => s.replace(/\b0x[0-9A-F]+\b/g, ' ').replace(/[\p{L}][ᵢₙₒᵤₜₖ₀-₉]+/gu, ' ').replace(/\S*[._()=/\\[\]{}<>#"*:]\S*/g, (m) => (/^[\p{L}-]+[.,:;!?)"]*$/u.test(m) ? m : ' '));
const words = (s: string): string[] => s.match(/[\p{L}][\p{L}\p{N}'’-]*/gu) ?? [];
const parts = (w: string): string[] => w.toLowerCase().replace(/['’]s?$/, '').split('-').filter((p) => p.length > 1);

/** Een afkorting: twee hoofdletters, of een hoofdletter met een cijfer (CMOS, GP15, 74HC). */
const isAbbr = (w: string): boolean => (w.match(/\p{Lu}/gu)?.length ?? 0) >= 2 || (/\p{Lu}/u.test(w) && /\d/.test(w));
const vocab = { nl: new Set<string>(), en: new Set<string>() };
/* Alleen woorden die ergens gewoon, niet als afkorting, geschreven staan. */
for (const t of texts) if (!t.level) for (const w of words(t.s)) if (!isAbbr(w)) for (const p of [w.toLowerCase(), ...parts(w)]) vocab[t.lang].add(p);
for (const lang of ['nl', 'en'] as const) for (const w of [...GEWOON, ...NAMEN]) vocab[lang].add(w.toLowerCase());

/** Namen van pootjes en onderdelen op de tekening: A0, Q3, U12, GP15, 1Y, 1CLK. Die staan op het bord zelf. */
const isLabel = (w: string): boolean => /^(?:[A-Z]{1,2}|GPIO|ADC)\d{1,3}$/.test(w) || /^\d[A-Z]{1,3}$/.test(w);
/** Een knop of stand in hoofdletters die gewoon Nederlands is: BEWAAR, AAN, BEZIG. */
const isShout = (w: string, lang: Lang): boolean => w === w.toUpperCase() && w.length >= 2 && vocab[lang].has(w.toLowerCase()) && !/\d/.test(w);

const NAMEN_SET = new Set(NAMEN);
/* Begrippen weghalen (stripTerms) is traag; het haalt alleen woorden weg, dus een tekst zonder verdacht woord slaat het over. */
const abbrIn = (s: string, lang: Lang): string[] => words(s).flatMap((w) => w.split('-')).filter((w) => isAbbr(w) && !isLabel(w) && !isShout(w, lang) && !NAMEN_SET.has(w));
const wordsIn = (s: string, lang: Lang): string[] => words(s).filter((w) => !isAbbr(w) && !/\d/.test(w) && !vocab[lang].has(w.toLowerCase()) && parts(w).some((p) => !vocab[lang].has(p)));
function unknownAbbr(t: Text): string[] {
  const s = prose(t.s);
  return abbrIn(s, t.lang).length ? abbrIn(stripTerms(s, glossary[t.lang], t.lang), t.lang) : [];
}
function unknownWords(t: Text): string[] {
  const s = prose(t.s);
  return wordsIn(s, t.lang).length ? wordsIn(stripTerms(s, glossary[t.lang], t.lang), t.lang) : [];
}
const report = (f: (t: Text) => string[], only: (t: Text) => boolean): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const t of texts) if (only(t) && !skip(t)) for (const w of f(t)) out[w] ??= t.where;
  return out;
};

describe('vaktermen', () => {
  it('legt elke afkorting uit, overal op de site', () => {
    expect(report(unknownAbbr, () => true)).toEqual({});
  });
  it('legt elk vakwoord in de niveauteksten uit', () => {
    expect(report(unknownWords, (t) => t.level)).toEqual({});
  });
  it('heeft bij elke vakterm een Engelse tekst en schrijfwijzen in beide talen', () => {
    for (const [id, v] of Object.entries(VAKTERMEN)) {
      expect(vaktermenEn[id], id).toBeTruthy();
      expect(v.w.nl.length && v.w.en.length, id).toBeTruthy();
    }
    for (const id of Object.keys(vaktermenEn)) expect(VAKTERMEN[id], id).toBeTruthy();
  });
});
