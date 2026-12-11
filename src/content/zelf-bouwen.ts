/**
 * Lessen met een blokje en hun versie van binnen, in de route Eigen chips.
 * SELF_BUILD: les-slug → de lessen waarin je de poorten uit dat blokje zelf maakt (kaart bij Verder).
 * INSIDE: les met blokje → de les die hetzelfde bouwt uit losse stroomdeurtjes. Op het voorblad kies je tussen die twee,
 * en wie de ene les afmaakt, heeft de andere ook gedaan.
 */
export const SELF_BUILD: Readonly<Record<string, readonly string[]>> = {
  'het-geheime-slot': ['het-slot-zonder-chip'],
  'de-traplamp': ['de-traplamp-zonder-chip', 'de-traplamp-uit-vier-nen-poorten'],
  'optellen-met-lampjes': ['optellen-zonder-chip', 'de-traplamp-zonder-chip', 'de-traplamp-uit-vier-nen-poorten'],
  'het-lampje-dat-onthoudt': ['onthouden-zonder-chip'],
  'het-geheugenvakje': ['het-geheugenvakje-zonder-chip'],
  'de-teller': ['de-teller-zonder-chip'],
  'plus-en-min': ['op-en-af-tellen-zonder-chip'],
  'eerste-programma': ['de-stappenteller-zonder-chip'],
  'de-computer-op-je-scherm': ['de-kiezer-zonder-chip'],
  'de-vertaler': ['de-vertaler-zonder-chip'],
  'het-toetsenbord': ['de-toetsenchip-zonder-chip'],
  'cijfers-op-een-schermpje': ['het-cijferblokje-zonder-chip'],
  'halen-en-doen': ['het-poortje-zonder-chip'],
  'drie-ingangen': ['de-volle-opteller-zonder-chip'],
  'de-tikker': ['de-tikker-zonder-555'],
};

export const INSIDE: Readonly<Record<string, string>> = {
  'het-geheime-slot': 'het-slot-zonder-chip',
  'de-traplamp': 'de-traplamp-zonder-chip',
  'optellen-met-lampjes': 'optellen-zonder-chip',
  'het-lampje-dat-onthoudt': 'onthouden-zonder-chip',
  'het-geheugenvakje': 'het-geheugenvakje-zonder-chip',
};

/** De andere versie van een les: met blokje of van binnen. */
export function twinOf(slug: string): { slug: string; inside: boolean } | undefined {
  if (INSIDE[slug]) return { slug: INSIDE[slug], inside: true };
  const chip = Object.keys(INSIDE).find((k) => INSIDE[k] === slug);
  return chip ? { slug: chip, inside: false } : undefined;
}
