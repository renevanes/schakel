import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';

/*
 * Elke les heeft bovenin dezelfde vaste rij icoontjes (13 dec 2026, keuze Rene):
 * uitlegniveau (Aa), vraag het Sam (?), voorlezen, begrip opzoeken en deze stap delen.
 * Geen lange deellinks meer onder elke stap.
 */
const src = (f: string) => readFileSync('src/' + f, 'utf8');

describe('vaste lesbalk', () => {
  it('lessonTop heeft de vijf icoontjes', () => {
    const top = src('lesson-kind.ts');
    const body = top.slice(top.indexOf('export function lessonTop'), top.indexOf('export function lessonOverview'));
    for (const attr of ['level', 'displaySwitch()', 'data-lesson-help', 'speakSwitch()', 'data-lesson-terms', 'data-share-step']) expect(body).toContain(attr);
  });
  it('de lesbalk heeft ook zoeken en account, zoals de kop; onder 600 px achter het Meer-knopje (keuze Rene, 14 dec 2026)', () => {
    const top = src('lesson-kind.ts');
    const body = top.slice(top.indexOf('export function lessonTop'), top.indexOf('export function lessonOverview'));
    for (const attr of ['data-les-more', 'data-lang-switch', 'accountTool()']) expect(body).toContain(attr);
    /* Eén zoekknop: het vergrootglas opent het zoekvel in de les, geen los boekje ernaast (Rene, 14 dec 2026). */
    expect(body).toContain("tool('search', t('Zoeken'), 'data-lesson-terms");
    expect(body).not.toMatch(/tool\('book'|href="#zoeken"/);
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/@media \(max-width: 599px\) \{\s*\.les-more \{/);
  });
  it('elk lesscherm toont de niveauknop', () => {
    const calls = readdirSync('src').filter((f) => f.endsWith('.ts')).flatMap((f) => [...src(f).matchAll(/lessonTop\(([^\n]*)/g)].map((m) => f + ': ' + m[1]))
      .filter((c) => !c.startsWith('lesson-kind.ts'));
    expect(calls.length).toBeGreaterThan(2);
    for (const c of calls) expect(c, c).toMatch(/, levelSwitch\(level\)\)/);
  });
  it('het niveauknopje toont het icoon van het gekozen niveau, hetzelfde als in het menu (Rene, 24 dec 2026)', () => {
    const vorm = (html: string) => html.match(/<path d="([^"]+)"/)?.[1];
    expect(new Set(LEVELS.map((l) => vorm(levelIcon(l.key)))).size).toBe(LEVELS.length);
    for (const l of LEVELS) {
      const [knop, menu] = levelSwitch(l.key).split('class="level-menu"');
      expect(vorm(knop), l.name).toBe(vorm(levelIcon(l.key)));
      expect(knop).toContain('<span>' + l.short + '</span>');
      for (const x of LEVELS) expect(menu).toContain(levelIcon(x.key));
      expect(levelPill(l.key)).toContain(levelIcon(l.key));
    }
  });
  it('het niveauknopje is geen Aa (leest als lettergrootte, Rene 14 dec)', () => {
    expect(src('levels.ts')).not.toMatch(/>Aa</);
  });
  it('het weergaveknopje biedt elke beeldinstelling, en Sam staat op een eigen scherm', async () => {
    const { DISPLAY_CHOICES } = await import('../src/display-settings.ts');
    /* Alleen het beeld in het menu (Rene, 14 dec 2026). Sams uiterlijk kies je in de chat of op Meer > Sam en voorlezen. */
    for (const key of Object.keys(DISPLAY_CHOICES)) {
      if (key === 'sam') expect(src('display-menu.ts')).not.toContain('samLookRow');
      else expect(src('display-menu.ts')).toContain("key: '" + key + "'");
    }
    expect(src('display-view.ts')).toMatch(/renderSamSettings[\s\S]*samLookRow\(\)[\s\S]*speechSettingsCard\(\)/);
    expect(src('pages.ts')).toContain("item('#sam', t('Sam en voorlezen')");
  });
  it('geen tekstlink "Kopieer staplink" meer op de lesschermen', () => {
    for (const f of readdirSync('src').filter((x) => x.endsWith('.ts'))) expect(src(f), f).not.toMatch(/Kopieer staplink|stepToolbar|stepShare/);
  });
});

/* De niveauknop staat in elke les (keuze Rene, 13 dec 2026), dus elke kijkles in Computer bouwen heeft teksten per niveau. */
import { LEVELS, levelIcon, levelPill, levelSwitch } from '../src/levels.ts';
import { KIJK, PATHS } from '../src/paths.ts';
describe('niveauteksten in Computer bouwen en het AI-pad', () => {
  it('elke uitlegkaart van een kijkles heeft Met vakwoorden en Technisch', () => {
    const chapters = PATHS.filter((p) => p.key === 'computer' || p.key === 'ai').flatMap((p) => p.chapters);
    const missing = KIJK.filter((k) => chapters.includes(k.id)).flatMap((k) => k.lessons.flatMap((l) => l.cards.filter((c) => !c.levels?.bouwer || !c.levels?.maker).map((c) => l.slug + ': ' + c.h[0])));
    expect(missing).toEqual([]);
  });
});
