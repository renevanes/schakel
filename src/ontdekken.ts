/**
 * Ontdekken (plan Vinden en ontdekken, keuzes Rene 24 dec 2026): grasduinen zonder te weten wat je zoekt.
 * Vier tabs: een handvol hoofdstukvragen (PAD_PROGRAMMA.vragen), Om je heen (plekken.ts), Verras me en Proberen.
 * #plek-<key> is het scherm van één plek. Er wordt niets bijgehouden over wat je bekijkt; Verras me kijkt alleen welke lessen je al af hebt.
 */
import { C, store, view } from './shared';
import { lang, t } from './i18n';
import { icon } from './icons';
import { homeOf } from './paths';
import { PROEF_LESSEN, hoofdstukVragen, kiesVragen, verrassing, type HoofdstukVraag } from './ontdekken-core';
import { ONDERWERPEN, type OnderwerpKey } from './content/onderwerpen';
import { PLEKKEN, type Plek } from './content/plekken';
import { itemThumb } from './pages';
import { plekArt } from './plek-art';
import { beeldKaart, beeldLijst, hoofdstukKaart } from './beeld-kaart';
import { tabbladen } from './blader';

import './ontdekken.css';

const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
/* Wat er staat blijft staan als je via een vraag weggaat en terugkomt; anders zie je elke keer andere vragen. */
let onderwerp: OnderwerpKey | '' = '', vragen: HoofdstukVraag[] = [], gezien = new Set<string>(), bewaar = false, les: string | undefined;

function nieuweVragen(): void {
  const lijst = hoofdstukVragen(C).filter((v) => !onderwerp || v.onderwerpen.includes(onderwerp));
  if (lijst.every((v) => gezien.has(v.id))) gezien = new Set();
  vragen = kiesVragen(lijst, gezien);
  for (const v of vragen) gezien.add(v.id);
}
function lesKaart(slug: string): string {
  const h = homeOf(C, slug);
  return h ? beeldLijst([beeldKaart({ href: h.item.href, kleur: h.path.key, plaatje: itemThumb(h.path, h.item), titel: h.item.title, sub: h.item.goal, onder: '<small>' + h.path.title + '</small>' })]) : '';
}

