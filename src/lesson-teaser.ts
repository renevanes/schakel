import { reducedMotion } from './display-settings';
import { t } from './i18n';
import { icon } from './icons';
import { highlightMotion, motionSnapshot } from './learning-motion';
import { lessonScene, mountStairScene, samStairAction, sceneKind } from './lesson-scenes';
import { sceneExamples } from './scene-examples';
import type { Lesson } from './content/types';
import type { State } from './core';

/** Gebruik dezelfde ingangen als in de les, zonder een tweede rekenmodel. */
export function circuitTeaserFrames(lesson: Lesson): readonly State[] {
  return sceneExamples[lesson.slug] ?? lesson.sequence ?? [];
}

function mountStairTeaser(host: HTMLElement, lesson: Lesson): void {
  const picture = document.createElement('div'); host.append(picture);
  let state: State = {};
  const draw = () => {
    picture.innerHTML = lessonScene(lesson, state, lesson.logic(state), sam.floor, sam.walk, false, sam.gesture, sam.arrived);
  };
  const sam = samStairAction(picture, draw, key => { state = { ...state, [key]: !state[key] }; }, '[data-lesson-scene]');
  draw();
  if (reducedMotion()) return;
  loopTeaserInView(host, () => sam.start(sam.floor === 'down' ? 'B' : 'A'), 3500, running => {
    if (!running) { sam.cancel(); draw(); }
  });
}

/** Korte voorproef zonder gevolgen voor de eigen schakeling of voortgang. */
export function mountCircuitTeaser(host: HTMLElement, lesson: Lesson): void {
  const auto = host.hasAttribute('data-teaser-auto'), kind = sceneKind(lesson.slug);
  if (kind === 'stairs') { if (auto) mountStairTeaser(host, lesson); else mountStairScene(host, lesson); return; }
  const frames = auto ? circuitTeaserFrames(lesson) : sceneExamples[lesson.slug];
  if (!frames?.length) return;
  let previous: State = {}, leds = lesson.logic(previous, {}, {}), index = 0, timer: ReturnType<typeof setTimeout> | undefined;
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
    if (lesson.slug === 'de-teller') {
      /* De echte teller springt na 15 zelf terug naar 0. */
      loopTeaserInView(host, () => draw({ tick: !previous.tick }), 490);
    } else {
      index = 1;
      loopTeaserInView(host, () => {
        if (!index) { previous = {}; leds = lesson.logic(previous, {}, {}); }
        draw(frames[index]);
        index = (index + 1) % frames.length;
      }, kind === 'night' ? 1350 : 780);
    }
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
function loopTeaserInView(host: HTMLElement, tick?: () => void, interval = 0, onPlay?: (running: boolean) => void): void {
  let playing = false, first = true;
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
    const canPlay = host.isConnected && !paused && inView && !document.hidden && !button.hidden;
    if (canPlay !== playing) { playing = canPlay; onPlay?.(playing); }
    if (!playing) { clearTimeout(timer); timer = undefined; }
    else if (tick && !timer) timer = setTimeout(next, first ? Math.min(490, interval) : interval);
  }
  function next() {
    timer = undefined;
    if (host.isConnected && !reducedMotion() && playing) { first = false; tick?.(); }
    sync();
  }
  const removal = new MutationObserver(() => {
    if (!host.isConnected) {
      observer?.disconnect(); removal.disconnect(); clearTimeout(timer); if (playing) onPlay?.(false);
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
export function artTeaser(markup: string, auto = false): string {
  if (!markup) return '';
  return '<div class="art-teaser" data-art-teaser' + (auto ? ' data-teaser-auto' : '') + '><div>' + markup + '</div>' +
    (auto ? '' : '<div class="teaser-controls"><button type="button" class="btn" data-play-art hidden></button></div>') + '</div>';
}
export function mountArtTeaser(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>('[data-art-teaser]').forEach(host => {
    if (reducedMotion() || host.querySelector('.teaser-pause')) return;
    const candidates = host.hasAttribute('data-teaser-auto') ? 'div *' : 'svg *';
    const animated = [...host.querySelectorAll(candidates)].some(el => getComputedStyle(el).animationName !== 'none');
    if (!animated) return;
    if (host.hasAttribute('data-teaser-auto')) {
      loopTeaserInView(host, undefined, 0, playing => host.classList.toggle('teaser-playing', playing));
      return;
    }
    const button = host.querySelector<HTMLButtonElement>('[data-play-art]')!;
    button.hidden = false;
    const sync = () => {
      const playing = host.classList.contains('teaser-playing');
      button.innerHTML = icon(playing ? 'stop' : 'play') + (playing ? t('Stop het voorbeeld') : t('Speel het voorbeeld af'));
    };
    button.onclick = () => { host.classList.toggle('teaser-playing'); sync(); };
    sync();
  });
}
