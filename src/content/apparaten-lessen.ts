/**
 * Pad Hoe apparaten werken (keuze Rene, 15 dec 2026): kijklessen over geluid, radio, beeld, schermen, energie en
 * de apparaten om je heen. Eén hoofdstuk met delen (APP_PARTS), net als Hoe AI werkt; elk deel eindigt met een mijlpaal.
 * Elke les heeft uitleg op drie niveaus (levels: bouwer = Met vakwoorden, maker = Technisch), een tekening per kaart
 * (lesson-art-apparaten.ts), een eigen proefje (apparaten.ts, rekenregels in apparaten-core.ts) en vragen.
 * Teksten staan als [Nederlands, Engels].
 * De lessen staan per deel in apparaten/; hier staan de getallen voor de proefjes en komen de delen samen.
 */
import type { PcLesson, Words } from './pc-lessen';
import { GELUID_LESSEN } from './apparaten/geluid';
import { GELUID_ALS_GETALLEN_LESSEN } from './apparaten/geluid-als-getallen';
import { RADIO_LESSEN } from './apparaten/radio';
import { BEELD_LESSEN } from './apparaten/beeld';
import { TELEVISIE_LESSEN } from './apparaten/televisie-en-schermen';
import { ENERGIE_LESSEN } from './apparaten/energie';
import { MAGNETEN_LESSEN } from './apparaten/magneten-en-motoren';
import { IN_HUIS_LESSEN } from './apparaten/apparaten-in-huis';
import { WAAR_BEN_JE_LESSEN } from './apparaten/waar-ben-je';
import { TELEFOON_LESSEN } from './apparaten/je-telefoon-van-binnen';
import { SIGNALEN_LESSEN } from './apparaten/vakroute-signalen';
import { ENERGIE_VAK_LESSEN } from './apparaten/vakroute-energie';
import { LICHAAM_LESSEN } from './apparaten/kijken-in-je-lichaam';
import { KETEN_VIDEO_LES, SLIMME_METER_LES } from './keten-lessen';
import { MEER_OVERIG } from './meer-uitleg/overig';

export const APP_CHAPTER_ID = 29;
export const APP_CHAPTER = {
  key: String(APP_CHAPTER_ID),
  title: ['Hoe apparaten werken', 'How devices work'] as Words,
  sub: ['Geluid, radio, beeld en de apparaten om je heen, van trilling tot scherm', 'Sound, radio, pictures and the devices around you, from vibration to screen'] as Words,
  icon: 'sound',
};

