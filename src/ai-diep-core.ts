/**
 * Hoe AI werkt, deep dive (keuze Rene, 18 dec 2026): de rekenregels achter de proefjes van de Technische delen 6 tot en met 10.
 * Alles is klein en precies na te rekenen; tests/ai-diep.test.ts rekent de voorbeelden uit de kaarten na.
 */

/* ---------- Deel 6: Leren beter laten gaan ---------- */

/** Een smal dal: in de ene richting heel vlak, in de andere heel steil. */
export const RAVINE_START: readonly [number, number] = [5, 1];
export const ravineLoss = (a: number, b: number): number => 0.1 * a * a + 10 * b * b;
const ravineSlope = (a: number, b: number): [number, number] => [0.2 * a, 20 * b];
export type Optim = 'gewoon' | 'momentum' | 'adam';
export const OPTIM_RATES = [0.01, 0.05, 0.3] as const;
export const OPTIM_STEPS = 60;
export const OPTIM_GOAL = 0.02;

/** De weg door het dal: elke stap een punt (a, b). Ontploft het, dan stopt de weg. */
export function optimPath(m: Optim, lr: number, steps = OPTIM_STEPS): [number, number][] {
  let [a, b] = RAVINE_START;
  let va = 0, vb = 0, ma = 0, mb = 0, sa = 0, sb = 0;
  const path: [number, number][] = [[a, b]];
  for (let t = 1; t <= steps; t++) {
    const [ga, gb] = ravineSlope(a, b);
    if (m === 'gewoon') { a -= lr * ga; b -= lr * gb; }
    else if (m === 'momentum') { va = 0.9 * va + ga; vb = 0.9 * vb + gb; a -= lr * va; b -= lr * vb; }
    else {
      ma = 0.9 * ma + 0.1 * ga; mb = 0.9 * mb + 0.1 * gb;
      sa = 0.999 * sa + 0.001 * ga * ga; sb = 0.999 * sb + 0.001 * gb * gb;
      const c1 = 1 - 0.9 ** t, c2 = 1 - 0.999 ** t;
      a -= (lr * ma / c1) / (Math.sqrt(sa / c2) + 1e-8);
      b -= (lr * mb / c1) / (Math.sqrt(sb / c2) + 1e-8);
    }
    path.push([a, b]);
    if (!Number.isFinite(a + b) || Math.abs(a) + Math.abs(b) > 1e6) break;
  }
  return path;
}
export const optimEnd = (m: Optim, lr: number): number => { const p = optimPath(m, lr); const [a, b] = p[p.length - 1]; return p.length <= OPTIM_STEPS ? Infinity : ravineLoss(a, b); };
export const optimOk = (m: Optim, lr: number): boolean => optimEnd(m, lr) < OPTIM_GOAL;

/** Kleine porties: hoeveel stappen per ronde en hoeveel ruis in elke stap. */
export const BATCH_DATA = 1200;
export const BATCH_SIZES = [1, 8, 32, 128, 1200] as const;
export const batchSteps = (b: number, n = BATCH_DATA): number => Math.ceil(n / b);
export const batchNoise = (b: number): number => 1 / Math.sqrt(b);
export const batchOk = (b: number): boolean => batchNoise(b) <= 0.2 && batchSteps(b) >= 20;

/** Een kromme door acht punten, met een strafje op grote gewichten (gewichtsverval). */
export const RIDGE_TRAIN_X = [-0.9, -0.65, -0.4, -0.15, 0.1, 0.35, 0.6, 0.85];
export const RIDGE_TRAIN_Y = [-0.1, -0.91, -0.66, -0.16, 0.1, 0.81, 0.56, 0.51];
export const RIDGE_VAL_X = [-0.8, -0.55, -0.3, -0.05, 0.2, 0.45, 0.7, 0.95];
export const RIDGE_VAL_Y = [-0.47, -0.79, -0.65, -0.13, 0.47, 0.79, 0.65, 0.13];
export const RIDGE_LAMBDAS = [0, 0.001, 0.01, 1] as const;
const DEG = 8;
const feat = (x: number): number[] => Array.from({ length: DEG }, (_, i) => x ** i);
function solve(A: number[][], y: number[]): number[] {
  const n = A.length, M = A.map((r, i) => [...r, y[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}
/** De gewichten van de kromme bij strafje λ (de drempel w₀ krijgt geen straf). */
export function ridgeFit(lambda: number): number[] {
  const X = RIDGE_TRAIN_X.map(feat);
  const A = Array.from({ length: DEG }, (_, i) => Array.from({ length: DEG }, (_, j) => X.reduce((s, r) => s + r[i] * r[j], 0) + (i === j && i > 0 ? lambda : 0)));
  const b = Array.from({ length: DEG }, (_, i) => X.reduce((s, r, k) => s + r[i] * RIDGE_TRAIN_Y[k], 0));
  return solve(A, b);
}
export const ridgePredict = (w: number[], x: number): number => feat(x).reduce((s, v, i) => s + v * w[i], 0);
const mseOf = (w: number[], xs: number[], ys: number[]): number => xs.reduce((s, x, i) => s + (ridgePredict(w, x) - ys[i]) ** 2, 0) / xs.length;
export const ridgeErrors = (lambda: number): { train: number; val: number; biggest: number } => {
  const w = ridgeFit(lambda);
  return { train: mseOf(w, RIDGE_TRAIN_X, RIDGE_TRAIN_Y), val: mseOf(w, RIDGE_VAL_X, RIDGE_VAL_Y), biggest: Math.max(...w.map(Math.abs)) };
};
export const ridgeBest = (): number => RIDGE_LAMBDAS.reduce((best, l) => (ridgeErrors(l).val < ridgeErrors(best).val ? l : best), RIDGE_LAMBDAS[0]);

/** Een signaal door twintig lagen van honderd neuronen: elke laag maakt de spreiding s × √100 keer zo groot. */
export const INIT_LAYERS = 20;
export const INIT_WIDTH = 100;
export const INIT_SCALES = [0.05, 0.1, 0.2] as const;
export const initSpread = (scale: number, norm: boolean, layers = INIT_LAYERS, n = INIT_WIDTH): number[] =>
  Array.from({ length: layers + 1 }, (_, l) => (norm ? 1 : (scale * Math.sqrt(n)) ** l));
export const initOk = (scale: number, norm: boolean): boolean => { const s = initSpread(scale, norm).at(-1)!; return s >= 0.5 && s <= 2; };

/** Instellingen zoeken: de score hangt vooral af van het leertempo, weinig van het weglaten (dropout). */
export const searchScore = (logLr: number, drop: number): number => 0.95 - 0.5 * (logLr + 2.55) ** 2 - 0.2 * (drop - 0.2) ** 2;
export type Search = 'rooster' | 'willekeurig';
export const SEARCH_POINTS: Record<Search, [number, number][]> = {
  rooster: [-4, -3, -2].flatMap((l) => [0, 0.25, 0.5].map((d) => [l, d] as [number, number])),
  willekeurig: [[-3.7, 0.31], [-2.5, 0.12], [-1.4, 0.44], [-3.2, 0.05], [-2.1, 0.38], [-1.8, 0.2], [-3.9, 0.47], [-2.75, 0.27], [-1.2, 0.09]],
};
export const SEARCH_GOAL = 0.9;
export const searchBest = (s: Search): number => Math.max(...SEARCH_POINTS[s].map(([l, d]) => searchScore(l, d)));
export const searchOk = (s: Search): boolean => searchBest(s) >= SEARCH_GOAL;
