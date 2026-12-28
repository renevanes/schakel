import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { ALGO_START, ALGO_STEPS, GRID, GRID_FLIP, IDEEEN_CHAPTER_ID, IDEEEN_LESSONS, PACK_START, PLACES, PROGRAMS, ROADS, ROUTE_FROM, ROUTE_TO, SORT_START, TOWER_DISKS } from '../src/content/ideeen-lessen.ts';
import { badSpot, canMove, growth, inversions, isSorted, move, parity, runs, shortest, swapRight, towerMoves, unpack } from '../src/ideeen-core.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { pathOf } from '../src/paths.ts';

describe('Ideeën achter de computer', () => {
  it('heeft negen lessen met minstens vijf kaarten, een proefje en drie vragen, in het Nederlands en het Engels', () => {
    expect(IDEEEN_LESSONS).toHaveLength(9);
    expect(new Set(IDEEEN_LESSONS.map((l) => l.widget.w)).size).toBe(9);
    for (const l of IDEEEN_LESSONS) {
      expect(l.slug).toMatch(/^idee-[a-z0-9-]+$/);
      expect(l.cards.length).toBeGreaterThanOrEqual(5);
      expect(l.quiz).toHaveLength(3);
      for (const x of [l.title, l.goal, l.learn, ...l.cards.flatMap((c) => [c.h, c.p])]) expect(x[0] && x[1], l.slug).toBeTruthy();
    }
  });
  it('staat als extra route in Computer bouwen, met een leerdoelvraag', () => {
    for (const c of [nl, en]) expect(c.chapters.some((x) => x.id === IDEEEN_CHAPTER_ID)).toBe(true);
    expect(pathOf('computer')!.extra).toContain(IDEEEN_CHAPTER_ID);
    expect(readFileSync('src/content/pad-programma.ts', 'utf8')).toContain("'" + IDEEEN_CHAPTER_ID + "-1': [");
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderIdeeenLesson(h)');
  });
  it('de proefjes rekenen eerlijk', () => {
    /* Het stappenplan begint gehusseld. */
    expect(ALGO_START.slice().sort()).toEqual(ALGO_STEPS.map((_, i) => i));
    expect(ALGO_START).not.toEqual(ALGO_STEPS.map((_, i) => i));
    /* Sorteren: zo vaak wisselen als er paren verkeerd staan. */
    expect(isSorted(SORT_START)).toBe(false);
    expect(inversions(SORT_START)).toBe(7);
    let a = SORT_START.slice(), n = 0;
    for (let k = 0; k < 20; k++) for (let i = 0; i < a.length - 1; i++) if (a[i] > a[i + 1]) { a = swapRight(a, i); n++; }
    expect(isSorted(a)).toBe(true);
    expect(n).toBe(inversions(SORT_START));
    /* De snelste weg is een omweg, niet de weg met de minste stappen. */
    expect(shortest(PLACES.length, ROADS, ROUTE_FROM, ROUTE_TO)).toBe(10);
    /* Inpakken: de beginrij is slecht in te pakken, en uitpakken geeft precies het origineel. */
    expect(runs(PACK_START)).toHaveLength(16);
    expect(unpack(runs(PACK_START))).toEqual(PACK_START);
    expect(runs([0, 0, 0, 1, 1, 1, 1, 0])).toEqual([[3, 0], [4, 1], [1, 0]]);
    /* Fouten herstellen: één omgevallen bit geeft precies één rode rij en kolom, die het bit aanwijzen. */
    const g = GRID.slice(); g[GRID_FLIP] ^= 1;
    const bad = badSpot(g, parity(GRID));
    expect(bad.rows.length).toBe(1); expect(bad.cols.length).toBe(1);
    expect(bad.rows[0] * 3 + bad.cols[0]).toBe(GRID_FLIP);
    /* Groei: halveren is klein, alle volgordes enorm. */
    expect(growth(1000000).half).toBe(20);
    expect(growth(100).half).toBe(7);
    expect(growth(20).allLog10).toBeGreaterThan(18);
    /* De toren: zeven zetten voor drie schijven, en nooit groot op klein. */
    expect(towerMoves(TOWER_DISKS)).toBe(7);
    let p = [[3, 2, 1], [], []];
    expect(canMove(p, 0, 1)).toBe(true);
    p = move(p, 0, 1);
    expect(canMove(p, 0, 1)).toBe(false);
    p = [[3, 2, 1], [], []];
    const hanoi = (n: number, f: number, t: number, v: number): void => { if (!n) return; hanoi(n - 1, f, v, t); p = move(p, f, t); hanoi(n - 1, v, t, f); };
    hanoi(3, 0, 2, 1);
    expect(p[2]).toEqual([3, 2, 1]);
    /* Stopt het? Er zijn er van allebei. */
    expect(PROGRAMS.some((x) => x.stops) && PROGRAMS.some((x) => !x.stops)).toBe(true);
  });
});
