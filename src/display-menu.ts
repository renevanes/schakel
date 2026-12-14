import { DISPLAY_CHOICES, getDisplay, saveDisplay, type DisplaySetting } from './display-settings';
import { lang, setLang, t } from './i18n';
import { refreshVoices, speechMenuRows } from './speech-view';
import changelog from '../changelog.json';

const VERSION = (changelog as { version: string }[])[0].version;

/**
 * Het knopje Weergave en taal, in de kop van elk scherm en in de vaste lesbalk: taal, licht of donker, contrast,
 * tekstgrootte, leesletter en beweging, zonder de les te verlaten. Dezelfde keuzes als op Meer > Weergave en leesbaarheid (#weergave).
 * Onderaan staat de versie met Wat is er nieuw (keuze Rene, 14 dec 2026: taal en versie in dit menu, niet als losse knoppen).
 */
const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** Half licht, half donker: het teken voor weergave en contrast. */
export const displayIcon = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg>';

function rows(): { key: DisplaySetting; name: string; labels: string[] }[] {
  return [
    { key: 'theme', name: t('Kleuren'), labels: [t('Toestel'), t('Licht'), t('Donker')] },
    { key: 'contrast', name: t('Contrast'), labels: [t('Gewoon'), t('Meer')] },
    { key: 'size', name: t('Tekstgrootte'), labels: [t('Normaal'), t('Groot'), t('Extra groot')] },
    { key: 'font', name: t('Letter'), labels: [t('Schakel'), t('Leesletter')] },
    { key: 'motion', name: t('Beweging'), labels: [t('Toestel'), t('Minder')] },
  ];
}

function menuBody(): string {
  const now = getDisplay();
  const language = '<div class="display-row" role="radiogroup" aria-label="' + attr(t('Taal')) + ' · Language"><span>' + t('Taal') + ' · Language</span><div class="display-seg">' +
    (['nl', 'en'] as const).map((l) => '<button type="button" role="radio" lang="' + l + '" data-display-lang="' + l + '" aria-checked="' + (lang === l) + '">' + (l === 'nl' ? 'Nederlands' : 'English') + '</button>').join('') + '</div></div>';
  return '<p class="level-menu-head">' + t('Hoe wil je het zien?') + '</p>' + language + rows().map((r) =>
    '<div class="display-row" role="radiogroup" aria-label="' + attr(r.name) + '"><span>' + r.name + '</span><div class="display-seg">' +
    DISPLAY_CHOICES[r.key].map((c, n) => '<button type="button" role="radio" data-display-set="' + r.key + ':' + c + '" aria-checked="' + (now[r.key] === c) + '">' + r.labels[n] + '</button>').join('') +
    '</div></div>').join('') + speechMenuRows() + '<p class="note">' + t('Geldt voor heel Schakel in deze browser.') + '</p>' +
    '<p class="display-version"><span>' + t('Schakel bèta') + ' ' + VERSION + '</span> · <a href="#nieuw">' + t('Wat is er nieuw') + '</a></p>';
}

/** Het knopje met zijn menu, voor in .les-tools en in de kop. */
export function displaySwitch(): string {
  const label = t('Weergave en taal');
  return '<div class="display-switch"><button type="button" class="les-tool" data-display-open aria-expanded="false" aria-haspopup="true" aria-label="' + attr(label) + '" title="' + attr(label) + '">' + displayIcon + '</button>' +
    '<div class="level-menu display-menu" hidden>' + menuBody() + '</div></div>';
}

function close(sw: Element): void {
  const menu = sw.querySelector<HTMLElement>('.display-menu');
  if (menu && !menu.hidden) { menu.hidden = true; sw.querySelector('[data-display-open]')?.setAttribute('aria-expanded', 'false'); }
}

/** Een tik op het knopje of een keuze in het menu. Elders tikken of Escape doet het menu dicht. */
if (typeof document !== 'undefined') document.addEventListener('click', (e) => {
  const target = e.target as Element | null;
  if (!target) return;
  const sw = target.closest('.display-switch');
  document.querySelectorAll('.display-switch').forEach((x) => { if (x !== sw) close(x); });
  if (!sw) return;
  if (target.closest('a[href]')) { close(sw); return; }
  const b = target.closest<HTMLElement>('button');
  if (!b) return;
  if ('displayOpen' in b.dataset) {
    const menu = sw.querySelector<HTMLElement>('.display-menu')!, open = menu.hidden;
    menu.hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    if (open) { refreshVoices(menu); menu.querySelector<HTMLElement>('[aria-checked="true"]')?.focus({ preventScroll: true }); }
  } else if (b.dataset.displayLang === 'nl' || b.dataset.displayLang === 'en') {
    if (b.dataset.displayLang !== lang) setLang(b.dataset.displayLang);
  } else if (b.dataset.displaySet) {
    const [key, value] = b.dataset.displaySet.split(':');
    saveDisplay({ ...getDisplay(), [key]: value });
    b.parentElement!.querySelectorAll('[role="radio"]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  } else return;
  e.stopPropagation();
});
if (typeof document !== 'undefined') document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('.display-switch').forEach(close);
});
