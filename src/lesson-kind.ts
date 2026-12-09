import { icon } from './icons';
import { t } from './i18n';

const kinds = {
  doel: ['target', () => t('Lesdoel')],
  uitleg: ['book', () => t('Uitleg')],
  probeer: ['press', () => t('Zelf proberen')],
  vraag: ['chat', () => t('Checkvraag')],
  bouw: ['wrench', () => t('Bouwopdracht')],
  test: ['check', () => t('Test je bouwsel')],
  extra: ['bulb', () => t('Weetjes en verdieping')],
  klaar: ['next', () => t('Afronding')],
} as const;
export type LessonKind = keyof typeof kinds;
export const kindName = (kind: LessonKind): string => kinds[kind][1]();
export const kindTag = (kind: LessonKind, name?: string): string =>
  '<span class="lesson-kind kind-' + kind + '">' + icon(kinds[kind][0]) + (name ?? kindName(kind)) + '</span>';

export const workModes = (digital: boolean, extra = ''): string =>
  '<div class="work-modes" role="group" aria-label="' + t('Hoe werk je aan deze stap?') + '">' +
  '<button type="button" class="btn" data-work="real" aria-pressed="' + !digital + '">' + icon('wrench') + t('Met echte onderdelen') + '</button>' +
  '<button type="button" class="btn" data-work="digital" aria-pressed="' + digital + '">' + icon('grid') + t('Op het scherm') + '</button>' + extra + '</div>';

/** Eén stop in de stappenstrook bovenaan een les: een rondje met het icoon van de soort kaart. */
export type StripStop = { kind: LessonKind; label: string; href?: string; data?: string; mini?: boolean; name?: string };

/**
 * De stappenstrook: zonder uitklappen zie je waar je bent in de les.
 * Klaar is gevuld, waar je nu bent licht op, en tikken op een rondje brengt je erheen.
 * Een stop met href wordt een link, anders een knop met data-strip (voor lessen die zelf de fase bijhouden).
 */
export function lessonStrip(stops: StripStop[], now: number, label: string): string {
  return '<nav class="lesson-strip" aria-label="' + label + '"><ol>' + stops.map((stop, n) => {
    const name = (n + 1) + '. ' + (stop.name ?? kindName(stop.kind) + (stop.label ? ': ' + stop.label : ''));
    const attrs = ' class="strip-stop kind-' + stop.kind + (stop.mini ? ' strip-mini' : '') + '" title="' + name.replace(/"/g, '&quot;') + '"' + (stop.data ?? '');
    const inner = icon(kinds[stop.kind][0]) + '<span class="sr">' + name + '</span>';
    return '<li' + (n < now ? ' class="is-done"' : '') + '>' + (stop.href ?
      '<a href="' + stop.href + '"' + attrs + (n === now ? ' aria-current="step"' : '') + '>' + inner + '</a>' :
      '<button type="button" data-strip="' + n + '"' + attrs + (n === now ? ' aria-current="step"' : '') + '>' + inner + '</button>') + '</li>';
  }).join('') + '</ol><p class="strip-now" aria-hidden="true"></p></nav>';
}

/** Zet in een strook die er al staat de huidige stop en de tekst eronder goed. */
export function markStrip(root: ParentNode, now: number): void {
  const items = [...root.querySelectorAll<HTMLElement>('.lesson-strip li')];
  items.forEach((item, n) => {
    item.classList.toggle('is-done', n < now);
    const stop = item.firstElementChild!;
    if (n === now) stop.setAttribute('aria-current', 'step'); else stop.removeAttribute('aria-current');
  });
  /* Een lange strook schuift opzij zodat de huidige stop in het midden staat, zonder de pagina zelf te verschuiven. */
  const list = root.querySelector<HTMLElement>('.lesson-strip ol'), at = items[now];
  if (list && at && list.scrollWidth > list.clientWidth) list.scrollLeft = at.offsetLeft - list.offsetLeft - (list.clientWidth - at.offsetWidth) / 2;
  const text = root.querySelector('.lesson-strip .strip-now'), current = items[now]?.querySelector('.sr');
  if (text && current) text.textContent = (now + 1) + ' / ' + items.length + ' · ' + current.textContent!.replace(/^\d+\. /, '');
}

/** Een kaart uit de theorie van een les. */
export type TheoryItem = { kind: LessonKind; label: string; html: string; mount?: (root: HTMLElement) => void };
/** Rustig: alle uitleg. Snel: de uitleg overslaan, de checkvraag blijft. */
export type Pace = 'rustig' | 'snel';
/** Bij Snel sla je uitleg en proefjes over; vragen blijven staan. */
export const skipped = (item: { kind: LessonKind }, now: Pace): boolean => now === 'snel' && item.kind !== 'vraag';
