import { t } from './i18n';

/**
 * Kleine iconen voor knoppen, allemaal zelf getekend zodat er niets van buiten nodig is.
 * icon() geeft een los icoon; decorate() zet vanzelf een passend icoon voor knoppen die er nog geen hebben.
 */
export const ICON_NAMES = (): string[] => Object.keys(P);
const P: Record<string, string> = {
  speak: 'M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12',
  back: 'M19 12H5M11 6l-6 6 6 6',
  next: 'M5 12h14M13 6l6 6-6 6',
  skip: 'M5 6l9 6-9 6zM18 6v12',
  check: 'M5 12.5l4.5 4.5L19 7',
  x: 'M6 6l12 12M18 6L6 18',
  more: 'M5 12m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0M12 12m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0M19 12m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM15.5 15.5L20 20',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  redo: 'M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',
  pick: 'M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3.6 15a1.5 1.5 0 0 1 2.4-1.8L9 16',
  multi: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 9h6v6H9z',
  eraser: 'M8 20h12M4.5 14.5l9-9a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 17l-3 3H7l-2.5-2.5a2 2 0 0 1 0-2.8zM9 10l5 5',
  press: 'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 3v2M12 19v2M3 12h2M19 12h2',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  paste: 'M9 4h6v3H9zM8 5.5H6a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-2M9 12h6M9 16h4',
  cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5',
  grid: 'M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16',
  zoomin: 'M10.5 10.5m-6.5 0a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0M20 20l-4.8-4.8M8 10.5h5M10.5 8v5',
  zoomout: 'M10.5 10.5m-6.5 0a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0M20 20l-4.8-4.8M8 10.5h5',
  save: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  info: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 11v6M12 7.5v.5',
  parts: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  pin: 'M9 3h6M10 3l-1 7-3 3h12l-3-3-1-7M12 13v8',
  shrink: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
  pencil: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  play: 'M7 4.5v15l12-7.5z',
  cart: 'M3 4h2.5l2.2 11h10.6l2-8H6.6M9 20h.01M17 20h.01',
  again: 'M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5',
  target: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0',
  wrench: 'M14.5 6.5a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 1 5-5l-2.5 2.5.5 2 2 .5z',
  screen: 'M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 20h6M12 16v4',
  book: 'M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h13v-4',
  chat: 'M4 5h16v11H9l-5 4z',
  /* De drie niveaus van uitleg (levels.ts): gewoon praten, een open boek vol vakwoorden, en een tandwiel. */
  gewoon: 'M4 4h16v13H11l-5 4v-4H4zM9 8.5h.01M15 8.5h.01M8.5 11.5a4.2 4.2 0 0 0 7 0',
  vakboek: 'M12 6.5C10 4.8 7 4.3 3 4.5v14c4-.2 7 .3 9 2 2-1.7 5-2.2 9-2v-14c-4-.2-7 .3-9 2zM12 6.5v14M6 9c1.2 0 2.2.2 3 .5M6 13c1.2 0 2.2.2 3 .5M18 9c-1.2 0-2.2.2-3 .5M18 13c-1.2 0-2.2.2-3 .5',
  tandwiel: 'M10.4 5.2L10.5 2.3L13.5 2.3L13.6 5.2L15.7 6.1L17.8 4.1L19.9 6.2L17.9 8.3L18.8 10.4L21.7 10.5L21.7 13.5L18.8 13.6L17.9 15.7L19.9 17.8L17.8 19.9L15.7 17.9L13.6 18.8L13.5 21.7L10.5 21.7L10.4 18.8L8.3 17.9L6.2 19.9L4.1 17.8L6.1 15.7L5.2 13.6L2.3 13.5L2.3 10.5L5.2 10.4L6.1 8.3L4.1 6.2L6.2 4.1L8.3 6.1zM12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  /* Een vraag met antwoorden: twee rondjes met een regel, zoals de antwoordknoppen. */
  quiz: 'M4 4h16v16H4zM8.5 9m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M12 9h5M8.5 15m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M12 15h5',
  question: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M9.6 9a2.5 2.5 0 1 1 4.1 2c-1 .7-1.7 1.2-1.7 2.5M12 17h.01',
  folder: 'M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z',
  user: 'M12 8m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0',
  star: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  rotate: 'M20 12a8 8 0 1 1-2.3-5.7L20 8.5M20 4v4.5h-4.5',
  flip: 'M12 3v18M8 7l-5 5 5 5V7zM16 7l5 5-5 5V7z',
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  share: 'M18 5m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M6 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M18 19m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
  print: 'M7 9V3h10v6M7 18H4v-8h16v8h-3M7 14h10v7H7z',
  filter: 'M4 5h16l-6 7.5V19l-4 2v-8.5z',
  inbox: 'M4 13h4l1.5 3h5l1.5-3h4M4 13l2.5-8h11l2.5 8v6H4z',
  list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  swap: 'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',
  pause: 'M8 5v14M16 5v14',
  step: 'M6 5v14l9-7zM18 5v14',
  stop: 'M6 6h12v12H6z',
  power: 'M12 3v9M6.3 7a8 8 0 1 0 11.4 0',
  clock: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3 2',
  lock: 'M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11M12 15v2',
  box: 'M3 8l9-4 9 4-9 4zM3 8v9l9 4 9-4V8M12 12v9',
  send: 'M4 12l16-8-6 16-3-7zM11 13l9-9',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  phone: 'M7 3h10v18H7zM11 18h2',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  flag: 'M5 21V4M5 4h12l-2.5 4 2.5 4H5',
  route: 'M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M18 5m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8',
  sprout: 'M12 21v-9M12 12C12 8 9 6 5 6c0 4 3 6 7 6zM12 15c0-3 2.5-5 6-5 0 3-2.5 5-6 5z',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01',
  sun: 'M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  rain: 'M3 12a9 9 0 0 1 18 0zM12 12v6.5a2 2 0 0 1-4 0M12 2v1',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  scales: 'M12 4v16M8 20h8M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
  scissors: 'M6 6m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M6 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M8.5 7.5L20 18M8.5 16.5L20 6',
  atom: 'M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0M3 12a9 3.5 0 1 0 18 0a9 3.5 0 1 0-18 0M7.5 4.21a9 3.5 60 1 0 9 15.59a9 3.5 60 1 0-9-15.59M7.5 19.79a9 3.5-60 1 0 9-15.59a9 3.5-60 1 0-9 15.59',
  chip: 'M7 7h10v10H7zM9 3v4M12 3v4M15 3v4M9 17v4M12 17v4M15 17v4M3 9h4M3 12h4M3 15h4M17 9h4M17 12h4M17 15h4',
};

