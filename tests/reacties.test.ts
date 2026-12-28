import { describe, expect, it } from 'vitest';
import { frameSrc, giscusTheme, lessonKey, reactionsOn, takeSession, type GiscusConfig } from '../src/reacties-core.ts';
import { ui } from '../src/content/en-ui.ts';
import { readFileSync } from 'node:fs';

const cfg: GiscusConfig = { repo: 'renevanes/schakel', repoId: 'R_1', les: { name: 'Announcements', id: 'DIC_les' }, idee: { name: 'Ideas', id: 'DIC_idee' } };

describe('reacties via giscus', () => {
  it('maakt een vaste sleutel van een lesadres, zonder stap', () => {
    expect(lessonKey('#les-16?stap=bouw-2')).toBe('les-16');
    expect(lessonKey('#pc-cpu')).toBe('pc-cpu');
    expect(lessonKey('#<script>')).toBeNull();
    expect(lessonKey('')).toBeNull();
  });

  it('volgt Weergave: licht, donker en meer contrast', () => {
    expect(giscusTheme('system', 'normal', true)).toBe('dark');
    expect(giscusTheme('light', 'normal', true)).toBe('light');
    expect(giscusTheme('dark', 'more', false)).toBe('dark_high_contrast');
  });

  it('haalt de sessie na inloggen uit het adres en laat de pagina staan', () => {
    expect(takeSession('https://renevanes.github.io/schakel/?giscus=abc#reacties-les-16')).toEqual({ session: 'abc', clean: 'https://renevanes.github.io/schakel/#reacties-les-16' });
  });

  it('kiest de lescategorie bij een les en de ideeëncategorie algemeen', () => {
    const base = { cfg, term: 'les-16', origin: 'https://x/#reacties-les-16', session: '', theme: 'light', lang: 'nl' as const, description: '' };
    const les = new URL(frameSrc({ ...base, general: false })!), idee = new URL(frameSrc({ ...base, general: true })!);
    expect(les.origin + les.pathname).toBe('https://giscus.app/nl/widget');
    expect(les.searchParams.get('categoryId')).toBe('DIC_les');
    expect(les.searchParams.get('strict')).toBe('1');
    expect(idee.searchParams.get('categoryId')).toBe('DIC_idee');
    expect(frameSrc({ ...base, cfg: { ...cfg, idee: undefined }, general: true })).toBeNull();
  });

  it('staat uit zonder categorieën, zodat er geen kapot knopje komt', () => {
    expect(reactionsOn(null)).toBe(false);
    expect(reactionsOn({ repo: 'a/b', repoId: 'R' })).toBe(false);
    expect(reactionsOn(cfg)).toBe(true);
  });

  it('laadt nooit vanzelf een script van buiten: alleen een iframe na een tik', () => {
    const src = readFileSync('src/reacties.ts', 'utf8');
    expect(src).not.toMatch(/createElement\(['"]script/);
    expect(src).toMatch(/data-giscus-load/);
    expect(ui['Toon reacties']).toBeTruthy();
  });
});
