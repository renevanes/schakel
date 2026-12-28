import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl.ts';
import { BOARD_SPOTS, PC_CHAPTER_ID, PC_LESSONS } from '../src/content/pc-lessen.ts';
import { COMPUTER_CHAPTER } from '../src/content/computer.ts';
import { SOFTWARE_LESSONS } from '../src/content/ai-lessen.ts';
import { PATHS, PC_AFTER, currentPath, pathItems } from '../src/paths.ts';
import { BOOT_START, BOOT_STEPS, PC_OPTIONS, PC_START, bootRight, checkPc, leak, levelsOf, readBit, refresh, valueOf, yearsAtOneTick } from '../src/pc-core.ts';

describe('Van jouw computer naar je laptop', () => {
  it('heeft vijftien lessen met een vaste naam, uitleg, een proefje en vragen, in het Nederlands en het Engels', () => {
    expect(PC_LESSONS).toHaveLength(15);
    expect(new Set(PC_LESSONS.map((l) => l.slug)).size).toBe(15);
    const widgets = new Set(PC_LESSONS.map((l) => l.widget.w));
    expect(widgets.size).toBe(15);
    for (const l of PC_LESSONS) {
      expect(l.slug).toMatch(/^pc-[a-z0-9-]+$/);
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(3);
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(3);
      const words = [l.title, l.goal, l.learn, l.widget.h, l.widget.p, l.widget.goal, ...l.cards.flatMap((c) => [c.h, c.p]), ...l.quiz.flatMap((q) => [q.q, q.why, ...q.opts])];
      for (const [a, b] of words) { expect(a.trim(), l.slug).not.toBe(''); expect(b.trim(), l.slug).not.toBe(''); }
      for (const q of l.quiz) for (const a of typeof q.a === 'number' ? [q.a] : q.a ?? []) { expect(a).toBeGreaterThanOrEqual(0); expect(a).toBeLessThan(q.opts.length); }
      expect(BOARD_SPOTS[l.spot!]).toBeDefined();
      if (l.built) expect(nl.lessons.some((x) => x.slug === l.built!.slug), l.built.slug).toBe(true);
    }
  });
  it('staat in Computer bouwen na De computer van Schakel en vóór Eigen chips, met de bouwles na zijn kijkles', () => {
    expect(PC_AFTER).toBe(COMPUTER_CHAPTER);
    expect(PATHS[0].chapters).toContain(PC_CHAPTER_ID);
    const items = pathItems(nl, PATHS[0]), first = items.findIndex((i) => i.slug === PC_LESSONS[0].slug);
    const chapter = items.filter((i) => i.chapter.key === String(PC_CHAPTER_ID));
    expect(items[first - 1].chapter.key).toBe(String(COMPUTER_CHAPTER));
    expect(items.slice(first, first + chapter.length)).toEqual(chapter);
    /* De optionele softwarebrug volgt op de laptoplessen, vóór Rekenen met lampjes. */
    expect(items[first + chapter.length].slug).toBe('ai-van-woorden-naar-getallen');
    expect(items[first + chapter.length + SOFTWARE_LESSONS.length].chapter.key).toBe('14');
    expect(items.findIndex((i) => i.chapter.key === '6')).toBeGreaterThan(first + chapter.length);
    expect(chapter.filter((i) => !i.lesson).map((i) => i.href)).toEqual(PC_LESSONS.map((l) => '#' + l.slug));
    for (const pc of PC_LESSONS.filter((l) => l.bouw)) {
      const at = chapter.findIndex((i) => i.slug === pc.slug);
      expect(chapter[at + 1].slug, pc.slug).toBe(pc.bouw);
      expect(chapter[at + 1].lesson?.chapter).toBe(PC_CHAPTER_ID);
    }
    expect(currentPath(nl, { done: {}, started: { [PC_LESSONS[2].slug]: 99 } }).key).toBe('computer');
  });
  it('heeft een route en lesscherm voor #pc-', () => {
    expect(readFileSync('src/main.ts', 'utf8')).toContain("renderPcLesson(h)");
  });
});

