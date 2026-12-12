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
  host.innerHTML = '<div data-teaser-frame></div><div class="teaser-controls"><button type="button" class="btn"></button><span class="note" role="status"></span></div>';
  const picture = host.querySelector<HTMLElement>('[data-teaser-frame]')!, button = host.querySelector('button')!, status = host.querySelector('[role="status"]')!;
  const draw = (state: State) => {
    const before = motionSnapshot(picture);
    leds = lesson.logic(state, leds, previous); previous = state;
    picture.innerHTML = lessonScene(lesson, state, leds, 'down', false, false);
    highlightMotion(picture, before);
  };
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
