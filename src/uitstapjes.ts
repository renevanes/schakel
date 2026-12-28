/**
 * Uitstapjes tussen de paden: een blok onder een kaart met de knop Dieper, in de andere les brengt de sluitknop je terug naar je les,
 * en op het voorblad Komt ook voor in. De verbanden staan in content/uitstapjes.ts.
 * Geen nieuwe vensters: Dieper is een gewone link. Waar je vandaan kwam staat in het adres als ingang (?via=les-…, src/les-plek.ts).
 */
import { UITSTAPJES, type Uitstapje } from './content/uitstapjes.ts';
import { homeOf, type PathDef } from './paths.ts';
import { metVia, slugVanAdres, uitstapWaarde } from './les-plek.ts';
import { readLessonAddress } from './lesson-links.ts';
import { C, icon as pathIcon } from './shared.ts';
import { icon, nameLinks } from './icons.ts';
import { lang, t } from './i18n.ts';

import './uitstapjes.css';

const rw = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];

/** De uitstapjes onder kaart n van een les. Het adres van die kaart staat al in de adresbalk. */
export function uitstapBlok(slug: string, n: number): string {
  return UITSTAPJES.filter((u) => u.from === slug && u.card === n).map((u) => blok(u)).join('');
}
function blok(u: Uitstapje): string {
  const to = homeOf(C, u.to);
  if (!to) return '';
  return '<aside class="card stack uitstap"><p class="uitstap-kop">' + pathIcon(to.path.icon) + '<span><b>' + t('Uitstapje') + '</b> · ' + to.path.title + '</span></p>' +
    '<p>' + rw(u.p) + '</p><p class="uitstap-les">' + to.item.title + '</p>' +
    '<a class="btn" href="' + metVia(to.item.href, uitstapWaarde(C, location.hash)) + '">' + icon('next') + t('Dieper') + '</a></aside>';
}

/** Op het voorblad: verwante lessen in andere paden (inkomende en uitgaande uitstapjes). */
export function ookIn(slug: string): string {
  const rel = [...new Set([
    ...UITSTAPJES.filter((u) => u.to === slug).map((u) => u.from),
    ...UITSTAPJES.filter((u) => u.from === slug).map((u) => u.to),
  ])].flatMap((s) => {
    const h = homeOf(C, s);
    return h ? [{ href: h.item.href, title: h.item.title + ' · ' + h.path.title, ic: pathIcon(h.path.icon) }] : [];
  });
  return rel.length ? '<div class="card stack uitstap-ook"><h3>' + t('Verwant in andere paden') + '</h3>' + nameLinks(rel) + '</div>' : '';
}

/** De les die nu open staat; het uitlegvel van een begrip kan daar een uitstapje van maken. */
const huidigeLes = (): string => (document.body.classList.contains('lesmodus') ? slugVanAdres(C, readLessonAddress(location.hash).base) ?? '' : '');
/** Staat de les die een begrip uitlegt in een ander pad dan de les waar je nu bent? Dan dat pad. */
export function anderPad(toSlug: string): PathDef | undefined {
  const from = huidigeLes(), a = from ? homeOf(C, from) : undefined, b = homeOf(C, toSlug);
  return a && b && a.path.key !== b.path.key ? b.path : undefined;
}
/** Maakt van een link naar een les een uitstapje, zodat de sluitknop daar terug naar je les gaat. */
export const alsUitstap = (html: string): string => html.replace(/href="([^"]*)"/, (_, href: string) => 'href="' + metVia(href, uitstapWaarde(C, location.hash)) + '"');
