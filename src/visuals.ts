/**
 * Plaatjes die het idee van een les laten zien in plaats van het uit te leggen in zinnen:
 * de stroomweg als rondje, wat er gebeurt bij elke stand van de knoppen, en welke onderdelen je bij een stap pakt.
 */
import { thumb } from './art';
import { rebuilt } from './content/nagebouwd';
import { realWorldIcon } from './real-world';
import type { Lesson } from './content/types';
import { SEGMENTS, terminals, type Leds, type Part } from './core';
import { t } from './i18n';
import { tipAttrs } from './tips';
import { chipShort } from './chip-view';
import { chipByType } from './content/chips';
import { C, LED_CSS } from './shared';
import { CHIP_PART, TERM_OF, ioRows, predictRows, stops, storyRows, type IoRow, type PCell } from './visuals-core';
import { speak } from './speech';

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
    const long = p.t === 'wire' && !!p.to && new Set(terminals(p).map((h) => h.board)).size > 1;
    const key = long ? 'dupont' : p.t === 'res' ? 'res' + p.ohm : p.t === 'led' ? 'led' + p.color : p.t === 'chip' ? p.type : p.t;
    const label = long ? t('lang draadje') : p.t === 'res' ? kid('res') + ' ' + (p.ohm >= 1000 ? p.ohm / 1000 + 'k' : p.ohm) : p.t === 'chip' ? p.type : p.t === 'wire' ? t('draadje') : kid(p.t);
    const html = p.t === 'res' ? thumb('res', p.ohm) : p.t === 'led' ? thumb('led', undefined, p.color) : p.t === 'chip' ? thumb(CHIP_PART[p.type] ?? 'c08') : thumb(p.t);
    const item = items.get(key) ?? { html, n: 0, label };
    item.n++; items.set(key, item);
  }
  if (!items.size) return '';
  /* Een blokje zegt eronder wat het is, en is aan te tikken voor zijn chipscherm. */
  return '<div class="grab"><span class="grab-title">' + t('Pak') + '</span>' + [...items.values()].map((i) => {
    const chip = chipByType(i.label), body = i.html + '<small>' + (i.n > 1 ? i.n + ' × ' : '') + i.label + '</small>';
    return chip ? '<button type="button" class="grab-item chip-grab" data-term="' + chip.id + '">' + body + '<small class="chip-kid">' + chipShort(i.label) + '</small></button>' : '<span class="grab-item">' + body + '</span>';
  }).join('') + '</div>';
}

/** Voorlezen: de tekst van de kaart, zonder de knoppen. Werkt met de stem van het toestel, ook zonder internet. */
export function readAloud(el: HTMLElement, lang: string, button?: HTMLElement): boolean {
  const copy = el.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('button:not(.word), .row, svg, .grab, figure, details:not([open]) > :not(summary)').forEach((x) => x.remove());
  /* Een losse kopie heeft geen opmaak, dus zet zelf een pauze na een kop en een spatie tussen blokken. */
  copy.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li, dt, dd, div, summary, figcaption, td, th, br').forEach((x) => {
    const end = /^H\d$|^SUMMARY$|^DT$/.test(x.tagName) && !/[.!?:…]\s*$/.test(x.textContent ?? '') ? '. ' : ' ';
    x.append(end);
  });
  return speak(copy.textContent || '', lang, button);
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
/** Een cijferschermpje als plaatje. Elk streepje heeft data-led, zodat de tikker het kan bijwerken. */
const SEG_SHAPE: Record<string, string> = { a: 'x="12" y="4" width="36" height="9"', b: 'x="49" y="13" width="9" height="34"', c: 'x="49" y="53" width="9" height="34"', d: 'x="12" y="87" width="36" height="9"', e: 'x="2" y="53" width="9" height="34"', f: 'x="2" y="13" width="9" height="34"', g: 'x="12" y="45.5" width="36" height="9"' };
export function digitSvg(id: string, out: Leds): string {
  return '<svg class="digit" viewBox="0 0 60 100" role="img" aria-label="' + t('Cijferschermpje') + '">' + SEGMENTS.map((s) => '<rect rx="3" ' + SEG_SHAPE[s] + ' class="' + (out[id + '.' + s] ? 'on' : '') + '" data-led="' + id + '.' + s + '"/>').join('') + '</svg>';
}


const QMARK = '<span class="qmark" aria-label="?">?</span>';

