import { SOFTWARE_LESSONS } from '../src/content/ai-lessen.ts';
import { DIEP_LESSONS } from '../src/content/diep-lessen.ts';
import { VAK_LESSONS } from '../src/content/vak-lessen.ts';
import { TOEKOMST_LESSONS } from '../src/content/toekomst-lessen.ts';
import { IDEEEN_LESSONS } from '../src/content/ideeen-lessen.ts';
import { GESCHIEDENIS_LESSONS } from '../src/content/geschiedenis-lessen.ts';
import { PC_LESSONS } from '../src/content/pc-lessen.ts';
import { describe, expect, it } from 'vitest';
import { REKEN_LESSONS } from '../src/content/reken-lessen.ts';
import { VERHAAL_LESSONS } from '../src/content/verhaal-lessen.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { OUDE_HOOFDSTUKKEN, OUDE_PADEN, PATHS, currentPath, pathOf, lessonStatus, pathItems, pathLessons, pathOfLesson, pathProgress, pathTabs } from '../src/paths.ts';
import { PAD_VERHALEN } from '../src/content/pad-verhaal.ts';
const verhaal = (k: string): string[] => PAD_VERHALEN.find((v) => v.pad === k)!.lessons.map((l) => l.slug);

describe('de leerpaden', () => {
  it('zet elke les in precies één pad en elk hoofdstuk in een pad', () => {
    for (const c of [nl, en]) {
      for (const l of c.lessons) expect(PATHS.filter((p) => p.chapters.includes(l.chapter)).length, l.slug).toBe(1);
      for (const ch of c.chapters) expect(PATHS.some((p) => p.chapters.includes(ch.id)), ch.title).toBe(true);
      expect(PATHS.flatMap((p) => pathLessons(c, p)).length).toBe(c.lessons.length);
    }
  });
  it('geeft een pad zonder lessen geplande hoofdstukken en zegt wat je nodig hebt', () => {
    for (const p of PATHS) {
      expect(p.needs.length, p.key).toBeGreaterThan(20);
      if (!pathItems(nl, p).length) expect(p.planned.length, p.key).toBeGreaterThanOrEqual(3);
      for (const slug of p.after) expect(nl.lessons.some((l) => l.slug === slug), slug).toBe(true);
    }
  });
  it('kent vier statussen, van nieuw tot echt gebouwd', () => {
    const s = { done: { a: true, b: true }, started: { a: 1, c: 2 }, builder: { builds: ['b'] } };
    expect(lessonStatus(s, 'a')).toBe('klaar');
    expect(lessonStatus(s, 'b')).toBe('gebouwd');
    expect(lessonStatus(s, 'c')).toBe('bezig');
    expect(lessonStatus(s, 'd')).toBe('nieuw');
  });
  it('telt de voortgang per pad en wijst de volgende les aan', () => {
    const computer = PATHS[0], ls = pathLessons(nl, computer);
    const empty = pathProgress(nl, { done: {} }, computer);
    expect(empty).toMatchObject({ done: 0, built: 0, share: 0 });
    /* Het pad begint met Het verhaal: kijklessen zonder spullen. */
    expect(empty.next?.slug).toBe(VERHAAL_LESSONS[0].slug);
    const s = { done: { [ls[0].slug]: true }, started: { [ls[3].slug]: 5 }, builder: { builds: [ls[1].slug] } };
    const p = pathProgress(nl, s, computer);
    /* Alleen de hoofdroute telt; Rekenen met lampjes, Eigen chips en Nog dieper zijn extra routes met een eigen teller. */
    const eigen = ls.filter((l) => l.chapter === 6).length;
    expect(p).toMatchObject({ done: 2, built: 1, started: 1, total: ls.length - eigen + PC_LESSONS.length + VERHAAL_LESSONS.length, extra: { total: eigen + DIEP_LESSONS.length + VAK_LESSONS.length + GESCHIEDENIS_LESSONS.length + TOEKOMST_LESSONS.length + IDEEEN_LESSONS.length + REKEN_LESSONS.length + SOFTWARE_LESSONS.length, done: 0 } });
    /* Een les waar je mee bezig bent, gaat voor op een nieuwe. */
    expect(p.next?.slug).toBe(ls[3].slug);
  });
  it('zet de vijf bordjespaden samen in Zelf apparaten maken, met een eigen adres per programmeerles', () => {
    const maken = PATHS.find((p) => p.key === 'maken')!, items = pathItems(nl, maken);
    expect(items.length).toBeGreaterThanOrEqual(60);
    /* Het pad begint met Het verhaal (kijklessen), daarna de programmeerlessen met een eigen adres. */
    expect(items.slice(0, 3).map((i) => i.slug)).toEqual(verhaal('programmeren'));
    /* De kijklessen van Hoe software werkt, Werken met een database en AI laat programmeren staan achteraan. */
    const soft = items.filter((i) => i.slug.startsWith('prog-') || i.chapter.key === 'database');
    expect(items.slice(-soft.length)).toEqual(soft);
    for (const i of items.filter((x) => !/^(verhaal-|data-|prog-|maak-)/.test(x.slug))) expect(i.href, i.slug).toBe('#code-' + i.slug);
    expect(currentPath(nl, { done: {}, started: { [items[5].slug]: 99 } }).key).toBe('maken');
    expect(currentPath(nl, { done: {}, started: { [items[1].slug]: 99 } }).key).toBe('maken');
    /* Pico en ESP32 staan bij Verdieping; oude adressen en oude padnamen wijzen naar het nieuwe pad. */
    const tabs = pathTabs(nl, maken);
    expect(tabs.filter((t) => t.group === 'extra').map((t) => t.id)).toEqual(['pico', 'pico-meten', 'esp32', 'esp32-huis', 'echt-apparaat', 'binnen', '32', 'database', '64', '33', '65']);
    expect(OUDE_HOOFDSTUKKEN['robots/afstand']).toBe('zien');
    expect(OUDE_HOOFDSTUKKEN['esp32/slimhuis']).toBe('esp32-huis');
    for (const k of OUDE_PADEN) expect(pathOf(k)?.key).toBe('maken');
  });
  it('weet in welk pad je het laatst bezig was', () => {
    const l = nl.lessons[5];
    expect(currentPath(nl, { done: {}, started: { [l.slug]: 9 } }).key).toBe(pathOfLesson(l).key);
    expect(currentPath(nl, { done: {} }).key).toBe('computer');
  });
});

