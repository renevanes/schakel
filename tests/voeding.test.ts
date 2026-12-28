import { describe, expect, it } from 'vitest';
import { APP_LESSONS } from '../src/content/apparaten-lessen.ts';
import { VAK_LESSONS } from '../src/content/vak-lessen.ts';
import { VOEDING_PROEVEN, uitkomstVoeding, type ProefNaam } from '../src/content/voeding-lessen.ts';
import { VAK_ART } from '../src/lesson-art-vak.ts';
import { UITBREIDING_ART } from '../src/lesson-art-uitbreiding.ts';

const VOEDING = ['vak-spanning-aan-het-eind', 'vak-lading-als-buffer', 'vak-het-lampje-dimmen'];
const VOEDING_LESSEN = VAK_LESSONS.filter((l) => VOEDING.includes(l.slug));

describe('Voeding van een schakeling', () => {
  it('staat in de vakroute van Computer bouwen, met kaarten, vragen en proefjes', () => {
    const slugs = VAK_LESSONS.map((l) => l.slug);
    expect(slugs.indexOf('vak-spanning-aan-het-eind')).toBe(slugs.indexOf('vak-de-wetten-van-stroom') + 1);
    expect(slugs.slice(slugs.indexOf('vak-condensatoren-en-tijd') + 1).slice(0, 2)).toEqual(['vak-lading-als-buffer', 'vak-het-lampje-dimmen']);
    expect(VOEDING_LESSEN).toHaveLength(3);
    for (const lesson of VOEDING_LESSEN) {
      expect(APP_LESSONS.some((l) => l.slug === lesson.slug)).toBe(false);
      expect(VAK_ART[lesson.slug].length + (UITBREIDING_ART[lesson.slug]?.length ?? 0)).toBe(lesson.cards.length);
      expect(lesson.quiz[0].opts).toHaveLength(4);
      expect(VOEDING_PROEVEN[lesson.widget.w as ProefNaam].standen.filter(s => uitkomstVoeding(lesson.widget.w as ProefNaam, s.value).gelukt)).toHaveLength(1);
    }
  });
  it('bewaakt de grensgevallen en juiste standen van de drie modellen', () => {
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
