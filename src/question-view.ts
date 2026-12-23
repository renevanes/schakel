import { vragenBanken } from './vragen-laden';
import { lang } from './i18n';
import { answerButton, icon } from './icons';
import { canRetry, correctQuestion, localQuestion, questionKey, questionOrder, questionStatus, questionSummary, readAttempt, recordAnswer, reopenIncorrect, type Attempt, type Question, type QuestionRound } from './question-core';
import { save, store } from './shared';
import './question.css';

const word = (nl: string, en: string) => lang === 'en' ? en : nl;
const escape = (text: string) => text.replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]!);
export const extraQuestions = (key: string) => {
  const sources = vragenBanken().flatMap(bank => Object.hasOwn(bank, key) ? bank[key] : []);
  return [...new Map(sources.map(q => [q.id, q])).values()].map(q => localQuestion(q, lang));
};
export const attemptFor = (lesson: string, q: Question): Attempt | undefined => store.questionAttempts?.[questionKey(lesson, q)];
export const quizSummary = (lesson: string, qs: readonly Question[]) => questionSummary(qs, q => attemptFor(lesson, q));
const placeholder = '<div class="question-slot" data-lesson-question></div>';
export const questionSlot = () => placeholder;
/** De zin vóór de eerste vraag van een rij: hoeveel vragen er komen en waarover ze gaan. */
export const questionsIntro = (count: number): string => count === 1 ?
  word('Nu komt een vraag over hoe het werkt.', 'Now comes a question about how it works.') :
  word('Nu komen ' + count + ' vragen over hoe het werkt.', 'Now come ' + count + ' questions about how it works.');
/**
 * De knop waarmee je in één keer alle vragen overslaat die nog komen (wens Rene, 22 dec 2026). Eén vraag overslaan doe je
 * met Sla over in de balk onderin. rest: je hebt de eerste vraag al gehad. In een les draagt de knop data-skip-questions.
 */
export const skipAllButton = (rest: boolean, attr = 'data-skip-questions'): string =>
  '<button class="btn" type="button" ' + attr + '>' + icon('skip') + (rest ? word('Sla de rest over', 'Skip the rest') : word('Sla alle vragen over', 'Skip all questions')) + '</button>';
export const skipAllRow = (rest: boolean): string => '<div class="skip-questions" data-skip-row>' + skipAllButton(rest) + '</div>';
export const reviewSlot = () => '<div class="question-review" data-lesson-review></div>';

const stateName = (status: ReturnType<typeof questionStatus>) => ({
  unanswered: word('Onbeantwoord', 'Unanswered'), correct: word('Goed', 'Correct'),
  wrong: word('Fout', 'Incorrect'), improved: word('Verbeterd', 'Improved'),
})[status];

