/**
 * De theorie: van één schakelaar tot een processor, in korte kaarten met een proefje erbij.
 * Elke module eindigt met opdrachten; sommige verwijzen naar een spelletje of een bouwles.
 * De Engelse tekst staat in en-theorie.ts, in dezelfde volgorde.
 */

import { THEORIE_VERDIEPING } from './theorie-verdieping';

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
          { h: 'De rekenregel', p: 'Stroom is spanning gedeeld door weerstand. Met 5 volt en een stroomrem van 220 ohm: 5 / 220 is ongeveer 0,02 ampère, dus 20 milliampère. Het lampje gebruikt zelf ook wat spanning, dus echt is het iets minder.' },
        ],
        quiz: [
          { q: 'Wat is spanning?', opts: ['Hoe hard de elektronen worden geduwd', 'Hoeveel elektronen er langskomen', 'Hoe warm een draadje wordt', "Hoeveel de draad de stroom afremt"], a: 0, why: 'Spanning is het duwen, in volt. Stroom is hoeveel er langskomt.' },
          { q: 'Je kiest een grotere stroomrem. Wat gebeurt er met de stroom?', opts: ['Er loopt minder stroom', 'Er loopt meer stroom', 'Er verandert niets', "Er kan pas stroom lopen als je de batterij omdraait"], a: 0, why: 'Meer remmen: minder stroom.' },
          { q: '5 volt en een stroomrem van 1000 ohm. Hoeveel stroom loopt er?', opts: ['5 milliampère', '50 milliampère', '0,5 milliampère', "0,05 milliampère"], a: 0, why: '5 / 1000 = 0,005 ampère, dat is 5 milliampère.' },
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
          { q: 'Waarom laat koper stroom door?', opts: ['Er zitten elektronen in die los kunnen bewegen', 'Koper is zwaar', 'Koper glimt', "Omdat koper zijn elektronen juist allemaal stevig vasthoudt"], a: 0, why: 'Losse elektronen kunnen door het metaal lopen. Dat is stroom.' },
          { q: 'Waarom zit er plastic om een snoer?', opts: ['Plastic laat geen stroom door', 'Plastic maakt de stroom sneller', 'Alleen voor de kleur', "Het plastic is de terugweg voor de stroom"], a: 0, why: 'In plastic zitten de elektronen vast. Het is een isolator.' },
          { q: 'Wat is bijzonder aan een halfgeleider?', opts: ['Je kunt kiezen of hij geleidt', 'Hij geleidt altijd een half beetje', 'Hij geleidt nooit', "Hij laat alleen stroom door als er twee batterijen zijn"], a: 0, why: 'Met een snufje van een andere stof of een stroompje bepaal je of hij geleidt.' },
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
          { q: 'Wat zit er extra in N-silicium?', opts: ['Losse elektronen', 'Gaten', 'Stukjes plastic', "Atomen zonder elektronen"], a: 0, why: 'N: extra elektronen, negatief.' },
          { q: 'Wat is een gat in P-silicium?', opts: ['Een plek waar een elektron ontbreekt', 'Een gaatje in het prikbord', 'Een kapot stukje', "Een elektron dat erbij gekomen is"], a: 0, why: 'Een gat is een ontbrekend elektron. Het kan opschuiven.' },
          { q: 'Wat ontstaat er waar N en P elkaar raken?', opts: ['Een dun muurtje zonder losse deeltjes', 'Kortsluiting', 'Licht, altijd', "Een gebied met nóg meer losse elektronen"], a: 0, why: 'De elektronen vullen de gaten bij de grens. Daar blijft een muurtje over.' },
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
          { q: 'Welke poot van een lampje is de anode?', opts: ['De lange poot', 'De korte poot', 'Dat maakt niet uit', "De poot aan de platte kant van de behuizing"], a: 0, why: 'Lang is anode, de kant van plus.' },
          { q: "Hoe sluit je een diode aan zodat hij stroom doorlaat?", opts: ["Plus aan de anode, min aan de kathode","Plus aan de kathode, min aan de anode","Beide kanten aan plus","Anode aan plus, kathode niet aangesloten"], a: 0, why: 'Van anode naar kathode laat hij stroom door.' },
          { q: 'Waardoor geeft een LED licht?', opts: ['Elektronen vallen in gaten en geven een flitsje energie', 'Er zit een gloeidraadje in', 'Het plastic wordt warm', "De diode vangt daglicht dat hij terugkaatst"], a: 0, why: 'Bij de grens vallen elektronen in gaten. Die energie komt vrij als licht.' },
          { q: 'Je prikt een lampje andersom. Wat gebeurt er?', opts: ['Hij brandt niet', 'Hij brandt feller', 'Hij knippert', "Hij werkt pas zodra je er een grotere stroomrem voor zet"], a: 0, why: 'Het muurtje houdt de stroom tegen.' },
        ],
      },
      {
        slug: 'de-transistor', title: 'De transistor', sub: 'Een klein stroompje opent een grote', icon: 'npn', lesson: 'de-onzichtbare-vinger',
        cards: [
          { h: 'Drie laagjes', p: 'Een NPN-transistor is een broodje: N, dan een heel dun laagje P, dan weer N. Er zitten twee muurtjes in, dus normaal kan er geen stroom door.', w: { t: 'npn' }, goal: 'Laat het lampje branden.' },
          { h: 'Drie pootjes', p: 'De collector en de emitter zitten aan de twee N-kanten. De basis zit aan het dunne P-laagje. Bij de BC547, platte kant naar je toe: collector, basis, emitter.' },
          { h: 'De truc', p: 'Stuur je een klein stroompje in de basis, dan schieten er ineens veel elektronen van de emitter dwars door het dunne laagje naar de collector. Het deurtje staat open.' },
          { h: 'Klein stuurt groot', p: 'Het stroompje in de basis kan honderd keer kleiner zijn dan de stroom die erdoor gaat. Daarom zet je een stroomrem van 10 000 ohm (10k) voor de basis: een klein stroompje is genoeg.' },
          { h: 'Van deurtje tot chip', p: 'In een chip zitten precies zulke deurtjes, maar piepklein. In je telefoon zitten er miljarden op een stukje silicium zo groot als een vingernagel. Ze schakelen miljarden keren per seconde.' },
        ],
        quiz: [
          { q: 'Hoeveel laagjes heeft een NPN-transistor?', opts: ['Drie', 'Twee', 'Eén', "Vier"], a: 0, why: 'Een NPN-transistor heeft drie laagjes: N, P en N.' },
          { q: 'Welk pootje bedient het deurtje?', opts: ['De basis', 'De collector', 'De emitter', "Het lampje aan de uitgang"], a: 0, why: 'Een stroompje in de basis opent het deurtje.' },
          { q: 'Waarom staat er een stroomrem van 10k voor de basis?', opts: ['Een klein stroompje is genoeg om het deurtje te openen', 'Anders brandt het lampje niet', 'Alleen voor de kleur', "De 10k-stroomrem levert zelf de stroom voor het lampje"], a: 0, why: 'Klein stuurt groot. Te veel stroom in de basis is zonde, of maakt de transistor stuk.' },
        ],
      },
      {
        slug: 'de-lichtsensor', title: 'De lichtsensor', sub: 'Een stroomrem die licht voelt', icon: 'flow', lesson: 'het-nachtlampje',
        cards: [
          { h: 'Een stroomrem die licht voelt', p: 'Een lichtsensor (LDR) is een stroomrem die verandert met het licht. In het licht remt hij bijna niets. In het donker remt hij heel veel.' },
          { h: 'Twee wegen', p: 'Het stuurstroompje kan twee kanten op: naar het stroomdeurtje (transistor), of via de lichtsensor naar min. De meeste stroom kiest de makkelijkste weg.' },
          { h: 'Donker: deurtje open', p: 'In het donker remt de lichtsensor zo hard dat het stroompje naar het deurtje gaat. Het deurtje gaat open en het lampje brandt. Een straatlantaarn werkt ook zo.' },
        ],
        quiz: [
          { q: 'Wat doet een lichtsensor in het donker?', opts: ['Hij remt de stroom heel veel', 'Hij geeft zelf licht', 'Hij laat alles door', "Hij remt precies evenveel als in het licht"], a: 0, why: 'In het donker remt hij veel. In het licht bijna niets.' },
          { q: 'Waarom gaat het lampje uit als het licht is?', opts: ['Het stuurstroompje glipt via de sensor naar min', 'De batterij raakt leeg', 'Het lampje wordt te warm', "De sensor stuurt in het licht juist méér stroom naar de basis"], a: 0, why: 'In het licht is de sensor de makkelijkste weg. Dan krijgt het deurtje bijna niets.' },
          { q: 'Waar zie je zo’n lichtschakeling in het echt?', opts: ['Een straatlantaarn die vanzelf aangaat', 'Een deurbel', 'Een rekenmachine', "Een traplamp die je alleen met twee wandschakelaars bedient"], a: 0, why: 'Een straatlantaarn gaat vanzelf aan als het donker wordt.' },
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
          { h: 'Twee standen', p: 'Een schakelaar is dicht of open. Is hij dicht, dan loopt de stroom en brandt het lampje. Is hij open, dan stopt alles.', w: { t: 'switch' }, goal: 'Zet het lampje aan.' },
          { h: '1 en 0', p: 'Een computer noemt dicht 1 en open 0. Meer kent hij niet. Eén zo’n 1 of 0 heet een bit.', w: { t: 'bits', width: 1 } },
          { h: 'Waarom maar twee?', p: 'Aan of uit is makkelijk te zien, ook als de stroom een beetje schommelt. Daardoor maakt een computer bijna nooit een fout.' },
        ],
        quiz: [
          { q: 'Hoeveel standen heeft één bit?', opts: ['Twee', 'Tien', 'Eén', "Vier"], a: 0, why: 'Een bit is 1 of 0, aan of uit.' },
          { q: "Welk getal hoort bij de schakelaar: eerst dicht, daarna open?", opts: ["1 → 0","0 → 0","0 → 1","1 → 1"], a: 0, why: "Dicht betekent: stroom loopt. Dat is 1. Open onderbreekt de stroomkring: dat is 0." },
          { q: 'Waarom rekent een computer met maar twee standen?', opts: ['Aan en uit zijn makkelijk uit elkaar te houden', 'Omdat tien cijfers niet bestaan', 'Omdat het mooier is', "Omdat een uit-signaal niet opgeslagen kan worden"], a: 0, why: 'Twee standen zijn bijna niet te verwarren. Zo blijft het rekenen betrouwbaar.' },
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
          { q: "Een NIET-poort krijgt eerst 0 en daarna 1. Wat geeft hij achtereenvolgens?", opts: ["1 → 0","0 → 0","0 → 1","1 → 1"], a: 0, why: "NIET keert om: 0 wordt 1. Een 1 wordt omgekeerd weer 0." },
          { q: 'Wat betekent het rondje aan de punt van een poort?', opts: ['Omgekeerd', 'Lampje', 'Stroom aan', "De eerste ingang van de poort"], a: 0, why: 'Het rondje betekent overal: het antwoord wordt omgedraaid.' },
          { q: "Stuur een 1 door twee NIET-poorten achter elkaar. Wat lees je na de eerste en na de tweede?", opts: ["0 → 1","0 → 0","1 → 0","1 → 1"], a: 0, why: "Twee keer omdraaien brengt je terug bij het begin. Na de eerste poort lees je dus 0, na de tweede weer 1." },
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
          { q: "A blijft 1. Bij een EN-poort zet je B eerst op 0, daarna op 1. Wat lees je?", opts: ["0 → 1","0 → 0","1 → 0","1 → 1"], a: 0, why: "EN wil dat ze allebei 1 zijn. B is 0, dus 0. Zodra B ook 1 is, wordt de uitgang 1." },
          { q: 'Hoeveel van de vier standen geven bij EN een 1?', opts: ['Eén', 'Twee', 'Drie', "Vier"], a: 0, why: 'Alleen 1 en 1 geeft 1.' },
          { q: 'Welke schakeling is een EN?', opts: ['Twee knoppen achter elkaar', 'Twee knoppen naast elkaar', 'Eén knop', "Twee knoppen die nooit het lampje kunnen verbinden"], a: 0, why: 'Achter elkaar moet de stroom door allebei.' },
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
          { q: "A blijft 0. Bij een OF-poort staat B eerst op 1 en dan op 0. Wat lees je?", opts: ["1 → 0","0 → 0","0 → 1","1 → 1"], a: 0, why: "Eén 1 is genoeg voor OF. Zonder die ene 1 geeft de poort 0." },
          { q: 'Wanneer geeft OF een 0?', opts: ['Als A en B allebei 0 zijn', 'Als A en B allebei 1 zijn', 'Nooit', "Als precies één van de twee 0 is"], a: 0, why: 'Alleen zonder enige 1 blijft OF op 0.' },
          { q: 'Welke schakeling is een OF?', opts: ["Twee knoppen naast elkaar, op twee aparte routes","Twee knoppen achter elkaar, op dezelfde route","Eén knop laat je los en de andere is nergens op aangesloten","Beide knoppen liggen op een omweg, naast een draad die altijd stroom doorlaat"], a: 0, why: 'Naast elkaar geeft de stroom twee wegen.' },
        ],
      },
      {
        slug: 'nen', title: 'NEN: nee als ze allebei ja zeggen', sub: 'Je eerste poortwachter', icon: 'gates', lesson: 'het-alarm',
        cards: [
          { h: 'Een vraag met twee ingangen', p: 'Een poortwachter (logische poort) kijkt naar zijn ingangen A en B en geeft één antwoord: 1 of 0. Elke soort poortwachter volgt een eigen regel.' },
          { h: 'De regel van NEN', p: 'De poortwachter NEN (NAND) zegt 1, behalve als A en B allebei 1 zijn. Dan zegt hij 0. In je alarm: alleen als deur en raam allebei dicht zijn, is het stil.' },
          { h: 'Twee deurtjes achter elkaar', p: 'Je bouwt NEN met twee stroomdeurtjes achter elkaar. Alleen als ze allebei open staan, slaat de stroom het lampje over en gaat het uit.' },
          { h: 'Je ziet hem straks weer', p: 'Met alleen NEN-poorten kun je elke andere poortwachter bouwen. In de volgende lessen leer je nog meer poortwachters kennen.' },
        ],
        quiz: [
          { q: "A is 1. B staat eerst op 1 en daarna op 0. Wat geeft NEN?", opts: ["0 → 1","0 → 0","1 → 0","1 → 1"], a: 0, why: "Allebei 1: dan zegt NEN 0. In alle andere standen zegt hij 1. Hier gaat de uitgang na het omzetten dus naar 1." },
          { q: "A is 1. B staat eerst op 0 en daarna op 1. Wat geeft NEN?", opts: ["1 → 0","0 → 0","0 → 1","1 → 1"], a: 0, why: "Ze zijn niet allebei 1, dus NEN zegt 1. Zodra allebei 1 zijn, geeft NEN 0." },
          { q: "De deur is dicht, het raam is open. Welke uitleg klopt?", opts: ["Alarm: één opening is genoeg.","Stil: beide moeten tegelijk open.","Alarm: de gesloten deur activeert het alarm.","Stil: de gesloten deur zet het alarm uit."], a: 0, why: 'Het alarm is alleen stil als deur en raam allebei dicht zijn.' },
        ],
      },
      {
        slug: 'anders', title: 'ANDERS: ja als ze verschillen', sub: 'De poortwachter van de traplamp', icon: 'gates', lesson: 'de-traplamp',
        cards: [
          { h: 'Ja als ze verschillen', p: 'De poortwachter ANDERS (XOR) zegt 1 als A en B verschillend staan. Staan ze hetzelfde, allebei 0 of allebei 1, dan zegt hij 0.' },
          { h: 'Twee schakelaars, één lamp', p: 'Boven en onder aan de trap zit een schakelaar. Zet je er één om, dan verandert het antwoord altijd: van aan naar uit, of van uit naar aan.' },
          { h: 'Je ziet hem straks weer', p: 'ANDERS zit ook in elke opteller. Daar rekent hij het cijfer van de kolom uit. Onthoud hem dus goed.' },
        ],
        quiz: [
          { q: "A blijft 1. B is eerst 1, daarna 0. Wat geeft ANDERS?", opts: ["0 → 1","0 → 0","1 → 0","1 → 1"], a: 0, why: "A en B zijn hetzelfde, dus 0. Met B op 0 verschillen ze, dus dan krijg je 1." },
          { q: 'Je zet één trapschakelaar om. Wat doet de lamp?', opts: ['Hij wisselt altijd', 'Hij gaat altijd aan', 'Er gebeurt niets', "Hij gaat altijd uit"], a: 0, why: 'Eén schakelaar om maakt verschillend gelijk, of gelijk verschillend. Dus de lamp wisselt.' },
          { q: "A blijft 0. B is eerst 1, daarna 0. Wat geeft ANDERS?", opts: ["1 → 0","0 → 0","0 → 1","1 → 1"], a: 0, why: "Ze verschillen, dus 1. Daarna zijn ze allebei 0 en is de uitgang ook 0." },
        ],
      },
      {
        slug: 'meer-poorten', title: 'OF, NIET en NOF', sub: 'De hele familie', icon: 'gates', game: 'poortdetective', lesson: 'de-traplamp',
        cards: [
          { h: 'OF: één is genoeg', p: 'De OF-poort (OR) geeft 1 als A of B 1 is, of allebei. Alleen 0 en 0 geeft 0.', w: { t: 'gate', g: 'OR' } },
          { h: 'NIET: de omkeerder', p: 'De NIET-poort (NOT) heeft maar één ingang en draait die om. Gaat er 1 in, dan komt er 0 uit.', w: { t: 'gate', g: 'NOT' } },
          { h: 'Met een rondje erbij', p: 'NEN (NAND) is EN, maar omgekeerd. NOF (NOR) is OF, maar omgekeerd. Kies een poort en probeer hem uit.', w: { t: 'gates' } },
          { h: 'Eén poort voor alles', p: 'Met alleen NEN-poorten kun je NIET, EN en OF maken. Daarom bestaan veel chips uit duizenden NEN-poorten.', w: { t: 'nand' } },
        ],
        quiz: [
          { q: "A blijft 0. B is eerst 1 en dan 0. Wat geeft OF?", opts: ["1 → 0","0 → 0","0 → 1","1 → 1"], a: 0, why: "Eén 1 is genoeg voor OF. Als allebei uit staan, geeft OF 0." },
          { q: "Een NIET-poort krijgt eerst 1 en daarna 0. Wat komt eruit?", opts: ["0 → 1","0 → 0","1 → 0","1 → 1"], a: 0, why: "NIET keert om: 1 wordt 0. En omgekeerd: 0 wordt 1." },
          { q: "A is 1. B is eerst 1 en dan 0. Wat geeft NEN (NAND)?", opts: ["0 → 1","0 → 0","1 → 0","1 → 1"], a: 0, why: "EN zou 1 geven. NEN keert dat om: 0. Na het wisselen is EN 0 en NEN juist 1." },
        ],
      },      {
        slug: 'poorten-uit-poorten', title: 'Poorten uit poorten', sub: 'Elke poort uit stroomdeurtjes of uit NEN', icon: 'gates', game: 'poortpuzzel', lesson: 'de-traplamp-uit-vier-nen-poorten',
        cards: [
          { h: 'Achter elkaar of naast elkaar', p: 'Twee knoppen achter elkaar vóór het lampje: dat is EN (hieronder). Zet twee stroomdeurtjes achter elkaar langs het lampje. Zijn ze allebei open, dan gaat het lampje uit: NEN (NAND). Naast elkaar is één open deurtje genoeg: NOF (NOR).', w: { t: 'series' } },
          { h: 'Een omkeerder erachter', p: 'Zet je een omkeerder achter NEN, dan krijg je EN (AND). Achter NOF krijg je OF (OR). Zo zitten de blokjes 74HC08 en 74HC32 vanbinnen in elkaar.', w: { t: 'gates' } },
          { h: 'ANDERS uit vier NEN-poorten', p: 'Poort 1 kijkt of A en B allebei 1 zijn. Poort 2 en 3 vergelijken A en B elk met dat antwoord. Poort 4 voegt ze samen. Uit komt ANDERS (XOR): 1 als A en B verschillen.', w: { t: 'nand' } },
        ],
        quiz: [
          { q: 'Welke poort krijg je met een omkeerder achter een NOF (NOR)?', opts: ['OF (OR)', 'EN (AND)', 'ANDERS (XOR)', "NOF (NOR), want de omkeerder verandert de regel niet"], a: 0, why: 'NOF is OF omgekeerd. Nog een keer omkeren geeft weer OF.' },
          { q: 'Hoeveel NEN-poorten (NAND) heb je nodig voor één ANDERS-poort (XOR)?', opts: ['Vier', 'Twee', 'Eén', "Drie"], a: 0, why: 'Eén die A en B samen bekijkt, twee die elk een ingang vergelijken, en één die alles samenvoegt.' },
          { q: "Neem de eerste NEN-poort van een ANDERS met vier NEN-poorten. A is 1. B is eerst 1, daarna 0. Wat geeft die eerste poort?", opts: ["0 → 1","0 → 0","1 → 0","1 → 1"], a: 0, why: "NEN zegt alleen 0 als beide ingangen 1 zijn. Hier zijn ze allebei 1. Met B op 0 zijn ze niet allebei 1 en geeft die poort 1." },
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
          { q: 'Welk getal is 0101?', opts: ['5', '101', '3', "10"], a: 0, why: '4 + 1 = 5.' },
          { q: 'Hoe schrijf je 9 met vier lampjes?', opts: ['1001', '1100', '0110', "1010"], a: 0, why: '8 + 1 = 9.' },
          { q: 'Wat is het grootste getal met 4 lampjes?', opts: ['15', '16', '4', "14"], a: 0, why: 'Alle vier aan: 8 + 4 + 2 + 1 = 15.' },
          { q: 'Hoeveel bits zitten er in een byte?', opts: ['8', '4', '10', "16"], a: 0, why: 'Een byte is acht bits: getallen van 0 tot en met 255.' },
        ],
      },
      {
        slug: 'het-emmertje', title: 'Het emmertje en de tik', sub: 'Tijd maken met stroom', icon: 'bucket', lesson: 'de-tikker',
        cards: [
          { h: 'Een emmertje voor stroom', p: 'Een emmertje (condensator) loopt vol met stroom en kan weer leeglopen. Een grotere stroomrem laat hem langzamer vollopen.', w: { t: 'bucket' }, goal: 'Maak het vollopen twee keer zo langzaam.' },
          { h: 'Vol, leeg, vol', p: 'Een blokje kijkt hoe vol het emmertje is. Is het vol, dan gaat het lampje uit en loopt het emmertje leeg. Is het leeg, dan gaat het lampje aan en vult het zich weer. Zo ontstaat een tik.', w: { t: 'tick' } },
          { h: 'De maat van de computer', p: 'Bij elke tik doet een computer één stap. Je laptop tikt miljarden keren per seconde. Dat getal heet de kloksnelheid. Eén gigahertz is een miljard tikken per seconde.' },
        ],
        quiz: [
          { q: 'Je kiest een grotere stroomrem. Wat gebeurt er met het tikken?', opts: ['Het gaat langzamer', 'Het gaat sneller', 'Er verandert niets', "Hij tikt even snel, maar het lampje brandt minder fel"], a: 0, why: 'Minder stroom per seconde: het emmertje is later vol.' },
          { q: 'Waar gebruikt een computer de tik voor?', opts: ['Om stap voor stap te werken', 'Om het scherm te verlichten', 'Om stroom te sparen', "Om aan elk geheugenadres een eigen getal te geven"], a: 0, why: 'Elke tik is één stap in het programma.' },
          { q: 'Wat doet een emmertje (condensator)?', opts: ['Stroom even opslaan en weer afgeven', 'Stroom omkeren', 'Licht maken', "De voeding vervangen als de batterij leeg is"], a: 0, why: 'Vollopen en leeglopen kost tijd. Daarmee maak je een tik.' },
        ],
      },
      {
        slug: 'binair-optellen', title: 'Binair optellen', sub: 'Onder elkaar, met onthouden', icon: 'plus', game: 'optelrace', lesson: 'de-rekenmachine',
        cards: [
          { h: 'Net als op papier', p: '0 + 0 = 0. 0 + 1 = 1. Maar 1 + 1 = 10: je schrijft 0 en onthoudt 1 voor de volgende kolom.' },
          { h: 'Probeer het', p: 'Zet twee getallen. Bovenaan zie je wat er wordt onthouden, onderaan het antwoord.', w: { t: 'columns' }, goal: 'Maak een som waarbij elke kolom iets onthoudt.' },
          { h: 'De halve opteller', p: 'ANDERS (XOR) geeft het cijfer van de kolom, EN geeft wat je onthoudt. Twee poorten en je kunt optellen.', w: { t: 'halfadder' } },
          { h: 'Kolom na kolom', p: 'Zet vier van die optellers naast elkaar en elke kolom geeft zijn 1 door. Dat is de 74HC283 uit de les De rekenmachine.' },
        ],
        quiz: [
          { q: 'Wat is 1 + 1 in binair?', opts: ['10', '2', '11', "01"], a: 0, why: 'Twee schrijf je als 10: 0 opschrijven, 1 onthouden.' },
          { q: 'Wat is 0011 + 0001?', opts: ['0100', '0012', '0010', "0000: de overdracht valt weg"], a: 0, why: '3 + 1 = 4. Twee kolommen onthouden een 1.' },
          { q: 'Welke poort geeft bij de halve opteller wat je onthoudt?', opts: ['EN', 'ANDERS', 'NIET', "OF"], a: 0, why: 'Je onthoudt alleen iets als beide bits 1 zijn: EN.' },
        ],
      },
      {
        slug: 'aftrekken', title: 'Aftrekken met een trucje', sub: 'Omkeren en 1 erbij', icon: 'minus', lesson: 'plus-en-min',
        cards: [
          { h: 'Geen aparte min', p: 'Een computer trekt niet echt af. Hij keert B om, telt er 1 bij en telt dan op. Het antwoord klopt precies.', w: { t: 'sub' }, goal: 'Reken 7 − 5 uit.' },
          { h: 'Waarom het werkt', p: 'Met 4 bits loopt het getal rond na 15, net als een klok na 12. B omkeren plus 1 is precies 16 − B. En 16 valt weer weg.' },
          { h: 'Eén draadje kiest', p: 'Daardoor kan dezelfde opteller ook aftrekken. Eén draadje kiest tussen plus en min.' },
        ],
        quiz: [
          { q: 'Wat doet de computer eerst bij A − B?', opts: ['B omkeren', 'A omkeren', 'A en B wisselen', "De uitkomst één plek opschuiven"], a: 0, why: 'B wordt omgekeerd en daarna komt er 1 bij.' },
          { q: 'B is 0101. Wat is B omgekeerd?', opts: ['1010', '0101', '1111', "1011"], a: 0, why: 'Elke 1 wordt 0 en elke 0 wordt 1.' },
          { q: 'Waarom hoeft er geen aparte aftrekker te zijn?', opts: ['Aftrekken is optellen met een trucje', 'Computers trekken nooit af', 'Een chip kan het niet', "Aftrekken kan alleen door het getal eerst op het scherm te zetten"], a: 0, why: 'Omkeren plus 1, en dan dezelfde opteller gebruiken.' },
        ],
      },
      {
        slug: 'halve-opteller', title: 'Optellen met twee poortwachters', sub: 'De halve opteller', icon: 'plus', lesson: 'optellen-met-lampjes',
        cards: [
          { h: 'Twee poortwachters', p: 'Tel twee bits op. ANDERS geeft het cijfer van de kolom. EN zegt of er iets te onthouden is. Zet A en B aan en uit en kijk wat er gebeurt.', w: { t: 'halfadder' } },
          { h: '1 + 1 = 10', p: 'In lampjestaal bestaat geen 2. Daarom schrijf je 1 + 1 als 10: een 0, en een 1 die één plek naar links schuift.' },
          { h: 'Waarom half?', p: 'Samen heten deze twee poortwachters een halve opteller (half adder). Half, omdat hij nog niet meetelt wat er uit de vorige kolom komt. Dat leer je in Tel drie lampjes op.' },
        ],
        quiz: [
          { q: 'Wat is 1 + 1 in lampjestaal?', opts: ['10', '2', '11', "01"], a: 0, why: 'Een 0 in de kolom en een 1 die naar links schuift.' },
          { q: 'Welke poortwachter zegt of je iets moet onthouden?', opts: ['EN', 'ANDERS', 'NIET', "OF (OR)"], a: 0, why: 'Alleen als A en B allebei 1 zijn, schuift er een 1 door. Dat is EN.' },
          { q: 'A is 1 en B is 0. Wat geeft de halve opteller?', opts: ['Cijfer 1, niets onthouden', 'Cijfer 0, een 1 onthouden', 'Cijfer 0, niets onthouden', "Cijfer 1, een 1 onthouden"], a: 0, why: '1 + 0 = 1. Er schuift niets door.' },
        ],
      },
      {
        slug: 'hele-opteller', title: 'De één die meereist', sub: 'Drie bits optellen', icon: 'plus', lesson: 'drie-ingangen',
        cards: [
          { h: 'Drie bits in één kolom', p: 'Bij optellen onder elkaar onthoud je soms een 1. Die tel je in de volgende kolom mee. Dan tel je daar drie bits op: A, B en de 1 die meereist.' },
          { h: 'Onder elkaar', p: 'Kies A en B. Kijk boven elke kolom welke 1 er meereist.', w: { t: 'columns' }, goal: 'Laat in drie kolommen achter elkaar een 1 meereizen.' },
          { h: 'Een hele opteller', p: 'Een opteller met drie ingangen heet een hele opteller (full adder). Zet je er vier naast elkaar, dan tel je getallen tot 15 op.' },
        ],
        quiz: [
          { q: 'Wat is 1 + 1 + 1 in lampjestaal?', opts: ['11', '10', '111', "01"], a: 0, why: '3 is 2 + 1. In lampjestaal is dat 11.' },
          { q: 'Waarom heeft deze opteller een derde ingang?', opts: ['Voor de 1 uit de vorige kolom', 'Voor de voeding', 'Voor een extra lampje', "Voor de 1 die de huidige kolom naar links uitstuurt"], a: 0, why: 'De derde ingang telt de 1 mee die uit de kolom ernaast komt.' },
          { q: 'Hoeveel hele optellers heb je nodig voor getallen tot 15?', opts: ['4', '2', '15', "8"], a: 0, why: 'Eén per bit. Met vier bits kom je tot 15.' },
        ],
      },
      {
        slug: 'cijferschermpje', title: 'Zeven streepjes', sub: 'Van lampjestaal naar een cijfer', icon: 'bits', lesson: 'cijfers-op-een-schermpje',
        cards: [
          { h: 'Zeven streepjes', p: 'Een cijferschermpje (7-segmentdisplay) is zeven lampjes in de vorm van een 8. Met de goede streepjes aan maak je elk cijfer van 0 tot 9.' },
          { h: 'De vertaler', p: 'Een blokje krijgt een getal in lampjestaal, bijvoorbeeld 0011. Het weet welke streepjes aan moeten voor een 3. Zo’n vertaler heet een decoder.' },
          { h: 'Overal om je heen', p: 'Wekkers, magnetrons en weegschalen gebruiken dezelfde zeven streepjes. Kijk maar eens goed in de keuken.' },
        ],
        quiz: [
          { q: 'Hoeveel streepjes heeft een cijferschermpje?', opts: ['7', '8', '10', "6"], a: 0, why: 'Het cijferscherm heeft zeven streepjes in de vorm van een 8.' },
          { q: 'Wat doet de vertaler?', opts: ['Hij kiest welke streepjes aan moeten', 'Hij telt twee getallen op', 'Hij onthoudt een getal', "Hij maakt van elk streepje een extra geheugenbit"], a: 0, why: 'Hij vertaalt lampjestaal naar streepjes.' },
          { q: 'Bij welk cijfer zijn alle zeven streepjes aan?', opts: ['8', '0', '1', "9"], a: 0, why: 'De 8 gebruikt ze allemaal.' },
        ],
      },
      {
        slug: 'tot-255', title: 'Rekenen tot 255', sub: 'Acht lampjes, twee optellers', icon: 'bits', lesson: 'rekenen-tot-255',
        cards: [
          { h: 'Acht lampjes', p: 'Met acht lampjes kun je tot 255. Tik op de lampjes en kijk welk getal het wordt.', w: { t: 'bits', width: 8 } },
          { h: 'Twee optellers aan elkaar', p: 'Eén opteller van vier bits telt tot 15. Zet er een tweede naast en geef de 1 die over is door. In de tweede opteller is die 1 zestien waard.' },
          { h: 'Te groot', p: '200 + 100 past niet in acht lampjes. Dan begint de uitkomst weer bij 0, net als een teller die rond gaat: je ziet 44, want 300 − 256 = 44. Het lampje 256 laat zien dat het niet paste.' },
        ],
        quiz: [
          { q: 'Wat is het grootste getal met acht lampjes?', opts: ['255', '256', '100', "254"], a: 0, why: '128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.' },
          { q: 'Wat reist er van de eerste naar de tweede opteller?', opts: ['De 1 die over is', 'Het hele getal', 'De voeding', "De plaats van het hoogste lampje"], a: 0, why: 'Alleen de 1 die niet meer past. In de tweede is hij 16 waard.' },
          { q: 'Hoeveel is de 1 waard die naar de tweede opteller reist?', opts: ['16', '2', '8', "4"], a: 0, why: 'De tweede opteller begint bij het lampje van 16.' },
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
          { h: 'Het kleinste geheugen', p: 'Zo’n flipflop onthoudt één bit. Het snelste geheugen in een processor bestaat uit miljoenen van zulke vakjes.' },
        ],
        quiz: [
          { q: 'Je drukt op S en laat los. Wat doet het lampje?', opts: ['Blijft aan', 'Gaat uit', 'Knippert', "Gaat uit bij de volgende tik van een klok"], a: 0, why: 'De twee poorten houden elkaar vast.' },
          { q: 'Hoeveel bits onthoudt één flipflop?', opts: ['Eén', 'Acht', 'Vier', "Twee"], a: 0, why: 'Eén lampje, één bit.' },
          { q: 'Waardoor onthoudt de flipflop iets?', opts: ['De poorten geven hun antwoord aan elkaar door', 'Er zit een batterij in', 'Het emmertje blijft vol', "De uitgang volgt altijd direct de stand van de knop"], a: 0, why: 'De lus maakt dat het antwoord blijft staan.' },
        ],
      },
      {
        slug: 'lekkend-geheugen', title: 'Lekkend geheugen', sub: 'Een emmertje als bit, en waarom je moet verversen', icon: 'cap', lesson: 'het-lekkende-emmertje',
        cards: [
          { h: 'Een bit in een emmertje', p: 'Je kunt een 1 ook bewaren als lading in een emmertje (condensator). Vol is 1, leeg is 0. Dat kost maar één stroomdeurtje per bit.', w: { t: 'bucket' }, goal: 'Kies de grootste stroomrem en kijk hoe lang het vollopen dan duurt.' },
          { h: 'Het lekt', p: 'Een emmertje houdt zijn lading niet voor altijd vast. Via het stroomdeurtje en het materiaal eromheen loopt het langzaam leeg. Na een tijdje lees je een 0 waar een 1 stond.' },
          { h: 'Verversen', p: 'Daarom leest het werkgeheugen elk bit steeds opnieuw: is het emmertje boven de helft, dan vult het hem weer helemaal. Dat heet verversen (refresh), en het gebeurt vijftien keer per seconde.' },
        ],
        quiz: [
          { q: 'Wat betekent een vol emmertje?', opts: ['Een 1', 'Een 0', 'Dat het geheugen kapot is', "Dat je 1 en 0 tegelijk bewaart"], a: 0, why: 'Vol is 1, leeg is 0.' },
          { q: 'Waarom moet lekkend geheugen ververst worden?', opts: ['Anders wordt een 1 vanzelf een 0', 'Anders wordt het te warm', 'Anders gaat het sneller', "Om de volgende geheugencel te laten optellen"], a: 0, why: 'Het emmertje loopt leeg. Verversen vult het op tijd bij.' },
          { q: 'Je ververst een emmertje dat al onder de helft zit. Wat gebeurt er?', opts: ['Het wordt helemaal leeg: een 0', 'Het wordt weer vol: een 1', 'Er gebeurt niets', "Het wordt pas vol bij een tweede verversing"], a: 0, why: 'Onder de helft lees je een 0. Verversen schrijft terug wat het leest.' },
        ],
      },
      {
        slug: 'schuifregister', title: 'Het schuifregister', sub: 'Bits na elkaar worden bits naast elkaar', icon: 'register', lesson: 'het-berichtje-over-de-draad',
        cards: [
          { h: 'Na elkaar en naast elkaar', p: 'Over een netwerk komen bits na elkaar, over één draad. In de computer staan ze naast elkaar, op acht draadjes. Een schuifregister zet het ene om in het andere.' },
          { h: 'Een ketting van vakjes', p: 'Een schuifregister is een rij geheugenvakjes. Bij elke tik neemt elk vakje de bit van zijn buurman over, en het eerste vakje leest de draad.' },
          { h: 'Overal', p: 'USB, wifi, je netwerkkabel en de draadjes naar een schermpje: allemaal sturen ze bits na elkaar, en aan de andere kant zit een schuifregister.' },
        ],
        quiz: [
          { q: 'Je stuurt 1, 1, 0 met drie tikken in een leeg schuifregister van vier vakjes. Wat staat er dan in het eerste vakje?', opts: ['0', '1', 'Niets', "Het eerste vakje toont de som van alle drie de bits"], a: 0, why: 'Het eerste vakje heeft altijd de laatst gestuurde bit.' },
          { q: 'Hoeveel tikken heb je nodig om een getal van 8 bits binnen te halen?', opts: ['8', '1', '4', "16"], a: 0, why: 'Elke tik brengt één bit binnen.' },
          { q: 'Waarom krijgen alle vakjes dezelfde tik?', opts: ['Zodat alles precies één plek opschuift', 'Om stroom te sparen', 'Dat hoeft niet', "Om alle vakjes tegelijk op dezelfde waarde te zetten"], a: 0, why: 'Ze kijken allemaal op hetzelfde moment naar hun buurman.' },
        ],
      },
      {
        slug: 'een-neuron', title: 'Een neuron', sub: 'Tellen met gewichten en een drempel', icon: 'gates', lesson: 'het-neuron',
        cards: [
          { h: 'Tellen in plaats van eisen', p: 'Een EN-poort (AND) eist dat alle ingangen aan staan. Een neuron is losser: het telt hoeveel ingangen aan staan en zegt ja als het genoeg is. Genoeg heet de drempel.' },
          { h: 'Gewichten', p: 'Elke ingang heeft een gewicht. Het neuron rekent ingang keer gewicht en telt alles op. Een gewicht van 2 telt dubbel, 0 telt niet mee.' },
          { h: 'Van neuron naar AI', p: 'Een AI bestaat uit heel veel neuronen in lagen. De gewichten stelt niemand met de hand in: die leert de AI zelf van voorbeelden.' },
        ],
        quiz: [
          { q: 'Drie ingangen met gewicht 1 en drempel 2. Twee ingangen staan aan. Wat zegt het neuron?', opts: ['Ja', 'Nee', 'Dat hangt van de derde af', "Pas ja als je de drempel verlaagt"], a: 0, why: 'De som is 2, en dat is de drempel.' },
          { q: 'Met welke drempel is een neuron met drie gewichten 1 een EN-poort?', opts: ['3', '1', '2', "4"], a: 0, why: 'Alleen met alle drie aan wordt de som 3.' },
          { q: 'Wie stelt de gewichten van een AI in?', opts: ['De AI leert ze zelf van voorbeelden', 'Een programmeur, één voor één', 'Ze staan vast in de chip', "Ze veranderen vanzelf telkens wanneer je het model opent"], a: 0, why: 'Met miljarden gewichten kan niemand dat met de hand.' },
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
          { q: 'Wanneer kijkt een D-flipflop naar D?', opts: ['Op het moment van de tik', 'Altijd', 'Nooit', "Elke keer dat D verandert, ook zonder tik"], a: 0, why: 'Alleen op de tik. Daarna houdt hij vast.' },
          { q: 'Wat is een register?', opts: ['Een rij vakjes die samen een getal bewaren', 'Een lijst opdrachten', 'Een soort lampje', "Een schakelaar die de volgende opdracht uitvoert"], a: 0, why: 'Vier vakjes met dezelfde tik: één getal.' },
          { q: 'De teller staat op 0111. Wat staat er na de tik?', opts: ['1000', '0110', '1111', "0000"], a: 0, why: '7 + 1 = 8.' },
        ],
      },
      {
        slug: 'kijken-op-de-tik', title: 'Kijken op de tik', sub: 'Het geheugenvakje', icon: 'latch', lesson: 'het-geheugenvakje',
        cards: [
          { h: 'Kijken op de tik', p: 'Een geheugenvakje (D-flipflop) kijkt alleen naar D op het moment van de tik. Zet D aan, druk op Tik en kijk naar Q.', w: { t: 'dff' } },
          { h: 'Daarna maakt D niet uit', p: 'Zet je D om zonder tik, dan blijft Q hetzelfde. Pas bij de volgende tik neemt het vakje de nieuwe stand over.' },
          { h: 'Acht vakjes, één getal', p: 'Zet acht vakjes naast elkaar met dezelfde tik. Dan onthouden ze samen een getal tot 255. Zo’n rij heet een register.' },
        ],
        quiz: [
          { q: 'Wanneer kijkt het geheugenvakje naar D?', opts: ['Alleen op de tik', 'De hele tijd', 'Nooit', "Bij elke nieuwe stand van D, ook zonder tik"], a: 0, why: 'Alleen op de tik. Daarna houdt het vast wat het zag.' },
          { q: 'Je zet D om, maar je tikt niet. Wat doet Q?', opts: ['Q blijft hetzelfde', 'Q verandert mee', 'Q gaat knipperen', "Q wordt altijd nul tot de volgende tik"], a: 0, why: 'Zonder tik kijkt het vakje niet.' },
          { q: 'Hoeveel geheugenvakjes heb je nodig voor een getal tot 255?', opts: ['8', '4', '255', "16"], a: 0, why: 'Acht bits gaan tot 255.' },
        ],
      },
      {
        slug: 'de-accumulator', title: 'Een tussenantwoord onthouden', sub: 'De accumulator', icon: 'register', lesson: 'de-telmachine',
        cards: [
          { h: 'Een tussenantwoord', p: 'Een rekenmachine onthoudt de uitkomst, zodat je verder kunt rekenen. Dat geheugen heet de accumulator: hij verzamelt het antwoord.' },
          { h: 'Steeds een rondje', p: 'Het rekenhart rekent geheugen plus B. Druk je op =, dan neemt het geheugen die uitkomst over. Daarna rekent het hart meteen verder met het nieuwe getal.' },
          { h: 'Waarom de knop =', p: 'Zonder = zou het geheugen steeds opnieuw optellen, duizenden keren per seconde. De druk op = zorgt dat het precies één keer gebeurt.' },
        ],
        quiz: [
          { q: 'In het geheugen staat 7 en B is 3. Je drukt op =. Wat staat er nu in het geheugen?', opts: ['10', '3', '7', "21"], a: 0, why: '7 + 3 = 10. Het geheugen neemt de uitkomst over.' },
          { q: 'Je drukt nog een keer op =. Wat staat er nu?', opts: ['13', '10', '6', "30"], a: 0, why: 'Het hart rekende al verder: 10 + 3 = 13.' },
          { q: 'Wat betekent accumulator?', opts: ['Verzamelaar', 'Rekenaar', 'Teller', "Kiezer"], a: 0, why: 'Hij verzamelt het antwoord.' },
        ],
      },
      {
        slug: 'keer-is-vaak-optellen', title: 'Keer is vaak optellen', sub: 'Een teller telt af', icon: 'register', lesson: 'keer-met-de-tikker',
        cards: [
          { h: '4 × 3 = 3 + 3 + 3 + 3', p: 'Keer is niets anders dan vaak optellen. Vier keer drie is drie, vier keer achter elkaar opgeteld.' },
          { h: 'Een teller telt af', p: 'De teller onthoudt hoe vaak het nog moet. Bij elke tik telt het rekenhart B erbij en gaat de teller één omlaag.' },
          { h: 'Klaar is klaar', p: 'Staat de teller op 0, dan zet het geheugenvakje BEZIG de machine stil. Zo weet de machine zelf wanneer hij klaar is.' },
        ],
        quiz: [
          { q: 'Hoe reken je 5 × 2 met optellen?', opts: ['2 + 2 + 2 + 2 + 2', '2 + 2 + 2 + 2 + 2 + 2', '5 + 5 + 5', "5 + 2 + 2"], a: 0, why: 'Vijf keer twee betekent vijf keer een 2 erbij tellen.' },
          { q: 'Wat zet de machine stil?', opts: ['Het vakje BEZIG, als de teller op 0 staat', 'De batterij', 'Het schermpje', "De knop Aftrekken, zodra de som groter wordt"], a: 0, why: 'Bij 0 is het klaar. Dan gaat BEZIG uit.' },
          { q: 'De teller staat op 3. Hoeveel tikken nog tot de machine stopt?', opts: ['3', '0', '6', "2"], a: 0, why: 'Bij elke tik één minder: 2, 1, 0.' },
        ],
      },
      {
        slug: 'delen-is-vaak-aftrekken', title: 'Delen is vaak aftrekken', sub: 'Hoe vaak past het?', icon: 'register', lesson: 'delen-met-rest',
        cards: [
          { h: 'Hoe vaak past het?', p: '13 gedeeld door 4: haal er 4 af zo vaak als het kan. 13, 9, 5, 1. Dat lukt drie keer, en 1 blijft over. Dus 13 : 4 = 3, rest 1.' },
          { h: 'De teller telt mee', p: 'Bij elke tik gaat er B van het geheugen af en telt de teller één op. Aan het eind is de teller het antwoord en het geheugen de rest.' },
          { h: 'Lenen betekent stop', p: 'Past B er niet meer in, dan moet het rekenhart lenen. Dat seintje zet de machine stil, voordat het geheugen onder 0 komt.' },
        ],
        quiz: [
          { q: 'Hoeveel is 17 : 5?', opts: ['3, rest 2', '3, rest 0', '4, rest 1', "2, rest 7"], a: 0, why: '17, 12, 7, 2: drie keer 5 eraf, en 2 blijft over.' },
          { q: 'Waar staat de rest als de machine klaar is?', opts: ['In het geheugen', 'In de teller', 'In het vakje BEZIG', "In het getal dat je bij B instelde"], a: 0, why: 'De teller telde hoe vaak. Wat in het geheugen overbleef, is de rest.' },
          { q: 'Hoeveel is 20 : 4?', opts: ['5, rest 0', '4, rest 4', '5, rest 1', "6, rest 0"], a: 0, why: '20, 16, 12, 8, 4, 0: vijf keer, en er blijft niets over.' },
        ],
      },
      {
        slug: 'van-bits-naar-cijfers', title: 'Van lampjestaal naar cijfers', sub: 'Tellen tot het klopt', icon: 'bits', lesson: 'drie-cijfers-op-een-rij',
        cards: [
          { h: 'Lastig te lezen', p: '11001000 is 200, maar dat zie je niet zomaar. Mensen lezen liever gewone cijfers. Daarom zet je rekenmachine het om.' },
          { h: 'Tellen tot het klopt', p: 'Een kopie van het getal telt af naar 0. Bij elke stap telt de tienteller één op. Na 9 krijgt de buurman een tik: zo wordt 9 + 1 een 10.' },
          { h: 'Een vasthouder', p: 'Tijdens het tellen springen de cijfers heel snel. Een vasthouder laat het nieuwe getal pas zien als het tellen klaar is. Zo zie je niets flikkeren.' },
        ],
        quiz: [
          { q: 'Een tienteller staat op 9 en krijgt een tik. Wat gebeurt er?', opts: ['Hij wordt 0 en de buurman telt één op', 'Hij wordt 10', 'Er gebeurt niets', "Hij wordt 0, maar de buurman blijft staan"], a: 0, why: 'Net als bij gewoon tellen: na 9 komt 10.' },
          { q: 'Waarom zit er een vasthouder bij de schermpjes?', opts: ['Zodat je het tellen niet ziet flikkeren', 'Om stroom te sparen', 'Om het getal groter te maken', "Om van de zeven streepjes acht geheugenlampjes te maken"], a: 0, why: 'Hij laat pas het eindgetal zien.' },
          { q: 'Welk getal is 00001010?', opts: ['10', '2', '8', "12"], a: 0, why: '8 + 2 = 10.' },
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
          { h: 'Kies wat het doet', p: 'Het rekenblok (ALU) krijgt twee getallen en een keuze: optellen, aftrekken, EN, OF of ANDERS (XOR).', w: { t: 'alu' }, goal: 'Laat het rekenblok 0 geven met A en B allebei niet 0.' },
          { h: 'Overal tegelijk', p: 'Bij EN, OF en ANDERS (XOR) werkt elke kolom los van de andere. 1100 EN 1010 = 1000.' },
          { h: 'Het hart', p: 'In elke processor zit een rekenblok. Het doet het echte rekenwerk, miljarden keren per seconde.' },
        ],
        quiz: [
          { q: 'Wat is 1100 EN 1010?', opts: ['1000', '1110', '0110', "1100"], a: 0, why: 'Alleen de kolom waar allebei 1 staat, blijft 1.' },
          { q: 'Wat is 1100 OF 1010?', opts: ['1110', '1000', '0110', "0100"], a: 0, why: 'Elke kolom met minstens één 1 wordt 1.' },
          { q: 'Wat bepaalt wat het rekenblok doet?', opts: ['Een keuze, met draadjes', 'Het getal A', 'De voeding', "Het aantal lampjes dat al brandt"], a: 0, why: 'Een paar draadjes kiezen de som.' },
        ],
      },
      {
        slug: 'de-processor', title: 'De processor', sub: 'Ophalen, begrijpen, doen', icon: 'cpu', lesson: 'de-computer-op-je-scherm',
        cards: [
          { h: 'Drie stappen, steeds weer', p: 'Bij elke tik: haal de opdracht op waar de teller wijst. Begrijp wat hij vraagt. Doe het. Dan de volgende.', w: { t: 'cycle' } },
          { h: 'Alles wat je al kent', p: 'De tik, de teller, het geheugen met opdrachten, het rekenblok en een register. Samen is dat een processor.' },
          { h: 'Probeer zelf', p: 'Zet een paar opdrachten in het geheugen en druk op Start. Kijk hoe de teller stap voor stap verder gaat.', w: { t: 'computer' } },
          { h: 'Een programma', p: 'Een programma is gewoon een lijst opdrachten. Met een ander programma doet dezelfde processor ander werk.' },
        ],
        quiz: [
          { q: 'Wat doet een processor bij elke tik?', opts: ['Ophalen, begrijpen, doen', 'Alleen rekenen', 'Het scherm tekenen', "Hij onthoudt de opdracht, zonder ze ooit uit te voeren"], a: 0, why: 'Bij elke tik haalt de processor een opdracht op, begrijpt hem en voert hem uit. Dat doet hij steeds weer.' },
          { q: 'Wat houdt bij welke opdracht de volgende is?', opts: ['De teller', 'Het rekenblok', 'Het emmertje', "De lampjes van de uitgang"], a: 0, why: 'De programmateller wijst naar de volgende opdracht.' },
          { q: 'Wat is een programma?', opts: ['Een lijst opdrachten', 'Een chip', 'Een soort stroom', "Een getal op de uitgang dat nooit verandert"], a: 0, why: 'De processor voert de lijst stap voor stap uit.' },
        ],
      },
      {
        slug: 'een-opdracht-onthouden', title: 'Een opdracht onthouden', sub: 'Vier knoppen, twee bits', icon: 'cpu', lesson: 'de-rekenmachine-van-255',
        cards: [
          { h: 'Vier knoppen, twee bits', p: 'Voor +, −, × en ÷ heb je maar twee bits nodig: Aftrekken en Keer, in die volgorde. 00 is +, 10 is −, 01 is × en 11 is ÷.' },
          { h: 'Het vakje onthoudt het', p: 'Een knop zet de twee bits in een geheugenvakje. Laat je de knop los, dan weet de machine nog steeds wat je wilde. Dat vakje heet het opdrachtregister.' },
          { h: 'Een computer in het klein', p: 'Elke processor onthoudt opdrachten, rekent, telt en toont cijfers. Alleen heeft die veel meer opdrachten en tikt hij miljarden keren per seconde.' },
        ],
        quiz: [
          { q: 'Hoeveel keuzes passen in twee bits?', opts: ['4', '2', '8', "16"], a: 0, why: 'Twee bits kunnen 00, 01, 10 en 11 zijn. Dat zijn vier keuzes.' },
          { q: 'Waar onthoudt de machine welke knop je indrukte?', opts: ['In een geheugenvakje', 'In het rekenhart', 'In de schermpjes', "In de voeding, tot je de stekker eruit haalt"], a: 0, why: 'Het opdrachtregister houdt de twee bits vast.' },
          { q: 'Welke twee bits horen bij ÷?', opts: ['11', '00', '10', "01"], a: 0, why: 'Aftrekken én Keer: vaak aftrekken is delen.' },
        ],
      },
      {
        slug: 'laatjes-met-nummers', title: 'Laatjes met nummers', sub: 'Het werkgeheugen (RAM)', icon: 'register', lesson: 'de-geheugenchip',
        cards: [
          { h: 'Een kast met laatjes', p: 'Een geheugenchip is een kast met genummerde laatjes. In elk laatje past één getal. Het nummer van het laatje heet het adres.' },
          { h: 'Lezen en schrijven', p: 'Lezen: je kiest een adres en de chip laat zien wat erin ligt. Schrijven: je kiest een adres, maakt een getal en drukt op Schrijf. Het oude getal is dan weg.' },
          { h: 'Eén tegelijk op de bus', p: 'De bus is een rij draadjes waarover getallen reizen. Er mag maar één blokje tegelijk op praten. Bij schrijven zet een poortje jouw getal op de bus en zwijgt de chip. Bij lezen praat de chip en zwijgt het poortje.' },
        ],
        quiz: [
          { q: 'Hoeveel plekken kies je met vier adresdraadjes?', opts: ['16', '4', '8', "15"], a: 0, why: 'Vier bits gaan van 0 tot en met 15: zestien plekken.' },
          { q: 'Op plek 3 staat 5. Je schrijft 9 op plek 3. Wat staat er nu?', opts: ['9', '5', '14', "3"], a: 0, why: 'Schrijven vervangt het oude getal.' },
          { q: 'Wat gebeurt er als het poortje en de chip tegelijk op de bus praten?', opts: ['Ze duwen tegen elkaar in', 'Ze tellen op', 'Niets', "De chip wacht vanzelf tot het poortje klaar is"], a: 0, why: 'Twee uitgangen tegelijk aan: wie wint is toeval, en blokjes worden warm.' },
        ],
      },
      {
        slug: 'de-vinger-die-aanwijst', title: 'De vinger die aanwijst', sub: 'De programmateller', icon: 'register', lesson: 'de-programmateller',
        cards: [
          { h: 'Een vinger langs de regels', p: 'Lees je een recept, dan wijst je vinger de regel aan waar je bent. In een computer doet de programmateller dat: hij wijst de plek in het geheugen aan die aan de beurt is.' },
          { h: 'Elke tik één verder', p: 'Bij elke tik telt de teller één op. De chip laat dan het getal van de volgende plek zien. Na plek 15 begint hij weer bij 0.' },
          { h: 'Wie kiest de plek?', p: 'Een kiezer laat één van twee ingangen door. Met het draadje Teller op 0 kies jij de plek, om een programma in te typen. Op 1 kiest de teller, om het programma te lezen.' },
        ],
        quiz: [
          { q: 'De teller staat op 6. Je geeft twee tikken. Waar staat hij nu?', opts: ['8', '7', '6', "0"], a: 0, why: 'Elke tik één verder: 7, dan 8.' },
          { q: 'De teller staat op 15. Je geeft één tik. Waar staat hij nu?', opts: ['0', '16', '15', "14"], a: 0, why: 'Vier lampjes gaan tot 15. Daarna begint hij weer bij 0.' },
          { q: 'Wat doet de kiezer?', opts: ['Hij laat één van twee ingangen door', 'Hij telt op', 'Hij onthoudt een getal', "Hij kiest de grootste van de twee getallen"], a: 0, why: 'De 74HC157 kiest: jouw draadjes of de teller.' },
        ],
      },
      {
        slug: 'opdracht-voor-opdracht', title: 'Opdracht voor opdracht', sub: 'Halen en doen', icon: 'cpu', lesson: 'halen-en-doen',
        cards: [
          { h: 'Halen', p: 'De computer haalt de opdracht van de plek waar de teller staat, en zet hem in het opdrachtregister. Daarna telt de teller één verder.' },
          { h: 'Doen', p: 'De besturing kijkt naar de opdracht in het register en voert hem uit. De opdracht is één getal: de grote helft (de zestientallen) zegt wat, de kleine helft (0 tot en met 15) met welke plek.' },
          { h: 'Steeds opnieuw', p: 'Een computer haalt een opdracht, doet hem, haalt de volgende en doet die ook. Een geheugenvakje onthoudt welke van de twee aan de beurt is. Zo werkt elke computer, ook die in je telefoon.' },
        ],
        quiz: [
          { q: 'Hoeveel tikken kost één opdracht in jouw computer?', opts: ['2', '1', '8', "4"], a: 0, why: 'Eén tik om te halen en één om te doen.' },
          { q: 'Wanneer telt de programmateller één verder?', opts: ['Bij Halen', 'Bij Doen', 'Bij elke tik', "Alleen wanneer het werkgetal nul is"], a: 0, why: 'Bij Halen. Zo gaat hij één plek per opdracht verder.' },
          { q: 'In het opdrachtregister staat 35. Wat zegt de grote helft?', opts: ['Opdracht 2', 'Plek 3', 'Opdracht 35', "Opdracht 3"], a: 0, why: '35 = 32 + 3. De grote helft is 2 (32 = 2 × 16), de kleine helft is 3.' },
        ],
      },
      {
        slug: 'een-getal-als-opdracht', title: 'Een getal als opdracht', sub: 'De vertaler', icon: 'cpu', lesson: 'de-vertaler',
        cards: [
          { h: 'Twee helften', p: 'Een opdracht is één getal. De grote helft is het nummer van de opdracht, de kleine helft de plek. 20 = 16 × 1 + 4: opdracht 1 met plek 4.' },
          { h: 'De vertaler', p: 'De vertaler kijkt naar het nummer en maakt precies één stuurdraadje laag. Nummer 1 is Laad, nummer 5 is Toon.' },
          { h: 'Laad en Toon', p: 'Laad zet het getal van een plek in het werkgetal. Toon kopieert het werkgetal naar de uitgang, waar het blijft staan.' },
        ],
        quiz: [
          { q: 'Wat betekent de opdracht 21?', opts: ['Laad plek 5', 'Toon plek 1', 'Laad plek 21', "Spring naar plek 5"], a: 0, why: '21 = 16 + 5. Nummer 1 is Laad, plek 5.' },
          { q: 'Welk getal is de opdracht Toon?', opts: ['80', '5', '50', "208"], a: 0, why: 'Toon is nummer 5: 16 × 5 = 80.' },
          { q: 'Hoeveel stuurdraadjes maakt de vertaler tegelijk laag?', opts: ['1', '3', '8', "4"], a: 0, why: 'Precies één: dat van de opdracht die aan de beurt is.' },
        ],
      },
      {
        slug: 'het-rekenhart-van-de-computer', title: 'Het rekenhart van de computer', sub: 'Plus en Min', icon: 'alu', lesson: 'rekenen-uit-het-geheugen',
        cards: [
          { h: 'Werkgetal en geheugen', p: 'Bij Plus rekent de computer: werkgetal plus het getal van een plek. De uitkomst gaat terug in het werkgetal.' },
          { h: 'Min is omgekeerd plus', p: 'Voor Min draaien poortwachters elk bit van het getal om en komt er 1 bij. Dan geeft optellen precies het verschil.' },
          { h: 'Een kiezer voor het werkgetal', p: 'Bij Laad neemt het werkgetal de bus over, bij Plus en Min de som. Een kiezer laat het juiste getal door. Dat kiest het bit van de opdracht dat 32 waard is: Plus en Min hebben het, Laad niet.' },
        ],
        quiz: [
          { q: 'Het werkgetal is 30 en op plek 9 staat 12. Wat doet Plus plek 9?', opts: ['Werkgetal wordt 42', 'Werkgetal wordt 12', 'Plek 9 wordt 42', "Werkgetal wordt 39, omdat 9 het adres is"], a: 0, why: '30 + 12 = 42, en dat gaat terug in het werkgetal.' },
          { q: 'Welk getal is de opdracht Min plek 9?', opts: ['57', '39', '93', "48"], a: 0, why: 'Min is nummer 3: 16 × 3 + 9 = 57.' },
          { q: 'Het werkgetal is 200 en je telt 100 op. Wat gebeurt er?', opts: ['Werkgetal wordt 44 en Over brandt', 'Werkgetal wordt 300', 'Er gebeurt niets', "Werkgetal wordt 44 zonder Over-signaal"], a: 0, why: '300 past niet in acht lampjes: 300 − 256 = 44, en Over brandt.' },
        ],
      },
      {
        slug: 'herhalen-en-beslissen', title: 'Herhalen en beslissen', sub: 'Springen, bewaren en stoppen', icon: 'cpu', lesson: 'springen-bewaren-en-stoppen',
        cards: [
          { h: 'Springen', p: 'Spring zet een nieuwe plek in de programmateller. Het programma gaat daar verder. Spring terug, en je hebt een lus.' },
          { h: 'Beslissen', p: 'Spring als over springt alleen als het vlaggetje Over aan staat. Na Min betekent dat: het paste nog. Zo stopt een lus vanzelf.' },
          { h: 'Bewaren en stoppen', p: 'Bewaar zet het werkgetal terug op een plek in het geheugen. Stop houdt de tik tegen: de computer blijft staan tot je op Terug drukt.' },
        ],
        quiz: [
          { q: 'Wat doet de opdracht 102?', opts: ['Spring naar plek 6', 'Bewaar op plek 6', 'Laad plek 6', "Toon wat er op plek 6 staat"], a: 0, why: '102 = 96 + 6. Nummer 6 is Spring, plek 6.' },
          { q: 'Het werkgetal is 2 en je doet Min 1. Springt Spring als over?', opts: ['Ja, 1 past in 2', 'Nee', 'Alleen bij Plus', "Alleen als het werkgetal al 0 was"], a: 0, why: '2 − 1 = 1 past: het vlaggetje gaat aan, dus de computer springt.' },
          { q: 'Welke opdracht is 0?', opts: ['Stop', 'Laad', 'Toon', "Bewaar"], a: 0, why: 'Nummer 0 is Stop. Een lege plek is dus ook Stop.' },
        ],
      },
      {
        slug: 'keer-zonder-keer', title: 'Keer zonder keer', sub: 'Jouw programma', icon: 'cpu', lesson: 'jouw-programma',
        cards: [
          { h: 'Een klok', p: 'De tikker geeft de maat. Bij elke tik zet de computer één stap: halen of doen. Zo loopt hij vanzelf door je programma.' },
          { h: 'Keer met een lus', p: 'Je computer kan niet keer rekenen. Maar 6 × 7 is zeven keer 6 erbij. Een lus doet dat, en een teller op een plek in het geheugen telt af.' },
          { h: 'Software', p: 'Met acht simpele opdrachten kun je veel meer maken dan die acht. Dat is software: slimme volgordes van simpele opdrachten.' },
        ],
        quiz: [
          { q: 'Hoe rekent jouw computer 6 × 7?', opts: ['Zeven keer 6 erbij', 'Met een keer-blokje', 'Dat kan hij niet', "Hij telt 6 en 7 één keer op"], a: 0, why: 'Met een lus: steeds 6 erbij en een teller die aftelt.' },
          { q: 'Hoeveel tikken kost één opdracht?', opts: ['2', '1', '7', "3"], a: 0, why: 'Eén om te halen, één om te doen.' },
          { q: 'Waarom bewaart het programma het tussenantwoord op een plek?', opts: ['Er is maar één werkgetal, en dat heeft de teller ook nodig', 'Zo kost het rekenen de computer minder stroom', 'Dat hoeft niet, het werkgetal onthoudt alles al', "Omdat optellen alleen op één vast adres mag"], a: 0, why: 'Het werkgetal wordt ook gebruikt om de teller af te tellen. Daarom gaat het antwoord even naar een eigen plek in het geheugen (in de les is dat plek 13).' },
        ],
      },
      {
        slug: 'toetsen-worden-getallen', title: 'Toetsen worden getallen', sub: 'Het toetsenbord', icon: 'cpu', lesson: 'het-toetsenbord',
        cards: [
          { h: 'Elke toets een nummer', p: 'Zestien toetsen passen precies in vier bits: 0 tot en met 15. Een toetsenchip ziet welke toets laag is en zegt zijn nummer.' },
          { h: 'Opschuiven', p: 'Bij elke toets schuift het getypte getal vier bits op: wat er stond wordt 16 keer zo groot, en de nieuwe toets komt erbij. Twee toetsen vullen zo één getal van 0 tot en met 255.' },
          { h: 'Stuiteren', p: 'Een knop maakt bij één druk een paar keer contact. Een stroomrem en een schijfje laten de computer even wachten, zodat één druk één toets is.' },
        ],
        quiz: [
          { q: 'Je typt 1 en daarna 8. Welk getal komt er?', opts: ['24', '18', '9', "8"], a: 0, why: 'De eerste toets schuift vier bits op en wordt 16 keer zo groot: 1 × 16 = 16. Dan komt de 8 erbij: 16 + 8 = 24.' },
          { q: 'Je drukt toets 3 en toets 12 tegelijk in. Wat geeft de toetsenchip door?', opts: ['12: de hoogste wint', '3: de laagste wint', '15: ze tellen op', "0: tegelijk drukken telt niet als invoer"], a: 0, why: 'De 74HC148 geeft voorrang aan de hoogste toets.' },
          { q: 'Waarom zit er een schijfje bij de tik van het toetsenbord?', opts: ['Zodat één druk één tik is', 'Om stroom te sparen', 'Om de toetsen te laten oplichten', "Om het getal alvast in het lettervenster te zetten"], a: 0, why: 'Zonder schijfje stuitert de knop en schuift één druk soms twee keer.' },
        ],
      },
      {
        slug: 'letters-zijn-getallen', title: 'Letters zijn getallen', sub: 'Het lettervenster', icon: 'cpu', lesson: 'het-lettervenster',
        cards: [
          { h: 'Een nummer per letter', p: 'Voor een computer is een letter een getal. A is 65, B is 66, H is 72, een spatie is 32. Die lijst heet ASCII.' },
          { h: 'Een scherm met een eigen chipje', p: 'Het lettervenster heeft een chipje dat bij elk getal de letter tekent, en onthoudt waar de volgende letter komt.' },
          { h: 'Letter of commando', p: 'Met RS hoog is het getal een letter. Met RS laag is het een commando: 12 zet het scherm aan, 1 maakt het leeg, 56 zet het op twee regels en 192 springt naar de tweede regel.' },
        ],
        quiz: [
          { q: 'Welke letter is 66?', opts: ['B', 'A', 'C', "D"], a: 0, why: 'A is 65, dus 66 is B.' },
          { q: 'Waarom zie je niets voordat het commando 12 komt?', opts: ['Het scherm staat na het aanzetten uit', 'Er is nog geen stroom', 'De letters zijn wit op wit', "Het scherm wacht totdat het werkgetal 0 is"], a: 0, why: 'Na het aanzetten wacht het scherm op het commando om aan te gaan.' },
          { q: 'Wat doet de opdracht Commando (208) anders dan Toon (80)?', opts: ['Het scherm leest het werkgetal als commando', 'Het werkgetal wordt groter', 'De computer stopt', "Het scherm leest hetzelfde getal als letter en schrijft het twee keer"], a: 0, why: '208 is 80 + 128. Dat extra bit van 128 maakt RS laag: het scherm ziet een commando in plaats van een letter.' },
        ],
      },
      {
        slug: 'beslissen-op-nul', title: 'Beslissen op nul', sub: 'Spring als nul', icon: 'cpu', lesson: 'spring-als-nul',
        cards: [
          { h: 'Een vraag aan het werkgetal', p: 'Spring als nul kijkt naar het werkgetal. Is het 0, dan springt de computer naar de plek uit de opdracht. Is het iets anders, dan gaat hij gewoon door met de volgende plek.' },
          { h: 'Acht bits, één antwoord', p: 'OF-poorten (OR) kijken twee aan twee of er een 1 in het werkgetal staat. Na drie rondes is er één antwoord over. Is dat 0, dan is het hele getal 0. Dat seintje heet de nul-vlag.' },
          { h: 'Een lus die op tijd stopt', p: 'Tel een teller af en spring uit de lus zodra hij 0 is: zo werkt bijna elke lus in een computer. Ook nul keer rond klopt dan.' },
        ],
        quiz: [
          { q: 'Het werkgetal is 0. Wat doet Spring als nul naar plek 9?', opts: ['Hij springt naar plek 9', 'Hij gaat door met de volgende plek', 'Hij stopt', "Hij springt naar plek 0, ongeacht het gekozen adres"], a: 0, why: 'Bij 0 springt hij. Bij elk ander getal gaat hij gewoon door.' },
          { q: 'Hoe ziet de computer dat het werkgetal 0 is?', opts: ['De OF-poorten vinden nergens een 1', 'Het vlaggetje Over gaat aan', 'Het werkgetal wordt rood', "Het leest of het adres van het geheugen op 0 staat"], a: 0, why: 'Alleen als alle acht bits 0 zijn, komt er uit de OF-poorten een 0.' },
          { q: 'Welk getal is de opdracht Spring als nul naar plek 9?', opts: ['249', '121', '9', "240"], a: 0, why: 'Spring als nul is opdracht 15: 15 × 16 + 9 = 249. 121 is Spring als over naar plek 9.' },
        ],
      },
      {
        slug: 'geheugen-zonder-stroom', title: 'Geheugen zonder stroom', sub: 'Werkgeheugen en EEPROM', icon: 'chip', lesson: 'geheugen-dat-blijft',
        cards: [
          { h: 'Vergeten zonder stroom', p: 'Werkgeheugen (RAM) en registers houden elke bit vast met stroom. Haal je de stroom eraf, dan is alles weg.' },
          { h: 'Lading achter een laagje', p: 'Een EEPROM sluit elke bit op als een beetje lading achter een isolerend laagje. Dat blijft jarenlang zitten, ook zonder stroom. Schrijven duurt wel langer: ongeveer een honderdste seconde per getal.' },
          { h: 'Allebei nodig', p: 'Een computer rekent in snel werkgeheugen en bewaart in geheugen dat blijft. Je laptop haalt bij het opstarten alles uit de SSD naar het werkgeheugen.' },
        ],
        quiz: [
          { q: 'Je haalt de stroom eraf en zet hem weer aan. Wat staat er nog?', opts: ['Wat in de EEPROM staat', 'Wat in de registers stond', 'Niets', "De laatst getoonde waarde op de uitgang"], a: 0, why: 'Alleen geheugen dat blijft onthoudt zonder stroom. Registers beginnen weer bij 0.' },
          { q: 'Waarom rekent een computer niet gewoon in de EEPROM?', opts: ['Schrijven is te langzaam en slijt de chip', 'Hij kan geen getallen onthouden', 'Hij is te groot', "Omdat lezen de getallen meteen wist"], a: 0, why: 'Een EEPROM schrijft ongeveer een honderdste seconde per getal, en elke plek kan maar zo’n honderdduizend keer beschreven worden.' },
          { q: 'Welk geheugen in je laptop lijkt het meest op een EEPROM?', opts: ['De SSD', 'Het werkgeheugen', 'De registers in de processor', "Het werkgeheugen van de videokaart"], a: 0, why: 'Een SSD is flashgeheugen: een snel familielid van de EEPROM.' },
        ],
      },
    ],
  },
];

/* Extra uitlegkaarten met voorbeelden komen achter de kaarten die een module al had (content/theorie-verdieping.ts). */
/** Hoeveel kaarten een module had vóór de extra kaarten: daarna begint de tekening uit theory-art-verdieping.ts. */
export const THEORY_BASE: Record<string, number> = {};
for (const part of theory) for (const m of part.modules) {
  THEORY_BASE[m.slug] = m.cards.length;
  for (const c of THEORIE_VERDIEPING[m.slug] ?? []) m.cards.push({ h: c.h[0], p: c.p[0] });
}

export const theoryModules = (): TheoryModule[] => theory.flatMap((p) => p.modules);
