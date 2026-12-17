/**
 * Het blok Denkpuzzel bij een hoofdstuk op de padpagina en op het scherm van een hoofdstuk.
 * Laden per pad: de puzzels zelf (content/denkpuzzels.ts) komen pas binnen als er een blok getekend wordt;
 * tot dan staat er een leeg, verborgen blok dat daarna wordt ingevuld.
 */
import type { Denkpuzzel } from './content/denkpuzzels';
import { icon } from './icons';
import { lang, t } from './i18n';
import { store } from './shared';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const gameKey = (key: string): string => 'denkpuzzel-' + key;
export const puzzleSolved = (key: string): boolean => !!store.games?.[gameKey(key)];
export const puzzleHref = (key: string): string => '#denkpuzzel-' + key.replace('/', '-');

let PUZZELS: Record<string, Denkpuzzel> | undefined;
let loading: Promise<void> | undefined;
const load = (): Promise<void> => (loading ??= import('./content/denkpuzzels').then((m) => {
  PUZZELS = m.DENKPUZZELS;
  for (const el of document.querySelectorAll<HTMLElement>('[data-dp-slot]')) el.outerHTML = puzzleBlockFor(el.dataset.dpSlot ?? '');
}));

function puzzleBlockFor(key: string): string {
  const p = PUZZELS?.[key];
  if (!p) return '';
  const done = puzzleSolved(key);
  return '<a class="chapter-puzzle' + (done ? ' is-done' : '') + '" href="' + puzzleHref(key) + '">' + icon(done ? 'check' : 'bulb') +
    '<span><small>' + t('Denkpuzzel') + (done ? ' · ' + t('opgelost') : '') + '</small><b>' + w(p.titel) + '</b></span><span class="go">' + (done ? t('Bekijk') : t('Probeer')) + '</span></a>';
}

/** Het blok bij een hoofdstuk, of een plek die wordt ingevuld zodra de puzzels geladen zijn. */
export function puzzleBlock(pad: string, hoofdstuk: string): string {
  const key = pad + '/' + hoofdstuk;
  if (PUZZELS) return puzzleBlockFor(key);
  void load();
  return '<span data-dp-slot="' + key + '" hidden></span>';
}
