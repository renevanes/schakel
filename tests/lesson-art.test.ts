import { describe, expect, it } from 'vitest';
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
import { SDATA_LESSONS } from '../src/content/sensor-data-lessen';
import { MAAK_LESSONS } from '../src/content/maken-uitleg-lessen';
import { lessonArt, lessonArtKeys, makeArt } from '../src/lesson-art';

const ALL = [...DIEP_LESSONS, ...VAK_LESSONS, ...GESCHIEDENIS_LESSONS, ...TOEKOMST_LESSONS, ...IDEEEN_LESSONS, ...SOFT_LESSONS, ...AIP_LESSONS, ...TAAL_LESSONS, ...TOOLS_LESSONS, ...NET_LESSONS, ...AI_LESSONS, ...PC_LESSONS, ...PCB_LESSONS, ...REKEN_LESSONS, ...VERHAAL_LESSONS, ...APP_LESSONS, ...ENERGIE_LESSONS, ...WISKUNDE_LESSONS, ...BEV_LESSONS, ...SDATA_LESSONS, ...MAAK_LESSONS, ...RUIMTE_LESSONS, ...PAD_VERHALEN.flatMap((v) => v.lessons)];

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
    const negatief: string[] = [];
    for (const k of lessonArtKeys()) for (let n = 0; n < k.cards; n++) {
      const html = lessonArt(k.slug, n);
      expect(html).not.toMatch(/NaN|undefined|,<|>,/);
      // Een negatieve breedte, hoogte of straal geeft een fout in de browser (Site nakijken, 23 dec 2026).
      if (/\b(width|height|r|rx|ry)="-/.test(html)) negatief.push(k.slug + ' kaart ' + n);
      expect((html.match(/<g\b/g) ?? []).length).toBe((html.match(/<\/g>/g) ?? []).length);
    }
    expect(negatief).toEqual([]);
  });
  it('zetten tekst op een donkere chip in een lichte kleur', () => {
    const fout: string[] = [];
    for (const k of lessonArtKeys()) for (let n = 0; n < k.cards; n++) {
      const html = lessonArt(k.slug, n);
      const rects: { x: number; y: number; w: number; h: number; chip: boolean; at: number }[] = [];
      for (const m of html.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)"[^>]*class="([^"]*)"/g))
        rects.push({ x: +m[1], y: +m[2], w: +m[3], h: +m[4], chip: m[5].split(' ').includes('t-chip'), at: m.index });
      for (const t of html.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)" class="([^"]*)">([^<]*)/g)) {
        const x = +t[1], y = +t[2];
        const onder = rects.filter((r) => r.at < t.index && x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h).pop();
        if (onder?.chip && !t[3].includes('t-chiptx')) fout.push(`${k.slug} kaart ${n}: ${t[4]}`);
      }
    }
    expect(fout).toEqual([]);
  });
});
