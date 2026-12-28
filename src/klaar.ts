/**
 * Het afsluitscherm van elke les (Klaar): een groene kop die anders oogt dan de rest van de les, en een samenvatting
 * Dit weet je nu met de kernpunten van de les en de begrippen die je in deze les hebt geleerd.
 * Alle lessoorten gebruiken dit: bouwlessen, kijklessen, programmeerlessen en theorie (keuzes Rene, 15 dec 2026).
 * De kernpunten staan in src/content/kernpunten.ts; tests/klaar.test.ts keurt een les zonder kernpunten af.
 */
import { learnedTerms } from './begrippen.ts';
import { lang, t } from './i18n.ts';
import { icon } from './icons.ts';
import { labLink } from './lab-link.ts';

/* Laden per pad: de kernpunten van alle lessen komen pas binnen bij het eerste Klaar-scherm (of als een les opent). */
let KERNPUNTEN: Record<string, [string, string][]> | undefined;
let loading: Promise<void> | undefined;
export function loadKernpunten(): Promise<void> {
  return (loading ??= import('./content/kernpunten.ts').then((m) => {
    KERNPUNTEN = m.KERNPUNTEN;
    for (const el of document.querySelectorAll<HTMLElement>('[data-klaar-sum]')) el.outerHTML = klaarSummary(el.dataset.slug ?? '', el.dataset.learn ?? '');
  }));
}

/** Kernpunten van lessen buiten Schakel zelf: de eigen lessen van een organisatie (src/organisatie/les.ts). */
export const EIGEN_KERNPUNTEN: Record<string, [string, string][]> = {};

/** De kernpunten van een les in de gekozen taal. Zonder kernpunten: de zin Dit leer je van de les. */
export function klaarPoints(slug: string, learn = ''): string[] {
  const list = EIGEN_KERNPUNTEN[slug] ?? KERNPUNTEN?.[slug];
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
  const sub = done ? title : open < 0 ? t('Je programma is nog niet nagekeken. Dat kan later ook.') : (open === 1 ? t('1 vraag nog open.') : open + t(' vragen nog open.')) + ' ' + (cover ? t('Maak ze hieronder of later.') : t('Maak ze hieronder.'));
  return '<section class="klaar-head' + (done ? '' : ' is-open') + '" data-klaar-head><span class="klaar-mark" aria-hidden="true">' + icon(done ? 'check' : 'flag') + '</span>' +
    '<div class="klaar-text"><h2 tabindex="-1">' + (done ? t('Les klaar!') : t('Einde van de les')) + '</h2><p>' + sub + '</p></div></section>';
}

/** De samenvatting: wat je nu weet, en de nieuwe begrippen om aan te tikken. */
export function klaarSummary(slug: string, learn = ''): string {
  if (!KERNPUNTEN && !EIGEN_KERNPUNTEN[slug]) { void loadKernpunten(); return '<div data-klaar-sum data-slug="' + slug + '" data-learn="' + learn.replace(/"/g, '&quot;') + '"></div>'; }
  const points = klaarPoints(slug, learn), terms = learnedTerms(slug);
  if (!points.length && !terms) return '';
  return '<div class="card stack klaar-sum"><h3>' + icon('bulb') + t('Dit weet je nu') + '</h3>' +
    (points.length ? '<ul class="klaar-points">' + points.map((p) => '<li>' + icon('check') + '<span>' + p + '</span></li>').join('') + '</ul>' : '') +
    (terms ? '<p class="note klaar-terms-label">' + t('Nieuwe begrippen') + '</p>' + terms : '') + '</div>';
}

/** Kop en samenvatting samen, zoals ze bovenaan elk Klaar-scherm staan. */
/** plek: het kruimelpad van de les (src/les-plek.ts), tussen de kop en Dit weet je nu. */
export const klaarScreen = (slug: string, title: string, learn: string, open = 0, cover = true, plek = ''): string =>
  '<div data-klaar-slot>' + klaarHead(title, open, cover) + '</div>' + plek + klaarSummary(slug, learn) + labLink(slug);
