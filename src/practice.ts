import { kindTag } from './lesson-kind';
import { earn } from './rewards';
import { C, save, store, view } from './shared';
import { lang, t } from './i18n';
import { answerButton, icon } from './icons';
import { thumb } from './art';
import { dailyWins, localDay, recordAnswer } from './practice-core';
import { KIJK, kijkLoaded, kijkReviewable, loadKijk } from './paths';
import { ROUND, buildCards, kijkCards, ready, todayCards, todayCount, type ReviewCard } from './herhalen-core';
import type { Lesson } from './content/types';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const asks = () => ({ part: t('Welk onderdeel zie je?'), word: t('Welk woord past hierbij?') });

/** Alle herhaalvragen uit lessen die klaar zijn, uit alle paden. */
function pool(today: number): ReviewCard[] {
  const ok = (slug: string) => ready(slug, store.done, store.started, today);
  return [
    ...C.lessons.filter((l) => ok(l.slug)).flatMap((l) => buildCards(C, l, asks())),
    ...KIJK.flatMap((k) => k.lessons).filter((l) => ok(l.slug)).flatMap((l) => kijkCards(l, w)),
  ];
}

/** Ids van alle vragen in de herhaling, zonder ze op te bouwen voor de melding bij Lessen. */
function poolIds(today: number): string[] {
  const ok = (slug: string) => ready(slug, store.done, store.started, today);
  return [
    ...C.lessons.filter((l) => ok(l.slug)).flatMap((l) => ['prediction', 'part', 'word'].map((k) => l.slug + '/' + k)),
    ...KIJK.flatMap((k) => k.lessons).filter((l) => ok(l.slug)).flatMap((l) => kijkReviewable(l.slug).map((n) => l.slug + '/quiz-' + n)),
  ];
}

/** Hoeveel vragen er vandaag te herhalen zijn. */
export const reviewToday = (): number => todayCount(poolIds(localDay()), store.practice ?? {}, localDay());

export function dailyGoal(): string {
  const count = Math.min(ROUND, dailyWins(store.practice ?? {}, localDay()));
  return t('Dagdoel') + ' · ' + count + '/' + ROUND + ' ' + t('vragen goed');
}

/** Het blok Herhalen staat bij Lessen als er vandaag iets te herhalen is. */
export function reviewCard(): string {
  const n = reviewToday();
  if (!n) return '';
  return '<section class="card stack review-now"><p class="kicker">' + icon('again') + t('Herhalen') + '</p><p>' + (n === 1 ? t('Er staat vandaag 1 vraag klaar uit lessen die je deed.') : t('Er staan vandaag ') + n + t(' vragen klaar uit lessen die je deed.')) + '</p>' +
    '<div class="row"><a class="btn primary" href="#herhalen">' + icon('again') + t('Herhaal nu') + '</a></div></section>';
}


