/**
 * Bewijs van deelname (plan schakel-voor-ondernemingen, stap 8; René, 17 dec 2026): na een afgeronde route een blad met je naam,
 * de route, de maat, de dag van afronden, de bestede tijd op dit toestel en wat de route behandelt. Af te drukken of als pdf te bewaren.
 * Nooit een score, een toets of een online controle; tests/bewijs.test.ts bewaakt dat. Zonder DOM, zodat de test het blad kan lezen.
 */
import { lang, t } from './i18n';
import { icon } from './icons';
import { MATEN, type LeerRoute, type Maat } from './content/leerroutes';
import { routeLessen, urenEnMinuten } from './leertijd-core';
import { MAAT_NAMES } from './paths';

const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export interface Bewijs {
  route: LeerRoute;
  maat: Maat;
  /** JJJJ-MM-DD: de dag waarop de route in deze maat af was. */
  dag: string;
  seconden: number;
  naam: string;
}

/** "3 uur en 12 minuten"; onder een minuut "minder dan een minuut". */
export function duurTekst(sec: number): string {
  const { uren, minuten } = urenEnMinuten(sec);
  if (!uren && !minuten) return t('minder dan een minuut');
  const u = uren === 1 ? t('1 uur') : uren + t(' uur'), m = minuten === 1 ? t('1 minuut') : minuten + t(' minuten');
  return uren && minuten ? u + t(' en ') + m : uren ? u : m;
}

export const datumTekst = (dag: string): string =>
  new Date(dag + 'T12:00:00').toLocaleDateString(lang === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });

/** De hoofdstukken die in deze maat lessen hebben: wat de route behandelt. */
const behandelt = (r: LeerRoute, maat: Maat) => {
  const plek = MATEN.indexOf(maat);
  return r.chapters.filter((ch) => ch.lessen.some(([, m]) => MATEN.indexOf(m) <= plek));
};

/** Het blad zelf: op het scherm met een invoerveld voor de naam, op papier met de naam als tekst. */
export function bewijsBlad(b: Bewijs): string {
  const feit = (ic: string, k: string, v: string) => '<div><dt>' + icon(ic) + k + '</dt><dd>' + v + '</dd></div>';
  return '<article class="bewijs pad-' + b.route.kleur + '" id="bewijs-blad" aria-labelledby="bewijs-h">' +
    '<header class="bewijs-kop"><span class="bewijs-merk">Schakel</span><h1 id="bewijs-h">' + t('Bewijs van deelname') + '</h1></header>' +
    '<div class="bewijs-naam"><label for="bewijs-naam">' + t('Naam') + '</label>' +
    '<input id="bewijs-naam" type="text" autocomplete="name" maxlength="80" value="' + esc(b.naam) + '" placeholder="' + t('Typ je naam') + '">' +
    '<span class="bewijs-naam-druk" aria-hidden="true">' + esc(b.naam) + '</span></div>' +
    '<p class="bewijs-zin">' + t('heeft de route ') + '<b>' + wd(b.route.title) + '</b>' + t(' van Schakel afgerond.') + '</p>' +
    '<dl class="bewijs-feiten">' +
    feit('book', t('Route'), wd(b.route.title)) +
    feit('list', t('Maat'), MAAT_NAMES[b.maat] + ' · ' + routeLessen(b.route, b.maat).length + t(' lessen')) +
    feit('calendar', t('Afgerond op'), datumTekst(b.dag)) +
    feit('clock', t('Bestede tijd'), duurTekst(b.seconden)) + '</dl>' +
    '<h2>' + t('Wat de route behandelt') + '</h2><p class="bewijs-doel">' + wd(b.route.doel) + '</p>' +
    '<ol class="bewijs-lijst">' + behandelt(b.route, b.maat).map((ch) => '<li><b>' + wd(ch.title) + '</b><span>' + wd(ch.eind) + '</span></li>').join('') + '</ol>' +
    '<p class="bewijs-voet">' + t('De naam is zelf ingevuld. De bestede tijd is gemeten op het toestel waarop de lessen gedaan zijn. Zonder toets.') + '</p></article>';
}
