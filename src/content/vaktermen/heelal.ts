/**
 * Vaktermen uit het pad Ruimtevaart, deel Kijken naar het heelal (plan verdieping, 18 dec 2026).
 * VAKTERMEN in ../vaktermen.ts neemt de Nederlandse op, vaktermenEn in ../en-vaktermen.ts de Engelse.
 */
import type { Vakterm, VaktermText } from '../vaktermen.ts';

export const HEELAL_VAKTERMEN: Record<string, Vakterm> = {
  lichtjaar: { nl: ['Lichtjaar', 'hoe ver licht in een jaar komt', 'Een afstand, geen tijd: hoe ver licht in een jaar reist, bijna 10 biljoen kilometer. De ster het dichtst bij de zon staat 4,2 lichtjaar weg.', '1 lichtjaar = 9,46 · 10¹² km. Sterrenkundigen gebruiken ook de parsec: 3,26 lichtjaar, de afstand waarop een ster een halve boogseconde verschuift als de aarde een half rondje om de zon maakt.'], w: { nl: ['lichtjaar', 'lichtjaren'], en: ['light year', 'light years', 'light-year', 'light-years'] } },
  roodverschuiving: { nl: ['Roodverschuiving', 'uitgerekt licht', 'Licht van ver weg is onderweg uitgerekt doordat het heelal groter wordt, en daardoor roder geworden.', 'z = (λ_gezien − λ_uitgezonden) / λ_uitgezonden. Hoe groter z, hoe langer het licht onderweg was. Het oudste licht komt als infrarood aan; daarom kijkt de James Webb in infrarood.'], w: { nl: ['roodverschuiving'], en: ['redshift'] } },
  exoplaneet: { nl: ['Exoplaneet', 'planeet bij een andere ster', 'Een planeet die niet om de zon draait, maar om een andere ster. Er zijn er meer dan 6.000 gevonden.', 'De meeste zijn gevonden met de overgang (de ster wordt even donkerder) of met het wiebelen van de ster in zijn licht (radiële snelheid). De eerste bij een ster als de zon, 51 Pegasi b, werd in 1995 gevonden.'], w: { nl: ['exoplaneet', 'exoplaneten'], en: ['exoplanet', 'exoplanets'] } },
};

export const HEELAL_VAKTERMEN_EN: Record<string, VaktermText> = {
  lichtjaar: ['Light year', 'how far light gets in a year', 'A distance, not a time: how far light travels in a year, almost 10 trillion kilometres. The star closest to the Sun is 4.2 light years away.', '1 light year = 9.46 · 10¹² km. Astronomers also use the parsec: 3.26 light years, the distance at which a star shifts by half an arcsecond when the Earth makes half a lap around the Sun.'],
  roodverschuiving: ['Redshift', 'stretched light', 'Light from far away has been stretched on its way because the universe is getting bigger, and has become redder because of it.', 'z = (λ_seen − λ_emitted) / λ_emitted. The bigger z, the longer the light was on its way. The oldest light arrives as infrared; that is why the James Webb looks in infrared.'],
  exoplaneet: ['Exoplanet', 'planet around another star', 'A planet that does not orbit the Sun, but another star. More than 6,000 have been found.', 'Most were found with the transit (the star briefly gets darker) or with the wobbling of the star in its light (radial velocity). The first around a star like the Sun, 51 Pegasi b, was found in 1995.'],
};
