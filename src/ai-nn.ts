/**
 * De rekenkern van AI onder de motorkap: een klein neuraal netwerk dat vooruit rekent, terugrekent en leert.
 * Geen DOM en geen bibliotheek van buiten; draait ook in de tests. Alles met vaste startgetallen (seed),
 * zodat iedereen hetzelfde ziet.
 */

/** De bocht in een neuron (activatiefunctie). */
export type Act = 'sigmoid' | 'relu' | 'lineair';
export const sigmoid = (s: number): number => 1 / (1 + Math.exp(-s));
export const relu = (s: number): number => Math.max(0, s);
export const act = (a: Act, s: number): number => (a === 'sigmoid' ? sigmoid(s) : a === 'relu' ? relu(s) : s);
/** Hoe steil de bocht is bij som s (de afgeleide). */
export const dact = (a: Act, s: number): number => (a === 'sigmoid' ? sigmoid(s) * (1 - sigmoid(s)) : a === 'relu' ? (s > 0 ? 1 : 0) : 1);

/** Een vaste rij toevalsgetallen tussen 0 en 1 (mulberry32). */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Een laag maal een rij getallen: elke uitgang is rij · invoer (matrix maal vector). */
export const matVec = (W: number[][], x: number[]): number[] => W.map((row) => row.reduce((s, v, i) => s + v * x[i], 0));

/** w[l][j][i]: gewicht van neuron i in laag l naar neuron j in laag l + 1. b[l][j]: het extraatje (bias). */
export interface Net { sizes: number[]; acts: Act[]; w: number[][][]; b: number[][] }
export type Sample = { x: number[]; t: number[] };

export function makeNet(sizes: number[], acts: Act[], seed = 1): Net {
  const r = rng(seed);
  const w = sizes.slice(1).map((n, l) => Array.from({ length: n }, () => Array.from({ length: sizes[l] }, () => (r() * 2 - 1) / Math.sqrt(sizes[l]) * 1.5)));
  const b = sizes.slice(1).map((n) => Array.from({ length: n }, () => 0));
  return { sizes: [...sizes], acts: [...acts], w, b };
}
export const copyNet = (n: Net): Net => ({ sizes: [...n.sizes], acts: [...n.acts], w: n.w.map((l) => l.map((r) => [...r])), b: n.b.map((l) => [...l]) });
/** Het aantal gewichten en extraatjes (parameters). */
export const paramCount = (n: Net): number => n.w.reduce((s, l) => s + l.length * l[0].length, 0) + n.b.reduce((s, l) => s + l.length, 0);

/** Vooruit rekenen. s[l] zijn de sommen van laag l + 1, a[l] wat elke laag doorgeeft (a[0] is de invoer). */
export function forward(n: Net, x: number[]): { s: number[][]; a: number[][] } {
  const s: number[][] = [], a: number[][] = [x];
  n.w.forEach((W, l) => { const sum = matVec(W, a[l]).map((v, j) => v + n.b[l][j]); s.push(sum); a.push(sum.map((v) => act(n.acts[l], v))); });
  return { s, a };
}
export const predict = (n: Net, x: number[]): number[] => { const f = forward(n, x); return f.a[f.a.length - 1]; };
/** De fout van één voorbeeld: alle verschillen in het kwadraat, opgeteld. */
export const sampleLoss = (y: number[], t: number[]): number => y.reduce((s, v, i) => s + (v - t[i]) ** 2, 0);
/** De gemiddelde fout over alle voorbeelden (verliesfunctie). */
export const lossOf = (n: Net, data: Sample[]): number => data.reduce((s, d) => s + sampleLoss(predict(n, d.x), d.t), 0) / data.length;

/** Terugrekenen (backpropagation): hoe hard verandert de fout als je elk gewicht een heel klein beetje verandert? */
export function grads(n: Net, x: number[], t: number[]): { gw: number[][][]; gb: number[][] } {
  const { s, a } = forward(n, x), L = n.w.length;
  const gw = n.w.map((l) => l.map((r) => r.map(() => 0))), gb = n.b.map((l) => l.map(() => 0));
  let delta = a[L].map((y, j) => 2 * (y - t[j]) * dact(n.acts[L - 1], s[L - 1][j]));
  for (let l = L - 1; l >= 0; l--) {
    delta.forEach((d, j) => { gb[l][j] = d; a[l].forEach((v, i) => { gw[l][j][i] = d * v; }); });
    if (l > 0) delta = a[l].map((_, i) => n.w[l].reduce((sum, row, j) => sum + row[i] * delta[j], 0) * dact(n.acts[l - 1], s[l - 1][i]));
  }
  return { gw, gb };
}

/** Eén leerstap over alle voorbeelden: elk gewicht een stapje tegen de helling in (gradiëntafdaling). */
export function trainStep(n: Net, data: Sample[], lr: number): Net {
  const out = copyNet(n);
  for (const d of data) {
    const g = grads(n, d.x, d.t);
    g.gw.forEach((l, li) => l.forEach((r, j) => r.forEach((v, i) => { out.w[li][j][i] -= (lr * v) / data.length; })));
    g.gb.forEach((l, li) => l.forEach((v, j) => { out.b[li][j] -= (lr * v) / data.length; }));
  }
  return out;
}
export function train(n: Net, data: Sample[], lr: number, rounds: number): Net {
  let m = n;
  for (let k = 0; k < rounds; k++) m = trainStep(m, data, lr);
  return m;
}
