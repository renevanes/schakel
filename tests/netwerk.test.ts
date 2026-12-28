import { describe, expect, it } from 'vitest';
import { OPLICHTING_PROEVEN } from '../src/content/oplichting-proeven.ts';
import { SLIM_HUIS_PROEVEN } from '../src/content/slim-huis-proeven.ts';
import { WACHTTIJD_PROEVEN } from '../src/content/wachttijd-proeven.ts';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { DEVICES, MESSAGES, NET_CHAPTER_ID, NET_LESSONS, NET_SLUGS, VEILIG_SLUGS, PACKET_START, PACKETS, ROUTE_PACKETS, SECRET, SECRET_SHIFT } from '../src/content/netwerk-lessen.ts';
import { currentPath, pathItems, pathOf } from '../src/paths.ts';
import { slotTijd, downloadSec, glasMs, satMs, WIRE_WORD, YEAR, bitsOf, fingerprint, guessSeconds, numberOf, powMod, shift } from '../src/netwerk-core.ts';
import { FACTORS, FACTOR_KINDS, FINGER_CHANGED, FINGER_ORIGINAL, KEY_MOD, KEY_OPEN, KEY_SECRET, KEY_TRY, PATCH_START, PATCH_STEPS } from '../src/content/beveiliging-lessen.ts';
import { CEL_KEUZES, CEL_MBIT, CEL_RONDES, DC_KEUZES, DC_RONDES, DOWNLOAD_KEUZES, DOWNLOAD_MBIT, DOWNLOAD_RONDES, KABEL_KEUZES, KABEL_RONDES, SAT_KEUZES, SAT_RONDES } from '../src/content/internet-lessen.ts';
import { PAD_VERHALEN } from '../src/content/pad-verhaal.ts';
import { DH_A, DH_B, DH_G, DH_KEUZES, DH_P, SLOT_CODE } from '../src/content/beveiliging-vak-lessen.ts';
const verhaal = (k: string): string[] => PAD_VERHALEN.find((v) => v.pad === k)!.lessons.map((l) => l.slug);

