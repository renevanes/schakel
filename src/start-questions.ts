import { START_QUESTIONS } from './content/startvragen';
import type { Content } from './content/types';
import { reducedMotion } from './display-settings';
import { lang, t } from './i18n';
import { icon } from './icons';
import { questionSeries } from './question-series';
import { questionArt } from './start-art';

/* Hoe lang een vraag in beeld blijft. Het balkje onder de carrousel loopt in dezelfde tijd vol. */
const SHOW_MS = 7000;

export function startQuestions(content: Content, grid = false): string {
  const language = lang === 'en' ? 1 : 0;
  const cards = START_QUESTIONS.map((question) => {
    const { items, path, min, max, href } = questionSeries(content, question);
    return `<a class="start-q pad-${path.key}" href="${href}">
      <span class="sq-picture">${questionArt(question.art)}</span>
      <span class="sq-copy">
        <small>${question.topic[language]}</small><b>${question.q[language]}</b>
        <span class="sq-foot"><span>${items.length}${t(' lessen')} · ${min}–${max}${t(' min')}</span>${icon('next', 'ic sq-go')}</span>
      </span></a>`;
  });
  if (grid) return `<ul class="sq-grid">${cards.map((card) => '<li>' + card + '</li>').join('')}</ul>`;
  const slides = cards.map((card, i) =>
    `<div class="sq-item" role="group" aria-roledescription="${t('dia')}" aria-label="${i + 1}${t(' van ')}${cards.length}">${card}</div>`).join('');
  const dots = cards.map(() => '<i></i>').join('');
  return `<section class="stack" id="vragen" aria-labelledby="sq-title" aria-roledescription="${t('carrousel')}">
    <div class="sq-head"><div class="sq-label"><h2 id="sq-title">${t('Begin met een vraag')}</h2>
      <span id="sq-count" aria-hidden="true"></span></div>
      <div class="sq-controls">
        <button type="button" aria-controls="sq-list" id="sq-toggle"></button>
        <button type="button" aria-controls="sq-list" id="sq-prev">${icon('back')}${t('Vorige')}</button>
        <button type="button" aria-controls="sq-list" id="sq-next">${t('Volgende')}${icon('next')}</button>
      </div>
    </div>
    <div class="sq-stage" id="sq-list" aria-live="off">${slides}</div>
    <div class="sq-dots" aria-hidden="true">${dots}</div></section>`;
}

// Onthoud een handmatige keuze bij terugkeer op Start.
let lastQuestion = '', paused = false;

