import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { CHIP_YEARS, DIEP_CHAPTER_ID, DIEP_LESSONS } from '../src/content/diep-lessen.ts';
import { VAK_LESSONS } from '../src/content/vak-lessen.ts';
import { TOEKOMST_LESSONS } from '../src/content/toekomst-lessen.ts';
import { IDEEEN_LESSONS } from '../src/content/ideeen-lessen.ts';
import { GESCHIEDENIS_LESSONS } from '../src/content/geschiedenis-lessen.ts';
import { pathItems, pathOf } from '../src/paths.ts';
import { coil, conducts, glow, isNpn, pencilMilliamp, pencilOhm, relayLamp, wiringGate } from '../src/diep-core.ts';

describe('Nog dieper', () => {
  it('heeft acht lessen met uitleg, een proefje en vragen, in het Nederlands en het Engels', () => {
    expect(DIEP_LESSONS).toHaveLength(8);
    expect(new Set(DIEP_LESSONS.map((l) => l.widget.w)).size).toBe(8);
    const src = readFileSync('src/diep.ts', 'utf8');
    for (const l of DIEP_LESSONS) {
      expect(l.slug).toMatch(/^diep-[a-z0-9-]+$/);
      expect(src, l.widget.w).toMatch(new RegExp('\\n  ' + l.widget.w + ': '));
      expect(l.cards.length).toBeGreaterThanOrEqual(3);
      expect(l.quiz.length).toBeGreaterThanOrEqual(3);
      const words = [l.title, l.goal, l.learn, l.widget.h, l.widget.p, l.widget.goal, ...l.cards.flatMap((c) => [c.h, c.p]), ...l.quiz.flatMap((q) => [q.q, q.why, ...q.opts]),
        ...(l.make ? [...l.make.need, ...l.make.steps, l.make.safe] : [])];
      for (const [a, b] of words) { expect(a.trim(), l.slug).not.toBe(''); expect(b.trim(), l.slug).not.toBe(''); }
      if (l.built) expect(nl.lessons.some((x) => x.slug === l.built!.slug), l.built.slug).toBe(true);
    }
    /* Wat je thuis maakt heeft altijd een veiligheidsregel; de transistor, de chip, het glas en de EEPROM maak je niet thuis. */
    expect(DIEP_LESSONS.filter((l) => l.make).map((l) => l.slug)).toEqual(DIEP_LESSONS.slice(0, 3).map((l) => l.slug));
    expect(JSON.stringify(DIEP_LESSONS)).not.toMatch(/€|euro|prijs|winkel/i);
  });
  it('staat in Computer bouwen vlak voor de vakroute', () => {
    const p = pathOf('computer')!;
    for (const c of [nl, en]) expect(c.chapters.some((x) => x.id === DIEP_CHAPTER_ID)).toBe(true);
    const after = VAK_LESSONS.length + GESCHIEDENIS_LESSONS.length + TOEKOMST_LESSONS.length + IDEEEN_LESSONS.length;
    expect(pathItems(nl, p).slice(-DIEP_LESSONS.length - after, -after).map((i) => i.href)).toEqual(DIEP_LESSONS.map((l) => '#' + l.slug));
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderDiepLesson(h)');
  });
  it('de proefjes rekenen eerlijk', () => {
    expect(pencilOhm(10, 1)).toBe(2 * pencilOhm(5, 1));
    expect(pencilOhm(5, 2)).toBe(pencilOhm(5, 1) / 2);
    expect(glow(pencilMilliamp(5, 1))).not.toBe('goed');
    expect(glow(pencilMilliamp(1, 6))).toBe('goed');
    /* De streep is ook de stroomrem: nooit meer dan 20 mA door het lampje. */
    expect(pencilMilliamp(1, 6)).toBeLessThan(20);
    expect(coil(60, 3)).toMatchObject({ pulls: true, hot: true });
    expect(coil(300, 3)).toMatchObject({ pulls: true, hot: false });
    expect(coil(20, 1).pulls).toBe(false);
    expect([relayLamp('serie', true, false), relayLamp('naast', true, false), relayLamp('rust', true, false)]).toEqual([false, true, false]);
    expect(['serie', 'naast', 'rust'].map((x) => wiringGate(x as 'serie'))).toEqual(['EN', 'OF', 'NIET']);
    expect(isNpn(['N', 'P', 'N'])).toBe(true);
    expect([conducts(['N', 'P', 'N'], false), conducts(['N', 'P', 'N'], true), conducts(['N', 'N', 'N'], false)]).toEqual([false, true, true]);
    expect(CHIP_YEARS.map((c) => c.count)).toEqual([...CHIP_YEARS.map((c) => c.count)].sort((a, b) => a - b));
  });
});

describe('Nog dieper: lettervenster en EEPROM', () => {
  it('een puntje is donker met spanning, en alleen met bovenste filter', async () => {
    const { lcdDark, lcdMatches, LCD_L } = await import('../src/diep-core.ts');
    expect([lcdDark(false), lcdDark(true), lcdDark(true, false)]).toEqual([false, true, false]);
    expect(lcdMatches(LCD_L.map((r) => [...r].map((c) => c === '1')))).toBe(true);
    expect(lcdMatches(LCD_L.map((r) => [...r].map(() => false)))).toBe(false);
  });
  it('de EEPROM onthoudt zonder stroom, het werkgeheugen niet', async () => {
    const { writeBit, switchPower, readEeprom, readSram } = await import('../src/diep-core.ts');
    let c = writeBit({ eeprom: false, sram: 1, power: true }, 0);
    expect([readEeprom(c), readSram(c)]).toEqual([0, 0]);
    c = switchPower(switchPower(c));
    expect([readEeprom(c), readSram(c)]).toEqual([0, null]);
    expect(readEeprom(writeBit(c, 1))).toBe(1);
  });
});
