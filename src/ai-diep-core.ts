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

/* ---------- Deel 7: Een taalmodel van binnen ---------- */

/** Stukjes maken: de vaakste buren telkens samenvoegen (byte-pair encoding). */
export const BPE_CORPUS: readonly [string, number][] = [['laag', 5], ['lagen', 6], ['lager', 2], ['langer', 3], ['lang', 4]];
export type BpeWords = [string[], number][];
export const bpeStart = (): BpeWords => BPE_CORPUS.map(([w, c]) => [[...w], c]);
export const bpeTotal = (ws: BpeWords): number => ws.reduce((s, [t, c]) => s + t.length * c, 0);
export function bpePairs(ws: BpeWords): [string, string, number][] {
  const m = new Map<string, number>();
  for (const [t, c] of ws) for (let i = 0; i < t.length - 1; i++) { const k = t[i] + '|' + t[i + 1]; m.set(k, (m.get(k) ?? 0) + c); }
  return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([k, c]) => { const [a, b] = k.split('|'); return [a, b, c]; });
}
export function bpeMerge(ws: BpeWords): BpeWords {
  const top = bpePairs(ws)[0];
  if (!top) return ws;
  const [a, b] = top;
  return ws.map(([t, c]) => {
    const o: string[] = [];
    for (let i = 0; i < t.length; i++) if (i < t.length - 1 && t[i] === a && t[i + 1] === b) { o.push(a + b); i++; } else o.push(t[i]);
    return [o, c];
  });
}
export const BPE_GOAL = 50;

/** Positie door draaien: q en k draaien per plek met hoek θ; hun score hangt alleen af van de afstand. */
export const ROPE_Q: readonly [number, number] = [2, 1];
export const ROPE_K: readonly [number, number] = [1, 2];
export const ROPE_ANGLE = Math.PI / 6;
const rot = ([x, y]: readonly [number, number], a: number): [number, number] => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
export const ropeScore = (m: number, n: number): number => { const q = rot(ROPE_Q, m * ROPE_ANGLE), k = rot(ROPE_K, n * ROPE_ANGLE); return q[0] * k[0] + q[1] * k[1]; };

/** Het masker: woord i mag kijken naar woord j als j ≤ i. */
export const MASK_N = 5;
export const maskOk = (cells: boolean[][]): boolean => cells.every((row, i) => row.every((on, j) => on === (j <= i)));
export const maskAllowed = (n: number): number => (n * (n + 1)) / 2;

/** Een mengsel van experts: een gedeeld deel van 6 miljard en experts van 2 miljard getallen. */
export const MOE_SHARED = 6;
export const MOE_EXPERT = 2;
export const MOE_COUNTS = [8, 16, 32] as const;
export const MOE_ACTIVE = [1, 2, 4] as const;
export const moeTotal = (e: number): number => MOE_SHARED + e * MOE_EXPERT;
export const moeActive = (k: number): number => MOE_SHARED + k * MOE_EXPERT;
export const moeOk = (e: number, k: number): boolean => moeTotal(e) >= 40 && moeActive(k) <= 12;

/** Hoe goed voorspelt een model? De kans op het echte volgende woord, voor drie modellen. */
export const PPL_WORDS: readonly [string, string][] = [['kat', 'cat'], ['zit', 'sits'], ['op', 'on'], ['de', 'the'], ['mat', 'mat']];
export const PPL_MODELS: Record<'A' | 'B' | 'C', number[]> = { A: [0.4, 0.5, 0.6, 0.7, 0.5], B: [0.9, 0.9, 0.9, 0.9, 0.02], C: [0.2, 0.3, 0.4, 0.5, 0.3] };
export const wordLoss = (p: number): number => -Math.log(p);
export const avgLoss = (ps: number[]): number => ps.reduce((s, p) => s + wordLoss(p), 0) / ps.length;
export const perplexity = (ps: number[]): number => Math.exp(avgLoss(ps));
export const pplBest = (): 'A' | 'B' | 'C' => (['A', 'B', 'C'] as const).reduce((b, m) => (perplexity(PPL_MODELS[m]) < perplexity(PPL_MODELS[b]) ? m : b), 'A');

