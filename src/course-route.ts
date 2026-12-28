import { course, levels, type CourseChapter, type Level } from './content/course.ts';

export const coursePages = ['intro', 'uitleg-1', 'uitleg-2', 'uitleg-3', 'proberen', 'checkvraag', 'opdracht', 'verdieping', 'afronding'] as const;
export type CoursePage = typeof coursePages[number];
export type CourseStop = { chapter: CourseChapter; level: Level; page: CoursePage; backToTask: boolean };
export const courseHash = (chapter: CourseChapter, level: Level = 'begrijpen', page: CoursePage | boolean = 'intro'): string =>
  'cursus-' + chapter.key + '-' + level + (page === true ? '-opdracht' : page && page !== 'intro' ? '-' + page : '');

export function parseCourseHash(hash: string): CourseStop | undefined {
  const match = /^cursus-([a-z]+)-([a-z]+)(?:-([a-z0-9-]+))?$/.exec(hash);
  if (!match) return undefined;
  const chapter = course.find(c => c.key === match[1]);
  const level = levels.find(l => l === match[2]);
  const page = coursePages.find(p => p === (match[3] ?? 'intro'));
  if (chapter && level && page) return { chapter, level, page, backToTask: page === 'opdracht' };
  return undefined;
}

/** Een leslink: les-<nummer>, eventueel met ?werk=real of digital. Een oude terugweg (?terug=) wordt genegeerd. */
export function parseLessonHash(hash: string): { id: number; work?: 'real' | 'digital' } | undefined {
  const match = /^les-(\d+)(?:\?(.+))?$/.exec(hash);
  if (!match) return;
  const mode = new URLSearchParams(match[2]).get('werk');
  return { id: Number(match[1]), ...(mode === 'real' || mode === 'digital' ? {work: mode} : {}) };
}
