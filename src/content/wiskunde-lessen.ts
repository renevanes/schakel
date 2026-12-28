/**
 * Pad Wiskunde achter techniek (keuze Rene, 20 dec 2026): de wiskunde die je overal in techniek tegenkomt.
 * Verhoudingen en procenten, machten en grote getallen, grafieken lezen, kans en toeval, hoeken en afstanden, en de wiskunde achter AI. Eén hoofdstuk met delen (WISKUNDE_PARTS), net als Energie en elektriciteit.
 * De rekenlessen die al in andere paden staan blijven daar, en horen via onderwerpen.ts ook bij het onderwerp Wiskunde.
 * De lessen staan per deel in src/lessen/wiskunde/; hier staan de getallen voor de proefjes (wiskunde.ts) en komen de delen samen.
 * Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { WISKUNDE_LESSEN } from '../lessen/wiskunde/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const WISKUNDE_CHAPTER_ID = 46;
export const WISKUNDE_CHAPTER = {
  key: String(WISKUNDE_CHAPTER_ID),
  title: ['Wiskunde achter techniek', 'The maths behind technology'] as Words,
  sub: ['Verhoudingen en procenten, machten en grote getallen, grafieken lezen, kans en toeval, hoeken en afstanden, en de wiskunde achter AI', 'Ratios and percentages, powers and big numbers, reading graphs, chance and coincidence, angles and distances, and the maths behind AI'] as Words,
  icon: 'scales',
};

/** De delen van het hoofdstuk, elk met een eigen mijlpaal op de padpagina (sleutel '46-1' tot en met '46-6'). */
export const WISKUNDE_PARTS: { title: Words; sub: Words; first: string; nr?: number }[] = [
  { title: ['Verhoudingen en procenten', 'Ratios and percentages'], sub: ['Verhouding en schaal, procenten en rendement, evenredig, omgekeerd evenredig en eenheden omrekenen', 'Ratio and scale, percentages and efficiency, proportional, inversely proportional and converting units'], first: 'wis-verhouding-en-schaal', nr: 1 },
  { title: ['Machten en grote getallen', 'Powers and big numbers'], sub: ['Machten van 2 en van 10, voorvoegsels, wetenschappelijke notatie, groeien met een vast getal en logaritmen', 'Powers of 2 and of 10, prefixes, scientific notation, growing by a fixed factor and logarithms'], first: 'wis-machten-van-twee', nr: 2 },
  { title: ['Grafieken lezen', 'Reading graphs'], sub: ['Assen en eenheden, de rechte lijn en de helling, krommen en pieken, gemiddelde en uitschieters, en grafieken die misleiden', 'Axes and units, the straight line and the slope, curves and peaks, average and outliers, and graphs that mislead'], first: 'wis-assen-en-eenheden', nr: 3 },
  { title: ['Kans en toeval', 'Chance and coincidence'], sub: ['Wat een kans is, kansen bij elkaar, een steekproef, een test die het mis heeft en het verschil tussen verband en toeval', 'What a chance is, chances combined, a sample, a test that gets it wrong and the difference between connection and coincidence'], first: 'wis-wat-een-kans-is', nr: 4 },
  { title: ['Hoeken en afstanden', 'Angles and distances'], sub: ['Een plek als getallen, hoeken en draaien, sinus als draaiend wiel en hoe een spel diepte tekent', 'A place as numbers, angles and turning, sine as a turning wheel and how a game draws depth'], first: 'wis-afstand-en-plek', nr: 6 },
  { title: ['De wiskunde achter AI', 'The maths behind AI'], sub: ['Een formule lezen, rijen getallen als pijlen, een verandering doorgeven en verrassing als getal', 'Reading a formula, rows of numbers as arrows, passing on a change and surprise as a number'], first: 'wis-ai-formule-lezen', nr: 5 },
];

