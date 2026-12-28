/**
 * Beeldstijl: de plaatjes groeien mee met het niveau (keuze Rene, 21 dec 2026).
 * Gewone woorden tekent Speels, Met vakwoorden Helder, Technisch Schema. Het onderwerp en de opbouw blijven gelijk,
 * alleen de toon wordt zakelijker. Wie nog geen niveau koos, ziet Helder: Speels komt pas als je zelf Gewone woorden kiest.
 * Op de pagina staat de stijl als data-beeld op <html>, zodat de lestekeningen via CSS meegaan (beeld.css).
 * De regels per stijl staan in docs/ontwerpregels.md.
 */
import type { Level } from './levels.ts';

export type Beeld = 'speels' | 'helder' | 'schema';
export const BEELDEN: readonly Beeld[] = ['speels', 'helder', 'schema'];

/** De beeldstijl bij een niveau. Geen niveau gekozen: Helder. */
export const beeldVan = (level: Level | undefined): Beeld => (level === 'ontdekker' ? 'speels' : level === 'maker' ? 'schema' : 'helder');

let nu: Beeld = 'helder';
/** De beeldstijl waarin Schakel nu tekent. */
export const huidigBeeld = (): Beeld => nu;
/** Zet de beeldstijl voor alles wat hierna getekend wordt, en op de pagina voor de lestekeningen. */
export function zetBeeld(b: Beeld): void {
  nu = b;
  if (typeof document !== 'undefined') document.documentElement.dataset.beeld = b;
}
