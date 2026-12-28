import { courseSymbol, mountCourseDemo } from './course-demo.ts';
import { t } from './i18n.ts';
import { view } from './shared.ts';
import './course.css';

/**
 * De leerlijn zit sinds de samenvoeging in de lessen zelf (zie lesson-theory.ts).
 * Hier staat alleen nog het proefje met de hele machine: de opwarmer bovenaan hoofdstuk 5 (Computer) van Computer bouwen.
 */
export const machineTeaser = (): string =>
  '<details class="course-teaser card"><summary><span class="course-emblem" aria-hidden="true">' + courseSymbol('programma') + '</span><span><b>' + t('Opwarmer: een machine met vier opdrachten') + '</b><small>' + t('Kijk wat er gebeurt als je dezelfde machine een andere volgorde geeft. In dit hoofdstuk bouw je hem zelf.') + '</small></span></summary>' +
  '<p>' + t('Tik vier keer op Volgende tik. Kijk naar het scherm. Kies daarna Andere volgorde en probeer het nog eens. Je hoeft nu nog niet te snappen hoe het werkt.') + '</p><div data-course-intro></div></details>';

export function prepareMachineTeaser(): void {
  const intro = view.querySelector<HTMLElement>('[data-course-intro]');
  if (intro) mountCourseDemo(intro, 'intro');
}
