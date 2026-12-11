/**
 * De uitleg rond elke les: wat je maakt, wat er gaat gebeuren, het bouwplan en wat je leert.
 * En per bouwstap: waarom je die stap doet, en wat er gebeurt als je hem weglaat.
 * De sleutel is de titel van de les; de stappen staan in dezelfde volgorde als in nl.ts.
 */
import type { Intro } from './types';

type Uitleg = { intro: Intro; steps: [why: string, without: string][] };

const VOEDING: [string, string] = [
  'De voeding gaat er als laatste op. Zo bouw je nooit aan iets dat al aan staat.',
  'Zonder voeding gebeurt er niets. Sluit je hem te vroeg aan, dan kan een verkeerd gestoken onderdeel meteen stukgaan.',
];
const LOS: [string, string] = [
  'Ongebruikte ingangen mogen niet loshangen. Daarom zet je ze vast op min of plus.',
  'Een ingang die nergens aan vastzit vangt storing op. Het blokje kan dan warm worden, meer stroom gebruiken of het lampje laten flikkeren.',
];
const LOS_VAKJE: [string, string] = [
  'Het tweede vakje gebruik je niet. Zijn ingangen mogen niet loshangen, dus zet je ze vast op plus.',
  'Een ingang die nergens aan vastzit vangt storing op. Het blokje kan dan warm worden, meer stroom gebruiken of het lampje laten flikkeren.',
];
const BLOKJE_STROOM: [string, string] = [
  'Een blokje heeft eigen stroom nodig: plus rechtsboven, min linksonder. Het draadje onderaan brengt plus naar rechts.',
  'Zonder stroom geeft het blokje geen antwoord en blijft het lampje uit.',
];

