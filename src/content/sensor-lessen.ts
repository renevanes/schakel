/**
 * De lessen van het pad Sensoren en slim huis: een micro:bit met onderdelen aan de grote aansluitingen 0, 1 en 2.
 * Zelfde vorm als de programmeerlessen; elke les heeft een kit met wat er is aangesloten. Op het scherm reageren de
 * onderdelen net als echt: een pomp maakt de grond natter, een servo draait, een ventilator gaat rond.
 * Geen van deze lessen is al met echte onderdelen nagebouwd; dat staat ook in de les.
 */
import { type CodeChapterDef, type CodeLessonDef } from './code-lessen.ts';
import { naarCodeles } from '../lessen/codeles.ts';
import { LESSEN } from '../lessen/maken/code-sensoren/index.ts';


type W = [string, string];

export const SENSOR_NOTE: W = ['Let op: deze les is nog niet met echte onderdelen nagebouwd. De code is voor een micro:bit met krokodillenklemmen of een aansluitbordje; een motor, pomp of zoemer sluit je aan via een schakelmodule, nooit rechtstreeks.', 'Note: this lesson has not yet been built with real parts. The code is for a micro:bit with crocodile clips or a breakout board; connect a motor, pump or buzzer through a switch module, never directly.'];

export const SENSOR_CHAPTERS: CodeChapterDef[] = [
  { key: 'meten', title: ['Meten', 'Measuring'], sub: ['Een sensor aansluiten en meten wat er gebeurt', 'Connect a sensor and measure what happens'] },
  { key: 'data', title: ['Metingen bewaren en lezen', 'Keeping and reading measurements'], sub: ['Een tijd lang meten, er een grafiek van maken en die goed lezen', 'Measure for a while, make a graph of it and read it well'] },
  { key: 'schakelen', title: ['Schakelen en bewegen', 'Switching and moving'], sub: ['Een ventilator aanzetten en een servo laten draaien', 'Switch on a fan and turn a servo'] },
  { key: 'plant', title: ['Plant en weer', 'Plant and weather'], sub: ['Een plant die zelf water krijgt', 'A plant that waters itself'] },
  { key: 'alarm', title: ['Alarm en slot', 'Alarm and lock'], sub: ['Een deur bewaken en op slot doen', 'Guard a door and lock it'] },
];

export const SENSOR_LESSONS: CodeLessonDef[] = LESSEN.map(naarCodeles);
