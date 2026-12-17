/** Bij welke bouwles welke les uit Rekenen met lampjes hoort. Apart bestand, zodat main.ts het kan gebruiken zonder de reken-lessen te laden. */
export const REKEN_LINKS: Record<string, string> = {
  'de-seinlamp': 'reken-schakelaar-en-lampje',
  'het-geheime-slot': 'reken-schakelaar-en-lampje',
  'geheimtaal-van-lampjes': 'reken-lampjes-zijn-getallen',
  'optellen-met-lampjes': 'reken-optellen',
  'de-rekenmachine': 'reken-optellen',
  'plus-en-min': 'reken-aftrekken',
  'rekenen-tot-255': 'reken-aftrekken',
  'de-telmachine': 'reken-keer',
  'keer-met-de-tikker': 'reken-keer',
  'delen-met-rest': 'reken-delen',
};
