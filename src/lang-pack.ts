/**
 * Het Engelse taalpakket zodra het geladen is. start.ts vult het vóór de rest van de site start,
 * de tests vullen het in tests/setup.ts. Zo blijft de Engelse tekst uit het hoofdbestand.
 */
export type EnPack = typeof import('./content/en-pack.ts');
export const pack: Partial<EnPack> = {};
export function fillPack(p: EnPack): void { Object.assign(pack, p); }
