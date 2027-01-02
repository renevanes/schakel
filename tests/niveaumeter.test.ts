/**
 * Bewaakt dat Technisch niet lichter wordt dan Gewone woorden (niveaumeter.ts, maandronde januari 2027).
 * De ondergrens is ruim: de meter kijkt naar de vorm (zinnen, lange woorden, begrippen, getallen) en niet naar de inhoud.
 * Met METER=1 schrijft hij de veertig lessen met het kleinste verschil naar build/niveaumeter.txt.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { KIJK_LOAD } from '../src/content/kijk-index.ts';
import type { PcLesson } from '../src/content/pc-lessen.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { termMatcher } from '../src/begrippen-core.ts';
import { meetLes, type Maat } from './niveaumeter.ts';

const ONDERGRENS = -3;

it('maakt Technisch in geen enkele les lichter dan Gewone woorden', async () => {
  const lessen: PcLesson[] = [];
  for (const mod of Object.keys(KIJK_LOAD)) lessen.push(...await KIJK_LOAD[mod]());
  const teLicht: string[] = [];
  for (const taal of [0, 1] as const) {
    const { re } = termMatcher((taal ? en : nl).glossary, taal ? 'en' : 'nl');
    const alle = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
    const vak = (s: string): Set<string> => new Set((s.match(alle) ?? []).map((x) => x.toLowerCase()));
    const maten = lessen.map((l) => meetLes(l, taal, vak)).sort((a, b) => a.verschil - b.verschil);
    teLicht.push(...maten.filter((m) => m.verschil < ONDERGRENS).map((m) => m.slug + (taal ? ' (en) ' : ' ') + m.verschil.toFixed(1)));
    if (process.env.METER && !taal) {
      const rij = (m: Maat): string => [m.zin, m.lang, m.vak, m.getal, m.zwaarte].map((x) => x.toFixed(1)).join('/');
      mkdirSync('build', { recursive: true });
      writeFileSync('build/niveaumeter.txt', 'les, verschil, en per niveau: woorden per zin/lange woorden/begrippen/getallen/zwaarte\n'
        + maten.slice(0, 40).map((m) => [m.slug.padEnd(46), m.verschil.toFixed(1).padStart(5), rij(m.gewoon), rij(m.bouwer), rij(m.maker)].join('  ')).join('\n') + '\n');
    }
  }
  expect(teLicht).toEqual([]);
});
