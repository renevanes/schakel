/**
 * Het Modellenlab: meten met een bordje. Welke sensoren er zijn, het programma dat het bordje draait, en hoe een
 * meting een voorbeeld wordt. Het scherm staat in modellenlab-meet.ts, de verbinding in board-serial.ts.
 */
import type { BoardKind } from './board-serial.ts';
import { MAX_GETAL, gem, type Twee } from './modellenlab-basis.ts';
import { MAX_RIJEN, uitkomst, type Getal } from './modellenlab-core.ts';
import { MAX_STIPPEN, kans, netVan, type Soort } from './modellenlab-soort-core.ts';

/** nep: een nagebootst bordje met schuiven, voor wie geen bordje heeft. */
export type Bord = BoardKind | 'nep';
export type Sensor = 'temp' | 'licht' | 'kx' | 'ky' | 'geluid' | 'a0' | 'a1' | 'a2';
/** Een model waar je bij kunt meten. */
export type Meetbaar = Getal | Soort;
export const SENSOREN: Record<Bord, readonly Sensor[]> = {
  microbit: ['temp', 'licht', 'kx', 'ky', 'geluid', 'a0'], pico: ['temp', 'a0', 'a1', 'a2'], esp32: ['a0', 'a1', 'a2'], nep: ['temp', 'licht', 'kx', 'ky', 'a0'],
};
/** De schuiven van het nagebootste bordje: van, tot, begin. */
export const BEREIK: Partial<Record<Sensor, readonly [number, number, number]>> = { temp: [0, 40, 20], licht: [0, 255, 120], kx: [-1000, 1000, 0], ky: [-1000, 1000, 0], a0: [0, 100, 50] };

const MICROBIT: Partial<Record<Sensor, string>> = { temp: 'temperature()', licht: 'display.read_light_level()', kx: 'accelerometer.get_x()', ky: 'accelerometer.get_y()', geluid: 'microphone.sound_level()', a0: 'round(pin0.read_analog() / 10.23, 1)' };
const PINNEN: Record<'pico' | 'esp32', Partial<Record<Sensor, number>>> = { pico: { a0: 26, a1: 27, a2: 28 }, esp32: { a0: 34, a1: 35, a2: 32 } };
/** Het programma voor het bordje: vijf keer per seconde een regel met de metingen, met een puntkomma ertussen. */
export function meetCode(bord: BoardKind, s: readonly Sensor[]): string {
  if (bord === 'microbit') return 'from microbit import *\nwhile True:\n    print(' + s.map((x) => MICROBIT[x]).join(', ') + ", sep=';')\n    sleep(200)\n";
  const pin = s.filter((x) => x !== 'temp'), waarde = (x: Sensor): string => (x === 'temp' ? 'round(27 - (chip.read_u16() * 3.3 / 65535 - 0.706) / 0.001721, 1)' : 'round(' + x + '.read_u16() / 655.35, 1)');
  return 'from machine import ADC, Pin\nfrom time import sleep_ms\n' + (s.includes('temp') ? 'chip = ADC(4)\n' : '') +
    pin.map((x) => x + ' = ADC(' + (bord === 'esp32' ? 'Pin(' + PINNEN.esp32[x] + '), atten=ADC.ATTN_11DB' : 'Pin(' + PINNEN.pico[x] + ')') + ')\n').join('') +
    'while True:\n    print(' + s.map(waarde).join(', ') + ", sep=';')\n    sleep_ms(200)\n";
}
export const pinNaam = (bord: BoardKind, s: Sensor): string => (bord === 'microbit' ? 'pin 0' : (bord === 'pico' ? 'GP' : 'GPIO') + PINNEN[bord][s]);
/** Leest een regel van het bordje. null als hij niet klopt, bijvoorbeeld omdat hij half binnenkwam. */
export function leesMeting(regel: string, breed: number): number[] | null {
  const r = regel.trim().split(';'), v = r.map(Number);
  return r.length === breed && r.every((x) => x.trim() !== '') && v.every((x) => Number.isFinite(x) && Math.abs(x) <= MAX_GETAL) ? v : null;
}
/** Het gemiddelde van de laatste metingen: ongeveer één seconde. Dat dempt het trillen van een sensor. */
export const LAATSTE = 5;
export const gemeten = (rijen: readonly number[][]): number[] => (rijen[0] ?? []).map((_, k) => { const g = gem(rijen.map((r) => r[k])); return Number(g.toFixed(Math.abs(g) >= 100 ? 0 : 1)); });

