/** Richttijd voor bekijken, bouwen en de proef uitvoeren, voor een eerste poging. */
type Estimate = [min: number, max: number, level: 1 | 2 | 3];
const estimates: Record<string, Estimate> = {
  'je-spullen': [10, 15, 1],
  'het-prikbord': [10, 15, 1],
  'je-eerste-lampje': [15, 25, 1],
  'de-seinlamp': [20, 30, 1],
  'de-onzichtbare-vinger': [25, 40, 2],
  'het-nachtlampje': [25, 40, 2],
  'het-alarm': [30, 50, 2],
  'het-lekkende-emmertje': [25, 40, 2],
  'het-neuron': [35, 55, 2],
  'het-geheime-slot': [30, 45, 2],
  'de-traplamp': [30, 45, 2],
  'geheimtaal-van-lampjes': [10, 20, 1],
  'optellen-met-lampjes': [35, 55, 2],
  'drie-ingangen': [45, 65, 3],
  'twee-kolommen': [60, 90, 3],
  'de-rekenmachine': [45, 70, 3],
  'cijfers-op-een-schermpje': [40, 60, 2],
  'het-lampje-dat-onthoudt': [30, 50, 2],
  'de-tikker': [30, 45, 2],
  'het-geheugenvakje': [35, 55, 2],
  'de-teller': [45, 75, 3],
  'het-getal-dat-blijft-staan': [50, 75, 3],
  'plus-en-min': [55, 85, 3],
  'de-computer-op-je-scherm': [20, 35, 2],
  'eerste-programma': [90, 150, 3],
  'de-omkeerder': [20, 35, 2],
  'het-rustlampje': [30, 45, 2],
  'het-slot-zonder-chip': [35, 55, 3],
  'rekenen-tot-255': [80, 130, 3],
  'de-telmachine': [90, 150, 3],
  'keer-met-de-tikker': [150, 240, 3],
  'delen-met-rest': [60, 100, 3],
  'drie-cijfers-op-een-rij': [150, 240, 3],
  'de-rekenmachine-van-255': [90, 150, 3],
  'de-geheugenchip': [60, 90, 2],
  'de-programmateller': [75, 120, 3],
  'halen-en-doen': [90, 150, 3],
  'de-vertaler': [120, 180, 3],
  'rekenen-uit-het-geheugen': [150, 240, 3],
  'springen-bewaren-en-stoppen': [150, 240, 3],
  'jouw-programma': [60, 120, 3],
  'geheugen-dat-blijft': [45, 90, 3],
  'het-toetsenbord': [120, 210, 3],
  'het-lettervenster': [60, 120, 3],
};

export function lessonEstimate(slug: string): Estimate {
  const estimate = estimates[slug];
  if (!estimate) throw new Error('Duur en niveau ontbreken voor ' + slug);
  return estimate;
}
