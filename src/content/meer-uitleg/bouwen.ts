/**
 * Meer uitleg vóór de vragen (wens Rene, 18 dec 2026): extra kaarten voor de kijklessen rond Computer bouwen:
 * Rekenen met lampjes, Nog dieper, Het verhaal, Van jouw computer naar je laptop, Pc samenstellen en Hoe software werkt.
 * Ze komen achter de kaarten die de les al had; de tekeningen staan in src/lesson-art-meer.ts.
 */
import type { PcCard, Words } from '../pc-lessen';

const c = (h: Words, p: Words, bouwer: Words, maker: Words): PcCard => ({ h, p, levels: { bouwer, maker } });

export const MEER_BOUWEN: Record<string, PcCard[]> = {
  /* ---------- Rekenen met lampjes ---------- */
  /* ---------- Het verhaal ---------- */
  /* ---------- Van jouw computer naar je laptop ---------- */
  /* ---------- Hoe software werkt ---------- */
  'prog-code-van-anderen': [
    c(['Een voorbeeld: elf regels die alles stilzetten', 'An example: eleven lines that stopped everything'],
      ['In 2016 haalde een programmeur een klein stukje code van elf regels offline, dat spaties aan het begin van een tekst zet. Duizenden andere bouwstenen gebruikten het, en daardoor ook duizenden websites en apps. Een paar uur lang konden die niet meer gebouwd worden. Zo’n klein stukje bleek een steunpilaar onder een groot deel van het web.', 'In 2016 a programmer took a small piece of code of eleven lines offline, which puts spaces at the start of a text. Thousands of other building blocks used it, and through them thousands of websites and apps. For a few hours they could no longer be built. Such a small piece turned out to be a pillar under a large part of the web.'],
      ['Bouwstenen die een bouwsteen zelf weer nodig heeft, heten afhankelijkheden. Een app met tien bouwstenen kan zo indirect honderden andere gebruiken, zonder dat de makers ze allemaal kennen.', 'Building blocks that a building block itself needs are called dependencies. An app with ten building blocks can indirectly use hundreds of others like that, without its makers knowing them all.'],
      ['Sindsdien mag een pakket niet zomaar meer verwijderd worden als anderen ervan afhangen. Een vergrendelbestand legt elke versie vast, zodat je bij elke keer bouwen precies dezelfde code krijgt.', 'Since then a package may no longer simply be removed when others depend on it. A lock file records every version, so you get exactly the same code every time you build.']),
  ],
  /* ---------- Nog dieper ---------- */
};
