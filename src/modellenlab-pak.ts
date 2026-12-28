/** Modellen uit het Modellenlab in- en uitpakken, voor de opslag en voor een link. Een gedeeld model zit helemaal in de link. */
import { zuiverExtra, type Extra } from './modellenlab-basis.ts';
import { zuiverGetal, type Getal } from './modellenlab-core.ts';
import { zuiverNaam, type Naam } from './modellenlab-naam-core.ts';
import { zuiverPraat, type Praat } from './modellenlab-praat-core.ts';
import { zuiverSoort, type Soort } from './modellenlab-soort-core.ts';

export type LabProject = (Getal | Soort | Naam | Praat) & Extra;
/** Kijkt een model na dat uit een link of uit de opslag komt. */
export function zuiver(x: unknown): LabProject | null {
  const bank = (x as { bank?: unknown } | null)?.bank;
  const p = bank === 'getal' ? zuiverGetal(x) : bank === 'soort' ? zuiverSoort(x) : bank === 'naam' ? zuiverNaam(x) : bank === 'praat' ? zuiverPraat(x) : null;
  return p && { ...p, ...zuiverExtra(x) };
}
export function inpakken(p: LabProject): string {
  const tekst = JSON.stringify(p, (_, v: unknown) => (typeof v === 'number' ? Number(v.toPrecision(10)) : v));
  let bin = ''; for (const b of new TextEncoder().encode(tekst)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function uitpakken(code: string): LabProject | null {
  try { return zuiver(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))))); } catch { return null; }
}
