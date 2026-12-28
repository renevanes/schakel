/**
 * De rekenregels achter De bouw van een netwerk en De juiste grootte vinden (AI van binnen, deel 17-20 en 17-21).
 * Alles met vaste startgetallen, zodat iedereen hetzelfde ziet en de tests de getallen uit de lessen kunnen narekenen.
 */
import { plantGoed, plantNet, plantStap } from './ai-groei-core.ts';
import { copyNet, makeNet, predict, rng, trainStep, type Net, type Sample } from './ai-nn.ts';

/** De parameters per laag van een netwerk waarin alles met alles verbonden is: gewichten en drempels. */
export const perLaag = (lagen: readonly number[]): { gewichten: number; drempels: number }[] => lagen.slice(1).map((n, i) => ({ gewichten: n * lagen[i], drempels: n }));
export const telParameters = (lagen: readonly number[]): number => perLaag(lagen).reduce((s, l) => s + l.gewichten + l.drempels, 0);

/** Een taalmodel (transformer): vier keer breedte × breedte voor de aandacht en acht keer voor het voedingsblok, per laag. */
export const taalmodelGetallen = (lagen: number, breedte: number, woorden = 50257): { lagen: number; woorden: number; samen: number } => {
  const l = lagen * 12 * breedte * breedte, w = woorden * breedte;
  return { lagen: l, woorden: w, samen: l + w };
};

const deel = (net: Net, d: readonly Sample[]): number => d.filter((s) => (predict(net, s.x)[0] >= 0.5 ? 1 : 0) === s.t[0]).length / d.length;
export const deelGoed = deel;

/** Een schaakbord van vier keer vier velden: de kleur wisselt in beide richtingen. */
export const bordKleur = (x: number, y: number): number => (Math.sin(x * 4.5) * Math.sin(y * 4.5) > 0 ? 1 : 0);
const bord = (zaad: number, n: number): Sample[] => { const r = rng(zaad); return Array.from({ length: n }, () => { const x = r() * 2 - 1, y = r() * 2 - 1; return { x: [x, y], t: [bordKleur(x, y)] }; }); };
export const BORD_OEFEN = bord(1, 120), BORD_TOETS = bord(77, 300);
export const VORMEN: readonly (readonly number[])[] = [[16], [6, 6], [5, 5, 5]];
export const BORD_STAPPEN = 4000;
export const bordNet = (vorm: readonly number[], zaad = 1): Net => makeNet([2, ...vorm, 1], [...vorm.map(() => 'relu' as const), 'sigmoid'], zaad);
export const bordStap = (n: Net, data: Sample[] = BORD_OEFEN): Net => trainStep(n, data, 0.6);
export const bordData = bord;

/** Een kring met ruis: binnen de kring ja, buiten nee, en bij de oefenvoorbeelden staat er bij ongeveer één op de acht het verkeerde antwoord. */
export const kringGoed = (x: number, y: number): number => (Math.hypot(x, y) < 0.62 ? 1 : 0);
export const kring = (zaad: number, n: number, ruis: number): Sample[] => {
  const r = rng(zaad), uit: Sample[] = [], tel = [0, 0];
  while (uit.length < n) {
    const x = r() * 2 - 1, y = r() * 2 - 1; let g = kringGoed(x, y);
    if (tel[g] >= n / 2) continue;
    tel[g]++; if (r() < ruis) g = 1 - g;
    uit.push({ x: [x, y], t: [g] });
  }
  return uit;
};
export const KRING_TOETS = kring(999, 300, 0), KRING_MATEN = [1, 2, 3, 5, 12] as const, KRING_AANTAL = [30, 90] as const, KRING_STAPPEN = 1500;
export const kringNet = (h: number, zaad = 1): Net => makeNet([2, h, 1], ['sigmoid', 'sigmoid'], zaad);
export const kringStap = (n: Net, d: Sample[]): Net => trainStep(n, d, 8);

/** Zet een neuron bij in de verborgen laag. Zijn gewicht naar de uitgang begint op 0, dus het netwerk antwoordt eerst precies hetzelfde. */
export function neuronErbij(net: Net, zaad = 51): Net {
  const n = copyNet(net), r = rng(zaad + n.sizes[1]);
  n.w[0].push([r() * 4 - 2, r() * 4 - 2]); n.b[0].push(r() * 2 - 1); n.w[1][0].push(0); n.sizes[1]++;
  return n;
}

export type Masker = boolean[][][];
/** Welke gewichten blijven als je de kleinste weghaalt; deel is het stuk dat weg mag (0 tot 1). */
export function snoeiMasker(net: Net, weg: number): Masker {
  const alle = net.w.flat(2).map(Math.abs).sort((a, b) => a - b), grens = alle[Math.floor(weg * alle.length) - 1] ?? -1;
  return net.w.map((l) => l.map((rij) => rij.map((v) => Math.abs(v) > grens)));
}
export const snoei = (net: Net, m: Masker): Net => ({ ...copyNet(net), w: net.w.map((l, a) => l.map((rij, b) => rij.map((v, c) => (m[a][b][c] ? v : 0)))) });
/** Verder trainen terwijl de weggehaalde gewichten op 0 blijven. */
export const snoeiStap = (net: Net, m: Masker): Net => snoei(plantStap(net), m);
export const gewichten = (net: Net): number => net.w.flat(2).length;
export { plantGoed, plantNet, plantStap };

/** Hoeveel stukjes tekst je model kan lezen bij een vast rekenbudget: 6 berekeningen per gewicht per stukje. */
export const BUDGET = 1.2e22;
export const tekstBij = (gew: number): number => BUDGET / (6 * gew);
