import { expect, it, vi } from 'vitest';
import { en } from '../src/content/en.ts';
import { nl } from '../src/content/nl.ts';
import { projects } from '../src/project-routes.ts';
vi.mock('../src/i18n.ts', () => ({t:(text:string) => text}));
it('houdt de vier projectroutes bereikbaar in beide talen, met bouwlessen en echte onderdelen', () => {
  expect(new Set(projects.map(p => p.key)).size).toBe(4);
  for (const project of projects) for (const content of [nl,en]) {
    expect(new Set(project.lessons).size).toBe(project.lessons.length);
    const lessons = project.lessons.map(slug => content.lessons.find(l => l.slug === slug)!);
    for (const lesson of lessons) expect(lesson).toBeDefined();
    expect(lessons.at(-1)!.steps.length).toBeGreaterThan(0);
    expect(lessons.at(-1)!.parts.length).toBeGreaterThan(0);
    expect(content.parts[project.image]).toBeDefined();
  }
});