/* ---------------------------------------------------------------- Verhoudingen en procenten */
/** Les Verhouding en schaal: een scherm met deze breedte en verhouding; zoek de hoogte in pixels. */
export const VERHOUDING_RONDES: { breed: number; v: [number, number] }[] = [
  { breed: 1920, v: [16, 9] },
  { breed: 1024, v: [4, 3] },
  { breed: 3840, v: [16, 9] },
];
export const VERHOUDING_MAX = 2400;
export const VERHOUDING_STAP = 8;
/** Les Procenten en rendement: rondes met hun antwoord, en de keuzes. */
export const PROCENT_RONDES: { what: Words; goed: number; eenheid: Words }[] = [
  { what: ['Een accu van 4000 milliampère-uur staat op 20 procent. Hoeveel zit er nog in?', 'A 4000 milliamp-hour battery is at 20 percent. How much is left in it?'], goed: 800, eenheid: ['milliampère-uur', 'milliamp-hours'] },
  { what: ['Op een zonnepaneel valt 1000 watt zonlicht, en het maakt er 20 procent stroom van. Hoeveel watt?', 'A solar panel gets 1000 watts of sunlight and turns 20 percent of it into electricity. How many watts?'], goed: 200, eenheid: ['watt', 'watts'] },
  { what: ['Een lader krijgt 25 watt en geeft 20 watt aan de telefoon. Hoeveel procent is het rendement?', 'A charger gets 25 watts and gives 20 watts to the phone. What percentage is the efficiency?'], goed: 80, eenheid: ['procent', 'percent'] },
  { what: ['Een kabel kost 100 euro, en er komt 21 procent belasting bij. Wat betaal je?', 'A cable costs 100 euros, and 21 percent tax is added. What do you pay?'], goed: 121, eenheid: ['euro', 'euros'] },
];
export const PROCENT_KEUZES = [80, 121, 200, 800];
/** Les Twee keer zoveel: is dit verband evenredig (true) of niet? */
export const EVENREDIG_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Wat je stroom kost en hoeveel kilowattuur je gebruikt, bij een vaste prijs', 'What your electricity costs and how many kilowatt-hours you use, at a fixed price'], yes: true },
  { what: ['Hoeveel je downloadt en hoe lang het duurt, bij een vaste snelheid', 'How much you download and how long it takes, at a fixed speed'], yes: true },
  { what: ['De remweg van een auto en zijn snelheid', 'The braking distance of a car and its speed'], yes: false },
  { what: ['Het gewicht van een koperdraad en zijn lengte', 'The weight of a copper wire and its length'], yes: true },
  { what: ['Wat een taxirit kost en hoe ver hij gaat, met een vast instapbedrag', 'What a taxi ride costs and how far it goes, with a fixed starting fee'], yes: false },
  { what: ['Het oppervlak van een scherm en de lengte van de schuine kant', 'The area of a screen and the length of its diagonal'], yes: false },
];
/** Les Omgekeerd evenredig: een lamp van OMGEKEERD_WATT watt; zoek de spanning waarbij deze stroom loopt (ampère). */
export const OMGEKEERD_WATT = 60;
export const OMGEKEERD_DOELEN = [5, 2, 0.25];
export const OMGEKEERD_MIN = 6;
export const OMGEKEERD_MAX = 240;
export const OMGEKEERD_STAP = 6;
/** Les Eenheden omrekenen: rondes met hun antwoord, en de keuzes. */
export const EENHEDEN_RONDES: { what: Words; goed: number; eenheid: Words }[] = [
  { what: ['Een fietser rijdt 36 kilometer per uur. Hoeveel meter per seconde is dat?', 'A cyclist rides at 36 kilometres per hour. How many metres per second is that?'], goed: 10, eenheid: ['meter per seconde', 'metres per second'] },
  { what: ['Je internet haalt 100 megabit per seconde. Hoeveel megabyte per seconde is dat?', 'Your internet does 100 megabits per second. How many megabytes per second is that?'], goed: 12.5, eenheid: ['megabyte per seconde', 'megabytes per second'] },
  { what: ['Een film duurt 2 uur. Hoeveel seconden zijn dat?', 'A film lasts 2 hours. How many seconds is that?'], goed: 7200, eenheid: ['seconden', 'seconds'] },
  { what: ['Een wasdroger gebruikt 3 kilowattuur. Hoeveel miljoen joule is dat?', 'A tumble dryer uses 3 kilowatt-hours. How many million joules is that?'], goed: 10.8, eenheid: ['miljoen joule', 'million joules'] },
];
export const EENHEDEN_KEUZES = [10, 10.8, 12.5, 7200];