/** Kiezen uit de kansen: gretig, de beste k of de kleinste groep met samen minstens p. */
export const PICK_SURE = [0.85, 0.07, 0.03, 0.02, 0.01, 0.01, 0.005, 0.005];
export const PICK_OPEN = [0.2, 0.18, 0.16, 0.14, 0.12, 0.11, 0.05, 0.04];
export type Pick = 'gretig' | 'topk' | 'topp';
export function pickKeep(ps: number[], how: Pick, k = 3, p = 0.9): number {
  if (how === 'gretig') return 1;
  if (how === 'topk') return Math.min(k, ps.length);
  let sum = 0;
  for (let i = 0; i < ps.length; i++) { sum += ps[i]; if (sum >= p - 1e-9) return i + 1; }
  return ps.length;
}
export const pickRenorm = (ps: number[], keep: number): number[] => { const s = ps.slice(0, keep).reduce((a, b) => a + b, 0); return ps.slice(0, keep).map((x) => x / s); };
export const pickOk = (how: Pick): boolean => pickKeep(PICK_SURE, how) === 2 && pickKeep(PICK_OPEN, how) === 6;

/* ---------- Deel 8: Leren door te spelen ---------- */

/** Een gang van vijf vakjes: vlakbij een kleine schat (2, na 1 stap), ver weg een grote (10, na 4 stappen). */
export const GAMMAS = [0.3, 0.5, 0.7, 0.9] as const;
export const nearValue = (): number => 2;
export const farValue = (g: number): number => 10 * g ** 3;
/** De waarde van elk vakje op de weg naar de grote schat: 10, 10γ, 10γ², 10γ³. */
export const pathValues = (g: number): number[] => [3, 2, 1, 0].map((k) => 10 * g ** k);
export const gammaOk = (g: number): boolean => farValue(g) > nearValue() && GAMMAS.filter((x) => farValue(x) > nearValue())[0] === g;

