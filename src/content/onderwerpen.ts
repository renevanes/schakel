/**
 * Onderwerpen van de bibliotheek (plan Lessen als bibliotheek, keuze Rene 17 dec 2026): negen onderwerpen over de paden heen.
 * Natuurkunde kwam er als achtste bij (keuze Rene 17 dec 2026, plan inhoud-uitbreiding); die lessen staan verspreid over de paden, dus vooral in EXTRA.
 * Energie kwam er als negende bij met het pad Energie en elektriciteit (keuze Rene 20 dec 2026); de natuurkunde in dat pad staat ook in EXTRA.
 * Een les hoort bij de onderwerpen van zijn hoofdstuk (PER_HOOFDSTUK, per pad), plus wat EXTRA per les toevoegt.
 * tests/bibliotheek.test.ts keurt een les zonder onderwerp af, en een onderwerp zonder les.
 * Teksten in het Nederlands met de Engelse vertaling erbij, zoals in leerroutes.ts.
 */
import type { PathKey } from '../paths';

type Words = readonly [nl: string, en: string];
export type OnderwerpKey = 'rekenen' | 'ai' | 'netwerk' | 'software' | 'apparaten' | 'geschiedenis' | 'data' | 'natuurkunde' | 'energie';

export interface Onderwerp { key: OnderwerpKey; icon: string; title: Words; sub: Words }

export const ONDERWERPEN: Onderwerp[] = [
  { key: 'rekenen', icon: 'computer', title: ['Rekenen en logica', 'Calculating and logic'], sub: ['Hoe schakelaars rekenen, onthouden en een programma uitvoeren', 'How switches calculate, remember and run a program'] },
  { key: 'ai', icon: 'brain', title: ['AI', 'AI'], sub: ['Hoe een computer leert van voorbeelden, van één neuron tot een chatbot', 'How a computer learns from examples, from one neuron to a chatbot'] },
  { key: 'netwerk', icon: 'wifi', title: ['Netwerk en veiligheid', 'Network and security'], sub: ['Hoe computers met elkaar praten, en hoe je dat veilig houdt', 'How computers talk to each other, and how you keep that safe'] },
  { key: 'software', icon: 'screen', title: ['Software', 'Software'], sub: ['Programma’s, apps en hoe je een computer vertelt wat hij moet doen', 'Programs, apps and how you tell a computer what to do'] },
  { key: 'apparaten', icon: 'phone', title: ['Apparaten', 'Devices'], sub: ['Wat er in een pc, telefoon, robot of sensor zit, en hoe het werkt', 'What is inside a PC, phone, robot or sensor, and how it works'] },
  { key: 'geschiedenis', icon: 'clock', title: ['Geschiedenis', 'History'], sub: ['Hoe de computer ontstond, en waar hij heen gaat', 'How the computer came about, and where it is going'] },
  { key: 'data', icon: 'grid', title: ['Data', 'Data'], sub: ['Hoe tekst, beeld en metingen getallen worden, en wat je eruit haalt', 'How text, pictures and measurements become numbers, and what you get out of them'] },
  { key: 'energie', icon: 'bolt', title: ['Energie', 'Energy'], sub: ['Wat energie is, warmte, batterijen en hoe stroom je huis in komt', 'What energy is, heat, batteries and how electricity gets into your home'] },
  { key: 'natuurkunde', icon: 'atom', title: ['Natuurkunde', 'Physics'], sub: ['Hoe stroom, magneten, golven, licht en warmte apparaten laten werken', 'How current, magnets, waves, light and heat make devices work'] },
];

/** Per pad de onderwerpen van een hoofdstuk; '*' geldt voor elk hoofdstuk zonder eigen regel. */
export const PER_HOOFDSTUK: Record<PathKey, Record<string, OnderwerpKey[]>> = {
  computer: { '*': ['rekenen'], 9: ['apparaten'], 16: ['software'], 26: ['geschiedenis'], 27: ['geschiedenis', 'apparaten'] },
  maken: { '*': ['apparaten', 'software'], 19: ['software'], bordje: ['software'], 32: ['software'], 33: ['software'], data: ['data', 'apparaten'], esp32: ['apparaten', 'netwerk'], 'esp32-huis': ['apparaten', 'netwerk'], binnen: ['apparaten', 'software'] },
  ai: { '*': ['ai'] },
  samenstellen: { '*': ['apparaten'] },
  netwerk: { '*': ['netwerk'] },
  apparaten: { '*': ['apparaten'] },
  beveiliging: { '*': ['netwerk'] },
  ruimtevaart: { '*': ['apparaten', 'netwerk'] },
  energie: { '*': ['energie'] },
};