/** Een icoon als stukje SVG. Het kleurt mee met de tekst. */
export function icon(name: keyof typeof P | string, cls = 'ic'): string {
  const d = P[name];
  return d ? '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>' : '';
}

/**
 * Een icoon als los stuk in een grotere SVG-tekening, met het midden op (cx, cy) en `size` breed.
 * Zo staat in tekeningen een getekende zon of regen in plaats van een emoji.
 */
export function symbol(name: string, cx: number, cy: number, size: number, cls = ''): string {
  const d = P[name], k = size / 24;
  return d ? '<path d="' + d + '" class="sym ' + name + (cls ? ' ' + cls : '') + '" transform="translate(' + +(cx - size / 2).toFixed(2) + ' ' + +(cy - size / 2).toFixed(2) + ') scale(' + +k.toFixed(3) + ')"/>' : '';
}

/** Welk icoon bij een knoptekst past, in het Nederlands en in het Engels. De eerste die past wint. */
const RULES: [RegExp, string][] = [
  [/^(←|terug|vorige|back|previous|go back)/i, 'back'],
  [/^(laat zien|show me|bekijk|watch|kijk)/i, 'eye'],
  [/^(begin|start|speel|play)/i, 'play'],
  [/^(nee|no\b|not yet|toch niet|houd mijn|keep my|sluit|close)/i, 'x'],
  [/(kopieer|kopiëren|dupliceer|copy|duplicate)/i, 'copy'],
  [/(alles is binnen|everything has arrived|arrived)/i, 'inbox'],
  [/(ongedaan|undo)/i, 'undo'],
  [/(omdraai|flip)/i, 'flip'],
  [/(draai|rotate)/i, 'rotate'],
  [/(wis|weghalen|verwijder|leeg|erase|delete|remove|clear)/i, 'trash'],
  [/^(deel|delen|share)\b/i, 'share'],
  [/(print)/i, 'print'],
  [/(filter)/i, 'filter'],
  [/(pauze|pause)/i, 'pause'],
  [/^(stop)/i, 'stop'],
  [/^(tik|tick)$/i, 'clock'],
  [/(zet over|code|transfer)/i, 'swap'],
  [/(neem .*over|take )/i, 'save'],
  [/(installeer|install)/i, 'save'],
  [/(update)/i, 'again'],
  [/(bedien|toggle|druk|press)/i, 'power'],
  [/(controleer|check)/i, 'check'],
  [/(herstart|restart|terugzetten)/i, 'again'],
  [/^(toon|show|laat zien)/i, 'eye'],
  [/^(laat (vol)?lopen|let it run|fill|run)/i, 'play'],
  [/(doos|kit|box)/i, 'box'],
  [/(klaar|gelukt|^ja\b|^yes|done|finished|ik snap)/i, 'check'],
  [/(opnieuw|nog een keer|again|retry|reset|zet terug|start over)/i, 'again'],
  [/(bestel|winkel|order|shop|kopen|buy)/i, 'cart'],
  [/(lijst|list)/i, 'list'],
  [/(voeg .*toe|add )/i, 'plus'],
  [/(oefen|practi|quiz|toets|test je|proef)/i, 'target'],
  [/(bewerk|verander|edit|change)/i, 'pencil'],
  [/(bouw|build|maak|make)/i, 'wrench'],
  [/(bewaar|opslaan|save|download)/i, 'save'],
  [/(open|kies een bestand|choose a file)/i, 'folder'],
  [/(vraag|ask|chat|maatje|buddy)/i, 'chat'],
  [/(uitlog|log out|sign out)/i, 'power'],
  [/(inlog|log in|sign in|account|profiel|profile)/i, 'user'],
  [/(volgende|verder|next|continue|ga door|sla over|skip|→)/i, 'next'],
  [/(les\b|lessen|lesson|leer|learn|theorie|theory|hoofdstuk|chapter|uitleg|lees|read|begrip|term)/i, 'book'],
  [/(uitdaging|challenge|beloning|reward|badge)/i, 'star'],
  [/(idee|tip|hint)/i, 'bulb'],
  [/(stap|step)/i, 'step'],
];

