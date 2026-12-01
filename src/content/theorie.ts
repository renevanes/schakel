/**
 * De theorie: van één schakelaar tot een processor, in korte kaarten met een proefje erbij.
 * Elke module eindigt met opdrachten; sommige verwijzen naar een spelletje of een bouwles.
 * De Engelse tekst staat in en-theorie.ts, in dezelfde volgorde.
 */

/** w: het proefje op de kaart. Zie theory.ts voor wat elk proefje doet. */
export type Widget =
  | { t: 'switch' } | { t: 'gate'; g: 'NOT' | 'AND' | 'OR' } | { t: 'gates' } | { t: 'series' } | { t: 'parallel' } | { t: 'nand' }
  | { t: 'bits'; width: number } | { t: 'count' } | { t: 'bucket' } | { t: 'tick' }
  | { t: 'columns' } | { t: 'halfadder' } | { t: 'sub' } | { t: 'latch' } | { t: 'dff' } | { t: 'counter' } | { t: 'alu' } | { t: 'cycle' } | { t: 'computer' };

export interface TheoryCard { h: string; p: string; w?: Widget; goal?: string }
export interface TheoryQuestion { q: string; opts: string[]; a: number; why: string }
export interface TheoryModule {
  slug: string; title: string; sub: string; icon: string;
  cards: TheoryCard[]; quiz: TheoryQuestion[];
  /** Een spelletje dat bij deze module hoort, en een bouwles waarin je het echt maakt. */
  game?: 'poortpuzzel' | 'bits-op-tijd' | 'optelrace' | 'poortdetective'; lesson?: string;
}
export interface TheoryPart { title: string; modules: TheoryModule[] }

