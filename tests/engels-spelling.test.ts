/**
 * Het Engels volgt één spelling en dezelfde namen (nakijkronde Engels, 17 dec 2026).
 * Britse spelling (colour, centre, neighbour, recognise, grey, signalling), de geheugenknop heet SAVE
 * en delen schrijf je met ÷, niet met een dubbele punt. Nakijkronde AI en computer (18 dec 2026): email (geen
 * 'a mail'), quantise, pretraining, horizontal in plaats van lying, keep watch/listen in in plaats van look along (meekijken),
 * en een draadje heet wire (geen lead). Leest alle tekst in src/content/en*.ts
 * en de Engelse helft van elk paar ['Nederlands', 'English'] in de andere lesbestanden.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'fs';
import { parseAst } from 'rolldown/parseAst';

const REGELS: [RegExp, string][] = [
  [/\bcolor(s|ed|ful|ing)?\b/i, 'colour'],
  [/\bcenter(s|ed)?\b/i, 'centre'],
  [/\bneighbor/i, 'neighbour'],
  [/\brecogniz/i, 'recognise'],
  [/\bsignaling\b/i, 'signalling'],
  [/\bgray\b/, 'grey'],
  [/\bSTORE\b/, 'SAVE'],
  [/\d\s:\s\d/, '÷'],
  [/\bquantiz/i, 'quantise'],
  [/\b(a|the|whole|fake) mail\b(?! (server|program))|\bmails\b/i, 'email'],
  [/\blook(s|ing|ed)? along\b/i, 'listen in, keep watch of check (meekijken)'],
  [/\blying (line|edge)s?\b/i, 'horizontal'],
  [/\bpre-training\b/, 'pretraining'],
  [/\b(a|the|these|those|long) leads?\b(?! pencil)/i, 'wire (draadje)'],
  // Padronde Pc samenstellen (22 dec 2026): één naam voor de videokaart.
  [/\bvideo cards?\b/i, 'graphics card'],
  // Nalezen 21 dec 2026: een Nederlands woord tussen haakjes in het Engels.
  [/\(stroomrem\)/i, 'brake (resistor)'],
  // Nalezen 28 dec 2026: datacenter is twee woorden.
  [/\bdatacent(re|er)s?\b/i, 'data centre'],
];

type Node = { type?: string; [k: string]: unknown };
const str = (n: Node | undefined): string | null =>
  n?.type === 'Literal' && typeof n.value === 'string' ? n.value
    : n?.type === 'TemplateLiteral' && (n.expressions as unknown[]).length === 0 ? ((n.quasis as { value: { cooked: string } }[])[0].value.cooked) : null;
/** Alleen zinnen: geen code, CSS of adressen. */
const zin = (s: string) => /\s/.test(s) && !/[{};=]|var\(|https?:|<\w/.test(s);

/** Een Engelse zin waarin een stukje Nederlands is blijven staan, zoals ‘Kom gen je’ (nalezen 28 dec 2026). Een rijtje van twee Nederlandse zinnen telt niet mee. */
const nogNederlands = (s: string) => /\b(je|jij|jouw|het|een|niet|wordt|zijn|voor|naar|maar)\b/.test(s) && /\b(the|and|you|with|this)\b/i.test(s);

/** "Bij het oefenen" is during practice; "in practice" betekent in de praktijk. Met hoofdletter is het een lesnaam (nalezen 25 dec 2026). */
const oefenFout = (nl: string | null, en: string | null) =>
  !!nl && !!en && /\bbij (het )?oefenen\b/i.test(nl) && !/\bpraktijk\b/i.test(nl) && /\b[Ii]n practice\b/.test(en);

describe('Engelse spelling', () => {
  it('gebruikt Britse spelling, SAVE en ÷', () => {
    const fout: string[] = [];
    const check = (f: string, s: string | null) => {
      if (!s || !zin(s)) return;
      for (const [re, goed] of REGELS) if (re.test(s)) fout.push(`${f}: ${goed}: ${s.slice(0, 80)}`);
      if (nogNederlands(s)) fout.push(`${f}: er staat nog Nederlands in: ${s.slice(0, 80)}`);
    };
    for (const dir of ['src/content', 'src/lessen']) for (const f of readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((x) => x.endsWith('.ts'))) {
      const en = /^en[.-]/.test(f);
      if (!en && /^nl[.-]/.test(f)) continue;
      const walk = (n: unknown): void => {
        if (!n || typeof n !== 'object') return;
        if (Array.isArray(n)) { n.forEach(walk); return; }
        const node = n as Node;
        if (en) {
          // In en-ui zijn de sleutels Nederlands; kijk alleen naar waarden en losse tekst.
          if (node.type === 'Property') {
            const w = str(node.value as Node);
            if (oefenFout(str(node.key as Node), w)) fout.push(`${f}: during practice (bij het oefenen): ${w!.slice(0, 80)}`);
            walk(node.value); return;
          }
          check(f, str(node));
        } else if (node.type === 'ArrayExpression' && (node.elements as Node[]).length === 2) {
          const [a, b] = (node.elements as Node[]).map(str);
          if (a && b) check(f, b);
          if (oefenFout(a, b)) fout.push(`${f}: during practice (bij het oefenen): ${b!.slice(0, 80)}`);
        } else if (node.type === 'Property' && (node.key as Node)?.type === 'Identifier' && (node.key as { name: string }).name === 'en') {
          const walkEn = (m: unknown): void => {
            if (!m || typeof m !== 'object') return;
            if (Array.isArray(m)) { m.forEach(walkEn); return; }
            const mm = m as Node; check(f, str(mm));
            for (const k in mm) if (k !== 'start' && k !== 'end') walkEn(mm[k]);
          };
          walkEn(node.value); return;
        }
        for (const k in node) if (k !== 'start' && k !== 'end') walk(node[k]);
      };
      walk(parseAst(readFileSync(dir + '/' + f, 'utf8'), { lang: 'ts' }));
    }
    expect(fout).toEqual([]);
  });
});
