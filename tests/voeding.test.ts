import { describe, expect, it } from 'vitest';
import { APP_LESSONS, APP_PARTS } from '../src/content/apparaten-lessen';
import { VOEDING_LESSEN, VOEDING_PROEVEN, uitkomstVoeding, type ProefNaam } from '../src/content/voeding-lessen';
import { APPARATEN_ART } from '../src/lesson-art-apparaten';

describe('Energie en voeding', () => {
  it('heeft vier opeenvolgende lessen met kaarten, vragen en proefjes', () => {
    expect(APP_PARTS.at(-1)?.first).toBe(VOEDING_LESSEN[0].slug);
    expect(APP_LESSONS.slice(-4)).toEqual(VOEDING_LESSEN);
    for (const lesson of VOEDING_LESSEN) {
      expect(APPARATEN_ART[lesson.slug]).toHaveLength(lesson.cards.length);
      expect(lesson.cards.every(card => card.levels?.bouwer?.length === 2 && card.levels.maker?.length === 2)).toBe(true);
      expect(lesson.quiz[0].opts).toHaveLength(4);
      expect(VOEDING_PROEVEN[lesson.widget.w as ProefNaam].standen.filter(s => uitkomstVoeding(lesson.widget.w as ProefNaam, s.value).gelukt)).toHaveLength(1);
    }
  });
  it('bewaakt de grensgevallen en juiste standen van de vier modellen', () => {
    expect(VOEDING_PROEVEN.wattuur.standen.map(s => uitkomstVoeding('wattuur', s.value).gelukt)).toEqual([false, false, true, false]);
    for (const stroom of [0, 0.5, 1, 2]) {
      const spanning = 5 - 0.5 * stroom;
      expect(uitkomstVoeding('spanningsval', stroom).power).toBe(spanning / 5 * 100);
      expect(uitkomstVoeding('spanningsval', stroom).gelukt).toBe(spanning < 4.5);
    }
    for (const capaciteit of [100, 200, 400]) {
      expect(uitkomstVoeding('condensatorPiek', capaciteit).gelukt).toBe(5 - 0.02 * 0.01 / (capaciteit * 1e-6) >= 4.5);
    }
    expect(uitkomstVoeding('ledPuls', 25).power).toBe(25);
  });
});
