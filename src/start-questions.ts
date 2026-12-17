import { START_QUESTIONS } from './content/startvragen';
import type { Content } from './content/types';
import { reducedMotion } from './display-settings';
import { lang, t } from './i18n';
import { icon } from './icons';
import { questionSeries } from './question-series';
import { questionArt } from './start-art';

export function startQuestions(content: Content, grid = false): string {
  const language = lang === 'en' ? 1 : 0;
  const cards = START_QUESTIONS.map((question) => {
    const { items, path, min, max, href } = questionSeries(content, question);
    return `<li><a class="start-q pad-${path.key}" href="${href}">
      <span class="sq-picture">${questionArt(question.art)}</span>
      <span class="sq-copy">
        <small>${question.topic[language]}</small><b>${question.q[language]}</b>
        <span class="sq-foot"><span>${items.length}${t(' lessen')} · ${min}–${max}${t(' min')}</span>${icon('next', 'ic sq-go')}</span>
      </span></a></li>`;
  }).join('');
  if (grid) return `<ul class="sq-grid">${cards}</ul>`;
  return `<section class="stack" id="vragen" aria-labelledby="sq-title">
    <div class="sq-head"><div class="sq-label"><h2 id="sq-title">${t('Begin met een vraag')}</h2>
      <span id="sq-count" aria-live="off" aria-atomic="true"></span></div>
      <div class="sq-controls">
        <button type="button" aria-controls="sq-list" id="sq-toggle"></button>
        <button type="button" aria-controls="sq-list" id="sq-prev">${icon('back')}${t('Vorige')}</button>
        <button type="button" aria-controls="sq-list" id="sq-next">${t('Volgende')}${icon('next')}</button>
      </div>
    </div>
    <ul class="start-qs" id="sq-list">${cards}</ul></section>`;
}

// Onthoud een handmatige keuze bij terugkeer op Start.
let lastQuestion = '', paused = false;

export function wireQuestions(view: HTMLElement): void {
  const region = view.querySelector<HTMLElement>('#vragen')!;
  const list = region.querySelector<HTMLElement>('#sq-list')!;
  const cards = [...list.querySelectorAll('a')];
  const prev = region.querySelector<HTMLButtonElement>('#sq-prev')!, next = region.querySelector<HTMLButtonElement>('#sq-next')!;
  const toggle = region.querySelector<HTMLButtonElement>('#sq-toggle')!;
  const count = region.querySelector<HTMLElement>('#sq-count')!;
  if (cards.length < 2) { count.parentElement!.hidden = true; return; }
  let step = 0, visible = 1, first = 0;
  function update() {
    if (!step) return;
    const max = cards.length - visible;
    first = Math.max(0, Math.min(max, Math.round(list.scrollLeft / step)));
    const range = visible === 1 ? String(first + 1) : (first + 1) + '–' + (first + visible);
    const label = range + t(' van ') + cards.length;
    if (count.textContent === label) return;
    count.textContent = label;
    // Na Volgende gaat Tab naar de eerste zichtbare vraag, ook na een veegbeweging.
    cards.forEach((card, i) => { card.tabIndex = i >= first && i < first + visible ? 0 : -1; });
  }
  function measure() {
    const one = cards[0].getBoundingClientRect();
    step = cards[1].getBoundingClientRect().left - one.left;
    if (step <= 0) return;
    visible = Math.min(cards.length, Math.max(1, Math.round((list.clientWidth - one.width) / step) + 1));
    update();
  }
  function move(by: number) {
    const max = cards.length - visible;
    const target = first + by;
    const wrap = target < 0 || target > max;
    list.scrollTo({ left: (target < 0 ? max : target > max ? 0 : target) * step, behavior: wrap || reducedMotion() ? 'instant' : 'smooth' });
  }
  prev.onclick = () => { pause(); move(-1); };
  next.onclick = () => { pause(); move(1); };
  list.onscroll = update;
  cards.forEach((card) => { card.onclick = () => { lastQuestion = card.hash; }; });
  list.onkeydown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const index = cards.indexOf(e.target as HTMLAnchorElement);
    if (index < 0) return;
    const to = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: cards.length - 1 }[e.key];
    if (typeof to !== 'number') return;
    e.preventDefault();
    pause();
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
    list.scrollLeft = Math.min(selected, cards.length - visible) * step;
    update();
  }

  // Stil bij aanraken, toetsenbordgebruik of minder beweging. Nooit de pagina zelf verschuiven.
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let hovered = false, inView = false, timer: number | undefined;
  function schedule() {
    window.clearTimeout(timer);
    const reduced = reducedMotion();
    toggle.hidden = reduced;
    const running = !paused && !reduced;
    count.setAttribute('aria-live', running ? 'off' : 'polite');
    if (running && inView && !hovered && !document.hidden) {
      timer = window.setTimeout(() => { move(1); schedule(); }, 8000);
    }
  }
  function showState() {
    toggle.innerHTML = paused ? icon('play') + t('Speel af') : icon('pause') + t('Pauze');
    toggle.setAttribute('aria-label', paused ? t('Speel af') + ' · ' + t('Vragen automatisch tonen') : t('Pauze') + ' · ' + t('Automatisch wisselen pauzeren'));
    schedule();
  }
  function pause() {
    if (!paused) { paused = true; showState(); }
  }
  toggle.onclick = () => { paused = !paused; showState(); };
  region.addEventListener('focusin', (e) => { if (e.target !== toggle || toggle.matches(':focus-visible')) pause(); });
  list.onpointerdown = pause;
  list.addEventListener('wheel', (e) => { if (e.deltaX) pause(); }, { passive: true });
  list.onpointerenter = (e) => { if (e.pointerType === 'mouse') { hovered = true; schedule(); } };
  list.onpointerleave = () => { hovered = false; schedule(); };
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', schedule);
  const settings = new MutationObserver(schedule);
  settings.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .5;
    schedule();
  }, { threshold: .5 });
  visibility.observe(list);
  showState();

  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) entry.target.classList.toggle('sq-visible', entry.intersectionRatio >= .6);
  }, { threshold: .6 });
  cards.forEach((card) => seen.observe(card));
  const leave = new MutationObserver(() => {
    if (view.contains(list)) return;
    window.clearTimeout(timer);
    document.removeEventListener('visibilitychange', schedule);
    motion.removeEventListener('change', schedule);
    resize.disconnect(); seen.disconnect(); settings.disconnect(); visibility.disconnect(); leave.disconnect();
  });
  leave.observe(view, { childList: true });
}