export function mountQuestion(root: HTMLElement, lesson: string, q: Question, config: {
  round?: QuestionRound; title?: string; intro?: string; onAnswer?: (correct: boolean, selection: readonly string[], round: QuestionRound) => void;
} = {}): void {
  const round = config.round ?? 'first', order = questionOrder(q, questionKey(lesson, q), round, readAttempt(q, attemptFor(lesson, q)).rotation);
  const items = new Map(q.options.map(o => [o.id, o.text]));
  let arranged = [...order], selected = new Set<string>();
  const draw = (focus?: string) => {
    const attempt = readAttempt(q, attemptFor(lesson, q)), pick = attempt[round], status = questionStatus(q, attempt), answered = !!pick;
    const ids = q.kind === 'order' ? pick ?? arranged : order;
    const prompt = escape(q.prompt);
    /* Elke vraag begint met hetzelfde paarse label met icoon, zodat je meteen ziet: nu komt een vraag (keuze Rene, 14 dec 2026). */
    const heading = '<p class="q-label lesson-kind kind-vraag">' + icon('quiz') + escape(config.title ?? word('Vraag', 'Question')) + '</p>' +
      (config.intro && !answered ? '<p class="note q-intro">' + escape(config.intro) + '</p>' : '') + '<h2 class="q" tabindex="-1">' + prompt + '</h2>';
    const optionText = (id: string) => escape(items.get(id) ?? '');
    const check = '<button class="btn primary" type="button" data-q-confirm' + (q.kind === 'multiple' && !selected.size ? ' disabled' : '') + '>' + word('Kijk mijn antwoord na', 'Check my answer') + '</button>';
    let body: string;
    if (q.kind === 'single') {
      body = '<div class="opts">' + ids.map((id, i) => answerButton(i, optionText(id), 'data-q-option="' + i + '"',
        answered && pick[0] === id ? correctQuestion(q, pick) ? 'right' : 'wrong' : '', answered)).join('') + '</div>';
    } else if (q.kind === 'multiple') {
      body = '<fieldset class="q-multi"><legend>' + word('Kies alle goede antwoorden.', 'Choose every correct answer.') + '</legend>' + ids.map((id, i) =>
        '<label><input type="checkbox" data-q-option="' + i + '"' + ((pick ? pick.includes(id) : selected.has(id)) ? ' checked' : '') + (answered ? ' disabled' : '') + '><span>' + optionText(id) + '</span></label>').join('') +
        '</fieldset>' + (answered ? '' : check);
    } else {
      body = '<p class="note">' + word('Zet de stappen in de juiste volgorde. Gebruik Omhoog en Omlaag.', 'Put the steps in the correct order. Use Move up and Move down.') + '</p><ol class="q-ordered">' +
        ids.map((id, i) => {
          const move = (d: -1 | 1) => {
            const label = d < 0 ? word('Omhoog', 'Move up') : word('Omlaag', 'Move down');
            return '<button class="btn" type="button" data-q-move="' + i + '" data-q-direction="' + d + '" aria-label="' + escape(label + ': ' + (items.get(id) ?? '')) + '"' +
              (i + d < 0 || i + d >= ids.length ? ' disabled' : '') + '><span aria-hidden="true">' + (d < 0 ? '↑' : '↓') + '</span><span class="sr">' + label + '</span></button>';
          };
          return '<li><span>' + optionText(id) + '</span>' + (answered ? '' : '<div class="q-moves">' + move(-1) + move(1) + '</div>') + '</li>';
        }).join('') + '</ol>' + (answered ? '' : check);
    }
    const explanation = answered ? '<p class="say" role="status" tabindex="-1" data-q-feedback><strong>' +
      (round === 'retry' ? stateName(status) : stateName(correctQuestion(q, pick) ? 'correct' : 'wrong')) + '.</strong> ' + escape(q.explain) + '</p>' : '';
    root.innerHTML = '<section class="card stack quiz lesson-question" data-question-kind="' + q.kind + '">' + heading +
      (!answered && round === 'retry' ? '<p class="note">' + word('Herkansing. De antwoorden staan in een andere volgorde.', 'Try again. The answers are in a different order.') + '</p>' : '') +
      body + explanation + '</section>';
    if (focus) {
      const target = root.querySelector<HTMLElement>(focus);
      target?.focus({ preventScroll: true });
      if (focus === '[data-q-feedback]') target?.scrollIntoView({ block: 'nearest' });
    }
  };
  const submit = (values: readonly string[]) => {
    const next = recordAnswer(q, attemptFor(lesson, q), round, values);
    if (!next) return;
    (store.questionAttempts ??= {})[questionKey(lesson, q)] = next;
    save(false);
    draw('[data-q-feedback]');
    config.onAnswer?.(correctQuestion(q, values), values, round);
  };
  root.onclick = e => {
    const button = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!button || button.disabled) return;
    if (q.kind === 'single' && button.dataset.qOption !== undefined) submit([order[+button.dataset.qOption]]);
    else if (button.hasAttribute('data-q-confirm')) submit(q.kind === 'order' ? arranged : [...selected]);
    else if (q.kind === 'order' && button.dataset.qMove !== undefined) {
      const current = +button.dataset.qMove, direction = +button.dataset.qDirection!, to = current + direction;
      if (arranged[to] === undefined) return;
      [arranged[current], arranged[to]] = [arranged[to], arranged[current]];
      const focus = '[data-q-move="' + to + '"][data-q-direction="';
      draw(focus + (arranged[to + direction] !== undefined ? direction : -direction) + '"]');
    }
  };
  root.onchange = e => {
    if (q.kind !== 'multiple' || !(e.target instanceof HTMLInputElement) || e.target.dataset.qOption === undefined) return;
    const id = order[+e.target.dataset.qOption];
    if (e.target.checked) selected.add(id); else selected.delete(id);
    const confirm = root.querySelector<HTMLButtonElement>('[data-q-confirm]');
    if (confirm) confirm.disabled = !selected.size;
  };
  draw();
}

