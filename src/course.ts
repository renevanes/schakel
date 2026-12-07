import { samCallout } from './sam';
import { stepPicture } from './course-pictures';
import { mountStairScene } from './lesson-scenes';
import { course, levels, type CourseChapter, type Level, type Words } from './content/course';
import { videos } from './content/videos';
import { beginner } from './content/course-beginner';
import { courseSymbol, mountCourseDemo } from './course-demo';
import board from './media/course-board.svg?no-inline';
import { courseHash, parseCourseHash, practiceHash, type CoursePage } from './course-route';
import { lang, t } from './i18n';
import { C, lessonById, save, store, view } from './shared';
import { kindName, kindTag, type LessonKind } from './lesson-kind';
import { icon } from './icons';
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
  return '<header class="course-welcome" aria-labelledby="course-title"><div class="course-welcome-copy stack">' +
    '<p class="course-tag">' + t('Schakel · Leren') + '</p><h1 id="course-title">' + t('Bouw je eigen computer') + '</h1>' +
    '<p>' + t('Een computer voert opdrachten uit die jij kiest. Hier bouw je er zelf een: van één schakelaar en een lampje tot een machine die rekent, onthoudt en jouw programma uitvoert.') + '</p>' +
    '<a class="btn course-cta" href="#' + courseHash(next) + '">' + (done === course.length ? t('Lees opnieuw') : done ? t('Ga verder: ') + copy(next.title) : t('Start bij het eerste lampje')) + ' <span aria-hidden="true">→</span></a>' +
    '<button type="button" class="course-peek" data-course-peek>' + t('Of probeer eerst de machine') + '</button>' +
    '<p class="course-meta">' + t('Geen voorkennis of onderdelen nodig om te beginnen') + '</p></div>' +
    '<figure class="course-machine"><img src="' + board + '" width="560" height="340" alt=""><figcaption>' + t('Illustratie: een eigen computer met een uitslag op het scherm') + '</figcaption></figure></header>' +
    samCallout(t('Op ontdekking met Sam'),t('Voorspel wat er gebeurt, verander één ding en kijk of je gelijk had.'),t('Hulp van Sam')) +
    '<details class="course-teaser card"><summary><span class="course-emblem" aria-hidden="true">' + courseSymbol('programma') + '</span><span><b>' + t('Probeer alvast het eindresultaat') + '</b><small>' + t('Kijk wat er gebeurt als je dezelfde machine een andere volgorde geeft.') + '</small></span></summary>' +
    '<p>' + t('Tik vier keer op Volgende tik. Kijk naar het scherm. Kies daarna Andere volgorde en probeer het nog eens. Je hoeft nu nog niet te snappen hoe het werkt.') + '</p><div data-course-intro></div></details>' +
    '<section class="course-journey stack" aria-labelledby="course-journey"><div class="course-journey-head"><div><p class="course-tag">' + t('Jouw bouwroute') + '</p><h2 id="course-journey">' + t('Van één lampje tot een programma') + '</h2></div><p class="course-score">' + done + ' / ' + course.length + ' ' + t('hoofdstukken afgerond') + '</p></div>' +
    '<p>' + t('Per hoofdstuk krijg je een korte uitleg, een proefje op je scherm en één vraag. Daarna kun je door, dieper duiken of dezelfde proef echt bouwen. Begin bovenaan: elke les gebruikt iets van de vorige.') + '</p>' +
    '<ol class="course-outline">' + course.map((chapter, i) =>
      '<li><a href="#' + courseHash(chapter) + '"><span class="course-emblem tone-' + (i % 4) + '">' + courseSymbol(chapter.key) + '</span><span><small class="course-index">' +
      (i + 1).toString().padStart(2, '0') + '</small><b>' + copy(chapter.title) + '</b><small>' + copy(beginner[chapter.key].hook) +
      '</small>' + (studied(chapter) || built(chapter) ? '<span class="course-states">' + status(chapter) + '</span>' : '') + '</span><span class="course-arrow" aria-hidden="true">→</span></a></li>').join('') + '</ol></section>';
}

