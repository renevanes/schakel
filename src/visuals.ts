/**
 * Plaatjes die het idee van een les laten zien in plaats van het uit te leggen in zinnen:
 * de stroomweg als rondje, wat er gebeurt bij elke stand van de knoppen, en welke onderdelen je bij een stap pakt.
 */
import { thumb } from './art';
import type { Lesson } from './content/types';
import type { Part } from './core';
import { t } from './i18n';
import { C, LED_CSS } from './shared';
import { CHIP_PART, TERM_OF, ioRows, stops, storyRows, type IoRow } from './visuals-core';

const kid = (kind: string): string => { const g = C.glossary[TERM_OF[kind] ?? '']; return g ? g.kid ?? g.t : kind; };

/** De stroomweg als rondje: plus, de onderdelen die de stroom passeert, en terug naar min. Een bewegende streep toont de stroom. */
export function loopFigure(L: Lesson): string {
  const list = stops(L);
  if (!list) return '';
  const shown = list.slice(0, 5);
  return '<figure class="loop" aria-label="' + t('De stroom loopt een rondje') + '">' +
    '<div class="loop-box"><svg class="loop-track" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><rect x="3" y="14" width="94" height="32" rx="10" class="track"/><rect x="3" y="14" width="94" height="32" rx="10" class="flow"/></svg>' +
    '<ol class="loop-stops"><li class="end plus"><span>+</span><small>' + t('plus') + '</small></li>' +
    shown.map((s) => '<li>' + thumb(s.part, s.ohm, s.color) + '<small>' + (s.kind === 'chip' ? kid('chip') : kid(s.kind)) + '</small></li>').join('') +
    '<li class="end min"><span>−</span><small>' + t('min') + '</small></li></ol></div>' +
    '<figcaption>' + t('De stroom loopt een rondje: van plus, langs deze onderdelen, terug naar min.') + '</figcaption></figure>';
}

