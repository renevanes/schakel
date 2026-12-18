/**
 * Samenhangskaart en keuzehulp Waar begin ik? (DOM-vrij, zodat tests alles kunnen narekenen).
 * Laat zien hoe alle paden op elkaar voortbouwen, en helpt in twee korte stappen een passend pad of een passende
 * route kiezen — zonder account en zonder leeftijden.
 */
import type { PathKey } from './paths';
import type { Maat } from './content/leerroutes';

export type Words = readonly [nl: string, en: string];

export interface KaartLaag {
  id: string;
  titel: Words;
  uitleg: Words;
  paden: PathKey[];
}

/** De paden in zes logische lagen, van fundament (stroom en rekenen) tot netwerk, AI, apparaten, beveiliging en ruimtevaart. */
export const KAART_LAGEN: KaartLaag[] = [
  {
    id: 'basis',
    titel: ['1. Fundament: stroom, schakelaars en de pc', '1. Foundation: current, switches and the PC'],
    uitleg: ['Hoe schakelaars rekenen en onthouden, en hoe alle onderdelen in een echte computer samenkomen.', 'How switches calculate and remember, and how every part comes together inside a real computer.'],
    paden: ['computer', 'samenstellen'],
  },
  {
    id: 'software',
    titel: ['2. Opdrachten geven: software en besturen', '2. Giving instructions: software and control'],
    uitleg: ['Hoe een programma opdrachten uitvoert op een bordje, een robot of een microcontroller.', 'How a program runs instructions on a board, a robot or a microcontroller.'],
    paden: ['programmeren', 'pico'],
  },
  {
    id: 'wereld',
    titel: ['3. Meten, bewegen en verbinden in huis', '3. Measuring, moving and connecting at home'],
    uitleg: ['Apparaten die zelf meten, rijden, regelen en zonder cloud met je telefoon praten.', 'Devices that measure, drive, control and talk to your phone without a cloud.'],
    paden: ['robots', 'sensoren', 'esp32'],
  },
  {
    id: 'groot',
    titel: ['4. De grote systemen om je heen', '4. The big systems around you'],
    uitleg: ['Hoe het internet reist en veilig blijft, hoe AI leert en hoe alledaagse apparaten werken.', 'How the internet travels and stays safe, how AI learns and how everyday devices work.'],
    paden: ['netwerk', 'ai', 'apparaten'],
  },
  {
    id: 'veilig',
    titel: ['5. Geheimen en vertrouwen', '5. Secrets and trust'],
    uitleg: ['Hoe versleuteling, sleutels en certificaten berichten geheim en echt houden, en hoe inloggen werkt.', 'How encryption, keys and certificates keep messages secret and genuine, and how logging in works.'],
    paden: ['beveiliging'],
  },
  {
    id: 'ruimte',
    titel: ['6. Verder dan de aarde', '6. Beyond the Earth'],
    uitleg: ['Hoe raketten omhoog komen, satellieten je plek bepalen en een rover zelf op Mars landt.', 'How rockets get up, satellites find your place and a rover lands on Mars by itself.'],
    paden: ['ruimtevaart'],
  },
];

/** Verbindingen tussen paden op de samenhangskaart: [van, naar]. */
export const KAART_LIJNEN: readonly (readonly [PathKey, PathKey])[] = [
  ['computer', 'samenstellen'],
  ['computer', 'programmeren'],
  ['computer', 'pico'],
  ['computer', 'netwerk'],
  ['computer', 'ai'],
  ['programmeren', 'robots'],
  ['programmeren', 'sensoren'],
  ['pico', 'esp32'],
  ['sensoren', 'esp32'],
  ['esp32', 'netwerk'],
  ['samenstellen', 'apparaten'],
  ['netwerk', 'ai'],
  ['apparaten', 'ai'],
  ['netwerk', 'beveiliging'],
  ['ai', 'beveiliging'],
  ['netwerk', 'ruimtevaart'],
  ['apparaten', 'ruimtevaart'],
];

