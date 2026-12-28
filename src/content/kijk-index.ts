/**
 * Laden per pad (keuze Rene, 17 dec 2026). De kijklessen zijn groot: uitlegkaarten, vragen en proefjes in twee talen.
 * Op de padpagina's, Start en in Lessen is alleen de lijst nodig: titel, doel en hoeveel kaarten en vragen er zijn.
 * Die lijst staat in kijk-index.gen.ts (gemaakt door scripts/lijsten.mjs bij dev, test en build). De lessen zelf laadt Schakel pas
 * als je een les, Herhalen of de begrippen opent, per hoofdstuk, met de loaders hieronder.
 * Geen DOM.
 */
import type { PcLesson } from './pc-lessen.ts';

/** Per hoofdstuk (mod in kijk-index.gen.ts) de lessen zelf. Elke regel wordt een eigen bestand bij het bouwen. */
export const KIJK_LOAD: Record<string, () => Promise<PcLesson[]>> = {
  pc: () => import('./pc-lessen.ts').then((m) => m.PC_LESSONS),
  ai: () => import('./ai-lessen.ts').then((m) => m.AI_MAIN_LESSONS),
  'ai-tech': () => import('./ai-lessen.ts').then((m) => m.AI_TECH_LESSONS),
  'ai-bouw': () => import('./ai-lessen.ts').then((m) => m.AI_BOUW_LESSONS),
  'ai-gebruik': () => import('./ai-lessen.ts').then((m) => m.AI_GEBRUIK_LESSONS),
  'ai-wereld': () => import('./ai-lessen.ts').then((m) => m.AI_WERELD_LESSONS),
  'ai-werk': () => import('./ai-lessen.ts').then((m) => m.AI_WERK_LESSONS),
  software: () => import('./ai-lessen.ts').then((m) => m.SOFTWARE_LESSONS),
  pcb: () => import('./pcbouw-lessen.ts').then((m) => m.PCB_LESSONS),
  net: () => import('./netwerk-lessen.ts').then((m) => m.NET_LESSONS),
  app: () => import('./apparaten-lessen.ts').then((m) => m.APP_LESSONS),
  energie: () => import('./energie-lessen.ts').then((m) => m.ENERGIE_LESSONS),
  wiskunde: () => import('./wiskunde-lessen.ts').then((m) => m.WISKUNDE_LESSONS),
  bev: () => import('./beveiliging/pad.ts').then((m) => m.BEV_LESSONS),
  reken: () => import('./reken-lessen.ts').then((m) => m.REKEN_LESSONS),
  verhaal: () => import('./verhaal-lessen.ts').then((m) => m.VERHAAL_LESSONS),
  diep: () => import('./diep-lessen.ts').then((m) => m.DIEP_LESSONS),
  vak: () => import('./vak-lessen.ts').then((m) => m.VAK_LESSONS),
  geschiedenis: () => import('./geschiedenis-lessen.ts').then((m) => m.GESCHIEDENIS_LESSONS),
  toekomst: () => import('./toekomst-lessen.ts').then((m) => m.TOEKOMST_LESSONS),
  ideeen: () => import('./ideeen-lessen.ts').then((m) => m.IDEEEN_LESSONS),
  soft: () => import('./software-lessen.ts').then((m) => m.SOFT_LESSONS),
  aip: () => import('./ai-programmeren-lessen.ts').then((m) => m.AIP_LESSONS),
  taal: () => import('./programmeertalen-lessen.ts').then((m) => m.TAAL_LESSONS),
  tools: () => import('./programmeertalen-lessen.ts').then((m) => m.TOOLS_LESSONS),
  ruimte: () => import('./ruimtevaart-lessen.ts').then((m) => m.RUIMTE_LESSONS),
  sdata: () => import('./sensor-data-lessen.ts').then((m) => m.SDATA_LESSONS),
  maak: () => import('./maken-uitleg-lessen.ts').then((m) => m.MAAK_LESSONS),
  verhalen: () => import('./pad-verhaal.ts').then((m) => m.PAD_VERHALEN.flatMap((v) => v.lessons)),
};
