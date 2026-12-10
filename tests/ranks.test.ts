import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { PATHS, pathItems } from '../src/paths';
import { lessonBadges, pathRank } from '../src/ranks';

describe('rangen en badges', () => {
  const robots = PATHS.find((p) => p.key === 'robots')!, slugs = pathItems(nl, robots).map((i) => i.slug);
  it('geeft Brons, Zilver en Goud op de afgesproken grens', () => {
    const done = (n: number) => Object.fromEntries(slugs.slice(0, n).map((x) => [x, true]));
    expect(pathRank(nl, { done: {} }, robots).rank).toBe(0);
    expect(pathRank(nl, { done: done(Math.ceil(slugs.length / 3)) }, robots).rank).toBe(1);
    expect(pathRank(nl, { done: done(slugs.length) }, robots).rank).toBe(2);
    expect(pathRank(nl, { done: done(slugs.length), builder: { builds: slugs.slice(0, Math.ceil(slugs.length / 2)) } }, robots).rank).toBe(3);
  });
  it('heeft samen met de zes algemene ongeveer dertig badges, met unieke namen', () => {
    const bs = lessonBadges(nl, { done: {} });
    expect(bs.length + 6).toBeGreaterThanOrEqual(30);
    expect(new Set(bs.map((b) => b.id)).size).toBe(bs.length);
    expect(bs.filter((b) => b.hidden).length).toBe(3);
  });
});
