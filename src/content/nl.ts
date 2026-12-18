import { lessonEstimate } from './lesson-guide';
/**
 * Alle Nederlandse inhoud: onderdelen, begrippen, hoofdstukken en lessen.
 * De bouwlessen staan in nl-lessen-1.ts tot en met nl-lessen-3.ts, de uitleg per stap in nl-uitleg.ts.
 * Een vertaling is een tweede bestand met dezelfde vorm (zie types.ts).
 *
 * Opmaak in teksten: <b>a5</b> markeert een gaatje, [[stroomrem|weerstand]] maakt
 * van het gewone woord een knop die de echte naam en uitleg laat zien.
 */
import { uitleg } from './nl-uitleg';
import { workshop } from "./workshop";
import { calculator } from './rekenmachine';
import { COMPUTER_CHAPTER, computer } from './computer';
import { AI_CHAPTER_ID, AI_TECH_CHAPTER_ID, APP_CHAPTER_ID, BEV_CHAPTER_ID, DIEP_CHAPTER_ID, GESCHIEDENIS_CHAPTER_ID, IDEEEN_CHAPTER_ID, KIJK_DATA, NET_CHAPTER_ID, PCB_CHAPTER_ID, PC_CHAPTER_ID, REKEN_CHAPTER_ID, SOFTWARE_CHAPTER_ID, TOEKOMST_CHAPTER_ID, VAK_CHAPTER_ID, VERHAAL_CHAPTER_ID } from './kijk-index.gen';
/* Laden per pad: de hoofdstuknamen komen uit de lijst, niet uit de lessen zelf. */
const kijkChapter = (id: number) => KIJK_DATA.find((k) => k.id === id)!.chapter;
const GESCHIEDENIS_CHAPTER = kijkChapter(GESCHIEDENIS_CHAPTER_ID), TOEKOMST_CHAPTER = kijkChapter(TOEKOMST_CHAPTER_ID), IDEEEN_CHAPTER = kijkChapter(IDEEEN_CHAPTER_ID), APP_CHAPTER = kijkChapter(APP_CHAPTER_ID), BEV_CHAPTER = kijkChapter(BEV_CHAPTER_ID);
const PAD_VERHALEN = KIJK_DATA.filter((k) => k.mod === 'verhalen').map((k) => ({ id: k.id, titel: k.chapter.title, sub: k.chapter.sub }));
import type { Content, Lesson, PartInfo, Term } from './types';
import { lessen1 } from './nl-lessen-1';
import { lessen2 } from './nl-lessen-2';
import { lessen3 } from './nl-lessen-3';
import { withShops, checkedSince } from './catalogus';
import { chipGlossary } from './chips';
import { nlVaktermen } from './vaktermen';

