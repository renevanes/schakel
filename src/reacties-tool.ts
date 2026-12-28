/** Het knopje Reageer in de lesbalk (los van reacties.ts, zodat de lesbalk geen schermcode laadt). */
import { icon } from './icons.ts';
import { t } from './i18n.ts';
import { GISCUS, category, lessonKey } from './reacties-core.ts';

export const TITLE_KEY = 'schakel.reactie-les';

/** Het knopje Reageer in de lesbalk: een link naar de reacties bij deze les. Zonder giscus-instellingen is het er niet. */
export function reactTool(): string {
  const key = lessonKey(location.hash), label = t('Reageer op deze les');
  if (!key || !category(GISCUS, false)) return '';
  return '<a class="les-tool les-react" href="#reacties-' + key + '" data-react aria-label="' + label + '" title="' + label + '">' + icon('chat') + '<span class="les-more-label">' + label + '</span></a>';
}
if (typeof document !== 'undefined') document.addEventListener('click', (e) => {
  if (!(e.target as Element | null)?.closest?.('[data-react]')) return;
  const title = document.querySelector('.lestop .les-title')?.textContent?.trim();
  try { sessionStorage.setItem(TITLE_KEY, JSON.stringify({ key: lessonKey(location.hash), title })); } catch { /* de titel is een extraatje */ }
});

