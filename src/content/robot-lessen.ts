/**
 * De lessen van het pad Robots: een robotauto (Cutebot) op een micro:bit, in een speelveld op het scherm.
 * Zelfde vorm als de programmeerlessen; elke les heeft een speelveld (world). Afmetingen in centimeters.
 * Geen van deze lessen is al met een echte robotauto nagebouwd; dat staat ook in de les.
 */
import { box, type World } from '../code-core.ts';
import type { CodeChapterDef, CodeLessonDef } from './code-lessen.ts';
import { naarCodeles } from '../lessen/codeles.ts';
import { LESSEN } from '../lessen/maken/code-robots/index.ts';
import { CORNER_TRACK, LINE_TRACK, NOT_BUILT, room } from '../lessen/maken/code-robots/hulp.ts';


export const ROBOT_CHAPTERS: CodeChapterDef[] = [
  { key: 'rijden', title: ['De auto leren rijden', 'Teach the car to drive'], sub: ['Motoren aan, wachten, motoren uit', 'Motors on, wait, motors off'] },
  { key: 'bochten', title: ['Bochten en vormen', 'Turns and shapes'], sub: ['Draaien door de wielen verschillend te laten draaien', 'Turning by spinning the wheels differently'] },
  { key: 'afstand', title: ['Zien met afstand', 'Seeing with distance'], sub: ['De afstandssensor meet hoe ver de muur is', 'The distance sensor measures how far the wall is'] },
  { key: 'lijn', title: ['Lijn volgen', 'Follow the line'], sub: ['Twee lijnvolgers houden de auto op de zwarte lijn', 'Two line sensors keep the car on the black line'] },
  { key: 'beslissen', title: ['Zelf beslissen', 'Deciding for itself'], sub: ['Meten en kiezen, steeds opnieuw', 'Measure and choose, again and again'] },
  { key: 'eindproject', title: ['Eindproject', 'Final project'], sub: ['Alles samen: de bezorgrobot', 'Everything together: the delivery robot'] },
];
export const ROBOT_NOTE = NOT_BUILT;

export const ROBOT_LESSONS: CodeLessonDef[] = LESSEN.map(naarCodeles);


/** Speelvelden voor het robotlab en de uitdagingen. */
export interface RobotWorldDef { key: string; name: [string, string]; world: World }
export const ROBOT_WORLDS: RobotWorldDef[] = [
  { key: 'kamer', name: ['Lege kamer', 'Empty room'], world: { w: 200, h: 140, walls: room(200, 140), start: { x: 60, y: 40, h: 0 } } },
  { key: 'lijn', name: ['Lijnparcours', 'Line track'], world: { w: 200, h: 140, walls: room(200, 140), line: LINE_TRACK, start: { x: 170, y: 70, h: 90 } } },
  { key: 'hoeken', name: ['Lijn met hoeken', 'Line with corners'], world: { w: 200, h: 140, walls: room(200, 140), line: CORNER_TRACK, start: { x: 170, y: 70, h: 90 } } },
  { key: 'doolhof', name: ['Doolhof', 'Maze'], world: ROBOT_LESSONS.find((l) => l.slug === 'uit-het-doolhof')!.world! },
  { key: 'garage', name: ['Garage', 'Garage'], world: { w: 160, h: 60, walls: room(160, 60, [{ x1: 20, y1: 16, x2: 62, y2: 16 }, { x1: 20, y1: 44, x2: 62, y2: 44 }, { x1: 20, y1: 16, x2: 20, y2: 44 }]), flag: { x: 40, y: 30, r: 8 }, start: { x: 110, y: 30, h: 0 } } },
  { key: 'blokken', name: ['Kamer met blokken', 'Room with blocks'], world: { w: 200, h: 140, walls: room(200, 140, [...box(60, 30, 16, 16), ...box(130, 80, 20, 14), ...box(40, 95, 14, 20)]), start: { x: 100, y: 70, h: 0 } } },
];
export const robotWorld = (key: string): RobotWorldDef => ROBOT_WORLDS.find((w) => w.key === key) ?? ROBOT_WORLDS[0];