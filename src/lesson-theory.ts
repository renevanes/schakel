import { stepPicture } from './course-pictures';
import { mountCourseDemo } from './course-demo';
import { course, type CourseChapter, type Words } from './content/course';
import { beginner } from './content/course-beginner';
import { lang, t } from './i18n';
import { save, store } from './shared';
import { lessonModules, theoryCard } from './theory';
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
      '<section class="course-quiz card stack"><h2 tabindex="-1">' + copy(guide.check.question) + '</h2><div class="row">' + guide.check.options.map((option, n) =>
      '<button class="btn" type="button" data-noicon data-course-answer="' + n + '" aria-pressed="false">' + copy(option) + '</button>').join('') +
      '</div><p class="course-feedback" role="status" hidden></p></section>', mount: root => {
        const answers = [...root.querySelectorAll<HTMLButtonElement>('[data-course-answer]')];
        answers.forEach(option => { option.onclick = () => {
          const right = Number(option.dataset.courseAnswer) === guide.check.answer, feedback = root.querySelector<HTMLElement>('.course-feedback')!;
          answers.forEach(b => b.setAttribute('aria-pressed', String(b === option)));
          feedback.hidden = false;
          feedback.textContent = right ? t('Precies!') + ' ' + word(guide.check.why) : t('Nog niet. Lees de uitleg nog eens en kies opnieuw.');
          if (right) { (store.course ??= {})[ch.key] = true; save(); }
        }; });
      } });
  }
  return items;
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