/** De teksten van de onderdelen. Naam, winkels, prijzen, merk en typenummer staan in catalogus.json. */
const parts: Record<string, PartInfo> = withShops({
  cer: { what: 'Een plat schijfje met twee pootjes. Vangt korte stroompieken op of vertraagt samen met een weerstand een signaal.', spec: '100 nF · 104 · ≥ 10 V', note: 'Op 6 december 2026 niet op voorraad. Reken op een paar weken levertijd.' },
  c14: { what: 'Maakt een nette tik van een langzaam veranderend signaal.', spec: '74HC14 · DIP-14' },
  c4017: { what: 'Kiest met elke tik de volgende uitgang. De programmadraad op die uitgang bepaalt wat er gebeurt.', spec: '74HC4017 · DIP-16' },
  bb: { what: 'De plaat met gaatjes waarop je alles bouwt, zonder solderen. De meeste lessen gebruiken de eerste 30 rijen. Voor je eerste programma gebruik je een bord met minstens 60 rijen.', spec: '830 gaatjes' },
  led: { what: 'Kleine lampjes in vijf kleuren. Je hebt er een paar nodig; de set is goedkoper dan los.', spec: '5 mm, 50 stuks' },
  res: { what: 'Remmen de stroom af. In de set zitten alle waarden die je nodig hebt: 220 Ω, 1 kΩ, 10 kΩ, 100 kΩ en 1 MΩ.', spec: '10 Ω tot 1 MΩ' },
  wire: { what: 'Draadjes met stevige uiteinden om gaatjes met elkaar te verbinden.', spec: '65 stuks, verschillende lengtes' },
  pwr: { what: 'Een startpakket met een voedingsmodule voor USB, een prikbord en draadjes. Drie AA-batterijen in een houder werken ook.', spec: 'Starterkit E23', note: 'De prijs staat op de productpagina.' },
  btn: { what: 'Maken contact zolang je drukt. Ze passen over de middengleuf van het prikbord.', spec: '6 × 6 mm, 4 pootjes', note: 'Verpakking met 20 drukknoppen.' },
  npn: { what: 'Een schakelaar die je met een klein stroompje bedient. De bouwsteen van elke chip.', spec: 'NPN, TO-92' },
  ldr: { what: 'Een stroomrem die verandert met het licht. In het donker houdt hij de stroom tegen.', spec: 'GL5528' },
  mb: { what: 'Een klein computerbordje met 25 lichtjes, twee knoppen en sensoren. Voor de paden Programmeren, Robots en Sensoren. De Go-set heeft een USB-kabel, een batterijhouder en twee AAA-batterijen.', spec: 'micro:bit V2.2 · USB · 2 × AAA' },
  pico: { what: 'Een computertje van een paar euro met 40 pootjes die precies in je prikbord passen. Voor het pad Pico op het prikbord. Neem de H-versie: daar zitten de pootjes al aan. Een USB-kabel (micro-USB) zit er niet bij.', spec: 'Raspberry Pi Pico H · RP2040 · micro-USB' },
  esp32: { what: 'Een computertje met wifi, van ongeveer 9 euro. Het maakt een eigen webpagina die je op je telefoon opent, in je eigen wifi en zonder cloud. Voor het pad ESP32. De pootjes zitten er al aan en het past in je prikbord. Een USB-kabel (micro-USB) zit er niet bij.', spec: 'Espressif ESP32-C3-DevKitM-1 · wifi · micro-USB' },
  cutebot: { what: 'Een robotautootje waar je micro:bit in past, met twee motoren, een afstandssensor en twee lijnvolgers. Zonder micro:bit en zonder batterijen.', spec: 'Elecfreaks Cutebot · 3 × AAA', note: 'Op 8 december 2026 niet op voorraad bij Kiwi. Kijk ook bij andere winkels.' },
  clips: { what: 'Snoertjes met een klemmetje aan één kant en een stekkertje aan de andere. Zo maak je onderdelen vast aan de grote aansluitingen van de micro:bit.', spec: '10 stuks, 24 cm' },
  vocht: { what: 'Steek je in de potgrond. Hoe natter de grond, hoe hoger het getal dat het bordje leest. Capacitief, dus hij roest niet.', spec: 'analoog · 3,3 tot 5,5 V' },
  servo: { what: 'Een motortje dat naar een hoek draait en daar blijft staan, van 0 tot 180 graden. Voor de slagboom en het codeslot.', spec: 'SG90 · 4,8 tot 6 V' },
  reed: { what: 'Een schakelaar die dichtgaat als er een magneet naast zit. Plak hem op een deur of kastje.', spec: 'met magneet' },
  zoemer: { what: 'Een piepertje op een klein bordje. Krijgt hij stroom, dan piept hij.', spec: 'actief · 3,3 tot 5,5 V' },
  mosfet: { what: 'Een schakelaar voor grote stromen. De micro:bit geeft het seintje, de module zet een ventilator of pompje aan.', spec: 'stuursignaal vanaf 3,3 V' },
  pomp: { what: 'Een klein pompje dat onder water werkt. Voor de plantenwachter.', spec: '3 tot 6 V · ongeveer 200 mA' },
  fan: { what: 'Een klein ventilatortje voor de slimme ventilator.', spec: '5 V · 30 × 30 mm' },
  bat4: { what: 'Voor vier AA-batterijen, met een schakelaar. Geeft de servo, het pompje of de ventilator hun eigen stroom.', spec: '4 × AA · 6 V' },
  c00: { what: 'Vier poortwachters die ja zeggen, behalve als beide ingangen ja zeggen (NEN). Twee ervan vormen samen een geheugen.', spec: '14 pootjes, DIP' },
  c555: { what: 'De tikker. Laat samen met een emmertje en twee stroomremmen een lampje knipperen.', spec: '8 pootjes, DIP' },
  cap: { what: 'Slaat een beetje stroom op en geeft die weer af. Let op: de lange poot is plus.', spec: '100 µF, 25 V, 10 stuks' },
  c74: { what: 'Twee geheugenvakjes die elk één bit bewaren.', spec: '14 pootjes, DIP' },
  c08: { what: 'Vier poortwachters die pas ja zeggen als beide ingangen ja zeggen (AND).', spec: '14 pootjes, DIP' },
  c86: { what: 'Vier poortwachters die ja zeggen als de ingangen verschillen (ANDERS).', spec: '14 pootjes, DIP' },
  c161: { what: 'Een teller die bij elke tik één verder telt, van 0 tot en met 15.', spec: '16 pootjes, DIP' },
  c4511: { what: 'Zet een getal om in de streepjes van een cijfer.', spec: '16 pootjes, DIP', note: 'DigiKey rekent onder de 75 euro verzendkosten. De CD4511 werkt ook en past op dezelfde plek.' },
  seg: { what: 'Zeven lampjes in de vorm van een 8, met één gezamenlijke min (common cathode).', spec: '0,56 inch (14 mm), per stuk', note: 'Kies een schermpje met common cathode. Andere kleuren werken ook.' },
  c283: { what: 'Telt twee getallen van vier lampjes bij elkaar op. Het hart van je rekenmachine.', spec: '16 pootjes, DIP' },
  c193: { what: 'Een teller die omhoog en omlaag telt, van 0 tot en met 15. Je kunt er ook in één keer een getal in zetten.', spec: '16 pootjes, DIP', note: 'TME rekent verzendkosten. Bestel de 74HC192 en de 74HC193 daarom samen.' },
  c192: { what: 'Een teller die omhoog en omlaag telt, van 0 tot en met 9: precies één cijfer van een gewoon getal.', spec: '16 pootjes, DIP', note: 'TME rekent verzendkosten. Bestel de 74HC192 en de 74HC193 daarom samen.' },
  c32: { what: 'Vier poortwachters die ja zeggen als minstens één ingang ja zegt (OR).', spec: '14 pootjes, DIP', note: 'Op 6 december 2026 had geen van beide winkels hem op voorraad. Reken op een paar weken levertijd.' },
  c157: { what: 'Een kiezer: laat vier lampjes van de ene of van de andere kant door. Voor de computer van Schakel.', spec: '16 pootjes, DIP' },
  c138: { what: 'Een vertaler: maakt van een getal van drie lampjes één lijntje per getal. Voor de computer van Schakel.', spec: '16 pootjes, DIP' },
  c148: { what: 'Een toetsenchip: maakt van acht toetsen één getal. De hoogste toets die je indrukt wint. Twee samen maken zestien toetsen.', spec: '16 pootjes, DIP' },
  lcd: { what: 'Een lettervenster van twee regels met 16 letters (LCD met een HD44780). De computer van Schakel schrijft er woorden op.', spec: '16 pootjes op één rij, 5 volt', note: 'Neem er een met gesoldeerde pootjes: dan hoef je niet te solderen.' },
  c245: { what: 'Een poortje voor acht draadjes dat open of dicht kan. Dicht laat het de draadjes vrij voor een andere chip.', spec: '20 pootjes, DIP' },
  sram: { what: 'De geheugenchip van de computer van Schakel. Hij onthoudt ruim honderdduizend getallen; de computer gebruikt er 16.', spec: '32 pootjes, breed (600 mil)', note: 'Breder dan de andere blokjes: hij staat met zijn pootjes in kolom c en g.' },
  eeprom: { what: 'Geheugen dat blijft (EEPROM): onthoudt je programma ook als de stroom eraf gaat. Hij past op de plek van de geheugenchip.', spec: '28 pootjes, breed (600 mil)', note: 'Net zo breed als de geheugenchip: hij staat in kolom c en g, twee rijen lager.' },
  c393: { what: 'Een vergelijker (comparator): kijkt welke van twee spanningen hoger is. Is plus hoger dan min, dan laat zijn uitgang los. Voor de bouwles Het neuron met stroomremmen.', spec: '8 pootjes, DIP' },
  pot: { what: 'Een draaiknop (potmeter): een stroomrem die je zelf groter of kleiner draait. Het middelste pootje pakt een deel van de spanning, en dat deel kies jij.', spec: '10k, 3 pootjes op een rij', note: 'Knip de twee grote zijlipjes af, dan past hij in je prikbord.' },
  meter: { what: 'Een meetapparaat (multimeter): meet hoeveel spanning er tussen twee plekken staat en piept als een draadje heel is. Zo vind je waar een fout in je schakeling zit.', spec: 'UNI-T UT131B · tot 250 V · doorpiepen', note: 'De batterijen en de meetpennen zitten erbij.' },
  buzzer: { what: 'Een toonzoemer (passieve zoemer): een klein luidsprekertje in een zwart busje. Hij piept alleen als je hem snel aan en uit zet, en hoe sneller dat gaat, hoe hoger de toon. Voor de bouwles De toonzoemer.', spec: 'passief · 5 V · 12 mm, 2 pootjes', note: 'Neem een passieve zoemer, geen actieve: een actieve zoemer piept altijd op dezelfde toon. Verpakking met 5 stuks.' },
  dupont: { what: 'Soepele draadjes met een pinnetje aan beide kanten. Daarmee verbind je prikborden die naast elkaar liggen.', spec: '20 cm, 10 stuks', note: 'Verpakking met 10 draadjes.' },
});

