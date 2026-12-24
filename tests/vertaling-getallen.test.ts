/**
 * De Engelse tekst noemt dezelfde getallen als de Nederlandse (nakijkronde 17 dec 2026).
 * Leest elk paar ['Nederlands', 'English'] in src/content en vergelijkt de getallen boven de 10,
 * met 1 000 / 1,000 en 0,5 / 0.5 gelijkgetrokken. Bewuste verschillen staan in ANDERS.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'fs';
import { parseAst } from 'rolldown/parseAst';

/** Voorbeelden die in het Engels bewust andere getallen hebben (een ander woord of andere letters). */
const ANDERS = ['De kat slaapt', 'kat is 4120', 'Typ je JA', 'H is 72, O is 79', 'het doel voor een 3 is', 'U6.1', 'U20.1', 'TLS 1.3', '203.0.113.9', '(7,4)', 'bij 1,1 een 1', '802.11', '192.168', '169.254', '100.64', 'gemiddeld ongeveer anderhalve token'];

type Node = { type?: string; [k: string]: unknown };
const str = (n: Node | undefined): string | null =>
  n?.type === 'Literal' && typeof n.value === 'string' ? n.value
    : n?.type === 'TemplateLiteral' && (n.expressions as unknown[]).length === 0 ? ((n.quasis as { value: { cooked: string } }[])[0].value.cooked) : null;

const nums = (s: string, lang: 'nl' | 'en'): string => {
  s = s.replace(/<[^>]+>/g, ' ').replace(/#[\w-]+/g, ' ').replace(/\b[A-Za-z_]+\d+[A-Za-z0-9_.]*/g, ' ').replace(/\b\d+[A-Za-z]+\w*/g, ' ').replace(/\d+(\.\d+){2,}/g, ' ');
  s = lang === 'nl' ? s.replace(/(\d)[ \u00a0\u202f.](?=\d{3}\b)/g, '$1') : s.replace(/(\d),(?=\d{3}\b)/g, '$1');
  const re = lang === 'nl' ? /\d+(?:,\d+)?/g : /\d+(?:\.\d+)?/g;
  return (s.match(re) ?? []).map((m) => String(parseFloat(lang === 'nl' ? m.replace(',', '.') : m))).filter((x) => +x > 10).sort().join(' ');
};

describe('vertaling', () => {
  it('noemt in het Engels dezelfde getallen als in het Nederlands', () => {
    const fout: string[] = [];
    for (const dir of ['src/content', 'src/lessen']) for (const f of readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((x) => x.endsWith('.ts') && !/^(en|nl)[.-]/.test(x) && !x.startsWith('computer/bouw/'))) {
      /* De bouwlessen (computer/bouw) hebben de Nederlandse en Engelse tekst in aparte delen (nl en en), niet als paren. */
      const code = readFileSync(dir + '/' + f, 'utf8');
      const walk = (n: unknown): void => {
        if (!n || typeof n !== 'object') return;
        if (Array.isArray(n)) { n.forEach(walk); return; }
        const node = n as Node;
        if (node.type === 'ArrayExpression' && (node.elements as Node[]).length === 2) {
          const [a, b] = (node.elements as Node[]).map(str);
          if (a && b && /\s/.test(a) && !ANDERS.some((x) => a.includes(x)) && nums(a, 'nl') !== nums(b, 'en')) fout.push(f + ': ' + a.slice(0, 80));
        }
        for (const k in node) if (k !== 'start' && k !== 'end') walk(node[k]);
      };
      walk(parseAst(code, { lang: 'ts' }));
    }
    expect(fout).toEqual([]);
  });
});
