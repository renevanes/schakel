/**
 * Laden per pad (keuze Rene, 17 dec 2026): de kijklessen zelf, de kernpunten en de denkpuzzels horen niet bij de
 * eerste keer openen. Deze test volgt alle gewone imports vanaf src/main.ts (geen import() en geen import type)
 * en keurt het af als een van die bestanden er toch in komt. Gebruik in plaats daarvan kijk-index.gen.ts of loadKijk.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, statSync } from 'fs';
import { dirname, resolve, basename } from 'path';

const LATER = ['pc-lessen', 'ai-programmeren-lessen', 'programmeertalen-lessen', 'ai-lessen', 'ai-stap-lessen', 'ai-vak-lessen', 'ai-schaal-lessen', 'ai-verdieping', 'pcbouw-lessen', 'netwerk-lessen', 'internet-lessen', 'beveiliging-lessen',
  'beveiliging-vak-lessen', 'netwerk-vak-lessen', 'netwerk-draadloos-lessen', 'altijd-aan-lessen', 'apparaten-lessen', 'voeding-lessen', 'reken-lessen', 'verhaal-lessen', 'diep-lessen', 'vak-lessen', 'geschiedenis-lessen',
  'geschiedenis-wereld', 'toekomst-lessen', 'ideeen-lessen', 'software-lessen', 'pad-verhaal', 'pad-verhaal-apparaten', 'pad-verhaal-beveiliging', 'pad-verhaal-ruimtevaart', 'pad-verhaal-energie', 'pad-verhaal-wiskunde', 'energie-lessen', 'wiskunde-lessen', 'ruimtevaart-lessen', 'ruimtevaart-kernpunten', 'kijk-verdieping', 'kernpunten', 'denkpuzzels', 'denkpuzzels-ai-paden',
  /* Tekeningen later laden (17 dec 2026): de tekeningen van de kijklessen komen pas als een overzicht of les ze nodig heeft. */
  'lesson-art', 'lesson-art-stap', 'lesson-art-verdieping', 'lesson-art-vak', 'lesson-art-ai-vak', 'lesson-art-pad-verhaal', 'lesson-art-geschiedenis',
  'lesson-art-apparaten', 'lesson-art-beveiliging', 'lesson-art-ruimtevaart', 'lesson-art-ideeen', 'lesson-art-software', 'lesson-art-programmeren', 'lesson-art-data-vertrouwen', 'lesson-art-keten', 'lesson-art-draadloos', 'lesson-art-energie-vak', 'lesson-art-energie', 'lesson-art-wiskunde', 'lesson-art-ai-schaal', 'lesson-art-ai-diep',
  'data-lessen', 'vertrouwen-lessen', 'keten-lessen',
  /* Bouwlessen later laden (18 dec 2026): de bouwlessen zelf en hun uitleg; vooraf staat alleen bouw-index.gen.ts. */
  'nl-bouw', 'en-bouw', 'workshop', 'rekenmachine', 'computer', 'computer-uitleg',
  /* Lesvragen later laden (18 dec 2026): de extra vragen komen via loadVragen() in vragen-laden.ts. */
  'lesson-questions', 'lesson-questions-extra',
  /* Theorie later laden (18 dec 2026): de uitleg per les, de theoriekaarten, de oefeningen en de begrippen per kijkles komen via loadLes() in les-laden.ts. */
  'theory', 'theorie', 'theorie-verdieping', 'theory-art-verdieping', 'lesson-theory', 'course-beginner', 'exercises', 'kijk-begrippen.gen', 'verder.gen', 'en-niveaus',
  /* Bronnen (22 dec 2026) laden pas op hun eigen schermen, via src/bronnen.ts. */
  'bronnen'];
/* Kijklessen die per deel in een eigen map staan. */
const LATER_MAPPEN = ['src/content/apparaten/', 'src/content/ai-stap/', 'src/content/beveiliging/', 'src/content/ai-diep/', 'src/lessen/'];
/* De codelessen laadden altijd al bij het openen (paths.ts kent hun hoofdstukken en lessen); in het lesformaat blijft dat zo. */
const NU_AL = ['src/lessen/codeles.ts', 'src/lessen/maken/code-'];

function staticGraph(start: string): Map<string, string | null> {
  const parent = new Map<string, string | null>([[resolve(start), null]]), queue = [resolve(start)];
  const find = (from: string, spec: string): string | null => {
    if (!spec.startsWith('.')) return null;
    const p = resolve(dirname(from), spec);
    return [p, p + '.ts'].find((c) => existsSync(c) && statSync(c).isFile()) ?? null;
  };
  while (queue.length) {
    const file = queue.shift()!, code = readFileSync(file, 'utf8');
    for (const m of code.matchAll(/^\s*import\s+(?!type\b)([^;'"]*?)\s+from\s+['"]([^'"]+)['"]|^\s*export\s+(?!type\b)[^;\n]*?from\s+['"]([^'"]+)['"]|^\s*import\s+['"]([^'"]+)['"]/gm)) {
      /* Alleen typen ({ type A, type B }) laden niets. */
      const names = m[1]?.trim();
      if (names?.startsWith('{') && names.endsWith('}') && names.slice(1, -1).split(',').map((x) => x.trim()).filter(Boolean).every((x) => x.startsWith('type '))) continue;
      const next = find(file, m[2] ?? m[3] ?? m[4]);
      if (next && !parent.has(next)) { parent.set(next, file); queue.push(next); }
    }
  }
  return parent;
}

describe('laden per pad', () => {
  it('de eerste keer openen laadt geen lessen, kernpunten of denkpuzzels', () => {
    const graph = staticGraph('src/main.ts'), wrong: string[] = [];
    for (const [file] of graph) {
      const name = basename(file, '.ts');
      if (!LATER.includes(name) && !LATER_MAPPEN.some((m) => file.includes('/' + m))) continue;
      if (NU_AL.some((m) => file.includes('/' + m))) continue;
      const chain: string[] = [];
      for (let f: string | null | undefined = file; f; f = graph.get(f)) chain.unshift(basename(f));
      wrong.push(chain.join(' → '));
    }
    expect(wrong).toEqual([]);
  });
});
