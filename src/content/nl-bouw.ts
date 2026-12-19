/**
 * De bouwlessen in het Nederlands, helemaal: schakeling, stappen, uitleg, hulp en verdieping.
 * Laden per pad (keuze Rene, 18 dec 2026): dit bestand laadt pas als je een bouwles opent of iets nodig hebt
 * dat in de lessen zelf staat. Start, Lessen en de padpagina's gebruiken de lijst in bouw-index.gen.ts.
 * Maak die opnieuw na een wijziging in een bouwles: SCHRIJF=1 npx vitest run tests/bouw-index.test.ts
 */
import { lessonEstimate } from './lesson-guide';
import { workshop } from './workshop';
import { calculator } from './rekenmachine';
import { computer } from './computer';
import type { Lesson } from './types';
import { LESSEN } from '../lessen/computer/bouw';
import { bouwSlug } from '../lessen/bouwles';

let cache: Lesson[] | undefined;
/** Alle bouwlessen, in de volgorde van de site. */
export function bouwNl(): Lesson[] {
  if (cache) return cache;
  /* De geschreven lessen staan elk in een eigen bestand in src/lessen/computer/bouw (lesformaat). */
  const raw = LESSEN.map((l) => l.nl);
  const uitleg = Object.fromEntries(LESSEN.map((l) => [l.nl.title, l.uitleg]));

  /**
   * De lessen zijn genummerd in de volgorde van raw. Lessen die later zijn toegevoegd krijgen een eigen
   * nummer, zodat de adressen (#les-N) van bestaande lessen gelijk blijven.
   */
  const NEW_IDS: Record<string, number> = { 'cijfers-op-een-schermpje': 21, 'de-teller': 22, 'de-computer-op-je-scherm': 23, 'de-omkeerder': 24, 'het-rustlampje': 25, 'het-slot-zonder-chip': 26, 'rekenen-tot-255': 27, 'het-lekkende-emmertje': 40, 'het-neuron': 44, 'het-neuron-met-stroomremmen': 63, 'de-bel-voor-en-achter': 45, 'de-traplamp-zonder-chip': 46, 'de-traplamp-uit-vier-nen-poorten': 47, 'optellen-zonder-chip': 48, 'onthouden-zonder-chip': 49, 'het-geheugenvakje-zonder-chip': 50, 'een-geheugen-met-twee-plekken': 51, 'de-teller-zonder-chip': 52, 'op-en-af-tellen-zonder-chip': 53, 'de-stappenteller-zonder-chip': 54, 'de-kiezer-zonder-chip': 55, 'de-vertaler-zonder-chip': 56, 'de-toetsenchip-zonder-chip': 57, 'het-cijferblokje-zonder-chip': 58, 'het-poortje-zonder-chip': 59, 'de-volle-opteller-zonder-chip': 61, 'de-tikker-zonder-555': 62, 'het-berichtje-over-de-draad': 60, 'meten-en-fouten-zoeken': 65, 'de-toonzoemer': 66 };
  let counted = 0;
  const lessons: Lesson[] = raw.map((l) => {
    const u = uitleg[l.title];
    if (!u || u.steps.length !== l.steps.length) throw new Error('Uitleg ontbreekt of klopt niet voor: ' + l.title);
    const slug = bouwSlug(l.title);
    const id = NEW_IDS[slug] ?? ++counted;
    return { ...l, id, slug, estimate: lessonEstimate(slug), intro: u.intro, steps: l.steps.map((st, k) => ({ ...st, why: u.steps[k][0], without: u.steps[k][1] })) };
  });

  // Keep published lesson addresses stable while inserting the two intermediate builds.
  lessons.splice(lessons.findIndex((l) => l.slug === 'de-rekenmachine'), 0, workshop(18, 0), workshop(19, 0));
  lessons.splice(lessons.findIndex((l) => l.slug === 'de-computer-op-je-scherm') + 1, 0, workshop(20, 0));
  lessons.splice(lessons.findIndex((l) => l.slug === 'rekenen-tot-255') + 1, 0, ...calculator(lessons.find((l) => l.slug === 'rekenen-tot-255')!).nl);
  lessons.splice(lessons.findIndex((l) => l.slug === 'de-rekenmachine-van-255') + 1, 0, ...computer().nl);
  return (cache = lessons);
}
