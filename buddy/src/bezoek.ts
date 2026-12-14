/**
 * Bezoekcijfers van de site uit Cloudflare Web Analytics (GraphQL Analytics API).
 * De sleutel blijft op de server; de site krijgt alleen de getallen.
 * Openbaar: het aantal bezoeken van de laatste zeven dagen. Beheer: per dag, pagina, land, toestel en herkomst.
 */

export interface StatsConfig {
  /** Cloudflare-sleutel die Account Analytics mag lezen. */
  token: string;
  accountId: string;
  /** site_tag van de site in Web Analytics. */
  siteTag: string;
}

export interface Count { naam: string; bezoeken: number; weergaven: number }
export interface Week { bezoeken: number; weergaven: number; vorigeWeek: number }
export interface Detail {
  dagen: number;
  bezoeken: number;
  weergaven: number;
  perDag: { datum: string; bezoeken: number; weergaven: number }[];
  paginas: Count[];
  landen: Count[];
  toestellen: Count[];
  herkomst: Count[];
}

const DAY = 86_400_000;
const TTL = 15 * 60_000;
const GRAPHQL = 'https://api.cloudflare.com/client/v4/graphql';

type Group = { count: number; sum: { visits: number }; dimensions: Record<string, string> };

export const statsReady = (c: StatsConfig) => !!(c.token && c.accountId && c.siteTag);

/** Zet een groep van Cloudflare om in naam, bezoeken en weergaven. Lege namen worden 'onbekend'. */
export function counts(groups: Group[], dim: string, empty = 'onbekend'): Count[] {
  return groups.map((g) => ({ naam: g.dimensions[dim] || empty, bezoeken: g.sum.visits, weergaven: g.count }))
    .sort((a, b) => b.bezoeken - a.bezoeken || b.weergaven - a.weergaven);
}

/** Alle dagen in de periode, ook dagen zonder bezoek (die geeft Cloudflare niet). */
export function fillDays(groups: Group[], days: number, now: number): Detail['perDag'] {
  const by = new Map(groups.map((g) => [g.dimensions.date, g]));
  return Array.from({ length: days }, (_, i) => {
    const datum = new Date(now - (days - 1 - i) * DAY).toISOString().slice(0, 10), g = by.get(datum);
    return { datum, bezoeken: g?.sum.visits ?? 0, weergaven: g?.count ?? 0 };
  });
}

export function createStats(cfg: StatsConfig, get: typeof fetch = fetch, clock = () => Date.now()) {
  const cache = new Map<string, { at: number; data: unknown }>();

  async function query(q: string, vars: Record<string, unknown>): Promise<Record<string, Group[]>> {
    const res = await get(GRAPHQL, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + cfg.token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: q, variables: { a: cfg.accountId, t: cfg.siteTag, ...vars } }),
    });
    const body = await res.json() as { data?: { viewer?: { accounts?: Record<string, Group[]>[] } }; errors?: { message: string }[] | null };
    if (!res.ok || body.errors?.length) throw Error('cloudflare: ' + (body.errors?.map((e) => e.message).join('; ') ?? res.status));
    return body.data?.viewer?.accounts?.[0] ?? {};
  }

  /** Eén veld per groepering; total zonder dimensies telt alles bij elkaar op. */
  const group = (name: string, dims: string, limit: number, order = 'sum_visits_DESC', from = '$s', to = '$e') =>
    `${name}: rumPageloadEventsAdaptiveGroups(limit:${limit}, filter:{siteTag:$t, datetime_geq:${from}, datetime_lt:${to}}, orderBy:[${order}]) { count sum { visits } dimensions { ${dims} } }`;
  const wrap = (fields: string, extra = '') => `query($a:String!,$t:String!,$s:Time!,$e:Time!${extra}){viewer{accounts(filter:{accountTag:$a}){${fields}}}}`;
  const total = (gs: Group[] = []) => gs.reduce((s, g) => ({ bezoeken: s.bezoeken + g.sum.visits, weergaven: s.weergaven + g.count }), { bezoeken: 0, weergaven: 0 });

  async function cached<T>(key: string, make: () => Promise<T>): Promise<T> {
    const hit = cache.get(key);
    if (hit && clock() - hit.at < TTL) return hit.data as T;
    const data = await make();
    cache.set(key, { at: clock(), data });
    return data;
  }

  return {
    /** Openbaar: de laatste zeven dagen en de week daarvoor. */
    week: () => cached('week', async (): Promise<Week> => {
      const now = clock(), iso = (t: number) => new Date(t).toISOString();
      const r = await query(wrap(group('nu', 'requestHost', 100) + ' ' + group('voor', 'requestHost', 100, 'sum_visits_DESC', '$v', '$s'), ',$v:Time!'),
        { s: iso(now - 7 * DAY), e: iso(now), v: iso(now - 14 * DAY) });
      const nu = total(r.nu);
      return { ...nu, vorigeWeek: total(r.voor).bezoeken };
    }),
    /** Beheer: alles voor een periode van 1 tot 30 dagen. */
    detail: (days: number) => cached('detail-' + days, async (): Promise<Detail> => {
      const now = clock(), d = Math.min(31, Math.max(1, Math.round(days)));
      const r = await query(wrap([
        group('dag', 'date', 100, 'date_ASC'),
        group('pagina', 'requestPath', 15),
        group('land', 'countryName', 15),
        group('toestel', 'deviceType', 10),
        group('herkomst', 'refererHost', 15),
      ].join(' ')), { s: new Date(now - d * DAY).toISOString(), e: new Date(now).toISOString() });
      return {
        dagen: d,
        ...total(r.dag),
        perDag: fillDays(r.dag ?? [], d, now),
        paginas: counts(r.pagina ?? [], 'requestPath'),
        landen: counts(r.land ?? [], 'countryName'),
        toestellen: counts(r.toestel ?? [], 'deviceType'),
        herkomst: counts(r.herkomst ?? [], 'refererHost', 'direct'),
      };
    }),
  };
}
