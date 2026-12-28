import { describe, expect, it } from 'vitest';
import { AGENT_START, AGENT_STEPS, FEED_SIZE, SOUND_HEARD, SOUND_WORDS, WHERE_CASES, fairScores, feed, feedShare, soundDiff, soundGuess } from '../src/content/ai-omjeheen.ts';
import { AI_PARTS, AI_MAIN_LESSONS } from '../src/content/ai-lessen.ts';

describe('AI om je heen', () => {
  it('staat als eigen deel in de hoofdroute, voor Verantwoord gebruiken', () => {
    const at = AI_PARTS.findIndex((p) => p.title[0] === 'AI om je heen');
    expect(at).toBeGreaterThan(0);
    expect(AI_PARTS[at + 1].first).toBe('ai-ai-en-de-wereld');
    expect(AI_MAIN_LESSONS.some((l) => l.slug === AI_PARTS[at].first)).toBe(true);
  });
  it('de tijdlijn wordt een bubbel als je steeds hetzelfde kijkt, en Verras me laat iets anders zien', () => {
    expect(feed([0, 0, 0, 0])).toEqual([0, 1, 2, 3]);
    expect(feed([2, 0, 0, 0])).toHaveLength(FEED_SIZE);
    expect(feedShare(feed([2, 0, 0, 0]), 0)).toBeGreaterThanOrEqual(0.75);
    const wild = feed([5, 0, 0, 0], true);
    expect(wild.at(-1)).not.toBe(0);
  });
  it('herkent het gehoorde woord als dichtstbijzijnde buur', () => {
    expect(SOUND_WORDS.every((s) => s.grid.length === 24)).toBe(true);
    expect(SOUND_WORDS[soundGuess(SOUND_HEARD)].word[0]).toBe('ja');
    expect(soundDiff(SOUND_HEARD, SOUND_WORDS[0].grid)).toBe(2);
  });
  it('een scheve oefenset geeft een gat tussen de groepen; een evenwichtige niet', () => {
    const [a0, b0] = fairScores(10), [a1, b1] = fairScores(50);
    expect(a0 - b0).toBeGreaterThan(20);
    expect(Math.min(a1, b1)).toBeGreaterThanOrEqual(90);
  });
  it('de assistent begint door elkaar en vraagt toestemming voor hij iets doet', () => {
    expect([...AGENT_START].sort()).toEqual(AGENT_STEPS.map((_, i) => i));
    expect(AGENT_START.some((s, i) => s === i)).toBe(false);
    expect(AGENT_STEPS[3][0]).toMatch(/Vraag jou/);
    expect(WHERE_CASES.some((c) => c.yes) && WHERE_CASES.some((c) => !c.yes)).toBe(true);
  });
});
