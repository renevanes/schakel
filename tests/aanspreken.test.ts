import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { en } from '../src/content/en.ts';
import { nl } from '../src/content/nl.ts';

/**
 * Schakel is voor iedereen die wil leren, vanaf 8 jaar (AGENTS.md). Een tekst spreekt de lezer daarom nooit aan
 * als ouder van een kind ("Laat je kind…", "Voor ouders en begeleiders", "your child"), en een tip voor wie meekijkt
 * werkt voor elke begeleider of meelezer: "Vraag…", "Laat iemand…", "Samen…".
 * Toegestaan: een veiligheidswaarschuwing over (heel) jonge of kleine kinderen, en de wettelijke toestemming van een
 * ouder of verzorger bij een account onder de 16.
 */
const FOUT: RegExp[] = [
  /\b(je|jouw|uw|jullie) kind(eren)?\b/i, /\blaat (het|een) kind\b/i, /\bhet kind\b/i,
  /\bouders?\s+(en|of)\s+(begeleiders?|leraren)\b/i, /\bvoor (de )?ouders?\b/i,
  /\byour (child|children|kids?|son|daughter)\b/i, /\bparents?\s+(and|or)\s+(guides?|supervisors?|teachers?)\b/i,
  /\bfor (the )?parents?\b/i, /\bgrown-ups?\b/i,
  /\bkinderen\b/i, /\bchildren\b/i, /\bkids\b/i,
];
const VEILIG = /\b(heel |zeer )?(jonge|kleine) kinderen\b|\b(very )?(young|small) children\b/gi;
/* Nepberichten waarin een oplichter zich voordoet als je kind: daar hoort het woord bij de uitleg. */
const NEP = /met je zoon|your son|je kind is in nood|your child is in trouble|echt je kind is|really your child/gi;

const wrong = (text: string): RegExp | undefined => FOUT.find((r) => r.test(text.replace(VEILIG, '').replace(NEP, '')));

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = join(dir, d.name);
    if (d.isDirectory()) return sources(p);
    return /\.(ts|html)$/.test(d.name) && !/^admin/.test(d.name) ? [p] : [];
  });
}
const blank = (m: string): string => m.replace(/[^\n]/g, ' ');
const noComments = (s: string): string => s.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/<!--[\s\S]*?-->/g, blank).replace(/(^|[\s;,{}()])\/\/.*$/gm, '$1');
/** Alleen tekst tussen aanhalingstekens telt: variabelen als kids of node.children zijn geen tekst voor de lezer. */
const STRING = /'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g;

test('tips voor wie meekijkt spreken geen ouder van een kind aan', () => {
  const bad: string[] = [];
  for (const [lang, c] of [['nl', nl], ['en', en]] as const)
    for (const L of c.lessons) if (wrong(L.coach) || /\b(kind|child|kid)\b/i.test(L.coach)) bad.push(lang + ' ' + L.slug + ': ' + L.coach);
  expect(bad).toEqual([]);
});

test('geen tekst op de site spreekt de lezer aan als ouder of als kind', () => {
  const bad: string[] = [];
  for (const file of [...sources('src'), 'index.html']) {
    const text = noComments(readFileSync(file, 'utf8'));
    const parts = file.endsWith('.html') ? text.split('\n').map((line, i) => ({ line: i + 1, s: line })) :
      [...text.matchAll(STRING)].map((m) => ({ line: text.slice(0, m.index).split('\n').length, s: m[0] }));
    for (const p of parts) {
      const r = wrong(p.s);
      if (r) bad.push(file + ':' + p.line + ' ' + r + ' → ' + p.s.slice(0, 160));
    }
  }
  expect(bad).toEqual([]);
});
