/**
 * De lessen van het pad Pico: een Raspberry Pi Pico op het prikbord, met lampjes, knoppen en een lichtsensor die je al
 * hebt van Computer bouwen. Zelfde vorm als de programmeerlessen; elke les heeft een kit met board: 'pico'.
 * De Pico heeft geen scherm: Toon getal en Laat tekst lopen schrijven een regel in de shell, zoals print() in Thonny.
 * Geen van deze lessen is al met een echte Pico nagebouwd; dat staat ook in de les.
 */
import type { CodeChapterDef, CodeLessonDef } from './code-lessen.ts';
import { naarCodeles } from '../lessen/codeles.ts';
import { LESSEN } from '../lessen/maken/code-pico/index.ts';


type W = [string, string];

export const PICO_NOTE: W = ['Let op: deze les is nog niet met een echte Pico nagebouwd. De code is MicroPython voor de Raspberry Pi Pico (of Pico W en Pico 2), die je met Thonny op je Pico zet.', 'Note: this lesson has not yet been built with a real Pico. The code is MicroPython for the Raspberry Pi Pico (or Pico W and Pico 2), which you put on your Pico with Thonny.'];

export const PICO_CHAPTERS: CodeChapterDef[] = [
  { key: 'kennen', title: ['De Pico leren kennen', 'Get to know the Pico'], sub: ['Je eerste programma en lampjes op het prikbord', 'Your first program and lights on the board'] },
  { key: 'knoppen', title: ['Knoppen', 'Buttons'], sub: ['De Pico laten reageren op jou', 'Make the Pico respond to you'] },
  { key: 'meten', title: ['Meten', 'Measuring'], sub: ['Licht meten met een lichtsensor', 'Measure light with a light sensor'] },
];

export const PICO_LESSONS: CodeLessonDef[] = LESSEN.map(naarCodeles);