export const theory: TheoryPart[] = [
  {
    title: 'Schakelaars en poorten',
    modules: [
      {
        slug: 'aan-en-uit', title: 'Aan en uit', sub: 'Eén schakelaar, twee standen', icon: 'switch', lesson: 'de-seinlamp',
        cards: [
          { h: 'Twee standen', p: 'Een schakelaar is dicht of open. Dicht: de stroom loopt en het lampje brandt. Open: alles stopt.', w: { t: 'switch' }, goal: 'Zet het lampje aan.' },
          { h: '1 en 0', p: 'Een computer noemt dicht 1 en open 0. Meer kent hij niet. Eén zo’n 1 of 0 heet een bit.', w: { t: 'bits', width: 1 } },
          { h: 'Waarom maar twee?', p: 'Aan of uit is makkelijk te zien, ook als de stroom een beetje schommelt. Daardoor maakt een computer bijna nooit een fout.' },
        ],
        quiz: [
          { q: 'Hoeveel standen heeft één bit?', opts: ['Twee', 'Tien', 'Eén'], a: 0, why: 'Een bit is 1 of 0, aan of uit.' },
          { q: 'De schakelaar is dicht. Welk getal hoort daarbij?', opts: ['1', '0'], a: 0, why: 'Dicht betekent: stroom loopt. Dat is 1.' },
          { q: 'Waarom rekent een computer met maar twee standen?', opts: ['Aan en uit zijn makkelijk uit elkaar te houden', 'Omdat tien cijfers niet bestaan', 'Omdat het mooier is'], a: 0, why: 'Twee standen zijn bijna niet te verwarren. Zo blijft het rekenen betrouwbaar.' },
        ],
      },
      {
        slug: 'niet', title: 'NIET: de omkeerder', sub: 'Maakt van 1 een 0', icon: 'not', lesson: 'de-omkeerder',
        cards: [
          { h: 'Precies andersom', p: 'De NIET-poort (NOT) draait alles om. Gaat er 1 in, dan komt er 0 uit. Gaat er 0 in, dan komt er 1 uit.', w: { t: 'gate', g: 'NOT' }, goal: 'Laat het lampje uitgaan.' },
          { h: 'Het teken', p: 'Een driehoekje met een rondje aan de punt. Dat rondje betekent altijd: omgekeerd.' },
          { h: 'Hoe het werkt', p: 'Een stroomdeurtje (transistor) staat naast het lampje. Gaat het deurtje open, dan neemt de stroom de kortere weg en gaat het lampje uit.' },
        ],
        quiz: [
          { q: 'Er gaat 0 in een NIET-poort. Wat komt eruit?', opts: ['1', '0'], a: 0, why: 'NIET keert om: 0 wordt 1.' },
          { q: 'Wat betekent het rondje aan de punt van een poort?', opts: ['Omgekeerd', 'Lampje', 'Stroom aan'], a: 0, why: 'Het rondje betekent overal: het antwoord wordt omgedraaid.' },
          { q: 'Je zet twee NIET-poorten achter elkaar en stopt er 1 in. Wat komt eruit?', opts: ['1', '0'], a: 0, why: 'Twee keer omdraaien brengt je terug bij het begin.' },
        ],
      },
      {
        slug: 'en', title: 'EN', sub: 'Allebei, anders niet', icon: 'and', game: 'poortpuzzel', lesson: 'het-geheime-slot',
        cards: [
          { h: 'Twee knoppen achter elkaar', p: 'De stroom moet door allebei. Eén open knop is genoeg om alles te stoppen.', w: { t: 'series' }, goal: 'Laat het lampje branden.' },
          { h: 'De EN-poort', p: 'De EN-poort (AND) geeft 1 als A én B 1 zijn. In alle andere gevallen 0.', w: { t: 'gate', g: 'AND' } },
          { h: 'In het echt', p: 'Een kluis met twee sleutels. Een pers die pas werkt als je twee handen op de knoppen hebt.' },
        ],
        quiz: [
          { q: 'A is 1 en B is 0. Wat geeft EN?', opts: ['0', '1'], a: 0, why: 'EN wil dat ze allebei 1 zijn. B is 0, dus 0.' },
          { q: 'Hoeveel van de vier standen geven bij EN een 1?', opts: ['Eén', 'Twee', 'Drie'], a: 0, why: 'Alleen 1 en 1 geeft 1.' },
          { q: 'Welke schakeling is een EN?', opts: ['Twee knoppen achter elkaar', 'Twee knoppen naast elkaar', 'Eén knop'], a: 0, why: 'Achter elkaar moet de stroom door allebei.' },
        ],
      },
      {
        slug: 'of', title: 'OF', sub: 'Eén is genoeg', icon: 'or', game: 'poortpuzzel', lesson: 'het-rustlampje',
        cards: [
          { h: 'Twee knoppen naast elkaar', p: 'De stroom heeft nu twee wegen. Eén dichte knop is genoeg.', w: { t: 'parallel' }, goal: 'Laat het lampje branden met maar één knop.' },
          { h: 'De OF-poort', p: 'De OF-poort (OR) geeft 1 als A of B 1 is, of allebei. Alleen 0 en 0 geeft 0.', w: { t: 'gate', g: 'OR' } },
          { h: 'In het echt', p: 'Een deurbel met een knop voor en een knop achter. Welke je ook indrukt, de bel gaat.' },
        ],
        quiz: [
          { q: 'A is 0 en B is 1. Wat geeft OF?', opts: ['1', '0'], a: 0, why: 'Eén 1 is genoeg voor OF.' },
          { q: 'Wanneer geeft OF een 0?', opts: ['Als A en B allebei 0 zijn', 'Als A en B allebei 1 zijn', 'Nooit'], a: 0, why: 'Alleen zonder enige 1 blijft OF op 0.' },
          { q: 'Welke schakeling is een OF?', opts: ['Twee knoppen naast elkaar', 'Twee knoppen achter elkaar'], a: 0, why: 'Naast elkaar geeft de stroom twee wegen.' },
        ],
      },
      {
        slug: 'meer-poorten', title: 'NEN, NOF en ANDERS', sub: 'De hele familie', icon: 'gates', game: 'poortdetective', lesson: 'het-alarm',
        cards: [
          { h: 'Met een rondje erbij', p: 'NEN (NAND) is EN, maar omgekeerd. NOF (NOR) is OF, maar omgekeerd. Kies een poort en probeer hem uit.', w: { t: 'gates' } },
          { h: 'ANDERS (XOR)', p: 'XOR geeft 1 als A en B verschillen. Zo werkt de traplamp: zet je één schakelaar om, dan verandert het lampje altijd.' },
          { h: 'Eén poort voor alles', p: 'Met alleen NEN-poorten kun je NIET, EN en OF maken. Daarom bestaan veel chips uit duizenden NEN-poorten.', w: { t: 'nand' } },
        ],
        quiz: [
          { q: 'A is 1 en B is 1. Wat geeft NEN (NAND)?', opts: ['0', '1'], a: 0, why: 'EN zou 1 geven. NEN keert dat om: 0.' },
          { q: 'Wanneer geeft XOR een 1?', opts: ['Als A en B verschillen', 'Als ze allebei 1 zijn', 'Als ze allebei 0 zijn'], a: 0, why: 'XOR betekent: het een of het ander, maar niet allebei.' },
          { q: 'Welke poort zit in de traplamp?', opts: ['XOR', 'EN', 'NIET'], a: 0, why: 'Elke keer dat één schakelaar omgaat, verandert het antwoord. Dat is XOR.' },
        ],
      },
    ],
  },
  {
    title: 'Rekenen met bits',
    modules: [
      {
        slug: 'binair-tellen', title: 'Binair tellen', sub: 'Getallen van lampjes', icon: 'bits', game: 'bits-op-tijd', lesson: 'geheimtaal-van-lampjes',
        cards: [
          { h: 'Elk lampje een waarde', p: 'Het lampje rechts is 1 waard, de volgende 2, dan 4, dan 8. Steeds twee keer zoveel.', w: { t: 'bits', width: 4 }, goal: 'Maak het getal 6.' },
          { h: 'Optellen wat brandt', p: 'Tel de waarden van de lampjes die aan zijn. 1010 is 8 + 2 = 10.' },
          { h: 'Zo tel je', p: 'Tik op +1 en kijk: het rechterlampje wisselt elke keer. Gaat het uit, dan schuift er een 1 naar links.', w: { t: 'count' } },
          { h: 'Hoe groot?', p: 'Met 4 lampjes tel je tot 15. Met 8 lampjes tot 255. Acht bits samen heten een byte.' },
        ],
        quiz: [
          { q: 'Welk getal is 0101?', opts: ['5', '101', '3'], a: 0, why: '4 + 1 = 5.' },
          { q: 'Hoe schrijf je 9 met vier lampjes?', opts: ['1001', '1100', '0110'], a: 0, why: '8 + 1 = 9.' },
          { q: 'Wat is het grootste getal met 4 lampjes?', opts: ['15', '16', '4'], a: 0, why: 'Alle vier aan: 8 + 4 + 2 + 1 = 15.' },
          { q: 'Hoeveel bits zitten er in een byte?', opts: ['8', '4', '10'], a: 0, why: 'Een byte is acht bits: getallen van 0 tot en met 255.' },
        ],
      },
      {
        slug: 'het-emmertje', title: 'Het emmertje en de tik', sub: 'Tijd maken met stroom', icon: 'bucket', lesson: 'de-tikker',
        cards: [
          { h: 'Een emmertje voor stroom', p: 'Een emmertje (condensator) loopt vol met stroom en kan weer leeglopen. Een grotere stroomrem laat hem langzamer vollopen.', w: { t: 'bucket' }, goal: 'Maak het vollopen twee keer zo langzaam.' },
          { h: 'Vol, leeg, vol', p: 'Een blokje kijkt hoe vol het emmertje is. Vol: lampje uit en leeglopen. Leeg: lampje aan en weer vullen. Zo ontstaat een tik.', w: { t: 'tick' } },
          { h: 'De maat van de computer', p: 'Bij elke tik doet een computer één stap. Je laptop tikt miljarden keren per seconde. Dat getal heet de kloksnelheid (in gigahertz).' },
        ],
        quiz: [
          { q: 'Je kiest een grotere stroomrem. Wat gebeurt er met het tikken?', opts: ['Het gaat langzamer', 'Het gaat sneller', 'Er verandert niets'], a: 0, why: 'Minder stroom per seconde: het emmertje is later vol.' },
          { q: 'Waar gebruikt een computer de tik voor?', opts: ['Om stap voor stap te werken', 'Om het scherm te verlichten', 'Om stroom te sparen'], a: 0, why: 'Elke tik is één stap in het programma.' },
          { q: 'Wat doet een emmertje (condensator)?', opts: ['Stroom even opslaan en weer afgeven', 'Stroom omkeren', 'Licht maken'], a: 0, why: 'Vollopen en leeglopen kost tijd. Daarmee maak je een tik.' },
        ],
      },
      {
        slug: 'binair-optellen', title: 'Binair optellen', sub: 'Onder elkaar, met onthouden', icon: 'plus', game: 'optelrace', lesson: 'de-rekenmachine',
        cards: [
          { h: 'Net als op papier', p: '0 + 0 = 0. 0 + 1 = 1. Maar 1 + 1 = 10: je schrijft 0 en onthoudt 1 voor de volgende kolom.' },
          { h: 'Probeer het', p: 'Zet twee getallen. Bovenaan zie je wat er wordt onthouden, onderaan het antwoord.', w: { t: 'columns' }, goal: 'Maak een som waarbij elke kolom iets onthoudt.' },
          { h: 'De halve opteller', p: 'XOR geeft het cijfer van de kolom, EN geeft wat je onthoudt. Twee poorten en je kunt optellen.', w: { t: 'halfadder' } },
          { h: 'Kolom na kolom', p: 'Zet vier van die optellers naast elkaar en elke kolom geeft zijn 1 door. Dat is de 74HC283 uit de les De rekenmachine.' },
        ],
        quiz: [
          { q: 'Wat is 1 + 1 in binair?', opts: ['10', '2', '11'], a: 0, why: 'Twee schrijf je als 10: 0 opschrijven, 1 onthouden.' },
          { q: 'Wat is 0011 + 0001?', opts: ['0100', '0012', '0010'], a: 0, why: '3 + 1 = 4. Twee kolommen onthouden een 1.' },
          { q: 'Welke poort geeft bij de halve opteller wat je onthoudt?', opts: ['EN', 'XOR', 'NIET'], a: 0, why: 'Je onthoudt alleen iets als beide bits 1 zijn: EN.' },
        ],
      },
      {
        slug: 'aftrekken', title: 'Aftrekken met een trucje', sub: 'Omkeren en 1 erbij', icon: 'minus', lesson: 'plus-en-min',
        cards: [
          { h: 'Geen aparte min', p: 'Een computer trekt niet echt af. Hij keert B om, telt er 1 bij en telt dan op. Het antwoord klopt precies.', w: { t: 'sub' }, goal: 'Reken 7 − 5 uit.' },
          { h: 'Waarom het werkt', p: 'Met 4 bits loopt het getal rond na 15, net als een klok na 12. B omkeren plus 1 is precies 16 − B. En 16 valt weer weg.' },
          { h: 'Eén draadje kiest', p: 'Daardoor kan dezelfde opteller ook aftrekken. Eén draadje kiest: plus of min.' },
        ],
        quiz: [
          { q: 'Wat doet de computer eerst bij A − B?', opts: ['B omkeren', 'A omkeren', 'A en B wisselen'], a: 0, why: 'B wordt omgekeerd en daarna komt er 1 bij.' },
          { q: 'B is 0101. Wat is B omgekeerd?', opts: ['1010', '0101', '1111'], a: 0, why: 'Elke 1 wordt 0 en elke 0 wordt 1.' },
          { q: 'Waarom hoeft er geen aparte aftrekker te zijn?', opts: ['Aftrekken is optellen met een trucje', 'Computers trekken nooit af', 'Een chip kan het niet'], a: 0, why: 'Omkeren plus 1, en dan dezelfde opteller gebruiken.' },
        ],
      },
    ],
  },
  {
    title: 'Onthouden',
    modules: [
      {
        slug: 'flipflop', title: 'Geheugen: de flipflop', sub: 'Twee poorten die elkaar vasthouden', icon: 'latch', lesson: 'het-lampje-dat-onthoudt',
        cards: [
          { h: 'Een lus', p: 'Twee NOF-poorten geven hun antwoord aan elkaar door. Zo houden ze elkaar vast, ook als je loslaat.', w: { t: 'latch' }, goal: 'Zet het lampje aan en laat dan los.' },
          { h: 'Zet en wis', p: 'S (zetten) maakt het lampje aan. R (wissen) maakt het uit. Druk je op niets, dan blijft het zoals het was.' },
          { h: 'Het kleinste geheugen', p: 'Zo’n flipflop onthoudt één bit. Je werkgeheugen bestaat uit miljarden van deze vakjes.' },
        ],
        quiz: [
          { q: 'Je drukt op S en laat los. Wat doet het lampje?', opts: ['Blijft aan', 'Gaat uit', 'Knippert'], a: 0, why: 'De twee poorten houden elkaar vast.' },
          { q: 'Hoeveel bits onthoudt één flipflop?', opts: ['Eén', 'Acht', 'Vier'], a: 0, why: 'Eén lampje, één bit.' },
          { q: 'Waardoor onthoudt de flipflop iets?', opts: ['De poorten geven hun antwoord aan elkaar door', 'Er zit een batterij in', 'Het emmertje blijft vol'], a: 0, why: 'De lus maakt dat het antwoord blijft staan.' },
        ],
      },
      {
        slug: 'register-en-teller', title: 'Register en teller', sub: 'Een getal vasthouden en tellen', icon: 'register', lesson: 'de-teller',
        cards: [
          { h: 'Kijken op de tik', p: 'Dit vakje (D-flipflop) kijkt alleen naar D op het moment van de tik. Daarna mag D veranderen.', w: { t: 'dff' }, goal: 'Bewaar een 1 en zet D daarna op 0.' },
          { h: 'Een register', p: 'Vier vakjes naast elkaar met dezelfde tik bewaren een heel getal. Zo’n rij heet een register.' },
          { h: 'De teller', p: 'Een teller telt bij elke tik er één bij. Een computer houdt zo bij bij welke stap van zijn programma hij is.', w: { t: 'counter' } },
        ],
        quiz: [
          { q: 'Wanneer kijkt een D-flipflop naar D?', opts: ['Op het moment van de tik', 'Altijd', 'Nooit'], a: 0, why: 'Alleen op de tik. Daarna houdt hij vast.' },
          { q: 'Wat is een register?', opts: ['Een rij vakjes die samen een getal bewaren', 'Een lijst opdrachten', 'Een soort lampje'], a: 0, why: 'Vier vakjes met dezelfde tik: één getal.' },
          { q: 'De teller staat op 0111. Wat staat er na de tik?', opts: ['1000', '0110', '1111'], a: 0, why: '7 + 1 = 8.' },
        ],
      },
    ],
  },
  {
    title: 'De computer',
    modules: [
      {
        slug: 'rekenblok', title: 'Het rekenblok', sub: 'Eén blok, veel sommen', icon: 'alu', lesson: 'plus-en-min',
        cards: [
          { h: 'Kies wat het doet', p: 'Het rekenblok (ALU) krijgt twee getallen en een keuze: optellen, aftrekken, EN, OF of XOR.', w: { t: 'alu' }, goal: 'Laat het rekenblok 0 geven met A en B allebei niet 0.' },
          { h: 'Overal tegelijk', p: 'Bij EN, OF en XOR werkt elke kolom los van de andere. 1100 EN 1010 = 1000.' },
          { h: 'Het hart', p: 'In elke processor zit een rekenblok. Het doet het echte rekenwerk, miljarden keren per seconde.' },
        ],
        quiz: [
          { q: 'Wat is 1100 EN 1010?', opts: ['1000', '1110', '0110'], a: 0, why: 'Alleen de kolom waar allebei 1 staat, blijft 1.' },
          { q: 'Wat is 1100 OF 1010?', opts: ['1110', '1000', '0110'], a: 0, why: 'Elke kolom met minstens één 1 wordt 1.' },
          { q: 'Wat bepaalt wat het rekenblok doet?', opts: ['Een keuze, met draadjes', 'Het getal A', 'De voeding'], a: 0, why: 'Een paar draadjes kiezen de som.' },
        ],
      },
      {
        slug: 'de-processor', title: 'De processor', sub: 'Ophalen, begrijpen, doen', icon: 'cpu', lesson: 'de-computer-op-je-scherm',
        cards: [
          { h: 'Drie stappen, steeds weer', p: 'Bij elke tik: haal de opdracht op waar de teller wijst. Begrijp wat hij vraagt. Doe het. Dan de volgende.', w: { t: 'cycle' } },
          { h: 'Alles wat je al kent', p: 'De tik, de teller, het geheugen met opdrachten, het rekenblok en een register. Samen is dat een processor.' },
          { h: 'Probeer zelf', p: 'Zet een paar opdrachten in het geheugen en druk op Start. Kijk hoe de teller stap voor stap verder gaat.', w: { t: 'computer' } },
          { h: 'Een programma', p: 'Een programma is gewoon een lijst opdrachten. Ander programma, ander werk, dezelfde processor.' },
        ],
        quiz: [
          { q: 'Wat doet een processor bij elke tik?', opts: ['Ophalen, begrijpen, doen', 'Alleen rekenen', 'Het scherm tekenen'], a: 0, why: 'Ophalen, begrijpen en uitvoeren: steeds weer.' },
          { q: 'Wat houdt bij welke opdracht de volgende is?', opts: ['De teller', 'Het rekenblok', 'Het emmertje'], a: 0, why: 'De programmateller wijst naar de volgende opdracht.' },
          { q: 'Wat is een programma?', opts: ['Een lijst opdrachten', 'Een chip', 'Een soort stroom'], a: 0, why: 'De processor voert de lijst stap voor stap uit.' },
        ],
      },
    ],
  },
];

export const theoryModules = (): TheoryModule[] => theory.flatMap((p) => p.modules);
