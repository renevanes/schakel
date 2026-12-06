import { course, levels, type CourseChapter, type Level } from './content/course';

export type CourseStop = { chapter: CourseChapter; level: Level; backToTask: boolean };
export const courseHash = (chapter: CourseChapter, level: Level = 'begrijpen', task = false): string =>
  'cursus-' + chapter.key + '-' + level + (task ? '-opdracht' : '');

export function parseCourseHash(hash: string): CourseStop | undefined {
  const match = /^cursus-([a-z]+)-([a-z]+)(-opdracht)?$/.exec(hash);
  if (!match) return;
  const chapter = course.find(c => c.key === match[1]);
  const level = levels.find(l => l === match[2]);
  if (chapter && level) return { chapter, level, backToTask: !!match[3] };
}

export function practiceHash(chapter: CourseChapter, level: Level): string {
  return 'les-' + chapter.practice.lesson + '?terug=' + courseHash(chapter, level, true);
}

export function parseLessonHash(hash: string): { id: number; returnTo?: string } | undefined {
  const match = /^les-(\d+)(?:\?terug=([a-z-]+))?$/.exec(hash);
  if (!match) return;
  const id = Number(match[1]);
  const stop = match[2] ? parseCourseHash(match[2]) : undefined;
  return { id, returnTo: stop?.backToTask && stop.chapter.practice.lesson === id ? match[2] : undefined };
}
