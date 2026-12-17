/**
 * Rekenregels voor de proefjes van de extra route Van computer tot software (ai-software.ts):
 * één rij bytes op drie manieren lezen, apps met een muur in het geheugen, en beeldjes per seconde.
 */

/* ---------- Wat een bestand is ---------- */
export type Reading = 'tekst' | 'plaatje' | 'geluid';
export const READINGS: Reading[] = ['tekst', 'plaatje', 'geluid'];
/** Zes bytes: in de afspraak voor tekst het woord Robot!. */
export const FILE_BYTES = [82, 111, 98, 111, 116, 33];
export const asText = (bytes: number[]): string => String.fromCharCode(...bytes);
/** Elke drie bytes zijn één pixel: rood, groen, blauw. */
export const asPixels = (bytes: number[]): [number, number, number][] =>
  Array.from({ length: Math.floor(bytes.length / 3) }, (_, i) => [bytes[3 * i], bytes[3 * i + 1], bytes[3 * i + 2]]);
/** Elke byte is één meting van de luidspreker: 128 is de rust, eronder en erboven slaat hij uit. */
export const asSound = (bytes: number[]): number[] => bytes.map((b) => b - 128);

/* ---------- Een app krijgt geheugen ---------- */
export type App = 'muziek' | 'browser' | 'spel';
export const MEMORY_SIZE = 16;
/** Het eerste en laatste plekje van elke app. */
export const APP_RANGES: Record<App, [number, number]> = { muziek: [0, 3], browser: [4, 9], spel: [10, 15] };
/** De plek waar het spel door een fout naartoe schrijft: die hoort bij de muziek. */
export const BAD_WRITE = 2;
export const ownerOf = (place: number): App | undefined =>
  (Object.keys(APP_RANGES) as App[]).find((a) => place >= APP_RANGES[a][0] && place <= APP_RANGES[a][1]);
/** Wat er draait nadat het spel op plek place schrijft, met of zonder muur. */
export function writeAs(app: App, place: number, wall: boolean): { running: App[]; broken?: App } {
  const all = Object.keys(APP_RANGES) as App[], owner = ownerOf(place);
  if (owner === app || owner === undefined) return { running: all };
  if (wall) return { running: all.filter((a) => a !== app) };
  return { running: all.filter((a) => a !== owner), broken: owner };
}

/* ---------- Hoe een spel een wereld tekent ---------- */
export type Drawer = 'processor' | 'videokaart';
/** Driehoekjes per seconde in dit proefje. */
export const DRAW_RATE: Record<Drawer, number> = { processor: 60e6, videokaart: 2e9 };
/** De keuzes voor het aantal driehoekjes in beeld. */
export const TRIANGLE_STEPS = [250e3, 500e3, 1e6, 2e6, 4e6, 8e6, 16e6];
export const TARGET_FPS = 60;
export const TARGET_TRIANGLES = 8e6;
export const fps = (triangles: number, who: Drawer): number => Math.floor(DRAW_RATE[who] / triangles);
export const msPerFrame = (triangles: number, who: Drawer): number => (triangles / DRAW_RATE[who]) * 1000;
export const gameGoal = (triangles: number, who: Drawer): boolean => triangles >= TARGET_TRIANGLES && fps(triangles, who) >= TARGET_FPS;
