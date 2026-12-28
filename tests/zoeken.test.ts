import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { theoryModules } from '../src/content/theorie.ts';
import { didYouMean, search, searchIndexOf, searchItems, snippet } from '../src/begrippen-core.ts';
import { libraryBase } from '../src/bibliotheek-index.ts';
import { KIJK_TERMS } from '../src/content/kijk-begrippen.gen.ts';
import { lang } from '../src/i18n.ts';
import { buildSearchIndex, editDistance, highlight, matchWord, searchIndex, stems, suggestQuery, tokenize } from '../src/zoek-core.ts';

const items = searchItems(nl, theoryModules(), 'nl', libraryBase(nl), KIJK_TERMS);
const enItems = searchItems(en, theoryModules(), 'en', libraryBase(en), KIJK_TERMS);
const top = (q: string, list = items, lang: 'nl' | 'en' = 'nl') => search(list, q, lang)[0];

describe('de bouwstenen', () => {
  it('telt tikfouten, ook twee verwisselde letters als één', () => {
    expect(editDistance('transistor', 'transistor')).toBe(0);
    expect(editDistance('transitor', 'transistor')).toBe(1);
    expect(editDistance('trnasistor', 'transistor')).toBe(1);
    expect(editDistance('kat', 'kast')).toBe(1);
    expect(editDistance('abcdef', 'uvwxyz', 2)).toBe(3);
  });
  it('maakt woorden zonder accenten en hoofdletters, met een streepje los en aan elkaar', () => {
    expect(tokenize('De NOR-poort en de crème')).toEqual(['de', 'nor', 'poort', 'norpoort', 'en', 'de', 'creme']);
    expect(tokenize('[[stroomrem|weerstand]] <b>LED</b>')).toEqual(['stroomrem', 'led']);
  });
  it('herkent meervoud en vervoegingen', () => {
    const same = (a: string, b: string, lang: 'nl' | 'en' = 'nl') => stems(a, lang).some((s) => stems(b, lang).includes(s));
    for (const [a, b] of [['poort', 'poorten'], ['lamp', 'lampje'], ['rekent', 'rekenen'], ['bit', 'bitten'], ['lees', 'lezen'], ['transistor', 'transistors'], ['batterij', 'batterijen'], ['groot', 'grote']]) expect(same(a, b), a + ' ' + b).toBe(true);
    for (const [a, b] of [['gate', 'gates'], ['battery', 'batteries'], ['run', 'running'], ['compute', 'computed']]) expect(same(a, b, 'en'), a + ' ' + b).toBe(true);
    expect(same('lamp', 'poort')).toBe(false);
  });
  it('werkt los van de site, op elke lijst', () => {
    const ix = buildSearchIndex(['Rode appel', 'Groene peer', 'Appeltaart'], (s) => ({ titles: [s] }), 'nl');
    expect(searchIndex(ix, 'apel').map((h) => h.item)).toContain('Rode appel');
    expect(searchIndex(ix, 'appels')[0]).toMatchObject({ item: 'Rode appel', how: 'exact' });
    expect(searchIndex(ix, 'appel').map((h) => h.item)).toEqual(['Rode appel', 'Appeltaart']);
    expect(suggestQuery(ix, 'pear')).toBe('peer');
    expect(matchWord('peren', 'peer', 'nl')).toBeGreaterThan(0);
    expect(highlight('Een rode appel.', 'apel', 'nl').filter((p) => p.hit).map((p) => p.text)).toEqual(['appel']);
  });
});

describe('alle lessen zijn te vinden', () => {
  it('heeft elke les van de bibliotheek precies één keer in de zoeklijst', () => {
    for (const [list, c] of [[items, nl], [enItems, en]] as const) {
      const keys = list.filter((i) => i.kind === 'les').map((i) => i.key);
      expect(keys.length).toBe(new Set(keys).size);
      expect(new Set(keys)).toEqual(new Set(libraryBase(c).map((i) => i.slug)));
    }
  });
  it('vindt elke les op zijn eigen titel', () => {
    const mis = libraryBase(nl).filter((l) => !search(items, l.title).some((h) => h.kind === 'les' && h.key === l.slug)).map((l) => l.title);
    expect(mis).toEqual([]);
  }, 60_000);
  it('zet de les met het zoekwoord in de titel bovenaan de lessen', () => {
    /* De titels in de bibliotheek staan in de taal van de site; in Node is dat Engels. */
    for (const [slug, q] of [['app-de-magnetron', ['magnetron', 'microwave']], ['app-inductiekoken', ['inductiekoken', 'induction']], ['app-de-dynamo', ['dynamo', 'dynamo']]] as const) {
      expect(search(items, q[lang === 'en' ? 1 : 0]).find((h) => h.kind === 'les')?.key, slug).toBe(slug);
    }
  });
});

