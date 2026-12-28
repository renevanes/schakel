/**
 * De bouwlessen in het Nederlands, helemaal: schakeling, stappen, uitleg, hulp en verdieping.
 * Laden per pad (keuze Rene, 18 dec 2026): dit bestand laadt pas als je een bouwles opent of iets nodig hebt
 * dat in de lessen zelf staat. Start, Lessen en de padpagina's gebruiken de lijst in bouw-index.gen.ts,
 * die scripts/lijsten.mjs bij dev, test en build vanzelf maakt.
 */
import { lessonEstimate } from './lesson-guide.ts';
import { workshop } from './workshop.ts';
import { calculator } from './rekenmachine.ts';
import { computer } from './computer.ts';
import type { Lesson } from './types.ts';
import { LESSEN } from '../lessen/computer/bouw/index.ts';
import { bouwSlug } from '../lessen/bouwles.ts';

let cache: Lesson[] | undefined;
/** Alle bouwlessen, in de volgorde van de site. */
export function bouwNl(): Lesson[] {
  if (cache) return cache;
  /* De geschreven lessen staan elk in een eigen bestand in src/lessen/computer/bouw (lesformaat). */
  const lessons: Lesson[] = LESSEN.map(({ id, nl: l, uitleg: u }) => {
    if (u.steps.length !== l.steps.length) throw new Error('Uitleg klopt niet met de stappen van: ' + l.title);
    const slug = bouwSlug(l.title);
    return { ...l, id, slug, estimate: lessonEstimate(slug), intro: u.intro, steps: l.steps.map((st, k) => ({ ...st, why: u.steps[k][0], without: u.steps[k][1] })) };
  });

  // Keep published lesson addresses stable while inserting the two intermediate builds.
  lessons.splice(lessons.findIndex((l) => l.slug === 'de-rekenmachine'), 0, workshop(18, 0), workshop(19, 0));
  lessons.splice(lessons.findIndex((l) => l.slug === 'de-computer-op-je-scherm') + 1, 0, workshop(20, 0));
  lessons.splice(lessons.findIndex((l) => l.slug === 'rekenen-tot-255') + 1, 0, ...calculator(lessons.find((l) => l.slug === 'rekenen-tot-255')!).nl);
  lessons.splice(lessons.findIndex((l) => l.slug === 'de-rekenmachine-van-255') + 1, 0, ...computer().nl);
  return (cache = lessons);
}
