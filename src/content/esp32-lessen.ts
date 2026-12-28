/**
 * De lessen van het pad ESP32: een ESP32-C3 DevKit van Espressif op het prikbord, met wifi. Zelfde blokken als de Pico.
 * In het laatste hoofdstuk maakt het bordje een eigen webpagina in je thuis-wifi: je telefoon ziet de metingen en drukt op knoppen.
 * Er gaat niets naar een clouddienst. Geen van deze lessen is al met een echte ESP32 nagebouwd; dat staat ook in de les.
 */
import type { CodeChapterDef, CodeLessonDef } from './code-lessen.ts';
import { naarCodeles } from '../lessen/codeles.ts';
import { LESSEN } from '../lessen/maken/code-esp32/index.ts';


type W = [string, string];

export const ESP32_NOTE: W = ['Let op: deze les is nog niet met een echte ESP32 nagebouwd. De code is MicroPython voor de ESP32-C3 DevKit van Espressif, die je met Thonny of met de knop Zet op mijn bordje op je ESP32 zet.', 'Note: this lesson has not yet been built with a real ESP32. The code is MicroPython for the Espressif ESP32-C3 DevKit, which you put on your ESP32 with Thonny or with the button Put it on my board.'];

export const ESP32_CHAPTERS: CodeChapterDef[] = [
  { key: 'kennen', title: ['De ESP32 leren kennen', 'Get to know the ESP32'], sub: ['Een lampje, een knop en een bericht zonder draad', 'A light, a button and a message without a wire'] },
  { key: 'meten', title: ['Zuinig meten', 'Measuring on little power'], sub: ['Licht meten en tussendoor diep slapen', 'Measure light and sleep deeply in between'] },
  { key: 'slimhuis', title: ['Je huis echt slim', 'Make your home really smart'], sub: ['Een eigen webpagina in je thuis-wifi, op je telefoon', 'Your own web page on your home wifi, on your phone'] },
];

export const ESP32_LESSONS: CodeLessonDef[] = LESSEN.map(naarCodeles);