/** Eén vraag tegelijk in de afronding, ook als je meerdere vragen hebt gemist. */
export function mountReview(root: HTMLElement, lesson: string, qs: readonly Question[], config: {
  offerFirst?: boolean; autoRetry?: boolean; beforeQuestion?: (q: Question) => string; onAnswer?: (q: Question, correct: boolean, selection: readonly string[], round: QuestionRound) => void;
} = {}): void {
  if (!qs.length) return;
  let round: QuestionRound = config.autoRetry ? 'retry' : 'first', at = 0;
  let queue: Question[] = config.autoRetry ? qs.filter(q => canRetry(q, attemptFor(lesson, q))) : [];
  const review = (focus = false) => {
    if (at >= queue.length) {
      const counts = quizSummary(lesson, qs), retryable = qs.filter(q => canRetry(q, attemptFor(lesson, q))).length;
      const done = counts.correct + counts.improved;
      root.innerHTML = '<section class="card stack question-review-card"><h2 tabindex="-1">' + word('Je antwoorden', 'Your answers') + '</h2>' +
        '<p role="status">' + (qs.length - counts.unanswered) + ' / ' + qs.length + ' ' + word('beantwoord', 'answered') + ' · ' + done + ' ' + word('goed', 'correct') + '</p>' +
        '<ul class="q-totals">' + Object.entries(counts).filter(([,n]) => n).map(([s,n]) => '<li>' + stateName(s as keyof typeof counts) + ': ' + n + '</li>').join('') + '</ul>' +
        (config.offerFirst && counts.unanswered ? '<button class="btn" type="button" data-q-review="first">' + (counts.unanswered === qs.length ? word('Start de vragen', 'Start the questions') : word('Beantwoord open vragen', 'Answer remaining questions')) + '</button>' : '') +
        (retryable ? '<button class="btn" type="button" data-q-review="retry">' + word('Herkans foute vragen', 'Retry incorrect answers') + ' (' + retryable + ')</button>' : '') +
        (counts.wrong > retryable ? '<p class="note">' + word('Nog oefenen? Lees de uitleg nog eens. Je kunt later een nieuwe oefenronde kiezen; goede antwoorden blijven staan.', 'Keep practising? Reread the explanation. You can choose a new practice round later; correct answers stay saved.') + '</p><button class="btn" type="button" data-q-review="practice">' +
          word('Nieuwe ronde met resterende fouten', 'New round for remaining mistakes') + '</button>' : '') + '</section>';
    } else {
      const q = queue[at];
      root.innerHTML = (config.beforeQuestion?.(q) ?? '') + '<div data-q-review-question></div><div class="row">' + (round === 'first' && at + 1 < queue.length ? skipAllButton(at > 0 || queue.length < qs.length, 'data-q-review-stop') :
        '<button class="btn" type="button" data-q-review-stop>' + word('Naar je antwoorden', 'Go to your answers') + '</button>') + '<button class="btn primary" type="button" data-q-review-next>' + word('Sla over', 'Skip') + '</button></div>';
      mountQuestion(root.querySelector<HTMLElement>('[data-q-review-question]')!, lesson, q, {
        round, title: word('Vraag', 'Question') + ' ' + (at + 1) + ' / ' + queue.length,
        onAnswer(correct, selection, attempt) {
          const next = root.querySelector('[data-q-review-next]');
          if (next) next.textContent = at + 1 < queue.length ? word('Volgende vraag', 'Next question') : word('Bekijk je antwoorden', 'Review your answers');
          config.onAnswer?.(q, correct, selection, attempt);
        },
      });
    }
    if (focus) {
      const heading = root.querySelector<HTMLElement>('h2');
      heading?.focus();
      heading?.scrollIntoView({ block: 'nearest' });
    }
  };
  root.onclick = e => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!b) return;
    if (b.dataset.qReview === 'first' || b.dataset.qReview === 'retry') {
      round = b.dataset.qReview;
      queue = qs.filter(q => round === 'first' ? questionStatus(q, attemptFor(lesson, q)) === 'unanswered' : canRetry(q, attemptFor(lesson, q)));
      at = 0; review(true);
    } else if (b.dataset.qReview === 'practice') {
      round = 'retry';
      queue = qs.filter(q => {
        const next = reopenIncorrect(q, attemptFor(lesson, q));
        if (!next) return false;
        (store.questionAttempts ??= {})[questionKey(lesson, q)] = next;
        return true;
      });
      if (queue.length) save(false);
      at = 0; review(true);
    } else if (b.hasAttribute('data-q-review-next')) {
      at++;
      if (at >= queue.length && round === 'first') {
        round = 'retry'; queue = qs.filter(q => canRetry(q, attemptFor(lesson, q))); at = 0;
      }
      review(true);
    }
    else if (b.hasAttribute('data-q-review-stop')) { at = queue.length; review(true); }
  };
  review();
}
