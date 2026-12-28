/** Rekent uit wat je moet kopen voor een keuze van lessen. Geen DOM; draait ook in de tests. */
import type { Content } from './content/types.ts';
import { ZONDER_DIENSTEN } from './pakket.ts';

export interface OrderLine { id: string; n: number }

/**
 * Onderdelen gebruik je opnieuw in volgende lessen. Per onderdeel telt daarom het grootste
 * aantal dat één van de gekozen lessen nodig heeft, niet de som.
 */
export function orderList(content: Content, slugs: string[]): OrderLine[] {
  const need = new Map<string, number>();
  for (const lesson of content.lessons) {
    if (!slugs.includes(lesson.slug)) continue;
    for (const [id, n] of lesson.parts) need.set(id, Math.max(need.get(id) ?? 0, n));
  }
  return [...need].map(([id, n]) => ({ id, n: Math.ceil(n / (content.parts[id].pack ?? 1)) }));
}

/** De lijst per winkel, met het bedrag waarvan de prijs bekend is. */
export function byShop(content: Content, lines: OrderLine[], noShop = 'Nog geen winkel'): { shop: string; lines: OrderLine[]; sum: number; open: number }[] {
  const groups = new Map<string, OrderLine[]>();
  for (const line of lines) {
    const shop = content.parts[line.id].shop ?? noShop;
    groups.set(shop, [...(groups.get(shop) ?? []), line]);
  }
  return [...groups].map(([shop, ls]) => ({
    shop, lines: ls,
    sum: ls.reduce((s, l) => s + (content.parts[l.id].price ?? 0) * l.n, 0),
    open: ls.filter((l) => content.parts[l.id].price === null).length,
  }));
}


/* ================= Winkel kiezen, filteren en direct bestellen ================= */

/** Eén plek waar je een onderdeel kunt kopen: de vaste winkel of een van de andere aanbiedingen. */
export interface Choice { shop: string | null; url: string | null; price: number | null; sku?: string; checked?: string; soldOut?: boolean }
/** Een regel van de bestellijst met de winkel die ervoor gekozen is. */
export interface PlanLine extends OrderLine { pick: Choice }
/** advies: de winkel die Schakel aanraadt. goedkoop: per onderdeel de laagste prijs. weinig: zo weinig mogelijk winkels, dus minder verzendkosten. */
export type ShopMode = 'advies' | 'goedkoop' | 'weinig';

export function choicesOf(content: Content, id: string): Choice[] {
  const p = content.parts[id];
  return [{ shop: p.shop, url: p.url, price: p.price, ...(p.sku ? { sku: p.sku } : {}), ...(p.checked ? { checked: p.checked } : {}), ...(p.soldOut ? { soldOut: true } : {}) }, ...(p.offers ?? [])];
}

/** Kiest per regel een winkel. Een onderdeel zonder prijs telt bij goedkoop als duurst. */
export function planOrder(content: Content, lines: OrderLine[], mode: ShopMode = 'advies'): PlanLine[] {
  const pick = new Map<string, Choice>();
  if (mode === 'weinig') {
    let rest = lines.filter((l) => choicesOf(content, l.id).some((c) => c.shop));
    while (rest.length) {
      const count = new Map<string, number>(), cost = new Map<string, number>();
      for (const l of rest) for (const c of choicesOf(content, l.id)) if (c.shop) { count.set(c.shop, (count.get(c.shop) ?? 0) + 1); cost.set(c.shop, (cost.get(c.shop) ?? 0) + (c.price ?? 0) * l.n); }
      const best = [...count].sort((a, b) => b[1] - a[1] || cost.get(a[0])! - cost.get(b[0])!)[0][0];
      for (const l of rest) { const c = choicesOf(content, l.id).find((c) => c.shop === best); if (c) pick.set(l.id, c); }
      rest = rest.filter((l) => !pick.has(l.id));
    }
  }
  return lines.map((l) => {
    const all = choicesOf(content, l.id);
    const chosen = pick.get(l.id) ?? (mode === 'goedkoop' ? [...all].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity))[0] : all[0]);
    return { ...l, pick: chosen };
  });
}

