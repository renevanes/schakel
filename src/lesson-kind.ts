import { icon } from './icons';
import { t } from './i18n';

const kinds = {
  doel: ['target', () => t('Lesdoel')],
  uitleg: ['book', () => t('Uitleg')],
  probeer: ['press', () => t('Zelf proberen')],
  vraag: ['chat', () => t('Checkvraag')],
  bouw: ['wrench', () => t('Bouwopdracht')],
  test: ['check', () => t('Test je bouwsel')],
  extra: ['bulb', () => t('Weetjes en verdieping')],
  klaar: ['next', () => t('Afronding')],
} as const;
export type LessonKind = keyof typeof kinds;
export const kindName = (kind: LessonKind): string => kinds[kind][1]();
export const kindTag = (kind: LessonKind): string =>
  '<span class="lesson-kind kind-' + kind + '">' + icon(kinds[kind][0]) + kindName(kind) + '</span>';

export const workModes = (digital: boolean, extra = ''): string =>
  '<div class="work-modes" role="group" aria-label="' + t('Hoe werk je aan deze stap?') + '">' +
  '<button type="button" class="btn" data-work="real" aria-pressed="' + !digital + '">' + icon('wrench') + t('Met echte onderdelen') + '</button>' +
  '<button type="button" class="btn" data-work="digital" aria-pressed="' + digital + '">' + icon('grid') + t('Op het scherm') + '</button>' + extra + '</div>';
