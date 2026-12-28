/* Het internet van binnen: de lessen in volgorde. */
import koperEnGlasvezel from './koper-en-glasvezel.ts';
import kabelsOnderDeZee from './kabels-onder-de-zee.ts';
import zendmastenEnCellen from './zendmasten-en-cellen.ts';
import watErGebeurtAlsJeBelt from './wat-er-gebeurt-als-je-belt.ts';
import internetViaSatellieten from './internet-via-satellieten.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [koperEnGlasvezel, kabelsOnderDeZee, zendmastenEnCellen, watErGebeurtAlsJeBelt, internetViaSatellieten];
