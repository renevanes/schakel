/**
 * Hoe AI werkt, vakroute (keuze Rene, 14 dec 2026): de rekenregels van de wiskunde onder AI, zonder scherm.
 * De teksten staan in content/ai-vak-lessen.ts, het scherm in ai-vak.ts.
 */

/** Inwendig product: elk paar vermenigvuldigen en alles optellen. */
export const dot = (a: number[], b: number[]): number => a.reduce((s, x, i) => s + x * b[i], 0);
/** Matrix keer vector: elke rij van de matrix is één neuron. */
export const matVec = (W: number[][], x: number[]): number[] => W.map((row) => dot(row, x));
export const relu = (v: number[]): number[] => v.map((x) => Math.max(0, x));
/** Aantal getallen in een laag van n ingangen naar m uitgangen: gewichten plus één drempel (bias) per uitgang. */
export const layerParams = (n: number, m: number): number => m * n + m;

/** De matrix van het proefje en het doel: na ReLU (5, 0). */
export const MATRIX_W = [[1, 0, 2], [0, 1, -1]];
export const MATRIX_START = [3, 1, 2];
export const matrixOk = (x: number[]): boolean => { const y = relu(matVec(MATRIX_W, x)); return y[0] === 5 && y[1] === 0; };

/** Het dal van het voorbeeld: verlies (w − 3)², met helling 2(w − 3). */
export const VALLEY_MIN = 3;
export const valleyLoss = (w: number): number => (w - VALLEY_MIN) ** 2;
export const valleySlope = (w: number): number => 2 * (w - VALLEY_MIN);
/** Eén leerstap bergafwaarts: w − leersnelheid × helling. */
export const descend = (w: number, rate: number): number => w - rate * valleySlope(w);
export const VALLEY_START = 5;
export const valleyOk = (w: number): boolean => Math.abs(w - VALLEY_MIN) < 0.1;
/** Kettingregel van het voorbeeld: y = 3w en verlies (y − 6)², dus helling 2(y − 6) × 3. */
export const chainSlope = (w: number): number => 2 * (3 * w - 6) * 3;

/** Softmax: scores naar kansen die samen 1 zijn. */
export function softmax(scores: number[]): number[] {
  const m = Math.max(...scores), e = scores.map((s) => Math.exp(s - m)), sum = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / sum);
}
/** Kruisentropie: −ln van de kans op het goede antwoord. */
export const crossEntropy = (p: number[], right: number): number => -Math.log(p[right]);
/** De helling van het verlies naar elke score: kans min 1 bij het goede antwoord, anders gewoon de kans. */
export const scoreSlopes = (p: number[], right: number): number[] => p.map((x, i) => x - (i === right ? 1 : 0));
/** Gemiddelde kwadratische fout. */
export const mse = (pred: number[], truth: number[]): number => pred.reduce((s, x, i) => s + (x - truth[i]) ** 2, 0) / pred.length;
export const LOSS_START = [2, 1, 0], LOSS_GOAL = 0.1;
export const lossOk = (scores: number[]): boolean => crossEntropy(softmax(scores), 0) < LOSS_GOAL;

/** Een netwerk van twee gewichten: h = ReLU(w1 × x), y = w2 × h, verlies (y − doel)². */
export interface Tiny { w1: number; w2: number }
export const TINY_X = 1, TINY_TARGET = 4, TINY_START: Tiny = { w1: 2, w2: 3 }, TINY_RATE = 0.05, TINY_GOAL = 0.01;
export function tinyPass(n: Tiny, x = TINY_X, target = TINY_TARGET) {
  const z = n.w1 * x, h = Math.max(0, z), y = n.w2 * h, loss = (y - target) ** 2;
  const dy = 2 * (y - target), dw2 = dy * h, dh = dy * n.w2, dz = z > 0 ? dh : 0, dw1 = dz * x;
  return { z, h, y, loss, dy, dw2, dh, dz, dw1 };
}
export const tinyStep = (n: Tiny, rate = TINY_RATE): Tiny => { const p = tinyPass(n); return { w1: n.w1 - rate * p.dw1, w2: n.w2 - rate * p.dw2 }; };

/** Een filter over een plaatje schuiven (zonder rand): elk vakje is de som van plaatje keer filter. */
export function convolve(img: number[][], k: number[][]): number[][] {
  const kh = k.length, kw = k[0].length, out: number[][] = [];
  for (let r = 0; r + kh <= img.length; r++) { const row: number[] = []; for (let c = 0; c + kw <= img[0].length; c++) { let s = 0; for (let i = 0; i < kh; i++) for (let j = 0; j < kw; j++) s += img[r + i][c + j] * k[i][j]; row.push(s + 0); } out.push(row); }
  return out;
}
/** Uitgangsgrootte van een filter: (n + 2 × rand − k) ÷ stap + 1. */
export const convSize = (n: number, k: number, pad = 0, stride = 1): number => Math.floor((n + 2 * pad - k) / stride) + 1;
export const convParams = (k: number, cin: number, cout: number): number => k * k * cin * cout + cout;
/** Het plaatje van het proefje: een staande streep in het midden. */
export const LINE_IMG = [0, 1, 2, 3, 4].map(() => [0, 0, 1, 0, 0]);
/** Doel: de middelste kolom van de uitgang 3, de zijkanten hooguit 0. */
export const kernelOk = (k: number[][]): boolean => convolve(LINE_IMG, k).every((row) => row[1] === 3 && row[0] <= 0 && row[2] <= 0);

/** Aandacht voor één woord: scores q · k ÷ √d, softmax, en het gewogen gemiddelde van de waarden. */
export const ATT_WORDS = [['de', 'the'], ['kat', 'cat'], ['sliep', 'slept']] as const;
export const ATT_K = [[0, 1], [2, 0], [1, 1]], ATT_V = [[0, 1], [4, 0], [2, 2]], ATT_Q = [1, 0];
export function attend(q: number[], K = ATT_K, V = ATT_V): { scores: number[]; weights: number[]; out: number[] } {
  const d = q.length, scores = K.map((k) => dot(q, k) / Math.sqrt(d)), weights = softmax(scores);
  return { scores, weights, out: V[0].map((_, j) => V.reduce((s, v, i) => s + weights[i] * v[j], 0)) };
}
export const ATT_GOAL = 0.8;
export const attOk = (q: number[]): boolean => attend(q).weights[1] > ATT_GOAL;
