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
    picture.innerHTML = lessonScene(lesson, previous, leds, 'down', false, false);
    highlightMotion(picture, before);
  };
  const draw = (state: State) => { update(state); paint(); };
  if (auto) {
    if (reducedMotion()) { frames.forEach(update); paint(); return; }
    draw(frames[0]);
    playOnceInView(host, frames.slice(1).map(frame => () => draw(frame)));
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

/** Speel één korte reeks, pas zodra het plaatje zichtbaar is. Geen lus of extra knop. */
function playOnceInView(host: HTMLElement, changes: (() => void)[]): void {
  let index = 0, timer: ReturnType<typeof setTimeout> | undefined, observer: IntersectionObserver | undefined;
  const cleanup = () => { observer?.disconnect(); removal.disconnect(); clearTimeout(timer); };
  const next = () => {
    timer = undefined;
    if (!host.isConnected || reducedMotion()) { cleanup(); return; }
    changes[index++]?.();
    if (index >= changes.length) cleanup();
    else timer = setTimeout(next, 620);
  };
  const removal = new MutationObserver(() => { if (!host.isConnected) cleanup(); });
  removal.observe(document.body, { childList: true, subtree: true });
  if (typeof IntersectionObserver === 'undefined') { timer = setTimeout(next, 400); return; }
  const visible = .75;
  const barHeight = host.closest('.les-cover')?.querySelector('.cover-start')?.getBoundingClientRect().height ?? 0;
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < visible) { clearTimeout(timer); timer = undefined; }
    else if (!timer) timer = setTimeout(next, 400);
  }, { threshold: visible, rootMargin: '0px 0px -' + Math.ceil(barHeight) + 'px 0px' });
  observer.observe(host);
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
