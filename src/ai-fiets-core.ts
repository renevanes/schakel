/**
 * Het fietstocht-model (Hoe AI werkt, hoofdstuk Maak zelf een model): een model met twee getallen dat voorspelt hoe lang
 * een fietstocht duurt. minuten = perKm × kilometers + vast. Hier staan alleen de rekenregels; de proefjes staan in ai-fiets.ts.
 * De ritten zijn verzonnen; wie wil, vult zijn eigen ritten in (store.aiRitten).
 */
export type Rit = readonly [km: number, min: number];
export interface Fietsmodel { perKm: number; vast: number }

/** De vijf ritten waarmee het model oefent. */
export const RITTEN: Rit[] = [[1, 6], [2, 10], [3, 13], [5, 22], [6, 25]];
/** Het begin van het eerste proefje: bij de rit van 3 kilometer liep de klok door. */
export const RITTEN_START: Rit[] = [[1, 6], [2, 10], [3, 45], [5, 22], [6, 25]];
export const MIN_RITTEN = 5, MAX_RITTEN = 12;

export const voorspel = (m: Fietsmodel, km: number): number => m.perKm * km + m.vast;
/** De fout: het gemiddelde van elk verschil keer zichzelf. */
export const foutVan = (m: Fietsmodel, d: readonly Rit[]): number => d.reduce((s, [km, min]) => s + (voorspel(m, km) - min) ** 2, 0) / d.length;
/** Hoeveel minuten het model er gemiddeld naast zit. */
export const ernaast = (m: Fietsmodel, d: readonly Rit[]): number => d.reduce((s, [km, min]) => s + Math.abs(voorspel(m, km) - min), 0) / d.length;

const midden = (d: readonly Rit[], i: 0 | 1): number => d.reduce((s, r) => s + r[i], 0) / d.length;
/** De twee getallen met de kleinst mogelijke fout, in één keer uitgerekend. */
export function besteModel(d: readonly Rit[]): Fietsmodel {
  const mk = midden(d, 0), mm = midden(d, 1), breed = d.reduce((s, [km]) => s + (km - mk) ** 2, 0);
  const perKm = breed ? d.reduce((s, [km, min]) => s + (km - mk) * (min - mm), 0) / breed : 0;
  return { perKm, vast: mm - perKm * mk };
}

/** Met de hand: de knoppen gaan in halve stapjes. */
export const KNOP_STAP = 0.5, PER_KM: Rit = [0, 20], VAST: Rit = [0, 30];
/** De kleinste fout die met de knoppen te halen is. */
export function besteMetKnoppen(d: readonly Rit[]): number {
  let best = Infinity;
  for (let a = PER_KM[0]; a <= PER_KM[1]; a += KNOP_STAP) for (let b = VAST[0]; b <= VAST[1]; b += KNOP_STAP) best = Math.min(best, foutVan({ perKm: a, vast: b }, d));
  return best;
}
export const goedGeraden = (m: Fietsmodel, d: readonly Rit[]): boolean => foutVan(m, d) <= besteMetKnoppen(d) * 1.5 + 0.5;

/** Eén leerstap: elk getal schuift tegen zijn helling in. */
export function leerstap(m: Fietsmodel, d: readonly Rit[], stap: number): Fietsmodel {
  let ga = 0, gb = 0;
  for (const [km, min] of d) { const e = voorspel(m, km) - min; ga += 2 * e * km / d.length; gb += 2 * e / d.length; }
  return { perKm: m.perKm - stap * ga, vast: m.vast - stap * gb };
}
/** Boven deze stapgrootte schiet het model door; die grens hangt af van hoe lang de ritten zijn. */
export function grensStap(d: readonly Rit[]): number {
  const n = d.length, xx = d.reduce((s, [km]) => s + km * km, 0) / n, x = midden(d, 0);
  return 2 / (xx + 1 + Math.sqrt((xx - 1) ** 2 + 4 * x * x));
}
/** Drie stapgroottes: klein, middel en te groot. Bij de ritten hierboven 0,01, 0,03 en 0,08. */
export const stapgroottes = (d: readonly Rit[]): number[] => [0.16, 0.48, 1.27].map((f) => Number((f * grensStap(d)).toPrecision(1)));
export const geleerd = (m: Fietsmodel, d: readonly Rit[]): boolean => foutVan(m, d) <= foutVan(besteModel(d), d) * 1.2 + 0.02;
export const doorgeschoten = (m: Fietsmodel, d: readonly Rit[]): boolean => !(foutVan(m, d) < 1e5);

const mediaan = (xs: number[]): number => { const s = [...xs].sort((a, b) => a - b), h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
/** Een rit die per kilometer veel langer of korter duurde dan de andere. */
export const vreemd = (r: Rit, d: readonly Rit[]): boolean => { if (d.length < 3) return false; const m = mediaan(d.map(([km, min]) => min / km)), x = r[1] / r[0]; return x > m * 2.5 || x < m / 2.5; };
/** Genoeg goede ritten om mee te oefenen. */
export const rittenKlaar = (d: readonly Rit[]): boolean => d.length >= MIN_RITTEN && new Set(d.map((r) => r[0])).size >= 3 && !d.some((r) => vreemd(r, d));
export const ritGoed = (km: number, min: number): boolean => km >= 0.1 && km <= 200 && min >= 1 && min <= 1000;

export const rittenTekst = (d: readonly Rit[]): string => d.map((r) => r.join(':')).join(',');
/** De bewaarde ritten, of null als er niets bruikbaars staat. */
export function rittenUit(s: string | undefined): Rit[] | null {
  if (!s) return null;
  const d = s.split(',').slice(0, MAX_RITTEN).map((x) => x.split(':').map(Number) as unknown as Rit);
  return d.every((r) => r.length === 2 && ritGoed(r[0], r[1])) && rittenKlaar(d) ? d : null;
}

/** De toets: ritten die het model nooit zag. Het model komt er goed uit als het hooguit 3 minuten mis zit. */
export const TOETS: { wat: readonly [string, string]; km: number; min: number; waarom: readonly [string, string] }[] = [
  { wat: ['4 km, een gewone dag', '4 km, an ordinary day'], km: 4, min: 18, waarom: ['Deze afstand ligt tussen de ritten waarmee het model oefende.', 'This distance lies between the rides the model practised with.'] },
  { wat: ['4 km, harde wind tegen', '4 km, a strong headwind'], km: 4, min: 27, waarom: ['Wind zit niet in het model. Het denkt dat het een gewone dag is.', 'Wind is not in the model. It thinks this is an ordinary day.'] },
  { wat: ['8 km, een gewone dag', '8 km, an ordinary day'], km: 8, min: 33, waarom: ['Iets verder dan de langste oefenrit, en de lijn klopt daar nog.', 'A little further than the longest practice ride, and the line still holds there.'] },
  { wat: ['100 km, een hele dag', '100 km, a whole day'], km: 100, min: 510, waarom: ['Op zo’n lange tocht word je moe en neem je pauze. Zulke ritten zag het model nooit.', 'On such a long trip you get tired and take breaks. The model never saw rides like that.'] },
  { wat: ['5 km, met een lekke band', '5 km, with a flat tyre'], km: 5, min: 55, waarom: ['Pech staat in geen enkele oefenrit, dus het model rekent er niet op.', 'Bad luck is in none of the practice rides, so the model does not expect it.'] },
];
export const TOETS_GRENS = 3;
export const toetsKlopt = (i: number): boolean => Math.abs(voorspel(besteModel(RITTEN), TOETS[i].km) - TOETS[i].min) <= TOETS_GRENS;