export function prepareCourseOverview(): void {
  const intro = view.querySelector<HTMLElement>('[data-course-intro]');
  if (intro) mountCourseDemo(intro, 'intro');
  const peek = view.querySelector<HTMLButtonElement>('[data-course-peek]');
  if (peek && intro) peek.onclick = () => {
    const teaser = intro.closest('details')!;
    teaser.open = true;
    teaser.querySelector('summary')?.focus({ preventScroll:true });
    teaser.scrollIntoView();
  };
}

const nav = (chapter: CourseChapter, current: Level) =>
  '<nav class="course-levels" aria-label="' + t('Kies je diepgang') + '">' + levels.map((level, index) =>
    '<a href="#' + courseHash(chapter, level) + '"' + (current === level ? ' aria-current="true"' : '') + '><small>' +
    (index + 1) + '</small><span>' + names[level]() + '</span></a>').join('') + '</nav>';

function showCard(requested: CoursePage, focus = true): void {
  const cards = [...view.querySelectorAll<HTMLElement>('[data-course-card]')];
  const active = cards.find(card => card.dataset.courseCard === requested) ?? cards[0];
  cards.forEach(card => {
    card.hidden = card !== active;
    if (card.hidden) card.querySelectorAll('video').forEach(player => player.pause());
  });
  const menu = view.querySelector<HTMLDetailsElement>('.course-index-menu');
  if (menu) menu.open = false;
  view.querySelectorAll('[data-card-jump]').forEach(link => {
    if ((link as HTMLElement).dataset.cardJump === active?.dataset.courseCard) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  });
  const heading = active?.querySelector('h2');
  if (focus && heading) { heading.tabIndex = -1; heading.focus({preventScroll: true}); }
}