describe('vergevend zoeken in Schakel', () => {
  it('vindt een begrip ondanks een tikfout', () => {
    for (const [q, key] of [['transitor', 'transistor'], ['tranzistor', 'transistor'], ['trnasistor', 'transistor'], ['weerstnd', 'weerstand'], ['condensatro', 'condensator'], ['schakelaar', 'schakelaar']]) {
      expect(top(q)?.key, q).toBe(key);
    }
    expect(top('transitor')!.how).toBe('vergevend');
  });
  it('vindt meervoud, vervoegingen, schrijfwijzen en het begin van een woord', () => {
    expect(top('transistors')?.key).toBe('transistor');
    expect(top('weerstanden')?.key).toBe('weerstand');
    expect(top('stroomdeurtjes')?.key).toBe('transistor');
    expect(top('NOR-poort')?.key).toBe('nor');
    expect(top('norpoort')?.key).toBe('nor');
    expect(top('NOF')?.key).toBe('nor');
    expect(top('weer')).toMatchObject({ key: 'weerstand', how: 'begin' });
    expect(search(items, 'traplamp').some((h) => h.key === 'de-traplamp')).toBe(true);
  });
  it('zet exact boven begin en begin boven vergevend', () => {
    const order = { exact: 0, begin: 1, vergevend: 2 };
    const ix = buildSearchIndex(['lamp', 'lampenkap', 'lamb'], (s) => ({ titles: [s] }), 'nl');
    expect(searchIndex(ix, 'lamp').map((h) => h.item)).toEqual(['lamp', 'lampenkap']);
    const fuzzy = buildSearchIndex(['poort', 'poortwachter', 'boort'], (s) => ({ titles: [s] }), 'nl');
    expect(searchIndex(fuzzy, 'poort').map((h) => h.item)).toEqual(['poort', 'poortwachter']);
    const hits = search(items, 'weerstand');
    expect(hits[0].key).toBe('weerstand');
    /* Binnen dezelfde soort item komt een exacte naam altijd voor een vergevende. */
    for (const kind of ['begrip', 'les'] as const) {
      const list = search(items, 'lamp').filter((h) => h.kind === kind && h.inName);
      for (let i = 1; i < list.length; i++) expect(order[list[i].how] >= order[list[i - 1].how] || list[i].score <= list[i - 1].score).toBe(true);
    }
  });
  it('stelt bij niets gevonden een goed geschreven woord voor', () => {
    expect(search(items, 'traplamp xyzzy')).toEqual([]);
    expect(didYouMean(items, 'traplamp xyzzy')).toBe('traplamp');
    expect(search(items, 'tranzisstorr')).toEqual([]);
    expect(didYouMean(items, 'tranzisstorr')?.toLowerCase()).toBe('transistor');
    expect(didYouMean(items, 'weerstand')).toBeNull();
    expect(didYouMean(items, 'xyzzy')).toBeNull();
  });
  it('werkt ook in het Engels', () => {
    expect(top('transistor', enItems, 'en')?.key).toBe('transistor');
    expect(top('transitsor', enItems, 'en')?.key).toBe('transistor');
    expect(top('resistors', enItems, 'en')?.key).toBe('weerstand');
    expect(top('gatekeepers', enItems, 'en')?.key).toBe('poort');
  });
  it('knipt de tekst rond een woord met een tikfout', () => {
    expect(snippet('Een heel lang verhaal over van alles en nog wat, en dan ergens de traplamp die twee schakelaars heeft en nog veel meer tekst erachter.', 'traplmap', 60)).toContain('traplamp');
  });
  it('is snel genoeg voor een telefoon', () => {
    const fresh = searchItems(nl, theoryModules(), 'nl', libraryBase(nl), KIJK_TERMS);
    let t = performance.now();
    searchIndexOf(fresh, 'nl');
    const build = performance.now() - t;
    const queries = ['transitor', 'weer', 'lamp', 'poorten', 'a', 'condensatro', 'de traplamp', 'xyzzy', 'stroomrem', 'tranzistor'];
    t = performance.now();
    for (let k = 0; k < 5; k++) for (const q of queries) search(fresh, q, 'nl');
    const per = (performance.now() - t) / (queries.length * 5);
    /* Een telefoon is een paar keer trager dan de testmachine: de index één keer, daarna elke letter ruim binnen een beeldje. */
    expect(build).toBeLessThan(400);
    expect(per).toBeLessThan(8);
  });
});