/** Geeft knoppen, actiechips en tabbladen zonder plaatje een passend icoon. Knoppen met een eigen plaatje of data-noicon blijven zoals ze zijn. */
export function decorate(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>(':is(.btn, .chip:not([aria-pressed]), [role="tab"]):not([data-noicon]):not([data-ic])').forEach((b) => {
    if (b.querySelector('svg, img, [aria-hidden="true"]')) { b.dataset.ic = ''; return; }
    const text = (b.textContent ?? '').trim();
    if (text.length <= 2) return;
    b.dataset.ic = '';
    const hit = RULES.find(([re]) => re.test(text));
    if (hit) b.insertAdjacentHTML('afterbegin', icon(hit[1]));
  });
}

/** Houdt een stuk van de pagina in de gaten en geeft nieuwe knoppen meteen een icoon. */
export function watchIcons(root: HTMLElement): void {
  decorate(root);
  new MutationObserver(() => decorate(root)).observe(root, { childList: true, subtree: true });
}

/* Antwoordknoppen bij vragen: een letter in een rustig rondje (keuze Rene, 9 dec 2026). Geen kleuren of vormen die iets lijken te betekenen,
   zoals een driehoek die op een waarschuwing lijkt. Rood en groen komen pas na het antwoorden, voor fout en goed. */
const LETTERS = 'ABCDEFGH';
export type AnswerState = '' | 'right' | 'wrong';

/** Het merkje vóór een antwoord: letter in een vorm, of na het antwoorden een vinkje of kruisje. */
export function answerMark(i: number, state: AnswerState = ''): string {
  if (state) return '<span class="ans-mark ans-' + state + '" aria-hidden="true">' + icon(state === 'right' ? 'check' : 'x') + '</span>';
  return '<span class="ans-mark" aria-hidden="true"><b>' + LETTERS[i % LETTERS.length] + '</b></span>';
}

/**
 * Eén antwoordknop voor een meerkeuzevraag. attrs zijn de data-attributen van de knop.
 * Na het antwoorden laat de knop met een vinkje of kruisje én een verborgen woord zien of het goed was.
 */
export function answerButton(i: number, html: string, attrs: string, state: AnswerState, disabled: boolean): string {
  return '<button type="button" ' + attrs + (disabled ? ' disabled' : '') + (state ? ' class="' + state + '"' : '') + '>' + answerMark(i, state) +
    '<span class="ans-text">' + html + (state ? '<span class="sr"> (' + (state === 'right' ? t('goed') : t('fout')) + ')</span>' : '') + '</span></button>';
}

/**
 * Een lijstje links naar lessen, proefjes of spelletjes met hun naam. Een naam hoort niet in een knop
 * (AGENTS.md): in een knop past een lange naam niet altijd. Hier staat de naam als gewone tekst die
 * mag doorlopen op een volgende regel, met een pijl erachter.
 */
export const nameLinks = (items: readonly { href: string; title: string; ic?: string }[]): string =>
  '<ul class="name-links">' + items.map((x) => '<li><a href="' + x.href + '">' + (x.ic ?? '') + '<span>' + x.title + '</span>' + icon('next') + '</a></li>').join('') + '</ul>';
