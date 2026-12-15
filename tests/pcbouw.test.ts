import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { CABLES, CAUSES, INSTALL_START, INSTALL_STEPS, LAMPS, PCB_CHAPTER_ID, PCB_LESSONS, PLACES, SAFE_TASKS } from '../src/content/pcbouw-lessen';
import { currentPath, pathItems, pathOf } from '../src/paths';
import { PASTE_RIGHT, cpuRight, orderRight, slotVerdict } from '../src/pcbouw-core';
import { PAD_VERHALEN } from '../src/content/pad-verhaal';
const verhaal = (k: string): string[] => PAD_VERHALEN.find((v) => v.pad === k)!.lessons.map((l) => l.slug);

describe('Pc samenstellen', () => {
  it('heeft zeven lessen met uitleg, een proefje en vragen, in het Nederlands en het Engels', () => {
    expect(PCB_LESSONS).toHaveLength(7);
    expect(new Set(PCB_LESSONS.map((l) => l.widget.w)).size).toBe(7);
    const src = readFileSync('src/pcbouw.ts', 'utf8');
    for (const l of PCB_LESSONS) {
      expect(l.slug).toMatch(/^pcb-[a-z0-9-]+$/);
      expect(src, l.widget.w).toMatch(new RegExp('\\n  ' + l.widget.w + ': '));
      expect(l.cards.length).toBeGreaterThanOrEqual(3);
      expect(l.quiz.length).toBeGreaterThanOrEqual(3);
      const words = [l.title, l.goal, l.learn, l.widget.h, l.widget.p, l.widget.goal, ...l.cards.flatMap((c) => [c.h, c.p]), ...l.quiz.flatMap((q) => [q.q, q.why, ...q.opts])];
      for (const [a, b] of words) { expect(a.trim(), l.slug).not.toBe(''); expect(b.trim(), l.slug).not.toBe(''); }
      if (l.built) expect(nl.lessons.some((x) => x.slug === l.built!.slug), l.built.slug).toBe(true);
    }
    expect(JSON.stringify(PCB_LESSONS)).not.toMatch(/€|euro|prijs|winkel/i);
  });
  it('is een eigen pad met hoofdstuk 11', () => {
    const p = pathOf('samenstellen')!;
    for (const c of [nl, en]) expect(c.chapters.some((x) => x.id === PCB_CHAPTER_ID)).toBe(true);
    expect(pathItems(nl, p).map((i) => i.href)).toEqual([...verhaal('samenstellen'), ...PCB_LESSONS.map((l) => l.slug)].map((s) => '#' + s));
    expect(currentPath(nl, { done: {}, started: { [PCB_LESSONS[1].slug]: 9 } }).key).toBe('samenstellen');
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderPcbLesson(h)');
  });
  it('de proefjes hebben één goed antwoord', () => {
    expect(slotVerdict(['B2', 'A2'])).toBe('goed');
    expect(slotVerdict(['A1', 'B1'])).toBe('werkt');
    expect(slotVerdict(['A1', 'A2'])).toBe('een-kanaal');
    expect(slotVerdict(['A2'])).toBe('leeg');
    expect([0, 1, 2, 3].filter(cpuRight)).toHaveLength(1);
    expect(cpuRight(0)).toBe(false);
    expect(PASTE_RIGHT).toBe(1);
    expect(orderRight(INSTALL_STEPS.map((_, i) => i)).every(Boolean)).toBe(true);
    expect(orderRight(INSTALL_START).every(Boolean)).toBe(false);
    expect([...INSTALL_START].sort()).toEqual(INSTALL_STEPS.map((_, i) => i));
    expect(new Set(CABLES.map((c) => c.place)).size).toBe(PLACES.length);
    expect(new Set(LAMPS.map((c) => c.cause)).size).toBe(CAUSES.length);
    expect(SAFE_TASKS.some((x) => x.ok) && SAFE_TASKS.some((x) => !x.ok)).toBe(true);
  });
});