export function wireQuestions(view: HTMLElement): void {
  const region = view.querySelector<HTMLElement>('#vragen')!;
  const stage = region.querySelector<HTMLElement>('#sq-list')!;
  const slides = [...stage.querySelectorAll<HTMLElement>('.sq-item')];
  const cards = slides.map((slide) => slide.querySelector('a')!);
  const dots = [...region.querySelectorAll<HTMLElement>('.sq-dots i')];
  const prev = region.querySelector<HTMLButtonElement>('#sq-prev')!, next = region.querySelector<HTMLButtonElement>('#sq-next')!;
  const toggle = region.querySelector<HTMLButtonElement>('#sq-toggle')!;
  const count = region.querySelector<HTMLElement>('#sq-count')!;
  let current = Math.max(0, cards.findIndex((card) => card.hash === lastQuestion));
  let hovered = false, inView = false, timer: number | undefined, left = SHOW_MS, since = 0;
  region.style.setProperty('--sq-time', SHOW_MS + 'ms');
  cards.forEach((card) => { card.onclick = () => { lastQuestion = card.hash; }; });

  function show(index: number, by = 0) {
    const before = current;
    current = (index + slides.length) % slides.length;
    region.dataset.dir = by < 0 ? 'back' : 'forward';
    slides.forEach((slide, i) => {
      slide.classList.toggle('on', i === current);
      slide.classList.toggle('out', by !== 0 && i === before && i !== current);
      slide.inert = i !== current;
    });
    cards.forEach((card, i) => card.classList.toggle('sq-visible', inView && i === current));
    count.textContent = (current + 1) + t(' van ') + slides.length;
    restart();
  }
  function move(by: number) { show(current + by, by); }
  if (slides.length < 2) {
    region.querySelector<HTMLElement>('.sq-controls')!.hidden = true;
    region.querySelector<HTMLElement>('.sq-dots')!.hidden = true;
    show(0);
    return;
  }

  // Stil bij aanraken, focus, hover of minder beweging. Een balkje toont hoe lang de vraag nog blijft staan.
  function schedule() {
    window.clearTimeout(timer);
    if (since) { left -= performance.now() - since; since = 0; }
    const reduced = reducedMotion();
    toggle.hidden = reduced;
    const auto = !paused && !reduced;
    region.classList.toggle('sq-auto', auto);
    stage.setAttribute('aria-live', auto ? 'off' : 'polite');
    const go = auto && inView && !hovered && !document.hidden;
    region.classList.toggle('sq-hold', !go);
    if (go) {
      since = performance.now();
      timer = window.setTimeout(() => { since = 0; move(1); }, Math.max(0, left));
    }
  }
  function restart() {
    left = SHOW_MS; since = 0;
    dots.forEach((dot) => dot.classList.remove('on'));
    void region.offsetWidth;
    dots[current].classList.add('on');
    schedule();
  }
  function showState() {
    toggle.innerHTML = paused ? icon('play') + t('Speel af') : icon('pause') + t('Pauze');
    toggle.setAttribute('aria-label', paused ? t('Speel af') + ' · ' + t('Vragen automatisch tonen') : t('Pauze') + ' · ' + t('Automatisch wisselen pauzeren'));
    schedule();
  }
  function pause() {
    if (!paused) { paused = true; showState(); }
  }
  toggle.onclick = () => { paused = !paused; showState(); if (!paused) restart(); };
  prev.onclick = () => { pause(); move(-1); };
  next.onclick = () => { pause(); move(1); };

  stage.onkeydown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const to = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: slides.length - 1 }[e.key];
    if (typeof to !== 'number') return;
    e.preventDefault();
    pause();
    show(to, Math.sign(to - current));
    cards[current].focus({ preventScroll: true });
  };
  // Vegen op een aanraakscherm; verticaal schuiven blijft de pagina bewegen.
  let startX = 0, startY = 0, swiped = false, wheelAt = 0;
  stage.onpointerdown = (e) => { pause(); startX = e.clientX; startY = e.clientY; swiped = false; };
  stage.onpointerup = (e) => {
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (e.pointerType === 'mouse' || Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    swiped = true;
    move(dx < 0 ? 1 : -1);
  };
  stage.addEventListener('click', (e) => { if (swiped) { e.preventDefault(); swiped = false; } }, true);
  stage.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) < 20 || Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
    e.preventDefault();
    pause();
    if (e.timeStamp - wheelAt > 600) move(e.deltaX > 0 ? 1 : -1);
    wheelAt = e.timeStamp;
  });
  region.addEventListener('focusin', (e) => { if (e.target !== toggle || toggle.matches(':focus-visible')) pause(); });
  region.onpointerenter = (e) => { if (e.pointerType === 'mouse') { hovered = true; schedule(); } };
  region.onpointerleave = () => { hovered = false; schedule(); };

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', schedule);
  const settings = new MutationObserver(schedule);
  settings.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .5;
    cards.forEach((card, i) => card.classList.toggle('sq-visible', inView && i === current));
    schedule();
  }, { threshold: .5 });
  visibility.observe(stage);
  show(current);
  showState();

  const leave = new MutationObserver(() => {
    if (view.contains(stage)) return;
    window.clearTimeout(timer);
    document.removeEventListener('visibilitychange', schedule);
    motion.removeEventListener('change', schedule);
    settings.disconnect(); visibility.disconnect(); leave.disconnect();
  });
  leave.observe(view, { childList: true });
}
