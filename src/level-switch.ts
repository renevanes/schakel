/** Het knopje Uitleg bovenaan een les en de knop Zeg het makkelijker. Zie levelSwitch en easierButton in levels.ts. */
import { easierLevel, levelOf, levelSwitch, type Level } from './levels.ts';
import { levelFor, setLessonLevel } from './shared.ts';

/** Verwerk een tik op het knopje Uitleg, een niveau in het menu of Zeg het makkelijker. Geeft true als de tik hierover ging. */
export function levelClick(b: HTMLElement, key: string, after: (l: Level) => void): boolean {
  const d = b.dataset;
  if ('levelOpen' in d) {
    const menu = b.nextElementSibling as HTMLElement, open = menu.hidden;
    menu.hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    if (open) menu.querySelector<HTMLElement>('[aria-checked="true"]')?.focus({ preventScroll: true });
    return true;
  }
  let to: Level | undefined;
  if (d.lessonLevel) to = levelOf(d.lessonLevel);
  else if ('easier' in d) to = easierLevel(levelFor(key));
  else return false;
  const sw = document.querySelector('.level-switch');
  if (to) {
    setLessonLevel(key, to);
    if (sw) sw.outerHTML = levelSwitch(to);
    after(to);
  } else sw?.querySelector('.level-menu')?.setAttribute('hidden', '');
  return true;
}

/** Het menu gaat dicht als je ergens anders tikt of op Escape drukt. */
export function closeLevelMenu(e: Event): void {
  const sw = document.querySelector('.level-switch');
  if (!sw || (e instanceof KeyboardEvent ? e.key !== 'Escape' : sw.contains(e.target as Node))) return;
  const menu = sw.querySelector<HTMLElement>('.level-menu');
  if (menu && !menu.hidden) { menu.hidden = true; sw.querySelector('[data-level-open]')?.setAttribute('aria-expanded', 'false'); }
}
document.addEventListener('click', closeLevelMenu);
document.addEventListener('keydown', closeLevelMenu);
