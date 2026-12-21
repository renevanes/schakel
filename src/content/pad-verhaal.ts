/**
 * Het verhaal voor de andere paden (Rene, 14 dec 2026: "blauwdruk overal").
 * Elk pad begint, net als Computer bouwen, met drie korte kijklessen zonder spullen: alle drie over de grote ideeën
 * van het pad, nooit over de route zelf (Rene, 14 dec 2026). Het lesscherm is renderKijkLesson uit pc.ts; de proefjes staan in src/verhaal.ts.
 * Een proefje is een sorteerspel, een volgordespel of een eigen proefje (wielen, pin).
 * Teksten staan als [Nederlands, Engels], net als in verhaal-lessen.ts.
 */
import { naarKijkles } from '../lessen/les';
import { LESSEN as VERHAAL_PROGRAMMEREN } from '../lessen/maken/verhaal-programmeren';
import { LESSEN as VERHAAL_ROBOTS } from '../lessen/maken/verhaal-robots';
import { LESSEN as VERHAAL_SENSOREN } from '../lessen/maken/verhaal-sensoren';
import { LESSEN as VERHAAL_PICO } from '../lessen/maken/verhaal-pico';
import { LESSEN as VERHAAL_ESP32 } from '../lessen/maken/verhaal-esp32';
import { LESSEN as VERHAAL_SAMENSTELLEN } from '../lessen/pc-samenstellen/verhaal';
import { LESSEN as VERHAAL_NETWERK } from '../lessen/netwerk/verhaal';
import type { PcLesson, Words } from './pc-lessen';
import { APPARATEN_VERHAAL } from './pad-verhaal-apparaten';
import { BEVEILIGING_VERHAAL } from './pad-verhaal-beveiliging';
import { RUIMTEVAART_VERHAAL } from './pad-verhaal-ruimtevaart';
import { ENERGIE_VERHAAL } from './pad-verhaal-energie';
import { WISKUNDE_VERHAAL } from './pad-verhaal-wiskunde';
import { AI_BINNEN_VERHAAL, AI_BOUWEN_VERHAAL, AI_GEBRUIKEN_VERHAAL, AI_WERELD_VERHAAL, AI_WERK_VERHAAL } from './pad-verhaal-ai';
import { order } from './kijk-vragen';

/** Het hoofdstuk Het verhaal per pad, met een eigen nummer. */
export const PAD_VERHAAL_IDS = { programmeren: 19, robots: 20, sensoren: 21, pico: 22, esp32: 23, samenstellen: 24, netwerk: 25, apparaten: 28, beveiliging: 36, ruimtevaart: 37, energie: 41, wiskunde: 45, 'ai-binnen': 47, 'ai-bouwen': 48, 'ai-gebruiken': 49, 'ai-wereld': 50, 'ai-werk': 51 } as const;
export type VerhaalPad = keyof typeof PAD_VERHAAL_IDS;

/** Een proefje in Het verhaal. */
export type Proef =
  | { soort: 'sorteer'; vraag: Words; bakken: Words[]; items: [Words, number][] }
  | { soort: 'volgorde'; stappen: Words[] }
  | { soort: 'wielen' }
  | { soort: 'pin' };

