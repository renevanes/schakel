/** Aan het eind van een les over zelf modellen maken: ga verder met je eigen gegevens in het Modellenlab (modellenlab.ts). */
import { t } from './i18n.ts';
import { icon } from './icons.ts';

/** Per les de plek in het lab, en wat je daar kunt doen. */
export const NAAR_LAB: Record<string, () => [adres: string, tekst: string]> = {
  'ai-fiets-meten': () => ['nieuw/getal', t('Bedenk zelf een vraag met een getal als antwoord en zet je eigen metingen erin.')],
  'ai-fiets-raden': () => ['nieuw/getal', t('Zet je eigen metingen erin en kijk welke lijn erbij past.')],
  'ai-fiets-trainen': () => ['proef/grote-stappen', t('Wat gebeurt er als elke leerstap te groot is? Voorspel het en probeer het uit.')],
  'ai-fiets-toetsen': () => ['nieuw/getal', t('Train een model op je eigen metingen en toets het op rijen die het nooit zag.')],
  'ai-groei-meer-invoer': () => ['nieuw/getal', t('Geef een model met je eigen gegevens twee of drie dingen om naar te kijken.')],
  'ai-groei-een-kans': () => ['nieuw/soort', t('Kies zelf twee soorten en laat een model zeggen hoe zeker het is.')],
  'ai-groei-een-bocht': () => ['proef/recht-of-bocht', t('Wanneer is een rechte grens niet genoeg? Voorspel het en probeer het uit.')],
  'ai-groei-namen': () => ['nieuw/naam', t('Geef het model je eigen woorden en kijk welke namen het verzint.')],
  'ai-een-taalmodel': () => ['nieuw/praat', t('Maak een klein tekstmodel van je eigen vragen en antwoorden, en praat ermee.')],
  'ai-aandacht': () => ['nieuw/praat', t('Train zelf een tekstmodel en kijk onder de motorkap op welke woorden het let.')],
  'ai-vak-waarde-van-een-plek': () => ['spelen', t('Bouw zelf een veld en kijk hoe een robot de waarde van elke plek leert.')],
  'ai-vak-verkennen-of-benutten': () => ['spelen', t('Zet de nieuwsgierigheid van een robot hoger of lager en kijk welke schat hij vindt.')],
  'ai-eindproject': () => ['', t('In het lab maak je ook modellen die een getal voorspellen, soorten herkennen, namen verzinnen of praten.')],
};
export function labLink(slug: string): string {
  const l = NAAR_LAB[slug]?.();
  return l ? '<div class="card stack klaar-lab"><h3>' + t('Ga verder in het Modellenlab') + '</h3><p>' + l[1] + '</p><div class="row"><a class="btn" href="#modellenlab' + (l[0] && '/' + l[0]) + '">' + icon('next') + t('Naar het lab') + '</a></div></div>' : '';
}
