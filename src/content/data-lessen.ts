/**
 * Uitbreiding van het onderwerp Data (hoofdstuk Metingen bewaren en lezen): drie kijklessen over databanken,
 * tabellen met valkuilen en tekens als getallen (Unicode en UTF-8).
 * De proefjes staan in src/sensor-data.ts, de tekeningen in src/lesson-art-data-vertrouwen.ts.
 * Teksten staan als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';


/** Proefje databank-index: namen in een tabel en de stappen met en zonder index. */
export const DB_RIJEN = 1_000_000;
export const DB_ZOEKEN: { naam: Words; rij: number; metIndex: number }[] = [
  { naam: ['Bestelling 482 910 opzoeken', 'Look up order 482,910'], rij: 482_910, metIndex: 20 },
  { naam: ['Klant Bakker zoeken in de klantenlijst', 'Search for customer Bakker in the customer list'], rij: 710_000, metIndex: 20 },
  { naam: ['Het nieuwste bericht van gisteren vinden', 'Find yesterday’s latest message'], rij: 950_000, metIndex: 20 },
];

/** Proefje valkuilen met cijfers: oorzaak of alleen samenhang / misleiding? */
export const VALKUIL_ZINNEN: { what: Words; oorzaak: boolean }[] = [
  { what: ['Op dagen met meer ijsverkoop zijn er meer zwemmers: dus ijsjes laten mensen zwemmen', 'On days with more ice cream sales there are more swimmers: so ice cream makes people swim'], oorzaak: false },
  { what: ['Zet je de verwarming hoger, dan stijgt de temperatuur in de kamer binnen een kwartier', 'Turn the heating up, and the room temperature rises within a quarter of an hour'], oorzaak: true },
  { what: ['Steden met meer brandweerauto’s hebben vaker grote branden: dus brandweerauto’s veroorzaken brand', 'Cities with more fire engines have bigger fires more often: so fire engines cause fires'], oorzaak: false },
  { what: ['Een kortere kabel met minder weerstand geeft minder spanningsverlies bij dezelfde stroom', 'A shorter cable with less resistance gives less voltage drop at the same current'], oorzaak: true },
  { what: ['In een kleine winkel is het gemiddelde salaris hoog doordat één directeur tien keer zoveel krijgt: dus verdienen de meeste medewerkers goed', 'In a small shop the average pay is high because one director earns ten times as much: so most employees earn well'], oorzaak: false },
  { what: ['Wie de accu steeds helemaal leeg laat lopen, ziet de bruikbare capaciteit sneller dalen', 'Letting a battery run all the way empty every time makes its usable capacity drop faster'], oorzaak: true },
];

/** Proefje Unicode en UTF-8: bekende tekens met hun nummer en aantal bytes. */
export const TEKEN_VOORBEELDEN: { teken: string; naam: Words; code: string; bytes: number; uitleg: Words }[] = [
  { teken: 'A', naam: ['Hoofdletter A', 'Capital letter A'], code: 'U+0041 (65)', bytes: 1, uitleg: ['Gewone Latijnse letters passen in één byte, precies zoals in ASCII.', 'Ordinary Latin letters fit into one byte, just like in ASCII.'] },
  { teken: 'é', naam: ['Letter e met accent', 'Letter e with accent'], code: 'U+00E9 (233)', bytes: 2, uitleg: ['Letters met accenten staan buiten het oude ASCII en krijgen twee bytes in UTF-8.', 'Accented letters sit outside old ASCII and get two bytes in UTF-8.'] },
  { teken: '€', naam: ['Euroteken', 'Euro sign'], code: 'U+20AC (8364)', bytes: 3, uitleg: ['Valutatekens en veel andere schriften gebruiken drie bytes in UTF-8.', 'Currency signs and many other scripts use three bytes in UTF-8.'] },
  { teken: '漢', naam: ['Chinees teken', 'Chinese character'], code: 'U+6F22 (28450)', bytes: 3, uitleg: ['Duizenden Chinese en Japanse tekens hebben elk een eigen plek met drie bytes.', 'Thousands of Chinese and Japanese characters each have their own spot with three bytes.'] },
  { teken: '[smile]', naam: ['Lachende emoji', 'Smiling emoji'], code: 'U+1F600 (128512)', bytes: 4, uitleg: ['Een emoji is in Unicode gewoon een hoog getal dat vier bytes kost; elke telefoon tekent het plaatje zelf.', 'In Unicode an emoji is just a high number costing four bytes; every phone draws the picture itself.'] },
];