/** Rekenwerk voor de proefjes (zonder scherm, ook in de tests). */
/** Een vaste, door elkaar gehusselde volgorde (elke keer hetzelfde), nooit de goede volgorde zelf. */
export function shuffled(n: number): number[] {
  const out = Array.from({ length: n }, (_, i) => i);
  let seed = n * 7 + 3;
  for (let i = n - 1; i > 0; i--) { seed = (seed * 9301 + 49297) % 233280; const j = Math.floor((seed / 233280) * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  if (out.every((x, i) => x === i)) out.reverse();
  return out;
}


/** Twee wielen: wat de robotauto doet bij elke stand van het linker- en rechterwiel. */
export type Wiel = -1 | 0 | 1;
export function beweging(l: Wiel, r: Wiel): 'stil' | 'rechtdoor' | 'achteruit' | 'bocht-links' | 'bocht-rechts' | 'draai' {
  if (l === 0 && r === 0) return 'stil';
  if (l === r) return l > 0 ? 'rechtdoor' : 'achteruit';
  if (l === -r) return 'draai';
  return r > l ? 'bocht-links' : 'bocht-rechts';
}

type Card = PcLesson['cards'][number];
const card = (h: Words, p: Words, bouwer: Words, maker: Words): Card => ({ h, p, levels: { bouwer, maker } });

/** titel: wat het eerste hoofdstuk uitlegt (Rene, 14 dec 2026: "Het verhaal" is een rare titel). */
export interface PadVerhaal { pad: VerhaalPad; id: number; titel: Words; sub: Words; lessons: PcLesson[]; proeven: Record<string, Proef>; end: Words }

/* ---------------------------------------------------------------- Programmeren */
const PROGRAMMEREN: PadVerhaal = {
  pad: 'programmeren', id: PAD_VERHAAL_IDS.programmeren, titel: ['Wat een programma doet', 'What a program does'],
  sub: ['Wat een programma is, wat een bordje kan en hoe programmeertalen ontstonden', 'What a program is, what a board can do and how programming languages came about'],
  end: ['Je weet nu wat een programma is en wat een bordje kan meten en laten zien. In het volgende hoofdstuk zet je je eerste programma op een micro:bit.', 'You now know what a program is and what a board can measure and show. In the next chapter you put your first program on a micro:bit.'],
  proeven: {
    'pv-dobbelsteen': { soort: 'volgorde', stappen: [
      ['Wacht tot iemand het bordje schudt', 'Wait until someone shakes the board'],
      ['Kies een getal van 1 tot en met 6', 'Pick a number from 1 to 6'],
      ['Laat het getal zien op de lampjes', 'Show the number on the lights'],
      ['Begin weer bij het wachten', 'Start again at the waiting'],
    ] },
    'pv-in-uit': { soort: 'sorteer', vraag: ['Is dit invoer, verwerken of uitvoer?', 'Is this input, processing or output?'], bakken: [['Invoer', 'Input'], ['Verwerken', 'Processing'], ['Uitvoer', 'Output']], items: [
      [['Je drukt op knop A', 'You press button A'], 0],
      [['Je schudt het bordje', 'You shake the board'], 0],
      [['Het bordje meet hoe licht het is', 'The board measures how light it is'], 0],
      [['Als het donker is, kies dan het maantje', 'If it is dark, choose the moon'], 1],
      [['Tel één op bij de score', 'Add one to the score'], 1],
      [['Een hartje op de 25 lampjes', 'A heart on the 25 lights'], 2],
      [['Een piepje uit het luidsprekertje', 'A beep from the little speaker'], 2],
    ] },
    'pv-programmeren-talen': { soort: 'volgorde', stappen: [
      ['Ada Lovelace schrijft een rekenvoorschrift voor een machine van tandwielen', 'Ada Lovelace writes a calculation recipe for a machine of gears'],
      ['Programma’s als gaatjes in kaarten en schakelaars', 'Programs as holes in cards and switches'],
      ['Fortran: een formule schrijven zoals in een rekenboek', 'Fortran: writing a formula like in a maths book'],
      ['Blokken die in elkaar klikken, zoals in Scratch', 'Blocks that click together, as in Scratch'],
      ['Een AI-model schrijft code mee, en jij controleert het', 'An AI model helps write code, and you check it'],
    ] },
  },
  lessons: VERHAAL_PROGRAMMEREN.map(naarKijkles),
};

/* ---------------------------------------------------------------- Robots */
const ROBOTS: PadVerhaal = {
  pad: 'robots', id: PAD_VERHAAL_IDS.robots, titel: ['Wat een robot is', 'What a robot is'],
  sub: ['Wat een robot is, hoe hij beweegt en hoe hij weet waar hij is', 'What a robot is, how it moves and how it knows where it is'],
  end: ['Je weet nu dat een robot meet, beslist en beweegt, en hoe twee wielen hem laten sturen. In het volgende hoofdstuk laat je je robotauto rijden.', 'You now know that a robot measures, decides and moves, and how two wheels let it steer. In the next chapter you make your robot car drive.'],
  proeven: {
    'pv-robot-rondje': { soort: 'sorteer', vraag: ['Is dit meten, beslissen of bewegen?', 'Is this measuring, deciding or moving?'], bakken: [['Meten', 'Measure'], ['Beslissen', 'Decide'], ['Bewegen', 'Move']], items: [
      [['De afstandsmeter hoort een echo', 'The distance meter hears an echo'], 0],
      [['De lijnsensor ziet zwart', 'The line sensor sees black'], 0],
      [['Als de muur dichterbij is dan 10 cm: stop', 'If the wall is closer than 10 cm: stop'], 1],
      [['Kies links of rechts', 'Choose left or right'], 1],
      [['De linkermotor draait', 'The left motor turns'], 2],
      [['Beide wielen staan stil', 'Both wheels stand still'], 2],
    ] },
    'pv-wielen': { soort: 'wielen' },
    'pv-robots-plek': { soort: 'sorteer', vraag: ['Werkt dit binnen, buiten of allebei?', 'Does this work indoors, outdoors or both?'], bakken: [['Binnen', 'Indoors'], ['Buiten', 'Outdoors'], ['Allebei', 'Both']], items: [
      [['Een lijn op de vloer volgen', 'Following a line on the floor'], 0],
      [['De afstand tot de muur van de gang meten', 'Measuring the distance to the wall of the hallway'], 0],
      [['Signalen van satellieten opvangen', 'Picking up signals from satellites'], 1],
      [['Tellen hoe vaak de wielen ronddraaien', 'Counting how often the wheels turn'], 2],
      [['Meten hoeveel de robot draait', 'Measuring how much the robot turns'], 2],
    ] },
  },
  lessons: VERHAAL_ROBOTS.map(naarKijkles),
};

/* ---------------------------------------------------------------- Sensoren */
const SENSOREN: PadVerhaal = {
  pad: 'sensoren', id: PAD_VERHAAL_IDS.sensoren, titel: ['Meten en zelf regelen', 'Measuring and controlling'],
  sub: ['Hoe een apparaat meet, er een getal van maakt en zelf iets regelt', 'How a device measures, turns it into a number and controls something by itself'],
  end: ['Je weet nu hoe een apparaat meet en zelf iets aan- en uitzet. In het volgende hoofdstuk lees je je eerste sensor uit.', 'You now know how a device measures and switches something on and off by itself. In the next chapter you read your first sensor.'],
  proeven: {
    'pv-meten-doen': { soort: 'sorteer', vraag: ['Meet dit onderdeel iets, of doet het iets?', 'Does this part measure something, or does it do something?'], bakken: [['Meet (sensor)', 'Measures (sensor)'], ['Doet (actuator)', 'Does (actuator)']], items: [
      [['Een thermometer', 'A thermometer'], 0],
      [['Een vochtmeter in de grond', 'A moisture meter in the soil'], 0],
      [['Een deurcontact met een magneetje', 'A door contact with a little magnet'], 0],
      [['Een lichtsensor', 'A light sensor'], 0],
      [['Een ventilator', 'A fan'], 1],
      [['Een pompje', 'A little pump'], 1],
      [['Een servo die een slagboom draait', 'A servo that turns a barrier'], 1],
      [['Een zoemer', 'A buzzer'], 1],
    ] },
    'pv-thermostaat': { soort: 'volgorde', stappen: [
      ['Meet de temperatuur', 'Measure the temperature'],
      ['Vergelijk de meting met de grens', 'Compare the reading with the limit'],
      ['Zet de verwarming aan of uit', 'Switch the heating on or off'],
      ['Wacht even', 'Wait a moment'],
      ['Begin weer bij meten', 'Start again at measuring'],
    ] },
    'pv-sensoren-keten': { soort: 'volgorde', stappen: [
      ['Het wordt warmer in de kamer', 'The room gets warmer'],
      ['De weerstand van de sensor verandert', 'The resistance of the sensor changes'],
      ['De spanning in het midden van de spanningsdeler verandert', 'The voltage in the middle of the voltage divider changes'],
      ['De omzetter maakt van de spanning een getal', 'The converter turns the voltage into a number'],
      ['Het programma rekent het getal om naar graden', 'The program converts the number into degrees'],
    ] },
  },
  lessons: VERHAAL_SENSOREN.map(naarKijkles),
};

/* ---------------------------------------------------------------- Pico */
const PICO: PadVerhaal = {
  pad: 'pico', id: PAD_VERHAAL_IDS.pico, titel: ['Een computer op één chip', 'A computer on one chip'],
  sub: ['Een computertje op één chip, Python, en een lampje half aan', 'A tiny computer on one chip, Python, and a light half on'],
  end: ['Je weet nu wat een Pico is, wat een pin doet en hoe Python er opdrachten aan geeft. In het volgende hoofdstuk zet je hem op je prikbord.', 'You now know what a Pico is, what a pin does and how Python gives it instructions. In the next chapter you put it on your breadboard.'],
  proeven: {
    'pv-pin': { soort: 'pin' },
    'pv-knipper': { soort: 'volgorde', stappen: [
      ['Haal het gereedschap voor pinnen erbij', 'Fetch the tools for pins'],
      ['Maak van pin GP15 een uitgang', 'Make pin GP15 an output'],
      ['Herhaal voor altijd wat hieronder staat', 'Repeat forever what is below'],
      ['Zet het lampje aan', 'Switch the light on'],
      ['Wacht een halve seconde', 'Wait half a second'],
      ['Zet het lampje uit en wacht weer', 'Switch the light off and wait again'],
    ] },
    'pv-pico-helderheid': { soort: 'sorteer', vraag: ['Hoe fel brandt het lampje?', 'How bright is the light?'], bakken: [['Fel', 'Bright'], ['Half', 'Half'], ['Zwak', 'Dim']], items: [
      [['Aan in 90 van elke 100 tikken', 'On for 90 of every 100 ticks'], 0],
      [['Aan in 50 van elke 100 tikken', 'On for 50 of every 100 ticks'], 1],
      [['Aan in 10 van elke 100 tikken', 'On for 10 of every 100 ticks'], 2],
      [['Altijd aan', 'Always on'], 0],
      [['Afwisselend even lang aan en uit', 'On and off for equal times, by turns'], 1],
      [['Aan in 5 van elke 100 tikken', 'On for 5 of every 100 ticks'], 2],
    ] },
  },
  lessons: VERHAAL_PICO.map(naarKijkles),
};

/* ---------------------------------------------------------------- ESP32 */
const ESP32: PadVerhaal = {
  pad: 'esp32', id: PAD_VERHAAL_IDS.esp32, titel: ['Een bordje op je wifi', 'A board on your wifi'],
  sub: ['Hoe een bordje op je wifi komt, waarom zonder cloud en hoe het zuinig blijft', 'How a board joins your wifi, why without a cloud and how it saves power'],
  end: ['Je weet nu hoe een bordje op je wifi komt en waarom je het zonder cloud bouwt. In het volgende hoofdstuk zet je je eerste programma op de ESP32.', 'You now know how a board joins your wifi and why you build it without a cloud. In the next chapter you put your first program on the ESP32.'],
  proeven: {
    'pv-wifi': { soort: 'volgorde', stappen: [
      ['Het bordje zet zijn radio aan', 'The board switches its radio on'],
      ['Het zoekt je wifi op naam', 'It looks for your wifi by name'],
      ['Het geeft het wachtwoord', 'It gives the password'],
      ['De router geeft het een adres', 'The router gives it an address'],
      ['Je telefoon vraagt de pagina op dat adres', 'Your phone asks for the page at that address'],
      ['Het bordje stuurt de pagina terug', 'The board sends the page back'],
    ] },
    'pv-cloud': { soort: 'sorteer', vraag: ['Blijft dit in huis, of gaat het naar een bedrijf?', 'Does this stay at home, or does it go to a company?'], bakken: [['Blijft thuis', 'Stays at home'], ['Gaat naar buiten', 'Goes outside']], items: [
      [['Je ESP32 laat de meting op een eigen webpagina zien', 'Your ESP32 shows the reading on its own web page'], 0],
      [['Je telefoon zet in je eigen wifi het lampje van je ESP32 aan', 'Your phone switches on your ESP32’s light in your own wifi'], 0],
      [['Een slimme lamp die je bedient met de app van de fabrikant', 'A smart lamp that you control with the maker’s app'], 1],
      [['Een camera die beelden naar een server stuurt', 'A camera that sends images to a server'], 1],
      [['Een spraakassistent die je stem opstuurt om hem te verstaan', 'A voice assistant that sends your voice away to understand it'], 1],
      [['Een thermometer die alleen in je eigen wifi zegt hoe warm het is', 'A thermometer that only says how warm it is in your own wifi'], 0],
    ] },
    'pv-esp32-stroom': { soort: 'sorteer', vraag: ['Kost dit veel of weinig stroom?', 'Does this use a lot or little power?'], bakken: [['Veel stroom', 'A lot of power'], ['Weinig stroom', 'Little power']], items: [
      [['Een bericht over wifi versturen', 'Sending a message over wifi'], 0],
      [['Verbinding zoeken met de router', 'Looking for a connection with the router'], 0],
      [['Diep slapen met alleen een klokje aan', 'Sleeping deeply with only a little clock on'], 1],
      [['Een meting doen en meteen weer slapen', 'Taking a reading and going back to sleep right away'], 1],
      [['Elke seconde een bericht sturen, ook als er niets veranderd is', 'Sending a message every second, even if nothing changed'], 0],
      [['Alleen zenden als de temperatuur echt verandert', 'Only sending when the temperature really changes'], 1],
    ] },
  },
  lessons: VERHAAL_ESP32.map(naarKijkles),
};

/* ---------------------------------------------------------------- Pc samenstellen */
const SAMENSTELLEN: PadVerhaal = {
  pad: 'samenstellen', id: PAD_VERHAAL_IDS.samenstellen, titel: ['Wat er in een pc zit', 'What is inside a PC'],
  sub: ['Wat er in een pc zit, wat bij elkaar past en wat er gebeurt bij het opstarten', 'What is inside a PC, what fits together and what happens at start-up'],
  end: ['Je weet nu wat elk onderdeel van een pc doet en waarom onderdelen bij elkaar moeten passen. In het volgende hoofdstuk zet je de pc in elkaar.', 'You now know what every part of a PC does and why parts have to fit together. In the next chapter you put the PC together.'],
  proeven: {
    'pv-pc-delen': { soort: 'sorteer', vraag: ['Wat doet dit onderdeel?', 'What does this part do?'], bakken: [['Rekent', 'Calculates'], ['Onthoudt zolang hij aan staat', 'Remembers while it is on'], ['Bewaart als hij uit staat', 'Keeps when it is off'], ['Geeft stroom of verbindt', 'Gives power or connects']], items: [
      [['De processor', 'The processor'], 0],
      [['De videokaart', 'The graphics card'], 0],
      [['Het werkgeheugen (RAM)', 'The working memory (RAM)'], 1],
      [['De SSD', 'The SSD'], 2],
      [['De voeding', 'The power supply'], 3],
      [['Het moederbord', 'The motherboard'], 3],
    ] },
    'pv-past': { soort: 'sorteer', vraag: ['Past dit, of past het niet?', 'Does this fit, or not?'], bakken: [['Past', 'Fits'], ['Past niet', 'Does not fit']], items: [
      [['Een processor voor voetje AM5 op een moederbord met voetje AM5', 'A processor for socket AM5 on a motherboard with socket AM5'], 0],
      [['DDR5-geheugen in een moederbord dat DDR4 gebruikt', 'DDR5 memory in a motherboard that uses DDR4'], 1],
      [['Een voeding van 650 watt voor een pc die 400 watt vraagt', 'A 650-watt power supply for a PC that needs 400 watts'], 0],
      [['Een voeding van 300 watt voor een pc die 450 watt vraagt', 'A 300-watt power supply for a PC that needs 450 watts'], 1],
      [['Een videokaart van 33 cm in een kast met plek voor 30 cm', 'A 33 cm graphics card in a case with room for 30 cm'], 1],
      [['Een SSD voor een sleuf die precies zo heet op het moederbord', 'An SSD for a slot that has exactly that name on the motherboard'], 0],
    ] },
    'pv-samenstellen-opstarten': { soort: 'volgorde', stappen: [
      ['De voeding start en meldt dat de spanning goed is', 'The power supply starts and reports that the voltage is good'],
      ['De UEFI test of processor, geheugen en beeld werken', 'The UEFI tests whether processor, memory and display work'],
      ['De UEFI zoekt een schijf waarvan hij kan opstarten', 'The UEFI looks for a drive it can start from'],
      ['Het besturingssysteem laadt zijn kern en stuurprogramma’s', 'The operating system loads its core and device drivers'],
      ['Je ziet het bureaublad', 'You see the desktop'],
    ] },
  },
  lessons: VERHAAL_SAMENSTELLEN.map(naarKijkles),
};

/* ---------------------------------------------------------------- Netwerk */
const NETWERK: PadVerhaal = {
  pad: 'netwerk', id: PAD_VERHAAL_IDS.netwerk, titel: ['Hoe een bericht reist', 'How a message travels'],
  sub: ['Hoe een bericht reist, wie er mee kan kijken en hoe bits door koper, glas en lucht gaan', 'How a message travels, who can listen in and how bits go through copper, glass and air'],
  end: ['Je weet nu hoe een bericht in stukjes over het internet reist en waar het onderweg kwetsbaar is. In het volgende hoofdstuk stuur je zelf bits over een draad.', 'You now know how a message travels across the internet in pieces and where it is vulnerable on the way. In the next chapter you send bits over a wire yourself.'],
  proeven: {
    'pv-bericht': { soort: 'volgorde', stappen: [
      ['Je bericht wordt in pakketjes geknipt', 'Your message is cut into packets'],
      ['Elk pakketje krijgt het adres van de ontvanger', 'Every packet gets the address of the receiver'],
      ['Je router stuurt ze het internet op', 'Your router sends them onto the internet'],
      ['Routers onderweg sturen ze steeds verder', 'Routers on the way keep passing them on'],
      ['De ontvanger zet de pakketjes weer op volgorde', 'The receiver puts the packets back in order'],
    ] },
    'pv-veilig': { soort: 'sorteer', vraag: ['Is dit veilig, of moet je oppassen?', 'Is this safe, or should you watch out?'], bakken: [['Veilig', 'Safe'], ['Pas op', 'Watch out']], items: [
      [['Een lang wachtwoord dat je nergens anders gebruikt', 'A long password that you use nowhere else'], 0],
      [['Hetzelfde wachtwoord voor al je accounts', 'The same password for all your accounts'], 1],
      [['Een site met een slotje waarvan je het adres zelf intypte', 'A site with a padlock whose address you typed yourself'], 0],
      [['Een bericht: je account wordt vandaag geblokkeerd, klik snel hier', 'A message: your account will be blocked today, click here quickly'], 1],
      [['Een inlogcode op je telefoon die je zelf net aanvroeg', 'A login code on your phone that you just asked for yourself'], 0],
      [['Iemand die belt en om die inlogcode vraagt', 'Someone who calls and asks for that login code'], 1],
    ] },
    'pv-netwerk-kabel': { soort: 'sorteer', vraag: ['Gaat dit via koper, glas of radio?', 'Does this go over copper, glass or radio?'], bakken: [['Koper', 'Copper'], ['Glas', 'Glass'], ['Radio', 'Radio']], items: [
      [['De netwerkkabel van je pc naar de router', 'The network cable from your PC to the router'], 0],
      [['Een kabel op de bodem van de oceaan', 'A cable on the ocean floor'], 1],
      [['Je telefoon op wifi', 'Your phone on wifi'], 2],
      [['Een snelle aansluiting die als licht je huis binnenkomt', 'A fast connection that enters your home as light'], 1],
      [['Je telefoon op 4G in de trein', 'Your phone on 4G on the train'], 2],
      [['Een USB-kabel naar je printer', 'A USB cable to your printer'], 0],
    ] },
  },
  lessons: VERHAAL_NETWERK.map(naarKijkles),
};

export const PAD_VERHALEN: PadVerhaal[] = [PROGRAMMEREN, ROBOTS, SENSOREN, PICO, ESP32, SAMENSTELLEN, NETWERK, APPARATEN_VERHAAL, BEVEILIGING_VERHAAL, RUIMTEVAART_VERHAAL, ENERGIE_VERHAAL, WISKUNDE_VERHAAL, AI_BINNEN_VERHAAL, AI_BOUWEN_VERHAAL, AI_GEBRUIKEN_VERHAAL, AI_WERELD_VERHAAL, AI_WERK_VERHAAL];
/* Meer uitleg vóór de vragen (18 dec 2026): extra kaarten achter de kaarten die de les al had. */
/** Het hoofdstuk Het verhaal van een pad, voor nl.ts, en.ts en paths.ts. */
export const padVerhaalChapter = (v: PadVerhaal) => ({ key: String(v.id), title: v.titel, sub: v.sub, icon: 'story' });
export const padVerhaalOf = (slug: string): PadVerhaal | undefined => PAD_VERHALEN.find((v) => v.lessons.some((l) => l.slug === slug));