function pcell(L: Lesson, c: PCell): string {
  if (c.kind === 'num') return '<span class="io-cell"><span class="numchip">' + c.bits.map((b) => '<i class="' + (b ? 'on' : '') + '"></i>').join('') + '<b>' + c.value + '</b></span><small><b>' + c.label + '</b></small></span>';
  const input = L.inputs.find((x) => x.id === c.id)!;
  const word = c.on ? input.on ?? (c.kind === 'bit' ? '1' : t('ingedrukt')) : input.off ?? (c.kind === 'bit' ? '0' : t('los'));
  return '<span class="io-cell">' + (c.kind === 'press' ? buttonIcon(c.on) : switchIcon(c.on)) + '<small><b>' + c.label + '</b> ' + word + '</small></span>';
}

/** De vraag als plaatje: de knoppen zoals in de vraag, en bij de laatste stand een vraagteken waar de lampjes komen. Na je antwoord zie je wat er echt gebeurt. */
export function predictFigure(L: Lesson, answered: boolean): string {
  const special = predictSpecial(L, answered);
  if (special) return special;
  const rows = predictRows(L);
  if (!rows) return '';
  return '<figure class="io predict' + (rows.length > 1 ? ' story' : '') + '"><ul>' + rows.map((r, n) => {
    const hide = n === rows.length - 1 && !answered;
    const many = r.lamps.length > 2;
    const out = r.digit ? (hide ? QMARK : digitSvg('N', r.leds)) : hide ? (many ? QMARK : r.lamps.map(() => QMARK).join('')) : many
      ? '<span class="mini-lamps">' + r.lamps.map((l) => '<span class="' + (l.on ? 'on' : '') + '" style="--c:' + LED_CSS[l.color] + '"><i></i>' + l.label + '</span>').join('') + '</span>'
      : r.lamps.map((l) => '<span class="io-cell"><i class="io-lamp' + (l.on ? ' on' : '') + '" style="--c:' + LED_CSS[l.color] + '"></i><small>' + (l.label || (l.on ? t('aan') : t('uit'))) + '</small></span>').join('');
    return '<li' + (hide ? ' class="ask"' : '') + '>' + (rows.length > 1 ? '<span class="io-n">' + (n + 1) + '</span>' : '') + '<span class="io-in">' + r.inputs.map((c) => pcell(L, c)).join('') + '</span><span class="io-arrow" aria-hidden="true">→</span><span class="io-out">' + out + '</span></li>';
  }).join('') + '</ul></figure>';
}

const lampRow = (vals: number[], on: boolean[], color = '#2fa84f') => '<div class="lamps">' + vals.map((v, i) => '<span class="lamp' + (on[i] ? ' on' : '') + '" style="--c:' + color + '"><i></i>' + v + '</span>').join('') + '</div>';

/** Plaatjes voor vragen zonder knoppen om te tekenen. */
function predictSpecial(L: Lesson, answered: boolean): string {
  switch (L.slug) {
    case 'je-spullen':
      return '<figure class="pic-q"><div class="big-part">' + thumb('led', undefined, 'red') + '</div><figcaption>' + t('Een lange en een korte poot. Welke hoort bij plus?') + '</figcaption></figure>';
    case 'het-prikbord': {
      const cols = 'abcde'.split('');
      return '<figure class="mini-board"><svg viewBox="0 0 150 130" aria-hidden="true"><rect width="150" height="130" rx="10" class="bg"/>' +
        cols.map((c, i) => '<text x="' + (25 + i * 24) + '" y="16" class="lbl">' + c + '</text>').join('') +
        [3, 4, 5, 6].map((r, k) => '<text x="6" y="' + (40 + k * 24) + '" class="lbl">' + r + '</text>' + cols.map((c, i) => '<circle cx="' + (28 + i * 24) + '" cy="' + (36 + k * 24) + '" r="6" class="' + (r === 5 && (c === 'a' || c === 'c') ? 'on' : '') + '"/>').join('')).join('') +
        (answered ? '<rect x="18" y="79" width="116' + '" height="10" rx="5" class="strip"/>' : '') + '</svg><figcaption>' + t('Gaatje a5 en c5. Zitten ze vast aan elkaar?') + '</figcaption></figure>';
    }
    case 'je-eerste-lampje': {
      const fig = loopFigure(L);
      return fig.replace('class="loop"', 'class="loop cut' + (answered ? ' off' : '') + '"').replace('<ol class="loop-stops">', '<span class="cut-mark" aria-hidden="true">✂</span><ol class="loop-stops">').replace(/<figcaption>.*?<\/figcaption>/, '<figcaption>' + t('Het zwarte draadje gaat los: het rondje is open.') + '</figcaption>');
    }
    case 'geheimtaal-van-lampjes':
      return '<figure class="io predict"><figcaption>' + t('Maak 5 met deze lampjes') + '</figcaption>' + lampRow([8, 4, 2, 1], answered ? [false, true, false, true] : [false, false, false, false], '#e0b000') + (answered ? '<p class="note">4 + 1 = 5</p>' : '') + '</figure>';
    case 'de-teller':
      return '<figure class="io predict story"><ul><li><span class="io-n">1</span>' + lampRow([8, 4, 2, 1], [true, true, true, true]) + '<b class="io-val">15</b></li><li class="ask"><span class="io-n">2</span>' + (answered ? lampRow([8, 4, 2, 1], [false, false, false, false]) + '<b class="io-val">0</b>' : '<span class="io-out">' + QMARK + '</span>') + '</li></ul><figcaption>' + t('Nog één tik…') + '</figcaption></figure>';
    case 'de-tikker':
      return '<figure class="pic-q"><div class="big-part">' + thumb('cap') + '<span class="times">→</span>' + thumb('cap') + thumb('cap') + '</div><figcaption>' + t('Een emmertje dat twee keer zo groot is: dubbel zoveel om te vullen.') + '</figcaption></figure>';
    case 'de-computer-op-je-scherm':
      return '<figure class="chain prog"><ol><li>1 · +3</li><li class="arr" aria-hidden="true">→</li><li>2 · +3</li><li class="arr" aria-hidden="true">→</li><li>3 · ' + t('terug naar 1') + '</li></ol><figcaption>' + t('Het programma. Wat staat er na vier tikken?') + '</figcaption></figure>';
    case 'het-slot-zonder-chip':
      return '<figure class="pic-q"><div class="big-part">' + thumb('btn') + thumb('btn') + '<span class="times">+</span>' + thumb('npn') + '<span class="times">× ?</span></div><figcaption>' + t('Twee knoppen. Hoeveel stroomdeurtjes?') + '</figcaption></figure>';
  }
  return '';
}

