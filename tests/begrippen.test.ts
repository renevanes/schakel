import { libraryBase } from '../src/bibliotheek-index.ts';
import { describe, expect, it } from 'vitest';
import { KIJK_TERMS } from '../src/content/kijk-begrippen.gen.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { theoryModules } from '../src/content/theorie.ts';
import { VAKTERMEN } from '../src/content/vaktermen.ts';
import { TERM_INTRO, TERM_LESSON, TERM_MODULE, TERM_RELATED, TERM_WORDS } from '../src/content/term-links.ts';
import { termSpots } from '../src/begrippen-plekken.ts';
import { findTerms, pathLessons, priorTerms, related, search, searchItems, snippet, termMap, usedTooEarly } from '../src/begrippen-core.ts';

const modules = theoryModules();
const map = termMap(nl, modules, 'nl');
const lessons = pathLessons(nl);
const les = (slug: string) => nl.lessons.find((l) => l.slug === slug)!;

describe('begrippen in de lessen', () => {
  it('gebruikt geen begrip voordat een les het uitlegt', () => {
    const early = usedTooEarly(map, lessons).map((e) => e.lesson.title + ': ' + e.term + ' (pas in ' + (e.intro?.title ?? 'geen les') + ')');
    expect(early).toEqual([]);
  });
  it('legt elk begrip uit het woordenboek ergens uit', () => {
    for (const id of Object.keys(nl.glossary)) if (!VAKTERMEN[id]) expect(map.intro.get(id), id).toBeTruthy();
  });
  it('herkent de Nederlandse poortnamen alleen in hoofdletters', () => {
    expect([...findTerms('ANDERS geeft het cijfer, EN zegt wat je onthoudt.', nl.glossary, 'nl')].sort()).toEqual(['and', 'xor']);
    expect(findTerms('Dit en dat, of anders iets niet.', nl.glossary, 'nl').size).toBe(0);
  });
  it('houdt moe en een bibliotheek met boeken buiten de begrippen', () => {
    expect(findTerms('Het was de kat, want hij was moe.', nl.glossary, 'nl').has('moe')).toBe(false);
    expect(findTerms('Dit is een MoE.', nl.glossary, 'nl').has('moe')).toBe(true);
    expect(findTerms('Denk aan een bibliotheek: de vraag is wat je zoekt.', nl.glossary, 'nl').has('bibliotheek')).toBe(false);
    expect(findTerms('Think of a library: the query is what you want.', en.glossary, 'en').has('bibliotheek')).toBe(false);
    expect(findTerms('Zulke gedeelde code heet een bibliotheek.', nl.glossary, 'nl').has('bibliotheek')).toBe(true);
  });
  it('toont bij Optellen met lampjes dat je EN en ANDERS al kent, uit eerdere lessen', () => {
    const prior = priorTerms(map, les('optellen-met-lampjes'), lessons);
    const where = Object.fromEntries(prior.map((p) => [p.term, p.lesson.slug]));
    expect(where.xor).toBe('de-traplamp');
    expect(where.and).toBe('het-geheime-slot');
  });
  it('noemt de poorten in het Nederlands met de chipnaam erbij', () => {
    expect(nl.glossary.xor.t).toBe('ANDERS-poort (XOR)');
    expect(nl.glossary.and.t).toBe('EN-poort (AND)');
    expect(en.glossary.xor.t).toBe('XOR gate');
    const text = lessons.map((l) => l.steps.map((s) => s.text).join(' ') + l.snap + l.goal).join(' ');
    expect(text).not.toMatch(/(?<![\w(-])(AND|XOR|NAND|NOR)-poort/);
  });
});

describe('elk begrip staat in een les', () => {
  /* De begrippenlijst rekent Schakel uit de lessen zelf uit. Verandert een les, dan verandert de lijst vanzelf mee;
     verdwijnt een begrip uit alle lessen, dan keurt deze test dat af. */
  const spotsNl = termSpots(nl, modules, 'nl', map, KIJK_TERMS);
  const spotsEn = termSpots(en, modules, 'en', termMap(en, modules, 'en'), KIJK_TERMS);
  it('heeft bij elk begrip een les waar je het leert, in het Nederlands en het Engels', () => {
    expect(Object.keys(nl.glossary).filter((id) => !spotsNl.home.has(id))).toEqual([]);
    expect(Object.keys(en.glossary).filter((id) => !spotsEn.home.has(id))).toEqual([]);
  });
  it('legt de begrippen uit TERM_LESSON uit in de gewone tekst van die les', () => {
    for (const [id, slug] of Object.entries(TERM_LESSON)) {
      expect(nl.glossary[id], id).toBeTruthy();
      expect(spotsNl.all.get(id)?.find((s) => s.slug === slug && !s.level), id + ' in ' + slug).toBeTruthy();
      expect(spotsEn.all.get(id)?.find((s) => s.slug === slug && !s.level), id + ' in ' + slug + ' (en)').toBeTruthy();
    }
  });
  it('wijst bij een AI-begrip de les aan die erover gaat, ook zonder bouwles', () => {
    expect(spotsNl.home.get('transformer')?.slug).toBe('ai-het-transformerblok');
    expect(spotsNl.home.get('embedding')?.slug).toBe('ai-woorden-als-plekken');
    expect(spotsNl.all.get('transformer')!.length).toBeGreaterThan(2);
  });
  it('houdt de eerste les van een begrip met een bouwles gelijk aan de begrippen per les', () => {
    for (const [id, place] of map.intro) expect(spotsNl.home.get(id)?.slug, id).toBe(place.lesson.slug);
  });
});

describe('de woordenlijst zelf', () => {
  it('verwijst alleen naar bestaande begrippen, lessen en theorie', () => {
    for (const id of [...Object.keys(TERM_WORDS), ...Object.keys(TERM_INTRO), ...Object.keys(TERM_RELATED), ...Object.values(TERM_RELATED).flat()]) expect(nl.glossary[id], id).toBeTruthy();
    for (const slug of Object.values(TERM_INTRO)) expect(nl.lessons.some((l) => l.slug === slug), slug).toBe(true);
    for (const mod of Object.values(TERM_MODULE)) expect(modules.some((m) => m.slug === mod), mod).toBe(true);
  });
  it('heeft bij elk begrip ook een Engelse tekst en verwante begrippen in twee richtingen', () => {
    for (const id of Object.keys(nl.glossary)) expect(en.glossary[id]?.t, id).toBeTruthy();
    expect(related('halfadder', nl.glossary)).toContain('xor');
    expect(related('xor', nl.glossary)).toContain('halfadder');
  });
});

describe('zoeken', () => {
  const items = searchItems(nl, modules, 'nl', libraryBase(nl), KIJK_TERMS);
  it('vindt een begrip ook via het gewone woord, met het begrip bovenaan', () => {
    expect(search(items, 'stroomrem')[0].key).toBe('weerstand');
    expect(search(items, 'anders')[0]).toMatchObject({ kind: 'begrip', key: 'xor' });
  });
  it('vindt lessen, theorie en onderdelen, ook zonder accenten', () => {
    const hits = search(items, 'traplamp');
    expect(hits.some((h) => h.kind === 'les' && h.key === 'de-traplamp')).toBe(true);
    expect(hits.some((h) => h.kind === 'theorie')).toBe(true);
    expect(search(items, '74HC08').some((h) => h.kind === 'onderdeel')).toBe(true);
    expect(search(items, 'creme').length).toBe(search(items, 'crème').length);
  });
  it('geeft niets bij een leeg zoekwoord en vraagt elk woord', () => {
    expect(search(items, '  ')).toEqual([]);
    expect(search(items, 'traplamp xyzzy')).toEqual([]);
  });
  it('knipt een stukje tekst rond het zoekwoord', () => {
    const s = snippet('Een heel lang verhaal over van alles en nog wat, en dan ergens de traplamp die twee schakelaars heeft en nog veel meer tekst erachter.', 'traplamp', 60);
    expect(s).toContain('traplamp');
    expect(s.length).toBeLessThan(70);
  });
});
