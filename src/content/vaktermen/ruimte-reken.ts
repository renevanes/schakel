/**
 * Vaktermen uit Ruimtevaart, Verdieping Ruimtevaart uitgerekend (plan verdieping, 18 dec 2026).
 * VAKTERMEN in ../vaktermen.ts neemt de Nederlandse op, vaktermenEn in ../en-vaktermen.ts de Engelse.
 */
import type { Vakterm, VaktermText } from '../vaktermen.ts';

export const RUIMTE_REKEN_VAKTERMEN: Record<string, Vakterm> = {
  overstapbaan: { nl: ['Overstapbaan', 'halve ellips tussen twee banen', 'De zuinigste weg van de ene baan naar de andere: een halve ellips die de binnenste baan en de buitenste baan net raakt.', 'Beschreven door Walter Hohmann in 1925. Je hebt twee motorstoten nodig: één om de ellips in te gaan en één om aan het eind rond te maken. Naar Mars duurt zo’n halve ellips ruim acht maanden.'], w: { nl: ['overstapbaan', 'overstapbanen'], en: ['transfer orbit', 'transfer orbits'] } },
  lanceervenster: { nl: ['Lanceervenster', 'de weken waarin je kunt vertrekken', 'De korte tijd waarin de planeten zo staan dat een sonde met een zuinige baan op tijd bij zijn doel aankomt.', 'Naar Mars komt het venster eens in de 26 maanden terug, omdat de aarde Mars zo vaak een ronde inhaalt. Het blijft een paar weken open.'], w: { nl: ['lanceervenster', 'lanceervensters'], en: ['launch window', 'launch windows'] } },
};

export const RUIMTE_REKEN_VAKTERMEN_EN: Record<string, VaktermText> = {
  overstapbaan: ['Transfer orbit', 'half ellipse between two orbits', 'The most economical way from one orbit to another: half an ellipse that just touches the inner orbit and the outer orbit.', 'Described by Walter Hohmann in 1925. You need two burns: one to enter the ellipse and one to make it round at the end. To Mars such a half ellipse takes just over eight months.'],
  lanceervenster: ['Launch window', 'the weeks in which you can leave', 'The short time in which the planets are placed so that a probe on an economical orbit arrives at its target on time.', 'To Mars the window comes back once every 26 months, because the Earth overtakes Mars by a lap that often. It stays open for a few weeks.'],
};
