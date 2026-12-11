/**
 * Nog dieper: een route in Computer bouwen onder de stroomdeurtjes. Wat thuis veilig kan, maak je zelf:
 * een stroomrem van potlood, een schakelaar van een paperclip en een relais van een spijker met draad.
 * Een transistor en een chip maak je niet thuis; die lessen laten zien hoe het in een fabriek gaat.
 * Elke les heeft uitleg, een proefje op het scherm en vragen (renderKijkLesson in pc.ts). Teksten als [Nederlands, Engels].
 */
import type { PcLesson, Words } from './pc-lessen';

export const DIEP_CHAPTER_ID = 12;
export const DIEP_CHAPTER = { key: String(DIEP_CHAPTER_ID), title: ['Nog dieper', 'Even deeper'] as Words, sub: ['Extra route: maak zelf een stroomrem, een schakelaar en een relais, en zie hoe een chip ontstaat', 'Extra route: make your own brake, switch and relay, and see how a chip is made'] as Words, icon: 'npn' };

/* ---------- De gegevens van de proefjes ---------- */
/** Potloodstreep: zoveel ohm per centimeter bij één laag potlood. Echte strepen verschillen sterk. */
export const PENCIL_OHM_PER_CM = 10_000;
/** Relais: zoveel ohm draad per winding (gelakt koperdraad van 0,2 mm om een spijker), plus de batterijen zelf. */
export const COIL_OHM_PER_TURN = 0.025, BATTERY_OHM = 0.5;
/** Zoveel ampère-windingen trekken een paperclip naar de spijker. Boven deze stroom wordt de draad te warm. */
export const PULL_AT = 100, HOT_AMP = 1.5;
/** Het aantal stroomdeurtjes in een processor door de jaren heen (afgerond). */
export const CHIP_YEARS: { year: number; count: number; what: Words }[] = [
  { year: 1971, count: 2_300, what: ['De eerste processor op één chip', 'The first processor on one chip'] },
  { year: 1985, count: 275_000, what: ['Een processor voor de pc’s van halverwege de jaren tachtig', 'A processor for the PCs of the mid-eighties'] },
  { year: 2000, count: 42_000_000, what: ['Een processor voor een gewone pc', 'A processor for an ordinary PC'] },
  { year: 2011, count: 1_160_000_000, what: ['Een processor met vier kernen', 'A processor with four cores'] },
  { year: 2020, count: 16_000_000_000, what: ['Een chip voor een laptop', 'A chip for a laptop'] },
  { year: 2023, count: 92_000_000_000, what: ['Een van de grootste chips voor een laptop', 'One of the largest chips for a laptop'] },
];

