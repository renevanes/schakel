import { describe, expect, it } from 'vitest';
import { KIJK_DATA } from '../src/content/kijk-index.gen';
import { KIJK_LOAD } from '../src/content/kijk-index';
import { kaartTekst } from '../src/kaart-tekst';
import { alineas } from '../src/leesbaar';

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
 * Genoeg tekst per scherm (wens Rene, 23 dec 2026): de gewone tekst van een kaart is hier minstens zo lang.
 * De paden komen er één voor één bij; nieuwe lessen houden zich er meteen aan.
 */
const MIN_UITGEBREID = { nl: 340, en: 300 };
const UITGEBREID = /^(wis|ruimte|pcb|energie|data|maak|prog|app|bev|net|diep|geschiedenis|idee|pc|reken|toekomst|vak|ai-os|verhaal-(wiskunde|ruimtevaart|samenstellen|energie|netwerk|sensoren|robots|programmeren|pico|esp32|apparaten|beveiliging|van|wat))-/;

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
  it('geeft elk scherm genoeg tekst in de paden die al uitgebreid zijn', async () => {
    const kort: string[] = [];
    for (const load of Object.values(KIJK_LOAD)) for (const l of await load()) if (UITGEBREID.test(l.slug)) l.cards.forEach((c, i) => {
      for (const [taal, p] of [['nl', c.p[0]], ['en', c.p[1]]] as const) if (p.length < MIN_UITGEBREID[taal]) kort.push(l.slug + ':' + i + ' ' + taal + ' ' + p.length);
    });
    expect([...new Set(kort)]).toEqual([]);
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
});