export function renderOntdekken(): void {
  if (!bewaar || !vragen.length) { nieuweVragen(); les = undefined; }
  bewaar = false;
  const plekTegel = (p: Plek): string => '<li><a class="plek-tegel" href="#plek-' + p.key + '">' + plekArt(p, lang === 'en') + '<span><b>' + wd(p.titel) + '</b><small>' + wd(p.sub) + '</small></span></a></li>';
  const lab = (href: string, titel: string, sub: string, les: string): string => {
    const h = homeOf(C, les)!;
    return beeldKaart({ href, kleur: h.path.key, plaatje: itemThumb(h.path, h.item), titel, sub });
  };
  view.innerHTML = '<section class="stack"><h1>' + t('Ontdekken') + '</h1><p class="lead">' + t('Kijk rond zonder plan. Begin bij een vraag, bij iets om je heen of bij toeval.') + '</p></section><div id="od-delen"></div>';
  const $ = <T extends HTMLElement>(s: string): T => view.querySelector<T>(s)!;
  const tekenVragen = (): void => { $('#od-vragen').innerHTML = beeldLijst(vragen.map(hoofdstukKaart)); };
  const tekenLes = (): void => { $('#od-les').innerHTML = lesKaart(les ??= verrassing(C, store.done)); };
  /* Eén deel tegelijk (wens Rene, 24 dec 2026): zo past elk deel op een scherm. */
  tabbladen($('#od-delen'), 'ontdekken', t('Ontdekken'), [
    { id: 'vragen', naam: t('Vragen'), icoon: 'question', vul: (el) => {
      el.innerHTML = '<label class="od-kies"><span>' + t('Onderwerp') + '</span><select class="search" id="od-onderwerp"><option value="">' + t('Alles door elkaar') + '</option>' +
        ONDERWERPEN.map((o) => '<option value="' + o.key + '"' + (o.key === onderwerp ? ' selected' : '') + '>' + wd(o.title) + '</option>').join('') + '</select></label>' +
        '<div id="od-vragen" aria-live="polite"></div><div class="blad-knoppen"><button class="btn od-knop" type="button" id="od-meer">' + icon('again') + t('Andere vragen') + '</button></div>';
      tekenVragen();
      $<HTMLSelectElement>('#od-onderwerp').onchange = (e) => { onderwerp = (e.target as HTMLSelectElement).value as OnderwerpKey | ''; gezien = new Set(); nieuweVragen(); tekenVragen(); };
    } },
    { id: 'plekken', naam: t('Om je heen'), icoon: 'eye', vul: (el) => { el.innerHTML = '<p class="sec-lead">' + t('Kies een plek en tik op iets wat je kent.') + '</p><ul class="plek-tegels">' + PLEKKEN.map(plekTegel).join('') + '</ul>'; } },
    { id: 'verras', naam: t('Verras me'), icoon: 'star', vul: (el) => {
      el.innerHTML = '<p class="sec-lead">' + t('Een les die je nog niet deed, uit alle onderwerpen.') + '</p><div id="od-les" class="od-les" aria-live="polite"></div><div class="blad-knoppen"><button class="btn primary od-knop" type="button" id="od-verras">' + icon('again') + t('Nog een les') + '</button></div>';
      tekenLes();
    } },
    { id: 'proberen', naam: t('Proberen'), icoon: 'wrench', vul: (el) => {
      el.innerHTML = beeldLijst([
        lab('#proefbord', t('Proefbord'), t('Bouw zelf een schakeling op je scherm, met opdrachten'), PROEF_LESSEN[0]),
        lab('#modellenlab', t('Modellenlab'), t('Train een model met je eigen gegevens'), PROEF_LESSEN[1]),
        lab('#samen', t('Samen maken'), t('Uitdagingen en je eigen programma delen met een link of QR-code'), PROEF_LESSEN[2])]);
    } },
  ]);
  view.onclick = (e) => {
    const el = e.target as HTMLElement;
    if (el.closest('#od-meer')) { nieuweVragen(); tekenVragen(); }
    else if (el.closest('#od-verras')) { les = verrassing(C, store.done, les); tekenLes(); }
    else if (el.closest('a')) bewaar = true;
  };
}

/** #plek-<key>: de tekening van één plek, en dezelfde dingen als lijst eronder. */
export function renderPlek(key: string): void {
  const plek = PLEKKEN.find((x) => x.key === key);
  if (!plek) { location.replace('#ontdekken'); return; }
  bewaar = true;
  const adres = (slug: string): string => homeOf(C, slug)?.item.href ?? '#ontdekken';
  view.innerHTML = '<a class="back" href="#ontdekken">' + t('← Ontdekken') + '</a>' +
    '<section class="stack plek"><h1>' + wd(plek.titel) + '</h1><p class="lead">' + t('Tik op iets in de tekening, of kies een vraag uit de lijst.') + '</p>' +
    '<div class="plek-vlak">' + plekArt(plek, lang === 'en', adres) +
    '<ol class="plek-lijst">' + plek.dingen.map((d, i) => '<li><a href="' + adres(d.les) + '" data-ding="' + d.key + '"><span class="plek-n" aria-hidden="true">' + (i + 1) + '</span><span><b>' + wd(d.naam) + '</b><small>' + wd(d.vraag) + '</small></span>' + icon('next') + '</a></li>').join('') + '</ol></div>' +
    '<nav class="row plek-andere" aria-label="' + t('Andere plekken') + '">' + PLEKKEN.filter((x) => x !== plek).map((x) => '<a class="btn" href="#plek-' + x.key + '">' + icon('map') + wd(x.titel) + '</a>').join('') + '</nav></section>';
  /* Wijs je een ding of een regel aan, dan licht de ander mee op. */
  const licht = (e: Event): void => {
    const d = (e.target as HTMLElement).closest<HTMLElement>('[data-ding]')?.dataset.ding;
    view.querySelectorAll<HTMLElement>('[data-ding]').forEach((x) => x.classList.toggle('aan', x.dataset.ding === d));
  };
  const vlak = view.querySelector<HTMLElement>('.plek-vlak')!;
  vlak.onmouseover = licht; vlak.addEventListener('focusin', licht);
}