export type Manier = 'scherm' | 'bouwen' | 'werk';
export type Interesse = 'rekenen' | 'ai' | 'veilig' | 'apparaten' | 'maken' | 'data';

export const MANIEREN: readonly { key: Manier; label: Words; sub: Words; icon: string }[] = [
  { key: 'scherm', label: ['Op het scherm', 'On screen'], sub: ['Meteen beginnen, zonder onderdelen te kopen', 'Start straight away, without buying parts'], icon: 'screen' },
  { key: 'bouwen', label: ['Ook echt bouwen', 'Build for real'], sub: ['Eerst op het scherm, daarna met echte spullen', 'First on screen, then with real parts'], icon: 'wrench' },
  { key: 'werk', label: ['Kort op het werk', 'Short for work'], sub: ['Gerichte routes in ongeveer een uur', 'Focused routes in about an hour'], icon: 'clock' },
];

export const INTERESSES: readonly { key: Interesse; label: Words; sub: Words; icon: string }[] = [
  { key: 'ai', label: ['AI en chatbots', 'AI and chatbots'], sub: ['Hoe AI leert, verzint en veilig gebruikt wordt', 'How AI learns, makes things up and is used safely'], icon: 'target' },
  { key: 'veilig', label: ['Internet en veilig', 'Internet and safety'], sub: ['Pakketjes, oplichting, wachtwoorden en passkeys', 'Packets, scams, passwords and passkeys'], icon: 'lock' },
  { key: 'rekenen', label: ['Hoe een computer werkt', 'How a computer works'], sub: ['Van één lampje tot een eigen 8-bit computer', 'From one light to your own 8-bit computer'], icon: 'chip' },
  { key: 'apparaten', label: ['Apparaten en energie', 'Devices and energy'], sub: ['Geluid, schermen, stroomnet, accu en slim wonen', 'Sound, screens, power grid, batteries and smart living'], icon: 'bolt' },
  { key: 'data', label: ['Data en software', 'Data and software'], sub: ['Tabellen, databanken, grafieken en programma’s', 'Tables, databases, charts and programs'], icon: 'grid' },
  { key: 'maken', label: ['Robots en slim huis', 'Robots and smart home'], sub: ['Bordjes, sensoren, robotauto en wifi zonder cloud', 'Boards, sensors, robot car and wifi without a cloud'], icon: 'route' },
];

export interface AdviesItem {
  soort: 'pad' | 'route';
  key: string;
  maat?: Maat;
  reden: Words;
}

export interface KeuzeAdvies {
  hoofd: AdviesItem;
  ook: AdviesItem;
}

