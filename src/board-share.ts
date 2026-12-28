/**
 * Een schakeling van het vrije proefbord delen met een link. Alles zit in de link, er gaat niets naar een server.
 * De onderdelen worden ingepakt (deflate) als het toestel dat kan, anders gewoon als tekst.
 * Een link begint met z (ingepakt) of j (tekst).
 */
import type { Part } from './core.ts';

const b64 = (bytes: Uint8Array): string => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = (s: string): Uint8Array => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function through(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(stream));
  return new Uint8Array(await out.arrayBuffer());
}

export async function encodeBoard(parts: Part[]): Promise<string> {
  const raw = new TextEncoder().encode(JSON.stringify(parts));
  if (typeof CompressionStream === 'function') return 'z' + b64(await through(raw, new CompressionStream('deflate-raw')));
  return 'j' + b64(raw);
}

/** Leest een gedeelde schakeling terug. Een kapotte link geeft null. Of de onderdelen passen, kijkt het proefbord zelf na. */
export async function decodeBoard(code: string): Promise<Part[] | null> {
  try {
    const bytes = unb64(code.slice(1));
    const raw = code[0] === 'z' ? await through(bytes, new DecompressionStream('deflate-raw')) : code[0] === 'j' ? bytes : null;
    if (!raw) return null;
    const list = JSON.parse(new TextDecoder().decode(raw)) as unknown;
    if (!Array.isArray(list) || list.length > 600) return null;
    return list.filter((p): p is Part => !!p && typeof p === 'object' && typeof (p as Part).t === 'string' && (p as Part).t !== 'power');
  } catch { return null; }
}