describe('Netwerk en veiligheid', () => {
  it('heeft negenenzeventig lessen met uitleg, een proefje en vragen, in het Nederlands en het Engels', () => {
    expect(NET_LESSONS).toHaveLength(79);
    expect(new Set(NET_LESSONS.map((l) => l.widget.w)).size).toBe(79);
    const src = readFileSync('src/netwerk.ts', 'utf8');
    for (const l of NET_LESSONS) {
      expect(l.slug).toMatch(/^net-[a-z0-9-]+$/);
      if (!(l.widget.w in { ...OPLICHTING_PROEVEN, ...SLIM_HUIS_PROEVEN, ...WACHTTIJD_PROEVEN })) expect(src, l.widget.w).toMatch(new RegExp('\\n  ' + l.widget.w + ': '));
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
    expect(pathItems(nl, p).filter((i) => !i.lesson).map((i) => i.href)).toEqual([...verhaal('netwerk'), ...NET_SLUGS].map((s) => '#' + s));
    /* De veiligheidslessen staan sinds 18 dec 2026 in het pad Beveiliging. */
    expect(pathItems(nl, pathOf('beveiliging')!).map((i) => i.slug)).toEqual(expect.arrayContaining(VEILIG_SLUGS));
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
  it('het internet van binnen rekent goed', () => {
    expect(DOWNLOAD_RONDES.map((r) => downloadSec(DOWNLOAD_MBIT, r.mbit))).toEqual([160, 8, 80]);
    expect(KABEL_RONDES.map((r) => glasMs(r.km))).toEqual([2, 30, 100]);
    expect(SAT_RONDES.map((r) => satMs(r.km))).toEqual([480, 7, 16]);
    expect(CEL_RONDES.map((n) => CEL_MBIT / n)).toEqual([100, 10, 1]);
    // Elk goed antwoord staat precies één keer tussen de keuzes.
    for (const [goed, keuzes] of [[DOWNLOAD_RONDES.map((r) => downloadSec(DOWNLOAD_MBIT, r.mbit)), DOWNLOAD_KEUZES], [KABEL_RONDES.map((r) => glasMs(r.km)), KABEL_KEUZES], [SAT_RONDES.map((r) => satMs(r.km)), SAT_KEUZES], [CEL_RONDES.map((n) => CEL_MBIT / n), CEL_KEUZES], [DC_RONDES.map((r) => r.goed), DC_KEUZES]] as const)
      for (const g of goed) expect(keuzes.filter((k) => k === g)).toHaveLength(1);
  });
  it('onder de motorkap rekent goed', () => {
    /* Het lekkende slot duurt per goed cijfer vooraan langer; veilig vergelijken duurt altijd even lang. */
    expect(SLOT_CODE).not.toContain('0');
    expect(slotTijd(SLOT_CODE, '400')).toBeGreaterThan(slotTijd(SLOT_CODE, '500'));
    expect(slotTijd(SLOT_CODE, '472')).toBeGreaterThan(slotTijd(SLOT_CODE, '470'));
    expect(new Set([0, 4, 9].map((d) => slotTijd(SLOT_CODE, d + '00', true))).size).toBe(1);
    /* Diffie-Hellman met kleine getallen: allebei dezelfde sleutel, en elke tussenstap staat tussen de keuzes. */
    const A = powMod(DH_G, DH_A, DH_P), B = powMod(DH_G, DH_B, DH_P), k = powMod(B, DH_A, DH_P);
    expect([A, B, k]).toEqual([8, 5, 4]);
    expect(powMod(A, DH_B, DH_P)).toBe(k);
    for (const v of [A, B, k]) expect(DH_KEUZES).toContain(v);
  });
});

describe('vakroute protocollen en routering', () => {
  it('rekent blokken adressen uit', async () => {
    const { adressenIn } = await import('../src/netwerk-core.ts');
    expect(adressenIn(24)).toBe(256);
    expect(adressenIn(26)).toBe(64);
    expect(adressenIn(28, true)).toBe(14);
    expect(adressenIn(30, true)).toBe(2);
  });
  it('vindt de kortste weg, ook via een omweg', async () => {
    const { kortsteWeg } = await import('../src/netwerk-core.ts');
    const { VERBINDINGEN, WEG_DOELEN, WEG_KEUZES, SUBNET_RONDES, SUBNET_KEUZES, TCP_RONDES, TCP_KEUZES } = await import('../src/content/netwerk-vak-lessen.ts');
    const d = kortsteWeg(VERBINDINGEN, 'A');
    expect(d).toEqual({ A: 0, C: 1, B: 3, D: 4, E: 7 });
    /* Elk goed antwoord staat tussen de keuzes. */
    for (const r of WEG_DOELEN) expect(WEG_KEUZES).toContain(d[r]);
    const { adressenIn } = await import('../src/netwerk-core.ts');
    for (const r of SUBNET_RONDES) expect(SUBNET_KEUZES).toContain(adressenIn(r.prefix, r.bruikbaar));
    for (const r of TCP_RONDES) expect(TCP_KEUZES).toContain(r.seq + r.len);
  });
});

describe('vakroute draadloos', () => {
  it('rekent kanalen, dBm en bits per punt goed uit', async () => {
    const { kanalenVrij, kanaalMHz, dbmOpAfstand, bitsBijSnr } = await import('../src/netwerk-core.ts');
    expect([kanaalMHz(1), kanaalMHz(6), kanaalMHz(11)]).toEqual([2412, 2437, 2462]);
    expect(kanalenVrij(1, 6)).toBe(true);
    expect(kanalenVrij(1, 3)).toBe(false);
    expect(dbmOpAfstand(-20, 2)).toBe(-26);
    expect(dbmOpAfstand(-20, 16)).toBe(-44);
    const { QAM_TABEL } = await import('../src/content/netwerk-draadloos-lessen.ts');
    expect(bitsBijSnr(30, QAM_TABEL)).toBe(8);
    expect(bitsBijSnr(15, QAM_TABEL)).toBe(2);
    expect(bitsBijSnr(3, QAM_TABEL)).toBe(0);
  });
  it('heeft elk goed antwoord tussen de keuzes, en beide soorten kanaalparen', async () => {
    const { kanalenVrij, dbmOpAfstand, bitsBijSnr } = await import('../src/netwerk-core.ts');
    const d = await import('../src/content/netwerk-draadloos-lessen.ts');
    for (const r of d.DBM_RONDES) expect(d.DBM_KEUZES).toContain(dbmOpAfstand(d.DBM_OP_1M, r.m, r.muur));
    for (const r of d.SNELHEID_RONDES) expect(d.SNELHEID_KEUZES).toContain(bitsBijSnr(r.signaal - r.ruis, d.QAM_TABEL));
    const vrij = d.KANAAL_PAREN.map(([a, b]) => kanalenVrij(a, b));
    expect(vrij).toContain(true);
    expect(vrij).toContain(false);
    expect([...d.BEURT_START].sort()).toEqual(d.BEURT_STAPPEN.map((_, i) => i));
  });
});
