import { START_QUESTIONS } from './content/startvragen';
import type { Content } from './content/types';
import { reducedMotion } from './display-settings';
import { lang, t } from './i18n';
import { icon } from './icons';
import { homeOf, kijkEstimate, kijkLesson } from './paths';
import { questionArt } from './start-art';

/** Gewone leslinks, ook zonder veegbeweging. Pad, adres en tijd komen uit de les zelf. */
export function startQuestions(content: Content): string {
  const cards = START_QUESTIONS.map(({ art, q, slug }) => {
    const home = homeOf(content, slug);
    if (!home) return '';
    const { path, item } = home, lesson = kijkLesson(slug);
    const time = lesson ? kijkEstimate(lesson) : item.lesson?.estimate;
    return `<li><a class="start-q pad-${path.key}" href="${item.href}">
      <span class="sq-picture">${questionArt(art)}</span>
      <span class="sq-copy">
        <small>${path.title}</small><b>${q[lang === 'en' ? 1 : 0]}</b>
        <span class="sq-foot">${time ? icon('clock') + time[0] + '–' + time[1] + t(' min') : ''}${icon('next', 'ic sq-go')}</span>
      </span></a></li>`;
  }).join('');
  return `<section class="stack" id="vragen" aria-labelledby="sq-title" tabindex="-1">
    <div class="sq-head"><div><h2 class="sec-title" id="sq-title">${t('Begin met een vraag')}</h2>
      <p class="sec-lead">${t('Kies een vraag en ontdek het antwoord in de les.')}</p></div>
      <div class="sq-controls">
        <button type="button" aria-controls="sq-list" id="sq-prev">${icon('back')}${t('Vorige')}</button>
        <span id="sq-count" aria-live="polite" aria-atomic="true"></span>
        <button type="button" aria-controls="sq-list" id="sq-next">${t('Volgende')}${icon('next')}</button>
      </div>
    </div>
    <ul class="start-qs" id="sq-list">${cards}</ul></section>`;
}

// Houd bij terugkeer uit de les de gekozen vraag in beeld, alleen tijdens dit bezoek.
let lastQuestion = '';

/** Schuif per zichtbare rij. Ook na vegen, zoomen of draaien van een telefoon klopt de teller. */
export function wireQuestions(view: HTMLElement): void {
  const list = view.querySelector<HTMLElement>('#sq-list')!;
  const cards = [...list.querySelectorAll('a')];
  const prev = view.querySelector<HTMLButtonElement>('#sq-prev')!, next = view.querySelector<HTMLButtonElement>('#sq-next')!;
  const count = view.querySelector<HTMLElement>('#sq-count')!;
  if (cards.length < 2) { count.parentElement!.hidden = true; return; }
  let step = 0, visible = 1, first = 0;
  function update() {
    const max = cards.length - visible;
    first = Math.max(0, Math.min(max, Math.round(list.scrollLeft / step)));
    const range = visible === 1 ? String(first + 1) : (first + 1) + '–' + (first + visible);
    const label = range + t(' van ') + cards.length;
    if (count.textContent === label) return;
    count.textContent = label;
    // Na Volgende gaat Tab naar de eerste zichtbare vraag, ook na een veegbeweging.
    cards.forEach((card, i) => { card.tabIndex = i >= first && i < first + visible ? 0 : -1; });
    prev.setAttribute('aria-disabled', String(first === 0));
    next.setAttribute('aria-disabled', String(first === max));
  }
  function measure() {
    const one = cards[0].getBoundingClientRect();
    step = cards[1].getBoundingClientRect().left - one.left;
    if (step <= 0) return;
    visible = Math.min(cards.length, Math.max(1, Math.round((list.clientWidth - one.width) / step) + 1));
    update();
  }
  const move = (by: number) => list.scrollTo({ left: (first + by) * step, behavior: Math.abs(by) > visible || reducedMotion() ? 'instant' : 'smooth' });
  prev.onclick = () => move(-visible);
  next.onclick = () => move(visible);
  list.onscroll = update;
  cards.forEach((card) => { card.onclick = () => { lastQuestion = card.hash; }; });
  list.onkeydown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const index = cards.indexOf(e.target as HTMLAnchorElement);
    if (index < 0) return;
    const to = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: cards.length - 1 }[e.key];
    if (typeof to !== 'number') return;
    e.preventDefault();
    if (cards[to]) {
      cards[to].focus({ preventScroll: true });
      if (to < first || to >= first + visible) move(to < first ? to - first : to - first - visible + 1);
    }
  };
  const resize = new ResizeObserver(measure);
  resize.observe(list);
  measure();
  const selected = cards.findIndex((card) => card.hash === lastQuestion);
  if (selected >= visible) {
    list.scrollLeft = Math.floor(selected / visible) * visible * step;
    update();
  }

  // Eén korte beweging per tekening, ook bij terugvegen. Geen timer of automatisch doorschuiven.
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) entry.target.classList.toggle('sq-visible', entry.intersectionRatio >= .6);
  }, { threshold: .6 });
  cards.forEach((card) => seen.observe(card));
  const leave = new MutationObserver(() => {
    if (!view.contains(list)) { resize.disconnect(); seen.disconnect(); leave.disconnect(); }
  });
  leave.observe(view, { childList: true });
}
