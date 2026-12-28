import type { Leds, State } from './core.ts';
import type { Lesson } from './content/types.ts';
import { PROEVEN, type Proef } from './content/proberen.ts';

/** Rekenwerk achter de proeven in de fase Proberen, zonder scherm, zodat de tests het kunnen naspelen. */

export const proevenFor = (slug: string): Proef[] => PROEVEN[slug] ?? [];

/** Wanneer een proef gelukt is: de knoppen en lampjes uit klopt, of anders de laatste stand van zet. */
export function proefCheck(p: Proef): Proef['klopt'] {
  return p.klopt ?? (p.zet?.length ? { in: p.zet.at(-1) } : undefined);
}

/** Staan de knoppen in de laatste stand van zet? Een knop die niet genoemd wordt, hoort uit te staan. */
const sameInputs = (L: Lesson, want: State, st: State, exact: boolean): boolean =>
  exact ? L.inputs.every(i => i.kind === 'clock' || i.kind === 'fast' || !!st[i.id] === !!want[i.id]) : Object.entries(want).every(([k, v]) => !!st[k] === !!v);

export function proefDone(L: Lesson, p: Proef, st: State, leds: Leds): boolean {
  const check = proefCheck(p);
  if (!check) return false;
  const exact = !p.klopt;
  return (!check.in || sameInputs(L, check.in, st, exact)) && Object.entries(check.uit ?? {}).every(([k, v]) => !!leds[k] === !!v);
}

/** Een stand van zet als volledige stand: genoemde knoppen aan, de rest uit. De tikkers houden hun stand, behalve in de test. */
export function stepState(L: Lesson, step: State, st: State, keepClock = true): State {
  const out: State = {};
  for (const i of L.inputs) out[i.id] = (i.kind === 'clock' || i.kind === 'fast') && keepClock && !(i.id in step) ? !!st[i.id] : !!step[i.id];
  return out;
}

/** De knoppen die je voor deze proef nog moet omzetten: die lichten op. */
export function proefHints(L: Lesson, p: Proef, st: State): string[] {
  const want = p.zet?.at(-1);
  if (!want) return [];
  const check = proefCheck(p)?.in;
  return L.inputs.filter(i => i.kind === 'bit' && !!st[i.id] !== !!(check && i.id in check ? check[i.id] : want[i.id])).map(i => i.id)
    .concat(L.inputs.filter(i => i.kind === 'press' && !i.tap && !!st[i.id] !== !!want[i.id] && (!check || i.id in check || !p.klopt)).map(i => i.id));
}

/**
 * Lampjes die samen een getal vormen (waarden 1, 2, 4, 8 …) staan net als de vakjes met de grootste waarde links,
 * zodat je ze leest zoals je een getal schrijft. Andere lampjes blijven in hun volgorde ervoor.
 */
export function lampOrder<T extends { label?: string }>(list: T[]): T[] {
  const value = (p: T) => /^\d+$/.test(p.label ?? '') ? +p.label! : 0, power = (n: number) => n > 0 && (n & (n - 1)) === 0;
  const numeric = list.filter((p) => power(value(p)));
  if (numeric.length < 2 || list.some((p) => value(p) && !power(value(p)))) return list;
  return [...list.filter((p) => !numeric.includes(p)), ...numeric.sort((a, b) => value(b) - value(a))];
}
