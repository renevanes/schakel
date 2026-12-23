/** Wat het 3D-netwerk (net3d.ts) laat zien, en waar elke bol staat. Zonder scherm, zodat de tests het kunnen nakijken. */
export interface Bol3 { /** Hoeveel hij doorgeeft, van 0 tot 1. */ aan: number; min?: boolean; /** Het vaste getal 1 van de extraatjes (bias). */ vast?: boolean; /** Sleutel van een neuron dat je kunt kiezen. */ kies?: string; nu?: boolean; tekst?: string; naam?: string }
export interface Lijn3 { laag: number; van: number; naar: number; v: number; /** Van 0 tot 1. */ dik: number; nu?: boolean; tekst?: string }
export interface Beeld3 { lagen: { kop: string; sub: string; bollen: Bol3[]; /** Een tekening: het raster blijft dan rechtop leesbaar. */ vlak?: boolean }[]; lijnen: Lijn3[]; /** Veel bollen: dan kleiner, en gekleurd naar plus en min. */ klein?: boolean }
/** Zoveel stippen lopen er hooguit tegelijk door het netwerk. */
export const MAX_STIP = 160;

/**
 * Een paar neuronen staan in een kring, veel neuronen in een raster en bollen met een naam op een rij. Een vast getal staat ernaast.
 * Liggend gaat het netwerk van links naar rechts; staand, voor een smal scherm, van boven naar beneden.
 */
export function plaatsen(b: Beeld3, staand = false): { punten: [number, number, number][][]; koppen: [number, number, number][] } {
  const stap = b.klein ? (staand ? 4.6 : 6) : staand ? (b.lagen.some((l) => l.vlak) ? 6.5 : 4) : 5.4;
  /* Eerst elke laag in zijn eigen vlak: a dwars op de looprichting, z de diepte in. */
  const vlakken = b.lagen.map(({ bollen, vlak }) => {
    const los = bollen.filter((q) => !q.vast).length, naam = bollen.some((q) => q.naam), rij = Math.ceil(Math.sqrt(los)), straal = Math.max(1.9, (los * 1.5) / (2 * Math.PI)), tussen = staand ? (los > 3 ? 1.9 : 3) : 2.3;
    const uit = bollen.slice(0, los).map((_, i): [number, number] => {
      if (los === 1) return [0, 0];
      if (naam) return [(i - (los - 1) / 2) * tussen, 0];
      if (los > 9 && vlak && staand) return [((i % rij) - (rij - 1) / 2) * 1.25, (Math.floor(i / rij) - (rij - 1) / 2) * 1.25];
      if (los > 9) return [(Math.floor(i / rij) - (Math.ceil(los / rij) - 1) / 2) * 1.25, ((i % rij) - (rij - 1) / 2) * 1.25];
      const h = Math.PI / (los === 2 ? 4 : 2 * los) + (i / los) * 2 * Math.PI; return [-Math.cos(h) * straal, Math.sin(h) * straal];
    });
    const rand = Math.max(...uit.map((p) => p[0])) + (naam ? (staand ? 2.4 : 2.3) : 1.7), schuif = los < bollen.length ? 0.9 : 0;
    return [...uit, ...bollen.slice(los).map((): [number, number] => [rand, 0])].map(([a, z]): [number, number] => [a - schuif, z]);
  });
  const langs = (l: number): number => (l - (b.lagen.length - 1) / 2) * stap, plek = (l: number, a: number, z: number): [number, number, number] => (staand ? [a, -langs(l), z] : [langs(l), -a, z]);
  return {
    punten: vlakken.map((v, l) => v.map(([a, z]) => plek(l, a, z))), koppen: vlakken.map((v, l) => plek(l, Math.min(...v.map((p) => p[0])) - (staand ? 3.2 : 1.7), 0)),
  };
}
