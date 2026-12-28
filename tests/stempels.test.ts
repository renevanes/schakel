import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { nl } from '../src/content/nl.ts';
import { PATHS, pathItems } from '../src/paths.ts';
import { lessonBadges, pathStamps } from '../src/stempels.ts';

describe('stempels en badges', () => {
  const robots = PATHS.find((p) => p.key === 'maken')!, slugs = pathItems(nl, robots).map((i) => i.slug);
  it('geeft de stempels Op weg, Alle lessen klaar en Echt gebouwd op de afgesproken grens', () => {
    const done = (n: number) => Object.fromEntries(slugs.slice(0, n).map((x) => [x, true]));
    expect(pathStamps(nl, { done: {} }, robots).stamps).toBe(0);
    expect(pathStamps(nl, { done: done(Math.ceil(slugs.length / 3)) }, robots).stamps).toBe(1);
    expect(pathStamps(nl, { done: done(slugs.length) }, robots).stamps).toBe(2);
    expect(pathStamps(nl, { done: done(slugs.length), builder: { builds: slugs.slice(0, Math.ceil(slugs.length / 2)) } }, robots).stamps).toBe(3);
  });
  it('heeft samen met de zes algemene ongeveer dertig badges, met unieke namen', () => {
    const bs = lessonBadges(nl, { done: {} });
    expect(bs.length + 6).toBeGreaterThanOrEqual(30);
    expect(new Set(bs.map((b) => b.id)).size).toBe(bs.length);
    expect(bs.filter((b) => b.hidden).length).toBe(3);
  });
});

describe('geen rangen of diploma', () => {
  /* Keuze Rene (12 dec 2026): "rang" klinkt te hiërarchisch en een diploma met je eigen naam lijkt bijna een echt papier.
     Voortgang heet stempels; terugkijken gaat via de pagina Wat je geleerd hebt. Alleen oude links naar #diploma- mogen nog. */
  const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : /\.(ts|css|html|json)$/.test(e.name) ? [join(dir, e.name)] : []);
  /* Een certificaat van een website (het bewijs achter het slotje, Netwerk en veiligheid) is geen beloning: dat mag, als de regel over sleutels, het slotje of het webadres gaat. */
  const WEB = /\b(certificaat|certificaten|certificate|certificates)\b(?=.*\b(sleutel|sleutelpaar|webadres|slotje|browser|uitgever|mijnbank|key|padlock|issuer|mybank)\b)|\b(sleutels?|webadres|slotje|browser|key|padlock)\b.*\b(certificaat|certificaten|certificate|certificates)\b/gi;
  /* Ook de naam van een beveiligingsles (bev-…) mag het woord hebben, zoals in de bronnenlijst. */
  const oldLinks = /'diploma-'|\(geleerd\|diploma\)-|'bev-[a-z-]+'/g;
  it('noemt in de site nergens een rang, diploma, certificaat of oorkonde', () => {
    /* Het pad Beveiliging gaat helemaal over certificaten van websites en apps: daar is het woord altijd het bewijs, nooit een beloning. */
    const bad = files('src').filter((f) => !/beveiliging/.test(f)).flatMap((f) => readFileSync(f, 'utf8').replace(oldLinks, '').split('\n').map((l, i) => [f + ':' + (i + 1), l] as const))
      .filter(([, l]) => /\b(rang|rangen|diploma|diploma's|certificaat|oorkonde|brons|medailles?)\b/i.test(l.replace(WEB, ''))).map(([w]) => w);
    expect(bad).toEqual([]);
  });
  /* Rangschikken als werkwoord (een model zet iets hoger of lager) en low-rank in de wiskunde zijn geen beloning. */
  const ORDENEN = /low-rank|re-ranks?|\brank(s|ed)? \w+ (lower|higher)/gi;
  it('noemt in de Engelse teksten geen rank, diploma of certificate', () => {
    const bad = [...files('src/content').filter((f) => /\/en[^/]*\.ts$/.test(f)), ...files('src/lessen').filter((f) => !/beveiliging/.test(f))].flatMap((f) => readFileSync(f, 'utf8').split('\n').map((l, i) => [f + ':' + (i + 1), l] as const))
      .filter(([, l]) => /\b(rank|ranks|diploma|certificate|bronze|medals?)\b/i.test(l.replace(WEB, '').replace(ORDENEN, ''))).map(([w]) => w);
    expect(bad).toEqual([]);
  });
});
