import { stepPicture } from './course-pictures';
import { mountCourseDemo } from './course-demo';
import { course, type CourseChapter, type Words } from './content/course';
import { beginner } from './content/course-beginner';
import { lang, t } from './i18n';
import { answerButton } from './icons';
import { save, store } from './shared';
import { lessonModules, theoryCard } from './theory';
import { newChipCards } from './begrippen';
import type { Pace, TheoryItem } from './lesson-kind';
export { skipped } from './lesson-kind';
import './course.css';
import type { Lesson } from './content/types';

/**
 * De theorie binnen een les. Leren en Bouwen zijn één les geworden: eerst de uitleg die bij deze les hoort,
 * daarna het bouwen. De uitleg komt uit het hoofdstuk van de leerlijn dat naar deze les wijst
 * en uit de theoriekaarten die bij deze les horen.
 */

const word = (value: Words): string => value[lang === 'en' ? 1 : 0];
const escape = (value: string): string => value.replace(/[&<>"']/g, char =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]!);
const copy = (value: Words): string => escape(word(value));

/** Het hoofdstuk van de leerlijn dat bij deze les hoort, als dat er is. */
export const lessonChapter = (L: Lesson): CourseChapter | undefined => course.find(ch => ch.practice.lesson === L.id);

export const pace = (): Pace => store.pace === 'snel' ? 'snel' : 'rustig';
export function setPace(to: Pace): void { store.pace = to; save(); }

export function lessonTheory(L: Lesson): TheoryItem[] {
  const items: TheoryItem[] = [], ch = lessonChapter(L), guide = ch && beginner[ch.key];
  /* Een blokje dat in deze les voor het eerst op het bord komt, krijgt eerst zijn eigen kaartje. */
  for (const c of newChipCards(L)) items.push({ kind: 'uitleg', label: c.label, html: c.html });
  if (ch && guide) guide.steps.forEach((part, n) => items.push({ kind: 'uitleg', label: word(part.title), html:
    '<section class="card stack"><h2 tabindex="-1">' + copy(part.title) + '</h2>' + stepPicture(ch.key, n) + '<p>' + copy(part.body) +
    '</p>' + (part.term ? '<p class="course-term">' + copy(part.term) + '</p>' : '') + '</section>' }));
  for (const m of lessonModules(L.slug)) m.cards.forEach((_, k) => {
    const card = theoryCard(m.slug, k);
    if (card) items.push({ kind: card.live ? 'probeer' : 'uitleg', label: card.title, html: card.html, mount: card.mount });
  });
  if (ch && guide) {
    items.push({ kind: 'probeer', label: t('Probeer het op je scherm'), html:
      '<section class="course-lab card stack"><h2 tabindex="-1">' + t('Probeer het op je scherm') + '</h2><p>' + copy(guide.tryIt) +
      '</p><div data-course-demo></div></section>', mount: root => mountCourseDemo(root.querySelector<HTMLElement>('[data-course-demo]')!, ch.key) });
    items.push({ kind: 'vraag', label: word(guide.check.question), html:
      '<section class="course-quiz card stack"><h2 tabindex="-1">' + copy(guide.check.question) + '</h2><div class="opts" data-course-answers>' + courseAnswers(guide.check.options.map(copy), []) +
      '</div><p class="course-feedback" role="status" hidden></p></section>', mount: root => {
        const box = root.querySelector<HTMLElement>('[data-course-answers]')!, tried: number[] = [];
        box.onclick = (e) => {
          const option = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-course-answer]');
          if (!option || option.disabled) return;
          const pick = Number(option.dataset.courseAnswer), right = pick === guide.check.answer, feedback = root.querySelector<HTMLElement>('.course-feedback')!;
          tried.push(pick);
          box.innerHTML = courseAnswers(guide.check.options.map(copy), tried, right ? guide.check.answer : undefined);
          if (!right) box.querySelector<HTMLButtonElement>('button:not([disabled])')?.focus();
          feedback.hidden = false;
          feedback.textContent = right ? t('Precies!') + ' ' + word(guide.check.why) : t('Nog niet. Lees de uitleg nog eens en kies opnieuw.');
          if (right) { (store.course ??= {})[ch.key] = true; save(); }
        };
      } });
  }
  return items;
}

/** Antwoorden van de checkvraag: een fout antwoord krijgt een kruisje en je kiest opnieuw; bij het goede antwoord staat alles vast. */
function courseAnswers(options: string[], tried: number[], right?: number): string {
  return options.map((option, n) => answerButton(n, option, 'data-course-answer="' + n + '"', n === right ? 'right' : tried.includes(n) ? 'wrong' : '', right !== undefined || tried.includes(n))).join('');
}

/** Extra uitleg uit de leerlijn voor wie dieper wil: verklaren, ontwerpen en bronnen. Komt in de fase Verder. */
export function chapterDeeper(L: Lesson): string {
  const ch = lessonChapter(L);
  if (!ch) return '';
  const level = (name: string, lines: readonly Words[]) => '<details><summary>' + name + '</summary>' + lines.map(line => '<p>' + copy(line) + '</p>').join('') + '</details>';
  return '<details class="card fold"><summary>' + t('Nieuwsgierig naar de techniek erachter?') + '</summary>' +
    '<ul class="course-flow">' + ch.flow.map(part => '<li>' + copy(part) + '</li>').join('') + '</ul>' +
    level(t('Verklaren'), ch.text.verklaren) + level(t('Ontwerpen'), ch.text.ontwerpen) +
    '<h3>' + t('Naslag en bronnen') + '</h3><ul class="plain">' + ch.sources.map(source => '<li><a href="' + escape(source.url) + '">' + copy(source.label) +
    '</a> <span class="note">(' + t('Engelstalig') + ')</span></li>').join('') + '</ul></details>';
}

/**
 * Losse uitlegkaartjes van een paar zinnen samen op één scherm, zodat je minder vaak hoeft te tikken
 * en de uitleg als één verhaal leest. Proefjes en vragen blijven een eigen scherm.
 * Een scherm krijgt hoogstens drie kaartjes en ongeveer 650 tekens, zodat het op een telefoon past.
 */
export function theoryScreens(items: TheoryItem[]): TheoryItem[] {
  const size = (item: TheoryItem) => item.html.replace(/<[^>]+>/g, '').length;
  const out: TheoryItem[][] = [];
  for (const item of items) {
    const last = out.at(-1), total = last ? last.reduce((sum, x) => sum + size(x), 0) : 0;
    if (last && item.kind === 'uitleg' && last[0].kind === 'uitleg' && last.length < 3 && total + size(item) <= 650) last.push(item);
    else out.push([item]);
  }
  return out.map(group => group.length === 1 ? group[0] : {
    kind: 'uitleg', label: group.map(x => x.label).join(' · '),
    html: '<div class="theory-screen">' + group.map((x, n) => '<div data-part="' + n + '">' + x.html + '</div>').join('') + '</div>',
    mount: root => group.forEach((x, n) => { const part = root.querySelector<HTMLElement>('[data-part="' + n + '"]'); if (part) x.mount?.(part); }),
  });
}