const glossary: Record<string, Term> = {
  stroom: { t: 'Stroom', s: 'Elektriciteit die beweegt, zoals water dat door een slang loopt.', x: 'Het aantal ladingsdragers per seconde. Eenheid: ampère (A). Een LED gebruikt ongeveer 0,01 A, dat is 10 milliampère.' },
  spanning: { t: 'Spanning', s: 'Hoe hard de elektriciteit geduwd wordt, zoals de druk in een waterslang.', x: 'Het verschil in elektrische potentiaal tussen twee punten. Eenheid: volt (V). Schakel werkt met 4,5 tot 5 V.' },
  kring: { t: 'Stroomkring', kid: 'rondje', s: 'Stroom loopt alleen als er een rondje is: van plus, door je onderdelen, terug naar min.', x: 'Een gesloten stroomkring. Is de kring ergens open, dan loopt er geen stroom. Een schakelaar opent en sluit de kring.' },
  weerstand: {inline: 'weerstand',  t: 'Weerstand', kid: 'stroomrem', s: 'Knijpt de stroom af, zoals een dunne plek in een slang.', x: 'Wet van Ohm: stroom = spanning ÷ weerstand. Eenheid: ohm (Ω). De gekleurde ringen geven de waarde aan.' },
  r220: {inline: 'weerstand',  t: 'Weerstand van 220 ohm', kid: 'stroomrem van 220', s: 'Op het strookje staat 220. Met vier ringen: rood, rood, bruin, goud. Met vijf ringen: rood, rood, zwart, zwart, bruin.', x: 'Bij 5 V en een rode LED loopt er (5 − 2) ÷ 220 = 14 milliampère. Dat is veilig voor de LED.' },
  r1k: {inline: 'weerstand',  t: 'Weerstand van 1 kilo-ohm', kid: 'stroomrem van 1k', s: 'Op het strookje staat 1k. Met vier ringen: bruin, zwart, rood, goud. Met vijf ringen: bruin, zwart, zwart, bruin, bruin.', x: '1 kΩ is 1000 ohm. Achter een chip houdt deze waarde de stroom op ongeveer 3 milliampère, ruim binnen wat een 74HC-uitgang kan leveren.' },
  r10k: {inline: 'weerstand',  t: 'Weerstand van 10 kilo-ohm', kid: 'stroomrem van 10k', s: 'Op het strookje staat 10k. Met vier ringen: bruin, zwart, oranje, goud. Met vijf ringen: bruin, zwart, zwart, rood, bruin.', x: '10 kΩ laat bij 5 V maar een halve milliampère door: genoeg om een signaal te geven, te weinig om iets te laten branden.' },
  r100k: {inline: 'weerstand',  t: 'Weerstand van 100 kilo-ohm', kid: 'stroomrem van 100k', s: 'Op het strookje staat 100k. Met vier ringen: bruin, zwart, geel, goud. Met vijf ringen: bruin, zwart, zwart, oranje, bruin.', x: '100 kΩ laat bij 5 V maar 50 microampère door. Genoeg als stuurstroom voor een transistor, te weinig voor iets anders.' },
  ldr: {inline: 'LDR',  t: 'LDR', kid: 'lichtsensor', s: 'Een stroomrem die verandert met het licht. Bij veel licht remt hij weinig, in het donker remt hij hard.', x: 'Light Dependent Resistor. Een GL5528 is in daglicht een paar kilo-ohm en in het donker meer dan een mega-ohm.' },
  condensator: {inline: 'condensator',  t: 'Condensator', kid: 'emmertje', s: 'Een emmertje voor stroom. Het loopt vol, en loopt later weer leeg.', x: 'Eenheid: farad (F), hier microfarad (µF). Een elco heeft een plus- en een min-poot; verkeerd om aansluiten kan hem beschadigen.' },
  latch: { t: 'Latch', kid: 'lampje dat onthoudt', s: 'Twee poortwachters die elkaar vasthouden en zo één bit onthouden.', x: 'Een SR-latch heeft een ingang om te zetten (set) en een om te wissen (reset). Van NEN-poorten (NAND) gebouwd reageert hij op een 0.' },
  flipflop: { t: 'Flip-flop', kid: 'geheugenvakje', s: 'Een vakje dat één bit bewaart, en alleen kijkt op het moment dat jij het zegt.', x: 'Een D-flipflop neemt de ingang D over op de stijgende flank van de klok. Een rij flip-flops heet een register.' },
  klok: { t: 'Klok', kid: 'tikker', s: 'Een signaal dat steeds aan en uit gaat en zo de maat aangeeft.', x: 'De kloksnelheid van een computer is het aantal tikken per seconde, in hertz. Jouw tikker doet er minder dan één; een telefoon miljarden.' },
  led: {inline: 'LED',  t: 'LED', kid: 'lampje', s: 'Een lampje dat bijna geen stroom gebruikt. De lange poot moet naar de plus.', x: 'Light Emitting Diode. Laat stroom in één richting door. Over een rode LED staat ongeveer 2 V; de rest vangt de weerstand op.' },
  breadboard: { inline: 'breadboard', t: 'Breadboard', kid: 'prikbord', s: 'Een plaat met gaatjes. De vijf gaatjes in één rij zitten onder de plaat aan elkaar vast.', x: 'In elke rij zijn a tot en met e verbonden en f tot en met j. De middengleuf scheidt links en rechts. De lange rijen aan de rand lopen over de hele lengte door.' },
  rail: { t: 'Voedingsrail', kid: 'plus-rij en min-rij', s: 'De twee lange rijen aan de rand. Rood is plus, blauw is min. Daar haalt alles zijn stroom vandaan.', x: 'Plus heet in schema\'s VCC, min heet GND (ground of massa).' },
  schakelaar: {inline: 'schakelaar',  t: 'Schakelaar', kid: 'knop', s: 'Een brug die je open of dicht zet. Is hij dicht, dan loopt er stroom. Is hij open, dan stopt de stroom.', x: 'Een drukknop maakt alleen contact zolang je drukt. Bij dit type zijn de pootjes tegenover elkaar altijd verbonden.' },
  transistor: {inline: 'transistor',  t: 'Transistor', kid: 'stroomdeurtje', s: 'Een schakelaar zonder knop. Een klein stroompje op de middelste poot zet de grote stroom open.', x: 'Een BC547 is een NPN-transistor met drie pootjes: collector, basis en emitter. Een kleine basisstroom laat een stroom van collector naar emitter lopen die meer dan 100 keer groter kan zijn.' },
  basis: { t: 'Basis', kid: 'stuurpoot', s: 'De middelste poot van het stroomdeurtje. Hier komt het kleine stroompje binnen.', x: 'De basis heeft altijd een weerstand nodig. Zonder loopt er te veel stroom en gaat de transistor stuk.' },
  collector: { t: 'Collector', s: 'Het pootje van het stroomdeurtje waar de grote stroom binnenkomt, van de kant van het lampje.', x: 'Bij een NPN-transistor stroomt de grote stroom van collector naar emitter zodra er een klein stroompje in de basis gaat.' },
  emitter: { t: 'Emitter', s: 'Het pootje van het stroomdeurtje waar de stroom weer uitgaat, meestal naar min.', x: 'De emitter stuurt de elektronen het dunne basislaagje in. Bij de BC547, platte kant naar je toe, is het het rechterpootje.' },
  halfgeleider: { t: 'Halfgeleider', s: 'Een stof die soms wel en soms geen stroom geleidt. Silicium is de bekendste.', x: 'Door een heel klein beetje van een andere stof toe te voegen (doteren) en een spanning aan te leggen, kies je of hij geleidt. Diodes, transistors en chips zijn van halfgeleiders gemaakt.' },
  silicium: { t: 'Silicium', s: 'De halfgeleider waar bijna alle chips van zijn gemaakt. Het komt uit gewoon zand.', x: 'Zuiver silicium wordt in dunne plakjes (wafers) gezaagd. Daarop maken fabrieken met licht en chemicaliën miljarden transistors tegelijk.' },
  elektron: { t: 'Elektron', s: 'Een piepklein deeltje met een negatieve lading. Als elektronen bewegen, loopt er stroom.', x: 'In metaal zitten elektronen die los kunnen bewegen. Daarom geleidt metaal. Afgesproken is dat stroom van plus naar min loopt; de elektronen gaan eigenlijk andersom.' },
  diode: { t: 'Diode', s: 'Een onderdeel dat stroom maar in één richting doorlaat.', x: 'Een diode is P-silicium tegen N-silicium. Van anode (P) naar kathode (N) laat hij stroom door, andersom niet. Een LED is een diode die licht geeft.' },
  anode: { t: 'Anode', s: 'De kant van een diode of lampje waar plus op moet. Bij een lampje de lange poot.', x: 'De anode is de P-kant van de diode. In een schema wijst het pijltje van de anode naar de kathode.' },
  kathode: { t: 'Kathode', s: 'De kant van een diode of lampje waar min op moet. Bij een lampje de korte poot, aan de platte kant.', x: 'De kathode is de N-kant van de diode. Op een gewone diode staat er een streepje aan deze kant.' },
  poort: { t: 'Logische poort', kid: 'poortwachter', s: 'Een schakeling die een ja-of-nee-vraag beantwoordt.', x: 'Een poort heeft ingangen en een uitgang die 0 of 1 zijn. Alle rekenwerk in een computer is opgebouwd uit poorten.' },
  nand: { t: 'NEN-poort (NAND)', s: 'Zegt ja, behalve als beide ingangen ja zeggen.', x: 'NAND komt van NOT-AND: niet-en. De uitgang is 0 alleen als alle ingangen 1 zijn. Met alleen NEN-poorten kun je elke andere poort maken.' },
  and: { t: 'EN-poort (AND)', s: 'Zegt alleen ja als beide ingangen ja zeggen.', x: 'De uitgang is 1 alleen als alle ingangen 1 zijn. In een chip is het een NEN-poort met een omkeerder erachter.' },
  or: { t: 'OF-poort (OR)', s: 'Zegt ja als minstens één van de ingangen ja zegt.', x: 'De uitgang is 0 alleen als alle ingangen 0 zijn. Een OF-poort is een NOF-poort met een omkeerder erachter. De chip 74HC32 heeft er vier.' },
  xor: { t: 'ANDERS-poort (XOR)', s: 'Zegt ja als precies één van de twee ingangen ja zegt.', x: 'XOR komt van exclusive OR: exclusief of. De uitgang is 1 als de ingangen verschillen. Bij optellen geeft ANDERS het cijfer van de som.' },
  chip: {inline: 'chip',  t: 'Chip', kid: 'zwart blokje', s: 'Een blokje met pootjes. Erin zitten heel veel piepkleine stroomdeurtjes.', x: 'Officieel: geïntegreerde schakeling (IC). De 74HC-serie bevat kant-en-klare poorten en werkt op 2 tot 6 V.' },
  pin: {inline: 'pin',  t: 'Pin', kid: 'pootje', s: 'Elk pootje van een blokje heeft een nummer en een taak.', x: 'Tel vanaf de inkeping: pin 1 zit linksboven, daarna tegen de klok in. De hoogste pin zit dus rechtsboven, tegenover pin 1.' },
  pulldown: { t: 'Pull-down weerstand', s: 'Een stroomrem die een ingang rustig op nee houdt zolang je de knop niet indrukt.', x: 'Een CMOS-ingang die nergens aan vastzit zweeft en pikt storing op. Een weerstand van 10 kΩ naar min geeft een duidelijke 0.' },
  bit: { t: 'Bit', s: 'Eén lampje: aan of uit, 1 of 0.', x: 'De kleinste eenheid van informatie. Acht bits vormen een byte en kunnen 256 verschillende waarden aannemen.' },
  binair: { t: 'Binair', s: 'Tellen met alleen 0 en 1. Elk lampje is twee keer zoveel waard als het lampje ernaast.', x: 'Het tweetallig stelsel. De plaatsen zijn 1, 2, 4, 8, 16 waard in plaats van 1, 10, 100.' },
  carry: { t: 'Carry', kid: 'onthouden', s: 'Past een som niet in één lampje, dan schuif je er één door naar links. Net als bij 7 + 5.', x: 'Het overdrachtsbit. Bij 1 + 1 is de som 0 en de carry 1: samen binair 10, dat is twee.' },
  halfadder: { t: 'Half adder', s: 'Een schakeling die twee bits optelt.', x: 'Bestaat uit één ANDERS-poort (XOR) voor de som en één EN-poort (AND) voor de carry. Een full adder kan ook een carry van rechts meenemen.' },
  eeprom: { t: 'EEPROM', kid: 'geheugen dat blijft', s: 'Een geheugenchip die zijn getallen onthoudt, ook zonder stroom.', x: 'In een EEPROM zit elke bit als een klein beetje lading opgesloten achter een isolerend laagje. Schrijven duurt langer dan bij RAM, ongeveer een honderdste seconde per getal. Flashgeheugen in een SSD of USB-stick is er een snel familielid van.' },
  register: { t: 'Register', kid: 'rij vakjes', s: 'Een rij geheugenvakjes die samen één getal bewaren.', x: 'Alle flip-flops in een register delen dezelfde klok, zodat ze op hetzelfde moment kijken. Een register van 4 bits bewaart 0 tot en met 15. Een processor heeft er een handvol van.' },
  alu: { t: 'ALU', kid: 'rekenblok', s: 'Het deel van een computer dat rekent: optellen, aftrekken en vergelijken.', x: 'Arithmetic Logic Unit. Een stuursignaal kiest de bewerking. Aftrekken doet hij met dezelfde opteller: alle bits van B omkeren en er 1 bij optellen. Dat heet tweecomplement.' },
  segment: { t: '7-segmentdisplay', kid: 'cijferschermpje', inline: '7-segmentdisplay', s: 'Zeven lampjes in de vorm van een 8. Door de juiste streepjes aan te zetten maak je elk cijfer.', x: 'Bij een display met gemeenschappelijke kathode zitten alle min-kanten aan elkaar (COM). De streepjes heten a tot en met g: a bovenaan, dan met de klok mee tot f, en g in het midden.' },
  decoder: { t: 'Decoder', kid: 'vertaler', s: 'Een blokje dat een getal omzet in iets anders, hier in de streepjes van een cijfer.', x: 'De 74HC4511 zet een getal van 0 tot en met 9 in vier bits (BCD) om in zeven segmentsignalen. Getallen boven de 9 geven een leeg scherm.' },
  teller: { t: 'Teller', kid: 'stappenteller', s: 'Een schakeling die bij elke tik één verder telt.', x: 'Een binaire teller zoals de 74HC161 telt van 0 tot en met 15 en begint dan opnieuw. In een processor heet de teller die de stappen bijhoudt de programmateller.' },
  not: { t: 'NIET-poort (NOT)', kid: 'omkeerder', s: 'Maakt van ja nee, en van nee ja.', x: 'Ook wel inverter genoemd. Met één transistor en twee weerstanden bouw je er een. In schema\'s is het een driehoekje met een rondje op de punt.' },
  nor: { t: 'NOF-poort (NOR)', s: 'Zegt alleen ja als geen van de ingangen ja zegt.', x: 'NOR komt van NOT-OR: niet-of. De uitgang is 1 alleen als alle ingangen 0 zijn. Net als met NEN kun je met alleen NOF-poorten elke andere poort bouwen.' },
  programma: { t: 'Programma', s: 'Een lijst opdrachten die een computer stap voor stap uitvoert.', x: 'De programmateller wijst steeds de volgende opdracht aan. Een sprongopdracht zet de teller terug, zodat een stuk van het programma zich herhaalt. Dat heet een lus.' },
  multimeter: { inline: 'multimeter', t: 'Multimeter', kid: 'meetapparaat', s: 'Een kastje met een draaiknop en twee pennen, een rode en een zwarte. Het laat zien hoeveel spanning er tussen twee plekken staat, en piept als een draadje heel is.', x: 'Met de knop kies je wat je meet: spanning (volt), stroom (ampère) of weerstand (ohm). Doorpiepen test of er een verbinding is. Spanning meet je naast een onderdeel, met de voeding aan; doorpiepen en weerstand meten doe je met de voeding los.' },
  datasheet: { t: 'Datasheet', s: 'De handleiding van een onderdeel, gemaakt door de fabriek.', x: 'Bevat de pinbezetting en de maximale spanning en stroom. Zoek op het typenummer plus het woord datasheet.' },
  ...chipGlossary('nl'),
  ...nlVaktermen(),
};

