/**
 * De catalogus: welke winkels Schakel kent, en per onderdeel het merk, het typenummer en waar je het koopt.
 * Alles staat in catalogus.json, zodat de wekelijkse prijsupdate (scripts/prijzen.mjs) het kan bijwerken.
 * Prijzen zijn in euro inclusief btw en zonder verzendkosten. Het eerste aanbod is de winkel die Schakel aanraadt.
 */
import data from './catalogus.json' with { type: 'json' };
import type { Offer, PartInfo } from './types.ts';

/**
 * soort: hobby is een gewone webwinkel, groothandel verkoopt vooral aan bedrijven.
 * koppeling: de winkel heeft een officiële koppeling (API) waarmee de prijs vanzelf wordt bijgewerkt.
 * blokkeertBots: de winkel weigert automatische bezoekers; de linkcontrole kan hem niet nakijken.
 * paginaZonderBtw: de prijs die de winkel aan zoekmachines doorgeeft is zonder btw.
 */
/** verzending: de goedkoopste manier van verzenden naar Nederland, met de grens voor gratis verzenden. bron: de pagina waar het staat. */
export interface Verzending { kosten: number; gratisVanaf?: number; nagekeken: string; bron: string; uitleg?: string }
export interface Shop { verzending?: Verzending; site: string; soort: 'hobby' | 'groothandel'; koppeling?: 'digikey' | 'tme'; blokkeertBots?: boolean; paginaZonderBtw?: boolean }
/**
 * Eén plek waar je een onderdeel kunt kopen. bestelnummer: het nummer van de winkel. verpakking: zoveel stuks zitten er in één keer kopen.
 * nagekeken: de dag waarop de prijs is bekeken (jjjj-mm-dd). opVoorraad: alleen ingevuld als een koppeling de voorraad heeft opgehaald.
 */
export interface Aanbod { winkel: string; url: string; prijs: number | null; bestelnummer?: string; verpakking?: number; nagekeken: string; opVoorraad?: boolean }
/** naam: de naam die de gebruiker ziet (de Engelse staat in en.ts). */
export interface CatalogusOnderdeel { naam: string; merk?: string; typenummer?: string; aanbod: Aanbod[] }
export interface Catalogus { winkels: Record<string, Shop>; onderdelen: Record<string, CatalogusOnderdeel> }

export const catalogus = data as unknown as Catalogus;
export const shops = catalogus.winkels;

type Text = Pick<PartInfo, 'what' | 'spec' | 'note'>;

/** Zet de winkelgegevens uit de catalogus bij de teksten van de onderdelen. */
export function withShops(texts: Record<string, Text>): Record<string, PartInfo> {
  return Object.fromEntries(Object.entries(texts).map(([id, text]) => {
    const c = catalogus.onderdelen[id];
    if (!c?.aanbod.length) throw new Error('Onderdeel ' + id + ' staat niet in catalogus.json');
    const [first, ...rest] = c.aanbod;
    const offers: Offer[] = rest.map((a) => ({ shop: a.winkel, url: a.url, price: a.prijs, checked: a.nagekeken, ...(a.bestelnummer ? { sku: a.bestelnummer } : {}), ...(a.opVoorraad === false ? { soldOut: true } : {}) }));
    return [id, {
      name: c.naam, ...text, shop: first.winkel, url: first.url, price: first.prijs, checked: first.nagekeken, ...(first.opVoorraad === false ? { soldOut: true } : {}),
      ...(first.bestelnummer ? { sku: first.bestelnummer } : {}), ...(first.verpakking ? { pack: first.verpakking } : {}),
      ...(offers.length ? { offers } : {}), ...(c.merk ? { maker: c.merk } : {}), ...(c.typenummer ? { mpn: c.typenummer } : {}),
    }];
  }));
}

/** Een datum uit de catalogus (jjjj-mm-dd) als tekst: 6 december 2026, of kort: 6 dec. */
export function dateText(iso: string, lang: 'nl' | 'en', short = false): string {
  const d = new Date(iso + 'T12:00:00Z');
  return d.toLocaleDateString(lang === 'en' ? 'en-US' : 'nl-NL', { timeZone: 'UTC', day: 'numeric', month: short ? 'short' : 'long', ...(short ? {} : { year: 'numeric' }) });
}

/** De oudste datum waarop een prijs is nagekeken, als tekst. */
export function checkedSince(lang: 'nl' | 'en'): string {
  const all = Object.values(catalogus.onderdelen).flatMap((c) => c.aanbod.map((a) => a.nagekeken)).sort();
  return dateText(all[0], lang);
}
