import { describe, expect, it } from 'vitest';
import { AI_LESSONS } from '../src/content/ai-lessen';
import { DIEP_LESSONS } from '../src/content/diep-lessen';
import { VAK_LESSONS } from '../src/content/vak-lessen';
import { TOEKOMST_LESSONS } from '../src/content/toekomst-lessen';
import { IDEEEN_LESSONS } from '../src/content/ideeen-lessen';
import { SOFT_LESSONS } from '../src/content/software-lessen';
import { AIP_LESSONS } from '../src/content/ai-programmeren-lessen';
import { GESCHIEDENIS_LESSONS } from '../src/content/geschiedenis-lessen';
import { NET_LESSONS } from '../src/content/netwerk-lessen';
import { PC_LESSONS } from '../src/content/pc-lessen';
import { PCB_LESSONS } from '../src/content/pcbouw-lessen';
import { REKEN_LESSONS } from '../src/content/reken-lessen';
import { VERHAAL_LESSONS } from '../src/content/verhaal-lessen';
import { PAD_VERHALEN } from '../src/content/pad-verhaal';
import { APP_LESSONS } from '../src/content/apparaten-lessen';
import { lessonArt, lessonArtKeys, makeArt } from '../src/lesson-art';

const ALL = [...DIEP_LESSONS, ...VAK_LESSONS, ...GESCHIEDENIS_LESSONS, ...TOEKOMST_LESSONS, ...IDEEEN_LESSONS, ...SOFT_LESSONS, ...AIP_LESSONS, ...NET_LESSONS, ...AI_LESSONS, ...PC_LESSONS, ...PCB_LESSONS, ...REKEN_LESSONS, ...VERHAAL_LESSONS, ...APP_LESSONS, ...PAD_VERHALEN.flatMap((v) => v.lessons)];

describe('de tekeningen bij de kijklessen', () => {
  it('horen bij bestaande lessen en hebben precies één tekening per uitlegkaart en per maakstap', () => {
    for (const k of lessonArtKeys()) {
      const L = ALL.find((x) => x.slug === k.slug);
      expect(L, k.slug).toBeTruthy();
      if (k.cards) expect(k.cards, k.slug).toBe(L!.cards.length);
      if (k.make) expect(k.make, k.slug).toBe(L!.make?.steps.length);
    }
  });
  it('geven elke kijkles (Nog dieper, Netwerk, AI, pc, pc samenstellen) tekeningen, ook bij Maak het zelf', () => {
    for (const L of ALL) {
      L.cards.forEach((_, n) => expect(lessonArt(L.slug, n), L.slug + ' kaart ' + n).toMatch(/<svg[\s\S]*<figcaption>.{10,}<\/figcaption>/));
      L.make?.steps.forEach((_, n) => expect(makeArt(L.slug, n), L.slug + ' stap ' + n).toContain('<svg'));
    }
  });
  it('maken geldige svg', () => {
    for (const k of lessonArtKeys()) for (let n = 0; n < k.cards; n++) {
      const html = lessonArt(k.slug, n);
      expect(html).not.toMatch(/NaN|undefined|,<|>,/);
      expect((html.match(/<g\b/g) ?? []).length).toBe((html.match(/<\/g>/g) ?? []).length);
    }
  });
});