/** De delen van het hoofdstuk, elk met een eigen mijlpaal op de padpagina (sleutel '29-1', '29-2' ...). */
export const APP_PARTS: { title: Words; sub: Words; first: string; nr?: number }[] = [
  { title: ['Geluid', 'Sound'], sub: ['Wat geluid is, hoe je oor werkt en hoe een luidspreker, een toon en een versterker werken', 'What sound is, how your ear works and how a loudspeaker, a tone and an amplifier work'], first: 'app-wat-geluid-is' },
  { title: ['Geluid als getallen', 'Sound as numbers'], sub: ['Hoe een golf getallen wordt, hoe die weer geluid worden en hoe een liedje klein genoeg wordt om te streamen', 'How a wave becomes numbers, how they become sound again and how a song gets small enough to stream'], first: 'app-meten-op-vaste-tijden' },
  { title: ['Radio', 'Radio'], sub: ['Golven zonder lucht, zender en draaggolf, AM en FM, afstemmen, de ontvanger, digitale radio en wifi', 'Waves without air, transmitter and carrier, AM and FM, tuning, the receiver, digital radio and wifi'], first: 'app-golven-zonder-lucht' },
  { title: ['Beeld', 'Pictures'], sub: ['Hoe je oog ziet, pixels, kleur uit drie lampjes, beweging, de camera en beeld kleiner maken', 'How your eye sees, pixels, colour from three lights, movement, the camera and making pictures smaller'], first: 'app-hoe-je-oog-ziet' },
  { title: ['Televisie en schermen', 'TV and screens'], sub: ['Lijn voor lijn, het beeldsignaal, LCD, OLED, beeld over een kabel, van uitzending tot stream en het aanraakscherm', 'Line by line, the video signal, LCD, OLED, pictures over a cable, from broadcast to stream and the touchscreen'], first: 'app-lijn-voor-lijn' },
  { title: ['Batterijen en accu’s', 'Batteries and rechargeables'], sub: ['Wat er in een batterij gebeurt, de accu, soorten batterijen en waarom een accu slijt', 'What happens inside a battery, the rechargeable battery, kinds of batteries and why a battery wears out'], first: 'app-wat-er-in-een-batterij-gebeurt' },
  { title: ['Stroom in huis', 'Power at home'], sub: ['Watt en kilowattuur, het stopcontact, veilig met stroom en de oplader', 'Watts and kilowatt-hours, the socket, safety with electricity and the charger'], first: 'app-watt-en-kilowattuur', nr: 13 },
  { title: ['Zon, wind en het stroomnet', 'Sun, wind and the power grid'], sub: ['Het stroomnet, zonnepanelen, windmolens, energie opslaan, het net in balans en de slimme meter', 'The power grid, solar panels, wind turbines, storing energy, a balanced grid and the smart meter'], first: 'app-het-stroomnet', nr: 14 },
  { title: ['Magneten en motoren', 'Magnets and motors'], sub: ['Hoe stroom een magneet maakt, hoe een motor draait, hoe een dynamo stroom maakt, hoe een motor precies naar een stand gaat en hoe een elektrische fiets en auto rijden', 'How current makes a magnet, how a motor turns, how a dynamo makes electricity, how a motor goes exactly to a position and how an e-bike and an electric car run'], first: 'app-stroom-maakt-een-magneet' },
  { title: ['Apparaten in huis', 'Appliances at home'], sub: ['Hoe de magnetron, de inductieplaat, de koelkast, de wasmachine en de afstandsbediening werken', 'How the microwave, the induction hob, the fridge, the washing machine and the remote control work'], first: 'app-de-magnetron' },
  { title: ['Waar ben je?', 'Where are you?'], sub: ['Hoe GPS je plek uitrekent, hoe sonar en radar met een echo meten en hoe je telefoon voelt hoe hij staat', 'How GPS works out your place, how sonar and radar measure with an echo and how your phone senses which way it is held'], first: 'app-gps-en-satellieten' },
  { title: ['Je telefoon van binnen', 'Inside your phone'], sub: ['Welke apparaten er samen in je telefoon zitten, hoe een foto in je galerij komt en hoe je met pas of telefoon betaalt', 'Which devices sit together in your phone, how a photo gets into your gallery and how you pay with a card or phone'], first: 'app-alles-in-je-zak' },
  { title: ['Kijken in je lichaam', 'Looking inside your body'], sub: ['De röntgenfoto, de echo, de MRI-scanner, je hartslag meten en het gehoorapparaat', 'The X-ray, the ultrasound scan, the MRI scanner, measuring your heartbeat and the hearing aid'], first: 'app-een-rontgenfoto', nr: 15 },
  { title: ['Signalen uitgerekend', 'Signals worked out'], sub: ['Decibel, golven uit elkaar halen, filters, modulatie, hoeveel bits erdoor passen en beeld in blokjes, met de sommen erbij', 'Decibels, taking waves apart, filters, modulation, how many bits fit through and pictures in blocks, with the sums'], first: 'app-vak-decibel-en-gehoor' },
  { title: ['Energie uitgerekend', 'Energy worked out'], sub: ['Een accu doorgerekend, verlies in de draad, een motor regelen en het beste punt van een zonnepaneel, met de sommen erbij', 'A battery worked out, loss in the wire, controlling a motor and the best point of a solar panel, with the sums included'], first: 'app-vak-accu-doorgerekend' },
];

