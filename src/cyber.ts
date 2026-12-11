/** Cybersecurity gebruikt hetzelfde lesscherm en dezelfde proefjes als de andere kijklessen. */
import { CYBER_CHAPTERS, CYBER_LESSONS } from './content/cyber-lessen';
import type { Words } from './content/pc-lessen';
import { matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import { pathArt } from './path-art';
import { renderKijkLesson, type Widget } from './pc';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const widgets: Record<string, Widget> = Object.fromEntries(CYBER_LESSONS.map((l) => {
  const x = l.exercise;
  const widget = x.kind === 'match' ? matchWidget(x.rows, () => x.options.map(w))
    : x.kind === 'order' ? orderWidget(x.items, x.start, () => t('Alles goed.'))
      : twoWayWidget(x.rows, ['check', () => w(x.labels[0])], ['x', () => w(x.labels[1])], () => t('Alles goed.'));
  return [l.widget.w, widget];
}));

export function renderCyberLesson(slug: string): void {
  const lesson = CYBER_LESSONS.find((l) => l.slug === slug);
  if (!lesson) { location.replace('#pad-cyber'); return; }
  const chapter = CYBER_CHAPTERS.find((ch) => ch.id === lesson.chapterId)!;
  renderKijkLesson({ lessons: CYBER_LESSONS, chapter, home: '#pad-cyber', widgets,
    cover: () => pathArt('cyber'),
    end: t('Je kunt nu een digitaal probleem herkennen, beperken en helpen herstellen. Oefen je plan met verzonnen gegevens voordat je het nodig hebt.'),
  }, slug);
}
