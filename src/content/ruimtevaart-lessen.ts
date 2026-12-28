/**
 * Het hoofdstuk Naar de ruimte en terug in het pad Ruimtevaart (keuze Rene, 18 dec 2026): kijklessen zonder spullen
 * over raketten, banen, satellieten, plaatsbepaling, het ruimtestation, praten met ruimtesondes en landen op Mars.
 * De lessen zelf staan in src/lessen/ruimtevaart/; hier de gegevens van de proefjes (src/ruimtevaart.ts). Teksten als [Nederlands, Engels];
 * levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { RUIMTE_LESSEN } from '../lessen/ruimtevaart/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const RUIMTE_CHAPTER_ID = 38;
export const RUIMTE_CHAPTER = {
  key: String(RUIMTE_CHAPTER_ID),
  title: ['Ruimtevaart', 'Space travel'] as Words,
  sub: ['Raketten, banen, satellieten, landen op Mars en kijken naar het heelal', 'Rockets, orbits, satellites, landing on Mars and looking at the universe'] as Words,
  icon: 'rocket',
};
/** De delen (plan verdieping, 18 dec 2026): de reis zelf, kijken naar het heelal, de aarde van boven (20 dec 2026) en Ruimtevaart uitgerekend (Verdieping). */
export const RUIMTE_PARTS: { title: Words; sub: Words; first: string; nr?: number }[] = [
  { title: ['Naar de ruimte en terug', 'To space and back'], sub: ['Raketten, banen, satellieten, plaatsbepaling, het ruimtestation en landen op Mars', 'Rockets, orbits, satellites, positioning, the space station and landing on Mars'], first: 'ruimte-hoe-een-raket-omhoog-komt', nr: 1 },
  { title: ['Kijken naar het heelal', 'Looking at the universe'], sub: ['Telescopen, licht dat lang onderweg is, wat sterlicht vertelt, telescopen boven de lucht en planeten bij andere sterren', 'Telescopes, light that has travelled a long time, what starlight tells, telescopes above the air and planets around other stars'], first: 'ruimte-hoe-een-telescoop-werkt', nr: 2 },
  { title: ['De aarde van boven', 'The Earth from above'], sub: ['Weersatellieten, de aarde opmeten met camera, infrarood en radar, ruimtepuin en terug door de dampkring', 'Weather satellites, measuring the Earth with camera, infrared and radar, space debris and back through the atmosphere'], first: 'ruimte-het-weer-van-boven', nr: 4 },
  { title: ['Terug naar de Maan', 'Back to the Moon'], sub: ['Raketten die landen, rond de Maan met Artemis, een basis bij het ijs, zonnestormen en poollicht', 'Rockets that land, around the Moon with Artemis, a base near the ice, solar storms and the northern lights'], first: 'ruimte-raketten-die-landen', nr: 5 },
  { title: ['Ruimtevaart uitgerekend', 'Space travel worked out'], sub: ['Het snelheidsbudget, banen uitrekenen, de overstap naar Mars, een zwak signaal en stroom ver van de zon', 'The speed budget, working out orbits, the transfer to Mars, a weak signal and power far from the Sun'], first: 'ruimte-reken-het-snelheidsbudget', nr: 3 },
];

/* ---------------------------------------------------------------- Gegevens voor de proefjes */
/** Een lancering, in de goede volgorde. */
export const AFTELLEN: Words[] = [
  ['De tanks worden gevuld met brandstof en zuurstof', 'The tanks are filled with fuel and oxygen'],
  ['Aftellen: tien, negen, acht…', 'Countdown: ten, nine, eight…'],
  ['De motoren gaan aan en de klemmen laten los', 'The engines start and the clamps let go'],
  ['De raket kantelt langzaam opzij', 'The rocket slowly tilts sideways'],
  ['De lege eerste trap valt af', 'The empty first stage drops off'],
  ['De tweede trap brengt de satelliet op snelheid', 'The second stage brings the satellite up to speed'],
];
export const AFTELLEN_START = [3, 0, 5, 1, 4, 2];

/** Onderdelen van een raket en wat ze doen. */
export const RAKET_DELEN: Words[] = [['Geeft de eerste grote duw', 'Gives the first big push'], ['Maakt de snelheid af', 'Finishes the speed'], ['Beschermt de lading tegen de lucht', 'Protects the cargo from the air'], ['Gaat de baan in', 'Goes into orbit']];
export const RAKET_RIJEN: { what: Words; right: number }[] = [
  { what: ['De eerste trap, met de meeste motoren', 'The first stage, with the most engines'], right: 0 },
  { what: ['De tweede trap, klein en licht', 'The second stage, small and light'], right: 1 },
  { what: ['De neuskap, die openklapt boven de lucht', 'The nose cover, which opens above the air'], right: 2 },
  { what: ['De satelliet bovenin', 'The satellite at the top'], right: 3 },
];