/** Geeft één duidelijk primair advies en één passend alternatief op basis van manier en interesse. */
export function kiesStart(manier: Manier, interesse: Interesse): KeuzeAdvies {
  if (manier === 'werk') {
    if (interesse === 'ai') return {
      hoofd: { soort: 'route', key: 'ai-op-het-werk', maat: 'kort', reden: ['De kern van AI, verzinnen, privacy en menselijk toezicht in ongeveer één uur.', 'The core of AI, making things up, privacy and human oversight in about one hour.'] },
      ook: { soort: 'route', key: 'digitaal-veilig', maat: 'kort', reden: ['Sluit direct aan met veilig inloggen, nepberichten en de cloud.', 'Connects straight away with safe login, fake messages and the cloud.'] },
    };
    if (interesse === 'veilig') return {
      hoofd: { soort: 'route', key: 'digitaal-veilig', maat: 'kort', reden: ['Nepberichten, wachtwoorden, passkeys, het slotje en gijzelsoftware op een rij.', 'Fake messages, passwords, passkeys, the padlock and ransomware side by side.'] },
      ook: { soort: 'route', key: 'beveiliging', maat: 'kort', reden: ['Als je ook de techniek achter versleuteling en aanvallen wilt zien.', 'If you also want to see the technology behind encryption and attacks.'] },
    };
    if (interesse === 'data') return {
      hoofd: { soort: 'route', key: 'data-begrijpen', maat: 'kort', reden: ['Van bestanden en tekens tot databanken, grafieken en valkuilen met cijfers.', 'From files and characters to databases, charts and traps with figures.'] },
      ook: { soort: 'route', key: 'hoe-software-werkt', maat: 'kort', reden: ['Laat zien hoe apps, servers en code van AI in elkaar zitten.', 'Shows how apps, servers and AI-written code fit together.'] },
    };
    if (interesse === 'apparaten') return {
      hoofd: { soort: 'route', key: 'energie-en-slim-wonen', maat: 'kort', reden: ['Volg stroom van zonnepanelen en het stroomnet tot de slimme meter in huis.', 'Follow power from solar panels and the grid to the smart meter at home.'] },
      ook: { soort: 'route', key: 'datacenters', maat: 'kort', reden: ['Laat zien waar het internet draait en hoeveel stroom dat kost.', 'Shows where the internet runs and how much power it uses.'] },
    };
    if (interesse === 'rekenen') return {
      hoofd: { soort: 'route', key: 'computerwetenschap', maat: 'kort', reden: ['De grote ideeën onder elke computer in korte, heldere lessen.', 'The big ideas under every computer in short, clear lessons.'] },
      ook: { soort: 'route', key: 'hoe-software-werkt', maat: 'kort', reden: ['Van opdrachten in een processor tot software laten maken met AI.', 'From instructions in a processor to making software with AI.'] },
    };
    return {
      hoofd: { soort: 'route', key: 'hoe-software-werkt', maat: 'kort', reden: ['Begrijp hoe programma’s, apps en AI-code werken zonder zelf alles te hoeven bouwen.', 'Understand how programs, apps and AI code work without having to build everything yourself.'] },
      ook: { soort: 'route', key: 'energie-en-slim-wonen', maat: 'kort', reden: ['Van meten met sensoren tot slimme apparaten in eigen wifi.', 'From measuring with sensors to smart devices on your own wifi.'] },
    };
  }

  if (manier === 'bouwen') {
    if (interesse === 'rekenen') return {
      hoofd: { soort: 'pad', key: 'computer', reden: ['De hoofdroute van Schakel: van één lampje op een prikbord tot een eigen 8-bit computer.', 'The main path of Schakel: from one light on a breadboard to your own 8-bit computer.'] },
      ook: { soort: 'pad', key: 'samenstellen', reden: ['Zelf veilig een echte pc in elkaar zetten en opstarten.', 'Safely put together and start a real PC yourself.'] },
    };
    if (interesse === 'maken') return {
      hoofd: { soort: 'pad', key: 'sensoren', reden: ['Bouw slimme apparaatjes met sensoren, een ventilator, pompje en codeslot.', 'Build smart devices with sensors, a fan, pump and code lock.'] },
      ook: { soort: 'pad', key: 'esp32', reden: ['Maak een slim apparaat op je eigen wifi zonder cloud.', 'Make a smart device on your own wifi without a cloud.'] },
    };
    if (interesse === 'apparaten') return {
      hoofd: { soort: 'pad', key: 'samenstellen', reden: ['Alle onderdelen van een pc veilig op hun plek zetten en langer laten meegaan.', 'Fit every part of a PC safely and make it last longer.'] },
      ook: { soort: 'pad', key: 'pico', reden: ['Stuur met een kleine Raspberry Pi Pico lampjes, knoppen en een lichtsensor op je prikbord aan.', 'Control lights, buttons and a light sensor on your breadboard with a Raspberry Pi Pico.'] },
    };
    if (interesse === 'ai') return {
      hoofd: { soort: 'pad', key: 'ai', reden: ['Alles op het scherm, plus twee echte prikbord-bouwlessen van een neuron.', 'Everything on screen, plus two real breadboard build lessons of a neuron.'] },
      ook: { soort: 'pad', key: 'computer', reden: ['Bouw eerst zelf de schakelingen waarop elke computer en AI draait.', 'First build the circuits on which every computer and AI runs.'] },
    };
    if (interesse === 'veilig') return {
      hoofd: { soort: 'pad', key: 'netwerk', reden: ['Inclusief de echte bouwles waarin je een berichtje bit voor bit over één draad stuurt.', 'Includes the real build lesson where you send a message bit by bit over one wire.'] },
      ook: { soort: 'pad', key: 'esp32', reden: ['Bouw slimme apparaten op je eigen thuisnetwerk zonder cloud.', 'Build smart devices on your own home network without a cloud.'] },
    };
    return {
      hoofd: { soort: 'pad', key: 'sensoren', reden: ['Meet zelf temperatuur en vocht, log je metingen en maak er een echte grafiek van.', 'Measure temperature and moisture yourself, log readings and turn them into a real chart.'] },
      ook: { soort: 'pad', key: 'programmeren', reden: ['Programmeer een micro:bit met blokken en Python op het scherm en op het echte bordje.', 'Program a micro:bit with blocks and Python on screen and on the real board.'] },
    };
  }

  /* Op het scherm */
  if (interesse === 'ai') return {
    hoofd: { soort: 'pad', key: 'ai', reden: ['Van je eerste cijferherkenner en één neuron tot taalmodellen en een eigen netwerk.', 'From your first digit recogniser and one neuron to language models and your own network.'] },
    ook: { soort: 'route', key: 'ai-van-chip-tot-chatbot', maat: 'volledig', reden: ['Koppelt AI direct aan de schakelaars en videokaarten eronder.', 'Connects AI straight to the switches and graphics cards underneath.'] },
  };
  if (interesse === 'veilig') return {
    hoofd: { soort: 'pad', key: 'netwerk', reden: ['Volg berichten van draad tot zeekabel en leer nepberichten, wachtwoorden en passkeys doorzien.', 'Follow messages from wire to sea cable and learn to see through scams, passwords and passkeys.'] },
    ook: { soort: 'route', key: 'beveiliging', maat: 'volledig', reden: ['Alle beveiligingslessen uit meerdere paden bij elkaar.', 'All security lessons from multiple paths brought together.'] },
  };
  if (interesse === 'apparaten') return {
    hoofd: { soort: 'pad', key: 'apparaten', reden: ['Van geluid, radio en schermen tot het stroomnet, de slimme meter en je telefoon van binnen.', 'From sound, radio and screens to the power grid, smart meter and the inside of your phone.'] },
    ook: { soort: 'route', key: 'energie-en-slim-wonen', maat: 'volledig', reden: ['Specifiek gericht op energie, accu’s, zonnepanelen en slim regelen.', 'Focused specifically on energy, batteries, solar panels and smart control.'] },
  };
  if (interesse === 'data') return {
    hoofd: { soort: 'route', key: 'data-begrijpen', maat: 'volledig', reden: ['Bestanden, Unicode, databanken, grafieken, inpakken en scherp naar cijfers kijken.', 'Files, Unicode, databases, charts, packing and looking sharply at figures.'] },
    ook: { soort: 'route', key: 'computerwetenschap', maat: 'volledig', reden: ['De wiskundige en logische ideeën achter data en algoritmes.', 'The mathematical and logical ideas behind data and algorithms.'] },
  };
  if (interesse === 'maken') return {
    hoofd: { soort: 'pad', key: 'programmeren', reden: ['Probeer blokken en Python meteen uit op een virtuele micro:bit op je scherm.', 'Try blocks and Python right away on a virtual micro:bit on screen.'] },
    ook: { soort: 'pad', key: 'robots', reden: ['Bestuur een virtuele robotauto door doolhoven en langs zwarte lijnen.', 'Drive a virtual robot car through mazes and along black lines.'] },
  };
  return {
    hoofd: { soort: 'pad', key: 'computer', reden: ['Alles werkt ook direct op je scherm in 3D: van het eerste lampje tot een werkende computer.', 'Everything works straight on screen in 3D too: from the first light to a working computer.'] },
    ook: { soort: 'route', key: 'computerwetenschap', maat: 'volledig', reden: ['Als je vooral de ideeën achter bits, logica en algoritmes wilt verkennen.', 'If you mainly want to explore the ideas behind bits, logic and algorithms.'] },
  };
}
