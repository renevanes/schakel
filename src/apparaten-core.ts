/**
 * Hoe apparaten werken: de rekenregels van de proefjes, zonder scherm (ook in de tests).
 * De teksten en gegevens staan in content/apparaten-lessen.ts, het scherm in apparaten.ts.
 */

/** Snelheid van geluid in lucht van 20 °C, in meter per seconde. */
export const GELUID = 343;

/** Hoe ver het onweer is, in hele kilometers, uit de seconden tussen bliksem en donder. */
export const onweerKm = (sec: number): number => Math.round((sec * GELUID) / 1000);

/** Een golf als SVG-pad: frequentie in hertz, uitslag 0 tot 5, getekend over 10 milliseconde. */
export function golfPad(f: number, a: number, w = 300, h = 100): string {
  const pts: string[] = [];
  for (let i = 0; i <= 150; i++) { const x = (i / 150) * w, t = (i / 150) * 0.01; pts.push((i ? 'L' : 'M') + x.toFixed(1) + ' ' + (h / 2 - (a / 5) * (h / 2 - 4) * Math.sin(2 * Math.PI * f * t)).toFixed(1)); }
  return pts.join('');
}
/** Valt jouw golf over het doel? Frequentie binnen 10 hertz en dezelfde uitslag. */
export const zelfdeToon = (f: number, a: number, doel: [number, number]): boolean => Math.abs(f - doel[0]) <= 10 && a === doel[1];

/** Is dit veilig voor je oren? Grens 85 dB voor acht uur, elke 3 dB meer de helft van de tijd. */
export const veiligeUren = (db: number): number => 8 / 2 ** ((db - 85) / 3);
export const oorVeilig = (db: number, uur: number): boolean => uur <= veiligeUren(db);

/** De trechter van een luidspreker: stroom vooruit duwt naar voren (1), achteruit trekt terug (-1), geen stroom is het midden. */
export const trechter = (stroom: -1 | 0 | 1): -1 | 0 | 1 => stroom;
/** Hoe vaak de trechter van richting wisselde: van voren naar achteren telt als één keer heen en weer, en andersom ook. */
export function heenEnWeer(standen: number[]): number {
  const s = standen.filter((x) => x !== 0);
  let n = 0;
  for (let i = 1; i < s.length; i++) if (s[i] !== s[i - 1]) n++;
  return n;
}

/** Van knipperen naar toon: vanaf 20 keer per seconde smelten de tikken samen. */
export const isToon = (f: number): boolean => f >= 20;
/** De schuif loopt van 1 tot 1000 keer per seconde, in gelijke stappen voor je oor (logaritmisch). */
export const schuifNaarHz = (v: number): number => Math.round(10 ** ((v / 100) * 3));

/** Een klank uit grondtoon en boventonen: de waarde op tijd x (0 tot 1 is één trilling van de grondtoon). */
export const klank = (sterktes: number[], x: number): number => sterktes.reduce((s, a, i) => s + a * Math.sin(2 * Math.PI * (i + 1) * x), 0);
export function klankPad(sterktes: number[], w = 300, h = 100, keer = 2): string {
  const max = 7, pts: string[] = [];
  for (let i = 0; i <= 200; i++) { const x = (i / 200) * keer; pts.push((i ? 'L' : 'M') + ((i / 200) * w).toFixed(1) + ' ' + (h / 2 - (klank(sterktes, x) / max) * (h / 2 - 4)).toFixed(1)); }
  return pts.join('');
}
export const zelfdeKlank = (a: number[], b: number[]): boolean => a.length === b.length && a.every((x, i) => x === b[i]);

/** Versterker: de top van de uitgang, en of hij wordt afgeplat. */
export const uitTop = (inV: number, versterking: number, voeding: number): number => Math.min(inV * versterking, voeding);
export const afgeplat = (inV: number, versterking: number, voeding: number): boolean => inV * versterking > voeding + 1e-9;
/** De grootste versterking (in hele stappen) die nog niet afplat. */
export const besteVersterking = (inV: number, voeding: number): number => Math.floor(voeding / inV + 1e-9);
export function versterkerPad(inV: number, versterking: number, voeding: number, w = 300, h = 120): string {
  const pts: string[] = [];
  for (let i = 0; i <= 200; i++) { const v = Math.max(-voeding, Math.min(voeding, inV * versterking * Math.sin((2 * Math.PI * 2 * i) / 200))); pts.push((i ? 'L' : 'M') + ((i / 200) * w).toFixed(1) + ' ' + (h / 2 - (v / (voeding * 1.2)) * (h / 2)).toFixed(1)); }
  return pts.join('');
}

/* ---------------------------------------------------------------- Deel 2: Geluid als getallen */
/** Meten op vaste tijden: een toon wordt goed bewaard als je meer dan twee keer per trilling meet. */
export const vangtToon = (metingenPerSec: number, f: number): boolean => metingenPerSec > 2 * f;
/** De laagste meetsnelheid uit de keuzes die de toon nog vangt. */
export const laagsteMeetsnelheid = (f: number, keuzes: number[]): number => Math.min(...keuzes.filter((m) => vangtToon(m, f)));
/** Afronden op een vast aantal stapjes: een waarde tussen -1 en 1 met b bits. */
export function afronden(x: number, bits: number): number {
  const n = 2 ** bits - 1;
  return (Math.round(((x + 1) / 2) * n) / n) * 2 - 1;
}
/** De grootste fout door afronden met b bits, als deel van de hele hoogte (van -1 tot 1 is 2). */
export const grootsteFout = (bits: number): number => 1 / (2 ** bits - 1);
/** Het kleinste aantal bits waarbij de fout onder de grens blijft. */
export function kleinsteBits(grens: number): number {
  let b = 1;
  while (grootsteFout(b) >= grens) b++;
  return b;
}
/** Een golf met afgeronde stapjes, als pad voor een tekening. */
export function stapjesPad(bits: number, w = 300, h = 100, keer = 2): string {
  const n = 48;
  let d = '';
  for (let i = 0; i < n; i++) {
    const y = h / 2 - afronden(Math.sin((i / n) * keer * 2 * Math.PI), bits) * (h / 2 - 8), x0 = (i / n) * w, x1 = ((i + 1) / n) * w;
    d += (i ? 'L' : 'M') + x0.toFixed(1) + ' ' + y.toFixed(1) + 'H' + x1.toFixed(1);
  }
  return d;
}
/** Getallen terug naar geluid: vier schakelaars met de waarden 8, 4, 2 en 1. */
export const DAC_WAARDEN = [8, 4, 2, 1];
export const dacGetal = (aan: boolean[]): number => aan.reduce((s, a, i) => s + (a ? DAC_WAARDEN[i] : 0), 0);
export const dacVolt = (getal: number, voeding = 5): number => (getal / 15) * voeding;
/** Muziek streamen: elke seconde komt er zoveel seconden muziek binnen; je speelt er één af. Hoe vaak valt het stil? */
export function haperingen(aanvoer: number[], voorraad: number): number {
  let v = voorraad, stil = 0;
  for (const a of aanvoer) { v += a; if (v >= 1) v -= 1; else stil++; }
  return stil;
}
/** De kleinste voorraad waarmee het nooit stilvalt. */
export function kleinsteVoorraad(aanvoer: number[]): number {
  let v = 0;
  while (haperingen(aanvoer, v) > 0) v++;
  return v;
}