/** Onweer: hoeveel seconden tussen bliksem en donder, per ronde van het proefje. */
export const ONWEER_SECONDEN = [3, 9, 6, 12];
/** Hoog en laag: de golven die je in het proefje namaakt, als [frequentie in hertz, uitslag 1 tot 5]. */
export const TOON_DOELEN: [number, number][] = [[200, 4], [600, 2], [400, 5]];
/** Veilig of te hard: geluiden met hun sterkte in decibel en hoe lang. */
export const OOR_GELUIDEN: { what: Words; db: number; uur: number }[] = [
  { what: ['Fluisteren in de bibliotheek, de hele middag', 'Whispering in the library, all afternoon'], db: 30, uur: 4 },
  { what: ['Een gesprek aan tafel, een uur lang', 'A conversation at the table, for an hour'], db: 60, uur: 1 },
  { what: ['Een avond bij een concert zonder oordopjes', 'An evening at a concert without earplugs'], db: 105, uur: 3 },
  { what: ['Een uur muziek met je koptelefoon op vol volume', 'An hour of music with your headphones at full volume'], db: 100, uur: 1 },
  { what: ['Een uur muziek op half volume', 'An hour of music at half volume'], db: 70, uur: 1 },
  { what: ['Een boormachine vlak bij je oor, de hele middag', 'A drill right next to your ear, all afternoon'], db: 95, uur: 4 },
];
/** Klankkleur: de klanken die je namaakt, als sterkte van grondtoon, tweede en derde boventoon (0 tot 4). */
export const KLANK_DOELEN: number[][] = [[4, 0, 2], [2, 3, 1]];
/** Versterker: het signaal uit de microfoon (volt) en de voeding (volt). */
export const VERSTERKER = { in: 0.3, voeding: 5 };
/** Meten op vaste tijden: de tonen die je moet vangen (hertz) en de meetsnelheden waaruit je kiest. */
export const MEET_TONEN = [1500, 3000, 7000, 15000];
export const MEET_KEUZES = [4000, 8000, 16000, 44100];
/** Bits per meting: de fout moet kleiner zijn dan dit deel van de uitslag. */
export const BITS_GRENS = 0.05;
/** Getallen terug naar geluid: de getallen (0 tot 15) die samen een stukje golf vormen. */
export const DAC_RIJ = [8, 13, 15, 10, 3];
/** Weglaten wat je niet hoort: stukjes van een liedje; weg = een MP3 laat het weg. */
export const MP3_DELEN: { what: Words; weg: boolean }[] = [
  { what: ['Een toon van 25 000 hertz', 'A tone of 25,000 hertz'], weg: true },
  { what: ['De zang van het liedje', 'The vocals of the song'], weg: false },
  { what: ['Een zacht tikje vlak naast een harde trommelslag', 'A soft tick right next to a loud drum beat'], weg: true },
  { what: ['De bas onder de muziek', 'The bass under the music'], weg: false },
  { what: ['Gesis dat zo zacht is dat niemand het hoort', 'Hiss so soft that nobody hears it'], weg: true },
  { what: ['Een zachte fluit in een stil stuk', 'A soft flute in a quiet part'], weg: false },
];
/** Muziek streamen: hoeveel seconden muziek er elke seconde binnenkomt (0 = in de tunnel). */
/** Golven zonder lucht: heeft de golf lucht nodig om te reizen? */
export const LUCHT_GOLVEN: { what: Words; lucht: boolean }[] = [
  { what: ['Het geluid van een trommel', 'The sound of a drum'], lucht: true },
  { what: ['Een radiozender', 'A radio station'], lucht: false },
  { what: ['Het licht van de zon', 'The light of the sun'], lucht: false },
  { what: ['Wifi in je huis', 'Wifi in your home'], lucht: false },
  { what: ['Je stem als je roept', 'Your voice when you call out'], lucht: true },
  { what: ['Een echo in een grot', 'An echo in a cave'], lucht: true },
];
/** Zender en draaggolf: golven (hertz) waarvoor je een antenne kiest, en de lengtes (meter) om uit te kiezen. */
export const ANTENNE_GOLVEN = [1000, 100e6, 2.4e9, 1e6];
export const ANTENNE_KEUZES = [0.0625, 1.5, 150, 150000];
/** AM en FM: de golven die je herkent. */
export const AMFM_RONDES: ('AM' | 'FM')[] = ['AM', 'FM', 'FM', 'AM'];
/** Afstemmen: spoel (microhenry) en de zenders (MHz) die je zoekt. */
export const AFSTEM_SPOEL = 0.1;
export const AFSTEM_ZENDERS = [89.3, 96.8, 104.1];
/** De ontvanger: de blokken in de goede volgorde. */
export const ONTVANGER_BLOKKEN: Words[] = [
  ['Antenne: vangt alle golven op', 'Antenna: picks up all waves'],
  ['Afstemkring: kiest één zender', 'Tuning circuit: picks one station'],
  ['Versterker: maakt de zender sterker', 'Amplifier: makes the station stronger'],
  ['Detector: haalt het geluid van de draaggolf', 'Detector: takes the sound off the carrier'],
  ['Versterker: maakt het geluid sterk genoeg', 'Amplifier: makes the sound strong enough'],
  ['Luidspreker: laat de lucht trillen', 'Loudspeaker: makes the air vibrate'],
];
/** Digitale radio: kilometers tot de zender waar de digitale radio wegvalt. */
export const KLIF_KM = 42;
/** Wifi, bluetooth en 5G: taken; hoog = een hoge frequentie past het best. */
export const HOOG_LAAG: { what: Words; hoog: boolean }[] = [
  { what: ['Een radiozender die heel het land moet bereiken', 'A radio station that must reach the whole country'], hoog: false },
  { what: ['Heel snel internet in één kamer', 'Very fast internet in one room'], hoog: true },
  { what: ['Een telefoon diep binnen in een kelder', 'A phone deep inside a cellar'], hoog: false },
  { what: ['Duizenden telefoons in één stadion', 'Thousands of phones in one stadium'], hoog: true },
  { what: ['Een signaal naar een schip ver op zee', 'A signal to a ship far out at sea'], hoog: false },
  { what: ['Een film binnenhalen in een paar seconden', 'Downloading a film in a few seconds'], hoog: true },
];
/** Hoe je oog ziet: doen vooral de staafjes het werk (true) of de kegeltjes? */
export const STAAF_KEGEL: { what: Words; staaf: boolean }[] = [
  { what: ['Een rode en een groene appel uit elkaar houden', 'Telling a red and a green apple apart'], staaf: false },
  { what: ['De weg vinden in een donkere kamer', 'Finding your way in a dark room'], staaf: true },
  { what: ['Kleine letters lezen', 'Reading small letters'], staaf: false },
  { what: ['Een zwak sterretje zien als je er net naast kijkt', 'Seeing a faint star when you look just beside it'], staaf: true },
  { what: ['Het blauw van de lucht zien', 'Seeing the blue of the sky'], staaf: false },
  { what: ['Bij maanlicht alles in grijs zien', 'Seeing everything in grey by moonlight'], staaf: true },
];
/** Pixels en scherpte: een telefoonscherm (millimeter breed, millimeter afstand) en de keuzes voor de breedte in pixels. */
export const SCHERP_SCHERM = { breedte: 70, afstand: 300 };
export const SCHERP_KEUZES = [90, 180, 360, 720, 1440];
/** Kleur uit rood, groen en blauw: de kleuren die je mengt (0 tot 255, in stappen van 51). */
export const RGB_DOELEN: { naam: Words; rgb: [number, number, number] }[] = [
  { naam: ['geel', 'yellow'], rgb: [255, 255, 0] },
  { naam: ['lichtblauw', 'light blue'], rgb: [0, 204, 255] },
  { naam: ['paars', 'purple'], rgb: [153, 0, 204] },
];
/** Een camera van binnen: de stappen in de goede volgorde. */
export const CAMERA_STAPPEN: Words[] = [
  ['Lens: buigt het licht tot een scherp beeld', 'Lens: bends the light into a sharp picture'],
  ['Opening: laat genoeg licht door', 'Opening: lets enough light through'],
  ['Filtertjes: elk puntje krijgt rood, groen of blauw', 'Filters: each dot gets red, green or blue'],
  ['Sensor: elk puntje meet het licht als lading', 'Sensor: each dot measures the light as charge'],
  ['Omzetter: maakt van elke lading een getal', 'Converter: turns each charge into a number'],
  ['Rekenen: kleuren bijrekenen en de foto inpakken', 'Calculating: working out colours and packing the photo'],
];
/** Beeld kleiner maken: paren beeldjes van 8 bij 8. Elk beeldje: plek van een bal van 2 bij 2 (kolom, rij) en of de lamp aan is. */
export const VIDEO_PAREN: { a: [number, number, boolean]; b: [number, number, boolean] }[] = [
  { a: [1, 3, false], b: [3, 3, false] },
  { a: [2, 2, false], b: [2, 2, false] },
  { a: [4, 4, false], b: [5, 4, false] },
  { a: [3, 1, false], b: [3, 1, true] },
];
/** Les Lijn voor lijn: het beeld dat het straaltje tekent, zes lijnen van zes puntjes (1 = licht). */
export const LIJN_BEELD = ['001100', '011110', '111111', '010010', '010010', '011110'];
/** Les Het beeldsignaal: per ronde drie lijnen om uit te kiezen (0 zwart, 1 grijs, 2 wit); het signaal hoort bij lijnen[goed]. */
export const SIGNAAL_RONDES: { lijnen: string[]; goed: number }[] = [
  { lijnen: ['00222200', '22000022', '22220000'], goed: 0 },
  { lijnen: ['20202020', '22002200', '02020202'], goed: 2 },
  { lijnen: ['00000000', '01122110', '22111100'], goed: 1 },
];
/** Les Het LCD-scherm: hoeveel licht er door moet (1 = alles), in deze volgorde. */
export const LCD_DOELEN = [1, 0, 0.5];
/** Les OLED en ledschermen: gaat de zin over OLED (true) of LCD (false)? */
export const OLED_LCD: { what: Words; oled: boolean }[] = [
  { what: ['Elk pixel geeft zelf licht', 'Each pixel gives off light itself'], oled: true },
  { what: ['Er brandt een lamp achter het hele scherm', 'A lamp shines behind the whole screen'], oled: false },
  { what: ['Een zwart pixel is helemaal uit', 'A black pixel is completely off'], oled: true },
  { what: ['Twee filters en vloeibare kristallen', 'Two filters and liquid crystals'], oled: false },
  { what: ['Het scherm kan buigen of oprollen', 'The screen can bend or roll up'], oled: true },
  { what: ['Zwart is eigenlijk donkergrijs', 'Black is actually dark grey'], oled: false },
];
/** Les Beeld over een draad: wat de kabel haalt en de keuzes. */
export const KABEL_GBIT = 18;
export const KABEL_BEELDEN: { naam: string; b: number; h: number }[] = [
  { naam: 'HD', b: 1280, h: 720 },
  { naam: 'Full HD', b: 1920, h: 1080 },
  { naam: '4K', b: 3840, h: 2160 },
];
export const KABEL_FPS = [30, 60, 120];
/** Les Van uitzending tot stream: de stappen in de goede volgorde. */
export const TV_STAPPEN: Words[] = [
  ['Camera’s en microfoons nemen op', 'Cameras and microphones record'],
  ['De regie kiest welk beeld je ziet', 'The control room chooses which picture you see'],
  ['Beeld en geluid worden ingepakt', 'Picture and sound are packed'],
  ['Mast, satelliet, kabel of internet verspreidt het', 'Mast, satellite, cable or internet distributes it'],
  ['Je ontvanger pakt het uit', 'Your receiver unpacks it'],
  ['Het scherm tekent het rij voor rij', 'The screen draws it row by row'],
];
/** Les Het aanraakscherm: de kruispunten om aan te raken, als [rij, kolom] vanaf 0 in een rooster van 6 bij 6. */
export const AANRAAK_DOELEN: [number, number][] = [[1, 4], [3, 2], [5, 0]];
/** Les Wat er in een batterij gebeurt: apparaten en de spanning die ze nodig hebben; elke cel geeft CEL_VOLT. */
export const CEL_VOLT = 1.5;
export const BATTERIJ_DOELEN: { what: Words; volt: number }[] = [
  { what: ['Zaklamp', 'Torch'], volt: 3 },
  { what: ['Speelgoedauto', 'Toy car'], volt: 4.5 },
  { what: ['Rookmelder', 'Smoke detector'], volt: 9 },
];
/** Les De accu: een telefoonaccu en wat hij bij elk gebruik geeft, in milliampère. */
export const ACCU_MAH = 4000;
export const ACCU_GEBRUIK: { what: Words; ma: number }[] = [
  { what: ['Filmpje kijken met het scherm aan', 'Watching a video with the screen on'], ma: 400 },
  { what: ['Een zwaar spel spelen', 'Playing a demanding game'], ma: 800 },
  { what: ['In je zak met het scherm uit', 'In your pocket with the screen off'], ma: 20 },
];
export const ACCU_KEUZES = [5, 10, 50, 200];
/** Les Soorten batterijen: mag hij aan de lader (true) of niet? */
export const OPLADEN_MAG: { what: Words; mag: boolean }[] = [
  { what: ['Een gewone penlite met alkaline op het etiket', 'An ordinary AA battery with alkaline on the label'], mag: false },
  { what: ['Een oplaadbare penlite van 1,2 volt', 'A rechargeable 1.2-volt AA battery'], mag: true },
  { what: ['De knoopcel uit een autosleutel', 'The button cell from a car key'], mag: false },
  { what: ['De accu van je telefoon', 'The battery of your phone'], mag: true },
  { what: ['De blokbatterij uit een rookmelder', 'The block battery from a smoke detector'], mag: false },
  { what: ['De accu van een elektrische tandenborstel', 'The battery of an electric toothbrush'], mag: true },
];
/** Les Waarom een accu slijt: powerbanks (milliampère-uur, volt) en de wattuur waaruit je kiest. Tot POWERBANK_MAX mag hij mee. */
export const POWERBANKS: { mah: number; volt: number }[] = [{ mah: 10000, volt: 3.6 }, { mah: 20000, volt: 3.7 }, { mah: 50000, volt: 3.6 }];
export const POWERBANK_KEUZES = [36, 74, 180, 360, 740];
export const POWERBANK_MAX = 100;
/** Les Watt en kilowattuur: apparaten met hun watt en uren per dag. */
export const KWH_APPARATEN: { what: Words; w: number; uur: number }[] = [
  { what: ['Waterkoker, 6 minuten', 'Kettle, 6 minutes'], w: 2000, uur: 0.1 },
  { what: ['Ledlamp, 5 uur', 'LED lamp, 5 hours'], w: 8, uur: 5 },
  { what: ['Laptop, 8 uur', 'Laptop, 8 hours'], w: 50, uur: 8 },
  { what: ['Wasdroger, 1 uur', 'Tumble dryer, 1 hour'], w: 2000, uur: 1 },
];
export const KWH_KEUZES = [0.04, 0.2, 0.4, 2];
/** Les Stroom uit het stopcontact: de top van de golf in volt, en de momenten (ms) om te vinden. */
export const WISSEL_TOP = 325;
export const WISSEL_DOELEN: { what: Words; ms: number }[] = [
  { what: ['de top', 'the peak'], ms: 5 },
  { what: ['het nulpunt in het midden', 'the zero point in the middle'], ms: 10 },
  { what: ['het dal', 'the trough'], ms: 15 },
];
/** Les Transformator en oplader: de eerste spoel en de spanningen om te maken. */
export const TRAFO = { wikkelingen: 460, volt: 230 };
export const TRAFO_DOELEN = [12, 5];
/** Les Veilig met stroom thuis: wat grijpt in (een van BEVEILIGINGEN)? */
export const BEVEILIGINGEN: Words[] = [['Zekering', 'Fuse'], ['Aardlekschakelaar', 'Residual current device'], ['Aarde', 'Earth']];
export const BEVEILIG_RONDES: { wat: Words; b: number }[] = [
  { wat: ['De oven, de waterkoker en de wasdroger staan tegelijk aan op één groep.', 'The oven, the kettle and the tumble dryer are on at the same time on one group.'], b: 0 },
  { wat: ['Iemand raakt een kapot snoer aan, en de stroom gaat door hem naar de vloer.', 'Someone touches a broken cord, and the current goes through them to the floor.'], b: 1 },
  { wat: ['Binnen in de wasmachine raakt een losse draad de metalen kast. Wat voert de stroom van de kast weg?', 'Inside the washing machine a loose wire touches the metal case. What carries the current away from the case?'], b: 2 },
  { wat: ['In een oud snoer raken de twee draden elkaar, en de stroom schiet in één klap omhoog.', 'In an old cord the two wires touch, and the current shoots up in one go.'], b: 0 },
  { wat: ['Een föhn valt in een wasbak vol water, en er lekt stroom weg door het water.', 'A hairdryer falls into a basin full of water, and current leaks away through the water.'], b: 1 },
];
/** Les Het stroomnet: de stappen in de goede volgorde. */
export const NET_STAPPEN: Words[] = [
  ['De centrale of het windpark maakt stroom', 'The power station or wind farm makes electricity'],
  ['Een transformator zet hem op 380 000 volt', 'A power transformer steps it up to 380,000 volts'],
  ['Hoogspanningsmasten voeren hem door het land', 'High-voltage pylons carry it across the country'],
  ['Een onderstation zet hem omlaag voor de regio', 'A substation steps it down for the region'],
  ['Het wijkstation zet hem omlaag naar 230 volt', 'The neighbourhood station steps it down to 230 volts'],
  ['Een kabel onder de stoep brengt hem naar je stopcontact', 'A cable under the pavement brings it to your socket'],
];
/** Les Het zonnepaneel: hoe hoog de zon staat (graden), eerst zomer dan winter. */
export const ZON_HOOGTES = [60, 15];
/** Les Zonnestroom over de dag en het jaar: een thuisbatterij van THUIS_ACCU kWh, en per dag wat er overdag over is en wat het huis 's avonds nodig heeft (kWh). */
export const THUIS_ACCU = 5;
export const THUIS_DAGEN: { what: Words; over: number; avond: number }[] = [
  { what: ['Een zonnige dag in juni', 'A sunny day in June'], over: 8, avond: 4 },
  { what: ['Een grijze dag in december', 'A grey day in December'], over: 2, avond: 5 },
  { what: ['Een zonnige dag, en ’s avonds laadt de auto', 'A sunny day, and the car charges in the evening'], over: 9, avond: 7 },
];
export const THUIS_KEUZES = [0, 1, 2, 3, 4, 5];
/** Les De windmolen: vanaf welke wind hij draait, vol vermogen haalt en stilgezet wordt (m/s). */
export const WIND = { start: 3, vol: 12, storm: 25 };
/** Les Energie opslaan: is het goed voor uren (true) of voor weken en langer (false)? */
export const OPSLAG_DUUR: { what: Words; uren: boolean }[] = [
  { what: ['Een thuisaccu', 'A home battery'], uren: true },
  { what: ['Waterstof in een leeg gasveld', 'Hydrogen in an empty gas field'], uren: false },
  { what: ['Een accupark naast een zonnepark', 'A battery park next to a solar park'], uren: true },
  { what: ['Een stuwmeer in de bergen van Noorwegen', 'A reservoir in the mountains of Norway'], uren: false },
  { what: ['De accu van een auto aan de laadpaal', 'The battery of a car at the charging point'], uren: true },
  { what: ['Zomerwarmte in de grond voor de winter', 'Summer heat in the ground for the winter'], uren: false },
];
/** Les Vraag en aanbod: per moment de vraag en wat zon en wind geven, in gigawatt. */
export const NET_RONDES: { what: Words; vraag: number; zon: number; wind: number }[] = [
  { what: ['Ochtend', 'Morning'], vraag: 12, zon: 0, wind: 3 },
  { what: ['Zonnige middag', 'Sunny afternoon'], vraag: 14, zon: 6, wind: 3 },
  { what: ['Winderige middag', 'Windy afternoon'], vraag: 11, zon: 6, wind: 4 },
  { what: ['Etenstijd', 'Dinner time'], vraag: 16, zon: 4, wind: 4 },
];
/** Les Stroom maakt een magneet: hoeveel paperclips de magneet moet tillen, in deze volgorde. */
export const CLIP_DOELEN = [1, 3, 5];
/** Les De elektromotor: hoeveel halve slagen de spoel moet maken. */
export const MOTOR_HALVE_SLAGEN = 4;
/** Les De dynamo: de frequentie van het stopcontact. */
export const DYNAMO_DOEL = 50;
/** Les Stappenmotor en servo: stappen per rondje, de hoeken om te draaien en de keuzes. */
export const STAPPEN_RONDJE = 200;
export const STAP_HOEKEN = [90, 180, 9];
export const STAP_KEUZES = [5, 50, 100, 200];
/** Les De elektrische fiets en auto: kost dit moment stroom (true) of laadt het de accu bij (false)? */
export const RIT_MOMENTEN: { what: Words; kost: boolean }[] = [
  { what: ['Optrekken bij het stoplicht', 'Pulling away at the traffic light'], kost: true },
  { what: ['Afremmen voor het stoplicht', 'Slowing down for the traffic light'], kost: false },
  { what: ['Bergop fietsen met de hoogste hulpstand', 'Cycling uphill on the highest help setting'], kost: true },
  { what: ['Een lange helling af, met de voet van het gaspedaal', 'Down a long slope, with your foot off the accelerator'], kost: false },
  { what: ['Hard rijden op de snelweg', 'Driving fast on the motorway'], kost: true },
  { what: ['Uitrollen naar een rotonde', 'Coasting towards a roundabout'], kost: false },
];
/* Deel Apparaten in huis */
/** Magnetron: hoeveel water en hoeveel watt; 80 graden opwarmen (van 20 naar 100). */
export const MAGNETRON_RONDES: { ml: number; watt: number }[] = [{ ml: 250, watt: 800 }, { ml: 500, watt: 800 }, { ml: 250, watt: 200 }];
export const MAGNETRON_KEUZES = [50, 105, 210, 420];
export const PANNEN: { what: Words; yes: boolean }[] = [
  { what: ['Een gietijzeren pan', 'A cast-iron pan'], yes: true },
  { what: ['Een pan van alleen aluminium', 'An all-aluminium pan'], yes: false },
  { what: ['Een stalen pan waar een magneet aan plakt', 'A steel pan that a magnet sticks to'], yes: true },
  { what: ['Een koperen pan', 'A copper pan'], yes: false },
  { what: ['Een glazen schaal', 'A glass dish'], yes: false },
  { what: ['Een geëmailleerde stalen pan', 'An enamelled steel pan'], yes: true },
];
export const KOEL_STAPPEN: Words[] = [
  ['Het pompje perst het gas samen, en het wordt heet', 'The little pump compresses the gas, and it gets hot'],
  ['Achterop geeft het hete gas zijn warmte af aan de keuken', 'At the back the hot gas gives its heat to the kitchen'],
  ['Het gas koelt af en wordt een vloeistof', 'The gas cools and becomes a liquid'],
  ['Door een smal buisje zakt de druk', 'Through a narrow tube the pressure drops'],
  ['Binnenin verdampt het en neemt het warmte op uit de kast', 'Inside it evaporates and takes up heat from the cabinet'],
  ['Het koude gas gaat terug naar het pompje', 'The cold gas goes back to the little pump'],
];
export const WAS_STANDEN: Words[] = [['Klaar', 'Ready'], ['Vullen', 'Filling'], ['Wassen', 'Washing'], ['Pompen', 'Pumping'], ['Centrifugeren', 'Spinning']];
/** Overgangen: in stand van, bij gebeurtenis, naar stand naar. */
export const WAS_OVERGANGEN: { van: number; bij: Words; naar: number }[] = [
  { van: 0, bij: ['Je drukt op start', 'You press start'], naar: 1 },
  { van: 1, bij: ['Het water staat hoog genoeg', 'The water is high enough'], naar: 2 },
  { van: 2, bij: ['De tijd is om', 'The time is up'], naar: 3 },
  { van: 3, bij: ['De trommel is leeg', 'The drum is empty'], naar: 4 },
  { van: 4, bij: ['De tijd is om', 'The time is up'], naar: 0 },
];
/** Afstandsbediening: elke knop stuurt vier bits; een korte pauze is 0, een lange 1. */
export const IR_KNOPPEN: { naam: Words; code: string }[] = [
  { naam: ['Aan/uit', 'On/off'], code: '0001' },
  { naam: ['Harder', 'Louder'], code: '0110' },
  { naam: ['Zachter', 'Quieter'], code: '0111' },
  { naam: ['Volgende zender', 'Next channel'], code: '1010' },
];
export const IR_RONDES = [1, 3, 0];

