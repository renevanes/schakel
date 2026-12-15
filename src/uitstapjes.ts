/**
 * Uitstapjes tussen de paden: een blok onder een kaart met de knop Dieper, bovenin de andere les de knop Terug naar je les,
 * en op het voorblad Komt ook voor in. De verbanden staan in content/uitstapjes.ts.
 * Geen nieuwe vensters: Dieper is een gewone link, en waar je vandaan kwam staat in sessionStorage.
 */
import { UITSTAPJES, type Uitstapje } from './content/uitstapjes';
import { homeOf, type PathDef } from './paths';
import { C, icon as pathIcon } from './shared';
import { icon, nameLinks } from './icons';
import { lang, t } from './i18n';

import './uitstapjes.css';

const KEY = 'schakel-uitstap';
interface Trip { from: string; to: string; back: string }
const rw = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];

function readTrip(): Trip | undefined {
  try { const s = sessionStorage.getItem(KEY); return s ? JSON.parse(s) as Trip : undefined; } catch { return undefined; }
}
function writeTrip(trip: Trip | undefined): void {
  try { if (trip) sessionStorage.setItem(KEY, JSON.stringify(trip)); else sessionStorage.removeItem(KEY); } catch { /* geen opslag: dan geen terugknop */ }
}

/** De uitstapjes onder kaart n van een les. */
export function uitstapBlok(slug: string, n: number): string {
  return UITSTAPJES.filter((u) => u.from === slug && u.card === n).map((u) => blok(u)).join('');
}
function blok(u: Uitstapje): string {
  const to = homeOf(C, u.to);
  if (!to) return '';
  return '<aside class="card stack uitstap"><p class="uitstap-kop">' + pathIcon(to.path.icon) + '<span><b>' + t('Uitstapje') + '</b> · ' + to.path.title + '</span></p>' +
    '<p>' + rw(u.p) + '</p><p class="uitstap-les">' + to.item.title + '</p>' +
    '<a class="btn" href="' + to.item.href + '" data-uitstap="' + u.from + '">' + icon('next') + t('Dieper') + '</a></aside>';
}

/** Op het voorblad: de lessen in andere paden die naar deze les verwijzen. */
export function ookIn(slug: string): string {
  const from = [...new Set(UITSTAPJES.filter((u) => u.to === slug).map((u) => u.from))].flatMap((s) => { const h = homeOf(C, s); return h ? [{ href: h.item.href, title: h.item.title + ' · ' + h.path.title, ic: pathIcon(h.path.icon) }] : []; });
  return from.length ? '<div class="card stack uitstap-ook"><h3>' + t('Komt ook voor in') + '</h3>' + nameLinks(from) + '</div>' : '';
}

/** De les die nu open staat; het uitlegvel van een begrip kan daar een uitstapje van maken. */
let huidig = '';
const huidigeLes = (): string => (document.body.classList.contains('lesmodus') ? huidig : '');
/** Staat de les die een begrip uitlegt in een ander pad dan de les waar je nu bent? Dan dat pad. */
export function anderPad(toSlug: string): PathDef | undefined {
  const from = huidigeLes(), a = from ? homeOf(C, from) : undefined, b = homeOf(C, toSlug);
  return a && b && a.path.key !== b.path.key ? b.path : undefined;
}
/** Maakt van een link naar een les een uitstapje, zodat daar Terug naar je les staat. */
export const alsUitstap = (html: string, toSlug: string): string => html.replace('<a ', '<a data-uitstap-naar="' + toSlug + '" ');

/** Bovenin de les waar je met Dieper naartoe ging: terug naar de kaart waar je was. Andere lessen vergeten het uitstapje. */
export function terugBalk(slug: string): string {
  huidig = slug;
  const trip = readTrip();
  if (!trip) return '';
  if (trip.to !== slug) { writeTrip(undefined); return ''; }
  const from = homeOf(C, trip.from);
  if (!from) return '';
  return '<div class="uitstap-terug"><a class="btn" href="' + trip.back + '" data-uitstap-terug>' + icon('back') + t('Terug naar je les') + '</a><span>' + from.item.title + '</span></div>';
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-uitstap], a[data-uitstap-terug], a[data-uitstap-naar]');
    if (!a) return;
    if (a.hasAttribute('data-uitstap-terug')) { writeTrip(undefined); return; }
    if (a.dataset.uitstapNaar) { const from = huidigeLes(); if (from) writeTrip({ from, to: a.dataset.uitstapNaar, back: location.hash }); return; }
    const to = (a.getAttribute('href') ?? '').replace(/^#/, '');
    const target = UITSTAPJES.find((u) => u.from === a.dataset.uitstap && homeOf(C, u.to)?.item.href === '#' + to);
    if (target) writeTrip({ from: target.from, to: target.to, back: location.hash });
  }, true);
}
