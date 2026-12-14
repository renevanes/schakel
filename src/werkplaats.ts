/**
 * Mijn werkplaats: een vitrine met wat je echt gebouwd hebt, je stempels en je eigen schakelingen.
 * Bij een echt gebouwde les kun je een foto zetten. Foto's blijven op dit toestel (IndexedDB) en gaan nooit mee in een link.
 * Delen gaat zonder server: de link bevat alleen welke lessen je bouwde en je stempels.
 */
import type { Content } from './content/types';
import { PATHS, pathItems, pathProgress, type PathItem, type ProgressStore } from './paths';
import { pathStamps, STAMP_ICONS, STAMP_NAMES } from './stempels';
import { t } from './i18n';
import { icon as btnIcon } from './icons';

export interface Showcase { built: string[]; done: number; stamps: number[] }

const b64 = (s: string): string => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = (s: string): string => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));

/** Alle lessen uit alle paden, op slug. */
export function allItems(c: Content): Map<string, { item: PathItem; path: string }> {
  const m = new Map<string, { item: PathItem; path: string }>();
  for (const p of PATHS) for (const item of pathItems(c, p)) m.set(item.slug, { item, path: p.key });
  return m;
}

export function showcase(c: Content, s: ProgressStore): Showcase {
  const items = allItems(c);
  return {
    built: (s.builder?.builds ?? []).filter((x) => items.has(x)),
    done: PATHS.reduce((n, p) => n + pathProgress(c, s, p).done, 0),
    stamps: PATHS.map((p) => pathStamps(c, s, p).stamps),
  };
}

export const encodeShowcase = (x: Showcase): string => b64(JSON.stringify({ b: x.built, d: x.done, r: x.stamps }));

/** Leest een gedeelde werkplaats. Onbekende lessen vallen weg; een kapotte code geeft null. */
export function decodeShowcase(code: string, c: Content): Showcase | null {
  try {
    const raw = JSON.parse(unb64(code)) as { b?: unknown; d?: unknown; r?: unknown };
    const items = allItems(c);
    if (!Array.isArray(raw.b) || !Array.isArray(raw.r)) return null;
    return {
      built: raw.b.filter((x): x is string => typeof x === 'string' && items.has(x)).slice(0, 200),
      done: Number.isInteger(raw.d) ? Math.max(0, Math.min(999, raw.d as number)) : 0,
      stamps: PATHS.map((_, i) => { const r = (raw.r as unknown[])[i]; return Number.isInteger(r) ? Math.max(0, Math.min(3, r as number)) : 0; }),
    };
  } catch { return null; }
}

/** De stempels als rij, voor de vitrine. */
export function stampRow(stamps: number[], c: Content): string {
  return '<ul class="stamp-list">' + PATHS.map((p, i) => [p, stamps[i] ?? 0] as const).filter(([p]) => pathItems(c, p).length).map(([p, r]) =>
    '<li class="pad-' + p.key + '"><span class="stamp-row" aria-hidden="true">' + [1, 2, 3].map((k) => '<i class="' + (r >= k ? 'on' : '') + '">' + btnIcon(STAMP_ICONS[k]) + '</i>').join('') + '</span><span><b>' + p.title + '</b> · ' + STAMP_NAMES()[r] + '</span></li>').join('') + '</ul>';
}

/* ---------- Foto's op dit toestel ---------- */
const DB = 'schakel-fotos', STORE = 'fotos';
function db(): Promise<IDBDatabase> {
  return new Promise((ok, fail) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => ok(req.result);
    req.onerror = () => fail(req.error);
  });
}
export async function photo(key: string): Promise<Blob | undefined> {
  try {
    const d = await db();
    return await new Promise((ok) => { const r = d.transaction(STORE).objectStore(STORE).get(key); r.onsuccess = () => ok(r.result as Blob | undefined); r.onerror = () => ok(undefined); });
  } catch { return undefined; }
}
export async function setPhoto(key: string, blob: Blob | null): Promise<boolean> {
  try {
    const d = await db();
    return await new Promise((ok) => {
      const tx = d.transaction(STORE, 'readwrite'), os = tx.objectStore(STORE);
      if (blob) os.put(blob, key); else os.delete(key);
      tx.oncomplete = () => ok(true); tx.onerror = () => ok(false);
    });
  } catch { return false; }
}
/** Wis alleen de gekozen foto's in één transactie; laat gedeelde of andere profielen met rust. */
export async function removePhotos(matches: (key: IDBValidKey) => boolean): Promise<boolean> {
  try {
    const d = await db();
    try {
      return await new Promise((ok) => {
        const tx = d.transaction(STORE, 'readwrite');
        const read = tx.objectStore(STORE).openCursor();
        read.onsuccess = () => {
          const cursor = read.result;
          if (!cursor) return;
          if (matches(cursor.primaryKey)) cursor.delete();
          cursor.continue();
        };
        tx.oncomplete = () => ok(true);
        tx.onabort = () => ok(false);
      });
    } finally { d.close(); }
  } catch { return false; }
}
/** Maakt een foto kleiner (hooguit 900 pixels breed of hoog), zodat hij weinig ruimte inneemt. */
export async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 900 / Math.max(bmp.width, bmp.height)), w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, w, h);
  return await new Promise((ok, fail) => canvas.toBlob((b) => (b ? ok(b) : fail(new Error(t('De foto lukt niet.')))), 'image/jpeg', 0.82));
}
