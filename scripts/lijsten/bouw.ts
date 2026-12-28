/** Maakt src/content/bouw-index.gen.ts: de lijst van alle bouwlessen zonder hun schakeling, stappen en uitleg. Staat niet in git. */
import { bouwNl } from '../../src/content/nl-bouw.ts';
import { bouwEn } from '../../src/content/en-bouw.ts';
import { rekenArtId } from '../../src/item-art.ts';
import type { BouwInfo } from '../../src/content/bouw.ts';

export const FILE = 'src/content/bouw-index.gen.ts';

export function make(): string {
  const nl = bouwNl(), en = bouwEn(nl);
  const list: BouwInfo[] = nl.map((l, i) => {
    const e = en[i];
    if (e.slug !== l.slug) throw new Error('Engelse les in een andere volgorde: ' + l.slug);
    const art = rekenArtId(l);
    return {
      id: l.id, slug: l.slug, chapter: l.chapter, estimate: l.estimate, parts: l.parts, stappen: l.steps.length,
      title: [l.title, e.title], tech: [l.tech, e.tech], goal: [l.goal, e.goal],
      ...(l.play ? { play: l.play } : {}), ...(l.own ? { own: true } : {}), ...(l.tour ? { tour: true } : {}), ...(art ? { art } : {}),
    };
  });
  return '/* Gemaakt door scripts/lijsten.mjs (npm run lijsten). Staat niet in git; niet met de hand aanpassen. */\n' +
    "import type { BouwInfo } from './bouw.ts';\n" +
    'export const BOUW_INDEX: BouwInfo[] = ' + JSON.stringify(list) + ';\n';
}

