// Werkt de prijzen en de voorraad in src/content/catalogus.json bij via de officiële koppelingen (API's) van DigiKey en TME.
// De sleutels komen uit de omgeving: DIGIKEY_CLIENT_ID, DIGIKEY_CLIENT_SECRET, TME_TOKEN en TME_SECRET (het app-geheim).
// Ontbreekt een sleutel, dan slaat hij die winkel over. De andere winkels kijkt Claude wekelijks na.
// Gebruik: node scripts/prijzen.mjs src/content/catalogus.json verslag.md
// Schrijft het verslag en, als er een prijs is veranderd, de regel wijzigingen/prijzen.txt.
import { readFileSync, writeFileSync } from 'node:fs';

export const BTW = 1.21;
/** Verandert een prijs meer dan dit deel, dan neemt het script hem niet over maar vraagt het om nakijken. */
export const MAX_SPRONG = 0.5;

/** De prijs voor één stuk zonder btw, omgerekend naar Schakel: met btw, op hele centen. */
export const withVat = (net) => Math.round(net * BTW * 100) / 100;

/** De prijs bij de kleinste hoeveelheid uit een lijst met staffels. */
export function smallestBreak(breaks, qty = 'BreakQuantity', price = 'UnitPrice') {
  const sorted = [...(breaks ?? [])].filter((b) => b[price] > 0).sort((a, b) => a[qty] - b[qty]);
  return sorted.length ? sorted[0][price] : null;
}

/** Haalt prijs en voorraad op bij DigiKey. Geeft per bestelnummer { net, stock } of null. */
export async function digikey(numbers, { id, secret }, get = fetch) {
  const token = await get('https://api.digikey.com/v1/oauth2/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: id, client_secret: secret, grant_type: 'client_credentials' }),
  }).then((r) => { if (!r.ok) throw new Error('DigiKey gaf geen toegang (' + r.status + ')'); return r.json(); });
  const out = {};
  for (const n of numbers) {
    const r = await get('https://api.digikey.com/products/v4/search/' + encodeURIComponent(n) + '/productdetails', { headers: {
      authorization: 'Bearer ' + token.access_token, 'X-DIGIKEY-Client-Id': id,
      'X-DIGIKEY-Locale-Site': 'NL', 'X-DIGIKEY-Locale-Language': 'nl', 'X-DIGIKEY-Locale-Currency': 'EUR', accept: 'application/json',
    } });
    if (!r.ok) { out[n] = null; continue; }
    const p = (await r.json()).Product ?? {};
    const v = (p.ProductVariations ?? []).find((x) => x.DigiKeyProductNumber === n);
    const net = smallestBreak(v?.StandardPricing) ?? (p.UnitPrice > 0 ? p.UnitPrice : null);
    out[n] = net === null ? null : { net, stock: v?.QuantityAvailableforPackageType ?? p.QuantityAvailable ?? null };
  }
  return out;
}

/** Welke velden hij weglaat als TME ze weigert, in volgorde. */
const TME_DROP = [[], ['amounts[]'], ['amounts[]', 'country'], ['amounts[]', 'country', 'currency'], ['country'], ['currency'], ['country', 'currency']];

/**
 * Haalt prijs en voorraad op bij TME (API versie 2, verplicht voor sleutels van na 14 mei 2026), in groepjes van vijftig.
 * Eerst een toegangsbewijs via /auth/token met het token en het app-geheim, daarna /products/data.
 * Geeft per symbool { net, stock } of null.
 */
