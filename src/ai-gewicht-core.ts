/** De rekenregels achter Van gewicht naar fout (AI van binnen, deel 17-22). Een model met één gewicht: minuten = kilometers × gewicht. */
/** De drie ritten (km) van het eerste proefje, en wat het model bij de laatste moet zeggen. */
export const RITTEN = [1, 2, 5], DOEL_MIN = 20, GEWICHT_BEGIN = 7, GEWICHT_MAX = 8;
/** De rit van de andere twee proefjes. */
export const RIT_KM = 2, RIT_MIN = 8;
export const zegt = (km: number, w: number): number => km * w;
export const ernaast = (w: number): number => Math.abs(zegt(RIT_KM, w) - RIT_MIN);
export const ritFout = (w: number): number => ernaast(w) ** 2;
/** De gewichten die je zelf probeert om het dal te tekenen. */
export const DAL_GEWICHTEN = [1, 2, 3, 4, 5, 6, 7];
/** De vier standen waar je een duwtje geeft, en hoe groot het duwtje is. */
export const DUW_GEWICHTEN = [5, 2, 6, 3.5], DUW = 0.1;
/** Wordt de fout groter door het duwtje omhoog, dan moet het gewicht kleiner (−1), anders groter (+1). */
export const goedeKant = (w: number): -1 | 1 => (ritFout(w + DUW) > ritFout(w) ? -1 : 1);