/** Drie gokkasten met echte winkansen 0,3, 0,5 en 0,7; 200 beurten, met een vast zaadje. */
export const BANDIT_P = [0.3, 0.5, 0.7];
export const BANDIT_EPS = [0, 0.1, 0.5, 1] as const;
export const BANDIT_TURNS = 200;
function rng(seed: number): () => number { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
export function bandit(eps: number, seed = 11): { total: number; pulls: number[]; est: number[] } {
  const r = rng(seed), Q = [0, 0, 0], N = [0, 0, 0];
  let total = 0;
  for (let t = 0; t < BANDIT_TURNS; t++) {
    const a = r() < eps ? Math.floor(r() * 3) : Q.indexOf(Math.max(...Q));
    const win = r() < BANDIT_P[a] ? 1 : 0;
    total += win; N[a]++; Q[a] += (win - Q[a]) / N[a];
  }
  return { total, pulls: N, est: Q };
}
export const banditBest = (): number => BANDIT_EPS.reduce((b, e) => (bandit(e).total > bandit(b).total ? e : b), BANDIT_EPS[0]);

/** Vier pogingen met hun beloning; het voordeel is beloning min de vergelijkingswaarde. */
export const PG_REWARDS = [10, 12, 9, 13];
export const pgAdvantages = (b: number): number[] => PG_REWARDS.map((r) => r - b);
export const pgMean = (): number => PG_REWARDS.reduce((a, b) => a + b, 0) / PG_REWARDS.length;
export const pgOk = (b: number): boolean => b === pgMean();

/** Een kleine spelboom: drie zetten, elk met twee antwoorden van de tegenstander. */
export const TREE: { move: string; quick: number; replies: number[] }[] = [
  { move: 'A', quick: 3, replies: [-5, 3] },
  { move: 'B', quick: 0, replies: [2, 4] },
  { move: 'C', quick: 1, replies: [-1, 6] },
];
export const treeValue = (i: number, depth: 1 | 2): number => (depth === 1 ? TREE[i].quick : Math.min(...TREE[i].replies));
export const treeChoice = (depth: 1 | 2): number => { const v = TREE.map((_, i) => treeValue(i, depth)); return v.indexOf(Math.max(...v)); };
export const treePositions = (depth: 1 | 2): number => (depth === 1 ? TREE.length : TREE.length + TREE.reduce((s, x) => s + x.replies.length, 0));

/** Een schoonmaakrobot met drie soorten beloning: wat hij leert en hoe schoon de kamer echt wordt. */
export type Reward = 'zien' | 'stuks' | 'schoon';
export const REWARDS: Record<Reward, { score: number; clean: number }> = {
  zien: { score: 100, clean: 0 },
  stuks: { score: 240, clean: 40 },
  schoon: { score: 80, clean: 100 },
};
export const rewardOk = (r: Reward): boolean => REWARDS[r].clean === 100;

/* ---------- Deel 9: Beeld en geluid maken ---------- */

/** Hoeveel van het plaatje over is na stap t van 1000 (cosinusschema): ᾱ = cos²(π/2 × t ÷ 1000). */
export const NOISE_T = 1000;
export const alphaBar = (t: number): number => Math.cos((Math.PI / 2) * (t / NOISE_T)) ** 2;
/** Signaal-ruisverhouding: hoeveel sterker het plaatje is dan de ruis. */
export const snr = (t: number): number => { const a = alphaBar(t); return a / Math.max(1e-12, 1 - a); };
export const noiseOk = (t: number): boolean => snr(t) >= 0.8 && snr(t) <= 1.25;
/** Een pixel na t stappen: √ᾱ × beeld + √(1 − ᾱ) × ruis. */
export const noisyPixel = (x0: number, eps: number, t: number): number => Math.sqrt(alphaBar(t)) * x0 + Math.sqrt(1 - alphaBar(t)) * eps;
/** Terugrekenen als je de ruis kent: beeld = (pixel − √(1 − ᾱ) × ruis) ÷ √ᾱ. */
export const cleanPixel = (xt: number, eps: number, t: number): number => (xt - Math.sqrt(1 - alphaBar(t)) * eps) / Math.sqrt(alphaBar(t));

/** Sturen met tekst: de ruisschatting zonder en met tekst, en de sterkte w. */
export const GUIDE_W = [0, 1, 7.5, 20] as const;
export const GUIDE_FREE: [number, number] = [1, 0];
export const GUIDE_TEXT: [number, number] = [1, 0.4];
export const guided = (w: number): [number, number] => [GUIDE_FREE[0] + w * (GUIDE_TEXT[0] - GUIDE_FREE[0]), GUIDE_FREE[1] + w * (GUIDE_TEXT[1] - GUIDE_FREE[1])];
export const guideOk = (w: number): boolean => w >= 3 && w <= 12;

/** Beeld en tekst koppelen: drie plaatjes en drie zinnen als richtingen; de score is de cosinus. */
export const CLIP_IMG: number[][] = [[0.9, 0.3, 0.1], [0.1, 0.9, 0.3], [0.2, 0.2, 0.95]];
export const CLIP_TXT: number[][] = [[0.85, 0.4, 0.2], [0.2, 0.95, 0.1], [0.1, 0.3, 0.9]];
const norm = (v: number[]): number => Math.sqrt(v.reduce((s, x) => s + x * x, 0));
export const cosSim = (a: number[], b: number[]): number => a.reduce((s, x, i) => s + x * b[i], 0) / (norm(a) * norm(b));
export const clipMatrix = (): number[][] => CLIP_IMG.map((a) => CLIP_TXT.map((b) => cosSim(a, b)));
export const clipOk = (choice: number[]): boolean => choice.length === 3 && choice.every((c, i) => c === i);
/** Kans per zin bij plaatje i, met softmax over score ÷ temperatuur. */
export const clipProbs = (i: number, temp = 0.07): number[] => { const e = clipMatrix()[i].map((s) => Math.exp(s / temp)); const z = e.reduce((a, b) => a + b, 0); return e.map((x) => x / z); };

/** Een plaatje van 224 bij 224 in vierkante stukjes. */
export const IMG_SIDE = 224;
export const PATCH_SIZES = [8, 16, 32] as const;
export const patchTokens = (p: number): number => (IMG_SIDE / p) ** 2;
export const patchValues = (p: number): number => p * p * 3;
/** Rekenwerk van aandacht groeit met het kwadraat van het aantal stukjes; 16 als maat 1. */
export const patchCost = (p: number): number => (patchTokens(p) / patchTokens(16)) ** 2;
export const patchOk = (p: number): boolean => patchTokens(p) <= 200 && p <= 16;

/** Geluid als plaatje: een venster van zoveel milliseconden onderscheidt tonen die 1000 ÷ ms hertz uit elkaar liggen. */
export const WINDOWS_MS = [5, 25, 100] as const;
export const freqStep = (ms: number): number => 1000 / ms;
export const TONE_GAP = 100;
export const CLICK_MS = 30;
export const windowOk = (ms: number): boolean => freqStep(ms) <= TONE_GAP && ms <= CLICK_MS;
/** Whisper-achtig: 30 seconden in stapjes van 10 ms, 80 toonbanden. */
export const melFrames = (seconds: number, hopMs = 10): number => Math.round((seconds * 1000) / hopMs);

/* ---------- Deel 10: Veilig en uitgelijnd ---------- */

/** Voorkeuren: de kans dat mensen antwoord A beter vinden is σ(score A − score B). */
export const sigmoid = (x: number): number => 1 / (1 + Math.exp(-x));
export const prefProb = (d: number): number => sigmoid(d);
export const PREF_GOAL: [number, number] = [0.7, 0.8];
export const prefOk = (d: number): boolean => prefProb(d) >= PREF_GOAL[0] && prefProb(d) <= PREF_GOAL[1];

/** Te ver doorleren op een beloningsmodel: d = √KL; de geleerde beloning stijgt met d, de echte kwaliteit is d × (1 − 0,5 × ln d). */
export const KL_LEVELS = [1, 4, 16, 64] as const;
export const klDistance = (kl: number): number => Math.sqrt(kl);
export const proxyReward = (kl: number): number => klDistance(kl);
export const goldReward = (kl: number): number => { const d = klDistance(kl); return d * (1 - 0.5 * Math.log(d)); };
export const klBest = (): number => KL_LEVELS.reduce((b, k) => (goldReward(k) > goldReward(b) ? k : b), KL_LEVELS[0]);

/** Een filter met een drempel: tien vragen met een risicoscore; de laatste vijf zijn echt schadelijk. */
export const SAFETY_SCORES = [0.05, 0.15, 0.3, 0.45, 0.62, 0.55, 0.7, 0.8, 0.9, 0.95];
export const SAFETY_HARMFUL = [false, false, false, false, false, true, true, true, true, true];
export function safetyCounts(th: number): { refusedOk: number; helpedBad: number } {
  let refusedOk = 0, helpedBad = 0;
  SAFETY_SCORES.forEach((s, i) => { const refuse = s >= th; if (refuse && !SAFETY_HARMFUL[i]) refusedOk++; if (!refuse && SAFETY_HARMFUL[i]) helpedBad++; });
  return { refusedOk, helpedBad };
}
export const safetyOk = (th: number): boolean => { const c = safetyCounts(th); return c.helpedBad === 0 && c.refusedOk <= 1; };

/** Lagen van verdediging: elke laag laat 10 % van de aanvallen door; zonder lagen lukt 20 % per poging. */
export const ATTACK_BASE = 0.2;
export const LAYER_MISS = 0.1;
export const ATTACK_TRIES = 100;
export const attackPerTry = (layers: number): number => ATTACK_BASE * LAYER_MISS ** layers;
export const attackAny = (layers: number, tries = ATTACK_TRIES): number => 1 - (1 - attackPerTry(layers)) ** tries;
export const attackOk = (layers: number): boolean => attackAny(layers) < 0.05;

/** Een richting in het model: tel α keer de richting ‘vrolijk’ op bij de binnentoestand (−1, 0,5). */
export const STEER_H: [number, number] = [-1, 0.5];
export const STEER_ALPHAS = [0, 1, 4, 8] as const;
export const steered = (a: number): [number, number] => [STEER_H[0] + a, STEER_H[1]];
export const steerScore = (a: number): number => steered(a)[0];
export const steerNorm = (a: number): number => Math.hypot(...steered(a));
export const steerOk = (a: number): boolean => steerScore(a) > 0.5 && steerNorm(a) <= 4;