/** De gekozen regels per winkel, met het bedrag waarvan de prijs bekend is. */
export function groupPlan(lines: PlanLine[], noShop = 'Nog geen winkel'): { shop: string; lines: PlanLine[]; sum: number; open: number }[] {
  const groups = new Map<string, PlanLine[]>();
  for (const line of lines) { const shop = line.pick.shop ?? noShop; groups.set(shop, [...(groups.get(shop) ?? []), line]); }
  return [...groups].map(([shop, ls]) => ({
    shop, lines: ls,
    sum: ls.reduce((s, l) => s + (l.pick.price ?? 0) * l.n, 0),
    open: ls.filter((l) => l.pick.price === null).length,
  }));
}

/**
 * Winkels waar je meer dan één onderdeel in één keer kunt bestellen.
 * cart: een link die alles meteen in het mandje zet (DigiKey FastAdd).
 * quick: een pagina waar je een lijst met bestelnummers plakt (TME Snel bestellen).
 * Een pakket (src/pakket.ts) linkt niet naar winkels.
 */
const SHOPS: Record<string, { cart?: (ls: PlanLine[]) => string; quick?: { url: string; line: (sku: string, n: number) => string } }> = ZONDER_DIENSTEN ? {} : {
  DigiKey: { cart: (ls) => 'https://www.digikey.nl/classic/ordering/fastadd.aspx?' + ls.map((l, i) => 'part' + (i + 1) + '=' + encodeURIComponent(l.pick.sku!) + '&qty' + (i + 1) + '=' + l.n).join('&') + '&utm_source=schakel' },
  TME: { quick: { url: 'https://www.tme.eu/nl/Profile/QuickBuy/load.html', line: (sku, n) => sku + ' ' + n } },
};

/** Een link die alle regels van één winkel in je mandje zet, als die winkel dat kan en elk onderdeel een bestelnummer heeft. */
export function cartLink(shop: string, lines: PlanLine[]): string | null {
  const s = SHOPS[shop]?.cart;
  return s && lines.length && lines.every((l) => l.pick.sku) ? s(lines) : null;
}
/** De tekst om te plakken bij Snel bestellen, met de pagina waar hij heen moet. */
export function quickOrder(shop: string, lines: PlanLine[]): { url: string; text: string } | null {
  const q = SHOPS[shop]?.quick;
  return q && lines.length && lines.every((l) => l.pick.sku) ? { url: q.url, text: lines.map((l) => q.line(l.pick.sku!, l.n)).join('\n') } : null;
}

/** Soorten onderdelen om op te filteren. Het eerste woord is wat een kind herkent, het vakwoord staat erbij. */
export const KINDS = ['basis', 'licht', 'rem', 'knop', 'deurtje', 'emmer', 'blok', 'bordje', 'module'] as const;
export type Kind = typeof KINDS[number] | 'overig';
const KIND_OF: Record<string, Kind> = { cer: 'emmer', bb: 'basis', wire: 'basis', pwr: 'basis', dupont: 'basis', meter: 'basis', led: 'licht', seg: 'licht', res: 'rem', ldr: 'rem', pot: 'rem', buzzer: 'module', btn: 'knop', npn: 'deurtje', cap: 'emmer', mb: 'bordje', pico: 'bordje', esp32: 'bordje', cutebot: 'bordje', clips: 'basis', bat4: 'basis', vocht: 'module', servo: 'module', reed: 'module', zoemer: 'module', mosfet: 'module', pomp: 'module', fan: 'module', sram: 'blok', eeprom: 'blok', lcd: 'licht' };
export const partKind = (id: string): Kind => KIND_OF[id] ?? (/^c\d/.test(id) ? 'blok' : 'overig');