export function renderCourse(hash: string): boolean {
  const stop = parseCourseHash(hash);
  if (!stop) return false;
  const { chapter: ch, level } = stop;
  const group = courseHash(ch, level);
  const old = view.querySelector<HTMLElement>('[data-course-group]');
  if (old?.dataset.courseGroup === group && old.dataset.language === lang) {
    showCard(stop.page);
    return true;
  }
  const i = course.indexOf(ch), next = course[i + 1], previous = course[i - 1];
  const lesson = lessonById(ch.practice.lesson);
  const target = lesson ?
    '<a class="btn" href="#' + practiceHash(ch, level, 'real') + '">' + icon('wrench') + t('Met echte onderdelen') + '</a>' +
    '<a class="btn primary" href="#' + practiceHash(ch, level, 'digital') + '">' + icon('grid') + t('Op het scherm') + '</a>' : '';

  const guide = beginner[ch.key];
  const basic = level === 'begrijpen';
  const explainPages: CoursePage[] = ['uitleg-1', 'uitleg-2', 'uitleg-3'];
  const explanation = (index: number) => {
    const part = guide.steps[index];
    return '<section class="card stack"><p class="course-tag">' + t('Stap ') + (index + 1) + t(' van ') + guide.steps.length +
      '</p><h2 tabindex="-1">' + copy(part.title) + '</h2>' + stepPicture(ch.key, index) + '<p>' + copy(part.body) +
      '</p>' + (part.term ? '<p class="course-term">' + copy(part.term) + '</p>' : '') + '</section>';
  };
  const lab = '<section class="course-lab card stack" aria-labelledby="course-lab"><p class="course-tag">' + t('Jij bent aan zet') +
    '</p><h2 id="course-lab">' + t('Probeer het op je scherm') + '</h2><p>' + copy(guide.tryIt) + '</p><div data-course-demo></div></section>';
  const clip = videos['de-seinlamp'];
  const video = ch.key === 'schakelaar' && lang === 'nl' ?
    '<details class="card course-extra course-video"><summary>' + t('Bekijk een seinlamp op een prikbord') + ' · ' + clip.seconds +
    ' s</summary><p>' + t('Deze stille animatie van de bouwles laat zien hoe een drukknop het lampje bedient. De video op de website heeft internet nodig; voor de proef hierboven niet.') +
    '</p><video controls playsinline preload="none" poster="' + clip.poster + '" src="' + clip.src +
    '" aria-label="' + t('Animatie van de seinlamp') + '"></video><a class="back" href="#les-4">' + t('Naar de bouwles van de seinlamp') + '</a></details>' : '';
  const stairs = ch.key === 'poorten' ? '<details class="card course-extra"><summary>' + t('Speel met de traplamp') +
    '</summary><p>' + t('Met twee schakelaars kun je dezelfde lamp bedienen. Het licht verandert elke keer dat je één schakelaar omzet.') +
    '</p><div data-theory-stairs></div></details>' : '';
  const quiz = '<section class="course-quiz card stack" aria-labelledby="course-quiz"><p class="course-tag">' + t('Even checken') +
    '</p><h2 id="course-quiz">' + copy(guide.check.question) + '</h2><div class="row">' + guide.check.options.map((option,n) =>
    '<button class="btn" type="button" data-course-answer="' + n + '" aria-pressed="false">' + copy(option) + '</button>').join('') +
    '</div><p class="course-feedback" role="status" hidden></p></section>';
  const extra = '<details class="card course-extra"><summary>' + t('Nieuwsgierig naar de techniek erachter?') + '</summary>' + nav(ch,level) + '</details>';
  const explain = '<section class="card stack course-explain" aria-labelledby="course-explain"><h2 id="course-explain">' +
    names[level]() + '</h2><ul class="course-flow" aria-label="' + t('De bouwblokken in deze les') + '">' +
    ch.flow.map(part => '<li>' + copy(part) + '</li>').join('') + '</ul>' +
    ch.text[level].map(line => '<p>' + copy(line) + '</p>').join('') + '</section>';
  const sections: { page: CoursePage; kind: LessonKind; html: string }[] = [
    { page: 'intro', kind: 'doel', html: '<section class="card stack"><h2>' + t('Dit leer je') + '</h2><p class="lead">' +
      copy(ch.goal) + '</p><p>' + t('Bekijk steeds één kaart. Ga met Verder naar de volgende of kies zelf een onderdeel.') + '</p>' + nav(ch, level) + '</section>' },
    ...(basic ? explainPages.map((page, n) => ({ page, kind: 'uitleg' as const, html: explanation(n) })) :
      [{ page: 'uitleg-1' as const, kind: 'uitleg' as const, html: explain }]),
    { page: 'proberen', kind: 'probeer', html: lab + stairs },
    { page: 'checkvraag', kind: 'vraag', html: quiz },
    { page: 'opdracht', kind: 'bouw', html:
      '<section class="card stack course-task" id="course-task" aria-labelledby="course-task-title"><h2 id="course-task-title">' +
      t('Probeer het in de bouwles') + '</h2><p>' + copy(ch.practice.task) +
      '</p><div class="row">' + target + '</div><details><summary>' + t('Bekijk de verwachte uitkomst') +
      '</summary><p>' + copy(ch.practice.check) + '</p></details></section>' },
    { page: 'verdieping', kind: 'extra', html: video + extra +
      '<details class="card stack course-sources"><summary>' + t('Naslag en bronnen') + '</summary><ul class="plain"><li><a href="#theorie-' +
      ch.theory + '">' + t('Schakel: interactieve uitleg') + '</a></li>' +
      ch.sources.map(source => '<li><a href="' + escape(source.url) + '">' + copy(source.label) + '</a> <span class="note">(' +
      t('Engelstalig') + ')</span></li>').join('') + '</ul></details>' },
    { page: 'afronding', kind: 'klaar', html:
      '<footer class="card stack course-footer"><h2>' + t('Rond je hoofdstuk af') + '</h2><div class="course-states" id="course-progress" aria-live="polite">' +
      status(ch) + '</div><div class="row"><button class="btn" type="button" id="course-complete" aria-pressed="' + studied(ch) + '">' +
      t('Theorie afronden') + '</button>' +
      (next ? '<a class="btn primary" href="#' + courseHash(next, level) + '">' + t('Volgend hoofdstuk') + ': ' + copy(next.title) + ' →</a>' :
        '<a class="btn primary" href="#theorie">' + t('Naar het overzicht') + '</a>') +
      '</div>' + (previous ? '<a class="back" href="#' + courseHash(previous, level) + '">' + t('Vorig hoofdstuk') + '</a>' : '') + '</footer>' },
  ];
  view.innerHTML = '<div class="course stack" data-course-group="' + group + '" data-language="' + lang + '"><div class="lesbar"><a class="back" href="#theorie">' + t('← Hele leerlijn') +
    '</a><span>' + t('Hoofdstuk ') + (i + 1) + ' / ' + course.length + '</span></div>' +
    '<header class="course-lesson-hero tone-' + (i % 4) + '"><div class="stack"><p class="course-tag">' +
    names[level]() + '</p><h1>' + copy(ch.title) + '</h1></div><div class="course-lesson-art">' + courseSymbol(ch.key) + '</div></header>' +
    '<details class="card course-extra course-index-menu"><summary>' + icon('parts') + t('In dit hoofdstuk') +
    '</summary><ol>' + sections.map(({page,kind}, n) => '<li><a href="#' + courseHash(ch,level,page) + '" data-card-jump="' +
      page + '"><small>' + (n + 1) + '</small> ' + kindTag(kind) +
      (basic && kind === 'uitleg' ? ' <span>' + copy(guide.steps[n - 1].title) + '</span>' : '') + '</a></li>').join('') + '</ol></details>' +
    sections.map(({page,kind,html}, n) =>
      '<article class="course-card stack" data-course-card="' + page + '" hidden><div class="course-card-meta">' +
      kindTag(kind) + '<span>' + t('Kaart ') + (n + 1) + ' / ' + sections.length + '</span></div>' + html +
      '<nav class="course-card-nav" aria-label="' + t('Blader door het hoofdstuk') + '">' +
      (n ? '<a class="btn" href="#' + courseHash(ch, level, sections[n - 1].page) + '">' + icon('back') + t('Terug') + '</a>' : '') +
      (n + 1 < sections.length ? '<a class="btn primary" href="#' + courseHash(ch, level, sections[n + 1].page) + '">' +
        t('Verder') + ': ' + kindName(sections[n + 1].kind) + ' ' + icon('next') + '</a>' : '') + '</nav></article>').join('') +
    samCallout(t('Loop je vast?'),t('Sam heeft een tip bij je les.'),t('Bekijk Sams tip')) + '</div>';
  showCard(stop.page, stop.page !== 'intro');
  const demo = view.querySelector<HTMLElement>('[data-course-demo]')!;
  mountCourseDemo(demo, ch.key);
  const stairRoot = view.querySelector<HTMLElement>('[data-theory-stairs]'), stairLesson = C.lessons.find(l => l.slug === 'de-traplamp');
  if (stairRoot && stairLesson?.slug === 'de-traplamp') mountStairScene(stairRoot,stairLesson);
  const responses = [...view.querySelectorAll<HTMLButtonElement>('[data-course-answer]')];
  responses.forEach(option => { option.onclick = () => {
    const correct = Number(option.dataset.courseAnswer) === guide.check.answer;
    const feedback = view.querySelector<HTMLElement>('.course-feedback')!;
    responses.forEach(b => b.setAttribute('aria-pressed', String(b === option)));
    feedback.hidden = false;
    feedback.textContent = correct ? t('Precies!') + ' ' + word(guide.check.why) : t('Nog niet. Probeer het proefje nog eens en kies opnieuw.');
    if (correct && !studied(ch)) setStudied(true);
  }; });

  const mark = view.querySelector<HTMLButtonElement>('#course-complete')!;
  const setStudied = (done: boolean) => {
    (store.course ??= {})[ch.key] = done;
    save();
    mark.setAttribute('aria-pressed', String(studied(ch)));
    view.querySelector('#course-progress')!.innerHTML = status(ch);
  };
  mark.onclick = () => setStudied(!studied(ch));
  return true;
}
