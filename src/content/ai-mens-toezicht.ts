/**
 * Waarom een mens het laatste woord houdt: een kijkles in het AI-pad, deel Verantwoord gebruiken en zelf maken
 * (plan Schakel voor ondernemingen, stap 6). Ook in de route AI op het werk. Het proefje staat in ai.ts. Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';

/** Het proefje: mag een AI dit alleen doen (yes), of hoort een mens te beslissen? */
export const TOEZICHT_TAKEN: { what: Words; yes: boolean }[] = [
  { what: ['Een lange mail samenvatten, zodat je hem sneller leest.', 'Summarising a long email, so you read it faster.'], yes: true },
  { what: ['Beslissen wie een uitkering krijgt.', 'Deciding who gets benefits.'], yes: false },
  { what: ['Spelfouten aanwijzen in een brief die je zelf nog naleest.', 'Pointing out spelling mistakes in a letter you will read again yourself.'], yes: true },
  { what: ['Iemand afwijzen die solliciteert naar een baan.', 'Turning down someone who applies for a job.'], yes: false },
  { what: ['Geld overmaken naar een rekening die je nog niet kent.', 'Transferring money to an account you do not know yet.'], yes: false },
  { what: ['Tien namen bedenken voor een nieuwe club.', 'Coming up with ten names for a new club.'], yes: true },
];