/* Delen Waar ben je? en Je telefoon van binnen */
/** GPS: reistijd van het signaal in seconden. */
export const GPS_RONDES = [0.07, 0.08, 0.001];
export const GPS_KEUZES = [300, 2100, 21000, 24000];
/** Echo: snelheid in meter per seconde en tijd tot de echo terug is. */
export const ECHO_RONDES: { wat: Words; v: number; t: number }[] = [
  { wat: ['Een parkeersensor in de lucht hoort de echo na 0,01 seconde.', 'A parking sensor in the air hears the echo after 0.01 seconds.'], v: 340, t: 0.01 },
  { wat: ['Een sonar onder water hoort de echo na 2 seconden.', 'A sonar under water hears the echo after 2 seconds.'], v: 1500, t: 2 },
  { wat: ['Een radar hoort de echo van een vliegtuig na 0,001 seconde.', 'A radar hears the echo from a plane after 0.001 seconds.'], v: 300000000, t: 0.001 },
];
export const ECHO_KEUZES = [1.7, 3.4, 1500, 3000, 150000, 300000];
export const SENSOREN: Words[] = [['Kompas', 'Compass'], ['Versnellingsmeter', 'Accelerometer'], ['Gyroscoop', 'Gyroscope']];
export const SENSOR_RONDES: { wat: Words; s: number }[] = [
  { wat: ['De kaart draait mee tot het noorden boven staat.', 'The map turns until north is at the top.'], s: 0 },
  { wat: ['Je kantelt je telefoon en het scherm draait mee.', 'You tilt your phone and the screen turns along.'], s: 1 },
  { wat: ['Je draait rond en kijkt om je heen in een foto van 360 graden.', 'You turn around and look about in a 360-degree photo.'], s: 2 },
  { wat: ['Je telefoon telt je stappen.', 'Your phone counts your steps.'], s: 1 },
  { wat: ['Een magneet in de buurt zet de richting op de kaart scheef.', 'A magnet nearby skews the direction on the map.'], s: 0 },
];
export const TELEFOON_DELEN: Words[] = [['Systeemchip', 'System on a chip'], ['Geheugen', 'Memory'], ['Microfoon', 'Microphone'], ['Trilmotor', 'Vibration motor'], ['Lichtmeter', 'Light meter']];
export const TELEFOON_RONDES: { wat: Words; d: number }[] = [
  { wat: ['Je telefoon zoemt in je zak.', 'Your phone buzzes in your pocket.'], d: 3 },
  { wat: ['De ander hoort je stem.', 'The other person hears your voice.'], d: 2 },
  { wat: ['Het scherm wordt minder fel in een donkere kamer.', 'The screen gets dimmer in a dark room.'], d: 4 },
  { wat: ['Je foto’s blijven bewaard als de telefoon uit is.', 'Your photos stay stored when the phone is off.'], d: 1 },
  { wat: ['Een spel rekent uit wat er op het scherm komt.', 'A game works out what goes on the screen.'], d: 0 },
];
export const FOTO_STAPPEN: Words[] = [
  ['De lens stelt scherp', 'The lens focuses'],
  ['De sensor telt het licht per puntje', 'The sensor counts the light per dot'],
  ['De chip vult de kleuren aan', 'The chip fills in the colours'],
  ['Een rijtje foto’s wordt samengevoegd', 'A row of photos is merged'],
  ['De foto wordt kleiner gemaakt en bewaard', 'The photo is made smaller and stored'],
  ['Via wifi gaat een kopie naar de cloud', 'Over wifi a copy goes to the cloud'],
];

