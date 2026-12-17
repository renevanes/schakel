/**
 * Hoe ver je in één les bent: welke schermen je al hebt gezien, en of je de les tot het eind hebt bekeken
 * terwijl er nog vragen open staan (wens Rene, 14 dec 2026). Zo kun je de vragen overslaan, meteen door naar
 * de volgende les, en later zien wat je nog moet doen.
 */
import { C, save, store } from './shared';
import { t } from './i18n';
import { icon } from './icons';
import { findCodeLesson } from './paths';
import type { LesPlek } from './les-plek';
import { buildThumb, codeThumb, kijkThumb } from './item-art';
import { questionStatus, type Question } from './question-core';
import { attemptFor } from './question-view';

/** Onthoud dat je dit scherm van de les hebt gezien. */
export function markViewed(slug: string, key: string): void {
  const list = ((store.viewed ??= {})[slug] ??= []);
  if (list.includes(key)) return;
  list.push(key); save(false);
}

/** De les is tot het eind bekeken, maar nog niet af: open is het aantal vragen dat nog open staat, of -1 als het nakijken nog moet. */
export function markLooked(slug: string, open: number): void {
  if (store.done[slug]) { if (store.looked?.[slug] !== undefined) { delete store.looked[slug]; save(false); } return; }
  if (store.looked?.[slug] === open) return;
  (store.looked ??= {})[slug] = open === 0 ? 1 : open; save();
}

/** Alleen bijwerken als de les al op Bekeken staat: na elke vraag die je later alsnog beantwoordt. */
export function updateLooked(slug: string, open: number): void {
  if (store.looked?.[slug] !== undefined) { if (open <= 0 || store.done[slug]) { delete store.looked[slug]; save(false); } else markLooked(slug, open); }
}

/** Hoe de vragen van een les ervoor staan. */
export function questionCounts(bank: string, qs: readonly Question[]): { total: number; answered: number; correct: number } {
  const st = qs.map(q => questionStatus(q, attemptFor(bank, q)));
  return { total: qs.length, answered: st.filter(s => s !== 'unanswered').length, correct: st.filter(s => s === 'correct' || s === 'improved').length };
}


/**
 * Het blok Zo ver ben je op het voorblad: per deel hoeveel schermen je hebt gezien, en hoeveel vragen je hebt beantwoord.
 * Alleen als je al begonnen bent en de les nog niet helemaal af is.
 */
export function viewSummary(slug: string, parts: { label: string; keys: string[] }[], questions?: { total: number; answered: number; correct: number }, questionsHref?: string): string {
  const seen = new Set(store.viewed?.[slug] ?? []);
  if (!seen.size && !questions?.answered) return '';
  const rows = parts.filter(p => p.keys.length).map(p => {
    const n = p.keys.filter(k => seen.has(k)).length, all = n === p.keys.length;
    return '<li class="' + (all ? 'is-seen' : n ? 'is-part' : 'is-open') + '">' + icon(all ? 'check' : n ? 'eye' : 'next') + '<span><b>' + p.label + '</b> · ' +
      (p.keys.length === 1 ? (all ? t('bekeken') : t('nog niet bekeken')) : n + t(' van ') + p.keys.length + ' ' + t('bekeken')) + '</span></li>';
  });
  if (questions?.total) {
    const all = questions.answered === questions.total;
    rows.push('<li class="' + (all ? 'is-seen' : questions.answered ? 'is-part' : 'is-open') + '">' + icon('quiz') + '<span><b>' + t('Vragen') + '</b> · ' +
      questions.answered + t(' van ') + questions.total + ' ' + t('beantwoord') + (questions.answered ? ', ' + questions.correct + ' ' + t('goed') : '') + '</span></li>');
  }
  const open = questions && questions.total > questions.answered;
  return '<div class="card stack view-summary"><h2>' + t('Zo ver ben je') + '</h2><ul class="plain view-parts">' + rows.join('') + '</ul>' +
    (open && questionsHref ? '<a class="btn" href="' + questionsHref + '">' + icon('quiz') + t('Maak de vragen') + '</a>' : '') + '</div>';
}

/** Het einde van een les met zijn plek: de volgende les van de ingang of het pad, of waarom er geen volgende is. */
export const plekEinde = (p: LesPlek): string => nextUpNote(p.volgende, p.volgende ? p.eindNoot : '', p.eindNoot);

/**
 * Het einde van een les: welke les hierna komt, als grote tegel met het plaatje van die les (wensen Rene, 15 dec 2026).
 * Met een adres is de hele tegel een link; de knop Volgende les staat daarnaast in de balk onderin.
 */
export function nextUpNote(next: { title: string; slug?: string; art?: string; href?: string } | undefined, open = '', end = t('Dit was de laatste les van dit pad.')): string {
  if (!next) return '<div class="card stack next-up">' + (open ? '<p>' + open + '</p>' : '') + '<p class="note">' + end + '</p></div>';
  const art = next.art ?? (next.slug ? lessonThumb(next.slug) : '');
  const inner = (art || '<span class="next-up-ic">' + icon('next') + '</span>') + '<span class="next-up-text"><small>' + t('Volgende les') + '</small><b>' + next.title + '</b></span>' + (next.href ? '<span class="next-up-go" aria-hidden="true">' + icon('next') + '</span>' : '');
  return (open ? '<p class="note">' + open + '</p>' : '') + (next.href ? '<a class="card next-up is-next" href="' + next.href + '">' + inner + '</a>' : '<div class="card next-up is-next">' + inner + '</div>');
}

/** Het plaatje van een les, waar hij ook staat: bouwles, programmeerles of kijkles. */
export function lessonThumb(slug: string): string {
  const L = C.lessons.find((x) => x.slug === slug);
  if (L) return buildThumb(L);
  const code = findCodeLesson(slug);
  if (code) return codeThumb(code.lesson);
  return kijkThumb(slug);
}

/** Kort label bij een bekeken les: wat er nog open staat. */
export const lookedOpen = (open: number): string => open < 0 ? t('nog nakijken') : open === 1 ? t('1 vraag open') : open + t(' vragen open');

/** De zin op het eindscherm: wat er nog open staat en waar je het later terugvindt. */
export const lookedOpenText = (open: number): string =>
  (open === 1 ? t('Eén vraag is nog niet beantwoord of nog niet goed.') : open + t(' vragen zijn nog niet beantwoord of nog niet goed.')) + ' ' +
  t('Maak ze hieronder, of later: op het voorblad van de les zie je wat nog open staat.');
