/**
 * Pad Hoe apparaten werken (keuze Rene, 15 dec 2026): kijklessen over geluid, radio, beeld, schermen en
 * de apparaten om je heen. De delen over energie staan sinds 20 dec 2026 in het pad Energie en elektriciteit (energie-lessen.ts). Eén hoofdstuk met delen (APP_PARTS), net als Hoe AI werkt; elk deel eindigt met een mijlpaal.
 * Elke les heeft uitleg op drie niveaus (levels: bouwer = Met vakwoorden, maker = Technisch), een tekening per kaart
 * (lesson-art-apparaten.ts), een eigen proefje (apparaten.ts, rekenregels in apparaten-core.ts) en vragen.
 * Teksten staan als [Nederlands, Engels].
 * De lessen staan per deel in apparaten/; hier staan de getallen voor de proefjes en komen de delen samen.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { APP_LESSEN } from '../lessen/apparaten/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const APP_CHAPTER_ID = 29;
export const APP_CHAPTER = {
  key: String(APP_CHAPTER_ID),
  title: ['Hoe apparaten werken', 'How devices work'] as Words,
  sub: ['Geluid, radio, beeld en de apparaten om je heen, van trilling tot scherm', 'Sound, radio, pictures and the devices around you, from vibration to screen'] as Words,
  icon: 'sound',
};

/** De delen van het hoofdstuk, elk met een eigen mijlpaal op de padpagina (sleutel '29-1', '29-2' ...). De nummers 6, 7 en 12 tot 14 waren de delen over energie. */
export const APP_PARTS: { title: Words; sub: Words; first: string; nr?: number }[] = [
  { title: ['Geluid', 'Sound'], sub: ['Wat geluid is, hoe je oor werkt en hoe een luidspreker, een toon en een versterker werken', 'What sound is, how your ear works and how a loudspeaker, a tone and an amplifier work'], first: 'app-wat-geluid-is' },
  { title: ['Geluid als getallen', 'Sound as numbers'], sub: ['Hoe een golf getallen wordt, hoe die weer geluid worden en hoe een liedje klein genoeg wordt om te streamen', 'How a wave becomes numbers, how they become sound again and how a song gets small enough to stream'], first: 'app-meten-op-vaste-tijden' },
  { title: ['Radio', 'Radio'], sub: ['Golven zonder lucht, zender en draaggolf, AM en FM, afstemmen, de ontvanger, digitale radio en wifi', 'Waves without air, transmitter and carrier, AM and FM, tuning, the receiver, digital radio and wifi'], first: 'app-golven-zonder-lucht' },
  { title: ['Beeld', 'Pictures'], sub: ['Hoe je oog ziet, pixels, kleur uit drie lampjes, beweging, de camera en beeld kleiner maken', 'How your eye sees, pixels, colour from three lights, movement, the camera and making pictures smaller'], first: 'app-hoe-je-oog-ziet' },
  { title: ['Televisie en schermen', 'TV and screens'], sub: ['Lijn voor lijn, het beeldsignaal, LCD, OLED, beeld over een kabel, van uitzending tot stream en het aanraakscherm', 'Line by line, the video signal, LCD, OLED, pictures over a cable, from broadcast to stream and the touchscreen'], first: 'app-lijn-voor-lijn' },
  { title: ['Apparaten in huis', 'Appliances at home'], sub: ['Hoe de magnetron, de inductieplaat, de koelkast, de wasmachine en de afstandsbediening werken', 'How the microwave, the induction hob, the fridge, the washing machine and the remote control work'], first: 'app-de-magnetron', nr: 8 },
  { title: ['Waar ben je?', 'Where are you?'], sub: ['Hoe GPS je plek uitrekent, hoe sonar en radar met een echo meten en hoe je telefoon voelt hoe hij staat', 'How GPS works out your place, how sonar and radar measure with an echo and how your phone senses which way it is held'], first: 'app-gps-en-satellieten', nr: 9 },
  { title: ['Je telefoon van binnen', 'Inside your phone'], sub: ['Welke apparaten er samen in je telefoon zitten, hoe een foto in je galerij komt en hoe je met pas of telefoon betaalt', 'Which devices sit together in your phone, how a photo gets into your gallery and how you pay with a card or phone'], first: 'app-alles-in-je-zak', nr: 10 },
  { title: ['Kijken in je lichaam', 'Looking inside your body'], sub: ['De röntgenfoto, de echo, de MRI-scanner, je hartslag meten en het gehoorapparaat', 'The X-ray, the ultrasound scan, the MRI scanner, measuring your heartbeat and the hearing aid'], first: 'app-een-rontgenfoto', nr: 15 },
  { title: ['De auto van binnen', 'Inside the car'], sub: ['De verbrandingsmotor, remmen en ABS, gordel en airbag, radar en camera’s, en het netwerk in je auto', 'The combustion engine, brakes and ABS, seat belt and airbag, radar and cameras, and the network in your car'], first: 'app-de-verbrandingsmotor', nr: 16 },
  { title: ['Vliegen', 'Flying'], sub: ['Waarom een vliegtuig blijft vliegen, sturen in de lucht, de straalmotor, de drone en de automatische piloot', 'Why an aeroplane stays up, steering in the air, the jet engine, the drone and the autopilot'], first: 'app-waarom-een-vliegtuig-vliegt', nr: 17 },
  { title: ['Trein en spoor', 'Trains and tracks'], sub: ['Stroom van de bovenleiding, een spoor dat de trein voelt, seinen en wissels, en een trein die zelf remt', 'Power from the overhead line, a track that feels the train, signals and points, and a train that brakes by itself'], first: 'app-stroom-van-de-bovenleiding', nr: 19 },
  { title: ['Printen, laag voor laag', 'Printing, layer by layer'], sub: ['Inkt in kleine druppels, de laserprinter, de 3D-printer en van tekening naar laagjes', 'Ink in tiny drops, the laser printer, the 3D printer and from drawing to layers'], first: 'app-inkt-in-druppels', nr: 18 },
  { title: ['Kracht en beweging', 'Force and motion'], sub: ['Waarom zwaar traag is, hoe een hefboom en een tandwiel helpen, wrijving en lucht, en de energie van snelheid', 'Why heavy is slow, how a lever and a gear help, friction and air, and the energy of speed'], first: 'app-kracht-en-massa', nr: 20 },
  { title: ['Licht en lenzen', 'Light and lenses'], sub: ['Hoe licht terugkaatst en afbuigt, wat een lens doet en waarom kleur een golflengte is', 'How light bounces and bends, what a lens does and why colour is a wavelength'], first: 'app-licht-kaatst-terug', nr: 21 },
  { title: ['Hoe een fabriek werkt', 'How a factory works'], sub: ['Een computer die machines stuurt, kracht uit lucht en olie, bijregelen, een robotarm en veilig stoppen', 'A computer that controls machines, force from air and oil, adjusting, a robot arm and stopping safely'], first: 'app-een-computer-in-de-machine', nr: 22 },
  { title: ['Signalen uitgerekend', 'Signals worked out'], sub: ['Decibel, golven uit elkaar halen, filters, modulatie, hoeveel bits erdoor passen en beeld in blokjes, met de sommen erbij', 'Decibels, taking waves apart, filters, modulation, how many bits fit through and pictures in blocks, with the sums'], first: 'app-vak-decibel-en-gehoor', nr: 11 },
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

/** De lessen zelf staan in src/lessen/apparaten/, elk in één bestand. */
export const APP_LESSONS: PcLesson[] = APP_LESSEN.map(naarKijkles);
