/**
 * Vaktermen uit Pc samenstellen, hoofdstuk Kiezen en vergelijken (plan verdieping, 18 dec 2026).
 * VAKTERMEN in ../vaktermen.ts neemt de Nederlandse op, vaktermenEn in ../en-vaktermen.ts de Engelse.
 */
import type { Vakterm, VaktermText } from '../vaktermen.ts';

export const KIEZEN_VAKTERMEN: Record<string, Vakterm> = {
  benchmark: { nl: ['Benchmark', 'een eerlijke snelheidstest', 'Een vaste test waarbij twee computers of onderdelen dezelfde klus doen, zodat je kunt meten welke sneller is.', 'Er zijn tests met één kern en met alle kernen, synthetische tests met een kunstmatige klus en tests met echte programma’s. Een eerlijke vergelijking gebruikt dezelfde koeling, hetzelfde geheugen en hetzelfde stroomverbruik.'], w: { nl: ['benchmark', 'benchmarks'], en: ['benchmark', 'benchmarks'] } },
  tdp: { nl: ['TDP', 'hoeveel warmte een chip maakt', 'Het aantal watt warmte dat de koeler van een processor of videokaart moet kunnen afvoeren. Ongeveer ook wat hij aan stroom gebruikt.', 'Thermal design power. Onder boost gebruikt een processor tijdelijk meer, tot een tweede grens (PL2 of PPT). Bij videokaarten heet het vaak TGP of TBP. De fabrikant van een laptop mag de grens zelf lager of hoger zetten.'], w: { nl: ['TDP'], en: ['TDP'] } },
};

export const KIEZEN_VAKTERMEN_EN: Record<string, VaktermText> = {
  benchmark: ['Benchmark', 'a fair speed test', 'A fixed test in which two computers or parts do the same job, so you can measure which is faster.', 'There are tests with one core and with all cores, synthetic tests with an artificial job and tests with real programs. A fair comparison uses the same cooling, the same memory and the same power use.'],
  tdp: ['TDP', 'how much heat a chip makes', 'The number of watts of heat the cooler of a processor or graphics card must be able to remove. Roughly also what it uses in power.', 'Thermal design power. Under boost a processor temporarily uses more, up to a second limit (PL2 or PPT). For graphics cards it is often called TGP or TBP. A laptop maker may set the limit lower or higher itself.'],
};
