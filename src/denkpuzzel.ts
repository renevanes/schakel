/**
 * Denkpuzzel bij een hoofdstuk (keuze Rene, 16 dec 2026): één probleem zonder stappenplan, met twee hints en een uitwerking.
 * Adres #denkpuzzel-<pad>-<hoofdstuk>. Opgelost staat in store.games onder denkpuzzel-<pad>/<hoofdstuk>.
 */
import { DENKPUZZELS, type Denkpuzzel } from './content/denkpuzzels';
import { pathOf } from './paths';
import { isRight, readNumber } from './denkpuzzel-core';
import { icon } from './icons';
import { lang, t } from './i18n';
import { save, store, view } from './shared';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const gameKey = (key: string): string => 'denkpuzzel-' + key;

export const puzzleFor = (pad: string, hoofdstuk: string): Denkpuzzel | undefined => DENKPUZZELS[pad + '/' + hoofdstuk];
export const puzzleSolved = (key: string): boolean => !!store.games?.[gameKey(key)];
export const puzzleHref = (key: string): string => '#denkpuzzel-' + key.replace('/', '-');

/** Het blok bij een hoofdstuk op de padpagina en op het scherm van een hoofdstuk. */
export function puzzleBlock(pad: string, hoofdstuk: string): string {
  const key = pad + '/' + hoofdstuk, p = DENKPUZZELS[key];
  if (!p) return '';
  const done = puzzleSolved(key);
  return '<a class="chapter-puzzle' + (done ? ' is-done' : '') + '" href="' + puzzleHref(key) + '">' + icon(done ? 'check' : 'bulb') +
    '<span><small>' + t('Denkpuzzel') + (done ? ' · ' + t('opgelost') : '') + '</small><b>' + w(p.titel) + '</b></span><span class="go">' + (done ? t('Bekijk') : t('Probeer')) + '</span></a>';
}

export function renderDenkpuzzel(arg: string): void {
  const i = arg.indexOf('-'), pad = arg.slice(0, i), hoofdstuk = arg.slice(i + 1), key = pad + '/' + hoofdstuk, p = DENKPUZZELS[key], path = pathOf(pad);
  if (!p || !path) { location.replace('#leren'); return; }
  const back = '#pad-' + pad + '/' + hoofdstuk;
  let shown = 0, say = '', solved = puzzleSolved(key);
  const steps: [string, string][] = [[t('Hint 1'), w(p.hints[0])], [t('Hint 2'), w(p.hints[1])], [t('Uitwerking'), w(p.uitwerking)]];
  view.innerHTML = '<a class="back" href="' + back + '">← ' + path.title + '</a><section class="stack denkpuzzel"><p class="kicker">' + icon('bulb') + t('Denkpuzzel') + '</p><h1>' + w(p.titel) + '</h1>' +
    '<div class="card stack"><p class="dp-vraag">' + w(p.vraag) + '</p>' +
    '<form class="dp-form" data-form novalidate><label class="dp-label" for="dp-in">' + t('Jouw antwoord') + '</label><div class="row dp-row"><input id="dp-in" class="dp-in" type="text" inputmode="decimal" autocomplete="off" spellcheck="false">' +
    (p.eenheid ? '<span class="dp-unit">' + w(p.eenheid) + '</span>' : '') + '<button type="submit" class="btn primary">' + icon('check') + t('Kijk na') + '</button></div></form>' +
    '<p class="dp-say" data-say role="status"></p></div><div class="stack" data-help></div><div class="row" data-more></div></section>';
  const help = view.querySelector<HTMLElement>('[data-help]')!, more = view.querySelector<HTMLElement>('[data-more]')!, sayEl = view.querySelector<HTMLElement>('[data-say]')!;
  const draw = (): void => {
    sayEl.textContent = say;
    sayEl.className = 'dp-say' + (solved && say ? ' ok' : say ? ' bad' : '');
    help.innerHTML = steps.slice(0, shown).map(([h, x], n) => '<div class="card stack dp-help' + (n === 2 ? ' dp-uit' : '') + '"><h2>' + h + '</h2><p>' + x + '</p></div>').join('');
    const next = steps[shown];
    more.innerHTML = (next && !solved ? '<button type="button" class="btn" data-hint>' + icon(shown === 2 ? 'book' : 'bulb') + (shown === 2 ? t('Toon de uitwerking') : t('Geef een hint')) + '</button>' : '') +
      (solved && shown < 3 ? '<button type="button" class="btn" data-hint>' + icon('book') + t('Toon de uitwerking') + '</button>' : '') +
      '<a class="btn' + (solved ? ' primary' : '') + '" href="' + back + '">' + icon('list') + t('Naar het hoofdstuk') + '</a>';
  };
  view.querySelector<HTMLFormElement>('[data-form]')!.onsubmit = (e) => {
    e.preventDefault();
    const n = readNumber(view.querySelector<HTMLInputElement>('#dp-in')!.value, lang === 'en');
    if (n === undefined) { say = t('Vul een getal in.'); draw(); return; }
    if (isRight(p, n)) {
      solved = true; say = t('Goed! ') + (shown < 3 ? t('Kijk in de uitwerking hoe je het ook kunt zien.') : '');
      (store.games ??= {})[gameKey(key)] = 1; save();
    } else say = shown < 2 ? t('Nog niet. Een hint helpt je op weg.') : t('Nog niet. Kijk nog eens naar de hints.');
    draw();
  };
  more.onclick = (e) => {
    if (!(e.target as HTMLElement).closest('[data-hint]')) return;
    shown = solved ? 3 : Math.min(3, shown + 1); draw();
    help.lastElementChild?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  draw();
}
