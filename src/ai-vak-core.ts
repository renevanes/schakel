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