describe('de proefjes', () => {
  it('rekent uit hoe lang jouw computer over één laptopseconde doet', () => {
    expect(Math.round(yearsAtOneTick(1))).toBe(32);
    expect(yearsAtOneTick(3) < 100 && yearsAtOneTick(3.5) > 100).toBe(true);
  });
  it('laat lekkend geheugen leeglopen en verversen', () => {
    let x = levelsOf(181);
    expect(valueOf(x.map(readBit))).toBe(181);
    for (let i = 0; i < 5; i++) x = leak(x);
    x = refresh(x);
    expect(valueOf(x.map(readBit))).toBe(181);
    for (let i = 0; i < 10; i++) x = leak(x);
    expect(valueOf(x.map(readBit))).toBe(0);
  });
  it('rekent het grootste getal en het aan te wijzen werkgeheugen per aantal bits uit', async () => {
    const { BITS_DOEL, addressable, biggest } = await import('../src/pc-core.ts');
    expect(biggest(8)).toBe(255n);
    expect(biggest(32)).toBe(4294967295n);
    expect(biggest(64)).toBe(18446744073709551615n);
    expect(addressable(4)).toEqual({ n: 16, unit: 0 });
    expect(addressable(32)).toEqual({ n: 4, unit: 3 });
    expect(addressable(BITS_DOEL)).toEqual({ n: 16, unit: 3 });
    expect(addressable(64)).toEqual({ n: 17179869184, unit: 3 });
    expect(addressable(BITS_DOEL - 1).n).toBeLessThan(16);
  });
  it('schudt de opstartstappen door elkaar en herkent de goede volgorde', () => {
    expect([...BOOT_START].sort()).toEqual(BOOT_STEPS.map((_, i) => i));
    expect(bootRight(BOOT_START).every(Boolean)).toBe(false);
    expect(bootRight(BOOT_STEPS.map((_, i) => i)).every(Boolean)).toBe(true);
  });
  it('kijkt een samengestelde pc na: socket, geheugen, opslag, koeling en watt', () => {
    expect(checkPc(PC_START).problems).toHaveLength(3);
    const good = { cpu: 'am5-12', board: 'am5', ram: 'ddr5-32', disk: 'ssd', gpu: 'mid', cooler: 'big', psu: '650' };
    const v = checkPc(good);
    expect(v.problems).toEqual([]);
    expect(v.need).toBe(120 + 220 + 75);
    expect(v.warnings).toEqual([]);
    expect(checkPc({ ...good, psu: '450' }).warnings).toHaveLength(1);
    expect(checkPc({ ...good, cooler: 'small' }).problems).toHaveLength(1);
    expect(checkPc({ ...good, board: 'lga' }).problems).toHaveLength(1);
    expect(checkPc({ ...good, ram: 'ddr4-16' }).problems).toHaveLength(1);
    /* Het voorbeeld uit de vragen klopt met de regel van de les. */
    expect(checkPc({ ...good, cpu: 'lga-14', board: 'lga' }).advice).toBeLessThanOrEqual(650);
    for (const slot of Object.keys(PC_OPTIONS) as (keyof typeof PC_OPTIONS)[]) expect(PC_OPTIONS[slot].options.some((o) => o.id === PC_START[slot])).toBe(true);
  });
});

describe('het lekkende emmertje', () => {
  it('rekent na zonder fouten en brandt na tot het emmertje leeg is', async () => {
    const { checkCircuit, settle, BUCKET_TICKS } = await import('../src/core.ts');
    const L = nl.lessons.find((l) => l.slug === 'het-lekkende-emmertje')!;
    expect(checkCircuit(L)).toEqual([]);
    let mem = {}, on: number[] = [];
    for (const st of [{ A: true }, {}, ...Array.from({ length: BUCKET_TICKS + 1 }, () => [{ tick: true }, {}]).flat()] as Record<string, boolean>[]) { const r = settle(L, st, mem); mem = r.mem; on.push(r.leds.D1); }
    expect(on.slice(0, 2)).toEqual([1, 1]);
    expect(on.at(-1)).toBe(0);
    expect(on.filter(Boolean).length).toBe(2 + 2 * (BUCKET_TICKS - 1));
  });
});

describe('microcode', () => {
  it('heeft per opdracht een eigen woord, en Laad staat als voorbeeld al goed', async () => {
    const { MICRO_OPS, MICRO_LINES, MICRO_START, microRight, microWord } = await import('../src/pc-core.ts');
    const words = MICRO_OPS.map((op) => microWord(op.on));
    expect(new Set(words).size).toBe(MICRO_OPS.length);
    for (const op of MICRO_OPS) for (const k of op.on) expect(k).toBeLessThan(MICRO_LINES.length);
    expect(microRight(MICRO_START())).toEqual(MICRO_OPS.map((_, i) => i === 0));
    expect(microRight(words).every(Boolean)).toBe(true);
    expect(microWord([0, 1, 4])).toBe(19);
  });
});
