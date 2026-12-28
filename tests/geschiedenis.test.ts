import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { AANKOMST, ACCU_WH, DAG_UUR, GESCHIEDENIS_CHAPTER_ID, GESCHIEDENIS_LESSONS, LETTER_A, PAKKETJES, RUIT, TIJD, TURING_START } from '../src/content/geschiedenis-lessen.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { PATHS } from '../src/paths.ts';
import { APPARATEN, KERNEN, LICHT, LIJN_NM, SOMMEN, TOEKOMST_CHAPTER_ID, TOEKOMST_LESSONS } from '../src/content/toekomst-lessen.ts';
import { blokkenKeuze, halveDraai, isZeker, kansen, lichtScherp, meet, omdraaien, rekenTijd, batteryHours, booleLamp, plusOne, postAsk, postStart, postTap, rowValue, sameCard, tapeValue, turingStart, turingStep, turnWheel, type Turing } from '../src/geschiedenis-core.ts';

describe('route Hoe de computer ontstond', () => {
  it('heeft lessen met genoeg uitleg op elk niveau, een eigen proefje en vragen', () => {
    expect(new Set(GESCHIEDENIS_LESSONS.map((l) => l.widget.w)).size).toBe(GESCHIEDENIS_LESSONS.length);
    const src = readFileSync('src/geschiedenis.ts', 'utf8');
    for (const l of GESCHIEDENIS_LESSONS) {
      expect(l.slug).toMatch(/^geschiedenis-[a-z0-9-]+$/);
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(5);
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(3);
      for (const c of l.cards) expect(c.levels?.bouwer && c.levels?.maker, l.slug + ' ' + c.h[0]).toBeTruthy();
      expect(src, l.widget.w).toMatch(new RegExp('\\b' + l.widget.w + '[,:]'));
    }
  });
  it('wijst bij elke les aan waar je het idee terugziet in een bouwles', () => {
    for (const l of GESCHIEDENIS_LESSONS) {
      expect(l.built, l.slug).toBeTruthy();
      expect(nl.lessons.some((x) => x.slug === l.built!.slug), l.slug + ' → ' + l.built!.slug).toBe(true);
    }
  });
  it('zet elke les op de tijdlijn, van oud naar nieuw, met een jaartal dat ook in de les staat', () => {
    const years = GESCHIEDENIS_LESSONS.map((l) => TIJD[l.slug]?.jaar);
    expect(years.every((y) => typeof y === 'number')).toBe(true);
    expect([...years].sort((a, b) => a - b)).toEqual(years);
    for (const l of GESCHIEDENIS_LESSONS) expect(l.cards.map((c) => c.p[0]).join(' '), l.slug).toContain(String(TIJD[l.slug].jaar));
    expect(Object.keys(TIJD).every((k) => GESCHIEDENIS_LESSONS.some((l) => l.slug === k))).toBe(true);
  });
  it('staat als extra route in Computer bouwen, met route en leerdoelvraag', () => {
    for (const c of [nl, en]) expect(c.chapters.some((x) => x.id === GESCHIEDENIS_CHAPTER_ID)).toBe(true);
    const p = PATHS.find((x) => x.key === 'computer')!;
    expect(p.chapters).toContain(GESCHIEDENIS_CHAPTER_ID);
    expect(p.extra).toContain(GESCHIEDENIS_CHAPTER_ID);
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderGeschiedenisLesson(h)');
    expect(readFileSync('src/content/pad-programma.ts', 'utf8')).toContain("'" + GESCHIEDENIS_CHAPTER_ID + "-1': [");
  });
  it('rekent de proefjes goed uit', () => {
    expect(plusOne([0, 9, 7])).toEqual({ digits: [0, 9, 8], carries: 0 });
    expect(plusOne([0, 9, 9])).toEqual({ digits: [1, 0, 0], carries: 2 });
    expect(plusOne([0, 0, 9])).toEqual({ digits: [0, 1, 0], carries: 1 });
    expect(turnWheel([0, 9, 0], 1)).toEqual({ digits: [1, 0, 0], carries: 1 });
    expect(plusOne([9, 9, 9]).digits).toEqual([0, 0, 0]);
    expect(sameCard(RUIT.map((r) => [...r].map(Number)), RUIT)).toBe(true);
    expect(sameCard(RUIT.map((r) => [...r].map(() => 0)), RUIT)).toBe(false);
    expect([[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => booleLamp(false, !!a, !!b))).toEqual([false, false, false, true]);
    expect([[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => booleLamp(true, !!a, !!b))).toEqual([false, true, true, true]);
    let m: Turing = turingStart(TURING_START);
    while (!m.stopped) m = turingStep(m);
    expect(m.tape).toEqual([1, 0, 0, 0]);
    expect(m.carries).toBe(3);
    expect(tapeValue(TURING_START) + 1).toBe(tapeValue(m.tape));
    m = turingStart([1, 1]);
    while (!m.stopped) m = turingStep(m);
    expect(m.tape).toEqual([1, 0, 0]);
  });
  it('rekent de proefjes van thuiscomputer, pakketjes en accu goed uit', () => {
    expect(rowValue([0, 1, 1, 1, 0])).toBe(LETTER_A[0]);
    expect(rowValue([1, 1, 1, 1, 1])).toBe(LETTER_A[3]);
    let p = postStart(AANKOMST);
    expect(postTap(p, 2).ok).toBe(false);
    p = postTap(p, 0).post;
    expect(p.arrived.includes(1)).toBe(false);
    const r = postAsk(p, PAKKETJES.length);
    expect(r.asked).toEqual([1]);
    p = r.post;
    for (const n of [1, 2, 3]) { const t = postTap(p, n); expect(t.ok).toBe(true); p = t.post; }
    expect(p.placed).toEqual([0, 1, 2, 3]);
    expect(postAsk(p, PAKKETJES.length).asked).toEqual([]);
    const ok = Array.from({ length: 26 }, (_, i) => Math.round((0.5 + i * 0.1) * 10) / 10).filter((g) => batteryHours(g, ACCU_WH) >= DAG_UUR);
    expect(Math.max(...ok)).toBe(2.4);
    expect(batteryHours(0.5, ACCU_WH)).toBeGreaterThan(DAG_UUR * 2);
  });
});

describe('route Waar de computer heen gaat', () => {
  it('heeft lessen met uitleg op elk niveau, een eigen proefje, vragen en een bouwles', () => {
    const src = readFileSync('src/geschiedenis.ts', 'utf8');
    expect(TOEKOMST_LESSONS.length).toBe(4);
    for (const l of TOEKOMST_LESSONS) {
      expect(l.slug).toMatch(/^toekomst-[a-z0-9-]+$/);
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(5);
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(3);
      for (const c of l.cards) expect(c.levels?.bouwer && c.levels?.maker, l.slug + ' ' + c.h[0]).toBeTruthy();
      expect(src, l.widget.w).toMatch(new RegExp('\\b' + l.widget.w + '[,:]'));
      expect(nl.lessons.some((x) => x.slug === l.built!.slug), l.slug).toBe(true);
    }
  });
  it('staat als extra route in Computer bouwen, met route en leerdoelvraag', () => {
    for (const c of [nl, en]) expect(c.chapters.some((x) => x.id === TOEKOMST_CHAPTER_ID)).toBe(true);
    const p = PATHS.find((x) => x.key === 'computer')!;
    expect(p.extra).toContain(TOEKOMST_CHAPTER_ID);
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderToekomstLesson(h)');
    expect(readFileSync('src/content/pad-programma.ts', 'utf8')).toContain("'" + TOEKOMST_CHAPTER_ID + "': [");
  });
  it('rekent de proefjes goed uit', () => {
    expect(LICHT.filter((l) => lichtScherp(l.nm, LIJN_NM)).map((l) => l.key)).toEqual(['euv']);
    const [cpu, ai] = KERNEN.map((k) => rekenTijd(SOMMEN, k.kernen, k.tik));
    expect(cpu).toBe(16);
    expect(ai).toBe(2);
    const mix = halveDraai([1, 0]);
    expect(kansen(mix)[0]).toBeCloseTo(0.5);
    expect(isZeker(halveDraai(mix), 0)).toBe(true);
    expect(isZeker(halveDraai(halveDraai(omdraaien([1, 0]))), 1)).toBe(true);
    expect(halveDraai(omdraaien([1, 0]))[1]).toBeLessThan(0);
    expect(meet(mix, 0.2).uitkomst).toBe(0);
    expect(meet(mix, 0.8)).toEqual({ uitkomst: 1, q: [0, 1] });
    for (const a of APPARATEN) expect(blokkenKeuze(a.nodig, a.nodig)).toEqual({ mist: [], teVeel: [] });
    expect(blokkenKeuze(['I', 'F'], ['I', 'M'])).toEqual({ mist: ['M'], teVeel: ['F'] });
  });
});
