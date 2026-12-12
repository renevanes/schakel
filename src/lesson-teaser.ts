import { reducedMotion } from './display-settings';
import { t } from './i18n';
import { icon } from './icons';
import { highlightMotion, motionSnapshot } from './learning-motion';
import { lessonScene, mountStairScene, sceneKind } from './lesson-scenes';
import { sceneExamples } from './scene-examples';
import type { Lesson } from './content/types';
import type { State } from './core';

/** Korte voorproef zonder gevolgen voor de eigen schakeling of voortgang. */
export function mountCircuitTeaser(host: HTMLElement, lesson: Lesson): void {
  if (sceneKind(lesson.slug) === 'stairs') { mountStairScene(host, lesson); return; }
  const frames = sceneExamples[lesson.slug];
  if (!frames?.length) return;
  let previous: State = {}, leds = lesson.logic(previous, {}, {}), index = 0, timer: ReturnType<typeof setTimeout> | undefined;
  const auto = host.hasAttribute('data-teaser-auto');
  host.innerHTML = '<div data-teaser-frame></div>' + (auto ? '' : '<div class="teaser-controls"><button type="button" class="btn"></button><span class="note" role="status"></span></div>');
  const picture = host.querySelector<HTMLElement>('[data-teaser-frame]')!;
  const update = (state: State) => { leds = lesson.logic(state, leds, previous); previous = state; };
  const paint = () => {
    const before = motionSnapshot(picture);
    picture.innerHTML = lessonScene(lesson, previous, leds, 'down', false, false, false, false, auto);
    highlightMotion(picture, before);
  };
  const draw = (state: State) => { update(state); paint(); };
  if (auto) {
    if (reducedMotion()) { frames.forEach(update); paint(); return; }
    draw(frames[0]);
    /* De teller krijgt echte tikken en springt na 15 zelf terug naar 0. */
    loopTeaserInView(host, () => draw({ tick: !previous.tick }));
    return;
  }
  const button = host.querySelector('button')!, status = host.querySelector('[role="status"]')!;
  const buttonLabel = () => {
    button.innerHTML = icon(timer ? 'stop' : 'play') + (timer ? t('Stop het voorbeeld') : reducedMotion() ?
      (index ? t('Volgende voorbeeldstap') : t('Bekijk het voorbeeld stap voor stap')) : t('Speel het voorbeeld af'));
  };
  function advance() {
    timer = undefined;
    if (!host.isConnected) return;
    if (!index) { previous = {}; leds = lesson.logic(previous, {}, {}); }
    draw(frames[index++]);
    status.textContent = t('Stap ') + index + t(' van ') + frames.length + (picture.querySelector('figcaption') ? ' · ' + picture.querySelector('figcaption')!.textContent : '');
    if (index >= frames.length) index = 0;
    else if (!reducedMotion()) timer = setTimeout(advance, sceneKind(lesson.slug) === 'night' ? 1200 : 680);
    buttonLabel();
  }
  button.onclick = () => {
    if (timer) { clearTimeout(timer); timer = undefined; index = 0; buttonLabel(); }
    else advance();
  };
  draw(frames[0]); buttonLabel();
}

/** Doorlopend zodra het plaatje zichtbaar is, met een kleine pauzeknop. */
function loopTeaserInView(host: HTMLElement, tick: () => void): void {
  let paused = false, inView = false, timer: ReturnType<typeof setTimeout> | undefined;
  const observer = typeof IntersectionObserver === 'undefined' ? undefined :
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting && entry.intersectionRatio >= .75; sync(); }, {
      threshold: .75,
      rootMargin: '0px 0px -' + Math.ceil(host.closest('.les-cover')?.querySelector('.cover-start')?.getBoundingClientRect().height ?? 0) + 'px 0px',
    });
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'btn teaser-pause';
  host.append(button);
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  function sync() {
    button.hidden = reducedMotion();
    const label = paused ? t('Animatie hervatten') : t('Animatie pauzeren');
    if (button.title !== label) {
      button.setAttribute('aria-label', label); button.title = label;
      button.innerHTML = icon(paused ? 'play' : 'pause');
    }
    if (!host.isConnected || paused || !inView || document.hidden || button.hidden) { clearTimeout(timer); timer = undefined; }
    else if (!timer) timer = setTimeout(next, 490);
  }
  function next() {
    timer = undefined;
    if (host.isConnected && !reducedMotion() && inView && !document.hidden && !paused) tick();
    sync();
  }
  const removal = new MutationObserver(() => {
    if (!host.isConnected) {
      observer?.disconnect(); removal.disconnect(); clearTimeout(timer);
      document.removeEventListener('visibilitychange', sync); media.removeEventListener('change', sync);
    }
  });
  button.onclick = () => { paused = !paused; sync(); };
  removal.observe(document.getElementById('view') ?? document.body, { childList: true, subtree: true });
  observer?.observe(host);
  inView = !observer; // Ook bruikbaar in een oudere WebView zonder IntersectionObserver.
  document.addEventListener('visibilitychange', sync); media.addEventListener('change', sync);
  sync();
}

/** Zet bestaande bewegende tekeningen pas aan als iemand het voorbeeld wil zien. */
export function artTeaser(markup: string): string {
  return '<div class="art-teaser" data-art-teaser><div>' + markup + '</div>' +
    '<div class="teaser-controls"><button type="button" class="btn" data-play-art hidden></button></div></div>';
}
export function mountArtTeaser(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>('[data-art-teaser]').forEach(host => {
    const button = host.querySelector<HTMLButtonElement>('[data-play-art]')!;
    if (reducedMotion()) return;
    const animated = [...host.querySelectorAll('svg *')].some(el => getComputedStyle(el).animationName !== 'none');
    if (!animated) return;
    button.hidden = false;
    const sync = () => {
      const playing = host.classList.contains('teaser-playing');
      button.innerHTML = icon(playing ? 'stop' : 'play') + (playing ? t('Stop het voorbeeld') : t('Speel het voorbeeld af'));
    };
    button.onclick = () => { host.classList.toggle('teaser-playing'); sync(); };
    sync();
  });
}