/** Les Betalen met pas en telefoon: de stappen in de goede volgorde. */
export const BETAAL_STAPPEN: Words[] = [
  ['Je houdt je pas bij de lezer', 'You hold your card at the reader'],
  ['Het veld van de lezer geeft de chip stroom', 'The reader’s field gives the chip current'],
  ['De lezer stuurt het bedrag en een toevalsgetal', 'The reader sends the amount and a random number'],
  ['De chip rekent met zijn sleutel een code uit', 'The chip works out a code with its key'],
  ['De bank rekent na of de code klopt', 'The bank checks whether the code is right'],
  ['De lezer piept: betaald', 'The reader beeps: paid'],
];

/* Vakroute: signalen uitgerekend */
/** Decibel: zoveel keer zoveel vermogen. */
export const DB_RONDES = [2, 10, 100];
export const DB_KEUZES = [3, 6, 10, 20];
/** Blokgolf: nummer van de boventoon. */
export const BLOK_RONDES = [3, 2, 5];
export const BLOK_KEUZES = [0, 0.2, 0.33, 0.5];
/** Filter: stroomrem in ohm en emmertje in farad. */
export const RC_RONDES: { r: number; c: number }[] = [{ r: 1000, c: 1e-6 }, { r: 10000, c: 1e-6 }, { r: 1000, c: 1e-7 }];
export const RC_KEUZES = [16, 159, 1592, 15915];
/** Modulatie: zwaai en hoogste toon in duizenden trillingen per seconde (AM heeft geen zwaai). */
export const BAND_RONDES: { zwaai: number; toon: number }[] = [{ zwaai: 0, toon: 5 }, { zwaai: 75, toon: 15 }, { zwaai: 0, toon: 4.5 }];
export const BAND_KEUZES = [9, 10, 90, 180];
/** Shannon: signaal-ruisverhouding bij een strookje van een miljoen breed. */
export const SHANNON_RONDES = [1, 3, 15];
export const SHANNON_KEUZES = [1, 2, 4, 15];
/** Beeld in blokjes: getallen die na afronden overblijven van de 64. */
export const DCT_RONDES = [8, 4, 16];
export const DCT_KEUZES = [2, 4, 8, 16];

export const STREAM_AANVOER = [2, 1, 0, 0, 0, 0, 0, 1, 2, 2, 2, 1];

export const APP_LESSONS: PcLesson[] = [
  ...GELUID_LESSEN,
  ...GELUID_ALS_GETALLEN_LESSEN,
  ...RADIO_LESSEN,
  ...BEELD_LESSEN,
  ...TELEVISIE_LESSEN,
  ...ENERGIE_LESSEN,
  SLIMME_METER_LES,
  ...MAGNETEN_LESSEN,
  ...IN_HUIS_LESSEN,
  ...WAAR_BEN_JE_LESSEN,
  ...TELEFOON_LESSEN,
  KETEN_VIDEO_LES,
  ...LICHAAM_LESSEN,
  ...SIGNALEN_LESSEN,
  ...ENERGIE_VAK_LESSEN,
];

/** Extra uitlegkaarten (wens Rene, 18 dec 2026: minstens vijf uitlegschermen vóór de vragen). */
for (const l of APP_LESSONS) l.cards.push(...(MEER_OVERIG[l.slug] ?? []));
