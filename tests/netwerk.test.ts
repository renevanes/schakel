import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { DEVICES, MESSAGES, NET_CHAPTER_ID, NET_LESSONS, PACKET_START, PACKETS, ROUTE_PACKETS, SECRET, SECRET_SHIFT } from '../src/content/netwerk-lessen';
import { currentPath, pathItems, pathOf } from '../src/paths';
import { WIRE_WORD, YEAR, bitsOf, fingerprint, guessSeconds, numberOf, powMod, shift } from '../src/netwerk-core';
import { FACTORS, FACTOR_KINDS, FINGER_CHANGED, FINGER_ORIGINAL, KEY_MOD, KEY_OPEN, KEY_SECRET, KEY_TRY, PATCH_START, PATCH_STEPS } from '../src/content/beveiliging-lessen';
import { PAD_VERHALEN } from '../src/content/pad-verhaal';
const verhaal = (k: string): string[] => PAD_VERHALEN.find((v) => v.pad === k)!.lessons.map((l) => l.slug);

describe('Netwerk en veiligheid', () => {
  it('heeft zeventien lessen met uitleg, een proefje en vragen, in het Nederlands en het Engels', () => {
    expect(NET_LESSONS).toHaveLength(17);
    expect(new Set(NET_LESSONS.map((l) => l.widget.w)).size).toBe(17);
    const src = readFileSync('src/netwerk.ts', 'utf8');
    for (const l of NET_LESSONS) {
      expect(l.slug).toMatch(/^net-[a-z0-9-]+$/);
      expect(src, l.widget.w).toMatch(new RegExp('\\n  ' + l.widget.w + ': '));
      expect(l.cards.length).toBeGreaterThanOrEqual(3);
      expect(l.quiz.length).toBeGreaterThanOrEqual(3);
      const words = [l.title, l.goal, l.learn, l.widget.h, l.widget.p, l.widget.goal, ...l.cards.flatMap((c) => [c.h, c.p]), ...l.quiz.flatMap((q) => [q.q, q.why, ...q.opts])];
      for (const [a, b] of words) { expect(a.trim(), l.slug).not.toBe(''); expect(b.trim(), l.slug).not.toBe(''); }
      if (l.built) expect(nl.lessons.some((x) => x.slug === l.built!.slug), l.built.slug).toBe(true);
    }
  });
  it('is een eigen pad met een eigen hoofdstuk', () => {
    const p = pathOf('netwerk')!;
    for (const c of [nl, en]) expect(c.chapters.filter((x) => x.id === NET_CHAPTER_ID)).toHaveLength(1);
    expect(pathItems(nl, p).filter((i) => !i.lesson).map((i) => i.href)).toEqual([...verhaal('netwerk'), ...NET_LESSONS.map((l) => l.slug)].map((s) => '#' + s));
    expect(currentPath(nl, { done: {}, started: { [NET_LESSONS[2].slug]: 9 } }).key).toBe('netwerk');
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderNetLesson(h)');
  });
  it('de proefjes rekenen goed', () => {
    expect(numberOf(bitsOf(72))).toBe(72);
    expect(bitsOf(65)).toEqual([0, 1, 0, 0, 0, 0, 0, 1]);
    expect(WIRE_WORD).toMatch(/^[A-Z]+$/);
    expect(guessSeconds('Fiets1!')).toBeLessThan(YEAR);
    expect(guessSeconds('fiets lamp boom wolk')).toBeGreaterThan(1000 * YEAR);
    expect(shift(SECRET[0], -SECRET_SHIFT)).toBe('WACHTWOORD');
    expect(shift(SECRET[1], -SECRET_SHIFT)).toBe('PASSWORD');
    expect(shift('XYZ', 3)).toBe('ABC');
    expect([...PACKET_START].sort()).toEqual(PACKETS.map((_, i) => i));
    expect(ROUTE_PACKETS.every((r) => r.device < DEVICES.length && (DEVICES[r.device].ip === r.to || r.device === 3))).toBe(true);
    expect(MESSAGES.some((m) => m.fake) && MESSAGES.some((m) => !m.fake)).toBe(true);
    /* Beveiligen: één letter anders geeft een andere vingerafdruk; alleen de geheime sleutel rekent elk getal terug. */
    for (const i of [0, 1]) expect(fingerprint(FINGER_ORIGINAL[i])).not.toBe(fingerprint(FINGER_CHANGED[i]));
    expect(fingerprint('a')).toMatch(/^[0-9A-F]{8}$/);
    for (let m = 2; m <= 9; m++) {
      const c = powMod(m, KEY_OPEN, KEY_MOD);
      expect(powMod(c, KEY_SECRET, KEY_MOD)).toBe(m);
      for (const k of KEY_TRY.filter((x) => x !== KEY_SECRET)) expect(powMod(c, k, KEY_MOD)).not.toBe(m);
    }
    expect(FACTORS.every((f) => f.kind < FACTOR_KINDS.length)).toBe(true);
    expect([...PATCH_START].sort()).toEqual(PATCH_STEPS.map((_, i) => i));
  });
});
