/** De bouwopdrachten als lijst, voor de padpagina Computer bouwen en Samen maken. Elke opdracht opent het vrije proefbord. */
import { boardGoals, goalSlug } from './bouwopdrachten.ts';
import { t } from './i18n.ts';
import { store } from './shared.ts';

export function goalsSection(): string {
  const goals = boardGoals(), done = goals.filter((g) => store.done[goalSlug(g)]).length;
  const row = (g: ReturnType<typeof boardGoals>[number], i: number) => {
    const ok = !!store.done[goalSlug(g)];
    return '<li><a href="#proefbord-' + i + '" class="' + (ok ? 'done' : '') + '"><span class="n">' + (ok ? '✓' : i + 1) + '</span><span><b>' + g.title + '</b><small>' + (g.level === 'computer' ? t('Met blokjes') + ' · ' : '') + g.hint + '</small></span></a></li>';
  };
  return '<section class="card stack" id="bouwopdrachten"><h2>' + t('Bouwopdrachten') + '</h2><p>' + t('Opdrachten zonder stappenplan. Je bouwt zelf op het proefbord en Schakel rekent na of het klopt. De eerste knop die je neerzet is A, het eerste lampje is lampje 1.') + '</p>' +
    '<p class="note">' + done + t(' van ') + goals.length + t(' gehaald.') + '</p><ol class="path">' + goals.map(row).join('') + '</ol></section>';
}
