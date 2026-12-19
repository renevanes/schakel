/* Theorie, deel 3: Rekenen met bits. De modules in volgorde. */
import binairTellen from './binair-tellen';
import hetEmmertje from './het-emmertje';
import binairOptellen from './binair-optellen';
import aftrekken from './aftrekken';
import halveOpteller from './halve-opteller';
import heleOpteller from './hele-opteller';
import cijferschermpje from './cijferschermpje';
import tot255 from './tot-255';
import type { TheorieDeel } from '../../../theorie';

export const DEEL: TheorieDeel = {
  titel: ["Rekenen met bits", "Calculating with bits"],
  modules: [binairTellen, hetEmmertje, binairOptellen, aftrekken, halveOpteller, heleOpteller, cijferschermpje, tot255],
};
