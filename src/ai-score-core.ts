/** De rekenregels achter Van score naar kans (AI van binnen, deel 17-23). */
/** Het spamfilter: uitroeptekens, links en bekende afzender (1 of 0), met een vaste beginwaarde. */
export const MAIL_PRIJS = [3, 2, 0], MAIL_OMA = [4, 0, 1], START = -3;
export const GEWICHTEN_BEGIN = [1, 1, 1], GEWICHT_GRENS = 5;
export const mailScore = (mail: number[], w: number[]): number => mail.reduce((s, x, i) => s + x * w[i], START);
/** Goed ingesteld: de prijsmail boven nul, de mail van oma eronder. */
export const filterGoed = (w: number[]): boolean => mailScore(MAIL_PRIJS, w) > 0 && mailScore(MAIL_OMA, w) < 0;

export const SCORES_BEGIN = [2, 1, 0], SCORE_GRENS = 5, KANS_DOEL = 0.9;
/** Van scores naar kansen: e tot de macht van elke score, gedeeld door het totaal. */
export function kansenUit(scores: number[]): { getal: number[]; totaal: number; kans: number[] } {
  const getal = scores.map((s) => Math.exp(s)), totaal = getal.reduce((a, b) => a + b, 0);
  return { getal, totaal, kans: getal.map((g) => g / totaal) };
}

/** De kansen op het goede antwoord die je bekijkt, in procenten. */
export const KANSEN = [1, 5, 14, 37, 61, 90, 99];
export const kansFout = (procent: number): number => -Math.log(procent / 100);

/** Kettingen met per schakel een getal, en drie keuzes; goed is het product. */
export const KETTINGEN: { schakels: number[]; keuzes: number[] }[] = [
  { schakels: [2, 5], keuzes: [7, 10, 25] },
  { schakels: [4, 0.5], keuzes: [2, 4.5, 8] },
  { schakels: [2, 3, 4], keuzes: [9, 14, 24] },
  { schakels: [6, 0, 5], keuzes: [0, 11, 30] },
  { schakels: [2, 5, -4], keuzes: [-40, 3, 40] },
];
export const aankomst = (schakels: number[]): number => schakels.reduce((a, b) => a * b, 1);