/** Wat er gebeurt bij een snelheid opzij op 400 km hoogte. */
export const BAAN_KEUZES: Words[] = [['Hij valt terug op aarde', 'It falls back to Earth'], ['Hij blijft rond de aarde', 'It stays around the Earth'], ['Hij ontsnapt de ruimte in', 'It escapes into space']];
export const BAAN_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Een kogel gaat 1 km per seconde opzij. Wat gebeurt er?', 'A bullet goes sideways at 1 km per second. What happens?'], goed: 0 },
  { vraag: ['Het ruimtestation gaat 7,7 km per seconde opzij. Wat gebeurt er?', 'The space station goes sideways at 7.7 km per second. What happens?'], goed: 1 },
  { vraag: ['Een sonde gaat 12 km per seconde. Wat gebeurt er?', 'A probe goes at 12 km per second. What happens?'], goed: 2 },
  { vraag: ['Een raket valt halverwege stil op 4 km per seconde. Wat gebeurt er?', 'A rocket stops halfway at 4 km per second. What happens?'], goed: 0 },
];

/** Satellieten en de hoogte van hun baan. */
export const SAT_BANEN: Words[] = [['Laag (een paar honderd km)', 'Low (a few hundred km)'], ['Midden (20.000 km)', 'Middle (20,000 km)'], ['Hoog en stil (36.000 km)', 'High and still (36,000 km)']];
export const SAT_RIJEN: { what: Words; right: number }[] = [
  { what: ['Het ruimtestation met mensen erin', 'The space station with people in it'], right: 0 },
  { what: ['Een navigatiesatelliet van GPS of Galileo', 'A navigation satellite of GPS or Galileo'], right: 1 },
  { what: ['Een tv-satelliet voor een vaste schotel op het dak', 'A TV satellite for a fixed dish on the roof'], right: 2 },
  { what: ['Een camera die huizen en akkers scherp fotografeert', 'A camera that photographs houses and fields sharply'], right: 0 },
  { what: ['Een weersatelliet die steeds naar Europa kijkt', 'A weather satellite that keeps looking at Europe'], right: 2 },
];

/** Hoe ver is de satelliet: het signaal was zo lang onderweg (licht: 300.000 km per seconde). */
export const GPS_RONDES: { ms: number; goed: number }[] = [{ ms: 70, goed: 21000 }, { ms: 80, goed: 24000 }, { ms: 1, goed: 300 }, { ms: 10, goed: 3000 }];
export const GPS_KEUZES = [300, 3000, 21000, 24000, 30000];

/** Klopt dit in het ruimtestation? */
export const ISS_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Je ziet elke dag zo’n zestien keer de zon opkomen', 'You see the sun rise about sixteen times a day'], yes: true },
  { what: ['Er is daar geen zwaartekracht', 'There is no gravity there'], yes: false },
  { what: ['Bijna al het water wordt opnieuw gebruikt, ook zweet', 'Almost all the water is used again, even sweat'], yes: true },
  { what: ['Een kaars brandt er net zo als op aarde', 'A candle burns there just as on Earth'], yes: false },
  { what: ['Je spieren en botten worden zwakker als je niet traint', 'Your muscles and bones get weaker if you do not train'], yes: true },
  { what: ['Je stroom komt van grote zonnepanelen', 'Your power comes from large solar panels'], yes: true },
];

/** Hoe lang doet een radiosignaal erover, één kant op. */
export const SIGNAAL_KEUZES: Words[] = [['Ruim 1 seconde', 'Just over 1 second'], ['3 tot 22 minuten', '3 to 22 minutes'], ['Ongeveer een dag', 'About a day'], ['Een kwart seconde', 'A quarter of a second']];
export const SIGNAAL_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Van de aarde naar de Maan', 'From the Earth to the Moon'], goed: 0 },
  { vraag: ['Van de aarde naar Mars', 'From the Earth to Mars'], goed: 1 },
  { vraag: ['Van de aarde naar Voyager 1, de verste sonde', 'From the Earth to Voyager 1, the furthest probe'], goed: 2 },
  { vraag: ['Van een schotel via een tv-satelliet terug naar de aarde', 'From a dish via a TV satellite back to Earth'], goed: 3 },
];

/** Een landing op Mars, in de goede volgorde. */
export const LANDEN: Words[] = [
  ['Het hitteschild remt af in de dunne lucht', 'The heat shield slows down in the thin air'],
  ['Een grote parachute gaat open', 'A large parachute opens'],
  ['Het hitteschild valt af en de radar meet de grond', 'The heat shield drops off and the radar measures the ground'],
  ['Remraketten zweven boven de landingsplek', 'Braking rockets hover above the landing spot'],
  ['Kabels laten de rover zakken tot op de grond', 'Cables lower the rover to the ground'],
  ['De rover meldt zich: veilig geland', 'The rover reports: landed safely'],
];
export const LANDEN_START = [4, 1, 5, 0, 3, 2];

/* ---------------------------------------------------------------- De lessen */
/** De lessen staan elk in een eigen bestand in src/lessen/ruimtevaart/ (één lesformaat, docs/lesformaat.md). */
export const RUIMTE_LESSONS: PcLesson[] = RUIMTE_LESSEN.map(naarKijkles);