export async function tme(symbols, { token, secret }, get = fetch) {
  const auth = await get('https://api.tme.eu/auth/token', {
    method: 'POST', headers: { authorization: 'Basic ' + Buffer.from(token + ':' + secret).toString('base64'), 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
    body: new URLSearchParams({ grant_type: 'client_credentials' }),
  }).then((r) => { if (!r.ok) throw new Error('TME gaf geen toegang (' + r.status + ')'); return r.json(); });
  const out = {};
  for (let i = 0; i < symbols.length; i += 50) {
    const part = symbols.slice(i, i + 50);
    // TME weigert velden die bij een sleutel niet horen ("extra fields"). Lukt het niet, dan probeert hij het met minder velden.
    let r, e = {};
    for (const drop of TME_DROP) {
      const all = [['country', 'NL'], ['currency', 'EUR'], ['scope[]', 'prices'], ['scope[]', 'stock'], ...part.flatMap((s) => [['symbols[]', s], ['amounts[]', '1']])];
      const q = new URLSearchParams(all.filter(([k]) => !drop.includes(k)));
      r = await get('https://api.tme.eu/products/data?' + q, { headers: { authorization: 'Bearer ' + auth.access_token, accept: 'application/json' } });
      if (r.ok) { if (drop.length) console.log('TME werkte zonder: ' + drop.join(', ')); break; }
      e = await r.json().catch(() => ({}));
      if (!(r.status === 400 && /extra fields/i.test(JSON.stringify(e)))) break;
    }
    if (!r.ok) throw new Error('TME gaf een fout (' + r.status + (e.message ? ': ' + e.message : '') + (e.error_data ? ' ' + JSON.stringify(e.error_data).slice(0, 300) : '') + ')');
    const list = (await r.json()).data?.elements ?? [];
    for (const s of part) {
      const p = list.find((x) => x.symbol === s);
      const price = smallestBreak(p?.prices?.elements, 'amount', 'price');
      out[s] = price === null ? null : { net: p.prices.type === 'GROSS' ? price / BTW : price, stock: p.stock_quantity ?? null };
    }
  }
  return out;
}

/** Zet de nieuwe prijzen in de catalogus. Geeft de regels voor het verslag terug. */
export function apply(catalog, shop, found, today) {
  const changed = [], checked = [], problems = [];
  for (const c of Object.values(catalog.onderdelen)) for (const a of c.aanbod) {
    if (a.winkel !== shop || !a.bestelnummer || !(a.bestelnummer in found)) continue;
    const f = found[a.bestelnummer];
    if (!f) { problems.push(c.naam + ' (' + a.bestelnummer + ') bij ' + shop + ': niet gevonden'); continue; }
    const price = withVat(f.net);
    if (a.prijs !== null && Math.abs(price - a.prijs) / a.prijs > MAX_SPRONG) { problems.push(c.naam + ' bij ' + shop + ': prijs zou van € ' + a.prijs.toFixed(2) + ' naar € ' + price.toFixed(2) + ' gaan. Niet overgenomen, kijk dit na.'); continue; }
    if (a.prijs !== price) changed.push(c.naam + ' bij ' + shop + ': € ' + (a.prijs ?? 0).toFixed(2) + ' wordt € ' + price.toFixed(2));
    else checked.push(c.naam + ' bij ' + shop + ': € ' + price.toFixed(2) + ' klopt');
    a.prijs = price;
    a.nagekeken = today;
    if (f.stock !== null) a.opVoorraad = f.stock > 0; else delete a.opVoorraad;
  }
  return { changed, checked, problems };
}

async function main() {
  const [file = 'src/content/catalogus.json', out = 'verslag.md'] = process.argv.slice(2);
  const catalog = JSON.parse(readFileSync(file, 'utf8'));
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' });
  const numbers = (shop) => [...new Set(Object.values(catalog.onderdelen).flatMap((c) => c.aanbod.filter((a) => a.winkel === shop && a.bestelnummer).map((a) => a.bestelnummer)))];
  const env = process.env, lines = ['# Prijsupdate via DigiKey en TME', ''], all = { changed: [], checked: [], problems: [] };
  const sources = [
    ['DigiKey', env.DIGIKEY_CLIENT_ID && env.DIGIKEY_CLIENT_SECRET, () => digikey(numbers('DigiKey'), { id: env.DIGIKEY_CLIENT_ID, secret: env.DIGIKEY_CLIENT_SECRET })],
    ['TME', env.TME_TOKEN && env.TME_SECRET, () => tme(numbers('TME'), { token: env.TME_TOKEN, secret: env.TME_SECRET })],
  ];
  for (const [shop, keys, run] of sources) {
    if (!keys) { lines.push('- ' + shop + ': geen sleutel, overgeslagen.'); continue; }
    try {
      const r = apply(catalog, shop, await run(), today);
      for (const k of Object.keys(all)) all[k].push(...r[k]);
      lines.push('- ' + shop + ': ' + (r.changed.length + r.checked.length) + ' prijzen opgehaald.');
    } catch (e) { all.problems.push(shop + ': ' + e.message); }
  }
  lines.push('', '**Veranderd:** ' + (all.changed.length ? '\n\n' + all.changed.map((l) => '- ' + l).join('\n') : 'niets'), '');
  if (all.problems.length) lines.push('**Nakijken:**', '', ...all.problems.map((l) => '- ' + l), '');
  if (all.checked.length) lines.push('**Klopt nog:**', '', ...all.checked.map((l) => '- ' + l), '');
  writeFileSync(file, JSON.stringify(catalog, null, 2) + '\n');
  if (all.changed.length) writeFileSync('wijzigingen/prijzen.txt', 'De prijzen van DigiKey en TME zijn bijgewerkt.\n');
  writeFileSync(out, lines.join('\n'));
  console.log(lines.join('\n'));
  process.exit(all.problems.length ? 2 : 0);
}

if (import.meta.url === 'file://' + process.argv[1]) await main();