const raw = [...lessen1, ...lessen2, ...lessen3];

/**
 * De lessen zijn genummerd in de volgorde van raw. Lessen die later zijn toegevoegd krijgen een eigen
 * nummer, zodat de adressen (#les-N) van bestaande lessen gelijk blijven.
 */
const NEW_IDS: Record<string, number> = { 'cijfers-op-een-schermpje': 21, 'de-teller': 22, 'de-computer-op-je-scherm': 23, 'de-omkeerder': 24, 'het-rustlampje': 25, 'het-slot-zonder-chip': 26, 'rekenen-tot-255': 27, 'het-lekkende-emmertje': 40, 'het-neuron': 44, 'het-neuron-met-stroomremmen': 63, 'de-bel-voor-en-achter': 45, 'de-traplamp-zonder-chip': 46, 'de-traplamp-uit-vier-nen-poorten': 47, 'optellen-zonder-chip': 48, 'onthouden-zonder-chip': 49, 'het-geheugenvakje-zonder-chip': 50, 'een-geheugen-met-twee-plekken': 51, 'de-teller-zonder-chip': 52, 'op-en-af-tellen-zonder-chip': 53, 'de-stappenteller-zonder-chip': 54, 'de-kiezer-zonder-chip': 55, 'de-vertaler-zonder-chip': 56, 'de-toetsenchip-zonder-chip': 57, 'het-cijferblokje-zonder-chip': 58, 'het-poortje-zonder-chip': 59, 'de-volle-opteller-zonder-chip': 61, 'de-tikker-zonder-555': 62, 'het-berichtje-over-de-draad': 60, 'meten-en-fouten-zoeken': 65, 'de-toonzoemer': 66 };
let counted = 0;
const lessons: Lesson[] = raw.map((l) => {
  const u = uitleg[l.title];
  if (!u || u.steps.length !== l.steps.length) throw new Error('Uitleg ontbreekt of klopt niet voor: ' + l.title);
  const slug = l.title.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const id = NEW_IDS[slug] ?? ++counted;
  return { ...l, id, slug, estimate: lessonEstimate(slug), intro: u.intro, steps: l.steps.map((st, k) => ({ ...st, why: u.steps[k][0], without: u.steps[k][1] })) };
});