const SIGNATURE = ['seg', 'c4511', 'c161', 'c283', 'c74', 'c86', 'c00', 'c08', 'c555', 'c14', 'c4017', 'ldr', 'cap', 'npn', 'btn', 'led'];
/** Het kenmerkende onderdeel van een les, als klein plaatje in het leerpad. */
export function lessonThumb(L: Lesson): string {
  const real = realWorldIcon(L.slug);
  if (real) return '<span class="lthumb real-thumb" aria-hidden="true">' + real + '</span>';
  if (L.play === 'bits') return '<span class="lthumb bits" aria-hidden="true">' + [1, 1, 0, 1].map((x) => '<i class="' + (x ? 'on' : '') + '"></i>').join('') + '</span>';
  if (L.play === 'computer') return '<span class="lthumb" aria-hidden="true">' + thumb('c161') + '</span>';
  if (L.play === 'board' || L.tour) return '<span class="lthumb" aria-hidden="true">' + thumb('bb') + '</span>';
  const ids = new Set(L.parts.map(([p]) => p));
  const id = SIGNATURE.find((x) => ids.has(x)) ?? 'led';
  const chip = /^c(\d+)$/.exec(id)?.[1];
  return '<span class="lthumb" aria-hidden="true">' + thumb(id, undefined, id === 'led' ? 'red' : undefined) + (chip ? '<b>' + chip + '</b>' : '') + '</span>';
}

const ICO: Record<string, string> = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  build: '<path d="M8 4h9l2 4H8z"/><path d="M12 8v13"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
  steps: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01" stroke-width="3"/>',
  parts: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
};
const ico = (k: string): string => '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICO[k] + '</svg>';
const LEVELS = () => [t('Instap'), t('Een stap verder'), t('Uitdagend')];

/**
 * Moeilijkheid als een meter met drie vakjes: hoe verder de wijzer, hoe pittiger.
 * Bewust geen streepjes: die trap is het knopje Uitleg bovenin een les (welke woorden je leest), iets anders dan hoe moeilijk de les is.
 */
export function levelGauge(level: 1 | 2 | 3): string {
  const seg = ['M4 16A8 8 0 0 1 7.6 9.3', 'M9.6 8.3A8 8 0 0 1 14.4 8.3', 'M16.4 9.3A8 8 0 0 1 20 16'];
  const tip = [[7, 13.1], [12, 10], [17, 13.1]][level - 1];
  return '<svg class="gauge" viewBox="2.5 6 19 12" aria-hidden="true">' + seg.map((d, n) => '<path class="' + (n < level ? 'on' : '') + '" d="' + d + '"/>').join('') +
    '<path class="needle" d="M12 16L' + tip[0] + ' ' + tip[1] + '"/><circle cx="12" cy="16" r="1.6"/></svg>';
}

