import { describe, expect, it } from 'vitest';
import { KIJK_DATA } from '../src/content/kijk-index.gen.ts';
import { KIJK_LOAD } from '../src/content/kijk-index.ts';
import { THEORIE_DELEN } from '../src/lessen/computer/theorie/index.ts';
import { kaartTekst } from '../src/kaart-tekst.ts';
import { alineas } from '../src/leesbaar.ts';

/*
 * Meer uitleg vóór de vragen (wens Rene, 18 dec 2026): elke kijkles heeft minstens vijf uitlegschermen,
 * en geen uitlegkaart is een kaal zinnetje. Extra kaarten staan in src/content/meer-uitleg/,
 * achter de kaarten die de les al had.
 */
const MIN = 5;
/** Engels is van zichzelf wat korter dan Nederlands. */
const MIN_TEKENS = { nl: 150, en: 130 };
/**
 * Ook leesbaar op een telefoon (wens Rene, 20 dec 2026): meer uitleg komt in meer kaarten, niet in één lange lap.
 * Een kaart is in elk niveau hooguit zoveel tekens, zodat hij met zijn tekening op een klein scherm te overzien blijft.
 */
const MAX_TEKENS = 600;
/** Een aanvulling voor een niveau staat onder de gewone tekst (kaart-tekst.ts): samen hooguit zoveel tekens. */
const MAX_SAMEN = 900;
/**
 * Genoeg tekst per scherm (wens Rene, 23 dec 2026): de gewone tekst van een kaart is minstens zo lang.
 * Dat geldt voor alle paden, ook voor nieuwe lessen.
 */
const MIN_UITGEBREID = { nl: 340, en: 300 };
/** Een theoriekaart heeft vaak een proefje onder de tekst; daar mag de tekst iets korter zijn. */
const MIN_THEORIE = { nl: 240, en: 230 };
/**
 * Een hoger niveau heeft nooit minder tekst dan Gewone woorden (wens Rene, 24 dec 2026): de niveautekst is een aanvulling
 * eronder, van een paar zinnen, en samen zijn ze minstens zo lang.
 */
const MIN_NIVEAU = { nl: 480, en: 440 }, MIN_AANVULLING = { nl: 105, en: 95 };

describe('uitleg vóór de vragen', () => {
  const lessons = KIJK_DATA.flatMap((c) => c.lessons);
  it('geeft elke kijkles minstens vijf uitlegschermen', () => {
    expect(lessons.length).toBeGreaterThan(400);
    expect(lessons.filter((l) => l.n[0] < MIN).map((l) => l.slug + ': ' + l.n[0])).toEqual([]);
  });
  it('geeft elke uitlegkaart minstens een paar zinnen tekst, in het Nederlands en het Engels', async () => {
    const kort: string[] = [];
    for (const load of Object.values(KIJK_LOAD)) for (const l of await load()) l.cards.forEach((c, i) => {
      for (const [taal, p] of [['nl', c.p[0]], ['en', c.p[1]]] as const) if (p.length < MIN_TEKENS[taal]) kort.push(l.slug + ':' + i + ' ' + taal + ' ' + p.length);
    });
    expect([...new Set(kort)]).toEqual([]);
  });
  it('houdt elke uitlegkaart kort genoeg voor een klein scherm, in elk niveau', async () => {
    const lang: string[] = [];
    for (const load of Object.values(KIJK_LOAD)) for (const l of await load()) l.cards.forEach((c, i) => {
      for (const p of [c.p, c.levels?.bouwer, c.levels?.maker]) for (const s of p ?? []) if (s.length > MAX_TEKENS) lang.push(l.slug + ':' + i + ' ' + s.length);
    });
    expect([...new Set(lang)]).toEqual([]);
  });
  it('geeft elk scherm genoeg tekst, in elk pad', async () => {
    const kort: string[] = [];
    for (const load of Object.values(KIJK_LOAD)) for (const l of await load()) l.cards.forEach((c, i) => {
      for (const [taal, p] of [['nl', c.p[0]], ['en', c.p[1]]] as const) if (p.length < MIN_UITGEBREID[taal]) kort.push(l.slug + ':' + i + ' ' + taal + ' ' + p.length);
    });
    expect([...new Set(kort)]).toEqual([]);
  });
  it('geeft ook elke theoriekaart genoeg tekst', () => {
    const kort: string[] = [];
    for (const d of THEORIE_DELEN) for (const m of d.modules) [...m.kaarten, ...m.voorbeelden].forEach((k, i) => {
      for (const [taal, p] of [['nl', k.tekst[0]], ['en', k.tekst[1]]] as const) if (p.length < MIN_THEORIE[taal]) kort.push(m.slug + ':' + i + ' ' + taal + ' ' + p.length);
    });
    expect(kort).toEqual([]);
  });
  it('toont bij een hoger niveau eerst de gewone tekst en dan de aanvulling, samen niet te lang', async () => {
    const lang: string[] = [];
    let samen = 0;
    for (const load of Object.values(KIJK_LOAD)) for (const l of await load()) l.cards.forEach((c, i) => {
      for (const n of ['bouwer', 'maker'] as const) for (const k of [0, 1] as const) {
        const s = kaartTekst(c, n)[k];
        if (s.length > MAX_SAMEN) lang.push(l.slug + ':' + i + ' ' + n + ' ' + s.length);
        if (!c.erbij?.includes(n)) { expect(s).toBe(c.levels?.[n]?.[k]); continue; }
        samen++;
        expect(s).toBe(c.p[k] + '\n' + c.levels![n]![k]);
        expect(alineas(s).length).toBeGreaterThan(1);
      }
    });
    expect(samen).toBeGreaterThan(1000);
    expect([...new Set(lang)]).toEqual([]);
  });
  it('geeft ook Met vakwoorden en Technisch genoeg tekst, als aanvulling op de gewone uitleg', async () => {
    const kort: string[] = [];
    for (const load of Object.values(KIJK_LOAD)) for (const l of await load()) l.cards.forEach((c, i) => {
      for (const n of ['bouwer', 'maker'] as const) for (const [k, taal] of [[0, 'nl'], [1, 'en']] as const) {
        const extra = c.levels?.[n]?.[k], plek = l.slug + ':' + i + ' ' + n + ' ' + taal + ' ';
        if (!extra) continue;
        if (!c.erbij?.includes(n)) kort.push(plek + 'vervangt de gewone tekst');
        if (extra.length < MIN_AANVULLING[taal]) kort.push(plek + 'aanvulling ' + extra.length);
        const samen = kaartTekst(c, n)[k].length;
        if (samen < MIN_NIVEAU[taal]) kort.push(plek + 'samen ' + samen);
      }
    });
    expect([...new Set(kort)]).toEqual([]);
  });
});