// Keep published lesson addresses stable while inserting the two intermediate builds.
lessons.splice(lessons.findIndex((l) => l.slug === 'de-rekenmachine'), 0, workshop(18, 0), workshop(19, 0));
lessons.splice(lessons.findIndex((l) => l.slug === 'de-computer-op-je-scherm') + 1, 0, workshop(20, 0));
lessons.splice(lessons.findIndex((l) => l.slug === 'rekenen-tot-255') + 1, 0, ...calculator(lessons.find((l) => l.slug === 'rekenen-tot-255')!).nl);
lessons.splice(lessons.findIndex((l) => l.slug === 'de-rekenmachine-van-255') + 1, 0, ...computer().nl);

export const nl: Content = {
  checked: checkedSince('nl'),
  parts,
  glossary,
  chapters: [
    { id: VERHAAL_CHAPTER_ID, title: 'Wat een computer doet', sub: 'Drie korte lessen zonder spullen: eerst snappen, dan bouwen', icon: 'story' },
    { id: 0, title: 'Voor je begint', sub: 'Leer je spullen en het prikbord kennen', icon: 'box' },
    { id: 1, title: 'Licht', sub: 'Lampjes, knoppen en stroom die zelf schakelt', icon: 'lamp' },
    { id: 2, title: 'Slimme schakelingen', sub: 'Schakelingen die een vraag beantwoorden', icon: 'lock' },
    { id: 3, title: 'Rekenmachine', sub: 'Tellen en optellen met lampjes', icon: 'calc' },
    { id: 4, title: 'Geheugen', sub: 'Lampjes die onthouden en een tikker die vanzelf loopt', icon: 'memory' },
    { id: 5, title: 'Computer', sub: 'Een teller, een register, aftrekken en je eigen programma', icon: 'computer' },
    { id: 7, title: 'De grote rekenmachine', sub: 'Plus, min, keer en delen met getallen tot 255', icon: 'calc' },
    { id: COMPUTER_CHAPTER, title: 'De computer van Schakel', sub: 'Een echte 8-bit computer met een geheugenchip', icon: 'computer' },
    { id: PC_CHAPTER_ID, title: 'Van jouw computer naar je laptop', sub: 'Elk onderdeel van een gewone pc, en wat jij er al van bouwde', icon: 'computer' },
    { id: AI_CHAPTER_ID, title: 'Hoe AI werkt', sub: 'Hoe een computer leert van voorbeelden, van één neuron tot een chatbot', icon: 'brain' },
    { id: AI_TECH_CHAPTER_ID, title: 'Onder de motorkap van AI', sub: 'Extra route: van rekenen met fouten tot aandacht in een taalmodel, met een vakroute door de wiskunde onder AI', icon: 'brain' },
    { id: SOFTWARE_CHAPTER_ID, title: 'Van computer tot software', sub: 'Extra route: hoe woorden opdrachten worden, apps samen één processor delen en een spel een wereld tekent', icon: 'computer' },
    { id: PCB_CHAPTER_ID, title: 'Pc samenstellen', sub: 'Zelf een echte pc in elkaar zetten, stap voor stap', icon: 'tools' },
    { id: REKEN_CHAPTER_ID, title: 'Rekenen met lampjes', sub: 'Extra route: van een schakelaar en een lampje tot plus, min, keer en delen', icon: 'calc' },
    { id: NET_CHAPTER_ID, title: 'Netwerk en veiligheid', sub: 'Hoe computers met elkaar praten, en hoe je dat veilig houdt', icon: 'wifi' },
    { id: 6, title: 'Eigen chips', sub: 'Extra route: bouw zelf wat er in een blokje zit', icon: 'npn' },
    { id: DIEP_CHAPTER_ID, title: 'Nog dieper', sub: 'Extra route: maak zelf een stroomrem, een schakelaar en een relais, en zie hoe een chip ontstaat', icon: 'npn' },
    { id: VAK_CHAPTER_ID, title: 'Vakroute: elektronica en digitale techniek', sub: 'Extra route op Technisch niveau: reken zelf na wat je bouwde, zoals een vakopleiding het leert', icon: 'chip' },
    { id: GESCHIEDENIS_CHAPTER_ID, title: GESCHIEDENIS_CHAPTER.title[0], sub: GESCHIEDENIS_CHAPTER.sub[0], icon: GESCHIEDENIS_CHAPTER.icon },
    { id: TOEKOMST_CHAPTER_ID, title: TOEKOMST_CHAPTER.title[0], sub: TOEKOMST_CHAPTER.sub[0], icon: TOEKOMST_CHAPTER.icon },
    { id: IDEEEN_CHAPTER_ID, title: IDEEEN_CHAPTER.title[0], sub: IDEEEN_CHAPTER.sub[0], icon: IDEEEN_CHAPTER.icon },
    { id: APP_CHAPTER_ID, title: APP_CHAPTER.title[0], sub: APP_CHAPTER.sub[0], icon: APP_CHAPTER.icon },
    { id: BEV_CHAPTER_ID, title: BEV_CHAPTER.title[0], sub: BEV_CHAPTER.sub[0], icon: BEV_CHAPTER.icon },
    ...PAD_VERHALEN.map((v) => ({ id: v.id, title: v.titel[0], sub: v.sub[0], icon: 'story' })),
  ],
  lessons,
};

