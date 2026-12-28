import { expect, test } from 'vitest';
import { RULE_OR_LEARNED } from '../src/ai-core.ts';
import { AI_LESSEN, AI_TECH_LESSEN } from '../src/lessen/ai/index.ts';
import { vaktermenEn } from '../src/content/en-vaktermen.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { PAD_PROGRAMMA } from '../src/content/pad-programma.ts';
import { VAKTERMEN } from '../src/content/vaktermen.ts';
import { KIJK, PATHS, codeSet, pathLessons } from '../src/paths.ts';

/**
 * Elk pad is te volgen zonder zelfgebouwde computer (Rene, 15 dec 2026). Buiten Computer bouwen verwijst geen tekst naar
 * "jouw computer van Schakel" of naar wat je in de computerlessen bouwde, en geen les toont Dit bouwde je al.
 * De begrippenlijst is overal te zien, dus die doet dat ook niet.
 */
const EIGEN: RegExp[] = [
  /\bjouw computer\b/i, /\bcomputer van Schakel\b/i, /\bSchakel[- ]?computer\b/i, /\bcomputerlessen\b/i,
  /\bje eigen computer\b/i, /\bdie je (met chips )?bouwde\b/i,
  /* "je computer" en "your computer" mogen wel: dat is vaak gewoon je laptop (de Pico schrijft naar je computer). */
  /\byour computer of Schakel\b/i, /\byour Schakel computer\b/i, /\bcomputer lessons\b/i, /\byou built with chips\b/i,
];

const fout = (where: string, text: string): string[] =>
  EIGEN.filter((r) => r.test(text)).map((r) => where + ': ' + r.source);

test('paden buiten Computer bouwen noemen geen eigen computer', () => {
  const bad: string[] = [];
  for (const p of PATHS.filter((x) => x.key !== 'computer')) {
    for (const k of KIJK.filter((k) => p.chapters.includes(k.id))) for (const L of k.lessons) {
      bad.push(...fout(p.key + '/' + L.slug, JSON.stringify(L)));
      if (L.built) bad.push(p.key + '/' + L.slug + ': Dit bouwde je al');
    }
    if (p.code) for (const L of codeSet(p.key).lessons) bad.push(...fout(p.key + '/' + L.slug, JSON.stringify(L)));
    for (const c of [nl, en]) for (const L of pathLessons(c, p)) bad.push(...fout(p.key + '/' + L.slug, JSON.stringify(L)));
    if (PAD_PROGRAMMA[p.key]) bad.push(...fout(p.key + '/padpagina', JSON.stringify(PAD_PROGRAMMA[p.key])));
  }
  bad.push(...fout('AI-lessen', JSON.stringify([...AI_LESSEN, ...AI_TECH_LESSEN])), ...fout('Regels of geleerd', JSON.stringify(RULE_OR_LEARNED)));
  expect(bad).toEqual([]);
});

test('de begrippenlijst noemt geen eigen computer', () => {
  const bad: string[] = [];
  for (const [k, v] of Object.entries(VAKTERMEN)) if (EIGEN.some((r) => r.test(v.nl.join(' ')))) bad.push(k);
  for (const [k, v] of Object.entries(vaktermenEn)) if (EIGEN.some((r) => r.test(v.join(' ')))) bad.push(k + ' (en)');
  expect(bad).toEqual([]);
});
