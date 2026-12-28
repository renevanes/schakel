import { describe, expect, it } from 'vitest';
import { counts, createStats, fillDays, statsReady } from '../buddy/src/bezoek.ts';

const g = (visits: number, count: number, dimensions: Record<string, string>) => ({ count, sum: { visits }, dimensions });
const NOW = Date.parse('2026-12-14T12:00:00Z');

function fake(answer: (q: string, vars: Record<string, string>) => Record<string, unknown>) {
  const calls: { q: string; vars: Record<string, string> }[] = [];
  const get = (async (_url: string, init: RequestInit) => {
    const b = JSON.parse(String(init.body)) as { query: string; variables: Record<string, string> };
    calls.push({ q: b.query, vars: b.variables });
    return new Response(JSON.stringify({ data: { viewer: { accounts: [answer(b.query, b.variables)] } }, errors: null }));
  }) as unknown as typeof fetch;
  return { get, calls };
}
const cfg = { token: 'x', accountId: 'a', siteTag: 't' };

describe('bezoekcijfers', () => {
  it('staan pas aan met sleutel, account en site', () => {
    expect(statsReady(cfg)).toBe(true);
    expect(statsReady({ ...cfg, siteTag: '' })).toBe(false);
  });
  it('tellen dezelfde naam uit verschillende stukken bij elkaar op', () => {
    expect(counts([g(2, 3, { countryName: 'NL' }), g(1, 1, { countryName: 'BE' }), g(4, 5, { countryName: 'NL' })], 'countryName'))
      .toEqual([{ naam: 'NL', bezoeken: 6, weergaven: 8 }, { naam: 'BE', bezoeken: 1, weergaven: 1 }]);
    expect(counts([g(1, 1, { refererHost: '' })], 'refererHost', 'direct')[0].naam).toBe('direct');
  });
  it('vullen dagen zonder bezoek met nul', () => {
    const days = fillDays([g(3, 4, { date: '2026-12-13' })], 3, NOW);
    expect(days).toEqual([{ datum: '2026-12-12', bezoeken: 0, weergaven: 0 }, { datum: '2026-12-13', bezoeken: 3, weergaven: 4 }, { datum: '2026-12-14', bezoeken: 0, weergaven: 0 }]);
  });
  it('geven de week en de week ervoor, en vragen Cloudflare niet bij elk bezoek opnieuw', async () => {
    const { get, calls } = fake(() => ({ nu: [g(5, 9, {}), g(2, 2, {})], voor: [g(4, 4, {})] }));
    const s = createStats(cfg, get, () => NOW);
    expect(await s.week()).toEqual({ bezoeken: 7, weergaven: 11, vorigeWeek: 4 });
    await s.week();
    expect(calls).toHaveLength(1);
  });
  it('vragen een lange periode in stukken van hooguit zeven dagen', async () => {
    const { get, calls } = fake((q) => {
      const out: Record<string, unknown> = {};
      for (const m of q.matchAll(/(dag|land|toestel|herkomst)(\d+):/g)) out[m[1] + m[2]] = m[1] === 'land' ? [g(1, 2, { countryName: 'NL' })] : [];
      return out;
    });
    const d = await createStats(cfg, get, () => NOW).detail(31);
    const v = calls[0].vars;
    const parts = Object.keys(v).filter((k) => /^s\d$/.test(k));
    expect(parts).toHaveLength(5);
    for (const k of parts) expect(Date.parse(v['e' + k.slice(1)]) - Date.parse(v[k])).toBeLessThanOrEqual(7 * 86_400_000);
    expect(Date.parse(v.s4)).toBe(NOW - 31 * 86_400_000);
    expect(d.perDag).toHaveLength(31);
    expect(d.landen).toEqual([{ naam: 'NL', bezoeken: 5, weergaven: 10 }]);
  });
});
