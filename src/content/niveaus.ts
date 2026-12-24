/**
 * Teksten per leeftijd. Ontdekker (8-11) is de gewone les uit nl.ts en en.ts.
 * Bouwer (12-15) noemt de vakwoorden meteen en rekent een beetje. Maker is technisch: formules, typenummers en ontwerpkeuzes.
 * Per les en per niveau: learn (wat je leert, bij het lesbegin) en snap (de uitleg na het bouwen).
 * De snap staat onder de gewone uitleg, dus hij hoeft die niet te herhalen.
 * De schakeling, de stappen en het nakijken zijn op elk niveau hetzelfde. Zie applyLevel in src/levels.ts.
 */
export interface LevelText { learn: string; snap: string }
export type LevelTexts = Record<string, { bouwer: LevelText; maker: LevelText }>;

export const niveausNl: LevelTexts = {
  'je-spullen': {
    bouwer: { learn: 'Je herkent elk onderdeel aan zijn vorm en weet wat het in een schakeling doet.', snap: 'Je kent nu de bouwstenen: weerstand, LED, drukknop, transistor, chip en condensator. Elke les zegt welk onderdeel in welk gaatje komt, dus je hoeft niets uit je hoofd te leren.' },
    maker: { learn: 'Overzicht van de componenten: passief (weerstand, condensator, LDR), actief (NPN-transistor, 74HC-logica, NE555) en de LED als indicator.', snap: 'Alle schakelingen draaien op 5 V. LED’s krijgen altijd een serieweerstand; chips komen uit de 74HC-familie (CMOS) en krijgen voeding op hun hoekpennen.' },
  },
  'het-prikbord': {
    bouwer: { learn: 'Je weet welke gaatjes onder het breadboard verbonden zijn en hoe je daar een verbinding mee maakt zonder te solderen.', snap: 'In elke rij zitten vijf gaatjes (a tot e, en f tot j) aan één metalen strip. De gleuf in het midden scheidt de twee helften, zodat een chip er overheen kan. De plus- en min-rails lopen over de hele lengte.' },
    maker: { learn: 'Hoe een breadboard van binnen verbonden is: rijen van vijf contacten per helft, gescheiden door het DIP-kanaal, met doorlopende voedingsrails.', snap: 'Elke rij van vijf is één node. Het kanaal is precies 0,3 inch breed voor DIP-behuizingen. Let op: bij sommige lange borden zijn de rails halverwege onderbroken.' },
  },
  'je-eerste-lampje': {
    bouwer: { learn: 'Een stroomkring moet gesloten zijn, en een weerstand beperkt de stroom door de LED.', snap: 'De stroom loopt van plus door de weerstand en de LED terug naar min. De LED laat stroom maar in één richting door: lange poot (anode) naar plus. De weerstand van 220 ohm houdt de stroom op ongeveer 14 milliampère.' },
    maker: { learn: 'Gesloten kring, diodegedrag van de LED en het dimensioneren van de serieweerstand met de wet van Ohm.', snap: 'I = (5 V − 2 V) / 220 Ω ≈ 14 mA, ruim onder de 20 mA van een standaard-LED. Zonder serieweerstand bepaalt alleen de interne weerstand van voeding en LED de stroom, en dat gaat mis.' },
  },
  'meten-en-fouten-zoeken': {
    bouwer: { learn: 'Je meet spanning met een multimeter en vindt zo een onderbreking in de kring.', snap: 'Een multimeter op de stand 20 V meet de spanning tussen zijn twee pennen. Over de voeding staat 5 V, over de LED ongeveer 2 V en over de weerstand de rest. Doorpiepen test of er een verbinding is; dat doe je altijd met de voeding los.' },
    maker: { learn: 'Spanning meten over componenten, de spanningswet van Kirchhoff in de praktijk en fouten zoeken door de kring na te meten.', snap: 'De som van de spanningen langs een gesloten kring is nul: 5 V = 2 V (LED) + 3 V (weerstand). Meet ten opzichte van min langs de kring; waar de spanning wegvalt, zit de onderbreking. Doorpiepen meet een lage weerstand en doe je alleen met de voeding los.' },
  },
  'de-seinlamp': {
    bouwer: { learn: 'Een schakelaar opent en sluit de kring. Gesloten noemt een computer 1, open noemt hij 0.', snap: 'De drukknop is een onderbreking in de kring die je met je vinger dichtdrukt. Twee standen, aan en uit, zijn genoeg om informatie door te geven: daarom werkt een computer met enen en nullen.' },
    maker: { learn: 'Een mechanische schakelaar als binaire ingang, en waarom twee toestanden de basis zijn van digitale logica.', snap: 'Een tactiele schakelaar sluit twee pennenparen kort. In digitale schakelingen wordt zo’n contact meestal met een pull-up of pull-down weerstand gebruikt, zodat de ingang nooit zweeft.' },
  },
  'de-onzichtbare-vinger': {
    bouwer: { learn: 'Een transistor is een schakelaar die je met een klein stroompje bedient in plaats van met je vinger.', snap: 'Een klein stroompje in de basis van de NPN-transistor laat een veel grotere stroom door van collector naar emitter. Zo kan de ene schakeling de andere bedienen. Een processor bestaat uit miljarden van zulke schakelaars.' },
    maker: { learn: 'De NPN-transistor in schakelbedrijf: basisstroom stuurt de collectorstroom, met een basisweerstand om de basisstroom te begrenzen.', snap: 'Met 10 kΩ in de basis loopt er ongeveer (5 − 0,7) / 10 000 ≈ 0,4 mA basisstroom. Bij een versterking van ruim 100 is dat genoeg om de LED-stroom volledig in verzadiging door te laten.' },
  },
  'het-nachtlampje': {
    bouwer: { learn: 'Een sensor kan de plaats van je vinger innemen: een LDR stuurt de transistor op basis van licht.', snap: 'De LDR en de weerstand van 100k vormen samen een spanningsdeler. In het licht is de LDR laag en trekt hij de basis naar min, zodat de transistor dicht blijft. In het donker wordt de LDR hoog en stuurt de 100k de transistor open.' },
    maker: { learn: 'Een LDR in een spanningsdeler als lichtafhankelijke stuurspanning voor een NPN-schakelaar.', snap: 'De basis ziet Vb = 5 V · R_LDR / (R_LDR + 100 kΩ). Bij daglicht (enkele kΩ) blijft Vb ver onder 0,6 V; in het donker (meer dan 1 MΩ) stijgt hij erboven. Het omslagpunt verschuift met de waarde van de vaste weerstand.' },
  },
  'het-berichtje-over-de-draad': {
    bouwer: { learn: 'Een schuifregister zet bits die na elkaar komen om in bits naast elkaar. Zo werkt de ontvanger van elk netwerk.', snap: 'Vier D-flipflops in een ketting, met één gezamenlijke klok. Bij elke stijgende flank neemt elk vakje de uitgang van zijn voorganger over. Na vier tikken staat een heel nibble klaar.' },
    maker: { learn: 'Een 4-bit SIPO-schuifregister uit twee 74HC74, als basis van seriële communicatie (UART, SPI).', snap: 'Alle flipflops klokken synchroon; doordat de propagatietijd van Q groter is dan de hold-tijd van D schuift de data precies één positie. SPI gebruikt een aparte klokdraad (SCLK), een UART spreekt een baudrate af en synchroniseert op een startbit.' },
  },
  'de-toonzoemer': {
    bouwer: { learn: 'Een NE555 als oscillator met een klein emmertje: hij tikt zo snel dat een zoemer er een toon van maakt. Een draaiknop als stroomrem kiest de frequentie.', snap: 'Het emmertje van 100 nF laadt via R1 (1k) en R2 (de draaiknop) op tot twee derde van 5 V en ontlaadt via R2 tot een derde. De frequentie is 1,44 ÷ ((R1 + 2 × R2) × C): met R2 = 6 kΩ ongeveer 1100 Hz, met 4 kΩ ongeveer 1600 Hz. Een kleinere stroomrem geeft dus een hogere toon.' },
    maker: { learn: 'Een astabiele NE555 in het hoorbare gebied, met een potmeter als R2 en een passieve zoemer via een serieweerstand op de uitgang.', snap: 'f = 1,44 ÷ ((R1 + 2·R2)·C), met de duty cycle (R1 + R2) ÷ (R1 + 2·R2). De uitgang is een blokgolf die de spoel van de zoemer aanstuurt; de boventonen op 3f, 5f en 7f geven het scherpe geluid. R1 houdt de stroom door pootje 7 klein als R2 naar nul gaat.' },
  },
  'het-neuron-met-stroomremmen': {
    bouwer: { learn: 'Een neuron met echte gewichten: elke ingang stuurt stroom door een stroomrem, de stromen samen maken één spanning, en een vergelijker zegt ja boven de drempel.', snap: 'Rij 7 is een gewogen gemiddelde: U = 5 V × (som van de gewichten die aan staan) ÷ (som van alle gewichten), met gewicht = 1 ÷ weerstand. De draaiknop geeft 2 of 3 volt als drempel. De LM393 zegt ja als de som hoger is.' },
    maker: { learn: 'Een analoge perceptron: gewichten als geleidingen, optellen via de wet van Kirchhoff, en een comparator als stapfunctie.', snap: 'Met geleidingen gᵢ = 1/Rᵢ is U = 5 V · Σ gᵢxᵢ / Σ gᵢ (stroomwet van Kirchhoff in het knooppunt). Dat is Σ wᵢxᵢ met wᵢ = gᵢ/Σg. De LM393 geeft 1 als U > θ, met θ uit de potmeter. Analoge AI-chips (in-memory computing) doen zo matrixvermenigvuldigingen met kolommen van weerstanden.' },
  },
  'het-neuron': {
    bouwer: { learn: 'Een neuron telt zijn ingangen met gewichten op en zegt ja vanaf een drempel. Met poorten bouw je de eenvoudigste: de meerderheid van drie.', snap: 'M = AB + BC + AC. Drie EN-poorten maken de paren, twee OF-poorten voegen ze samen. Dat is precies een neuron met gewichten 1, 1, 1 en drempel 2.' },
    maker: { learn: 'Een meerderheidsfunctie als drempelpoort (threshold logic), en het verband met een perceptron.', snap: 'Een perceptron geeft 1 als Σ wᵢxᵢ ≥ θ. Met w = (1, 1, 1) en θ = 2 is dat de meerderheid M = AB + BC + AC. Drempelpoorten zijn krachtiger dan losse AND/OR, maar XOR lukt met één neuron niet: daar zijn lagen voor nodig.' },
  },
  'het-lekkende-emmertje': {
    bouwer: { learn: 'Een condensator houdt lading vast en laat die via een weerstand langzaam weglopen. Zo bewaart DRAM een bit.', snap: 'Na Ververs staat de condensator op 5 V. Via de weerstand van 100k loopt de lading de basis in, zodat de transistor nog even geleidt. Als de spanning onder ongeveer 0,6 V zakt, gaat het lampje uit. Werkgeheugen ververst elk bit daarom ongeveer elke 64 milliseconde.' },
    maker: { learn: 'Een DRAM-cel als RC-ontlading: opslag als lading op een condensator, uitgelezen via een NPN-buffer, met verversen als oplossing voor lekstroom.', snap: 'τ = RC = 100 kΩ · 100 µF ≈ 10 s, belast door de diode tussen basis en emitter. Een echte DRAM-cel is een piepklein emmertje met één MOSFET; door lekstroom wordt elke cel ongeveer elke 64 ms ververst (refresh), en een sense amplifier herstelt bij elke leesactie de volle lading.' },
  },
  'het-alarm': {
    bouwer: { learn: 'Met twee transistors maak je een poort: een schakeling die een ja-nee-vraag beantwoordt. Deze heet NEN (NAND).', snap: 'Twee transistors in serie geleiden alleen als beide basissen stroom krijgen. Dan wordt de LED kortgesloten en gaat hij uit. In alle andere gevallen brandt hij: dat is NEN (NAND), niet-en. Met alleen NEN-poorten kun je elke andere poort maken.' },
    maker: { learn: 'Een NEN-poort (NAND) in RTL-stijl met twee NPN-transistors in serie, en waarom NEN universeel is.', snap: 'De seriegeschakelde transistors vormen het pull-down-pad; de LED staat parallel daaraan. Uitgang laag alleen bij A·B. NEN (NAND) is functioneel compleet: NIET (NOT), EN (AND), OF (OR) en ANDERS (XOR) zijn er allemaal uit op te bouwen.' },
  },
  'het-geheime-slot': {
    bouwer: { learn: 'Een chip bevat kant-en-klare poorten. De 74HC08 bevat vier EN-poorten (AND): alleen 1 als beide ingangen 1 zijn.', snap: 'De 74HC08 heeft voeding nodig op pen 14 (plus) en pen 7 (min). Elke EN-poort (AND) heeft twee ingangen en één uitgang. Binnenin zitten transistors, net als in jouw alarm, maar dan duizend keer kleiner.' },
    maker: { learn: 'Werken met een 74HC-logicachip: voeding, pinbezetting en de waarheidstabel van EN (AND).', snap: 'De 74HC08 is een quad 2-input EN (AND) in CMOS. Ongebruikte ingangen leg je aan een vast niveau, anders kunnen ze zweven en stroom trekken. Een uitgang kan een LED met 1 kΩ serieweerstand prima voeden.' },
  },
  'de-traplamp': {
    bouwer: { learn: 'De ANDERS-poort (XOR) geeft 1 als de ingangen verschillen. Dat is precies hoe een traplicht werkt.', snap: 'ANDERS (XOR) betekent exclusief of: één van de twee, maar niet allebei. Zet je één schakelaar om, dan verandert de uitgang altijd. Bij optellen is ANDERS het cijfer dat onder de streep komt.' },
    maker: { learn: 'De 74HC86 (vier ANDERS-poorten, XOR) en de rol van ANDERS als som-bit en als programmeerbare inverter.', snap: 'A ⊕ B = 1 als A ≠ B. ANDERS (XOR) met een vaste 1 inverteert, met een vaste 0 laat hij door: die eigenschap gebruik je later om met dezelfde opteller af te trekken.' },
  },
  'geheimtaal-van-lampjes': {
    bouwer: { learn: 'Binair tellen: elk bit is twee keer zoveel waard als het bit rechts ervan.', snap: 'Met n bits maak je 2ⁿ verschillende getallen: met 4 bits 0 tot en met 15, met 8 bits 0 tot en met 255. Een computer slaat alles op zo, ook letters, kleuren en geluid.' },
    maker: { learn: 'Positionele notatie in grondtal 2, het bereik van n bits en het verband met hexadecimaal.', snap: 'Waarde = Σ bᵢ · 2ⁱ. Vier bits vormen één hexadecimaal cijfer (0 tot F), daarom schrijven programmeurs bytes als twee hex-cijfers, zoals 0xFF voor 255.' },
  },
  'optellen-met-lampjes': {
    bouwer: { learn: 'Een halve opteller telt twee bits op met een ANDERS-poort (XOR) voor de som en een EN-poort (AND) voor de overdracht.', snap: 'De ANDERS (XOR) geeft de som: 1 als precies één ingang 1 is. De EN (AND) geeft de overdracht naar de volgende kolom: 1 als beide 1 zijn. 1 + 1 is binair 10: som 0, overdracht 1.' },
    maker: { learn: 'De half adder: S = A ⊕ B, C = A · B.', snap: 'Een half adder heeft geen carry-ingang, dus je kunt hem alleen voor het minst significante bit gebruiken. Voor de volgende kolommen heb je een full adder nodig.' },
  },
  'drie-ingangen': {
    bouwer: { learn: 'Een volledige opteller telt drie bits op: A, B en de overdracht uit de vorige kolom.', snap: 'Met drie ingangen kan de som 0 tot 3 zijn. Het som-lampje is het eenheden-bit, het overdracht-lampje is twee waard en schuift naar de volgende kolom.' },
    maker: { learn: 'De full adder: S = A ⊕ B ⊕ Cin, Cout = A·B + Cin·(A ⊕ B), hier opgebouwd met ANDERS-poorten (XOR) en NEN-poorten (NAND).', snap: 'De carry-uitdrukking is met NEN-poorten (NAND) te bouwen omdat A·B + C·D gelijk is aan NEN(NEN(A,B), NEN(C,D)). Zo heb je maar twee soorten chips nodig.' },
  },
  'twee-kolommen': {
    bouwer: { learn: 'Twee optellers naast elkaar tellen getallen van twee bits op, doordat de overdracht van de eerste naar de tweede gaat.', snap: 'De overdracht van kolom 1 komt als derde ingang in kolom 2. Daar is hij twee waard. Zo werkt optellen op papier ook: wat niet past, schuift één plek naar links.' },
    maker: { learn: 'Een 2-bit ripple-carry adder uit een half adder en een full adder.', snap: 'Bij een ripple-carry adder moet de carry door elke trap heen: de vertraging groeit lineair met het aantal bits. Snelle processors gebruiken daarom carry-lookahead.' },
  },
  'de-rekenmachine': {
    bouwer: { learn: 'De 74HC283 bevat vier volledige optellers achter elkaar: een 4-bit opteller in één chip.', snap: 'Je stelt twee getallen van 0 tot 15 in met schakelaars, en vijf LED’s tonen de som van 0 tot 30. Het vijfde lampje is de overdracht uit de laatste kolom en is 16 waard.' },
    maker: { learn: 'De 74HC283 4-bit binary full adder met fast carry, en hoe je hem cascadeert.', snap: 'De 74HC283 heeft intern carry-lookahead, dus hij is sneller dan vier losse full adders. C4 is de carry-out; die koppel je aan C0 van een tweede chip voor 8 bits.' },
  },
  'cijfers-op-een-schermpje': {
    bouwer: { learn: 'Een decoder vertaalt een binair getal naar de zeven segmenten van een cijfer.', snap: 'De 74HC4511 krijgt een getal van vier bits (0 tot 9) en zet de juiste segmenten a tot g aan. Elk segment is een LED. Hier delen alle segmenten één weerstand, in hun gezamenlijke min-aansluiting.' },
    maker: { learn: 'De 74HC4511 BCD-naar-7-segment-decoder/driver met latch en een ingang om alles te doven, op een display met gemeenschappelijke kathode.', snap: 'De 4511 toont alleen BCD 0 tot 9; codes 10 tot 15 geven een leeg display. Met LE kun je de ingang vastzetten, met BI het display doven en met LT alle segmenten testen.' },
  },
  'het-lampje-dat-onthoudt': {
    bouwer: { learn: 'Geheugen ontstaat door terugkoppeling: twee NAND-poorten die elkaars uitgang als ingang gebruiken.', snap: 'Dit is een SR-latch. Een kort signaal op SET of RESET zet hem in een stand, en daarna houdt de terugkoppeling die stand vast. Dit is het kleinste geheugen: één bit.' },
    maker: { learn: 'De SR-latch uit twee kruisgekoppelde NEN-poorten (NAND) (actief-lage ingangen) en de verboden toestand.', snap: 'Met S̄ = R̄ = 1 houdt de latch zijn toestand. S̄ = R̄ = 0 tegelijk dwingt beide uitgangen hoog; laat je ze daarna gelijktijdig los, dan is de eindtoestand onbepaald.' },
  },
  'de-tikker': {
    bouwer: { learn: 'De NE555 maakt een klok: een condensator laadt op en ontlaadt, steeds opnieuw.', snap: 'De condensator laadt via de weerstanden op tot twee derde van de voeding en ontlaadt dan tot een derde. Bij elke ronde wisselt de uitgang. Hoe groter de condensator of de weerstand, hoe langzamer de klok.' },
    maker: { learn: 'De NE555 als astabiele multivibrator en de RC-tijdsconstante.', snap: 'f ≈ 1,44 / ((R1 + 2·R2) · C). De condensator pendelt tussen ⅓ en ⅔ Vcc, zodat de frequentie nauwelijks afhangt van de voedingsspanning.' },
  },
  'het-geheugenvakje': {
    bouwer: { learn: 'Een D-flipflop onthoudt één bit en kijkt alleen naar de ingang op het moment van de klokpuls.', snap: 'De 74HC74 neemt de waarde van D over op de stijgende flank van de klok, en houdt die vast tot de volgende flank. Daardoor gebeurt alles in een computer in de maat van de klok.' },
    maker: { learn: 'De flankgetriggerde D-flipflop (74HC74) met asynchrone set en reset.', snap: 'Q volgt D alleen op de stijgende klokflank. Set en reset werken direct en actief laag. Houd de setup- en hold-tijd aan rond de flank, anders kan de flipflop metastabiel worden.' },
  },
  'de-teller': {
    bouwer: { learn: 'Een binaire teller is een rij flipflops die bij elke klokpuls één verder telt.', snap: 'De 74HC161 telt van 0 tot 15 en begint dan opnieuw. De NE555 geeft de tikken. In een processor wijst zo’n teller aan welke opdracht aan de beurt is: de programmateller.' },
    maker: { learn: 'De 74HC161 synchrone 4-bit teller met laden en reset, als programmateller.', snap: 'Synchroon wil zeggen: alle flipflops schakelen op dezelfde klokflank, dus geen ripple-glitches. Met de parallelle laadingang kun je naar een adres springen, de basis van een jump-instructie.' },
  },
  'het-getal-dat-blijft-staan': {
    bouwer: { learn: 'Een register is een rij flipflops met een gedeelde klok, die samen een getal bewaren.', snap: 'Alle flipflops krijgen hetzelfde BEWAAR-signaal en nemen dus tegelijk hun bit over. Een processor heeft een handvol registers waarin hij de getallen bewaart waarmee hij op dat moment rekent.' },
    maker: { learn: 'Een parallel register uit D-flipflops met een gedeelde klok.', snap: 'Een register is n D-flipflops met gemeenschappelijke klok. In een echte CPU zit er vaak een enable voor, zodat een register alleen laadt als de besturing dat aangeeft.' },
  },
  'plus-en-min': {
    bouwer: { learn: 'Aftrekken is optellen met het tweecomplement: alle bits van B omkeren en er 1 bij optellen.', snap: 'De ANDERS-poorten (XOR) keren B om als Aftrekken op 1 staat. Datzelfde signaal gaat naar de carry-ingang van de opteller en telt er 1 bij op. A + (niet B) + 1 is precies A − B.' },
    maker: { learn: 'Een adder/subtractor: tweecomplement via ANDERS (XOR) op B en de carry-in van de 74HC283.', snap: 'A − B = A + B̄ + 1. De mode-lijn stuurt zowel de ANDERS-poorten (XOR) als C0. Bij aftrekken betekent C4 = 1 dat er geen lening was, dus A ≥ B.' },
  },
  'de-computer-op-je-scherm': {
    bouwer: { learn: 'Een computer bestaat uit een klok, een programmateller, een programmageheugen, een rekeneenheid en registers.', snap: 'De klok tikt, de programmateller wijst een opdracht aan, de besturing voert die uit met de rekeneenheid en de registers. Verander je het programma, dan doet dezelfde hardware iets anders.' },
    maker: { learn: 'De fetch-execute-cyclus in een minimale programmeerbare machine.', snap: 'Dit is in feite een kleine Von Neumann-achtige machine: PC → geheugen → instructie → ALU → accumulator. De instructieset bepaalt wat de machine kan; het programma bepaalt wat hij doet.' },
  },
  'eerste-programma': {
    bouwer: { learn: 'Je bouwt een programmateller en een programmageheugen van draadjes, en ziet een programma stap voor stap draaien.', snap: 'De 74HC4017 zet bij elke stap één uitgang hoog. Met de draadjes die jij steekt kies je per stap welke handeling gebeurt. Je programma zit dus in de bedrading: zo werkten de eerste computers ook.' },
    maker: { learn: 'Een hardwired programmageheugen: een 74HC4017-ringteller als sequencer, met draden als instructiebits.', snap: 'De 4017 is een one-hot decimale teller: per klok precies één actieve uitgang. Elke draad naar een stuurlijn is één bit microcode. Vervang de draden door een EEPROM en je hebt een echt programmageheugen.' },
  },
  'rekenen-tot-255': {
    bouwer: { learn: 'Twee 4-bit optellers achter elkaar vormen een 8-bit opteller en aftrekker, voor getallen van 0 tot 255.', snap: 'De overdracht uit de eerste 74HC283 gaat naar de carry-ingang van de tweede. Daar is hij 16 waard. Met de ANDERS-poorten (XOR) ervoor kan dezelfde schakeling ook aftrekken.' },
    maker: { learn: 'Cascaderen van twee 74HC283’s tot een 8-bit ALU-kern met tweecomplement-aftrekken.', snap: 'C4 van de lage nibble gaat naar C0 van de hoge. Voor aftrekken gaat de mode-lijn naar alle acht ANDERS-poorten (XOR) en naar C0 van de lage nibble. Signed overflow herken je als de carry in en uit het tekenbit verschillen.' },
  },
  'de-telmachine': {
    bouwer: { learn: 'Een accumulator is een register dat de uitkomst van de rekeneenheid weer opvangt, zodat je door kunt rekenen.', snap: 'De opteller rekent geheugen plus B. Op de klokpuls van = neemt het register die uitkomst over. Zo bouwt het antwoord zich stap voor stap op, en blijft het tussenresultaat bewaard.' },
    maker: { learn: 'Een accumulator-architectuur: ALU-uitgang teruggekoppeld via een register naar zijn eigen ingang.', snap: 'Acc ← Acc + B op elke klokflank. Dit is het datapad van een accumulatormachine; de meeste vroege processors, zoals de 6502, hebben zo’n accumulator als centraal register.' },
  },
  'keer-met-de-tikker': {
    bouwer: { learn: 'Vermenigvuldigen is herhaald optellen: een teller telt af, en een flipflop zegt wanneer de machine klaar is.', snap: 'Bij = laadt de teller het aantal keer en wordt de accumulator 0. Bij elke tik telt de rekeneenheid B op en telt de teller één af. Bij 0 zet de BEZIG-flipflop de machine stil. Zo werkt een processor zonder vermenigvuldiger ook.' },
    maker: { learn: 'Vermenigvuldigen via herhaald optellen met een 74HC193 down-counter en een besturings-flipflop.', snap: 'Het aantal klokcycli is gelijk aan de vermenigvuldiger, dus O(n). Echte processors gebruiken shift-and-add (O(bits)) of een hardware-vermenigvuldiger. Het principe van datapad plus besturing is hetzelfde.' },
  },  'delen-met-rest': {
    bouwer: { learn: 'Delen is herhaald aftrekken: de teller telt op hoe vaak B in het geheugen past, en de overdracht van de opteller zegt wanneer het niet meer past.', snap: 'Bij elke tik trekt de rekeneenheid B af en telt de teller één op. Zodra de opteller zou moeten lenen, wordt de overdracht 0 en zet de BEZIG-flipflop de machine stil. De teller is het quotiënt, de accumulator de rest.' },
    maker: { learn: 'Delen van hele getallen met rest via herhaald aftrekken, met de carry-out van de ALU als vergelijker.', snap: 'Bij A − B via tweecomplement is C4 = 1 precies als A ≥ B (geen borrow). Dat is de stopconditie. Het aantal cycli is het quotiënt, dus O(n); echte processors delen door te schuiven en af te trekken, zoals een staartdeling, in O(bits) stappen.' },
  },  'drie-cijfers-op-een-rij': {
    bouwer: { learn: 'Een binair getal maak je decimaal door te tellen: een kopie telt af, drie tientellers tellen op.', snap: 'De kopie (twee 74HC193) neemt de teller over en telt af op een snelle klok. Bij elke stap tellen drie 74HC192 op, die na 9 hun buurman een tik geven. Op 0 nemen de 74HC4511’s het cijfer over en houden het vast.' },
    maker: { learn: 'Binair-naar-BCD-conversie door af te tellen, met een cascade van 74HC192 decadetellers en gelatchte 74HC4511-decoders.', snap: 'De conversie kost n klokcycli plus drie voor laden en wissen, dus maximaal 258 op een 555 van ongeveer 700 Hz: hooguit zo’n 0,4 s. LE op de borrow-uitgang voorkomt dat je de tussenstanden ziet.' },
  },  'de-rekenmachine-van-255': {
    bouwer: { learn: 'Een opdrachtregister onthoudt welke bewerking je koos: twee bits voor +, −, × en ÷.', snap: 'Vier knoppen gaan via OF-poorten (OR) naar twee bits: Aftrekken en Keer. Een 74HC74 klokt die bits in zodra je een knop indrukt. De besturing leest het register in plaats van de oude schakeldraadjes.' },
    maker: { learn: 'Een 2-bit instructieregister met encoder, als vervanging van handmatige mode-lijnen.', snap: 'De OR-encoder levert de opcode en een strobe (any-key) die beide D-flipflops klokt; de opcode is stabiel vóór de klokflank, en dender klokt steeds dezelfde waarde in. 00 = ADD, 10 = SUB, 01 = MUL, 11 = DIV: de besturing decodeert de opcode tot stuursignalen.' },
  },
  'de-geheugenchip': {
    bouwer: { learn: 'Een geheugenchip (RAM) bewaart op elke plek een getal. Vier adresbits kiezen een van de zestien plekken.', snap: 'Bij lezen zet de chip de inhoud van de gekozen plek op de bus. Bij schrijven opent de 74HC245 en zet jouw getal op de bus, en WE laag laat de chip het opslaan. Er mag altijd maar één blokje tegelijk op de bus praten.' },
    maker: { learn: 'Een SRAM (AS6C1008) met een tri-state buffer (74HC245) op een gedeelde 8-bit databus.', snap: 'Lezen: CE laag, CE2 hoog, OE laag, WE hoog; de SRAM drijft de bus. Schrijven: WE laag schakelt de uitgangen van de SRAM af en de 245 drijft de bus. Bus contention ontstaat als twee tri-state drivers tegelijk actief zijn; de besturing moet dat altijd voorkomen.' },
  },
  'de-programmateller': {
    bouwer: { learn: 'Een programmateller wijst de plek aan die aan de beurt is. Een kiezer bepaalt of jij of de teller het adres maakt.', snap: 'De 74HC161 telt bij elke tik één verder. De 74HC157 laat jouw draadjes of de teller door naar de adrespootjes van de geheugenchip. Zo leest de computer zijn programma plek voor plek.' },
    maker: { learn: 'Een 4-bit program counter (74HC161) met een 2:1-multiplexer (74HC157) op de adresbus.', snap: 'De PC incrementeert op de stijgende klokflank (ENP/ENT hoog, LOAD hoog); CLR is asynchroon. De mux kiest tussen handmatige adresinvoer en de PC, zoals de run/program-schakelaar van vroege zelfbouwcomputers. Een JMP wordt later een synchrone LOAD van de PC.' },
  },
  'halen-en-doen': {
    bouwer: { learn: 'Elke opdracht kost twee tikken: Halen zet de opdracht in het opdrachtregister, Doen voert hem uit.', snap: 'Een 74HC74 wisselt bij elke tik van fase. Bij Halen laadt het opdrachtregister (twee 74HC161) de bus en telt de programmateller één verder. Bij Doen houdt het register de opdracht vast voor de besturing.' },
    maker: { learn: 'Een twee-fasen fetch-execute-cyclus met een toggle-flipflop en een 8-bit instructieregister.', snap: 'De 74HC74 is als T-flipflop geschakeld (D = /Q). /Q stuurt ENP/ENT van de PC, Q stuurt LOAD van het IR (actief laag), zodat beide op dezelfde flank werken: IR ← M[PC], PC ← PC + 1. De hoge nibble is de opcode, de lage nibble het operand-adres.' },
  },
  'de-vertaler': {
    bouwer: { learn: 'Een decoder maakt van de grote helft van de opdracht één stuurdraadje. Laad en Toon zijn je eerste opdrachten.', snap: 'De 74HC138 zet bij Doen precies één uitgang laag. Uitgang 1 laat het werkgetal de bus laden, uitgang 5 laat de uitgang het werkgetal overnemen. Een tweede kiezer laat bij Doen de plek uit de opdracht naar het geheugen.' },
    maker: { learn: 'Instructiedecodering met een 74HC138, gegate met de execute-fase, plus een adres-mux voor de operand.', snap: 'De opcode (IR[6:4]) gaat naar A0-A2, IR[7] naar /E1 zodat opcodes 8-15 niets doen, en de execute-fase naar E3. De actief-lage uitgangen gaan direct naar /LOAD van de registers. In de execute-fase kiest een 157 IR[3:0] als geheugenadres: directe adressering.' },
  },
  'rekenen-uit-het-geheugen': {
    bouwer: { learn: 'Een rekenhart (ALU) rekent het werkgetal plus of min een getal uit het geheugen.', snap: 'De 74HC86 draaien het getal van de bus om bij Min, de 74HC283 tellen op. Twee 74HC157 laten bij Laad de bus en bij Plus en Min de som door naar het werkgetal. Een 74HC08 laat het werkgetal bij alle drie de opdrachten laden.' },
    maker: { learn: 'Een 8-bit ALU (add/sub met tweecomplement) in een accumulatorarchitectuur, met een mux voor de bron van de accumulator.', snap: 'Opcode-bit 4 is SUB (XOR-inversie plus carry-in), opcode-bit 5 kiest ALU-uitvoer of bus. /LOAD_A = /Y1 EN (AND) /Y2 EN /Y3. De carry-out van de hoge nibble is het overloop- of geen-leen-signaal voor een latere conditionele sprong.' },
  },
  'springen-bewaren-en-stoppen': {
    bouwer: { learn: 'Met Bewaar, Spring, Spring als over en Stop kan je computer onthouden, herhalen en beslissen.', snap: 'Een tweede 74HC245 zet bij Bewaar het werkgetal op de bus. Bij Spring laadt de programmateller de plek uit de opdracht. Een vlaggetje onthoudt Over van de laatste Plus of Min, en alleen dan springt Spring als over. Stop houdt de tik van het vakje Fase tegen.' },
    maker: { learn: 'STA via een tweede tri-state buffer, JMP/JC als synchrone PC-load, een carry-vlag en HLT via clock gating.', snap: 'WE = /Schrijf EN /Y4 (AND), OE van de 245 = /Y4. /LOAD_PC = /Y6 EN NEN(NIET /Y7, C). De carry-vlag (een 161 als 1-bit register) laadt alleen bij /Y2 EN /Y3. HLT: CLK_fase = tik EN /Y0, zodat de machine in de execute-fase van opcode 0 bevriest.' },
  },
  'jouw-programma': {
    bouwer: { learn: 'Met een klok loopt je computer vanzelf. Met een lus maak je keer uit plus en een teller.', snap: 'Een NE555 geeft de tikken, het draadje Vanzelf kiest tussen tikker en knop. Het programma telt zeven keer 6 op, bewaart het tussenantwoord op plek 13 en telt een teller op plek 12 af tot Spring als over niet meer springt.' },
    maker: { learn: 'Een astabiele 555 als systeemklok en een vermenigvuldiging in software met een lus.', snap: 'Het programma gebruikt geheugenvariabelen voor product en lusteller, omdat er maar één register is. De lus draait n + 1 keer omdat JC na SUB springt zolang er geen borrow is (teller ≥ 1 vóór de aftrekking). Ongeveer 14 klokken per iteratie: CPI 2, zeven instructies.' },
  },
  'geheugen-dat-blijft': {
    bouwer: { learn: 'Werkgeheugen vergeet alles zonder stroom, een EEPROM niet. Je zet je programma erin en het blijft staan.', snap: 'De AT28C256 past twee rijen lager in de voetafdruk van de oude chip. Hij schrijft alleen als pootje 22 hoog is: de 74HC14 draait het schrijfdraadje om voor pootje 22 en weer terug voor pootje 27. Zonder stroom vergeten de registers alles, het geheugen niet.' },
    maker: { learn: 'Een parallelle EEPROM (AT28C256) als programmageheugen op dezelfde voetafdruk als de SRAM.', snap: 'Een byte schrijf je met /WE, terwijl /OE hoog is (anders schrijft hij niet). /OE = NIET /WE (NOT) via één inverter, /WE vertraagd via een tweede, zodat /OE stijgt vóór /WE daalt. Eén byte schrijven duurt hooguit 10 ms; tijdens het schrijven geeft lezen bit 7 omgekeerd, zodat je ziet wanneer hij klaar is. Bij een klok van rond 1 Hz is dat ruim op tijd klaar.' },
  },
  'het-toetsenbord': {
    bouwer: { learn: 'Zestien toetsen worden een nummer van vier bits. Twee toetsen samen vullen een geheugenplek.', snap: 'Twee 74HC148 maken van de toetsen een nummer, een NEN-poort (NAND) zegt dat er een toets is. Dan schuiven twee 74HC161 het getypte getal vier bits op en zetten de nieuwe toets onderin. Een stroomrem en een schijfje voor de 74HC14 houden het stuiteren tegen.' },
    maker: { learn: 'Een 16-toetsen hex-keypad met twee gecascadeerde 74HC148 priority encoders en een 8-bit nibble-schuifregister uit twee 74HC161.', snap: 'Uitgangen actief laag: bit = NAND(A_hi, A_lo), bit 3 = NOT GS_hi, strobe = NAND(GS_hi, GS_lo). EO_hi → EI_lo geeft voorrang aan 8-15. Strobe via RC 100k/100 nF (10 ms) en twee Schmitt-inverters naar CLK van beide 161s in parallel-load, zodat Q_lo → D_hi een nibble-shift geeft.' },
  },
  'het-lettervenster': {
    bouwer: { learn: 'Letters zijn getallen. Een scherm met een eigen chipje tekent bij elk getal een letter.', snap: 'Toon zet het werkgetal als letter op het scherm. Commando (208) is Toon met bit 7: dan leest het scherm het werkgetal als opdracht, zoals 12 voor aan en 1 voor leeg. Een 74HC00 maakt E uit uitgang 5 van de vertaler en RS uit bit 7.' },
    maker: { learn: 'Een HD44780-LCD in 8-bit modus aan de accumulator, met E uit de decoder en RS uit IR7.', snap: 'E = NOT /Y5, zodat E hoog is tijdens execute van opcode 5/13 en daalt op de klok die execute afsluit; data (A) en RS (NOT IR7) zijn dan stabiel. IR7 gaat niet meer naar /E1 van de 138, dus opcodes 8-15 doen hetzelfde als 0-7. Na het aanzetten staat het display uit (opdracht 0x0C nodig); 1-regelmodus volstaat voor 16 tekens.' },
  },
  'spring-als-nul': {
    bouwer: { learn: 'Een nul-vlag zegt of het werkgetal 0 is. Spring als nul springt alleen dan.', snap: 'Zeven OF-poorten (OR) in twee 74HC32 maken van de acht bits van het werkgetal één seintje: 0 als alles 0 is. Bit 7 van de opdracht kiest met twee NEN-poorten (NAND) of de sprong naar dat seintje kijkt of naar het vlaggetje.' },
    maker: { learn: 'Een nul-vlag als NOR over de acht bits van de accumulator, en een voorwaardelijke sprong: opcode 7 met IR7 aan springt bij nul.', snap: 'Niet-nul = OR-boom over A0-A7 (zeven OR-poorten met twee ingangen). Springen = NAND(NAND(/IR7, C), OR(/IR7, niet-nul)): een 2:1-mux uit vrije poorten. De vlag zit niet in een latch, maar wordt steeds opnieuw uit de accumulator gemaakt. Dat klopt hier, omdat alleen LDA, ADD en SUB de accumulator schrijven. Opcode 0xF? springt bij nul, 0x7? bij carry.' },
  },



  'de-omkeerder': {
    bouwer: { learn: 'Met één transistor maak je een NIET-poort (NOT): de uitgang is altijd het omgekeerde van de ingang.', snap: 'Druk je, dan geleidt de transistor en neemt de stroom de kortere weg langs de LED. Laat je los, dan gaat de stroom door de LED. 1 wordt 0 en 0 wordt 1.' },
    maker: { learn: 'Een RTL-inverter met één NPN-transistor die de LED overbrugt.', snap: 'In verzadiging valt over de transistor maar zo’n 0,2 V, ver onder de drempel van de LED, dus die gaat uit. De weerstand naar plus voorkomt dat de transistor de voeding kortsluit.' },
  },
  'het-rustlampje': {
    bouwer: { learn: 'Twee transistors parallel maken een NOF-poort (NOR): de uitgang is alleen 1 als geen van beide ingangen 1 is.', snap: 'Elke transistor is een eigen weg langs de LED. Eén geleidende transistor is genoeg om de LED te overbruggen. Alleen als niemand drukt, brandt hij: niet-of, NOF (NOR). Ook NOF is universeel.' },
    maker: { learn: 'De RTL NOF-poort (NOR) met parallelle NPN-transistors, en NOF als universele poort.', snap: 'Parallelle pull-down-paden geven NOR, serie-paden geven NAND. Net als NEN is NOF universeel: met alleen NOF-poorten kun je elke schakeling bouwen.' },
  },
  'het-slot-zonder-chip': {
    bouwer: { learn: 'Een EN-poort (AND) is een NEN-poort (NAND) met een NIET-poort (NOT) erachter, en je bouwt hem hier zelf uit transistors.', snap: 'Rechts maakt een NEN (NAND) van twee transistors in serie. Links keert één transistor dat om. Samen geeft dat EN (AND), precies wat er in de 74HC08 zit, maar dan van losse onderdelen.' },
    maker: { learn: 'Een EN-poort (AND) uit discrete transistors: NEN (NAND) gevolgd door een inverter.', snap: 'In CMOS is EN (AND) ook altijd NEN (NAND) plus inverter, omdat een enkele CMOS-trap van nature inverteert. Daarom zijn NEN en NOF (NOR) de goedkoopste poorten op een chip.' },
  },  'de-bel-voor-en-achter': {
    bouwer: { learn: 'Een OF-poort (OR) is een NOF-poort (NOR) met een NIET-poort (NOT) erachter, en je bouwt hem hier zelf uit transistors.', snap: 'Rechts maken twee transistors parallel een NOF (NOR). Links keert één transistor dat om. Samen geeft dat OF (OR), precies wat er in de 74HC32 zit, maar dan van losse onderdelen.' },
    maker: { learn: 'Een OF-poort (OR) uit discrete transistors: NOF (NOR) gevolgd door een inverter.', snap: 'Parallelle pull-down-paden geven NOR; de inverter maakt er OR van. Twee uitgangen van poorten mag je niet direct verbinden (wired-OR), daarom zijn de ingangen hier gescheiden door de transistors.' },
  },
  'de-traplamp-zonder-chip': {
    bouwer: { learn: 'Een ANDERS-poort (XOR) uit vijf transistors: twee wegen langs het lampje, één voor allebei uit en één voor allebei aan.', snap: 'Twee parallelle transistors maken NOF (A, B). Dat stuurt een derde transistor die het lampje overbrugt. Twee transistors in serie overbruggen het lampje als A en B allebei 1 zijn. Alleen als A en B verschillen, brandt de LED: ANDERS (XOR).' },
    maker: { learn: 'Een RTL-achtige XOR met vijf NPN-transistors: Y = NIET (NOF (A, B) + A·B).', snap: 'De uitgangsknoop heeft twee pull-down-paden: één transistor gestuurd door NOR(A, B) en een serieketen A·B. Dat is een AOI-structuur (AND-OR-Invert). In CMOS kost een XOR doorgaans 8 tot 12 transistors.' },
  },
  'de-traplamp-uit-vier-nen-poorten': {
    bouwer: { learn: 'Met vier NEN-poorten (NAND) maak je een ANDERS-poort (XOR). NEN is universeel: elke poort is ermee te bouwen.', snap: 'Poort 1 geeft NEN (A, B). Poort 2 en 3 combineren dat met A en met B. Poort 4 maakt van hun twee antwoorden de uitkomst: 1 als A en B verschillen.' },
    maker: { learn: 'De klassieke XOR uit vier NAND-poorten en de functionele volledigheid van NAND.', snap: 'Met N = NAND(A, B) geldt Y = NAND(NAND(A, N), NAND(B, N)) = A XOR B. Drie poortvertragingen diep.' },
  },  'optellen-zonder-chip': {
    bouwer: { learn: 'Een half adder uit acht transistors: vijf voor ANDERS (XOR), drie voor EN (AND).', snap: 'De som is A ANDERS B en de carry is A EN B. Beide poorten bouw je uit transistors in RTL-stijl: parallel voor NOF (NOR), serie voor NEN (NAND), en een transistor als omkeerder.' },
    maker: { learn: 'Een discrete half adder: S = A ⊕ B als AOI-structuur, C = A·B als NAND plus inverter.', snap: 'Acht NPN-transistors en twaalf weerstanden voor één bit. Een ripple-carry-opteller van vier bits zou zo meer dan honderd transistors kosten, wat laat zien waarom integratie op chips nodig was.' },
  },
  'onthouden-zonder-chip': {
    bouwer: { learn: 'Een SR-latch uit twee kruislings gekoppelde transistors.', snap: 'Elke transistor is een omkeerder en stuurt via 10 kΩ de basis van de andere. Er zijn twee stabiele standen. Een knop geeft één basis extra stroom en zet de latch om.' },
    maker: { learn: 'Een bistabiele multivibrator: twee kruisgekoppelde RTL-inverters als SR-latch.', snap: 'De lusversterking is groter dan 1, dus de schakeling kiest één van twee stabiele punten. Een SRAM-cel is hetzelfde idee met twee CMOS-inverters (4 transistors) plus 2 toegangstransistors.' },
  },

  'het-geheugenvakje-zonder-chip': {
    bouwer: { learn: 'Een flankgestuurde D-flipflop uit acht NEN-poorten (NAND).', snap: 'Twee SR-latches letten op de klok en sturen een derde SR-latch die het bit vasthoudt. Alleen op de stijgende flank komt D door.' },
    maker: { learn: 'De klassieke flankgestuurde D-flipflop uit zes NAND-poorten, met de 3-ingangs-NAND als NAND + inverter + NAND.', snap: 'G3 = NAND(CLK, G2·G4) is hier opgebouwd uit 74HC00-poorten. Omdat G2·G4 niet verandert op de klokflank zelf, ontstaat er geen glitch. De echte 74HC74 is van binnen anders gebouwd, uit twee latches achter elkaar.' },
  },
  'een-geheugen-met-twee-plekken': {
    bouwer: { learn: 'Een RAM van 2 × 1 bit: adresdecodering voor schrijven en een multiplexer voor lezen.', snap: 'De klok van plek n is SCHRIJF · (adres = n). De uitgang is een 2-naar-1-multiplexer uit drie NEN-poorten. Een echt RAM is dit, maar dan in een raster.' },
    maker: { learn: 'Een minimaal SRAM-model: write-enable gedecodeerd per woord, uitlezen via een mux uit NAND-poorten.', snap: 'In een echte SRAM is de cel een 6T-latch op een woordlijn en bitlijnparen met sense amplifiers. Hier zijn het D-flipflops met gegate klok; dat is in een echt ontwerp af te raden (clock gating geeft scheefheid).' },
  },
  'de-teller-zonder-chip': {
    bouwer: { learn: 'Een synchrone binaire teller van 2 bits: T-flipflopgedrag uit D-flipflops.', snap: 'D0 = NIET Q0 en D1 = Q1 ANDERS Q0. Beide vakjes krijgen dezelfde klok (synchroon). Voor bit n geldt Dn = Qn ANDERS (Q0 · Q1 · … · Qn−1).' },
    maker: { learn: 'Een synchrone 2-bit teller met de next-state-logica D1 = Q1 ⊕ Q0, D0 = ¬Q0.', snap: 'De 74HC161 heeft per bit een T-functie met carry-enable (ENP·ENT) en een mux voor parallel laden. Synchroon tellen voorkomt de rimpelvertraging van een asynchrone teller.' },
  },
  'op-en-af-tellen-zonder-chip': {
    bouwer: { learn: 'Een synchrone op/af-teller van 2 bits: D1 = Q1 ANDERS (Q0 ANDERS richting).', snap: 'Omhoog: T1 = Q0. Omlaag: T1 = NIET Q0. Met de richting R is dat T1 = Q0 ANDERS R. Voor meer bits: Tn = EN van alle (Qi ANDERS R) eronder.' },
    maker: { learn: 'Een synchrone up/down-teller: next-state D1 = Q1 ⊕ Q0 ⊕ R, D0 = ¬Q0.', snap: 'De 74HC192/193 gebruiken aparte klokingangen CPU/CPD en asynchroon laden en resetten. De 192 decodeert 1001 en forceert 0000 voor BCD.' },
  },
  'de-stappenteller-zonder-chip': {
    bouwer: { learn: 'Een Johnson-teller (ringteller met omgekeerde terugkoppeling) van 2 bits met decodering.', snap: 'D0 = NIET Q1 en D1 = Q0 geeft de reeks 00, 10, 11, 01. Elke stand wordt herkend door een EN van twee uitgangen. Er verandert per tik maar één bit (Gray-achtig), dus de decodering geeft geen glitches.' },
    maker: { learn: 'Een 2-bit Johnson-teller met 2-input AND-decodering, het principe van de CD4017/74HC4017.', snap: 'Een n-traps Johnson-teller heeft 2n toestanden; decodering per toestand vraagt alleen twee aangrenzende bits. De 4017 heeft extra logica die ongeldige toestanden corrigeert.' },
  },
  'de-kiezer-zonder-chip': {
    bouwer: { learn: 'Een 2-naar-1-multiplexer uit NEN-poorten: Y = NEN(NEN(A, NIET S), NEN(B, S)).', snap: 'De NEN-NEN-vorm is gelijk aan EN-OF: (A · ¬S) + (B · S). De omkeerder is een NEN met beide ingangen samen.' },
    maker: { learn: 'Een 2:1-mux in NAND-NAND-logica, één bit van de 74HC157.', snap: 'Vier poorten, twee poortvertragingen van data naar uitgang en drie van S. Mux-bomen vormen de basis van registerbestanden en ALU-operandselectie.' },
  },
  'de-vertaler-zonder-chip': {
    bouwer: { learn: 'Een 2-naar-4-decoder: elke uitgang is een EN van de ingangen of hun omgekeerde.', snap: 'Y0 = ¬A·¬B, Y1 = A·¬B, Y2 = ¬A·B, Y3 = A·B. Elke uitgang is één minterm; precies één is waar.' },
    maker: { learn: 'Een 2:4-decoder met actief-hoge uitgangen, een verkleinde 74HC138.', snap: 'De 74HC138 is een 3:8-decoder met actief-lage uitgangen en drie enable-ingangen (¬E1, ¬E2, E3), zodat je decoders kunt cascaderen tot 1-uit-32.' },
  },
  'de-toetsenchip-zonder-chip': {
    bouwer: { learn: 'Een 4-naar-2-priority-encoder: A1 = K2 + K3, A0 = K3 + K1·¬K2.', snap: 'De voorrangsterm K1·¬K2 maak je met drie NEN-poorten (omkeerder, NEN, omkeerder). Zonder voorrang zou K1+K2 het ongeldige getal 3 geven.' },
    maker: { learn: 'Een priority encoder met NAND-voorrang en OR-uitgangen, een verkleinde 74HC148.', snap: 'De 74HC148 heeft actief-lage in- en uitgangen, plus GS (group select) en EO (enable out) voor cascadering. Hier is K0 impliciet: geen toets geeft 00, wat je met GS zou onderscheiden.' },
  },
  'het-cijferblokje-zonder-chip': {
    bouwer: { learn: 'Een BCD-naar-7-segmentdecoder voor 0 tot 3, per segment een eigen formule.', snap: 'a = d = B ∨ ¬A, b = 1, c = A ∨ ¬B, e = ¬A, f = ¬(A ∨ B), g = B (A is de 1, B de 2). Elke formule volgt uit een waarheidstabel per segment.' },
    maker: { learn: 'Segmentdecodering met minimale logica per segment, een verkleinde 74HC4511.', snap: 'Met Karnaugh-kaarten minimaliseer je elk segment. De 4511 heeft daarnaast een latch (LE), een lamptest (¬LT), een ingang om alles te doven (¬BI) en per segment een NPN-transistor die zo’n 25 mA levert.' },
  },
  'het-poortje-zonder-chip': {
    bouwer: { learn: 'Een open-collectorbus met pull-up: twee zenders met enable, één ontvanger.', snap: 'Elke zender trekt de bus laag met een NPN als Bit · Open = 1. De pull-up maakt de bus hoog in rust. Dat is een wired-OR van de zenders (actief laag), en de 74HC14 draait het om.' },
    maker: { learn: 'Wired-OR met open collector als model voor tri-state busdeling (74HC245).', snap: 'Een echte tri-state uitgang heeft een PMOS en NMOS die allebei uit kunnen (hoogohmig). De 245 heeft DIR en ¬OE; busconflict (twee drivers actief) geeft kortsluitstroom. I²C gebruikt juist open drain voor veilige multi-master.' },
  },
  'de-volle-opteller-zonder-chip': {
    bouwer: { learn: 'Een volle opteller (full adder): S = A ⊕ B ⊕ Cin, Cout = A·B + Cin·(A ⊕ B).', snap: 'Twee halve optellers in serie plus een OF-poort voor de carry. Vier van deze in een rij vormen een ripple-carry-opteller van 4 bits.' },
    maker: { learn: 'De standaard full adder uit 2 XOR, 2 AND en 1 OR, één bit van de 74HC283.', snap: 'Generate G = A·B en propagate P = A ⊕ B; Cout = G + P·Cin. De 74HC283 berekent C1..C4 rechtstreeks uit G en P (carry lookahead) zodat de vertraging niet lineair groeit.' },
  },
  'de-tikker-zonder-555': {
    bouwer: { learn: 'Een relaxatieoscillator uit één Schmitt-trigger-inverter, een RC-netwerk en terugkoppeling.', snap: 'De condensator laadt via R op tot de bovenste drempel (~0,6 Vcc), de uitgang klapt laag en ontlaadt tot de onderste drempel (~0,4 Vcc). Periode ≈ 0,8 · R · C bij 5 V, hier ongeveer 0,8 s.' },
    maker: { learn: 'Een Schmitt-trigger-oscillator (74HC14) als eenvoudig alternatief voor de 555 astabiele schakeling.', snap: 'De periode hangt af van RC en van de twee drempels van de Schmitt-trigger. Die hysterese varieert per chip, dus de frequentie is minder nauwkeurig dan bij de 555 met zijn vaste 1/3 en 2/3 Vcc-drempels.' },
  },

};
