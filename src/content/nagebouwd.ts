/**
 * Lessen die echt met onderdelen zijn nagebouwd, met de datum en een bijnaam van wie het deed.
 * Zet een les hier pas in als hij op een echt prikbord (of echt bordje) helemaal werkte, met de bouwtest (#bouwtest).
 * Een les die hier niet staat, zegt in de bouwfase eerlijk dat hij alleen op het scherm is nagerekend.
 * tests/nagebouwd.test.ts kijkt of elke slug bestaat en de datum klopt.
 */
export interface Rebuilt { date: string; by: string }

export const REBUILT: Record<string, Rebuilt> = {};

export const rebuilt = (slug: string): Rebuilt | undefined => REBUILT[slug];
