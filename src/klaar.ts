/**
 * Het afsluitscherm van elke les (Klaar): een groene kop die anders oogt dan de rest van de les, en een samenvatting
 * Dit weet je nu met de kernpunten van de les en de begrippen die je in deze les hebt geleerd.
 * Alle lessoorten gebruiken dit: bouwlessen, kijklessen, programmeerlessen en theorie (keuzes Rene, 15 dec 2026).
 * De kernpunten staan in src/content/kernpunten.ts; tests/klaar.test.ts keurt een les zonder kernpunten af.
 */
import { KERNPUNTEN } from './content/kernpunten';
import { learnedTerms } from './begrippen';
import { lang, t } from './i18n';
import { icon } from './icons';
import { lookedOpenText } from './lesson-progress';

/** De kernpunten van een les in de gekozen taal. Zonder kernpunten: de zin Dit leer je van de les. */
export function klaarPoints(slug: string, learn = ''): string[] {
  const list = KERNPUNTEN[slug];
  if (list?.length) return list.map((p) => p[lang === 'en' ? 1 : 0]);
  return learn ? [learn] : [];
}

/**
 * De groene kop bovenaan Klaar. open: hoeveel vragen nog openstaan (0 = alles af, -1 = het programma is nog niet nagekeken).
 * Ook met open vragen is dit het eind van de les; de kop zegt dan rustig wat er nog openstaat.
 */
export function klaarHead(title: string, open = 0, cover = true): string {
  const done = open === 0;
  /* Theorie heeft geen voorblad: daar staan de open vragen alleen hieronder. */
  const sub = done ? title : open < 0 ? t('Je hebt je programma nog niet nagekeken. Dat kan later ook, via het voorblad van de les.') : cover ? lookedOpenText(open) : (open === 1 ? t('Eén vraag is nog niet beantwoord of nog niet goed.') : open + t(' vragen zijn nog niet beantwoord of nog niet goed.')) + ' ' + t('Maak ze hieronder.');
  return '<section class="klaar-head' + (done ? '' : ' is-open') + '" data-klaar-head><span class="klaar-mark" aria-hidden="true">' + icon(done ? 'check' : 'flag') + '</span>' +
    '<div class="klaar-text"><p class="klaar-kicker">' + t('Klaar') + '</p><h2 tabindex="-1">' + (done ? t('Les klaar!') : t('Einde van de les')) + '</h2><p>' + sub + '</p></div></section>';
}

/** De samenvatting: wat je nu weet, en de nieuwe begrippen om aan te tikken. */
export function klaarSummary(slug: string, learn = ''): string {
  const points = klaarPoints(slug, learn), terms = learnedTerms(slug);
  if (!points.length && !terms) return '';
  return '<div class="card stack klaar-sum"><h3>' + icon('bulb') + t('Dit weet je nu') + '</h3>' +
    (points.length ? '<ul class="klaar-points">' + points.map((p) => '<li>' + icon('check') + '<span>' + p + '</span></li>').join('') + '</ul>' : '') +
    (terms ? '<p class="note klaar-terms-label">' + t('Nieuwe begrippen') + '</p>' + terms : '') + '</div>';
}

/** Kop en samenvatting samen, zoals ze bovenaan elk Klaar-scherm staan. */
export const klaarScreen = (slug: string, title: string, learn: string, open = 0, cover = true): string =>
  '<div data-klaar-slot>' + klaarHead(title, open, cover) + '</div>' + klaarSummary(slug, learn);
