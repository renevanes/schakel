/**
 * Start als ingang tot alle inhoud (plan startscherm, keuze Rene 18 dec 2026): de tien onderwerpen van de bibliotheek
 * (onderwerpen.ts), elk met één startvraag op de tegel, de paden en routes die erbij horen en de andere vragen.
 * Elk pad, elke route en elke startvraag hoort bij precies één onderwerp; tests/start-onderwerpen.test.ts kijkt dat na.
 * hoofdstukken: losse hoofdstukken uit een pad dat bij een ander onderwerp hoort ('pad/hoofdstuk', zoals op de padpagina).
 */
import type { PadKleur, PathKey } from '../paths.ts';
import type { QuestionArt } from '../start-art.ts';
import type { OnderwerpKey } from './onderwerpen.ts';

export interface StartOnderwerp {
  key: OnderwerpKey;
  /** De kleur van de tegel: die van een pad. */
  kleur: PadKleur;
  /** De vraag op de tegel, en de andere vragen op het onderwerpscherm (sleutel art uit startvragen.ts). */
  vraag: QuestionArt;
  vragen: QuestionArt[];
  paden: PathKey[];
  /** Het pad met Begin hier op het onderwerpscherm. */
  begin?: PathKey;
  routes: string[];
  hoofdstukken: string[];
}

export const START_ONDERWERPEN: StartOnderwerp[] = [
  { key: 'rekenen', kleur: 'computer', vraag: 'bits', vragen: [], paden: ['computer'], begin: 'computer', routes: ['computerwetenschap'], hoofdstukken: [] },
  { key: 'ai', kleur: 'ai', vraag: 'chat', vragen: ['stem'], paden: ['ai', 'ai-gebruiken', 'ai-werk', 'ai-wereld', 'ai-binnen', 'ai-bouwen'], begin: 'ai', routes: ['ai-van-chip-tot-chatbot', 'ai-op-het-werk'], hoofdstukken: [] },
  { key: 'netwerk', kleur: 'netwerk', vraag: 'slot', vragen: ['bericht'], paden: ['netwerk', 'beveiliging'], begin: 'netwerk',
    routes: ['beveiliging', 'digitaal-veilig', 'inloggen-op-het-werk', 'geheimschrift-en-certificaten', 'datacenters'], hoofdstukken: [] },
  { key: 'software', kleur: 'programmeren', vraag: 'volgorde', vragen: [], paden: [], routes: ['hoe-software-werkt'], hoofdstukken: ['maken/19', 'maken/bordje', 'maken/32', 'maken/64', 'maken/33', 'maken/65'] },
  { key: 'apparaten', kleur: 'apparaten', vraag: 'robot', vragen: ['plant', 'pc'],
    paden: ['apparaten', 'maken', 'samenstellen', 'ruimtevaart'], begin: 'apparaten', routes: [], hoofdstukken: [] },
  { key: 'energie', kleur: 'energie', vraag: 'stroom', vragen: [], paden: ['energie'], begin: 'energie', routes: ['energie-en-slim-wonen'], hoofdstukken: [] },
  { key: 'wiskunde', kleur: 'wiskunde', vraag: 'grafiek', vragen: [], paden: ['wiskunde'], begin: 'wiskunde', routes: [], hoofdstukken: ['ai-binnen/17-3', 'ruimtevaart/38-3'] },
  { key: 'geschiedenis', kleur: 'samenstellen', vraag: 'telraam', vragen: [], paden: [], routes: [],
    hoofdstukken: ['computer/26-1', 'computer/26-2', 'computer/26-3', 'computer/27'] },
  { key: 'data', kleur: 'sensoren', vraag: 'video', vragen: [], paden: [], routes: ['data-begrijpen'], hoofdstukken: ['maken/data'] },
  { key: 'natuurkunde', kleur: 'ruimtevaart', vraag: 'geluid', vragen: [], paden: [], routes: ['natuurkunde'], hoofdstukken: ['apparaten/29-1', 'energie/42-2', 'energie/42-6'] },
];

