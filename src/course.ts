import { course, levels, type CourseChapter, type Level, type Words } from './content/course';
import { courseHash, parseCourseHash, practiceHash } from './course-route';
import { lang, t } from './i18n';
import { lessonById, save, store, view } from './shared';
import './course.css';

const word = (value: Words): string => value[lang === 'en' ? 1 : 0];
const escape = (value: string): string => value.replace(/[&<>"']/g, char =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]!);
const copy = (value: Words): string => escape(word(value));

const names: Record<Level, () => string> = {
  begrijpen: () => word(['Begrijpen','Understand']),
  verklaren: () => t('Verklaren'),
  ontwerpen: () => t('Ontwerpen'),
};
const studied = (ch: CourseChapter): boolean => store.course?.[ch.key] === true;
const built = (ch: CourseChapter): boolean => {
  const lesson = lessonById(ch.practice.lesson);
  return !!lesson && !!lesson.steps.length && store.done[lesson.slug] === true;
};

function status(ch: CourseChapter): string {
  return '<span class="course-status' + (studied(ch) ? ' is-done' : '') + '">' +
    (studied(ch) ? '✓ ' + t('Theorie afgerond') : t('Theorie nog te doen')) + '</span>' +
    (built(ch) ? '<span class="course-status is-done">✓ ' + t('Bouwles afgerond') + '</span>' : '');
}

export function courseOverview(): string {
  const done = course.filter(studied).length;
  const next = course.find(ch => !studied(ch)) ?? course[0];
  return '<section class="course-cover card stack" aria-labelledby="course-title">' +
    '<p class="course-tag">' + t('Doorlopende leerlijn') + '</p><h2 id="course-title">' + t('Van schakelaar tot computer') + '</h2>' +
    '<p>' + t('Lees in volgorde of kies een hoofdstuk. Bij iedere les kun je een bestaande proef doen en terugkomen bij je vraag. Je kunt ook verder lezen zonder onderdelen.') + '</p>' +
    '<div class="row"><a class="btn primary" href="#' + courseHash(next) + '">' + (done === course.length ? t('Lees opnieuw') : done ? t('Ga verder: ') + copy(next.title) : t('Begin met de leerlijn')) + '</a>' +
    '<span class="note">' + done + ' / ' + course.length + ' ' + t('hoofdstukken afgerond') + '</span></div></section>' +
    '<ol class="course-outline">' + course.map((chapter, i) =>
      '<li><a href="#' + courseHash(chapter) + '"><span class="course-step">' + (i + 1) + '</span><span><b>' + copy(chapter.title) +
      '</b><small>' + copy(chapter.goal) + '</small><span class="course-states">' + status(chapter) + '</span></span></a></li>').join('') + '</ol>';
}

const nav = (chapter: CourseChapter, current: Level) =>
  '<nav class="course-levels" aria-label="' + t('Kies je diepgang') + '">' + levels.map((level, index) =>
    '<a href="#' + courseHash(chapter, level) + '"' + (current === level ? ' aria-current="true"' : '') + '><small>' +
    (index + 1) + '</small><span>' + names[level]() + '</span></a>').join('') + '</nav>';

export function renderCourse(hash: string): boolean {
  const stop = parseCourseHash(hash);
  if (!stop) return false;
  const { chapter: ch, level } = stop;
  const i = course.indexOf(ch), next = course[i + 1], previous = course[i - 1];
  const lesson = lessonById(ch.practice.lesson);
  const target = lesson ? '<a class="btn primary" href="#' + practiceHash(ch, level) + '">' +
    (lesson.steps.length ? t('Open bouwopdracht: ') : t('Open simulatie: ')) + escape(lesson.title) + '</a>' : '';

  view.innerHTML = '<div class="course stack"><div class="lesbar"><a class="back" href="#theorie">' + t('← Hele leerlijn') +
    '</a><span>' + t('Hoofdstuk ') + (i + 1) + ' / ' + course.length + '</span></div>' +
    '<header class="course-cover card stack"><p class="course-tag">' + t('Van schakelaar tot computer') + '</p><h1>' +
    copy(ch.title) + '</h1><p class="lead">' + copy(ch.goal) + '</p></header>' +
    nav(ch, level) +
    '<section class="card stack course-explain" aria-labelledby="course-explain"><h2 id="course-explain">' +
    names[level]() + '</h2><ul class="course-flow" aria-label="' + t('De bouwblokken in deze les') + '">' +
    ch.flow.map(part => '<li>' + copy(part) + '</li>').join('') + '</ul>' +
    ch.text[level].map(line => '<p>' + copy(line) + '</p>').join('') + '</section>' +
    '<section class="card stack course-task" id="course-task" aria-labelledby="course-task-title" tabindex="-1"><h2 id="course-task-title">' + t('Voorspel en probeer') + '</h2><p>' + copy(ch.practice.task) +
    '</p><div class="row">' + target + '</div><details><summary>' + t('Bekijk de verwachte uitkomst') +
    '</summary><p>' + copy(ch.practice.check) + '</p></details></section>' +
    '<details class="card stack course-sources"><summary>' + t('Naslag en bronnen') + '</summary><ul class="plain"><li><a href="#theorie-' +
    ch.theory + '">' + t('Schakel: interactieve uitleg') + '</a></li>' +
    ch.sources.map(source => '<li><a href="' + escape(source.url) + '">' + copy(source.label) + '</a> <span class="note">(' +
    t('Engelstalig') + ')</span></li>').join('') + '</ul></details>' +
    '<footer class="card stack"><div class="course-states" id="course-progress" aria-live="polite">' + status(ch) +
    '</div><div class="row"><button class="btn" type="button" id="course-complete" aria-pressed="' + studied(ch) + '">' +
    t('Theorie afronden') + '</button>' +
    (previous ? '<a class="btn" href="#' + courseHash(previous, level) + '">' + t('Vorig hoofdstuk') + '</a>' : '') +
    (next ? '<a class="btn primary" href="#' + courseHash(next, level) + '">' + t('Volgend hoofdstuk') + ': ' + copy(next.title) + '</a>' :
      '<a class="btn primary" href="#theorie">' + t('Naar het overzicht') + '</a>') + '</div></footer></div>';

  const mark = view.querySelector<HTMLButtonElement>('#course-complete')!;
  mark.onclick = () => {
    (store.course ??= {})[ch.key] = !studied(ch);
    save();
    mark.setAttribute('aria-pressed', String(studied(ch)));
    view.querySelector('#course-progress')!.innerHTML = status(ch);
  };
  return true;
}