/**
 * Eén icoontje met uitlegvakje. Op een voorblad een knop; in een rij van het leerpad (die zelf een link is) een gewoon vakje dat je kunt aantikken.
 * Zonder tipAttrs kun je er niet op tikken: gebruik daarom altijd deze functie voor een badge.
 */
const badge = (button: boolean, icon: string, text: string, label: string, body: string, cls = ''): string => {
  const tag = button ? 'button type="button"' : 'span', end = button ? 'button' : 'span';
  return '<li><' + tag + ' class="badge' + cls + '"' + tipAttrs(label, body) + '>' + icon + '<span>' + text + '</span><span class="sr">' + label + '</span></' + end + '></li>';
};
const durationBadge = (min: number, max: number, button: boolean, long = false): string =>
  badge(button, ico('clock'), min + '–' + max + (long ? t(' min') : '′'), t('Duur: ongeveer ') + min + '–' + max + t(' minuten'),
    t('Zoveel tijd kost deze les meestal. Je kunt altijd stoppen en later verdergaan waar je was.'));
const difficultyBadge = (level: 1 | 2 | 3, button: boolean, named = false): string =>
  badge(button, levelGauge(level), named ? LEVELS()[level - 1] : '', t('Moeilijkheid: ') + LEVELS()[level - 1] + ' (' + level + t(' van 3)'),
    t('Hoe verder de wijzer op de meter, hoe pittiger de les: 1 = Instap, 2 = Een stap verder, 3 = Uitdagend. Dit zegt iets over de les, niet over jou.'), ' lv' + level);
const screenBadge = (button: boolean): string =>
  badge(button, ico('screen'), '', t('Op je scherm'), t('Deze les doe je helemaal op je scherm. Je hebt er geen onderdelen voor nodig.'));

/** Tijd, niveau en soort les als icoontjes. Tik of ga erop staan voor een uitlegvakje; de woorden staan er ook bij voor schermlezers. */
export function metaBadges(L: Lesson, more = false, format: 'full' | 'essentials' = 'full'): string {
  const [min, max, level] = L.estimate, built = L.steps.length > 0 && !L.tour;
  const essentials = format === 'essentials';
  const b = (icon: string, text: string, label: string, body: string, cls = '') => badge(more, icon, text, label, body, cls);
  const list = [
    durationBadge(min, max, more, essentials),
    difficultyBadge(level, more, essentials),
    built ? b(ico('build'), '', t('Bouwen'), t('In deze les bouw je echt iets op je prikbord, met echte onderdelen.')) : screenBadge(more),
  ];
  if (essentials) return '<ul class="badges cover-facts">' + list.slice(0, 2).join('') + '</ul>';
  const real = built ? rebuilt(L.slug) : undefined;
  if (real) list.push(b(ico('check'), t('Nagebouwd'), t('Echt nagebouwd op ') + real.date, t('Deze schakeling is met echte onderdelen nagebouwd en werkte.'), ' real'));
  if (more && built) list.push(b(ico('steps'), String(L.steps.length), L.steps.length + t(' bouwstappen'), t('Zoveel stappen heeft het bouwen. Je ziet steeds één stap tegelijk.')));
  if (more && L.parts.length) list.push(b(ico('parts'), String(L.parts.length), t('Onderdelen: ') + L.parts.length + t(' soorten'), t('Zoveel verschillende onderdelen gebruik je. Welke precies staat onder Dit heb je nodig.')));
  return '<ul class="badges">' + list.join('') + '</ul>';
}

/** Tijd, niveau en "op je scherm" voor een les zonder prikbord (kijkles), net als metaBadges in een rij van het leerpad. */
export function screenBadges(min: number, max: number, level: 1 | 2 | 3): string {
  return '<ul class="badges">' + durationBadge(min, max, false) + difficultyBadge(level, false) + screenBadge(false) + '</ul>';
}

/** Duur en moeilijkheid op een voorblad, als knopjes met uitlegvakje (net als metaBadges in de les). */
export function coverEstimate(min: number, max: number, level: 1 | 2 | 3): string {
  return '<ul class="badges cover-facts">' + durationBadge(min, max, true, true) + difficultyBadge(level, true, true) + '</ul>';
}

/** Uitleg bij de icoontjes, voor in het leerpad. */
export function badgeLegend(): string {
  return '<ul class="legend"><li>' + ico('clock') + t('ongeveer zoveel minuten') + '</li>' + LEVELS().map((l, i) => '<li>' + levelGauge((i + 1) as 1 | 2 | 3) + l + '</li>').join('') +
    '<li>' + ico('build') + t('je bouwt op je prikbord') + '</li><li>' + ico('screen') + t('je doet het op je scherm') + '</li></ul>';
}