describe('het opleidingsprogramma per pad', () => {
  it('geeft elk pad een uitgebreide omschrijving in twee talen, zonder leeftijden', async () => {
    const { PAD_PROGRAMMA } = await import('../src/content/pad-programma.ts');
    for (const p of PATHS) {
      const g = PAD_PROGRAMMA[p.key];
      expect(g, p.key).toBeTruthy();
      expect(g.kun.length, p.key).toBeGreaterThanOrEqual(4);
      const all = [g.intro, g.zo, g.voorkennis, ...g.kun];
      for (const [nl, en] of all) {
        expect(nl.length, p.key).toBeGreaterThan(20);
        expect(en.length, p.key).toBeGreaterThan(20);
        expect(nl + ' ' + en, p.key).not.toMatch(/\d+\s*(jaar|years?)\b|vanaf \d|from age/i);
        expect(nl.trim(), p.key).toMatch(/[.?!]$/);
      }
      expect(g.intro[0].length, p.key).toBeGreaterThan(200);
      for (const k of g.verder) { expect(PATHS.some((x) => x.key === k), k).toBe(true); expect(k).not.toBe(p.key); }
    }
  });
});

describe('de blauwdruk van een padpagina', () => {
  it('geeft Computer bouwen een leerdoel, een korte samenvatting, een reis en een vraag per hoofdstuk', async () => {
    const { PAD_PROGRAMMA } = await import('../src/content/pad-programma.ts');
    const p = PATHS.find((x) => x.key === 'computer')!, g = PAD_PROGRAMMA.computer;
    for (const x of [g.doel!, g.kort!]) for (const s of x) { expect(s.length).toBeGreaterThan(40); expect(s.trim()).toMatch(/[.?!]$/); }
    /* Elk hoofdstuk van de hoofdroute eindigt met één mijlpaal (keuze Rene, 14 dec 2026). De les van de mijlpaal hoort bij dat hoofdstuk. */
    /* Een hoofdstuk met delen heeft een mijlpaal en een vraag per deel (sleutel '9-1'). */
    const tabs = pathTabs(nl, p), mains = tabs.filter((x) => x.group !== 'extra').map((x) => x.id);
    expect(g.reis!.map((r) => r.hoofdstuk)).toEqual(mains);
    for (const r of g.reis!) expect(tabs.find((x) => x.list.some((l) => l.slug === r.les))?.id, r.les).toBe(r.hoofdstuk);
    for (const tab of tabs) { const v = g.vragen?.[tab.id]; expect(v, 'hoofdstuk ' + tab.id).toBeTruthy(); expect(v![0]).toMatch(/\?$/); expect(v![1]).toMatch(/\?$/); }
  });
});

