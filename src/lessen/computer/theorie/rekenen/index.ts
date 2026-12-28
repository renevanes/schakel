/* Theorie, deel 3: Rekenen met bits. De modules in volgorde. */
import binairTellen from './binair-tellen.ts';
import hetEmmertje from './het-emmertje.ts';
import binairOptellen from './binair-optellen.ts';
import aftrekken from './aftrekken.ts';
import halveOpteller from './halve-opteller.ts';
import heleOpteller from './hele-opteller.ts';
import cijferschermpje from './cijferschermpje.ts';
import tot255 from './tot-255.ts';
import type { TheorieDeel } from '../../../theorie.ts';

export const DEEL: TheorieDeel = {
  titel: ["Rekenen met bits", "Calculating with bits"],
  modules: [binairTellen, hetEmmertje, binairOptellen, aftrekken, halveOpteller, heleOpteller, cijferschermpje, tot255],
};
