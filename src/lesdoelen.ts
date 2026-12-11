/* Pagina Lesdoelen (#lesdoelen): welke kerndoelen digitale geletterdheid je met Schakel oefent, per pad.
 * Eén school en één kerndoel tegelijk in beeld, zodat de pagina kort blijft. */
import { GOALS, GOALS_DATE, GOALS_SOURCE, gaps, groupsOf, type Goal } from './content/lesdoelen';
import { PATHS } from './paths';
import { lang, t } from './i18n';
import { uiIcon, view } from './shared';
import './lesdoelen.css';

const w = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];
let school: Goal['school'] = 'po', group = '';

export function renderLesdoelen(): void {
  const groups = groupsOf(school);
  if (!groups.includes(group)) group = groups[0];
  const goals = GOALS.filter((g) => g.school === school && g.code.startsWith(group));
  const all = GOALS.filter((g) => g.school === school), good = all.length - gaps(school).length;
  const pathRow = ([key, cover, why]: Goal['paths'][number]) => {
    const p = PATHS.find((x) => x.key === key)!;
    return '<li class="pad-' + key + '"><a href="#pad-' + key + '"><span class="ld-dot" aria-hidden="true"></span><b>' + p.title + '</b></a>' +
      '<span class="ld-cover ld-' + cover + '">' + (cover === 'goed' ? t('Goed') : t('Deels')) + '</span><small>' + w(why) + '</small></li>';
  };
  view.innerHTML = '<section class="stack"><h1>' + t('Lesdoelen') + '</h1>' +
    '<p class="lead">' + t('Welke kerndoelen digitale geletterdheid je met Schakel oefent, en in welk pad.') + '</p>' +
    '<p class="note">' + t('Gebaseerd op de definitieve conceptkerndoelen van SLO (') + GOALS_DATE + t('). De wet die digitale geletterdheid verplicht maakt is in juni 2026 aangenomen; de kerndoelen zelf worden nog apart vastgesteld. De omschrijvingen hier zijn ingekort. ') +
    '<a href="' + GOALS_SOURCE + '" target="_blank" rel="noopener">' + t('Lees de volledige kerndoelen') + '</a></p></section>' +
    '<section class="card stack"><div class="otabs" role="tablist" aria-label="' + t('School') + '">' +
    ([['po', t('Basisschool')], ['vo', t('Middelbare school, onderbouw')]] as const).map(([id, label]) =>
      '<button type="button" role="tab" data-school="' + id + '" aria-selected="' + (school === id) + '">' + label + '</button>').join('') + '</div>' +
    '<p class="note">' + good + t(' van de ') + all.length + t(' doelen zijn goed gedekt, de rest deels.') + '</p>' +
    '<div class="chapter-tabs ld-tabs" role="tablist" aria-label="' + t('Kerndoel') + '">' + groups.map((n) =>
      '<button type="button" role="tab" data-group="' + n + '" aria-selected="' + (n === group) + '">' + t('Kerndoel ') + n + '</button>').join('') + '</div>' +
    '<ul class="ld-goals">' + goals.map((g) =>
      '<li><h2><span class="ld-code">' + g.code + '</span>' + w(g.title) + '</h2><p class="note">' + w(g.what) + '</p>' +
      '<ul class="ld-paths">' + g.paths.map(pathRow).join('') + '</ul></li>').join('') + '</ul></section>' +
    '<section class="card stack"><h2>' + uiIcon('over') + t('Wat Schakel nog niet goed dekt') + '</h2>' +
    '<p>' + t('Schakel leert vooral hoe techniek van binnen werkt. Sociale media, online gedrag en gezondheid komen maar kort aan bod. Gebruik daarvoor ook ander lesmateriaal.') + '</p>' +
    '<ul class="plain">' + gaps(school).map((g) => '<li><b>' + g.code + '</b> ' + w(g.title) + '</li>').join('') + '</ul></section>';
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-school], button[data-group]');
    if (!b) return;
    if (b.dataset.school) { school = b.dataset.school as Goal['school']; group = ''; }
    else group = b.dataset.group!;
    renderLesdoelen();
  };
}
