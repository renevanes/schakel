import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
// @ts-expect-error: script zonder types
import { apply, digikey, smallestBreak, tme, tmeSignature, withVat } from '../scripts/prijzen.mjs';
// @ts-expect-error: script zonder types
import { daysSince, findPrice } from '../scripts/linkcontrole.mjs';

const json = (body: unknown, ok = true) => Promise.resolve({ ok, status: ok ? 200 : 404, json: () => Promise.resolve(body) });

describe('de prijsupdate', () => {
  it('rekent de prijs zonder btw om naar Schakel', () => {
    expect(withVat(1.157)).toBe(1.4);
    expect(smallestBreak([{ BreakQuantity: 10, UnitPrice: 0.9 }, { BreakQuantity: 1, UnitPrice: 1.2 }])).toBe(1.2);
    expect(smallestBreak([])).toBe(null);
  });
  it('tekent een verzoek aan TME met HMAC-SHA1 over de gesorteerde gegevens', () => {
    const url = 'https://api.tme.eu/Products/GetPricesAndStocks.json';
    const base = 'POST&' + encodeURIComponent(url) + '&' + encodeURIComponent('Country=NL&SymbolList%5B0%5D=SN74HC193N&Token=abc');
    expect(tmeSignature(url, { Token: 'abc', 'SymbolList[0]': 'SN74HC193N', Country: 'NL' }, 'geheim')).toBe(createHmac('sha1', 'geheim').update(base).digest('base64'));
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
    const get = () => json({ Status: 'OK', Data: { ProductList: [{ Symbol: 'SN74HC193N', Amount: 120, PriceList: [{ Amount: 25, PriceValue: 0.5 }, { Amount: 1, PriceValue: 0.71 }] }] } });
    expect(await tme(['SN74HC193N', 'WEG'], { token: 't', secret: 's' }, get)).toEqual({ SN74HC193N: { net: 0.71, stock: 120 }, WEG: null });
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
