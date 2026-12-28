/**
 * Overzichten zonder lange lijsten (wens Rene, 24 dec 2026): een lijst toont steeds evenveel vakjes, en met Vorige en Volgende
 * komen de andere op dezelfde plek. Een knop die de lijst langer maakt (Meer, Toon alles) gebruiken we niet.
 * Welke bladzijde of welk tabblad openstaat, staat in de geschiedenis van de browser: met Terug kom je op dezelfde plek uit.
 */
import { t } from './i18n.ts';
import { icon } from './icons.ts';
import './blader.css';

type Stand = Record<string, unknown>;
/** Wat er op dit scherm openstond, of het begin. */
export function standVan<T>(key: string, begin: T): T {
  const s = (history.state as { stand?: Stand } | null)?.stand;
  return s && key in s ? s[key] as T : begin;
}
export function zetStand(key: string, waarde: unknown): void {
  const oud = history.state as { stand?: Stand } | null;
  history.replaceState({ ...oud, stand: { ...oud?.stand, [key]: waarde } }, '');
}

/** Zoveel vakjes per bladzijde: op een telefoon, een tablet en een breed scherm. */
export interface Per { smal: number; midden: number; breed: number }
const VAKJES: Per = { smal: 4, midden: 6, breed: 8 };
const perBlad = (p: Per): number => (matchMedia('(min-width: 1000px)').matches ? p.breed : matchMedia('(min-width: 700px)').matches ? p.midden : p.smal);

/** Zet de lijst in host, één bladzijde tegelijk. begin: terug naar de eerste bladzijde, zoals na een ander filter. */
export function blader<T>(host: HTMLElement, key: string, lijst: readonly T[], teken: (deel: T[]) => string, { per = VAKJES, begin = false }: { per?: Per; begin?: boolean } = {}): void {
  const n = perBlad(per), bladen = Math.max(1, Math.ceil(lijst.length / n));
  if (begin) zetStand(key, 0);
  const knop = (stap: number, naam: string, ico: string): string => '<button type="button" class="btn" data-blad="' + stap + '" aria-label="' + naam + '">' + (stap < 0 ? icon(ico) : '') + '<span class="blad-naam">' + naam + '</span>' + (stap < 0 ? '' : icon(ico)) + '</button>';
  host.innerHTML = '<div class="blad"></div>' + (bladen > 1 ? '<nav class="blad-knoppen" aria-label="' + t('Bladeren') + '">' + knop(-1, t('Vorige'), 'back') + '<span role="status"></span>' + knop(1, t('Volgende'), 'next') + '</nav>' : '');
  const blad = host.querySelector<HTMLElement>('.blad')!;
  let hoogste = 0;
  const toon = (): number => {
    const nr = Math.min(bladen - 1, Math.max(0, standVan(key, 0)));
    blad.innerHTML = teken(lijst.slice(nr * n, (nr + 1) * n));
    if (bladen > 1) {
      host.querySelector('.blad-knoppen [role="status"]')!.textContent = nr + 1 + t(' van ') + bladen;
      host.querySelector<HTMLButtonElement>('[data-blad="-1"]')!.disabled = nr === 0;
      host.querySelector<HTMLButtonElement>('[data-blad="1"]')!.disabled = nr === bladen - 1;
      /* De knoppen blijven op hun plek, ook als een bladzijde korter is. */
      hoogste = Math.max(hoogste, blad.offsetHeight);
      blad.style.minHeight = hoogste + 'px';
    }
    return nr;
  };
  toon();
  host.querySelector<HTMLElement>('.blad-knoppen')?.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-blad]');
    if (!b) return;
    zetStand(key, Math.min(bladen - 1, Math.max(0, standVan(key, 0))) + Number(b.dataset.blad));
    toon();
    if (b.disabled) host.querySelector<HTMLElement>('[data-blad]:not(:disabled)')?.focus({ preventScroll: true });
    /* Begint de lijst boven het scherm, schuif dan terug naar het begin. */
    if (blad.getBoundingClientRect().top < 0) blad.scrollIntoView({ block: 'start' });
  });
}

export interface Tab { id: string; naam: string; icoon: string; vul: (el: HTMLElement) => void }
/** Delen van een scherm als tabs: één deel tegelijk in plaats van alles onder elkaar. */
export function tabbladen(host: HTMLElement, key: string, label: string, tabs: Tab[]): void {
  host.innerHTML = '<div class="otabs blad-tabs" role="tablist" aria-label="' + label + '">' + tabs.map((x) => '<button type="button" role="tab" id="' + key + '-' + x.id + '" aria-controls="' + key + '-vak" data-tabblad="' + x.id + '">' + icon(x.icoon) + x.naam + '</button>').join('') + '</div>' +
    '<div class="stack blad-vak" role="tabpanel" id="' + key + '-vak"></div>';
  const vak = host.querySelector<HTMLElement>('[role="tabpanel"]')!;
  const kies = (): void => {
    const tab = tabs.find((x) => x.id === standVan(key, '')) ?? tabs[0];
    host.querySelectorAll<HTMLElement>('[data-tabblad]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tabblad === tab.id)));
    vak.setAttribute('aria-labelledby', key + '-' + tab.id);
    vak.innerHTML = '';
    tab.vul(vak);
  };
  host.querySelector('[role="tablist"]')!.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tabblad]');
    if (b) { zetStand(key, b.dataset.tabblad); kies(); }
  });
  kies();
}
