import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/*
 * Volzinnen in plaats van losse kreten (14 dec 2026). Rene vond in de AI-les het bijschrift
 * "Gezicht, ondertitels, de volgende video, vertalen, chatten: overal zit AI." Dat is geen goede
 * Nederlandse zin: losse woorden op een rij, en niemand weet wat "gezicht" of "de volgende video" betekent.
 * Elke uitleg is een gewone zin met een werkwoord. Deze tests zoeken drie vormen van telegramstijl
 * in alle Nederlandse teksten van de site (de Engelse vertalingen volgen de Nederlandse).
 */
const files: string[] = [];
(function walk(d: string): void {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.ts') && !/^en[.-]/.test(f)) files.push(p);
  }
})('src');

const zinnen: [string, string][] = [];
for (const f of files) {
  for (const m of readFileSync(f, 'utf8').matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g)) {
    const s = (m[1] ?? m[2]).replace(/<[^>]+>/g, ' ').replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1');
    if (s.length < 12 || !/ [a-zë]/.test(s)) continue;
    /* Engelse vertalingen in tweetalige lesbestanden overslaan: de Nederlandse tekst is de bron. */
    if (/\b(?:the|and|you|with|it|is)\b/i.test(s) && !/\b(?:de|het|een|en|je|van)\b/.test(s)) continue;
    for (const z of s.split(/(?<=[.!?])\s+/)) zinnen.push([f, z.trim()]);
  }
}

const kort = (x: string): boolean => x.trim().length > 0 && x.trim().split(/\s+/).length <= 3;
/* Getallen, pootjes, codes en formules zijn geen kreten: 13, 9, 5, 1 of Y0 = ¬A·¬B. */
const technisch = (delen: string[]): boolean => delen.some((x) => /\d|=|·|¬|\(|^[A-Z]{1,3}$/.test(x.trim()));

describe('volzinnen in plaats van losse kreten', () => {
  it('zet geen rij losse woorden voor een dubbele punt ("Gezicht, ondertitels, video: overal AI")', () => {
    const fout = zinnen.filter(([, z]) => {
      const [kop, ...rest] = z.split(/:\s/);
      if (!rest.length) return false;
      const delen = kop.split(/,\s*|\s+(?:en|of)\s+(?=[^,]*$)/);
      return delen.length >= 3 && delen.every(kort) && !technisch(delen);
    });
    expect(fout.map(([f, z]) => f + ': ' + z)).toEqual([]);
  });
  it('maakt geen zin van alleen losse woorden ("Uitleg, proberen, bouwen, testen, klaar.")', () => {
    const fout = zinnen.filter(([, z]) => {
      if (!/[.!]$/.test(z) || z.includes(':')) return false;
      const delen = z.replace(/[.!]$/, '').split(/,\s*|\s+(?:en|of)\s+(?=[^,]*$)/);
      return delen.length >= 4 && delen.every(kort) && !technisch(delen);
    });
    expect(fout.map(([f, z]) => f + ': ' + z)).toEqual([]);
  });
  it('schrijft bijschriften als zin, niet als "Steil: grote stap. Vlak: klein stapje."', () => {
    const bron = ['src/lesson-art.ts', 'src/term-art.ts', 'src/course-pictures.ts'].map((f) => readFileSync(f, 'utf8')).join('\n');
    const bijschriften = [...bron.matchAll(/\[\['((?:[^'\\]|\\.)*)'|\bt\('((?:[^'\\]|\\.)*)'\)/g)].map((m) => m[1] ?? m[2]);
    const telegram = /(?:^|\. )[A-Z][^.:]{0,25}: [^.:]{1,40}\. [A-Z][^.:]{0,25}: /;
    expect(bijschriften.filter((s) => telegram.test(s))).toEqual([]);
  });
  it('zet een aangehaalde zin tussen aanhalingstekens (‘een zin als ‘sorteer deze lijst’ stond’)', () => {
    /* 30 dec 2026: zonder tekens loopt het citaat door in de zin eromheen en raakt de lezer de draad kwijt. */
    const los = /\been (?:zin|vraag) als (?!een |deze |die |dit )[a-zë]/i;
    expect(zinnen.filter(([, z]) => los.test(z)).map(([f, z]) => f + ': ' + z)).toEqual([]);
  });

  /* "De knop doet niets als de naam leeg is is veel beter" (1 jan 2027): een aangehaalde zin zonder aanhalingstekens. */
  it('zet geen "is is" in een zin: haal een zin aan met ‘…’', () => {
    const fout: string[] = [];
    for (const f of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
      if (!f.endsWith('.ts')) continue;
      for (const m of readFileSync(join('src', f), 'utf8').matchAll(/.{0,40}\bis is\b.{0,20}/g)) fout.push(`${f}: ${m[0]}`);
    }
    expect(fout).toEqual([]);
  });
});
