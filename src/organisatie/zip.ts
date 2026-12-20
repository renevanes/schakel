/**
 * Een zip maken en lezen in de browser, zonder bibliotheek: voor Opslaan en Open in de lesmaker.
 * Maken bewaart de bestanden zonder ze in te pakken (tekst is klein). Lezen kan ook ingepakte bestanden (deflate),
 * via DecompressionStream van de browser. Geen DOM.
 */
export interface ZipBestand { naam: string; data: Uint8Array }

const TABEL = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
export function crc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of data) c = TABEL[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** Een zip met deze bestanden. De datum staat vast, zodat dezelfde inhoud steeds dezelfde zip geeft. */
export function maakZip(bestanden: readonly ZipBestand[]): Uint8Array {
  const enc = new TextEncoder(), delen: Uint8Array[] = [], centraal: Uint8Array[] = [];
  let plek = 0;
  const datum = ((2026 - 1980) << 9) | (1 << 5) | 1;
  for (const b of bestanden) {
    const naam = enc.encode(b.naam), crc = crc32(b.data);
    const kop = new DataView(new ArrayBuffer(30));
    kop.setUint32(0, 0x04034b50, true); kop.setUint16(4, 20, true); kop.setUint16(6, 0x0800, true); kop.setUint16(8, 0, true);
    kop.setUint16(12, datum, true); kop.setUint32(14, crc, true); kop.setUint32(18, b.data.length, true); kop.setUint32(22, b.data.length, true); kop.setUint16(26, naam.length, true);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
    c.setUint16(14, datum, true); c.setUint32(16, crc, true); c.setUint32(20, b.data.length, true); c.setUint32(24, b.data.length, true); c.setUint16(28, naam.length, true); c.setUint32(42, plek, true);
    delen.push(new Uint8Array(kop.buffer), naam, b.data);
    centraal.push(new Uint8Array(c.buffer), naam);
    plek += 30 + naam.length + b.data.length;
  }
  const grootte = centraal.reduce((s, x) => s + x.length, 0);
  const eind = new DataView(new ArrayBuffer(22));
  eind.setUint32(0, 0x06054b50, true); eind.setUint16(8, bestanden.length, true); eind.setUint16(10, bestanden.length, true); eind.setUint32(12, grootte, true); eind.setUint32(16, plek, true);
  const alles = [...delen, ...centraal, new Uint8Array(eind.buffer)], uit = new Uint8Array(alles.reduce((s, x) => s + x.length, 0));
  let i = 0;
  for (const x of alles) { uit.set(x, i); i += x.length; }
  return uit;
}

async function uitpakken(data: Uint8Array): Promise<Uint8Array> {
  const stroom = new Blob([data as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Uint8Array(await new Response(stroom).arrayBuffer());
}

/** De bestanden in een zip. Mappen en bestanden die niet ingepakt of met deflate zijn, slaat hij over. */
export async function leesZip(buf: Uint8Array): Promise<ZipBestand[]> {
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength), dec = new TextDecoder();
  let eind = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) if (v.getUint32(i, true) === 0x06054b50) { eind = i; break; }
  if (eind < 0) throw new Error('Geen zip');
  const aantal = v.getUint16(eind + 10, true);
  let p = v.getUint32(eind + 16, true);
  const uit: ZipBestand[] = [];
  for (let n = 0; n < aantal && v.getUint32(p, true) === 0x02014b50; n++) {
    const methode = v.getUint16(p + 10, true), ingepakt = v.getUint32(p + 20, true), lNaam = v.getUint16(p + 28, true), lExtra = v.getUint16(p + 30, true), lNoot = v.getUint16(p + 32, true), lokaal = v.getUint32(p + 42, true);
    const naam = dec.decode(buf.subarray(p + 46, p + 46 + lNaam));
    p += 46 + lNaam + lExtra + lNoot;
    if (naam.endsWith('/') || (methode !== 0 && methode !== 8)) continue;
    const start = lokaal + 30 + v.getUint16(lokaal + 26, true) + v.getUint16(lokaal + 28, true), ruw = buf.subarray(start, start + ingepakt);
    uit.push({ naam, data: methode === 8 ? await uitpakken(ruw) : ruw.slice() });
  }
  return uit;
}
