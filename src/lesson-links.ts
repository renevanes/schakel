/** Lesadressen staan geheel in het fragment, ook op GitHub Pages en in de Android-app. */
import { icon } from './icons';
import { t } from './i18n';

export type WorkMode = 'real' | 'digital';
export type LessonAddress = { base: string; step?: string; work?: WorkMode };

export function readLessonAddress(hash: string): LessonAddress {
  const [base, raw] = hash.replace(/^#/, '').split('?', 2);
  const params = new URLSearchParams(raw);
  const step = params.get('stap'), work = params.get('werk');
  return { base, ...(step && /^[a-z0-9-]+$/.test(step) ? { step } : {}), ...(work === 'real' || work === 'digital' ? { work } : {}) };
}

export function lessonHref(base: string, step?: string, work?: WorkMode): string {
  const params = new URLSearchParams();
  if (step && step !== 'overzicht') params.set('stap', step);
  if (work) params.set('werk', work);
  return '#' + base + (params.size ? '?' + params : '');
}

/** Kaartnamen zijn onafhankelijk van taal, uitlegtempo en het gekozen uitleg­niveau. */
export const stepKey = (name: string, index?: number): string => name + (index === undefined ? '' : '-' + (index + 1));
export const stepIndex = (key: string | undefined, name: string, count: number): number => {
  const match = new RegExp('^' + name + '-([1-9]\\d*)$').exec(key ?? '');
  const i = match ? Number(match[1]) - 1 : -1;
  return i >= 0 && i < count ? i : -1;
};

let active: { base: string; open: (address: LessonAddress) => void } | undefined;
export const openInsideLesson = (): boolean => {
  const address = readLessonAddress(location.hash);
  if (!active || address.base !== active.base) return false;
  active.open(address);
  return true;
};
export const leaveLessonLinks = (): void => { active = undefined; };
export function useLessonLinks(base: string, open: (address: LessonAddress) => void) {
  active = { base, open };
  return {
    href: (step?: string, work?: WorkMode) => lessonHref(base, step, work),
    update(step?: string, work?: WorkMode, replace = false) {
      const href = lessonHref(base, step, work);
      if (location.hash !== href) history[replace ? 'replaceState' : 'pushState'](history.state, '', href);
    },
  };
}

export const stepShare = (href: string, label?: string): string =>
  '<a class="step-share link" data-copy-step href="' + href.replace(/&/g, '&amp;') + '" aria-label="' + (label ?? t('Kopieer staplink')) + '" title="' + t('Kopieer staplink') + '">' +
  icon('share') + (label ? '<span class="sr">' + label + '</span>' : '<span>' + t('Kopieer staplink') + '</span>') + '</a>';

export function handleStepCopy(e: MouseEvent): void {
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-copy-step]');
  if (!a || !navigator.clipboard?.writeText) return; // Blijft een gewone link als delen niet beschikbaar is.
  e.preventDefault();
  void navigator.clipboard.writeText(a.href).then(() => {
    const status = a.parentElement?.querySelector<HTMLElement>('[data-step-status]');
    if (status) status.textContent = t('Staplink gekopieerd');
    else { a.classList.add('copied'); a.title = t('Staplink gekopieerd'); }
  }).catch(() => { location.hash = a.hash; });
}
export const stepToolbar = (href: string): string =>
  '<div class="step-tools">' + stepShare(href) + '<span role="status" data-step-status></span></div>';

/** In langere opdrachten wijst het adres één handeling aan, zonder een tweede werkbank te openen. */
export function jumpToLessonItem(item: HTMLElement | null): void {
  if (!item) return;
  item.setAttribute('tabindex', '-1');
  requestAnimationFrame(() => {
    if (!item.isConnected || item.closest('[hidden]')) return;
    item.scrollIntoView({ block: 'center', behavior: 'instant' });
    item.focus({ preventScroll: true });
  });
}