/** De kolommen die je bij een meting invult: bij een getal ook de uitkomst. */
export const kolommen = (p: Meetbaar): string[] => (p.bank === 'getal' ? [...p.invoer, p.uit] : p.assen.map((a) => a.naam));
export const isVol = (p: Meetbaar): boolean => (p.bank === 'getal' ? p.rijen.length >= MAX_RIJEN : p.stippen.length >= MAX_STIPPEN);
/** Zet een meting bij de gegevens. Past hij niet in het bereik, dan wordt het bereik ruimer. Geeft true als dat gebeurde. */
export function neemOp(p: Meetbaar, x: readonly number[], soort: 0 | 1): boolean {
  delete p.m;
  if (p.bank === 'getal') { p.rijen.push([...x]); return false; }
  let ruimer = false;
  p.assen.forEach((a, i) => { if (x[i] < a.van) { a.van = Math.floor(x[i]); ruimer = true; } if (x[i] > a.tot) { a.tot = Math.ceil(x[i]); ruimer = true; } });
  p.stippen.push([x[0], x[1], soort]);
  return ruimer;
}
/** Wat het getrainde model van deze waarden vindt. Een getal, of de soort met de kans erbij. */
export function zegtNu(p: Meetbaar, x: readonly number[]): { getal: number } | { soort: string; kans: number } | null {
  if (!p.m || (p.bank === 'getal' ? p.aan : [0, 1]).some((k) => !Number.isFinite(x[k]))) return null;
  if (p.bank === 'getal') return { getal: uitkomst(p.m, p.aan.map((k) => x[k])) };
  const k = kans(netVan(p), p, x[0], x[1]);
  return { soort: p.soorten[k >= 0.5 ? 1 : 0], kans: Math.max(k, 1 - k) };
}

/* ---------- Ideeën om mee te beginnen ---------- */
export interface MeetIdee { sleutel: string; titel: Twee; sub: Twee; /** De sensor per kolom; null typ je zelf. */ bron: (Sensor | null)[]; maak: (taal: 0 | 1) => Meetbaar }
const soort = (titel: Twee, soorten: [Twee, Twee], assen: [readonly [Twee, number, number], readonly [Twee, number, number]]) => (taal: 0 | 1): Soort => ({
  bank: 'soort', titel: titel[taal], soorten: [soorten[0][taal], soorten[1][taal]], assen: assen.map(([n, van, tot]) => ({ naam: n[taal], van, tot })) as Soort['assen'], stippen: [], neuronen: 4, maat: 1, start: 1,
});
const PLAT: Twee = ['Plat of scheef', 'Flat or tilted'], PLEK: Twee = ['Binnen of buiten', 'Indoors or outdoors'], KNOP: Twee = ['Stand van de draaiknop', 'Position of the knob'];
export const IDEEEN: MeetIdee[] = [
  { sleutel: 'plat', titel: PLAT, sub: ['Leer je model voelen of het bordje plat ligt', 'Teach your model to feel whether the board lies flat'], bron: ['kx', 'ky'],
    maak: soort(PLAT, [['Plat', 'Flat'], ['Scheef', 'Tilted']], [[['Links-rechts gekanteld', 'Tilt left to right'], -1000, 1000], [['Voor-achter gekanteld', 'Tilt front to back'], -1000, 1000]]) },
  { sleutel: 'plek', titel: PLEK, sub: ['Herken een plek aan het licht en de temperatuur', 'Recognise a place by its light and temperature'], bron: ['licht', 'temp'],
    maak: soort(PLEK, [['Binnen', 'Indoors'], ['Buiten', 'Outdoors']], [[['Licht, van 0 tot 255', 'Light, 0 to 255'], 0, 255], [['Graden', 'Degrees'], 0, 40]]) },
  { sleutel: 'knop', titel: KNOP, sub: ['Voorspel hoe ver een knop gedraaid is', 'Predict how far a knob has been turned'], bron: ['a0', null],
    maak: (taal): Getal => ({ bank: 'getal', titel: KNOP[taal], invoer: [['Meting in procent', 'Reading in per cent'][taal]], uit: ['Graden gedraaid', 'Degrees turned'][taal], rijen: [], aan: [0], maat: 1 }) },
];