const buttonIcon = (on: boolean): string => '<svg viewBox="0 0 40 40" class="btn-ico' + (on ? ' on' : '') + '" aria-hidden="true"><rect x="5" y="' + (on ? 14 : 10) + '" width="30" height="22" rx="4" fill="#2a3138"/><circle cx="20" cy="' + (on ? 22 : 16) + '" r="9" fill="' + (on ? '#1b4fa0' : '#3b7de2') + '"/>' + (on ? '<path d="M20 2v8M16 7l4 4 4-4" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '') + '</svg>';
const switchIcon = (on: boolean): string => '<svg viewBox="0 0 40 40" class="sw-ico" aria-hidden="true"><rect x="4" y="12" width="32" height="16" rx="8" fill="' + (on ? 'var(--brand)' : 'var(--line)') + '"/><circle cx="' + (on ? 28 : 12) + '" cy="20" r="6" fill="#fff"/></svg>';

/** Elke stand van de knoppen met de lampjes die dan branden, als een rijtje plaatjes. */
export function ioFigure(L: Lesson): string {
  const rows = ioRows(L);
  return rows ? rowsFigure(L, rows, t('Dit gebeurt er'), false) : '';
}

/** Een schakeling met geheugen als stripverhaal: eerst dit, dan dat. */
export function storyFigure(L: Lesson): string {
  const rows = storyRows(L);
  return rows ? rowsFigure(L, rows, t('Zo onthoudt het: van boven naar beneden'), true) : '';
}

function rowsFigure(L: Lesson, rows: IoRow[], caption: string, numbered: boolean): string {
  const word = (i: Lesson['inputs'][number], on: boolean) => on ? i.on ?? (i.kind === 'bit' ? '1' : t('ingedrukt')) : i.off ?? (i.kind === 'bit' ? '0' : t('los'));
  return '<figure class="io' + (numbered ? ' story' : '') + '"><figcaption>' + caption + '</figcaption><ul>' + rows.map((r, n) =>
    '<li>' + (numbered ? '<span class="io-n">' + (n + 1) + '</span>' : '') + '<span class="io-in">' + r.inputs.map((i) => { const input = L.inputs.find((x) => x.id === i.id)!; return '<span class="io-cell">' + (i.kind === 'press' ? buttonIcon(i.on) : switchIcon(i.on)) + '<small><b>' + i.label + '</b> ' + word(input, i.on) + '</small></span>'; }).join('') + '</span>' +
    '<span class="io-arrow" aria-hidden="true">→</span>' +
    '<span class="io-out">' + r.lamps.map((l) => '<span class="io-cell"><i class="io-lamp' + (l.on ? ' on' : '') + '" style="--c:' + LED_CSS[l.color] + '"></i><small>' + (l.on ? t('aan') : t('uit')) + '</small></span>').join('') + '</span></li>').join('') +
    '</ul></figure>';
}

/** Welke onderdelen je bij deze stap pakt, als plaatjes. */
export function partStrip(parts: Part[]): string {
  const items = new Map<string, { html: string; n: number; label: string }>();
  for (const p of parts) {
    if (p.t === 'power') continue;
    const key = p.t === 'res' ? 'res' + p.ohm : p.t === 'led' ? 'led' + p.color : p.t === 'chip' ? p.type : p.t;
    const label = p.t === 'res' ? kid('res') + ' ' + (p.ohm >= 1000 ? p.ohm / 1000 + 'k' : p.ohm) : p.t === 'chip' ? p.type : p.t === 'wire' ? t('draadje') : kid(p.t);
    const html = p.t === 'res' ? thumb('res', p.ohm) : p.t === 'led' ? thumb('led', undefined, p.color) : p.t === 'chip' ? thumb(CHIP_PART[p.type] ?? 'c08') : thumb(p.t);
    const item = items.get(key) ?? { html, n: 0, label };
    item.n++; items.set(key, item);
  }
  if (!items.size) return '';
  return '<div class="grab"><span class="grab-title">' + t('Pak') + '</span>' + [...items.values()].map((i) => '<span class="grab-item">' + i.html + '<small>' + (i.n > 1 ? i.n + ' × ' : '') + i.label + '</small></span>').join('') + '</div>';
}

/** Voorlezen: de tekst van de kaart, zonder de knoppen. Werkt met de stem van het toestel, ook zonder internet. */
export function readAloud(el: HTMLElement, lang: string): boolean {
  const speech = window.speechSynthesis;
  if (!speech) return false;
  if (speech.speaking) { speech.cancel(); return false; }
  const copy = el.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('button:not(.word), .row, svg, .grab, figure, details:not([open]) > :not(summary)').forEach((x) => x.remove());
  const text = (copy.innerText || copy.textContent || '').replace(/\s+/g, ' ').trim();
  if (!text) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'en' ? 'en-US' : 'nl-NL';
  u.rate = 0.95;
  speech.speak(u);
  return true;
}

/** Een plaatje voor de lessen die je op het scherm doet, zonder schakeling om te tekenen. */
export function screenHero(L: Lesson): string {
  if (L.tour) {
    const seen = new Set<string>(), items: string[] = [];
    for (const p of L.steps.flatMap((x) => x.add)) {
      const id = p.t === 'chip' ? CHIP_PART[p.type] ?? 'c08' : p.t === 'power' ? 'pwr' : p.t;
      if (seen.has(id)) continue;
      seen.add(id); items.push('<span class="grab-item">' + thumb(id) + '</span>');
    }
    return '<div class="grab hero-parts"><span class="grab-title">' + t('Je leert ze kennen') + '</span>' + items.join('') + '</div>';
  }
  if (L.play === 'board') {
    const holes = Array.from({ length: 4 }, (_, r) => Array.from({ length: 10 }, (_, c) => '<circle cx="' + (14 + c * 22 + (c > 4 ? 18 : 0)) + '" cy="' + (16 + r * 22) + '" r="5" class="' + (r === 1 && c < 5 ? 'on' : '') + '"/>').join('')).join('');
    return '<figure class="mini-board"><svg viewBox="0 0 250 96" aria-hidden="true"><rect width="250" height="96" rx="10" class="bg"/><rect x="117" y="4" width="14" height="88" class="gap"/><rect x="4" y="27" width="110" height="10" rx="5" class="strip"/>' + holes + '</svg><figcaption>' + t('Vijf gaatjes in een rij zitten onder het bord aan elkaar vast. Welke nog meer?') + '</figcaption></figure>';
  }
  if (L.play === 'bits') {
    const lit = [1, 1, 0, 1].map((x, i) => '<span class="lamp' + (x ? ' on' : '') + '" style="--c:#e0b000"><i></i>' + [8, 4, 2, 1][i] + '</span>').join('');
    return '<figure class="io"><figcaption>' + t('Welk getal is dit?') + '</figcaption><div class="lamps">' + lit + '</div><p class="note">' + t('8 + 4 + 1 = 13') + '</p></figure>';
  }
  if (L.play === 'computer') {
    const blocks = [t('Tikker'), t('Teller'), t('Geheugen'), t('Rekenblok'), t('Register')];
    return '<figure class="chain"><ol>' + blocks.map((b) => '<li>' + b + '</li>').join('<li class="arr" aria-hidden="true">→</li>') + '</ol><figcaption>' + t('Vijf onderdelen die je al kent, samen één computer.') + '</figcaption></figure>';
  }
  return '';
}
