/**
 * De theorie: van één schakelaar tot een processor, in korte kaarten met een proefje erbij.
 * Elke module eindigt met opdrachten; sommige verwijzen naar een spelletje of een bouwles.
 * De Engelse tekst staat in en-theorie.ts, in dezelfde volgorde.
 */

/** w: het proefje op de kaart. Zie theory.ts voor wat elk proefje doet. */
export type Widget =
  | { t: 'switch' } | { t: 'gate'; g: 'NOT' | 'AND' | 'OR' } | { t: 'gates' } | { t: 'series' } | { t: 'parallel' } | { t: 'nand' }
  | { t: 'bits'; width: number } | { t: 'count' } | { t: 'bucket' } | { t: 'tick' }
  | { t: 'electrons' } | { t: 'ohm' } | { t: 'material' } | { t: 'doping' } | { t: 'diode' } | { t: 'npn' }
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
    title: 'Hoe onderdelen werken',
    modules: [
      {
        slug: 'stroom-en-spanning', title: 'Stroom en spanning', sub: 'Wat er door een draadje gaat', icon: 'flow', lesson: 'je-eerste-lampje',
        cards: [
          { h: 'Piepkleine deeltjes', p: 'In een koperen draadje zitten ontelbaar veel elektronen: deeltjes die veel te klein zijn om te zien. Ze kunnen door het metaal bewegen, zoals knikkers door een buis.', w: { t: 'electrons' }, goal: 'Sluit de kring en kijk hoe de elektronen gaan lopen.' },
          { h: 'Spanning: duwen', p: 'Een batterij duwt de elektronen rond. Hoe hard hij duwt heet spanning, en dat meet je in volt. Net als bij water: hoe hoger de watertoren, hoe harder het uit de kraan spuit.' },
          { h: 'Stroom: hoeveel er langskomt', p: 'Stroom is hoeveel elektronen er per seconde langskomen. Je meet het in ampère. Een lampje heeft maar een klein beetje nodig: een paar duizendste ampère, milliampère.' },
          { h: 'De stroomrem', p: 'Een stroomrem (weerstand) maakt de weg smaller. Meer remmen geeft minder stroom. Kies de spanning en de stroomrem en kijk hoe fel het lampje wordt.', w: { t: 'ohm' }, goal: 'Laat het lampje branden op 9 volt, zonder dat het stukgaat.' },
          { h: 'De rekenregel', p: 'Stroom is spanning gedeeld door weerstand. Met 5 volt en een stroomrem van 220 ohm is dat 5 / 220: ongeveer 0,02 ampère, dus 20 milliampère. Precies goed voor een lampje.' },
        ],
        quiz: [
          { q: 'Wat is spanning?', opts: ['Hoe hard de elektronen worden geduwd', 'Hoeveel elektronen er langskomen', 'Hoe warm een draadje wordt'], a: 0, why: 'Spanning is het duwen, in volt. Stroom is hoeveel er langskomt.' },
          { q: 'Je kiest een grotere stroomrem. Wat gebeurt er met de stroom?', opts: ['Er loopt minder stroom', 'Er loopt meer stroom', 'Er verandert niets'], a: 0, why: 'Meer remmen: minder stroom.' },
          { q: '5 volt en een stroomrem van 1000 ohm. Hoeveel stroom loopt er?', opts: ['5 milliampère', '50 milliampère', '0,5 milliampère'], a: 0, why: '5 / 1000 = 0,005 ampère, dat is 5 milliampère.' },
        ],
      },
      {
        slug: 'geleiders', title: 'Geleiders en halfgeleiders', sub: 'Waarom koper wel en plastic niet', icon: 'atom', lesson: 'de-onzichtbare-vinger',
        cards: [
          { h: 'Geleiders', p: 'In metaal zitten elektronen die los kunnen bewegen. Daarom laat koper stroom zo goed door. Draadjes zijn daarom van koper. Kies een stof en kijk wat de elektronen doen.', w: { t: 'material' } },
          { h: 'Isolatoren', p: 'In plastic, rubber en glas zitten alle elektronen stevig vast. Er kan geen stroom door. Daarom zit er plastic om een snoer: zo raak je de stroom niet.' },
          { h: 'Halfgeleiders', p: 'Silicium zit ertussenin: een halfgeleider. Zuiver geleidt het bijna niet. Maar met een snufje van een andere stof, of een klein stroompje erbij, gaat het ineens wel geleiden.' },
          { h: 'Waarom dat zo handig is', p: 'Een stof die je met stroom aan en uit kunt zetten: dat is precies wat een schakelaar zonder vinger nodig heeft. Daarom zijn alle chips van silicium gemaakt.' },
          { h: 'Silicium uit zand', p: 'Silicium komt uit gewoon zand. Het wordt heel zuiver gemaakt en in dunne plakjes gezaagd. Op zo’n plakje maken fabrieken miljarden stroomdeurtjes tegelijk.' },
        ],
        quiz: [
          { q: 'Waarom laat koper stroom door?', opts: ['Er zitten elektronen in die los kunnen bewegen', 'Koper is zwaar', 'Koper glimt'], a: 0, why: 'Losse elektronen kunnen door het metaal lopen. Dat is stroom.' },
          { q: 'Waarom zit er plastic om een snoer?', opts: ['Plastic laat geen stroom door', 'Plastic maakt de stroom sneller', 'Alleen voor de kleur'], a: 0, why: 'In plastic zitten de elektronen vast. Het is een isolator.' },
          { q: 'Wat is bijzonder aan een halfgeleider?', opts: ['Je kunt kiezen of hij geleidt', 'Hij geleidt altijd een half beetje', 'Hij geleidt nooit'], a: 0, why: 'Met een snufje van een andere stof of een stroompje bepaal je of hij geleidt.' },
        ],
      },
      {
        slug: 'n-en-p', title: 'N en P', sub: 'Silicium met een extraatje', icon: 'np', lesson: 'de-onzichtbare-vinger',
        cards: [
          { h: 'Een snufje erbij', p: 'Fabrieken stoppen een heel klein beetje van een andere stof in het silicium. Dat heet doteren. Zo kiezen ze of het silicium extra elektronen krijgt of juist gaten.', w: { t: 'doping' } },
          { h: 'N: extra elektronen', p: 'In N-silicium zitten losse elektronen extra. N staat voor negatief, omdat elektronen negatief geladen zijn. Ze kunnen vrij bewegen.' },
          { h: 'P: gaten', p: 'In P-silicium ontbreken juist elektronen: er zitten gaten. Een elektron kan in een gat springen, en dan schuift het gat een plekje op. P staat voor positief.' },
          { h: 'Waar ze elkaar raken', p: 'Leg je N tegen P, dan vullen elektronen bij de grens de gaten op. Er ontstaat een dun laagje zonder losse deeltjes: een muurtje. Dat muurtje is de truc van elke diode en transistor.' },
        ],
        quiz: [
          { q: 'Wat zit er extra in N-silicium?', opts: ['Losse elektronen', 'Gaten', 'Stukjes plastic'], a: 0, why: 'N: extra elektronen, negatief.' },
          { q: 'Wat is een gat in P-silicium?', opts: ['Een plek waar een elektron ontbreekt', 'Een gaatje in het prikbord', 'Een kapot stukje'], a: 0, why: 'Een gat is een ontbrekend elektron. Het kan opschuiven.' },
          { q: 'Wat ontstaat er waar N en P elkaar raken?', opts: ['Een dun muurtje zonder losse deeltjes', 'Kortsluiting', 'Licht, altijd'], a: 0, why: 'De elektronen vullen de gaten bij de grens. Daar blijft een muurtje over.' },
        ],
      },
      {
        slug: 'diode-en-led', title: 'De diode en het lampje', sub: 'Stroom in één richting', icon: 'diode', lesson: 'je-eerste-lampje',
        cards: [
          { h: 'Een deur die één kant op gaat', p: 'Een diode is P tegen N. Duw je van de P-kant, dan wordt het muurtje dun en loopt de stroom. Duw je andersom, dan wordt het muurtje dikker en stopt alles.', w: { t: 'diode' }, goal: 'Laat de stroom lopen.' },
          { h: 'Anode en kathode', p: 'De P-kant heet de anode: daar komt plus. De N-kant heet de kathode: daar komt min. In een tekening wijst het pijltje van anode naar kathode.' },
          { h: 'Zo herken je ze', p: 'Bij een lampje (LED) is de lange poot de anode en de korte poot de kathode. Aan de kant van de kathode heeft het kapje een plat randje.' },
          { h: 'Waarom een LED licht geeft', p: 'Bij de grens valt een elektron in een gat. Daarbij komt een beetje energie vrij, als een flitsje licht. Miljarden flitsjes per seconde: het lampje brandt.' },
          { h: 'Andersom geprikt?', p: 'Dan brandt het lampje niet: het muurtje houdt de stroom tegen. Draai het om en het werkt. Met de 5 volt van Schakel gaat het lampje daar meestal niet van stuk.' },
        ],
        quiz: [
          { q: 'Welke poot van een lampje is de anode?', opts: ['De lange poot', 'De korte poot', 'Dat maakt niet uit'], a: 0, why: 'Lang is anode, de kant van plus.' },
          { q: 'Waar moet plus komen bij een diode?', opts: ['Aan de anode', 'Aan de kathode'], a: 0, why: 'Van anode naar kathode laat hij stroom door.' },
          { q: 'Waardoor geeft een LED licht?', opts: ['Elektronen vallen in gaten en geven een flitsje energie', 'Er zit een gloeidraadje in', 'Het plastic wordt warm'], a: 0, why: 'Bij de grens vallen elektronen in gaten. Die energie komt vrij als licht.' },
          { q: 'Je prikt een lampje andersom. Wat gebeurt er?', opts: ['Hij brandt niet', 'Hij brandt feller', 'Hij knippert'], a: 0, why: 'Het muurtje houdt de stroom tegen.' },
        ],
      },
      {
        slug: 'de-transistor', title: 'De transistor', sub: 'Een klein stroompje opent een grote', icon: 'npn', lesson: 'de-onzichtbare-vinger',
        cards: [
          { h: 'Drie laagjes', p: 'Een NPN-transistor is een broodje: N, dan een heel dun laagje P, dan weer N. Er zitten twee muurtjes in, dus normaal kan er geen stroom door.', w: { t: 'npn' }, goal: 'Laat het lampje branden.' },
          { h: 'Drie pootjes', p: 'De collector en de emitter zitten aan de twee N-kanten. De basis zit aan het dunne P-laagje. Bij de BC547, platte kant naar je toe: collector, basis, emitter.' },
          { h: 'De truc', p: 'Stuur je een klein stroompje in de basis, dan schieten er ineens veel elektronen van de emitter dwars door het dunne laagje naar de collector. Het deurtje staat open.' },
          { h: 'Klein stuurt groot', p: 'Het stroompje in de basis kan honderd keer kleiner zijn dan de stroom die erdoor gaat. Daarom zet je een stroomrem van 10k voor de basis: een klein stroompje is genoeg.' },
          { h: 'Van deurtje tot chip', p: 'In een chip zitten precies zulke deurtjes, maar piepklein. In je telefoon zitten er miljarden op een stukje silicium zo groot als een vingernagel. Ze schakelen miljarden keren per seconde.' },
        ],
        quiz: [
          { q: 'Hoeveel laagjes heeft een NPN-transistor?', opts: ['Drie', 'Twee', 'Eén'], a: 0, why: 'N, P en N: drie laagjes.' },
          { q: 'Welk pootje bedient het deurtje?', opts: ['De basis', 'De collector', 'De emitter'], a: 0, why: 'Een stroompje in de basis opent het deurtje.' },
          { q: 'Waarom staat er een stroomrem van 10k voor de basis?', opts: ['Een klein stroompje is genoeg om het deurtje te openen', 'Anders brandt het lampje niet', 'Alleen voor de kleur'], a: 0, why: 'Klein stuurt groot. Te veel stroom in de basis is zonde, of maakt de transistor stuk.' },
        ],
      },
    ],
  },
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
