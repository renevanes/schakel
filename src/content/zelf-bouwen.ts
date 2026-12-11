/**
 * Lessen met een blokje die verwijzen naar de route Eigen chips, waar je dezelfde poort zelf bouwt.
 * Les-slug → de lessen waarin je de poorten uit dat blokje zelf maakt.
 */
export const SELF_BUILD: Readonly<Record<string, readonly string[]>> = {
  'het-geheime-slot': ['het-slot-zonder-chip'],
  'de-traplamp': ['de-traplamp-zonder-chip', 'de-traplamp-uit-vier-nen-poorten'],
  'optellen-met-lampjes': ['het-slot-zonder-chip', 'de-traplamp-zonder-chip', 'de-traplamp-uit-vier-nen-poorten'],
};