/** Lessen die ook bij een ander onderwerp horen dan hun hoofdstuk. */
export const EXTRA: Record<string, OnderwerpKey[]> = {
  'verhaal-van-rekenkamer-tot-telefoon': ['geschiedenis'],
  'ai-verhaal-van-schaakcomputer-tot-chatbot': ['geschiedenis'],
  'verhaal-programmeren-van-ponskaart-tot-blokken': ['geschiedenis'],
  'verhaal-ruimtevaart-race': ['geschiedenis'],
  'verhaal-energie-van-vuur-tot-stopcontact': ['geschiedenis'],
  'toekomst-chips-voor-ai': ['ai'],
  'geheimtaal-van-lampjes': ['data'],
  'reken-lampjes-zijn-getallen': ['data'],
  'idee-inpakken-zonder-verlies': ['data'],
  'idee-sorteren': ['data'],
  'idee-fouten-zelf-herstellen': ['data'],
  'ai-van-woorden-naar-getallen': ['data'],
  'ai-wat-een-bestand-is': ['data'],
  'ai-een-plaatje-is-getallen': ['data'],
  'prog-een-app-en-een-server': ['data', 'netwerk'],
  'prog-ai-hoe-een-ai-code-schrijft': ['ai'],
  'net-wat-apps-over-je-weten': ['data'],
  'verhaal-apparaten-van-golf-naar-getallen': ['data'],
  'verhaal-sensoren-van-meting-tot-getal': ['data'],
  'prog-code-van-anderen': ['netwerk'],
  'net-een-tik-op-verstuur': ['apparaten', 'data'],
  'ai-een-vraag-aan-een-chatbot': ['netwerk', 'apparaten'],
  'app-een-videogesprek': ['netwerk', 'data'],
  'het-prikbord': ['natuurkunde'],
  'je-eerste-lampje': ['natuurkunde'],
  'meten-en-fouten-zoeken': ['natuurkunde'],
  'vak-de-wetten-van-stroom': ['natuurkunde'],
  'vak-spanning-aan-het-eind': ['natuurkunde'],
  'vak-condensatoren-en-tijd': ['natuurkunde'],
  'vak-lading-als-buffer': ['natuurkunde'],
  'diep-een-stroomrem-van-potlood': ['natuurkunde'],
  'diep-een-relais-van-een-spijker': ['natuurkunde'],
  'pc-voeding-en-warmte': ['natuurkunde'],
  'verhaal-robots-twee-wielen': ['natuurkunde'],
  'net-koper-en-glasvezel': ['natuurkunde'],
  'net-koelen-en-stroom': ['natuurkunde'],
  'verhaal-netwerk-koper-glas-radio': ['natuurkunde'],
  'verhaal-apparaten-golven-om-je-heen': ['natuurkunde'],
  'app-wat-geluid-is': ['natuurkunde'],
  'app-hoog-en-laag': ['natuurkunde'],
  'app-je-oor': ['natuurkunde'],
  'app-luidspreker-en-microfoon': ['natuurkunde'],
  'app-klankkleur': ['natuurkunde'],
  'app-golven-zonder-lucht': ['natuurkunde'],
  'app-zender-en-draaggolf': ['natuurkunde'],
  'app-hoe-je-oog-ziet': ['natuurkunde'],
  'app-kleur-uit-rgb': ['natuurkunde'],
  'app-een-camera-van-binnen': ['natuurkunde'],
  'app-lcd': ['natuurkunde'],
  'app-oled-en-led': ['natuurkunde'],
  'app-wat-er-in-een-batterij-gebeurt': ['natuurkunde'],
  'app-de-accu': ['natuurkunde'],
  'app-watt-en-kilowattuur': ['natuurkunde'],
  'app-stroom-uit-het-stopcontact': ['natuurkunde'],
  'app-veilig-met-stroom-thuis': ['natuurkunde'],
  'app-transformator-en-oplader': ['natuurkunde'],
  'app-het-stroomnet': ['natuurkunde'],
  'app-het-zonnepaneel': ['natuurkunde'],
  'app-zonnestroom-over-dag-en-jaar': ['natuurkunde'],
  'app-de-windmolen': ['natuurkunde'],
  'app-energie-opslaan': ['natuurkunde'],
  'app-stroom-maakt-een-magneet': ['natuurkunde'],
  'app-de-elektromotor': ['natuurkunde'],
  'app-de-dynamo': ['natuurkunde'],
  'app-stappenmotor-en-servo': ['natuurkunde'],
  'app-de-magnetron': ['natuurkunde'],
  'app-inductiekoken': ['natuurkunde'],
  'app-koelkast-en-warmtepomp': ['natuurkunde', 'energie'],
  'app-echo-sonar-en-radar': ['natuurkunde'],
  'app-kompas-en-bewegingsmeter': ['natuurkunde'],
  'app-vak-decibel-en-gehoor': ['natuurkunde'],
  'app-vak-golven-uit-elkaar-halen': ['natuurkunde'],
  'energie-vormen-van-energie': ['natuurkunde'],
  'energie-de-joule': ['natuurkunde'],
  'energie-vermogen': ['natuurkunde'],
  'energie-energie-raakt-niet-op': ['natuurkunde'],
  'energie-waar-het-verlies-heen-gaat': ['natuurkunde'],
  'energie-warmte-en-temperatuur': ['natuurkunde'],
  'energie-geleiding': ['natuurkunde'],
  'energie-stroming-en-straling': ['natuurkunde'],
  'energie-isoleren': ['natuurkunde'],
  'energie-de-warmtepomp': ['natuurkunde'],
};
