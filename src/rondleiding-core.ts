/**
 * Rondleiding in de les (wens Rene, 14 dec 2026): de eerste keer dat je een les start, licht Schakel de knoppen
 * één voor één op met een korte uitleg. Overslaan kan altijd; terughalen kan via het vraagteken (Sam).
 * Elk profiel onthoudt in store.tour welke delen het al zag: het voorblad en het eerste lesscherm.
 *
 * De lijst hieronder is de hele rondleiding. Een nieuwe knop in de les? Zet hier één regel bij.
 * Staat een knop niet in beeld (andere lessoort, smal scherm, achter het ⋯-knopje), dan slaat de rondleiding hem over.
 */
export interface TourStop {
  /** Waar hij hoort: op het voorblad of in de les zelf. Bepaalt alleen wanneer hij vanzelf komt. */
  part: TourPart;
  /** CSS-selector. Passen er meer elementen, dan licht de rondleiding ze samen op. */
  sel: string;
  head: string;
  body: string;
}
export type TourPart = 'voorblad' | 'les';
export const TOUR_PARTS: TourPart[] = ['voorblad', 'les'];

export const TOUR: TourStop[] = [
  { part: 'voorblad', sel: '.lestop .les-close', head: 'Sluiten', body: 'Met het kruisje ga je terug. Schakel onthoudt waar je was.' },
  { part: 'voorblad', sel: '.lestop [data-level-open]', head: 'Hoe de uitleg klinkt', body: 'Kies Gewone woorden, Met vakwoorden of Technisch. Wissel zo vaak als je wilt.' },
  { part: 'voorblad', sel: '.lestop [data-display-open]', head: 'Weergave en taal', body: 'Hier kies je hoe Schakel eruitziet, zoals licht of donker en de grootte van de letters, en in welke taal.' },
  { part: 'voorblad', sel: '.lestop [data-lesson-help]', head: 'Vraag het Sam', body: 'Sam legt de les of de stap uit. Hier vind je deze rondleiding ook terug.' },
  { part: 'voorblad', sel: '.lestop [data-speak-open]', head: 'Voorlezen', body: 'Laat de tekst voorlezen en kies hoe snel en met welke stem.' },
  { part: 'voorblad', sel: '.lestop [data-lesson-terms]', head: 'Zoeken', body: 'Zoek een begrip op zonder de les te verlaten, of een les, theorie of onderdeel.' },
  { part: 'voorblad', sel: '.lestop [data-share-step]', head: 'Delen', body: 'Kopieer een link naar precies deze stap.' },
  { part: 'voorblad', sel: '.lestop [data-react]', head: 'Reageren', body: 'Laat weten wat je van de les vond, of meld een fout.' },
  { part: 'voorblad', sel: '.lestop .les-lang', head: 'Taal', body: 'Wissel tussen Nederlands en Engels.' },
  { part: 'voorblad', sel: '.lestop .les-me', head: 'Jouw account', body: 'Log in of wissel van profiel, zodat je voortgang bewaard blijft.' },
  { part: 'voorblad', sel: '.lestop [data-les-more]', head: 'Meer knoppen', body: 'Op een smal scherm staan delen, taal en je account hierachter.' },
  { part: 'voorblad', sel: '.cover-facts > li', head: 'Over de les', body: 'Hoe lang hij duurt, hoe moeilijk hij is en uit hoeveel delen hij bestaat. Tik erop voor meer.' },
  { part: 'voorblad', sel: '.cover-start .cover-action, .cover-start .pace-more > summary', head: 'Beginnen', body: 'Start de les. Onder Meer kies je of je alle uitleg wilt of meteen wilt proberen.' },
  { part: 'les', sel: '.lestop .phase-bar', head: 'Waar je bent', body: 'De delen van de les. Het balkje laat zien hoe ver je bent. Tik op een deel om erheen te gaan.' },
  { part: 'les', sel: '[data-go="-1"], [data-go="1"]', head: 'Terug en Verder', body: 'Deze knoppen staan altijd onderaan, op dezelfde plek.' },
];

/** Welke delen dit profiel nog niet zag. */
export const unseenParts = (seen: Record<string, number> | undefined): TourPart[] => TOUR_PARTS.filter((p) => !seen?.[p]);