describe('alle spullen voor een pad', () => {
  it('zet per hoofdstuk alleen wat er nieuw bijkomt, en samen is dat alles wat de lessen nodig hebben', async () => {
    const { chapterKits } = await import('../src/kits.ts');
    const { orderList } = await import('../src/order.ts');
    const p = PATHS.find((x) => x.key === 'computer')!;
    const ks = chapterKits(nl, p.chapters);
    expect(ks.length).toBeGreaterThan(5);
    const lessons = ks.flatMap((k) => k.lessons), need = orderList(nl, lessons);
    for (const { id, n } of need) expect(ks.reduce((s, k) => s + (k.items.find((i) => i.part === id)?.n ?? 0), 0), id).toBe(n);
    /* Het verhaal en Je spullen vragen geen spullen; het eerste hoofdstuk met spullen is Licht. */
    expect(ks[0].chapter).toBe(1);
  });
});

describe('Les x van y', () => {
  it('telt de hoofdroute door en een extra route apart', async () => {
    const { lessonNumber } = await import('../src/paths.ts');
    expect(lessonNumber(nl, VERHAAL_LESSONS[0].slug)).toMatchObject({ n: 1 });
    expect(lessonNumber(nl, 'je-spullen')).toMatchObject({ n: 4 });
    const main = lessonNumber(nl, 'je-eerste-lampje')!, extra = lessonNumber(nl, REKEN_LESSONS[0].slug)!;
    expect(main.of).toBe(pathProgress(nl, { done: {} }, main.path).total);
    expect(extra).toMatchObject({ n: 1, of: REKEN_LESSONS.length });
  });

  it('geeft elke les in een pad een duur en moeilijkheid, ook kijklessen', async () => {
    const { kijkEstimate, kijkLesson } = await import('../src/paths.ts');
    for (const p of PATHS.filter((x) => !x.code)) for (const it of pathItems(nl, p)) {
      if (it.lesson) continue;
      const k = kijkLesson(it.slug);
      expect(k, it.slug).toBeTruthy();
      const [min, max, level] = kijkEstimate(k!);
      expect(min > 0 && max > min && level >= 1 && level <= 3, it.slug).toBe(true);
    }
  });
  it('laat een vraagtekst met aantikbare woorden gewoon doorlopen (geen flex op .quiz .q)', async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync('src/styles.css', 'utf8');
    for (const rule of css.match(/[^{}]*\.q\b[^{}]*\{[^}]*\}/g) ?? []) if (/\.quiz \.q\b/.test(rule)) expect(rule, rule).not.toMatch(/display:\s*flex/);
  });
  it('houdt het euroteken en het bedrag bij elkaar', async () => {
    const { readFileSync } = await import('node:fs');
    expect(readFileSync('src/shared.ts', 'utf8')).not.toMatch(/'€ '/);
  });
  /* Rene (14 dec 2026): een mijlpaal is geen doel op zich en geen toets, maar iets moois dat je maakt of begrijpt. */
  it('maakt van een mijlpaal nooit een toets of examen', async () => {
    const { PAD_PROGRAMMA } = await import('../src/content/pad-programma.ts');
    for (const g of Object.values(PAD_PROGRAMMA)) for (const r of g.reis ?? []) {
      expect(r.titel[0], r.titel[0]).not.toMatch(/\b(toets|toetsen|examen|test|quiz|overhoring)\b/i);
      expect(r.titel[1], r.titel[1]).not.toMatch(/\b(test|exam|quiz)\b/i);
      expect(r.titel[0].split(' ').length, r.titel[0] + ' zegt te weinig over wat je maakt').toBeGreaterThan(2);
    }
  });
  it('geeft elk pad de blauwdruk: leerdoel, samenvatting, en per hoofdstuk een vraag en één mijlpaal', async () => {
    const { PAD_PROGRAMMA } = await import('../src/content/pad-programma.ts');
    const { KIJK } = await import('../src/paths.ts');
    for (const p of PATHS) {
      const its = pathItems(nl, p);
      if (!its.length) continue;
      const g = PAD_PROGRAMMA[p.key];
      expect(g?.doel, p.key).toBeTruthy();
      expect(g?.kort, p.key).toBeTruthy();
      const main = p.code ? [...new Set(its.filter((i) => !p.extra?.includes(+i.chapter.key) && !p.extraParts?.includes(i.chapter.key)).map((i) => i.chapter.key))] : p.chapters.filter((c) => !p.extra?.includes(c)).flatMap((c) => { const k = KIJK.find((x) => x.id === c); let n = 0; return k?.parts ? k.parts.map((x) => c + '-' + (x.nr ?? ++n)) : [String(c)]; });
      expect(g!.reis!.map((r) => r.hoofdstuk), p.key).toEqual(main);
      for (const r of g!.reis!) expect(its.some((i) => i.slug === r.les), p.key + ' ' + r.les).toBe(true);
      for (const id of main) { const v = g!.vragen?.[id]; expect(v, p.key + ' ' + id).toBeTruthy(); expect(v![0]).toMatch(/\?$/); expect(v![1]).toMatch(/\?$/); }
    }
  });
});