export const uitleg: Record<string, Uitleg> = {
  'Je spullen': {
    intro: {
      what: 'Voordat je gaat bouwen, maak je kennis met je spullen. Je ziet elk onderdeel op het bord verschijnen en leest wat het is en waar het voor dient.',
      happens: 'Je tikt van onderdeel naar onderdeel. Het bord op je scherm kun je draaien om alles van dichtbij te bekijken.',
      plan: ['Eerst het prikbord, waarop je alles bouwt.', 'Dan draadjes, lampjes, stroomremmen en knoppen.', 'Dan de slimmere onderdelen: het stroomdeurtje, het blokje, het emmertje, de lichtsensor en het cijferschermpje.', 'Als laatste de voeding.'],
      learn: 'Je herkent elk onderdeel en weet waar het voor is.',
    },
    steps: [
      ['Onder de gaatjes zitten metalen strips. Wat in dezelfde strip zit, is verbonden. Zonder knopen of solderen.', 'Aan de rand lopen twee lange rijen: rood is plus, blauw is min. In de volgende les ontdek je precies welke gaatjes bij elkaar horen.'],
      ['Een draadje brengt stroom van de ene strip naar de andere.', 'De kleur maakt voor de stroom niets uit. Handig is: rood voor plus, zwart voor min.'],
      ['Het lampje (LED) geeft licht als er stroom doorheen loopt. Zo zie je wat je schakeling doet.', 'Stroom kan er maar in één richting doorheen: de lange poot moet naar de kant van plus. En een lampje heeft altijd een stroomrem nodig.'],
      ['De stroomrem (weerstand) knijpt de stroom af, zodat andere onderdelen niet te veel krijgen.', 'Er zijn sterke en zwakke stroomremmen. De waarde staat op het strookje papier en in de ringen: 220, 1k of 10k. Hoe hoger het getal, hoe harder hij remt.'],
      ['De knop (schakelaar) laat stroom door zolang je hem indrukt.', 'Druk hem stevig aan tot hij vlak op het bord ligt. Past hij niet, draai hem dan een kwartslag.'],
      ['Het stroomdeurtje (transistor) is een schakelaar die je met stroom bedient in plaats van met je vinger. In een computer zitten er miljarden van.', 'De platte kant bepaalt hoe hij erin moet. Bij elke les staat erbij welke kant hij op wijst.'],
      ['In een blokje (chip) zitten heel veel piepkleine stroomdeurtjes, die samen één taak doen.', 'De inkeping aan één kant wijst altijd naar rij 1. Zit het blokje andersom, dan kan het stukgaan. De pootjes zijn kwetsbaar: druk het recht naar beneden.'],
      ['Met deze vier blokjes wordt je rekenmachine een computer: hij onthoudt een programma en voert het zelf uit.', 'De geheugenchip is breder dan de andere blokjes. Hij staat net naast het midden: pootje 1 in kolom c, de andere kant in kolom g.'],
      ['Het emmertje (condensator) slaat een beetje stroom op en geeft die weer af. Zo kun je tijd maken, zoals in de tikker.', 'Het emmertje moet de goede kant op: de lange poot naar plus. Andersom kan het stukgaan.'],
      ['De lichtsensor (LDR) is een stroomrem die verandert met het licht. Zo kan een schakeling merken of het donker is.', 'Hij mag er in beide richtingen in.'],
      ['In het cijferschermpje (7-segmentdisplay) zitten zeven lampjes in de vorm van een 8. Samen maken ze elk cijfer.', 'Lees je het cijfer recht, dan zit het puntje rechtsonder. Zo weet je hoe het erin moet.'],
      ['De voeding duwt de stroom door je schakeling. Zonder voeding gebeurt er niets.', 'Sluit de voeding altijd als laatste aan. Gebruik nooit rechtstreeks het stopcontact.'],
    ],
  },
  'Het prikbord': {
    intro: {
      what: 'Het prikbord is de plaat met gaatjes waarop je alles bouwt. Het geheim zit aan de onderkant: daar zitten sommige gaatjes aan elkaar vast en andere niet.',
      happens: 'Je tikt gaatjes aan op een bord op je scherm. De gaatjes die bij elkaar horen lichten op.',
      plan: ['Tik een gaatje in het midden aan.', 'Tik een gaatje aan de rand aan.', 'Ontdek wat de gleuf in het midden doet.'],
      learn: 'Je weet welke gaatjes aan elkaar vastzitten en waarom dat handig is.',
    },
    steps: [],
  },
  'Je eerste lampje': {
    intro: {
      what: 'Je maakt het simpelste dat er bestaat: een lampje dat brandt. Het lijkt klein, maar elke computer begint hiermee: stroom die een rondje loopt.',
      happens: 'Zodra je de voeding aansluit, gaat het rode lampje aan en blijft het branden.',
      plan: ['Eerst de stroomrem, die het lampje beschermt.', 'Dan het lampje zelf.', 'Dan het draadje terug naar min.', 'Als laatste de voeding.'],
      learn: 'Stroom loopt alleen als er een rondje is, van plus terug naar min.',
    },
    steps: [
      ['De stroomrem (weerstand) knijpt de stroom af, zodat het lampje precies genoeg krijgt.', 'Zonder stroomrem krijgt het lampje veel te veel stroom. Het brandt heel fel en gaat snel stuk.'],
      ['Het lampje (LED) laat stroom maar in één richting door: van de lange poot naar de korte. Daarom zit de lange poot aan de kant van plus.', 'Zit het lampje andersom, dan gaat er geen stroom doorheen en blijft het uit. Stuk gaat het daar niet van.'],
      ['Dit draadje brengt de stroom terug naar min. Pas dan is het rondje compleet.', 'Zonder dit draadje loopt de weg dood bij het lampje. Er loopt geen stroom en het lampje blijft uit.'],
      VOEDING,
    ],
  },
  'De seinlamp': {
    intro: {
      what: 'Je maakt een lamp met een knop, zoals een zaklamp of een deurbel. Met kort en lang drukken kun je berichten seinen in morse. Voor een computer is dit het begin van alles: iets dat aan of uit kan.',
      happens: 'Druk je op de knop, dan brandt het groene lampje. Laat je los, dan gaat het meteen uit.',
      plan: ['Stroom naar de knop brengen.', 'De knop plaatsen.', 'De stroomrem en het lampje erachter.', 'De voeding als laatste.'],
      learn: 'Een schakelaar opent en sluit het rondje. Dicht is 1, open is 0.',
    },
    steps: [
      ['Dit draadje brengt stroom van de plus-rij naar de knop.', 'Zonder dit draadje komt er nooit stroom bij de knop, hoe hard je ook drukt.'],
      ['De knop (schakelaar) is een bruggetje dat dicht is zolang je drukt. Hij zit over de gleuf, want links en rechts zitten daar niet vast.', 'Zonder knop is het rondje altijd open. Steek je er een draadje voor in de plaats, dan brandt het lampje altijd en kun je niet seinen.'],
      ['De stroomrem (weerstand) beschermt het lampje, net als in de vorige les.', 'Zonder stroomrem gaat het lampje stuk bij de eerste druk op de knop.'],
      ['Het lampje (LED) laat zien of er stroom loopt. De korte poot gaat rechtstreeks de min-rij in; dat scheelt een draadje.', 'Zonder lampje zie je niet of het rondje dicht is. Zit het andersom, dan blijft het uit.'],
      VOEDING,
    ],
  },
  'De onzichtbare vinger': {
    intro: {
      what: 'Je maakt een schakelaar die niet op je vinger reageert, maar op stroom. In een computer zitten er miljarden van. Alleen zo kan de ene schakeling de andere bedienen, zonder dat er een mens tussen zit.',
      happens: 'Je drukt op de knop en het lampje gaat aan. Het bijzondere zie je aan de lichtjes: door de knop loopt maar een heel klein stroompje. De stroom voor het lampje neemt een andere weg.',
      plan: ['Eerst het stroomdeurtje en zijn weg naar min.', 'Dan het lampje met zijn stroomrem.', 'Dan het stuurgedeelte: de knop en een grote stroomrem.', 'De voeding als laatste.'],
      learn: 'Een klein stroompje kan een grote stroom aan- en uitzetten.',
    },
    steps: [
      ['Het stroomdeurtje (transistor) is een schakelaar die je met stroom bedient in plaats van met je vinger. De platte kant bepaalt welke poot waar zit.', 'Zit het deurtje andersom, dan zijn de buitenste pootjes verwisseld. Het lampje gaat dan niet of maar heel zwak aan.'],
      ['De onderste poot van het deurtje is de uitgang naar min. Hierlangs loopt straks de stroom van het lampje weg.', 'Zonder dit draadje kan de stroom van het lampje nergens heen, ook niet als het deurtje openstaat.'],
      ['Deze stroomrem (weerstand) beschermt het lampje. Hij haalt zijn stroom rechtstreeks van plus, niet via de knop.', 'Zonder deze stroomrem krijgen het lampje en het deurtje te veel stroom en kunnen ze allebei stukgaan.'],
      ['Het lampje (LED) zit tussen de stroomrem en de bovenste poot van het deurtje. De stroom moet dus door het deurtje om bij min te komen.', 'Zonder lampje zie je niet of het deurtje open of dicht is.'],
      ['Dit is het stuurgedeelte. De knop laat straks een heel klein stroompje door naar het deurtje.', 'Zonder knop krijgt het deurtje nooit een stuurstroompje en blijft het altijd dicht.'],
      ['Deze grote stroomrem (weerstand) maakt van de stroom uit de knop een piepklein stuurstroompje voor de middelste poot.', 'Zonder deze stroomrem loopt er veel te veel stroom de middelste poot in en gaat het deurtje stuk.'],
      VOEDING,
    ],
  },
  'Het nachtlampje': {
    intro: {
      what: 'Je maakt een lampje dat zelf merkt dat het donker wordt, zoals een straatlantaarn. Het is je eerste schakeling die iets doet zonder dat jij een knop indrukt: ze meet iets en beslist zelf.',
      happens: 'In het licht blijft het lampje uit. Houd je je hand boven de sensor, dan gaat het aan.',
      plan: ['Het stroomdeurtje en zijn weg naar min.', 'Het lampje met zijn stroomrem.', 'De lichtsensor, die de plaats van de knop inneemt.', 'Een heel grote stroomrem voor het stuurstroompje, en dan de voeding.'],
      learn: 'Een sensor kan de plaats van je vinger innemen.',
    },
    steps: [
      ['Het stroomdeurtje (transistor) zet straks het lampje aan en uit. Het draadje verbindt zijn onderste poot met min.', 'Zonder deurtje kan de sensor het lampje niet bedienen: de sensor laat zelf veel te weinig stroom door.'],
      ['Het lampje (LED) met zijn stroomrem (weerstand), precies zoals in de vorige les.', 'Zonder stroomrem gaat het lampje stuk zodra het deurtje opengaat.'],
      ['De lichtsensor (LDR) remt minder als er licht op valt. Dan stroomt het stuurstroompje weg naar min en blijft het deurtje dicht.', 'Zonder sensor gaat al het stuurstroompje naar het deurtje. Het lampje brandt dan altijd, ook overdag.'],
      ['Deze heel grote stroomrem (weerstand) levert het stuurstroompje. Dat stroompje kiest: door de sensor naar min, of het deurtje in.', 'Zonder deze stroomrem is er geen stuurstroompje en blijft het lampje altijd uit, hoe donker het ook is.'],
      VOEDING,
    ],
  },
  'Het berichtje over de draad': {
    intro: {
      what: 'Je bouwt de ontvanger van een netwerk: vier geheugenvakjes in een ketting, een schuifregister. Bits die na elkaar over één draad komen, komen zo naast elkaar te staan.',
      happens: 'Je zet de Draad op 1 of 0 en drukt op Tik. Bij elke tik schuift alles een lampje op en komt de nieuwe bit bij het eerste lampje.',
      plan: ['Twee blokjes met elk twee vakjes, en hun stroom.', 'Wissen en zetten vast op plus.', 'De Draad als ingang.', 'De ketting tussen de vakjes.', 'De knop Tik naar alle vakjes, de lampjes en de voeding.'],
      learn: 'Hoe een netwerkkaart bits die na elkaar komen weer tot een getal maakt.',
    },
    steps: [
      ['In elke 74HC74 zitten twee geheugenvakjes (D-flipflops), net als in Het geheugenvakje. Samen heb je er vier: één per bit.', 'Zonder vakjes wordt er niets onthouden en schuift er niets.'],
      ['Elk blokje krijgt plus op pootje 14 en min op pootje 7. De lampjes rechts gaan naar de rechter min-rij, daarom verbind je ook de twee min-rijen.', 'Zonder stroom doen de blokjes niets. Zonder de brug tussen de min-rijen blijven de rechter lampjes uit.'],
      ['Wissen en zetten werken op een 0. Op plus doen ze niets en luistert het vakje alleen naar de tik.', 'Een los pootje wist of zet een vakje zomaar.'],
      ['Dit is de draad van het netwerk. Wat jij hier zet, gaat bij de volgende tik het eerste vakje in.', 'Zonder Draad heeft de ontvanger niets om te ontvangen.'],
      ['De uitgang van elk vakje gaat naar de ingang van het volgende. Zo geeft elk vakje zijn bit door, als een emmertjesketting.', 'Zonder ketting krijgt het volgende vakje niets door en schuift er niets op.'],
      ['De tik gaat naar alle vier de vakjes tegelijk. Op hetzelfde moment neemt elk vakje de bit van zijn buurman over.', 'Krijgt een vakje geen tik, dan schuift het niet mee en raakt je bericht door elkaar.'],
      ['Elk lampje laat één vakje zien. Na vier tikken lees je je vier bits naast elkaar.', 'Zonder stroomrem krijgen de lampjes te veel stroom.'],
      VOEDING,
    ],
  },
  'Het neuron': {
    intro: {
      what: 'Je bouwt een neuron: het bouwsteentje van AI. Het heeft drie ingangen en zegt ja als er minstens twee aan staan. Zo\'n schakeling heet ook een meerderheidspoort.',
      happens: 'Zet je één schakelaar aan, dan blijft het lampje uit. Zet je er een tweede bij, dan gaat het aan. Met drie aan blijft het branden.',
      plan: ['Twee blokjes en hun stroom.', 'Drie schakeldraadjes als ingangen.', 'Elke ingang naar twee EN-poortjes.', 'De antwoorden naar de OF-poortjes.', 'Het lampje, de losse pootjes en de voeding.'],
      learn: 'Hoe een neuron ingangen telt en ja zegt vanaf een drempel.',
    },
    steps: [
      ['In de 74HC08 zitten vier EN-poortjes (AND), in de 74HC32 vier OF-poortjes (OR). Samen rekenen ze uit of er genoeg ingangen aan staan.', 'Zonder blokjes is er niemand die telt.'],
      ['Elk blokje krijgt plus op pootje 14 en min op pootje 7, net als in Het geheime slot.', 'Zonder stroom doen de blokjes niets en blijft het lampje uit.'],
      ['De schakeldraadjes zijn de ingangen van je neuron. In plus is de ingang 1, in min is hij 0.', 'Zonder ingangen heeft het neuron niets om te tellen.'],
      ['Er zijn drie paren mogelijk: A en B, B en C, A en C. Elk EN-poortje kijkt naar één paar. Daarom gaat elke ingang naar twee poortjes.', 'Mist er een draadje, dan telt één paar niet mee en zegt het neuron soms ten onrechte nee.'],
      ['Het eerste OF-poortje zegt ja als paar AB of paar BC compleet is. Het tweede voegt paar AC toe. Is één paar compleet, dan zijn er minstens twee ingangen aan.', 'Zonder de OF-poortjes zie je maar één paar, niet alle drie.'],
      ['Het lampje laat het antwoord van het neuron zien. De stroomrem beschermt het lampje en het blokje.', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      ['Ongebruikte ingangen van een blokje mogen niet loshangen, anders gaan ze zomaar aan en uit. Je zet ze vast op plus.', 'Losse ingangen kunnen het blokje warm maken en rare dingen laten doen.'],
      VOEDING,
    ],
  },
  'Het lekkende emmertje': {
    intro: {
      what: 'Je bouwt één bit van het werkgeheugen van een laptop: een emmertje (condensator) dat een 1 vasthoudt, met een stroomdeurtje ervoor. Anders dan je geheugenvakje lekt dit emmertje langzaam leeg.',
      happens: 'Je drukt op Ververs en het lampje gaat aan. Laat je los, dan brandt het nog even na en dooft het langzaam. Druk je op tijd opnieuw, dan blijft het branden.',
      plan: ['Het stroomdeurtje en zijn weg naar min.', 'Het lampje met zijn stroomrem.', 'De knop Ververs, die het emmertje vult.', 'Het emmertje met een kleine stroomrem ervoor.', 'Het lek: een grote stroomrem naar het stroomdeurtje. Dan de voeding.'],
      learn: 'Waarom het werkgeheugen van een pc steeds ververst moet worden.',
    },
    steps: [
      ['Het stroomdeurtje (transistor) zet het lampje aan zolang er stroom uit het emmertje komt. Het draadje verbindt zijn onderste poot met min.', 'Zonder deurtje kan het emmertje het lampje niet laten branden: het geeft veel te weinig stroom.'],
      ['Het lampje (LED) met zijn stroomrem (weerstand), net als in het nachtlampje. Het laat zien of je bit nog een 1 is.', 'Zonder stroomrem gaat het lampje stuk zodra het deurtje opengaat.'],
      ['De knop (schakelaar) Ververs verbindt plus met het emmertje. In echt geheugen doet een versterker dit, vijftien keer per seconde.', 'Zonder knop kun je het emmertje niet vullen en blijft het lampje uit.'],
      ['De kleine stroomrem laat het emmertje in een fractie van een seconde vollopen, zonder dat er een vonkje in de knop springt. Het emmertje (condensator) bewaart de lading: dat is je 1.', 'Zonder emmertje gaat het lampje uit zodra je de knop loslaat. Er wordt dan niets bewaard.'],
      ['Deze grote stroomrem is het lek. Door hem loopt de lading langzaam het stroomdeurtje in en houdt het nog even open.', 'Zonder deze stroomrem komt er geen stroompje bij het deurtje en blijft het lampje altijd uit.'],
      VOEDING,
    ],
  },
  'Het alarm': {
    intro: {
      what: 'Je maakt een inbraakalarm met twee contacten: één op de deur en één op het raam. Het is je eerste schakeling die een vraag beantwoordt: is alles dicht? Zo\'n schakeling heet een poort, en een computer rekent ermee.',
      happens: 'Houd je beide knoppen ingedrukt, dan is alles dicht en blijft het lampje uit. Laat je er één los, dan gaat het lampje aan: alarm.',
      plan: ['Twee stroomdeurtjes achter elkaar.', 'Het lampje ernaast, met zijn stroomrem.', 'Twee knoppen die elk één deurtje bedienen.', 'De voeding als laatste, op de rijen rechts.'],
      learn: 'Met twee stroomdeurtjes maak je een schakeling die een vraag met ja of nee beantwoordt.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors) achter elkaar. De stroom komt er alleen langs als ze allebei openstaan.', 'Met maar één deurtje let het alarm op één contact. De deur of het raam doet dan niet meer mee.'],
      ['Het gele draadje zet de twee deurtjes achter elkaar. Het andere draadje verbindt het onderste deurtje met min.', 'Zonder deze draadjes is er geen weg langs de deurtjes naar min. Het lampje blijft dan altijd aan.'],
      ['Deze stroomrem (weerstand) levert de stroom voor het lampje en beschermt het ook.', 'Zonder deze stroomrem krijgt het lampje geen stroom. Zet je er een draadje voor in de plaats, dan maak je kortsluiting zodra beide deurtjes openstaan.'],
      ['Het lampje (LED) zit naast de deurtjes. Staan die dicht, dan moet de stroom door het lampje. Staan ze open, dan slaat de stroom het lampje over.', 'Zonder lampje heb je geen alarm dat je kunt zien.'],
      ['Elke knop (schakelaar) is een contact: ingedrukt betekent dicht. De draadjes brengen stroom naar de knoppen.', 'Zonder knoppen krijgen de deurtjes nooit een stuurstroompje. Het alarm gaat dan altijd af.'],
      ['Elke knop stuurt via een grote stroomrem (weerstand) één deurtje aan: de deur het bovenste, het raam het onderste.', 'Zonder deze stroomremmen krijgen de deurtjes te veel stuurstroom en gaan ze stuk.'],
      ['De voeding gaat er als laatste op, dit keer op de rijen rechts, omdat de hele schakeling aan die kant zit.', VOEDING[1]],
    ],
  },
  'Het geheime slot': {
    intro: {
      what: 'Je maakt een slot met twee knoppen, zoals een kluis waar twee mensen tegelijk hun sleutel moeten omdraaien. Dit keer bouw je de poort niet zelf: hij zit kant-en-klaar in een zwart blokje.',
      happens: 'Met één knop gebeurt er niets. Pas als beide knoppen tegelijk zijn ingedrukt, gaat het groene lampje aan: het slot is open.',
      plan: ['Het blokje plaatsen en stroom geven.', 'Twee knoppen, elk met een stroomrem die ze in rust op nee houdt.', 'De knoppen verbinden met het blokje.', 'Het lampje op de uitgang, en de voeding als laatste.'],
      learn: 'Een chip is een blokje vol poortwachters. Deze zegt alleen ja als beide ingangen ja zeggen.',
    },
    steps: [
      ['In dit blokje (chip) zitten vier poortwachters, kant-en-klaar. De inkeping laat zien waar pootje 1 zit.', 'Zet je het blokje andersom, dan komen plus en min op de verkeerde pootjes. Het wordt heet en kan stukgaan.'],
      BLOKJE_STROOM,
      ['De twee knoppen (schakelaars) zijn de twee sleutels. Ingedrukt geven ze plus door: dat betekent ja.', 'Zonder knoppen kan niemand het slot bedienen.'],
      ['Deze stroomremmen (weerstanden) houden een knop die los is rustig op min: een duidelijk nee.', 'Zonder deze stroomremmen hangt een losse knop nergens aan vast. Het blokje ziet dan soms ja en soms nee, en het lampje doet vreemd.'],
      ['Deze draadjes brengen het antwoord van elke knop naar een ingang van de eerste poortwachter: pootje 1 en pootje 2.', 'Zonder deze draadjes hoort de poortwachter niets van de knoppen.'],
      ['Op pootje 3 geeft de poortwachter zijn antwoord. Het lampje (LED) laat dat zien. De stroomrem (weerstand) beschermt het lampje en het blokje.', 'Zonder stroomrem vraagt het lampje meer stroom dan het blokje mag leveren.'],
      LOS,
      VOEDING,
    ],
  },
  'De traplamp': {
    intro: {
      what: 'Je maakt de schakeling van een traplicht: één lamp die je op twee plekken kunt bedienen. Het idee erachter gebruikt een computer bij optellen, dus je komt het snel weer tegen.',
      happens: 'Zet je één schakelaar om, dan verandert de lamp altijd: aan wordt uit, uit wordt aan. Het maakt niet uit welke van de twee je pakt.',
      plan: ['Het blokje plaatsen en stroom geven.', 'Twee draadjes die elk een schakelaar zijn.', 'De lamp op de uitgang.', 'De voeding als laatste.'],
      learn: 'Deze poortwachter zegt ja als de twee ingangen verschillend zijn.',
    },
    steps: [
      ['In dit blokje (chip) zitten vier poortwachters die kijken of twee ingangen van elkaar verschillen.', 'Met het blokje uit de vorige les brandt de lamp alleen als beide schakelaars aan staan. Dan kun je hem boven niet meer uitzetten.'],
      BLOKJE_STROOM,
      ['Elk draadje is een schakelaar met twee standen: in de min-rij is uit, in de plus-rij is aan.', 'Een draadje dat loshangt geeft geen duidelijk ja of nee. De lamp gaat dan willekeurig aan en uit.'],
      ['De lamp (LED) op de uitgang, met een stroomrem (weerstand) die lamp en blokje beschermt.', 'Zonder stroomrem vraagt de lamp meer stroom dan het blokje mag leveren.'],
      LOS,
      VOEDING,
    ],
  },
  'Geheimtaal van lampjes': {
    intro: {
      what: 'Je leert de geheimtaal waarin een computer getallen opschrijft. Je hebt er alleen lampjes voor nodig die aan of uit kunnen, en die heb je al gebouwd.',
      happens: 'Je zet lampjes aan en uit op het scherm en ziet welk getal ze samen maken.',
      plan: ['Ontdek wat elk lampje waard is.', 'Maak de getallen uit de opdrachten.', 'Lees daarna zelf een getal af.'],
      learn: 'Met genoeg lampjes kun je elk getal maken.',
    },
    steps: [],
  },
  'Optellen met lampjes': {
    intro: {
      what: 'Je maakt een schakeling die kan rekenen. Hij telt twee bits bij elkaar op en laat de uitkomst zien in lampjes. Dit is het kleinste stukje van elke rekenmachine en elke computer.',
      happens: 'Je zet A en B op 0 of 1. Bij 1 + 0 brandt het lampje van 1. Bij 1 + 1 gaat dat uit en brandt het lampje van 2.',
      plan: ['Twee blokjes plaatsen en stroom geven.', 'Twee draadjes voor A en B.', 'A en B doorgeven aan het tweede blokje.', 'Twee lampjes voor de uitkomst, en dan de voeding.'],
      learn: 'Optellen is niets anders dan twee poortwachters die samenwerken.',
    },
    steps: [
      ['Je hebt twee soorten poortwachters nodig. Het bovenste blokje (chip 74HC86) kijkt of A en B verschillen, het onderste (74HC08) of ze allebei 1 zijn.', 'Met maar één blokje heb je alleen het lampje van 1, of alleen het lampje van 2. Optellen lukt dan niet.'],
      ['Allebei de blokjes krijgen hun eigen plus en min.', 'Een blokje zonder stroom geeft geen antwoord, en zijn lampje blijft uit.'],
      ['De twee draadjes zijn de getallen die je optelt: elk 0 of 1.', 'Een draadje dat loshangt geeft een willekeurige uitkomst.'],
      ['Beide blokjes moeten dezelfde A en B zien. Deze draadjes geven ze door aan het onderste blokje.', 'Zonder deze draadjes weet het onderste blokje niet wat A en B zijn, en klopt het lampje van 2 niet.'],
      ['Dit lampje (LED) laat het antwoord van het bovenste blokje zien. Het is één waard.', 'Zonder dit lampje zie je de uitkomst 1 niet.'],
      ['Dit lampje laat het antwoord van het onderste blokje zien. Het is twee waard, en brandt als de som niet meer in het eerste lampje past.', 'Zonder dit lampje lijkt 1 + 1 nul te zijn.'],
      LOS,
      VOEDING,
    ],
  },
  'De rekenmachine': {
    intro: {
      what: 'Je maakt een echte rekenmachine: twee getallen erin, de som eruit. Alles wat je tot nu toe leerde komt samen: lampjes, blokjes en tellen met 0 en 1.',
      happens: 'Je stelt twee getallen in, elk tot 15. De lampjes laten de uitkomst zien: tel de waarden van de brandende lampjes bij elkaar op.',
      plan: ['Het blokje plaatsen en stroom geven.', 'Acht draadjes voor de twee getallen.', 'Vijf lampjes voor de uitkomst.', 'De voeding als laatste.'],
      learn: 'Een rekenmachine is een rij optellers die elkaar doorgeven wat ze onthouden.',
    },
    steps: [
      ['In dit blokje (chip) zitten vier optellers naast elkaar. Wat je in de vorige les met twee blokjes bouwde, zit hier vier keer in.', 'Zonder dit blokje zou je acht losse blokjes en tientallen draadjes nodig hebben.'],
      ['Het blokje krijgt stroom aan beide kanten. Het draadje op a14 zegt: er valt vooraf niets te onthouden.', 'Zonder het draadje op a14 telt de rekenmachine er soms zomaar 1 bij op.'],
      ['Vier draadjes vormen samen getal A. Elk draadje heeft een eigen waarde: 1, 2, 4 en 8.', 'Een draadje dat loshangt maakt van A een willekeurig getal.'],
      ['Vier draadjes vormen samen getal B, met dezelfde waarden.', 'Een draadje dat loshangt maakt van B een willekeurig getal.'],
      ['De lampjes (LED\'s) van 1 en 2 laten de laagste twee plaatsen van de uitkomst zien. Elke uitgang krijgt een eigen stroomrem (weerstand).', 'Zonder deze lampjes mis je de 1 en de 2 in de uitkomst.'],
      ['De lampjes van 4, 8 en 16. Het rode lampje van 16 gaat aan als de uitkomst niet meer in vier lampjes past.', 'Zonder het lampje van 16 lijkt 8 + 8 nul te zijn.'],
      VOEDING,
    ],
  },
  'Het lampje dat onthoudt': {
    intro: {
      what: 'Je maakt het kleinste geheugen dat er bestaat. Tot nu toe vergat elke schakeling alles zodra je losliet. Een computer moet getallen kunnen bewaren, en dat begint hier.',
      happens: 'Je drukt kort op AAN: het lampje gaat aan en blijft aan, ook als je loslaat. Pas na een druk op UIT gaat het uit.',
      plan: ['Het blokje plaatsen en stroom geven.', 'Twee knoppen die in rust op plus staan.', 'De knoppen verbinden met het blokje.', 'Twee kruisdraadjes: daar zit het geheugen. Dan het lampje en de voeding.'],
      learn: 'Geheugen ontstaat als twee poortwachters naar elkaars antwoord luisteren.',
    },
    steps: [
      ['In dit blokje (chip) zitten vier poortwachters. Twee ervan laat je straks naar elkaar luisteren.', 'Zonder blokje zou je het geheugen van losse stroomdeurtjes moeten bouwen. Dat kan, maar het zijn er vier.'],
      BLOKJE_STROOM,
      ['De knoppen (schakelaars) AAN en UIT. Bij deze schakeling trekt een ingedrukte knop zijn ingang naar min.', 'Zonder knoppen kun je het geheugen niet zetten of wissen.'],
      ['Deze stroomremmen (weerstanden) houden de ingangen op plus zolang je niet drukt. Dat is hier de ruststand.', 'Zonder deze stroomremmen hangen de ingangen nergens aan vast en verandert het lampje vanzelf.'],
      ['Deze draadjes brengen AAN naar de eerste poortwachter en UIT naar de tweede.', 'Zonder deze draadjes hoort het blokje niets van de knoppen.'],
      ['Dit is het geheim van geheugen. Het antwoord van de ene poortwachter gaat naar de ingang van de andere, en andersom. Zo houden ze elkaar vast.', 'Zonder deze kruisdraadjes luisteren de poortwachters niet naar elkaar. Het lampje onthoudt dan niets en doet onvoorspelbaar.'],
      ['Het lampje (LED) laat zien wat het geheugen onthoudt. De stroomrem (weerstand) beschermt lampje en blokje.', 'Zonder lampje onthoudt het geheugen nog steeds, maar zie je het niet.'],
      LOS,
      VOEDING,
    ],
  },
  'De tikker': {
    intro: {
      what: 'Je maakt een tikker: een schakeling die zelf de maat slaat. Een computer doet alles stap voor stap, en de tikker zegt wanneer de volgende stap begint.',
      happens: 'Zodra de voeding erop zit, gaat het lampje vanzelf aan en uit, ongeveer elke anderhalve seconde. Je hoeft niets aan te raken.',
      plan: ['Het blokje plaatsen en stroom geven.', 'Twee stroomremmen die het tempo bepalen.', 'Het emmertje dat vol- en leegloopt.', 'Het lampje op de uitgang, en de voeding als laatste.'],
      learn: 'Tijd maak je met een emmertje dat volloopt en weer leegloopt.',
    },
    steps: [
      ['Dit blokje (chip) is een kant-en-klare tikker. Het bewaakt hoe vol het emmertje is en zet zijn uitgang aan en uit.', 'Zonder dit blokje zou je de tikker van losse stroomdeurtjes moeten bouwen.'],
      ['Plus op pootje 8, min op pootje 1. Het draadje op a13 zet de pauzeknop van het blokje uit.', 'Zonder het draadje op a13 kan het blokje zomaar stilvallen.'],
      ['Langs deze stroomrem (weerstand) loopt het emmertje vol.', 'Zonder deze stroomrem komt er geen stroom bij het emmertje. Het tikken begint dan nooit en het lampje blijft branden.'],
      ['Deze grotere stroomrem (weerstand) bepaalt het tempo: hoe groter, hoe langzamer het emmertje vol- en leegloopt.', 'Zonder deze stroomrem zit het emmertje nergens aan vast. Het loopt nooit vol en het lampje blijft gewoon branden.'],
      ['Via dit draadje voelt het blokje hoe vol het emmertje is.', 'Zonder dit draadje zit het emmertje los van de rest. Het lampje blijft dan gewoon branden.'],
      ['Het emmertje (condensator) slaat stroom op. Vollopen en leeglopen kost tijd, en die tijd is de tik.', 'Zonder emmertje is er niets dat tijd kost. Het lampje knippert dan zo snel dat het lijkt alsof het zwak blijft branden.'],
      ['Het lampje (LED) op de uitgang laat elke tik zien. De stroomrem (weerstand) beschermt lampje en blokje.', 'Zonder lampje tikt het blokje gewoon door, maar zie je het niet.'],
      ['De voeding gaat er als laatste op. Deze tikker werkt het best op 5 volt; drie batterijen zitten precies op de ondergrens.', VOEDING[1]],
    ],
  },
  'Het geheugenvakje': {
    intro: {
      what: 'Je maakt een vakje dat één bit bewaart, en dat alleen kijkt als jij het zegt. Zo werkt het geheugen van elke computer: rijen vakjes die op het juiste moment iets vastleggen.',
      happens: 'Je kiest 0 of 1 en drukt op BEWAAR: het lampje neemt je keuze over. Verander je daarna je keuze, dan blijft het lampje staan tot je weer op BEWAAR drukt.',
      plan: ['Het blokje plaatsen en stroom geven.', 'Twee pootjes vastzetten die je nu niet gebruikt.', 'Een draadje voor je keuze en een knop voor BEWAAR.', 'Het lampje op de uitgang, en de voeding als laatste.'],
      learn: 'Een geheugenvakje legt vast wat het ziet op het moment van het seintje.',
    },
    steps: [
      ['In dit blokje (chip) zitten twee geheugenvakjes. Je gebruikt er één.', 'Zonder dit blokje zou je het vakje uit zes poortwachters moeten bouwen.'],
      BLOKJE_STROOM,
      ['Het vakje heeft een pootje om te wissen en een om te zetten. Die gebruik je nu niet, dus zet je ze vast op plus: de ruststand.', 'Zonder deze draadjes wordt het vakje steeds gewist of gezet, wat je ook kiest.'],
      ['Dit draadje is je keuze: wat je wilt bewaren.', 'Een draadje dat loshangt geeft een willekeurige keuze.'],
      ['De knop (schakelaar) BEWAAR geeft het vakje het seintje om te kijken. De stroomrem (weerstand) houdt de knop in rust op min.', 'Zonder de stroomrem krijgt het vakje ook seintjes als je niet drukt, en bewaart het op willekeurige momenten.'],
      ['Het lampje (LED) laat zien wat er in het vakje zit. De stroomrem (weerstand) beschermt lampje en blokje.', 'Zonder lampje bewaart het vakje nog steeds, maar zie je het niet.'],
      LOS_VAKJE,
      VOEDING,
    ],
  },
  'Het getal dat blijft staan': {
    intro: {
      what: 'Je maakt een geheugen voor een heel getal. Eén vakje onthield één bit; vier vakjes naast elkaar onthouden een getal van 0 tot 15. In een computer heet dat een register, en hij heeft ze nodig om tussenuitkomsten te bewaren.',
      happens: 'Je stelt met vier draadjes een getal in en drukt op BEWAAR. De lampjes nemen het getal over. Verander je daarna de draadjes, dan blijven de lampjes staan tot je weer drukt.',
      plan: ['Twee blokjes plaatsen en stroom geven.', 'De pootjes vastzetten die rustig moeten blijven.', 'Vier draadjes voor het getal en één knop voor BEWAAR.', 'Het seintje naar alle vier de vakjes brengen.', 'Vier lampjes, en de voeding als laatste.'],
      learn: 'Een rij vakjes met één gedeeld seintje bewaart een heel getal.',
    },
    steps: [
      ['In elk blokje (chip) zitten twee geheugenvakjes. Met twee blokjes heb je er vier: genoeg voor een getal tot 15.', 'Met één blokje bewaar je maar twee bits: een getal tot 3.'],
      ['Allebei de blokjes krijgen eigen plus en min, ook aan de rechterkant van het bord.', 'Een blokje zonder stroom bewaart niets, en zijn lampjes blijven uit.'],
      ['Elk vakje heeft een pootje om te wissen en een om te zetten. Die gebruik je nu niet, dus zet je ze vast op plus: de ruststand.', 'Zonder deze draadjes worden de vakjes op willekeurige momenten gewist of gezet.'],
      ['Deze vier draadjes zijn samen het getal dat je wilt bewaren. Elk draadje gaat naar zijn eigen vakje.', 'Een draadje dat loshangt maakt van je getal een willekeurig getal.'],
      ['De knop (schakelaar) BEWAAR geeft het seintje om te kijken. De stroomrem (weerstand) houdt het seintje in rust op min.', 'Zonder de stroomrem krijgen de vakjes ook seintjes als je niet drukt, en bewaren ze op willekeurige momenten.'],
      ['Alle vier de vakjes moeten hetzelfde seintje krijgen, zodat ze op precies hetzelfde moment kijken.', 'Een vakje dat het seintje mist, bewaart nooit iets nieuws. Dan klopt je getal niet meer.'],
      ['De lampjes (LED\'s) van 1 en 4 laten zien wat er in het eerste en het derde vakje zit. Elke uitgang krijgt een eigen stroomrem (weerstand).', 'Zonder deze lampjes onthoudt het register nog steeds, maar zie je de 1 en de 4 niet.'],
      ['De lampjes van 2 en 8 laten het tweede en het vierde vakje zien.', 'Zonder deze lampjes mis je de 2 en de 8 in het getal.'],
      VOEDING,
    ],
  },
  'Plus en min': {
    intro: {
      what: 'Je breidt je rekenmachine uit: hij kan nu ook aftrekken. Daar is geen tweede rekenblokje voor nodig. Een computer trekt af door slim op te tellen, en dat ga jij nu ook doen.',
      happens: 'Je stelt A en B in en kiest met één draadje: optellen of aftrekken. Bij 7 en 5 laten de lampjes 12 zien als je optelt, en 2 als je aftrekt.',
      plan: ['Twee blokjes plaatsen en stroom geven.', 'Getal A naar de opteller, getal B naar het bovenste blokje.', 'Het draadje Aftrekken naar alle vier de poortwachters.', 'De antwoorden doorgeven aan de opteller.', 'Vier lampjes voor de uitkomst, en dan de voeding.'],
      learn: 'Aftrekken is optellen met omgekeerde bits en 1 erbij.',
    },
    steps: [
      ['Het onderste blokje (chip 74HC283) is de opteller uit het hoofdstuk Rekenmachine. Het bovenste (74HC86) kan elk bit van B omkeren.', 'Zonder het bovenste blokje kan je rekenmachine alleen optellen.'],
      ['Allebei de blokjes krijgen eigen plus en min, ook aan de rechterkant van het bord.', 'Een blokje zonder stroom geeft geen antwoord.'],
      ['Getal A hoeft niet veranderd te worden. Het gaat rechtstreeks naar de opteller.', 'Een draadje dat loshangt maakt van A een willekeurig getal.'],
      ['Getal B gaat niet rechtstreeks naar de opteller, maar eerst langs de poortwachters. Die kunnen het omkeren.', 'Een draadje dat loshangt maakt van B een willekeurig getal.'],
      ['Staat Aftrekken op 0, dan geeft elke poortwachter het bit van B gewoon door. Staat het op 1, dan keert hij het om.', 'Mist een poortwachter dit draadje, dan wordt zijn bit van B nooit omgekeerd en klopt aftrekken niet.'],
      ['Deze draadjes brengen B, gewoon of omgekeerd, naar de opteller.', 'Zonder deze draadjes weet de opteller niet wat B is.'],
      ['Alleen omkeren is niet genoeg: je komt dan steeds 1 te laag uit. Dit draadje laat de opteller er 1 bij tellen zodra je aftrekt.', 'Zonder dit draadje geeft 7 − 5 als uitkomst 1 in plaats van 2.'],
      ['De lampjes (LED\'s) van 1 en 2, elk met een eigen stroomrem (weerstand). Het lampje van 2 staat over de gleuf, omdat daar nog plaats is.', 'Zonder deze lampjes mis je de 1 en de 2 in de uitkomst.'],
      ['De lampjes van 4 en 8 laten de hoogste twee plaatsen van de uitkomst zien.', 'Zonder deze lampjes mis je de 4 en de 8 in de uitkomst.'],
      VOEDING,
    ],
  },
  'Cijfers op een schermpje': {
    intro: {
      what: 'Je maakt een schermpje dat een getal als echt cijfer laat zien, zoals op een wekker of een rekenmachine. Tot nu toe moest je de waarden van lampjes bij elkaar optellen. Nu doet een blokje dat voor je.',
      happens: 'Je stelt met vier draadjes een getal in. Het schermpje laat meteen het cijfer zien. Bij getallen boven de 9 blijft het leeg.',
      plan: ['Het vertaalblokje plaatsen en stroom geven.', 'De pootjes vastzetten die rustig moeten blijven.', 'Vier draadjes voor het getal.', 'Het schermpje met zijn stroomrem.', 'Zeven draadjes: één voor elk streepje. Dan de voeding.'],
      learn: 'Een blokje kan een getal vertalen naar de streepjes van een cijfer.',
    },
    steps: [
      ['In dit blokje (chip 74HC4511) zit een vertaler. Hij weet voor elk cijfer welke streepjes aan moeten.', 'Zonder dit blokje zou je zelf voor elk streepje een schakeling van poortwachters moeten bouwen.'],
      ['Een blokje heeft eigen stroom nodig: plus rechtsboven, min linksonder.', 'Zonder stroom geeft het blokje geen antwoord en blijft het schermpje donker.'],
      ['Het blokje heeft drie extra pootjes: alles aan, alles uit en vasthouden. Zo vastgezet doen ze niets.', 'Een pootje dat loshangt kan het schermpje zomaar helemaal aan, helemaal uit of vast laten staan.'],
      ['Deze vier draadjes zijn samen het getal dat je wilt laten zien.', 'Een draadje dat loshangt maakt van het getal een willekeurig getal.'],
      ['Het cijferschermpje (7-segmentdisplay) heeft zeven streepjes en een puntje. Elk streepje is een lampje met een eigen pootje.', 'Zit het schermpje andersom, dan gaan de verkeerde streepjes aan.'],
      ['Alle streepjes delen één min-pootje in het midden. Daar zit de stroomrem (weerstand), zodat geen streepje te veel stroom krijgt.', 'Zonder stroomrem vragen de streepjes te veel stroom en kunnen het schermpje of het blokje stukgaan.'],
      ['Deze draadjes brengen het antwoord van het blokje naar de streepjes a, b, f en g.', 'Mist er een, dan blijft dat streepje altijd uit en lijkt een 8 op een 0 of een 9.'],
      ['En deze brengen het antwoord naar de streepjes c, d en e, aan de andere kant van de gleuf.', 'Mist er een, dan krijg je halve cijfers.'],
      VOEDING,
    ],
  },
  'De teller': {
    intro: {
      what: 'Je maakt een teller die vanzelf telt. Een computer gebruikt zo\'n teller om bij te houden bij welke stap van zijn programma hij is.',
      happens: 'Het gele lampje knippert. Bij elke tik telt de teller één op, en de vier groene lampjes laten het getal zien: 1, 2, 3 tot 15, en dan weer 0.',
      plan: ['Twee blokjes plaatsen en stroom geven.', 'De tikker bouwen, met het gele lampje.', 'De tik naar de teller brengen.', 'De pootjes van de teller vastzetten.', 'Vier lampjes voor het getal, en de voeding als laatste.'],
      learn: 'Een teller is een geheugen dat bij elke tik zelf één verder gaat.',
    },
    steps: [
      ['Het kleine blokje (NE555) is de tikker uit hoofdstuk Geheugen. Het grote (74HC161) is de teller.', 'Zonder tikker telt de teller niet, want er komt geen tik.'],
      ['Allebei de blokjes krijgen eigen plus en min. Het draadje onderaan brengt plus naar rechts.', 'Een blokje zonder stroom doet niets.'],
      ['Dit is dezelfde tikker als in de les De tikker, alleen op een andere plek op het bord.', 'Mist er een stroomrem of draadje, dan tikt de tikker niet en blijft de teller staan.'],
      ['Via dit draadje voelt het blokje hoe vol het emmertje (condensator) is. Vol- en leeglopen kost tijd, en die tijd is de tik.', 'Zonder emmertje of draadje tikt de tikker niet.'],
      ['Het gele lampje (LED) laat elke tik zien, zodat je kunt meekijken.', 'Zonder dit lampje telt de teller nog steeds, maar zie je de tik niet.'],
      ['Dit draadje brengt de tik naar de klok-ingang van de teller.', 'Zonder dit draadje hoort de teller de tik niet en blijft hij op 0.'],
      ['De teller heeft pootjes om te wissen, te laden en te tellen. Zo vastgezet telt hij gewoon door.', 'Staat het wis-pootje op min, dan blijft hij op 0. Staan de tel-pootjes op min, dan telt hij niet.'],
      ['De uitgangen van de teller zitten rechts. Deze draadjes brengen ze naar links, waar plaats is voor de lampjes.', 'Zonder deze draadjes zie je het getal niet.'],
      ['De lampjes (LED\'s) van 1, 2, 4 en 8 laten het getal zien. Elk krijgt een eigen stroomrem (weerstand).', 'Zonder stroomrem vraagt een lampje te veel stroom van het blokje.'],
      VOEDING,
    ],
  },
  'De computer op je scherm': {
    intro: {
      what: 'Je schrijft je eerste programma: een lijstje opdrachten voor een kleine computer. De computer bestaat uit onderdelen die je al hebt gebouwd: de tikker, de teller, het rekenblok en het register.',
      happens: 'Je kiest per stap een opdracht, zoals tel 3 op of ga terug naar stap 1. Bij Start loopt de computer de stappen af en zie je het getal veranderen.',
      plan: ['Bekijk de computer en zijn onderdelen.', 'Probeer een voorbeeldprogramma.', 'Schrijf zelf een programma en los de opdrachten op.'],
      learn: 'Een programma is een lijst opdrachten, en dezelfde computer doet iets anders als je het programma verandert.',
    },
    steps: [],
  },
  'Rekenen tot 255': {
    intro: {
      what: 'Je bouwt het rekenhart van een grote rekenmachine. Het is twee keer Plus en min onder elkaar, met één draadje ertussen. Samen rekenen ze met getallen tot 255 in plaats van tot 15.',
      happens: 'Je stelt A en B in met elk acht draadjes en kiest optellen of aftrekken. Bij 100 + 55 laten de lampjes 155 zien, bij 100 − 55 laten ze 45 zien. Bij 15 + 1 zie je de één naar het tweede blokje reizen.',
      plan: ['Vier blokjes op een lang bord, en stroom voor het hele bord.', 'Acht draadjes voor A en acht voor B.', 'Het draadje Aftrekken naar alle acht de poortwachters.', 'De antwoorden naar de optellers, en het draadje waarover de één doorreist.', 'Negen lampjes voor de uitkomst, en dan de voeding.'],
      learn: 'Twee optellers achter elkaar rekenen met twee keer zoveel bits, doordat de één van de eerste naar de tweede reist.',
    },
    steps: [
      ['Bovenaan zitten een blokje met poortwachters (chip 74HC86) en een opteller (74HC283), net als bij Plus en min. Lager op het bord zitten er nog eens twee voor de grote getallen.', 'Met maar twee blokjes reken je weer tot 15.'],
      ['Op een lang bord zijn de plus- en min-rijen soms halverwege onderbroken. Deze draadjes zorgen dat elke helft aan beide kanten stroom krijgt.', 'Zonder deze draadjes krijgen de blokjes lager op het bord misschien geen stroom.'],
      ['Elk blokje krijgt eigen plus rechtsboven en eigen min linksonder.', 'Een blokje zonder stroom geeft geen antwoord.'],
      ['Deze vier draadjes zijn het kleine stuk van A: 1, 2, 4 en 8. Ze gaan naar de eerste opteller.', 'Een draadje dat loshangt maakt van A een willekeurig getal.'],
      ['Deze vier zijn het grote stuk van A: 16, 32, 64 en 128. Ze gaan naar de tweede opteller.', 'Zonder deze draadjes kun je A niet groter maken dan 15.'],
      ['Het kleine stuk van B gaat naar de poortwachters bovenaan. Die kunnen het omkeren voor aftrekken.', 'Een draadje dat loshangt maakt van B een willekeurig getal.'],
      ['Het grote stuk van B gaat naar de poortwachters lager op het bord.', 'Zonder deze draadjes kun je B niet groter maken dan 15.'],
      ['Staat Aftrekken op 0, dan geven de poortwachters B gewoon door. Staat het op 1, dan keren ze elk bit om.', 'Mist een poortwachter dit draadje, dan wordt zijn bit van B nooit omgekeerd en klopt aftrekken niet.'],
      ['Ook het grote stuk van B moet omgekeerd worden als je aftrekt. Het lange draadje brengt het seintje daarheen.', 'Zonder dit draadje klopt aftrekken alleen bij kleine getallen.'],
      ['Deze draadjes brengen het kleine stuk van B, gewoon of omgekeerd, naar de eerste opteller.', 'Zonder deze draadjes weet de eerste opteller niet wat B is.'],
      ['En deze brengen het grote stuk van B naar de tweede opteller.', 'Zonder deze draadjes weet de tweede opteller niet wat B is.'],
      ['Omkeren alleen is niet genoeg: je komt dan 1 te laag uit. Dit draadje laat de eerste opteller er 1 bij tellen zodra je aftrekt.', 'Zonder dit draadje geeft 100 − 55 als uitkomst 44 in plaats van 45.'],
      ['Past de uitkomst niet in de eerste opteller, dan geeft hij een één door, net als bij optellen onder elkaar. Dit draadje brengt die één naar de tweede opteller.', 'Zonder dit draadje raakt de één kwijt en rekenen de twee optellers los van elkaar.'],
      ['De lampjes (LED\'s) van 1 en 2, elk met een eigen stroomrem (weerstand). Het lampje van 2 staat over de gleuf, omdat daar plaats is.', 'Zonder deze lampjes mis je de 1 en de 2 in de uitkomst.'],
      ['De lampjes van 4 en 8 maken het kleine stuk van de uitkomst af.', 'Zonder deze lampjes mis je de 4 en de 8 in de uitkomst.'],
      ['De lampjes van 16 en 32 komen van de tweede opteller. Ze staan precies zo als de lampjes van 1 en 2, alleen dertig rijen lager.', 'Zonder deze lampjes mis je de 16 en de 32 in de uitkomst.'],
      ['De lampjes van 64 en 128 maken de uitkomst af: acht lampjes, samen tot 255.', 'Zonder deze lampjes mis je de 64 en de 128 in de uitkomst.'],
      ['Het rode lampje laat zien wat er niet meer in acht lampjes past. Bij aftrekken laat het zien of B in A past.', 'Zonder dit lampje zie je niet dat 200 + 100 te groot is: de groene lampjes laten dan 44 zien.'],
      VOEDING,
    ],
  },
  'De omkeerder': {
    intro: {
      what: 'Je bouwt het kleinste stukje van een chip: een omkeerder. Hij maakt van ja nee, en van nee ja. In bijna elk blokje zitten er veel van.',
      happens: 'Het lampje brandt als je niets doet. Druk je op de knop, dan gaat het uit.',
      plan: ['Het stroomdeurtje en zijn weg naar min.', 'Het lampje naast het deurtje, met een stroomrem.', 'De knop die het deurtje straks bedient.', 'Een grote stroomrem naar de stuurpoot, en de voeding.'],
      learn: 'Met één stroomdeurtje maak je een schakeling die het omgekeerde doet van de knop.',
    },
    steps: [
      ['Het stroomdeurtje (transistor) is de schakelaar die het lampje straks uitzet.', 'Zonder deurtje kan de knop het lampje niet uitzetten.'],
      ['Het lampje (LED) zit naast het deurtje, niet erachter. Staat het deurtje dicht, dan gaat de stroom door het lampje.', 'Zonder de stroomrem (weerstand) krijgt het lampje te veel stroom zodra het brandt.'],
      ['De knop (schakelaar) geeft straks een klein stroompje naar het deurtje.', 'Zonder knop blijft het deurtje dicht en brandt het lampje altijd.'],
      ['Deze grote stroomrem (weerstand) maakt van de stroom uit de knop een klein stuurstroompje.', 'Zonder deze stroomrem krijgt de stuurpoot te veel stroom en gaat het deurtje stuk.'],
      VOEDING,
    ],
  },
  'Het rustlampje': {
    intro: {
      what: 'Je maakt een lampje dat alleen brandt als niemand iets doet, zoals een lampje dat zegt: alles rustig. Het is een poort die je in chips veel tegenkomt.',
      happens: 'Het lampje brandt. Druk je op knop A, op knop B of op allebei, dan gaat het uit.',
      plan: ['Twee stroomdeurtjes naast elkaar.', 'De draadjes naar min en tussen de deurtjes.', 'Het lampje met zijn stroomrem.', 'Twee knoppen, elk met een stroomrem naar een deurtje. Dan de voeding.'],
      learn: 'Stroomdeurtjes naast elkaar geven de stroom meer wegen. Eén open deurtje is dan genoeg.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors) naast elkaar. Elk kan het lampje uitzetten.', 'Met één deurtje let het lampje maar op één knop.'],
      ['Het draadje over de gleuf verbindt de bovenste poten van de deurtjes. Zo kunnen ze allebei de stroom langs het lampje leiden.', 'Zonder dit draadje doet het tweede deurtje niets met het lampje.'],
      ['Het lampje (LED) met zijn stroomrem (weerstand), naast de deurtjes, net als bij de omkeerder.', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      ['Knop A stuurt het linker deurtje, via een grote stroomrem (weerstand).', 'Zonder deze stroomrem krijgt het deurtje te veel stuurstroom.'],
      ['Knop B stuurt het rechter deurtje, ook via een grote stroomrem.', 'Zonder knop B is het een omkeerder met één knop.'],
      VOEDING,
    ],
  },
  'Het slot zonder chip': {
    intro: {
      what: 'Je bouwt het geheime slot uit hoofdstuk 2 opnieuw, maar zonder blokje. Zo zie je met eigen ogen wat er in zo\'n blokje zit.',
      happens: 'Het lampje gaat alleen aan als je beide knoppen tegelijk indrukt, precies zoals bij het geheime slot.',
      plan: ['Het hart van het alarm: twee stroomdeurtjes achter elkaar.', 'Twee knoppen die elk een deurtje sturen.', 'Een omkeerder aan de linkerkant.', 'De twee helften verbinden, het lampje, en de voeding.'],
      learn: 'Een EN-poort (AND) is een NEN (NAND) met een omkeerder erachter.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors) achter elkaar: de stroom komt er alleen langs als ze allebei openstaan.', 'Met één deurtje let het slot maar op één knop.'],
      ['Deze stroomrem (weerstand) houdt het antwoord van de twee deurtjes op ja zolang ze niet allebei openstaan.', 'Zonder deze stroomrem heeft het antwoord geen stroom en blijft het lampje altijd aan.'],
      ['Elke knop (schakelaar) stuurt via een grote stroomrem één deurtje.', 'Zonder deze stroomremmen krijgen de deurtjes te veel stuurstroom.'],
      ['Het derde deurtje wordt een omkeerder, zoals in de eerste les van deze route. De draadjes onderaan brengen plus en min naar links.', 'Zonder de draadjes onderaan heeft de linkerkant geen stroom.'],
      ['Deze stroomrem brengt het antwoord van de rechterkant naar de stuurpoot van de omkeerder.', 'Zonder deze verbinding weet de omkeerder niets van de knoppen en blijft het lampje aan.'],
      ['Het lampje (LED) zit naast de omkeerder. Het brandt als het derde deurtje dicht is.', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      ['De voeding gaat er als laatste op, aan de rechterkant.', 'Zonder voeding gebeurt er niets.'],
    ],
  },  'De bel voor en achter': {
    intro: {
      what: 'Je bouwt een OF-poort (OR) zonder blokje: een lampje dat aangaat als iemand aanbelt bij de voordeur, bij de achterdeur of bij allebei. Het is het rustlampje met een omkeerder erachter.',
      happens: 'Het lampje is uit. Druk je op een van de twee knoppen, of op allebei, dan gaat het aan.',
      plan: ['Rechts twee stroomdeurtjes naast elkaar, zoals bij het rustlampje.', 'Een stroomrem die hun antwoord op ja houdt.', 'Twee knoppen, elk met een stroomrem naar een deurtje.', 'Links een omkeerder.', 'De twee helften verbinden, het lampje, en de voeding.'],
      learn: 'Een OF-poort (OR) is een NOF (NOR) met een omkeerder erachter.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors) naast elkaar: het draadje van h4 naar h8 verbindt hun bovenste poten. Eén open deurtje is genoeg om het antwoord nee te maken.', 'Zonder het draadje tussen de bovenste poten doet het tweede deurtje niets.'],
      ['Deze stroomrem (weerstand) houdt het antwoord van de twee deurtjes op ja zolang ze allebei dicht zijn.', 'Zonder deze stroomrem heeft het antwoord geen stroom en blijft het lampje altijd aan.'],
      ['Elke knop (schakelaar) stuurt via een grote stroomrem één deurtje.', 'Zonder deze stroomremmen krijgen de deurtjes te veel stuurstroom.'],
      ['Het derde deurtje wordt een omkeerder, zoals in de eerste les van deze route. De draadjes onderaan brengen plus en min naar links.', 'Zonder de draadjes onderaan heeft de linkerkant geen stroom.'],
      ['Deze stroomrem brengt het antwoord van de rechterkant naar de stuurpoot van de omkeerder.', 'Zonder deze verbinding weet de omkeerder niets van de knoppen en blijft het lampje aan.'],
      ['Het lampje (LED) zit naast de omkeerder. Het brandt als het derde deurtje dicht is.', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      ['De voeding gaat er als laatste op, aan de rechterkant.', 'Zonder voeding gebeurt er niets.'],
    ],
  },
  'De traplamp zonder chip': {
    intro: {
      what: 'Je bouwt de traplamp uit hoofdstuk 2 opnieuw, maar zonder het blokje 74HC86. De ANDERS-poort (XOR) maak je zelf uit vijf stroomdeurtjes.',
      happens: 'Het lampje brandt als de schakelaars beneden en boven verschillend staan. Staan ze gelijk, dan is het uit.',
      plan: ['Rechts het rustlampje: twee stroomdeurtjes naast elkaar.', 'De schakelaars beneden en boven.', 'Links een deurtje dat het lampje uitzet als het rustlampje ja zegt.', 'Het lampje met zijn stroomrem.', 'Twee deurtjes achter elkaar die het lampje uitzetten als beide schakelaars aan staan.', 'De voeding op de rijen rechts.'],
      learn: 'ANDERS (XOR) betekent: lampje uit bij allebei uit en bij allebei aan. Voor elk van die twee bouw je een eigen weg langs het lampje.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors) naast elkaar, zoals bij het rustlampje. Samen zeggen ze ja als beide schakelaars uit staan.', 'Zonder het draadje van h4 naar h8 let deze kant maar op één schakelaar.'],
      ['Deze stroomrem (weerstand) houdt het antwoord van het rustlampje op ja zolang beide deurtjes dicht zijn.', 'Zonder deze stroomrem heeft het antwoord geen stroom.'],
      ['De schakelaardraadjes geven plus of min. Via grote stroomremmen sturen ze de twee deurtjes rechts.', 'Een schakeldraadje dat loshangt geeft geen duidelijk antwoord. Zonder de stroomremmen krijgen de deurtjes te veel stuurstroom.'],
      ['Het derde deurtje zet het lampje uit als het rustlampje ja zegt. De draadjes onderaan brengen plus en min naar links.', 'Zonder de draadjes onderaan heeft de linkerkant geen stroom.'],
      ['Deze stroomrem brengt het antwoord van het rustlampje naar de stuurpoot van het derde deurtje.', 'Zonder deze verbinding gaat het lampje niet uit als beide schakelaars uit staan.'],
      ['Het lampje (LED) zit naast het derde deurtje, met een stroomrem naar plus.', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      ['Twee deurtjes achter elkaar, zoals bij het alarm. Het draadje van d5 naar d20 maakt ze tot een tweede weg langs het lampje.', 'Zonder deze twee deurtjes brandt het lampje ook als beide schakelaars aan staan. Dan heb je een OF-poort (OR).'],
      ['De draadjes over de gleuf brengen de schakelaars naar links. Elk stuurt via een grote stroomrem een van de onderste deurtjes.', 'Zonder deze draadjes gaan de onderste deurtjes nooit open.'],
      ['De voeding gaat er als laatste op, aan de rechterkant.', 'Zonder voeding gebeurt er niets.'],
    ],
  },
  'De traplamp uit vier NEN-poorten': {
    intro: {
      what: 'Je bouwt de traplamp met een 74HC00, het blokje met vier NEN-poorten (NAND) dat je kent van het lampje dat onthoudt. Je laat de vier poorten samen een ANDERS-poort (XOR) zijn.',
      happens: 'Het lampje brandt als de schakelaars beneden en boven verschillend staan, precies als bij de traplamp met de 74HC86.',
      plan: ['Het blokje en zijn stroom.', 'De schakelaars naar de eerste poort.', 'De tweede en derde poort, die elk een schakelaar vergelijken met de eerste.', 'De vierde poort, die alles samenvoegt.', 'Het lampje en de voeding.'],
      learn: 'Met alleen NEN-poorten (NAND) kun je elke andere poort maken, ook ANDERS (XOR).',
    },
    steps: [
      ['In de 74HC00 zitten vier NEN-poorten (NAND). Elke poort zegt ja, behalve als beide ingangen ja zeggen.', 'Zonder blokje zijn er geen poorten.'],
      ['Pootje 14 krijgt plus en pootje 7 min. De draadjes onderaan verbinden de rijen links en rechts.', 'Zonder stroom doet het blokje niets.'],
      ['De schakelaardraadjes gaan naar pootje 1 en 2: de eerste poort. Die zegt nee als beide aan staan.', 'Een schakeldraadje dat loshangt geeft geen duidelijk antwoord.'],
      ['De tweede poort krijgt de schakelaar beneden en het antwoord van de eerste poort.', 'Zonder deze draadjes weet de tweede poort niets en doet het lampje raar.'],
      ['De derde poort krijgt de schakelaar boven en ook het antwoord van de eerste poort.', 'Zonder deze draadjes let de lamp niet op de schakelaar boven.'],
      ['De antwoorden van de tweede en derde poort gaan naar de vierde poort, pootje 12 en 13.', 'Zonder deze draadjes zweven de ingangen van de vierde poort.'],
      ['Het antwoord van de vierde poort komt uit pootje 11 en gaat via een stroomrem (weerstand) naar het lampje (LED).', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      VOEDING,
    ],
  },  'Optellen zonder chip': {
    intro: {
      what: 'Je bouwt optellen met lampjes opnieuw, maar zonder blokjes. Je eigen ANDERS-poort (XOR) geeft het lampje van 1, je eigen EN-poort (AND) het lampje van 2.',
      happens: 'Zet A en B op 0 of 1. Bij 1 + 0 brandt het lampje van 1, bij 1 + 1 het lampje van 2.',
      plan: ['De traplamp zonder chip, met het lampje als lampje van 1.', 'De ingangen A en B.', 'Je eigen EN-poort (AND): twee deurtjes achter elkaar.', 'Een omkeerder met het lampje van 2.', 'De voeding op de rijen rechts.'],
      learn: 'Een half adder is een ANDERS-poort (XOR) en een EN-poort (AND) naast elkaar, en die kun je helemaal uit stroomdeurtjes maken.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors) naast elkaar met een stroomrem (weerstand) naar plus. Ze zeggen ja als A en B allebei 0 zijn.', 'Zonder deze twee deurtjes gaat het lampje van 1 niet uit bij 0 + 0.'],
      ['De ingangsdraadjes geven plus of min. Via grote stroomremmen sturen ze de twee deurtjes.', 'Een ingangsdraadje dat loshangt geeft geen duidelijk antwoord.'],
      ['Het derde deurtje zet het lampje van 1 uit als A en B allebei 0 zijn. De draadjes onderaan brengen plus en min naar links.', 'Zonder dit deurtje brandt het lampje van 1 ook bij 0 + 0.'],
      ['Het lampje van 1 (LED) zit naast het derde deurtje, met een stroomrem naar plus.', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      ['Twee deurtjes achter elkaar zetten het lampje van 1 uit als A en B allebei 1 zijn. Nu is het lampje van 1 een ANDERS-poort (XOR).', 'Zonder deze deurtjes brandt het lampje van 1 ook bij 1 + 1.'],
      ['Twee deurtjes achter elkaar met een stroomrem naar plus: een NEN-poort (NAND), net als bij het alarm.', 'Zonder deze deurtjes weet het lampje van 2 niet of A en B allebei 1 zijn.'],
      ['A en B sturen ook de twee nieuwe deurtjes, via grote stroomremmen.', 'Zonder deze stroomremmen gaan de deurtjes van de EN-poort nooit open.'],
      ['Een omkeerder maakt van NEN een EN-poort (AND). Het lampje van 2 zit ernaast.', 'Zonder omkeerder brandt het lampje van 2 juist als het niet moet.'],
      ['De voeding gaat er als laatste op, aan de rechterkant.', 'Zonder voeding gebeurt er niets.'],
    ],
  },
  'Onthouden zonder chip': {
    intro: {
      what: 'Je bouwt het lampje dat onthoudt opnieuw, zonder blokje. Twee stroomdeurtjes sturen elkaar en houden zo samen één bit vast.',
      happens: 'Druk op AAN en laat los: het lampje blijft branden. Druk op UIT en het blijft uit.',
      plan: ['Twee stroomdeurtjes tegenover elkaar.', 'Een stroomrem naar plus voor elk deurtje.', 'De knoppen AAN en UIT.', 'De kruisverbinding: elk deurtje stuurt het andere.', 'Het lampje en de voeding.'],
      learn: 'Twee omkeerders die elkaar sturen onthouden één bit. Dat is het hart van elk geheugen.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors), elk met een weg naar min. Straks is er altijd precies één open.', 'Met één deurtje is er niets om elkaar vast te houden.'],
      ['Elke stroomrem (weerstand) houdt de bovenste poot van een deurtje op plus zolang dat deurtje dicht is.', 'Zonder deze stroomremmen kan een dicht deurtje het andere niet openzetten.'],
      ['De knop AAN (schakelaar) geeft het linker deurtje een stuurstroompje. Dan gaat het open.', 'Zonder deze knop kun je het lampje niet aanzetten.'],
      ['De knop UIT geeft het rechter deurtje een stuurstroompje.', 'Zonder deze knop kun je het lampje niet uitzetten.'],
      ['Elk deurtje stuurt via een grote stroomrem het andere. Is het ene open, dan krijgt het andere geen stuurstroom.', 'Zonder deze kruisverbinding vergeet het lampje alles zodra je loslaat.'],
      ['Het lampje (LED) zit naast het rechter deurtje. Het brandt als dat deurtje dicht is.', 'Zonder lampje zie je niet wat er onthouden is.'],
      ['De voeding gaat er als laatste op, aan de rechterkant.', 'Zonder voeding gebeurt er niets.'],
    ],
  },


};
