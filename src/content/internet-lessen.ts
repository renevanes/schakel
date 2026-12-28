/**
 * Het internet van binnen: het vierde deel van Netwerk en veiligheid (plan Hoe apparaten werken, 15 dec 2026),
 * en de les Hoe een website werkt in deel 1. Kabels, glasvezel, zeekabels, zendmasten, bellen, satellieten en datacenters.
 * De proefjes staan in internet.ts, de rekenregels in netwerk-core.ts. Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Hoe een website werkt: de stappen van adres tot pagina. */
export const WEB_STAPPEN: Words[] = [
  ['Je typt het adres van de website', 'You type the address of the website'],
  ['Het adresboek van het internet zoekt het nummer van de server op', 'The address book of the internet looks up the number of the server'],
  ['Je browser vraagt de server om de pagina', 'Your browser asks the server for the page'],
  ['De server stuurt de tekst van de pagina terug', 'The server sends back the text of the page'],
  ['Je browser vraagt ook de plaatjes en de opmaak op', 'Your browser also asks for the pictures and the layout'],
  ['Je browser tekent de pagina op je scherm', 'Your browser draws the page on your screen'],
];
/** Koper en glasvezel: een film van 1 gigabyte (8000 megabit) over een verbinding van zoveel megabit per seconde. */
export const DOWNLOAD_MBIT = 8000;
export const DOWNLOAD_RONDES: { wat: Words; mbit: number }[] = [
  { wat: ['Over een oude telefoondraad van 50 megabit per seconde', 'Over an old telephone wire of 50 megabits per second'], mbit: 50 },
  { wat: ['Over glasvezel van 1000 megabit per seconde', 'Over fibre of 1000 megabits per second'], mbit: 1000 },
  { wat: ['Over een tv-kabel van 100 megabit per seconde', 'Over a TV cable of 100 megabits per second'], mbit: 100 },
];
export const DOWNLOAD_KEUZES = [8, 16, 80, 160];
/** Zeekabels: licht in glas gaat zo’n 200 kilometer per milliseconde. */
export const KABEL_RONDES: { wat: Words; km: number }[] = [
  { wat: ['Van Amsterdam naar Londen: 400 kilometer kabel', 'From Amsterdam to London: 400 kilometres of cable'], km: 400 },
  { wat: ['Van Amsterdam naar New York: 6000 kilometer kabel', 'From Amsterdam to New York: 6000 kilometres of cable'], km: 6000 },
  { wat: ['Van Amsterdam naar Sydney: 20 000 kilometer kabel', 'From Amsterdam to Sydney: 20,000 kilometres of cable'], km: 20000 },
];
export const KABEL_KEUZES = [2, 30, 100, 300];
/** Zendmasten: één cel deelt 1000 megabit per seconde met iedereen die er tegelijk iets doet. */
export const CEL_MBIT = 1000;
export const CEL_RONDES = [10, 100, 1000];
export const CEL_KEUZES = [1, 10, 100, 1000];
/** Wat er gebeurt als je belt. */
export const BEL_STAPPEN: Words[] = [
  ['De microfoon maakt van je stem een golf', 'The microphone turns your voice into a wave'],
  ['De telefoon meet de golf en zet hem om in getallen en maakt die klein', 'The phone measures the wave and turns it into numbers and makes them small'],
  ['De getallen gaan in pakketjes over de radio naar de mast', 'The numbers go in packets over the radio to the mast'],
  ['Het netwerk zoekt op bij welke mast de ander is', 'The network looks up which mast the other person is at'],
  ['Die mast stuurt de pakketjes naar de telefoon van de ander', 'That mast sends the packets to the other person’s phone'],
  ['Die telefoon maakt er weer geluid van', 'That phone turns them back into sound'],
];
/** Satellieten: heen en terug is vier keer de hoogte (jij naar satelliet naar grondstation, en terug), 300 kilometer per milliseconde. */
export const SAT_RONDES: { wat: Words; km: number }[] = [
  { wat: ['Een satelliet die stil boven de evenaar hangt, op 36 000 kilometer', 'A satellite that hangs still above the equator, at 36,000 kilometres'], km: 36000 },
  { wat: ['Een satelliet in een lage baan, op 550 kilometer', 'A satellite in a low orbit, at 550 kilometres'], km: 550 },
  { wat: ['Een satelliet op 1200 kilometer', 'A satellite at 1200 kilometres'], km: 1200 },
];
export const SAT_KEUZES = [7, 16, 120, 480];
/** Wat staat er in een datacenter? */
export const DC_DINGEN: { what: Words; yes: boolean }[] = [
  { what: ['Rekken vol platte computers zonder scherm', 'Racks full of flat computers without screens'], yes: true },
  { what: ['Bij elke computer een eigen scherm en toetsenbord', 'A screen and keyboard for every computer'], yes: false },
  { what: ['Kasten vol accu’s en een grote dieselmotor voor als de stroom uitvalt', 'Cabinets full of batteries and a big diesel engine for when the power fails'], yes: true },
  { what: ['Koelers die de warmte naar buiten brengen', 'Coolers that carry the heat outside'], yes: true },
  { what: ['Een bureau met een stoel voor elke computer', 'A desk with a chair for every computer'], yes: false },
  { what: ['Dikke bundels glasvezel naar de buitenwereld', 'Thick bundles of fibre to the outside world'], yes: true },
];
/** Koelen en stroom: in megawatt. */
export const DC_RONDES: { wat: Words; goed: number }[] = [
  { wat: ['De computers gebruiken 10 megawatt, de koeling en de rest nog 5. Hoeveel is dat samen?', 'The computers use 10 megawatts, the cooling and the rest another 5. How much is that together?'], goed: 15 },
  { wat: ['Met koude buitenlucht kost de koeling en de rest nog maar 2 megawatt. Hoeveel is het dan samen?', 'With cold outside air, the cooling and the rest cost only 2 megawatts. How much is it together then?'], goed: 12 },
  { wat: ['Hoeveel van die 12 megawatt wordt uiteindelijk warmte?', 'How much of those 12 megawatts ends up as heat?'], goed: 12 },
];
export const DC_KEUZES = [5, 10, 12, 15];
/** De cloud: gebeurt dit ver weg in een datacenter, of op je eigen apparaat? */
export const CLOUD_DINGEN: { what: Words; yes: boolean }[] = [
  { what: ['Een reservekopie van je foto’s', 'A backup of your photos'], yes: true },
  { what: ['De wekker op je telefoon', 'The alarm clock on your phone'], yes: false },
  { what: ['Een film die je streamt', 'A film you stream'], yes: true },
  { what: ['De rekenmachine-app zonder internet', 'The calculator app without internet'], yes: false },
  { what: ['Een gedeeld document waar je samen in typt', 'A shared document you type in together'], yes: true },
  { what: ['Een zaklamp aanzetten', 'Switching on a torch'], yes: false },
];


