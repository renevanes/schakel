import { describe, expect, it } from 'vitest';
// @ts-expect-error: script zonder types
import { apply, digikey, smallestBreak, tme, withVat } from '../scripts/prijzen.mjs';
// @ts-expect-error: script zonder types
import { daysSince, findPrice } from '../scripts/linkcontrole.mjs';

const json = (body: unknown, ok = true) => Promise.resolve({ ok, status: ok ? 200 : 404, json: () => Promise.resolve(body) });

describe('de prijsupdate', () => {
  it('rekent de prijs zonder btw om naar Schakel', () => {
    expect(withVat(1.157)).toBe(1.4);
    expect(smallestBreak([{ BreakQuantity: 10, UnitPrice: 0.9 }, { BreakQuantity: 1, UnitPrice: 1.2 }])).toBe(1.2);
    expect(smallestBreak([])).toBe(null);
  });
  it('leest prijs en voorraad uit het antwoord van DigiKey', async () => {
    const calls: string[] = [];
    const get = (url: string) => { calls.push(url); return url.includes('oauth2') ? json({ access_token: 't' }) : url.includes('ONBEKEND') ? json({}, false) : json({ Product: { UnitPrice: 2, QuantityAvailable: 5, ProductVariations: [{ DigiKeyProductNumber: '296-14537-5-ND', QuantityAvailableforPackageType: 0, StandardPricing: [{ BreakQuantity: 1, UnitPrice: 1.16 }] }] } }); };
    const out = await digikey(['296-14537-5-ND', 'ONBEKEND'], { id: 'i', secret: 's' }, get);
    expect(out['296-14537-5-ND']).toEqual({ net: 1.16, stock: 0 });
    expect(out.ONBEKEND).toBe(null);
    expect(calls[1]).toBe('https://api.digikey.com/products/v4/search/296-14537-5-ND/productdetails');
  });
  it('leest prijs en voorraad uit het antwoord van TME', async () => {
    const calls: [string, { headers?: Record<string, string> }][] = [];
    const get = (url: string, init: { headers?: Record<string, string> }) => { calls.push([url, init]); return url.includes('auth/token') ? json({ access_token: 'x' }) : json({ data: { elements: [
      { symbol: 'SN74HC193N', stock_quantity: 120, prices: { type: 'NET', currency: 'EUR', elements: [{ amount: 25, price: 0.5 }, { amount: 1, price: 0.71 }] } },
      { symbol: 'BRUTO', stock_quantity: 0, prices: { type: 'GROSS', currency: 'EUR', elements: [{ amount: 1, price: 1.21 }] } },
    ] } }); };
    expect(await tme(['SN74HC193N', 'BRUTO', 'WEG'], { token: 't', secret: 's' }, get)).toEqual({ SN74HC193N: { net: 0.71, stock: 120 }, BRUTO: { net: 1, stock: 0 }, WEG: null });
    expect(calls[0][1].headers!.authorization).toBe('Basic ' + Buffer.from('t:s').toString('base64'));
    expect(calls[1][0]).toContain('https://api.tme.eu/products/data?country=NL&currency=EUR&scope%5B%5D=prices&scope%5B%5D=stock&symbols%5B%5D=SN74HC193N');
    expect(calls[1][1].headers!.authorization).toBe('Bearer x');
  });
  it('probeert TME opnieuw met minder velden als TME extra velden weigert', async () => {
    const urls: string[] = [];
    const get = (url: string) => { urls.push(url); if (url.includes('auth/token')) return json({ access_token: 'x' });
      if (url.includes('amounts')) return Promise.resolve({ ok: false, status: 400, json: () => Promise.resolve({ message: 'Input data is not valid.', error_data: [{ message: 'This form should not contain extra fields.' }] }) });
      return json({ data: { elements: [{ symbol: 'A', stock_quantity: 1, prices: { type: 'NET', elements: [{ amount: 1, price: 1 }] } }] } }); };
    expect(await tme(['A'], { token: 't', secret: 's' }, get)).toEqual({ A: { net: 1, stock: 1 } });
    expect(urls).toHaveLength(3);
    expect(urls[2]).not.toContain('amounts');
  });
  it('neemt een gewone prijswijziging over en houdt een rare sprong tegen', () => {
    const catalog = { onderdelen: {
      a: { naam: 'A', aanbod: [{ winkel: 'TME', url: '', prijs: 1, bestelnummer: 'A1', nagekeken: '2026-01-01' }] },
      b: { naam: 'B', aanbod: [{ winkel: 'TME', url: '', prijs: 1, bestelnummer: 'B1', nagekeken: '2026-01-01' }] },
      c: { naam: 'C', aanbod: [{ winkel: 'DigiKey', url: '', prijs: 1, bestelnummer: 'A1', nagekeken: '2026-01-01' }] },
    } };
    const r = apply(catalog, 'TME', { A1: { net: 0.9, stock: 0 }, B1: { net: 5, stock: 3 } }, '2026-12-08');
    expect(catalog.onderdelen.a.aanbod[0]).toMatchObject({ prijs: 1.09, nagekeken: '2026-12-08', opVoorraad: false });
    expect(catalog.onderdelen.b.aanbod[0]).toMatchObject({ prijs: 1, nagekeken: '2026-01-01' });
    expect(catalog.onderdelen.c.aanbod[0].nagekeken).toBe('2026-01-01');
    expect(r.changed).toHaveLength(1);
    expect(r.problems).toHaveLength(1);
  });
});

describe('de linkcontrole', () => {
  it('vindt de prijs in de gegevens voor zoekmachines', () => {
    expect(findPrice('<script>{"price": "1,99"}</script>')).toBe(1.99);
    expect(findPrice('<p>geen prijs</p>')).toBe(null);
  });
  it('telt hoe oud een prijs is', () => {
    expect(daysSince('2026-12-06', new Date('2026-12-08T10:00:00Z'))).toBe(2);
  });
});
