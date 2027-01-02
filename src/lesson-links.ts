/** Lesadressen staan geheel in het fragment, ook op GitHub Pages en in de Android-app. */
import { t } from './i18n.ts';

export type WorkMode = 'real' | 'digital';
/** via: de ingang waarlangs je de les opende (src/les-plek.ts), zoals vraag-video, route-beveiliging of les-<slug>.<stap>. */
export type LessonAddress = { base: string; step?: string; work?: WorkMode; via?: string };

/** De lessen die met ?stap= of ?via= op een vaste stap opengaan. Een nieuw soort les hoort hier ook in (tests/lesson-links.test.ts). */
export const LES_MET_STAPPEN = /^(code-|pc-|ai-|pcb-|net-|reken-|diep-|vak-|verhaal-|geschiedenis-|toekomst-|idee-|prog-|app-|data-|maak-|bev-|ruimte-|energie-|wis-|eigen-|bib-|lesmaker-les-)/;

export function readLessonAddress(hash: string): LessonAddress {
  const [base, raw] = hash.replace(/^#/, '').split('?', 2);
  const params = new URLSearchParams(raw);
  const step = params.get('stap'), work = params.get('werk'), old = params.get('vraag');
  /* Oude links met ?vraag=<vraag> werken nog: dat is nu de ingang vraag-<vraag>. */
  const via = params.get('via') ?? (old ? 'vraag-' + old : null);
  return { base, ...(via && /^[a-z0-9.-]+$/.test(via) ? { via } : {}), ...(step && /^[a-z0-9-]+$/.test(step) ? { step } : {}), ...(work === 'real' || work === 'digital' ? { work } : {}) };
}

export function lessonHref(base: string, step?: string, work?: WorkMode, via?: string): string {
  const params = new URLSearchParams();
  if (step && step !== 'overzicht') params.set('stap', step);
  if (work) params.set('werk', work);
  if (via) params.set('via', via);
  return '#' + base + (params.size ? '?' + params : '');
}

/** Kaartnamen zijn onafhankelijk van taal, uitlegtempo en het gekozen uitleg­niveau. */
export const stepKey = (name: string, index?: number): string => name + (index === undefined ? '' : '-' + (index + 1));
export const stepIndex = (key: string | undefined, name: string, count: number): number => {
  const match = new RegExp('^' + name + '-([1-9]\\d*)$').exec(key ?? '');
  const i = match ? Number(match[1]) - 1 : -1;
  return i >= 0 && i < count ? i : -1;
};

let active: { base: string; via?: string; open: (address: LessonAddress) => void } | undefined;
export const openInsideLesson = (): boolean => {
  const address = readLessonAddress(location.hash);
  if (!active || address.base !== active.base || address.via !== active.via) return false;
  active.open(address);
  return true;
};
// Ga verder op Start kan zo terug naar de gekozen reeks, tot iemand een andere les opent.
let recent: { base: string; question: string } | undefined;
export const recentQuestion = () => recent;
export const leaveLessonLinks = (): void => { active = undefined; };
export function useLessonLinks(base: string, open: (address: LessonAddress) => void, via?: string) {
  active = { base, open, via };
  recent = via?.startsWith('vraag-') ? { base, question: via.slice(6) } : undefined;
  return {
    href: (step?: string, work?: WorkMode) => lessonHref(base, step, work, via),
    update(step?: string, work?: WorkMode, replace = false) {
      const href = lessonHref(base, step, work, via);
      if (location.hash !== href) history[replace ? 'replaceState' : 'pushState'](history.state, '', href);
    },
  };
}

/**
 * Het deel-icoon bovenin een les deelt het adres van de stap waar je nu bent.
 * Met de deelknop van het toestel als die er is, anders gaat de link naar het klembord. Geen pop-ups of nieuwe vensters.
 */
export function handleStepCopy(e: MouseEvent): void {
  const b = (e.target as Element | null)?.closest<HTMLElement>('[data-share-step]');
  if (!b) return;
  const say = b.closest('.lestop-row')?.querySelector<HTMLElement>('.les-tool-say');
  const tell = (text: string) => {
    if (!say) return;
    say.textContent = text;
    say.classList.add('show');
    window.setTimeout(() => { say.classList.remove('show'); }, 2400);
  };
  const url = location.href, title = document.querySelector('.les-title')?.textContent ?? document.title;
  if (navigator.share) { navigator.share({ title, url }).catch(() => { /* afgebroken */ }); return; }
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => tell(t('Link naar deze stap gekopieerd')), () => tell(t('Kopiëren lukt hier niet')));
  else tell(t('Kopiëren lukt hier niet'));
}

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
