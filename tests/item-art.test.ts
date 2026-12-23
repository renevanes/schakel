import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { AI_LESSONS } from '../src/content/ai-lessen';
import { DIEP_LESSONS } from '../src/content/diep-lessen';
import { VAK_LESSONS } from '../src/content/vak-lessen';
import { TOEKOMST_LESSONS } from '../src/content/toekomst-lessen';
import { IDEEEN_LESSONS } from '../src/content/ideeen-lessen';
import { SOFT_LESSONS } from '../src/content/software-lessen';
import { TAAL_LESSONS, TOOLS_LESSONS } from '../src/content/programmeertalen-lessen';
import { AIP_LESSONS } from '../src/content/ai-programmeren-lessen';
import { GESCHIEDENIS_LESSONS } from '../src/content/geschiedenis-lessen';
import { NET_LESSONS } from '../src/content/netwerk-lessen';
import { PC_LESSONS } from '../src/content/pc-lessen';
import { PCB_LESSONS } from '../src/content/pcbouw-lessen';
import { REKEN_LESSONS } from '../src/content/reken-lessen';
import { VERHAAL_LESSONS } from '../src/content/verhaal-lessen';
import { PAD_VERHALEN } from '../src/content/pad-verhaal';
import { APP_LESSONS } from '../src/content/apparaten-lessen';
import { ENERGIE_LESSONS } from '../src/content/energie-lessen';
import { WISKUNDE_LESSONS } from '../src/content/wiskunde-lessen';
import { BEV_LESSONS } from '../src/content/beveiliging/pad';
import { RUIMTE_LESSONS } from '../src/content/ruimtevaart-lessen';
import { codeSet } from '../src/paths';
import { buildThumb, codeThumb, kijkThumb, lessonArtId, loadLessonArt } from '../src/item-art';

describe('het plaatje van elke les in de lesoverzichten', () => {
  it('geeft elke bouwles een eigen tekening, en Je spullen en Het prikbord verschillen', () => {
    for (const L of nl.lessons) expect(buildThumb(L), L.slug).toMatch(/class="lthumb wide[^"]*"[\s\S]*<svg/);
    const id = (slug: string) => lessonArtId(nl.lessons.find((l) => l.slug === slug)!);
    expect(id('je-spullen')).not.toBe(id('het-prikbord'));
  });
  it('zet eerst een leeg vakje neer en daarna de tekening, zodra de tekeningen geladen zijn', async () => {
    expect(kijkThumb('ai-een-neuron')).toMatch(/data-cover="ai-een-neuron"/);
    await loadLessonArt();
    expect(kijkThumb('ai-een-neuron')).toMatch(/<svg/);
  });
  it('geeft elke kijkles de tekening van zijn eerste uitlegkaart', async () => {
    await loadLessonArt();
    for (const L of [...DIEP_LESSONS, ...VAK_LESSONS, ...GESCHIEDENIS_LESSONS, ...TOEKOMST_LESSONS, ...IDEEEN_LESSONS, ...SOFT_LESSONS, ...AIP_LESSONS, ...TAAL_LESSONS, ...TOOLS_LESSONS, ...NET_LESSONS, ...AI_LESSONS, ...PC_LESSONS, ...PCB_LESSONS, ...REKEN_LESSONS, ...VERHAAL_LESSONS, ...APP_LESSONS, ...ENERGIE_LESSONS, ...WISKUNDE_LESSONS, ...BEV_LESSONS, ...RUIMTE_LESSONS, ...PAD_VERHALEN.flatMap((v) => v.lessons)]) expect(kijkThumb(L.slug), L.slug).toContain('ta-thumb');
  });
  it('geeft elke programmeerles een plaatje van wat het programma doet', () => {
    for (const key of ['programmeren', 'robots', 'sensoren', 'pico', 'esp32']) for (const L of codeSet(key).lessons) {
      const html = codeThumb(L);
      expect(html, L.slug).toMatch(/lthumb wide code-thumb[\s\S]*<svg/);
      expect(html).not.toMatch(/role="img"|NaN|undefined/); expect(html).not.toMatch(/\b(width|height|r|rx|ry)="-/);
    }
  });
});