export const DIEP_LESSONS: PcLesson[] = [
  {
    slug: 'diep-een-stroomrem-van-potlood',
    title: ['Een stroomrem van potlood', 'A brake made of pencil'],
    goal: ['Maak zelf een stroomrem (weerstand): een dikke potloodstreep op papier, met je lampje erachter.', 'Make your own brake (resistor): a thick pencil line on paper, with your light behind it.'],
    learn: ['Hoe langer en dunner de weg, hoe meer de stroom wordt afgeremd.', 'The longer and thinner the path, the more the current is slowed down.'],
    built: { slug: 'je-eerste-lampje', what: ['Bij je eerste lampje zat er een stroomrem van 220 Ω voor het lampje. Nu maak je er zelf een.', 'With your first light there was a 220 Ω brake in front of the light. Now you make one yourself.'] },
    cards: [
      { h: ['Potlood geleidt', 'Pencil conducts'], p: ['De punt van een potlood is geen lood, maar grafiet: een soort koolstof. Grafiet geleidt stroom, maar niet zo goed als koper. Het remt de stroom dus af.', 'The tip of a pencil is not lead but graphite: a kind of carbon. Graphite conducts current, but not as well as copper. So it slows the current down.'] },
      { h: ['Lang en dun remt meer', 'Long and thin slows more'], p: ['Een lange streep is een lange weg: meer rem. Een dikke streep, waar je vaak overheen kleurt, is een brede weg: minder rem. Net als water door een lange dunne slang.', 'A long line is a long path: more braking. A thick line that you colour over many times is a wide path: less braking. Just like water through a long thin hose.'] },
      { h: ['Zo zit een echte stroomrem in elkaar', 'This is what a real brake is like inside'], p: ['Veel stroomremmen zijn een staafje met een laagje koolstof of metaal, met een spiraal erin gesneden. Hoe langer de spiraal, hoe meer ohm. De kleurringen vertellen hoeveel.', 'Many brakes are a little rod with a layer of carbon or metal, with a spiral cut into it. The longer the spiral, the more ohms. The colour rings tell you how many.'] },
    ],
    make: {
      need: [['Wit papier', 'White paper'], ['Een zacht potlood: 6B of 8B', 'A soft pencil: 6B or 8B'], ['Je prikbord met voeding, een lampje en twee draadjes', 'Your board with power supply, a light and two wires']],
      steps: [
        ['Kleur een streep van 1 cm breed en 5 cm lang. Ga er vijf keer stevig overheen, tot hij glanst.', 'Colour a line 1 cm wide and 5 cm long. Go over it firmly five times, until it shines.'],
        ['Zet het lampje op het prikbord: de lange poot in een rij met een draadje naar het papier, de korte poot naar min.', 'Put the light on the board: the long leg in a row with a wire to the paper, the short leg to minus.'],
        ['Druk het eind van een draadje van plus op het ene eind van de streep, en het draadje van het lampje op het andere eind.', 'Press the end of a wire from plus onto one end of the line, and the wire from the light onto the other end.'],
        ['Schuif een draadje over de streep naar het andere toe. Wordt het lampje feller? Doe het in het donker: het licht is zwak.', 'Slide one wire along the line towards the other. Does the light get brighter? Do it in the dark: the light is faint.'],
      ],
      safe: ['Werk met de 5 volt van je prikbord. Je potloodstreep is meteen de stroomrem, dus het lampje gaat niet stuk. Laat de twee draadjes elkaar niet raken: dan is er geen stroomrem meer.', 'Work with the 5 volts of your board. Your pencil line is the brake itself, so the light does not break. Do not let the two wires touch: then there is no brake any more.'],
    },
    widget: { w: 'pencil', h: ['Proefje: teken je stroomrem', 'Try it: draw your brake'], p: ['Kies hoe lang de streep is en hoe vaak je eroverheen kleurt. Kijk hoeveel ohm dat geeft en hoe fel het lampje brandt.', 'Choose how long the line is and how often you colour over it. See how many ohms that gives and how bright the light glows.'], goal: ['Laat het lampje goed branden: minstens 1 milliampère.', 'Make the light glow well: at least 1 milliampere.'] },
    quiz: [
      { q: ['Je maakt de streep twee keer zo lang. Wat doet de stroomrem?', 'You make the line twice as long. What does the brake do?'], opts: [['Hij remt twee keer zo veel', 'It brakes twice as much'], ['Hij remt half zo veel', 'It brakes half as much'], ['Er verandert niets', 'Nothing changes']], a: 0, why: ['Een twee keer zo lange weg heeft twee keer zoveel ohm.', 'A path twice as long has twice as many ohms.'] },
      { q: ['Waarom kleur je vaak over dezelfde streep?', 'Why do you colour over the same line many times?'], opts: [['Dan wordt de weg dikker en remt hij minder', 'Then the path gets thicker and brakes less'], ['Dan gaat het lampje uit', 'Then the light goes out'], ['Dan wordt het papier sterker', 'Then the paper gets stronger']], a: 0, why: ['Meer grafiet is een bredere weg voor de stroom.', 'More graphite is a wider path for the current.'] },
      { q: ['Waar is de punt van een potlood van gemaakt?', 'What is the tip of a pencil made of?'], opts: [['Grafiet, een soort koolstof', 'Graphite, a kind of carbon'], ['Lood', 'Lead'], ['Koper', 'Copper']], a: 0, why: ['Het heet potlood, maar er zit geen lood in.', 'It is called a lead pencil, but there is no lead in it.'] },
    ],
  },
  {
    slug: 'diep-een-schakelaar-van-een-paperclip',
    title: ['Een schakelaar van een paperclip', 'A switch made of a paperclip'],
    goal: ['Maak twee schakelaars van paperclips en punaises, en laat ze samen EN (AND) en OF (OR) zijn, zonder stroomdeurtje.', 'Make two switches from paperclips and drawing pins, and let them be AND and OR together, without a valve.'],
    learn: ['Schakelaars achter elkaar zijn EN (AND), naast elkaar zijn ze OF (OR). Zo begonnen de eerste rekenmachines.', 'Switches in a row are AND, side by side they are OR. That is how the first calculating machines started.'],
    built: { slug: 'de-seinlamp', what: ['De knop van de seinlamp was ook een schakelaar: twee stukjes metaal die elkaar raken.', 'The button of the signal lamp was a switch too: two bits of metal that touch.'] },
    cards: [
      { h: ['Twee stukjes metaal', 'Two bits of metal'], p: ['Een schakelaar is niets meer dan twee stukjes metaal die elkaar wel of niet raken. Raken ze elkaar, dan is het rondje dicht en loopt er stroom.', 'A switch is nothing more than two bits of metal that touch or do not touch. When they touch, the loop is closed and current flows.'] },
      { h: ['Achter elkaar: EN (AND)', 'In a row: AND'], p: ['Zet je twee schakelaars achter elkaar, dan moet de stroom door allebei. Het lampje brandt alleen als A en B allebei dicht zijn. Dat is EN (AND), net als het slot.', 'Put two switches in a row and the current must go through both. The light only glows when A and B are both closed. That is AND, just like the lock.'] },
      { h: ['Naast elkaar: OF (OR)', 'Side by side: OR'], p: ['Naast elkaar heeft de stroom twee wegen. Eén dichte schakelaar is genoeg. Dat is OF (OR). Wat je met stroomdeurtjes deed, kan dus ook met je vingers.', 'Side by side the current has two paths. One closed switch is enough. That is OR. So what you did with valves can also be done with your fingers.'] },
    ],
    make: {
      need: [['Een stuk karton', 'A piece of cardboard'], ['Twee metalen paperclips en vier punaises', 'Two metal paperclips and four drawing pins'], ['Je prikbord met voeding, een lampje, een stroomrem van 220 Ω en draadjes', 'Your board with power supply, a light, a 220 Ω brake and wires']],
      steps: [
        ['Prik twee punaises in het karton, 3 cm uit elkaar. Schuif een paperclip onder de ene punaise, zodat hij naar de andere kan draaien. Dat is schakelaar A. Maak B ernaast.', 'Push two drawing pins into the cardboard, 3 cm apart. Slide a paperclip under one pin so it can swing to the other. That is switch A. Make B next to it.'],
        ['Wikkel de blote uiteinden van draadjes om de punaises, of klem ze eronder.', 'Wrap the bare ends of wires around the pins, or clamp them underneath.'],
        ['Achter elkaar: plus naar A, A naar B, B naar de stroomrem en het lampje. Probeer alle vier de standen.', 'In a row: plus to A, A to B, B to the brake and the light. Try all four positions.'],
        ['Naast elkaar: plus naar allebei, en van allebei naar de stroomrem. Probeer weer alle vier.', 'Side by side: plus to both, and from both to the brake. Try all four again.'],
      ],
      safe: ['Werk met de 5 volt van je prikbord en vergeet de stroomrem niet. Punaises zijn scherp: prik ze eerst in het karton voordat je draadjes vastmaakt.', 'Work with the 5 volts of your board and do not forget the brake. Drawing pins are sharp: push them into the cardboard before you attach wires.'],
    },
    widget: { w: 'clips', h: ['Proefje: achter of naast elkaar', 'Try it: in a row or side by side'], p: ['Zet de schakelaars open of dicht en kies hoe ze zitten. Kijk wanneer het lampje brandt.', 'Set the switches open or closed and choose how they are connected. See when the light glows.'], goal: ['Maak OF (OR): laat het lampje branden met maar één dichte schakelaar.', 'Make OR: let the light glow with only one closed switch.'] },
    quiz: [
      { q: ['Twee schakelaars achter elkaar. A is dicht, B is open. Brandt het lampje?', 'Two switches in a row. A is closed, B is open. Does the light glow?'], opts: [['Nee', 'No'], ['Ja', 'Yes']], a: 0, why: ['Achter elkaar moet de stroom door allebei. B is open, dus het rondje is open.', 'In a row the current must go through both. B is open, so the loop is open.'] },
      { q: ['Welke poort maak je met twee schakelaars naast elkaar?', 'Which gate do you make with two switches side by side?'], opts: [['OF (OR)', 'OR'], ['EN (AND)', 'AND'], ['NIET (NOT)', 'NOT']], a: 0, why: ['Eén dichte schakelaar is genoeg: dat is OF.', 'One closed switch is enough: that is OR.'] },
      { q: ['Wat kan een schakelaar van een paperclip niet, en een stroomdeurtje wel?', 'What can a paperclip switch not do, that a valve can?'], opts: [['Zichzelf met stroom laten omzetten', 'Be switched by current'], ['De stroom doorlaten', 'Let the current through'], ['Een lampje aanzetten', 'Switch on a light']], a: 0, why: ['De paperclip zet je met je vinger om. Een stroomdeurtje gaat open door een stroompje. In de volgende les maak je een schakelaar die dat ook kan.', 'You flip the paperclip with your finger. A valve opens with a small current. In the next lesson you make a switch that can do that too.'] },
    ],
  },
  {
    slug: 'diep-een-relais-van-een-spijker',
    title: ['Een relais van een spijker', 'A relay made of a nail'],
    goal: ['Wikkel draad om een spijker en maak een magneet die je met stroom aan en uit zet. Hij trekt een paperclip aan: een schakelaar die je met stroom bedient.', 'Wind wire around a nail and make a magnet you switch on and off with current. It pulls a paperclip: a switch you work with current.'],
    learn: ['Een relais is een schakelaar die door een elektromagneet wordt omgezet. Zo werkten de eerste computers.', 'A relay is a switch that is flipped by an electromagnet. That is how the first computers worked.'],
    built: { slug: 'de-onzichtbare-vinger', what: ['De onzichtbare vinger was een stroomdeurtje: een schakelaar die je met een stroompje bedient. Een relais doet hetzelfde, met een magneet.', 'The invisible finger was a valve: a switch you work with a small current. A relay does the same, with a magnet.'] },
    cards: [
      { h: ['Stroom maakt een magneet', 'Current makes a magnet'], p: ['Loopt er stroom door een draad, dan wordt die draad een zwakke magneet. Wikkel je de draad vaak om een ijzeren spijker, dan worden al die windingen samen een sterke magneet.', 'When current flows through a wire, the wire becomes a weak magnet. Wind the wire many times around an iron nail and all those turns together become a strong magnet.'] },
      { h: ['Meer windingen, minder stroom', 'More turns, less current'], p: ['De kracht hangt af van windingen keer stroom. Met weinig windingen heb je veel stroom nodig, en dan wordt de draad heet. Met veel windingen is minder stroom genoeg.', 'The strength depends on turns times current. With few turns you need a lot of current, and then the wire gets hot. With many turns, less current is enough.'] },
      { h: ['Een schakelaar met een magneet', 'A switch with a magnet'], p: ['Zet de magneet onder een paperclip die tussen twee punaises kan bewegen. Stroom aan: de magneet trekt de clip naar beneden en het rondje van een lampje gaat dicht. Dat heet een relais.', 'Put the magnet under a paperclip that can move between two pins. Current on: the magnet pulls the clip down and a light’s loop closes. That is called a relay.'] },
    ],
    make: {
      need: [['Een ijzeren spijker van 6 tot 8 cm', 'An iron nail of 6 to 8 cm'], ['Ongeveer 6 meter gelakt koperdraad van 0,2 tot 0,3 mm', 'About 6 metres of enamelled copper wire of 0.2 to 0.3 mm'], ['Een batterijhouder met 3 AA-batterijen, een drukknop en een paperclip', 'A battery holder with 3 AA batteries, a push button and a paperclip'], ['Schuurpapiertje', 'A bit of sandpaper']],
      steps: [
        ['Laat 15 cm draad vrij en wikkel de rest strak om de spijker, laag over laag, steeds dezelfde kant op. Laat weer 15 cm vrij.', 'Leave 15 cm of wire free and wind the rest tightly around the nail, layer over layer, always in the same direction. Leave 15 cm free again.'],
        ['Schuur van beide uiteinden 1 cm de lak af, tot het koper glanst.', 'Sand 1 cm of the lacquer off both ends, until the copper shines.'],
        ['Maak een rondje: batterijen, drukknop en spoel. Druk even op de knop en houd de spijker bij een paperclip.', 'Make a loop: batteries, push button and coil. Press the button briefly and hold the nail near a paperclip.'],
        ['Zet de spijker onder je paperclipschakelaar uit de vorige les. Druk op de knop: de clip klapt naar de punaise en het lampje gaat aan.', 'Put the nail under your paperclip switch from the previous lesson. Press the button: the clip snaps to the pin and the light comes on.'],
      ],
      safe: ['Gebruik batterijen, niet de USB van een laptop of telefoon. De spoel trekt veel stroom: druk alleen kort en laat los als de draad warm wordt. Laat nooit een batterij aangesloten zonder knop.', 'Use batteries, not the USB of a laptop or phone. The coil draws a lot of current: press only briefly and let go if the wire gets warm. Never leave a battery connected without a button.'],
    },
    widget: { w: 'relay', h: ['Proefje: wikkel je spoel', 'Try it: wind your coil'], p: ['Kies het aantal windingen en batterijen. Kijk hoeveel stroom er loopt, hoe sterk de magneet is en of de draad te warm wordt.', 'Choose the number of turns and batteries. See how much current flows, how strong the magnet is and whether the wire gets too hot.'], goal: ['Trek de paperclip aan zonder dat de draad te warm wordt.', 'Pull the paperclip without the wire getting too hot.'] },
    quiz: [
      { q: ['Wat gebeurt er met de magneet als je de stroom uitzet?', 'What happens to the magnet when you switch the current off?'], opts: [['Hij is weg en laat de paperclip los', 'It is gone and lets go of the paperclip'], ['Hij wordt sterker', 'It gets stronger'], ['Hij blijft voor altijd', 'It stays forever']], a: 0, why: ['Een elektromagneet werkt alleen zolang er stroom loopt. Daarom kun je hem als schakelaar gebruiken.', 'An electromagnet only works while current flows. That is why you can use it as a switch.'] },
      { q: ['Je spoel wordt heet. Wat helpt?', 'Your coil gets hot. What helps?'], opts: [['Meer windingen nemen', 'Use more turns'], ['Meer batterijen nemen', 'Use more batteries'], ['De knop langer indrukken', 'Press the button longer']], a: 0, why: ['Meer windingen is meer draad: meer ohm en dus minder stroom, terwijl de magneet even sterk blijft.', 'More turns is more wire: more ohms and so less current, while the magnet stays just as strong.'] },
      { q: ['Wat is het verschil tussen een relais en een stroomdeurtje?', 'What is the difference between a relay and a valve?'], opts: [['Een relais beweegt echt; een stroomdeurtje heeft geen bewegende delen', 'A relay really moves; a valve has no moving parts'], ['Een relais kan geen lampje aanzetten', 'A relay cannot switch on a light'], ['Er is geen verschil', 'There is no difference']], a: 0, why: ['Allebei zijn schakelaars die je met stroom bedient. Een relais klikt, en dat is langzaam. Een stroomdeurtje is miljoenen keren sneller.', 'Both are switches you work with current. A relay clicks, and that is slow. A valve is millions of times faster.'] },
    ],
  },
  {
    slug: 'diep-een-poort-van-relais',
    title: ['Een poort van relais', 'A gate made of relays'],
    goal: ['Ontdek hoe je met relais EN (AND), OF (OR) en NIET (NOT) maakt, zoals in de eerste computers.', 'Discover how to make AND, OR and NOT with relays, like in the first computers.'],
    learn: ['Relais achter elkaar, naast elkaar of met een rustcontact geven dezelfde poorten als stroomdeurtjes.', 'Relays in a row, side by side or with a resting contact give the same gates as valves.'],
    cards: [
      { h: ['Een relais is een poort met één ingang', 'A relay is a gate with one input'], p: ['De spoel is de ingang. Het contact is de uitgang. Stroom op de spoel zet het contact dicht. Net als bij een stroomdeurtje.', 'The coil is the input. The contact is the output. Current on the coil closes the contact. Just like with a valve.'] },
      { h: ['Het rustcontact: NIET (NOT)', 'The resting contact: NOT'], p: ['Veel relais hebben ook een contact dat dicht is als er géén stroom op de spoel staat. Gebruik je dat contact, dan heb je een NIET-poort (NOT): stroom op de ingang zet het lampje uit.', 'Many relays also have a contact that is closed when there is no current on the coil. Use that contact and you have a NOT gate: current on the input switches the light off.'] },
      { h: ['Computers van relais', 'Computers made of relays'], p: ['In 1941 bouwde Konrad Zuse in Berlijn de Z3, een rekenmachine van ongeveer 2.600 relais. Hij klikte en ratelde, en deed ongeveer één optelling per seconde. Jouw stroomdeurtjes kunnen hetzelfde, alleen stil en veel sneller.', 'In 1941 Konrad Zuse built the Z3 in Berlin, a calculating machine of about 2,600 relays. It clicked and rattled, and did about one addition per second. Your valves can do the same, only silently and much faster.'] },
    ],
    widget: { w: 'relaygate', h: ['Proefje: bedraad de relais', 'Try it: wire the relays'], p: ['Twee relais, A en B. Kies hoe hun contacten zitten en kijk naar de waarheidstabel.', 'Two relays, A and B. Choose how their contacts are connected and look at the truth table.'], goal: ['Vind alle drie: EN (AND), OF (OR) en NIET (NOT).', 'Find all three: AND, OR and NOT.'] },
    quiz: [
      { q: ['Twee relaiscontacten achter elkaar. Welke poort is dat?', 'Two relay contacts in a row. Which gate is that?'], opts: [['EN (AND)', 'AND'], ['OF (OR)', 'OR'], ['NIET (NOT)', 'NOT']], a: 0, why: ['De stroom moet door allebei: beide spoelen moeten stroom krijgen.', 'The current must go through both: both coils must get current.'] },
      { q: ['Welk contact gebruik je voor NIET (NOT)?', 'Which contact do you use for NOT?'], opts: [['Het rustcontact, dat dicht is zonder stroom', 'The resting contact, closed without current'], ['Het contact dat dicht gaat met stroom', 'The contact that closes with current'], ['Geen contact', 'No contact']], a: 0, why: ['Zonder stroom op de spoel is het rustcontact dicht: lampje aan. Met stroom gaat het open: lampje uit.', 'Without current on the coil the resting contact is closed: light on. With current it opens: light off.'] },
      { q: ['Waarom zijn computers niet van relais gebleven?', 'Why did computers not stay made of relays?'], opts: [['Relais zijn traag, groot en slijten', 'Relays are slow, big and wear out'], ['Relais kunnen niet rekenen', 'Relays cannot calculate'], ['Relais werken alleen met batterijen', 'Relays only work with batteries']], a: 0, why: ['Een relais moet echt bewegen. Een stroomdeurtje niet, en daardoor is het kleiner, sneller en gaat het veel langer mee.', 'A relay really has to move. A valve does not, so it is smaller, faster and lasts much longer.'] },
    ],
  },
  {
    slug: 'diep-zo-maak-je-een-transistor',
    title: ['Zo maak je een stroomdeurtje', 'How a valve is made'],
    goal: ['Zie hoe van zand een stroomdeurtje (transistor) wordt, en waarom je dat niet thuis kunt maken.', 'See how sand becomes a valve (transistor), and why you cannot make one at home.'],
    learn: ['Een transistor is drie laagjes silicium met een klein beetje van een andere stof: N, P en N.', 'A transistor is three thin layers of silicon with a tiny bit of another substance: N, P and N.'],
    built: { slug: 'de-onzichtbare-vinger', what: ['Je BC547 is zo’n stroomdeurtje met drie pootjes: collector, basis en emitter, voor de drie laagjes.', 'Your BC547 is a valve like this with three legs: collector, base and emitter, for the three layers.'] },
    cards: [
      { h: ['Van zand naar silicium', 'From sand to silicon'], p: ['Zand is vooral siliciumoxide. In een oven van meer dan 1.400 graden wordt er zuiver silicium van gemaakt: zo zuiver dat op een miljard deeltjes maar één ander deeltje zit.', 'Sand is mostly silicon oxide. In a furnace of more than 1,400 degrees it is turned into pure silicon: so pure that among a billion particles there is only one other particle.'] },
      { h: ['Een snufje van iets anders', 'A pinch of something else'], p: ['Zuiver silicium geleidt bijna niet. Doe je er een heel klein beetje fosfor in, dan wordt het N: er zijn elektronen over. Met boor wordt het P: er zijn plekjes over. Dat heet doteren.', 'Pure silicon hardly conducts. Add a tiny bit of phosphorus and it becomes N: there are electrons to spare. With boron it becomes P: there are spots to spare. That is called doping.'] },
      { h: ['N, P, N: een stroomdeurtje', 'N, P, N: a valve'], p: ['Leg je N, P en N tegen elkaar, dan houdt de P-laag in het midden de stroom tegen. Een klein stroompje in de P-laag (de basis) opent de weg. Dat is jouw NPN-transistor.', 'Put N, P and N against each other and the P layer in the middle stops the current. A small current into the P layer (the base) opens the way. That is your NPN transistor.'] },
      { h: ['Waarom niet thuis?', 'Why not at home?'], p: ['De eerste transistor (1947) was een stukje germanium met twee gouden puntjes erop. Zo één nabouwen lukt thuis bijna nooit: je hebt heel zuiver kristal nodig, en stoffen die giftig zijn. Een fabriek werkt in lucht die schoner is dan in een operatiekamer.', 'The first transistor (1947) was a piece of germanium with two gold points on it. Rebuilding one at home almost never works: you need very pure crystal, and substances that are poisonous. A factory works in air cleaner than an operating theatre.'] },
    ],
    widget: { w: 'doping', h: ['Proefje: leg de laagjes', 'Try it: stack the layers'], p: ['Tik op een laagje om het N of P te maken. Kijk of er een stroomdeurtje ontstaat dat je met de basis open kunt zetten.', 'Tap a layer to make it N or P. See whether you get a valve that you can open with the base.'], goal: ['Maak een NPN-stroomdeurtje.', 'Make an NPN valve.'] },
    quiz: [
      { q: ['Waar wordt silicium van gemaakt?', 'What is silicon made from?'], opts: [['Zand', 'Sand'], ['Koper', 'Copper'], ['Plastic', 'Plastic']], a: 0, why: ['Zand is vooral siliciumoxide.', 'Sand is mostly silicon oxide.'] },
      { q: ['Wat is doteren?', 'What is doping?'], opts: [['Een heel klein beetje van een andere stof toevoegen', 'Adding a tiny bit of another substance'], ['Het silicium smelten', 'Melting the silicon'], ['Er draadjes aan solderen', 'Soldering wires to it']], a: 0, why: ['Fosfor maakt N, boor maakt P.', 'Phosphorus makes N, boron makes P.'] },
      { q: ['Welke laag is de basis in een NPN-stroomdeurtje?', 'Which layer is the base in an NPN valve?'], opts: [['De P-laag in het midden', 'The P layer in the middle'], ['De bovenste N-laag', 'The top N layer'], ['De onderste N-laag', 'The bottom N layer']], a: 0, why: ['Een stroompje in de middelste laag opent de weg tussen de twee N-lagen.', 'A small current in the middle layer opens the way between the two N layers.'] },
    ],
  },
  {
    slug: 'diep-zo-maak-je-een-chip',
    title: ['Zo maak je een chip', 'How a chip is made'],
    goal: ['Zie hoe er miljarden stroomdeurtjes op één chip passen, met licht als stempel.', 'See how billions of valves fit on one chip, using light as a stamp.'],
    learn: ['Een chip wordt laag voor laag gemaakt door licht door een masker te schijnen, zoals een stempel.', 'A chip is made layer by layer by shining light through a mask, like a stamp.'],
    built: { slug: 'het-geheime-slot', what: ['In de 74HC08 van het geheime slot zitten vier EN-poorten (AND). Die zijn zo gemaakt.', 'The 74HC08 of the secret lock holds four AND gates. They were made like this.'] },
    cards: [
      { h: ['Een plak silicium', 'A slice of silicon'], p: ['Een fabriek zaagt een staaf zuiver silicium in dunne ronde plakken (wafers), zo groot als een bord. Op één plak komen honderden chips naast elkaar.', 'A factory saws a rod of pure silicon into thin round slices (wafers), as big as a plate. Hundreds of chips go side by side on one slice.'] },
      { h: ['Licht als stempel', 'Light as a stamp'], p: ['De plak krijgt een laagje dat verandert door licht. Licht schijnt door een masker met de tekening van één laag, net als een stempel. Wat belicht is, wordt weggespoeld of gedoteerd. Dat heet lithografie.', 'The slice gets a coating that changes in light. Light shines through a mask with the drawing of one layer, just like a stamp. What is lit gets washed away or doped. That is called lithography.'] },
      { h: ['Tientallen lagen', 'Dozens of layers'], p: ['Eerst de stroomdeurtjes, daarna laag op laag de draadjes ertussen, van koper. Een moderne chip gaat door honderden van die stappen. Een van de machines die het licht maakt, komt uit Nederland.', 'First the valves, then layer upon layer the wires between them, made of copper. A modern chip goes through hundreds of those steps. One of the machines that makes the light comes from the Netherlands.'] },
    ],
    widget: { w: 'shrink', h: ['Proefje: steeds kleiner', 'Try it: ever smaller'], p: ['Schuif door de jaren. Kijk hoeveel stroomdeurtjes er in één processor zitten.', 'Slide through the years. See how many valves there are in one processor.'], goal: ['Ga naar een processor met meer dan een miljard stroomdeurtjes.', 'Go to a processor with more than a billion valves.'] },
    quiz: [
      { q: ['Hoe komt de tekening van een laag op de chip?', 'How does the drawing of a layer get onto the chip?'], opts: [['Licht schijnt door een masker, zoals een stempel', 'Light shines through a mask, like a stamp'], ['Iemand tekent het met een heel dunne pen', 'Someone draws it with a very thin pen'], ['Een robot legt elk stroomdeurtje neer', 'A robot places every valve']], a: 0, why: ['Met licht maak je in één keer miljarden stroomdeurtjes tegelijk.', 'With light you make billions of valves at once.'] },
      { q: ['Hoeveel stroomdeurtjes had de eerste processor op één chip, in 1971?', 'How many valves did the first processor on one chip have, in 1971?'], opts: [['Ongeveer 2.300', 'About 2,300'], ['Ongeveer een miljard', 'About a billion'], ['Acht', 'Eight']], a: 0, why: ['Vandaag zijn het er tientallen miljarden.', 'Today there are tens of billions.'] },
      { q: ['Waarom passen er steeds meer stroomdeurtjes op een chip?', 'Why do more and more valves fit on a chip?'], opts: [['Ze worden steeds kleiner gemaakt', 'They are made smaller and smaller'], ['Chips worden zo groot als een boek', 'Chips become as big as a book'], ['Ze worden op elkaar gestapeld als blokken', 'They are stacked like blocks']], a: 0, why: ['Met fijner licht teken je kleinere stroomdeurtjes.', 'With finer light you draw smaller valves.'] },
    ],
  },
  {
    slug: 'diep-zo-werkt-een-lettervenster',
    title: ['Zo werkt het glas van het lettervenster', 'How the glass of the letter window works'],
    goal: ['Zie hoe vloeibaar kristal en twee lichtfilters puntjes donker of licht maken, en waarom je dat glas niet zelf maakt.', 'See how liquid crystal and two light filters make dots dark or light, and why you do not make that glass yourself.'],
    learn: ['Een puntje van het lettervenster (LCD) is licht zonder spanning en donker met spanning, omdat het kristal het licht wel of niet meedraait.', 'A dot of the letter window (LCD) is light without voltage and dark with voltage, because the crystal does or does not turn the light along.'],
    built: { slug: 'het-lettervenster', what: ['Je LCD1602 liet letters zien. Elke letter is een vakje van 5 bij 8 puntjes, en elk puntje werkt zo.', 'Your LCD1602 showed letters. Each letter is a box of 5 by 8 dots, and each dot works like this.'] },
    cards: [
      { h: ['Licht dat golft in één richting', 'Light that waves in one direction'], p: ['Een lichtfilter (polarisatiefilter) laat alleen licht door dat in één richting golft, zoals een hek met staande latten. Zet je een tweede filter er dwars op, dan komt er niets meer door: zwart.', 'A light filter (polarising filter) only lets through light that waves in one direction, like a fence with upright slats. Put a second filter across it and nothing gets through: black.'] },
      { h: ['Vloeibaar kristal draait het licht', 'Liquid crystal turns the light'], p: ['Tussen de twee filters zit een dun laagje vloeibaar kristal: staafjes die als een wenteltrap liggen. Ze draaien het licht een kwartslag mee, zodat het toch door het tweede filter kan. Het puntje is licht.', 'Between the two filters there is a thin layer of liquid crystal: little rods lying like a spiral staircase. They turn the light a quarter turn, so it can get through the second filter after all. The dot is light.'] },
      { h: ['Spanning zet de staafjes recht', 'Voltage straightens the rods'], p: ['Op het glas zitten doorzichtige draadjes. Zet je er spanning op, dan gaan de staafjes rechtop staan en draaien ze het licht niet meer. Het tweede filter houdt het tegen: het puntje wordt donker.', 'There are see-through wires on the glass. Put voltage on them and the rods stand up straight and no longer turn the light. The second filter stops it: the dot turns dark.'] },
      { h: ['Waarom niet thuis?', 'Why not at home?'], p: ['Het laagje kristal is dunner dan een haar en moet tussen twee glasplaten met doorzichtige draadjes, zonder stofje ertussen. Dat gebeurt in een fabriek. De chip achter het glas (HD44780) zet voor elke letter de juiste puntjes onder spanning.', 'The crystal layer is thinner than a hair and has to sit between two glass plates with see-through wires, without a speck of dust. That happens in a factory. The chip behind the glass (HD44780) puts the right dots under voltage for each letter.'] },
    ],
    widget: { w: 'lcd', h: ['Proefje: teken een letter met spanning', 'Try it: draw a letter with voltage'], p: ['Tik op een puntje om er spanning op te zetten. Haal ook eens het bovenste filter weg en kijk wat er gebeurt.', 'Tap a dot to put voltage on it. Also try taking away the top filter and see what happens.'], goal: ['Maak de letter L, met het bovenste filter erop.', 'Make the letter L, with the top filter on.'] },
    quiz: [
      { q: ['Wat gebeurt er met een puntje als je er spanning op zet?', 'What happens to a dot when you put voltage on it?'], opts: [['Het wordt donker', 'It turns dark'], ['Het gaat zelf licht geven', 'It starts giving off light itself'], ['Er gebeurt niets', 'Nothing happens']], a: 0, why: ['De staafjes gaan rechtop staan, draaien het licht niet meer, en het tweede filter houdt het tegen.', 'The rods stand up, no longer turn the light, and the second filter stops it.'] },
      { q: ['Waarom heeft het lettervenster een lampje achter het glas?', 'Why does the letter window have a light behind the glass?'], opts: [['Het kristal geeft zelf geen licht, het laat het alleen door of niet', 'The crystal gives no light itself, it only lets it through or not'], ['Om het kristal warm te houden', 'To keep the crystal warm'], ['Om de letters te tellen', 'To count the letters']], a: 0, why: ['Een LCD is als een raam met luikjes: het licht komt van achteren (of van buiten).', 'An LCD is like a window with shutters: the light comes from behind (or from outside).'] },
      { q: ['Wat zie je als het bovenste filter er niet op zit?', 'What do you see when the top filter is missing?'], opts: [['Niets: alle puntjes zijn even licht', 'Nothing: all dots are equally light'], ['Alles is zwart', 'Everything is black'], ['De letters in kleur', 'The letters in colour']], a: 0, why: ['Het kristal draait het licht wel of niet, maar zonder tweede filter merk je dat niet.', 'The crystal does or does not turn the light, but without the second filter you cannot tell.'] },
    ],
  },
  {
    slug: 'diep-zo-onthoudt-een-eeprom',
    title: ['Zo onthoudt een EEPROM zonder stroom', 'How an EEPROM remembers without power'],
    goal: ['Zie hoe een geheugenvakje elektronen opsluit op een zwevende poort, zodat je programma blijft staan als de stroom eraf gaat.', 'See how a memory box locks electrons up on a floating gate, so your program stays when the power goes off.'],
    learn: ['Een EEPROM-vakje is een stroomdeurtje met een extra poort die nergens aan vastzit. Elektronen die daar opzitten blijven jaren zitten.', 'An EEPROM box is a valve with an extra gate that is connected to nothing. Electrons that sit on it stay there for years.'],
    built: { slug: 'geheugen-dat-blijft', what: ['Je AT28C256 hield je programma vast, ook toen je de stroom eraf haalde. Elk van zijn 262 144 vakjes werkt zo.', 'Your AT28C256 kept your program, even when you took the power away. Each of its 262,144 boxes works like this.'] },
    cards: [
      { h: ['Een stroomdeurtje met een extra poort', 'A valve with an extra gate'], p: ['In een EEPROM is elk vakje één stroomdeurtje (transistor). Tussen de knop die het deurtje opent en het silicium zit een extra plaatje: de zwevende poort. Het zit helemaal ingepakt in glasachtig isolatiemateriaal en raakt nergens aan.', 'In an EEPROM every box is one valve (transistor). Between the control that opens the valve and the silicon sits an extra plate: the floating gate. It is completely wrapped in glass-like insulation and touches nothing.'] },
      { h: ['Schrijven: elektronen erdoor duwen', 'Writing: pushing electrons through'], p: ['Met een hoge spanning (ongeveer 12 volt, die de chip zelf maakt) duw je elektronen door het heel dunne isolatielaagje op de zwevende poort. Dat heet tunnelen. Daarom duurt schrijven veel langer dan lezen: een paar duizendste seconde.', 'With a high voltage (about 12 volts, which the chip makes itself) you push electrons through the very thin insulating layer onto the floating gate. That is called tunnelling. That is why writing takes much longer than reading: a few thousandths of a second.'] },
      { h: ['Lezen: gaat het deurtje open?', 'Reading: does the valve open?'], p: ['Zitten er elektronen op de zwevende poort, dan duwen die tegen en gaat het deurtje niet open: de chip leest 0. Is de poort leeg, dan gaat het wel open: 1. De elektronen kunnen er niet af, ook zonder stroom, wel tien jaar of langer.', 'If there are electrons on the floating gate, they push back and the valve does not open: the chip reads 0. If the gate is empty, it does open: 1. The electrons cannot get off, even without power, for ten years or more.'] },
      { h: ['Waarom niet thuis?', 'Why not at home?'], p: ['Het isolatielaagje is maar een paar nanometer dik: een paar tientallen atomen. Alleen een chipfabriek kan dat maken. Je usb-stick en de opslag in je telefoon (flash) werken op precies dezelfde manier.', 'The insulating layer is only a few nanometres thick: a few dozen atoms. Only a chip factory can make that. Your USB stick and the storage in your phone (flash) work in exactly the same way.'] },
    ],
    widget: { w: 'eeprom', h: ['Proefje: haal de stroom eraf', 'Try it: switch the power off'], p: ['Links een vakje van het werkgeheugen (SRAM), rechts een vakje van de EEPROM. Schrijf een bit, zet de stroom uit en weer aan, en lees wat er over is.', 'On the left a box of working memory (SRAM), on the right a box of the EEPROM. Write a bit, switch the power off and on again, and read what is left.'], goal: ['Schrijf een 0, zet de stroom uit en weer aan, en lees in de EEPROM nog steeds 0.', 'Write a 0, switch the power off and on again, and still read 0 in the EEPROM.'] },
    quiz: [
      { q: ['Waar blijven de elektronen in een EEPROM-vakje zitten?', 'Where do the electrons stay in an EEPROM box?'], opts: [['Op de zwevende poort, ingepakt in isolatie', 'On the floating gate, wrapped in insulation'], ['In de batterij', 'In the battery'], ['In de draadjes van het prikbord', 'In the wires of the breadboard']], a: 0, why: ['De zwevende poort raakt nergens aan, dus de elektronen kunnen er niet weg.', 'The floating gate touches nothing, so the electrons cannot get away.'] },
      { q: ['Wat leest de chip als er elektronen op de zwevende poort zitten?', 'What does the chip read when there are electrons on the floating gate?'], opts: [['0, want het deurtje gaat niet open', '0, because the valve does not open'], ['1, want er is lading', '1, because there is charge'], ['Niets, het vakje is stuk', 'Nothing, the box is broken']], a: 0, why: ['De elektronen duwen tegen, zodat het stroomdeurtje dicht blijft.', 'The electrons push back, so the valve stays closed.'] },
      { q: ['Waarom vergeet het werkgeheugen (SRAM) alles als de stroom eraf gaat?', 'Why does working memory (SRAM) forget everything when the power goes off?'], opts: [['Het houdt zijn bit vast met stroomdeurtjes die stroom nodig hebben', 'It holds its bit with valves that need power'], ['Het wordt te koud', 'It gets too cold'], ['De EEPROM wist het', 'The EEPROM erases it']], a: 0, why: ['Een SRAM-vakje is een vasthouder zoals je geheugenvakje: zonder stroom valt hij om.', 'An SRAM box is a holder like your memory box: without power it falls over.'] },
    ],
  },
];