export function renderPractice(target?: Lesson): void {
  /* De vragen van de kijklessen laden pas hier (laden per pad). */
  if (!target && !kijkLoaded()) { loadKijk().then(() => renderPractice()); return; }
  const log = store.practice ??= {}, today = localDay();
  const cards = target ? buildCards(C, target, asks()) : todayCards(pool(today), log, today);
  const queue = [...cards];
  const missed = new Set<string>();
  let award = '', recovered = false;
  let firstWins = 0, answered = 0, index = 0, choice: number | null = null;
  const heading = target ? target.title : t('Herhalen');

  function draw() {
    const card: ReviewCard | undefined = queue[index];
    view.innerHTML = '<section class="stack"><a href="' + (target ? '#les-' + target.id : '#start') + '">' + (target ? t('← Terug naar de les') : t('← Start')) + '</a><h1>' + heading + '</h1><div id="exercise" class="card stack practice"></div></section>';
    const el = view.querySelector<HTMLElement>('#exercise')!;
    if (!cards.length) {
      el.innerHTML = '<h2 tabindex="-1">' + t('Niets te herhalen vandaag') + '</h2><p>' + (Object.keys(store.done).length ? t('Je hebt alles herhaald wat vandaag aan de beurt was. Morgen staan er weer vragen klaar.') : t('Maak eerst een les af. De dag erna komen de vragen ervan hier terug.')) + '</p>' +
        '<div class="row"><a class="btn primary" href="#leren">' + icon('list') + t('Naar de lessen') + '</a></div>';
      el.querySelector('h2')?.focus(); return;
    }
    if (!card) {
      el.innerHTML = '<h2 tabindex="-1">' + t('Ronde klaar') + '</h2>' + award + '<p>' + firstWins + ' / ' + cards.length + ' ' + t('in één keer goed') + '</p><p>' + dailyGoal() + '</p>' +
        (target ? '<p>' + target.goal + '</p><div class="row"><a class="btn primary" href="#les-' + target.id + '">' + t('Naar de les') + '</a><a class="btn" href="#leren">' + t('Lessen') + '</a></div>'
          : '<p>' + t('Wat je goed had, komt over een paar dagen terug. Wat je fout had, morgen.') + '</p><div class="row"><a class="btn primary" href="#leren">' + icon('list') + t('Naar de lessen') + '</a></div>');
      el.querySelector('h2')?.focus(); return;
    }
    const retry = index >= cards.length;
    const right = choice === card.answer;
    el.innerHTML = kindTag('vraag') + '<p class="note">' + (retry ? t('Nog eens oefenen') : t('Vraag') + ' ' + (index + 1) + ' / ' + cards.length) + ' · <a href="' + card.href + '">' + card.title + '</a></p>' +
      '<h2 tabindex="-1">' + (card.ask ?? card.question) + '</h2>' +
      (card.image ? '<div class="practice-art">' + thumb(card.image) + '</div>' : '') +
      (card.ask && card.question ? '<p>' + card.question + '</p>' : '') +
      '<div class="opts">' + card.options.map((o, i) => answerButton(i, o, 'data-choice="' + i + '"', choice === null ? '' : i === card.answer ? 'right' : i === choice ? 'wrong' : '', choice !== null)).join('') + '</div>' +
      (choice === null ? '' : '<div role="status"><b>' + (right ? t('Goed gezien!') : t('Het juiste antwoord is') + ' ' + card.options[card.answer]) + '</b><p>' + card.why + '</p></div><button type="button" class="btn primary" data-next>' + icon('next') + t('Verder') + '</button>');
    /* Overslaan telt niet mee: de vraag komt een volgende keer gewoon terug (wens Rene, 22 dec 2026). */
    if (choice === null) el.insertAdjacentHTML('beforeend', '<div class="skip-questions"><button type="button" class="btn" data-skip-one>' + icon('next') + t('Sla over') + '</button></div>');
    if (target) el.insertAdjacentHTML('beforeend', '<details><summary>' + t('Bekijk ook de bouwles') + '</summary><div class="row">' +
      '<a class="btn" href="#les-' + target.id + '?werk=real">' + t('Met echte onderdelen') + '</a>' +
      '<a class="btn" href="#les-' + target.id + '?werk=digital">' + t('Op het scherm') + '</a></div></details>');
    el.querySelector<HTMLElement>(choice === null ? 'h2' : '[data-next]')?.focus();
  }
  view.onclick = (e) => {
    const button = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!button || index >= queue.length) return;
    if (button.dataset.choice !== undefined && choice === null) {
      const card = queue[index];
      choice = Number(button.dataset.choice);
      const right = choice === card.answer;
      if (index >= cards.length && right) recovered = true;
      if (index < cards.length && right) firstWins++;
      if (!right && !missed.has(card.id)) { missed.add(card.id); queue.push({ ...card, ...rotate(card) }); }
      log[card.id] = recordAnswer(log[card.id], today, right);
      answered++;
      save(); draw();
    } else if ('skipOne' in button.dataset ? choice === null : 'next' in button.dataset && choice !== null) {
      index++; choice = null;
      if (index === queue.length && answered) award = earn('round', target?.slug ?? cards[0].slug, recovered);
      draw();
    }
  };
  draw();
}

/** Een gemiste kijkvraag komt terug met de antwoorden een plek verschoven, zodat de plek niets verklapt. */
function rotate(c: ReviewCard): { options: string[]; answer: number } {
  const n = c.options.length, shift = 1 + Math.floor(Math.random() * (n - 1));
  return { options: c.options.slice(shift).concat(c.options.slice(0, shift)), answer: (c.answer - shift + n) % n };
}
