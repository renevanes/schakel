/**
 * Het hoofdstuk Metingen bewaren en lezen in het pad Sensoren: de kijkles over grafieken lezen. Hij staat in het pad
 * vóór de programmeerlessen van hetzelfde hoofdstuk (sensor-lessen.ts, chapter 'data'): eerst lezen, dan zelf loggen.
 * Het proefje staat in src/sensor-data.ts. Teksten als [Nederlands, Engels].
 */
import { naarKijkles } from '../lessen/les.ts';
import { DATA } from '../lessen/maken/index.ts';
import type { PcLesson, Words } from './pc-lessen.ts';

export const SDATA_CHAPTER_ID = 34;
/** De sleutel is die van het programmeerhoofdstuk, zodat de kijkles en de programmeerlessen één hoofdstuk zijn. */
export const SDATA_CHAPTER = {
  key: 'data',
  title: ['Metingen bewaren en lezen', 'Keeping and reading measurements'] as Words,
  sub: ['Een tijd lang meten, er een grafiek van maken en die goed lezen', 'Measure for a while, make a graph of it and read it well'] as Words,
  icon: 'plant',
};

/** Een dag temperatuur, elke twee uur gemeten vanaf middernacht. Om 12 uur scheen de zon op de sensor. */
export const DAG: number[] = [14, 13, 13, 15, 18, 21, 34, 23, 22, 19, 17, 15];
export const UITSCHIETER = 6;
export const average = (xs: number[]): number => xs.reduce((a, b) => a + b, 0) / xs.length;


/** Extra uitlegkaarten (wens Rene, 18 dec 2026: minstens vijf uitlegschermen vóór de vragen). */

export const SDATA_LESSONS: PcLesson[] = DATA.map(naarKijkles);
