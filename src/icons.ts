/**
 * Kleine iconen voor knoppen, allemaal zelf getekend zodat er niets van buiten nodig is.
 * icon() geeft een los icoon; decorate() zet vanzelf een passend icoon voor knoppen die er nog geen hebben.
 */
const P: Record<string, string> = {
  back: 'M19 12H5M11 6l-6 6 6 6',
  next: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 12.5l4.5 4.5L19 7',
  x: 'M6 6l12 12M18 6L6 18',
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
  shrink: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
  pencil: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  play: 'M7 4.5v15l12-7.5z',
  cart: 'M3 4h2.5l2.2 11h10.6l2-8H6.6M9 20h.01M17 20h.01',
  again: 'M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5',
  target: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0',
  wrench: 'M14.5 6.5a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 1 5-5l-2.5 2.5.5 2 2 .5z',
  book: 'M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h13v-4',
  chat: 'M4 5h16v11H9l-5 4z',
  folder: 'M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z',
  user: 'M12 8m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0',
  star: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  rotate: 'M20 12a8 8 0 1 1-2.3-5.7L20 8.5M20 4v4.5h-4.5',
  flip: 'M12 3v18M8 7l-5 5 5 5V7zM16 7l5 5-5 5V7z',
};

/** Een icoon als stukje SVG. Het kleurt mee met de tekst. */
export function icon(name: keyof typeof P | string, cls = 'ic'): string {
  const d = P[name];
  return d ? '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>' : '';
}

/** Welk icoon bij een knoptekst past, in het Nederlands en in het Engels. De eerste die past wint. */
const RULES: [RegExp, string][] = [
  [/^(←|terug|vorige|back|previous|go back)/i, 'back'],
  [/^(laat zien|show me|bekijk|watch|kijk)/i, 'eye'],
  [/^(begin|start|speel|play)/i, 'play'],
  [/^(nee|no\b|not yet)/i, 'x'],
  [/(klaar|gelukt|^ja\b|^yes|done|finished|ik snap)/i, 'check'],
  [/(opnieuw|nog een keer|again|retry|reset|zet terug|start over)/i, 'again'],
  [/(bestel|winkel|order|shop|kopen|buy)/i, 'cart'],
  [/(oefen|practi|quiz|toets|test je|proef)/i, 'target'],
  [/(bewerk|verander|edit|change)/i, 'pencil'],
  [/(bouw|build|maak|make)/i, 'wrench'],
  [/(bewaar|opslaan|save|download)/i, 'save'],
  [/(open|kies een bestand|choose a file)/i, 'folder'],
  [/(vraag|ask|chat|maatje|buddy)/i, 'chat'],
  [/(inlog|log in|sign in|account|profiel|profile)/i, 'user'],
  [/(volgende|verder|next|continue|ga door|sla over|skip|→)/i, 'next'],
  [/(les\b|lessen|lesson|leer|learn|theorie|theory|hoofdstuk|chapter|uitleg|lees|read|begrip|term)/i, 'book'],
  [/(uitdaging|challenge|beloning|reward|badge)/i, 'star'],
  [/(idee|tip|hint)/i, 'bulb'],
];

/** Geeft knoppen zonder plaatje een passend icoon. Knoppen met een eigen plaatje of data-noicon blijven zoals ze zijn. */
export function decorate(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>('.btn:not([data-noicon]):not([data-ic])').forEach((b) => {
    b.dataset.ic = '';
    if (b.querySelector('svg, img, [aria-hidden="true"]')) return;
    const text = (b.textContent ?? '').trim();
    if (text.length <= 2) return;
    const hit = RULES.find(([re]) => re.test(text));
    if (hit) b.insertAdjacentHTML('afterbegin', icon(hit[1]));
  });
}

/** Houdt een stuk van de pagina in de gaten en geeft nieuwe knoppen meteen een icoon. */
export function watchIcons(root: HTMLElement): void {
  decorate(root);
  new MutationObserver(() => decorate(root)).observe(root, { childList: true, subtree: true });
}