export interface OrderFilter { q?: string; kind?: Kind | ''; shop?: string; lesson?: string; max?: number; hideHave?: boolean; sort?: 'lijst' | 'prijs' | 'duur' | 'naam' }
/** Filtert en sorteert de bestellijst. Geen DOM; draait ook in de tests. */
export function filterPlan(content: Content, lines: PlanLine[], f: OrderFilter, have: Record<string, boolean> = {}, noShop = 'Nog geen winkel'): PlanLine[] {
  const q = (f.q ?? '').trim().toLowerCase(), lesson = f.lesson ? content.lessons.find((l) => l.slug === f.lesson) : undefined;
  const out = lines.filter((l) => {
    const p = content.parts[l.id];
    if (q && !(p.name + ' ' + p.spec + ' ' + p.what + ' ' + (l.pick.shop ?? '')).toLowerCase().includes(q)) return false;
    if (f.kind && partKind(l.id) !== f.kind) return false;
    if (f.shop && (l.pick.shop ?? noShop) !== f.shop) return false;
    if (lesson && !lesson.parts.some(([id]) => id === l.id)) return false;
    if (f.max !== undefined && (l.pick.price === null || l.pick.price * l.n > f.max)) return false;
    return !(f.hideHave && have[l.id]);
  });
  const cost = (l: PlanLine) => (l.pick.price ?? Infinity) * l.n;
  if (f.sort === 'prijs') out.sort((a, b) => cost(a) - cost(b));
  else if (f.sort === 'duur') out.sort((a, b) => (b.pick.price === null ? -1 : cost(b)) - (a.pick.price === null ? -1 : cost(a)));
  else if (f.sort === 'naam') out.sort((a, b) => content.parts[a.id].name.localeCompare(content.parts[b.id].name));
  return out;
}

/* ================= Aanpassen, verzenden, delen en waarschuwen ================= */

/** Telt eigen aanpassingen op bij de lijst uit de lessen: reserve erbij, minder, of een los onderdeel dat geen les nodig heeft. */
export function applyExtra(lines: OrderLine[], extra: Record<string, number> = {}): OrderLine[] {
  const out = lines.map((l) => ({ ...l, n: l.n + (extra[l.id] ?? 0) }));
  for (const [id, n] of Object.entries(extra)) if (!lines.some((l) => l.id === id)) out.push({ id, n });
  return out.filter((l) => l.n > 0);
}

/** De verzendkosten bij een winkel voor dit bedrag: 0 boven de grens voor gratis verzenden, null als Schakel het niet weet. */
export function shippingCost(ship: { kosten: number; gratisVanaf?: number } | undefined, sum: number): number | null {
  if (!ship) return null;
  return ship.gratisVanaf !== undefined && sum >= ship.gratisVanaf ? 0 : ship.kosten;
}

/** De sleutel waaronder de prijs bewaard wordt die je zag: per onderdeel en winkel. */
export const seenKey = (l: PlanLine): string => l.id + '@' + (l.pick.shop ?? '');
/** Onderdelen waarvan de prijs anders is dan toen je ze op je lijst zette, met de oude prijs. */
export function priceChanges(lines: PlanLine[], seen: Record<string, number> = {}): Record<string, number> {
  const out: Record<string, number> = {};
  for (const l of lines) { const old = seen[seenKey(l)]; if (old !== undefined && l.pick.price !== null && Math.abs(old - l.pick.price) > 0.004) out[l.id] = old; }
  return out;
}

/** Wat er in een gedeelde bestellijst staat. */
export interface SharedList { order: string[]; extra?: Record<string, number>; kit?: boolean; mode?: ShopMode }
const b64 = (s: string) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = (s: string) => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
export function shareCode(list: SharedList): string {
  return b64(JSON.stringify({ o: list.order, ...(list.extra && Object.keys(list.extra).length ? { e: list.extra } : {}), ...(list.kit ? { k: 1 } : {}), ...(list.mode && list.mode !== 'advies' ? { m: list.mode } : {}) }));
}
/** Leest een gedeelde lijst. Onbekende lessen en onderdelen vallen weg; een kapotte code geeft null. */
export function readShareCode(code: string, content: Content): SharedList | null {
  try {
    const raw = JSON.parse(unb64(code)) as { o?: unknown; e?: unknown; k?: unknown; m?: unknown };
    if (!Array.isArray(raw.o)) return null;
    const order = raw.o.filter((s): s is string => typeof s === 'string' && content.lessons.some((l) => l.slug === s));
    const extra = Object.fromEntries(Object.entries(typeof raw.e === 'object' && raw.e ? raw.e : {}).filter(([id, n]) => content.parts[id] && Number.isInteger(n) && Math.abs(n as number) < 1000)) as Record<string, number>;
    const mode = (['advies', 'goedkoop', 'weinig'] as const).find((m) => m === raw.m);
    return { order, ...(Object.keys(extra).length ? { extra } : {}), ...(raw.k ? { kit: true } : {}), ...(mode ? { mode } : {}) };
  } catch { return null; }
}