/* ---------------------------------------------------------------- Machten en grote getallen */
/** Les Machten van 2: hoeveel bits heb je nodig voor zoveel mogelijkheden? */
export const BITS_DOELEN: { what: Words; n: number; bits: number }[] = [
  { what: ['alle 26 letters van het alfabet', 'all 26 letters of the alphabet'], n: 26, bits: 5 },
  { what: ['256 tinten grijs', '256 shades of grey'], n: 256, bits: 8 },
  { what: ['een miljoen kleuren', 'a million colours'], n: 1000000, bits: 20 },
];
export const BITS_MAX = 32;
/** Les Machten van 10 en voorvoegsels: welk voorvoegsel past bij deze hoeveelheid? */
export const VOORVOEGSELS: Words[] = [['kilo (k)', 'kilo (k)'], ['mega (M)', 'mega (M)'], ['giga (G)', 'giga (G)'], ['milli (m)', 'milli (m)'], ['micro (µ)', 'micro (µ)'], ['nano (n)', 'nano (n)']];
export const VOORVOEGSEL_RIJEN: { what: Words; right: number }[] = [
  { what: ['Duizend watt', 'A thousand watts'], right: 0 },
  { what: ['Een miljoen bytes', 'A million bytes'], right: 1 },
  { what: ['Een miljard keer per seconde', 'A billion times per second'], right: 2 },
  { what: ['Een duizendste ampère', 'A thousandth of an amp'], right: 3 },
  { what: ['Een miljoenste seconde', 'A millionth of a second'], right: 4 },
  { what: ['Een miljardste meter', 'A billionth of a metre'], right: 5 },
];
/** Les Wetenschappelijke notatie: welke macht van 10 hoort bij dit getal? */
export const NOTATIE_RONDES: { getal: Words; voor: Words; macht: number }[] = [
  { getal: ['4 700 000', '4,700,000'], voor: ['4,7', '4.7'], macht: 6 },
  { getal: ['3 000 000 000', '3,000,000,000'], voor: ['3', '3'], macht: 9 },
  { getal: ['0,001', '0.001'], voor: ['1', '1'], macht: -3 },
  { getal: ['250 000', '250,000'], voor: ['2,5', '2.5'], macht: 5 },
];
export const NOTATIE_KEUZES = [-3, 5, 6, 9];
/** Les Groeien met een vast getal: een gewone groei (vast bedrag erbij) tegen verdubbelen. */
export const GROEI_START = 1000;
export const GROEI_ERBIJ = 2000;
export const GROEI_VERDUBBEL_JAREN = 2;
export const GROEI_MAX_JAAR = 20;
export const gewoneGroei = (jaar: number) => GROEI_START + GROEI_ERBIJ * jaar;
export const verdubbelGroei = (jaar: number) => GROEI_START * 2 ** (jaar / GROEI_VERDUBBEL_JAREN);
/** Les Logaritmen: rondes met hun antwoord, en de keuzes. */
export const LOG_RONDES: { what: Words; goed: number }[] = [
  { what: ['Hoe vaak moet je 10 met zichzelf vermenigvuldigen om 1000 te krijgen?', 'How many times must you multiply 10 by itself to get 1000?'], goed: 3 },
  { what: ['Hoe vaak kun je 1024 halveren tot je bij 1 bent?', 'How many times can you halve 1024 until you reach 1?'], goed: 10 },
  { what: ['Hoeveel nullen heeft een miljoen?', 'How many zeros does a million have?'], goed: 6 },
  { what: ['Je zoekt een naam in een gesorteerde lijst van 32 namen door steeds te halveren. Hoeveel stappen heb je hooguit nodig?', 'You look for a name in a sorted list of 32 names by halving each time. How many steps do you need at most?'], goed: 5 },
];
export const LOG_KEUZES = [3, 5, 6, 10];

/* ---------------------------------------------------------------- Grafieken lezen */
/** Les Assen en eenheden: hoe vol de accu is (procent) per uur, van uur 0 tot 10; zoek het uur bij dit percentage. */
export const ACCU_LIJN = [100, 92, 85, 78, 70, 55, 40, 30, 20, 12, 5];
export const AFLEES_DOELEN = [70, 20, 40];
/** Les De rechte lijn en de helling: vast bedrag per maand (euro) en prijs per kilowattuur (cent); maak de doellijn na. */
export const HELLING_RONDES: { vast: number; cent: number }[] = [
  { vast: 0, cent: 30 },
  { vast: 10, cent: 30 },
  { vast: 10, cent: 45 },
];
export const HELLING_KWH = 100;
/** Les Kromme en piek: zonnestroom over de dag, in kilowatt; nul voor 6 uur en na 20 uur. */
export const PIEK_KW = 4;
export const zonKw = (uur: number) => (uur <= 6 || uur >= 20 ? 0 : PIEK_KW * Math.sin((Math.PI * (uur - 6)) / 14));
export const PIEK_DOELEN: { what: Words; uur: number }[] = [
  { what: ['het uur met de meeste zonnestroom', 'the hour with the most solar power'], uur: 13 },
  { what: ['het uur waarop het ’s avonds weer nul is', 'the hour when it is back to zero in the evening'], uur: 20 },
  { what: ['het middaguur met evenveel stroom als om 10 uur', 'the afternoon hour with as much power as at 10 o’clock'], uur: 16 },
];
/** Les Gemiddelde en uitschieters: vijf metingen van hoe lang een pagina laadt (milliseconden). */
export const METINGEN = [20, 24, 21, 23, 212];
export const METING_RONDES: { what: Words; goed: number }[] = [
  { what: ['Wat is het gemiddelde van de vijf metingen?', 'What is the average of the five measurements?'], goed: 60 },
  { what: ['Wat is de mediaan, de middelste meting als je ze op volgorde zet?', 'What is the median, the middle measurement when you put them in order?'], goed: 23 },
  { what: ['Wat is het gemiddelde zonder de uitschieter van 212?', 'What is the average without the outlier of 212?'], goed: 22 },
];
export const METING_KEUZES = [22, 23, 60, 212];
/** Les Grafieken die misleiden: twee staven en waar de as begint. */
export const STAVEN = { a: 10, b: 11 };
export const AS_MAX = 9.5;
export const AS_STAP = 0.5;

/** De lessen zelf staan in src/lessen/wiskunde/, elk in één bestand. */
export const WISKUNDE_LESSONS: PcLesson[] = WISKUNDE_LESSEN.map(naarKijkles);
