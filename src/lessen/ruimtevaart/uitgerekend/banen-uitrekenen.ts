import { les } from '../../les.ts';

export default les({
  slug: "ruimte-reken-banen-uitrekenen",
  titel: ["Banen uitrekenen", "Working out orbits"],
  doel: ["Reken uit hoe snel iets in een baan moet gaan en hoe lang een rondje duurt, met de regel van Kepler.", "Work out how fast something has to go in an orbit and how long a lap takes, with Kepler’s rule."],
  leer: ["Hoe hoger een baan, hoe langzamer je erin gaat en hoe langer een rondje duurt. Kepler vond er een vaste regel voor: maak je de afstand tot het midden 4 keer zo groot, dan duurt een rondje 8 keer zo lang. Met die regel reken je elke baan uit, van het ruimtestation tot de maan.", "The higher an orbit, the slower you go in it and the longer a lap takes. Kepler found a fixed rule for it: if you make the distance to the centre 4 times as large, a lap takes 8 times as long. With that rule you work out every orbit, from the space station to the Moon."],
  kaarten: [
    {
      kop: ["Hoe hoger, hoe langzamer", "The higher, the slower"],
      tekst: ["Het ruimtestation vliegt op 400 kilometer hoogte met bijna 28.000 kilometer per uur en gaat in anderhalf uur rond de aarde. De maan staat 1000 keer verder weg en doet over een rondje bijna een maand. Hoe verder weg, hoe zwakker de aarde trekt, en hoe langzamer je hoeft te gaan om niet te vallen. Vergelijk het met een steen aan een touwtje: trek je hard, dan moet hij snel rondgaan; laat je het touw vieren, dan mag het rustiger.", "The space station flies at 400 kilometres altitude at almost 28,000 kilometres per hour and goes round the Earth in an hour and a half. The Moon is 1000 times further away and takes almost a month per lap. The further away, the weaker the Earth pulls, and the slower you have to go not to fall. Compare it with a stone on a string: if you pull hard, it has to go round fast; if you let the string out, it can go more gently."],
      bouwer: ["Reken altijd vanaf het midden van de aarde, niet vanaf de grond. Het ruimtestation zit op 6.400 + 400 = 6.800 kilometer van het midden. Een satelliet die precies één dag over een rondje doet, zit op 42.164 kilometer: die lijkt stil te staan boven één plek.", "Always calculate from the centre of the Earth, not from the ground. The space station is 6,400 + 400 = 6,800 kilometres from the centre. A satellite that takes exactly one day per lap is at 42,164 kilometres: it seems to stand still above one spot."],
      maker: ["De snelheid in een cirkelbaan is de wortel uit G × M ÷ r, met M de massa van de aarde en G de zwaartekrachtconstante. Voor de aarde is G × M bijna 400.000 kubieke kilometer per seconde in het kwadraat. Op 6.800 kilometer geeft dat de wortel uit 58,6: 7,66 kilometer per seconde. Op 42.164 kilometer nog maar 3,07.", "The speed in a circular orbit is the square root of G × M ÷ r, with M the mass of the Earth and G the gravitational constant. For the Earth G × M is almost 400,000 cubic kilometres per second squared. At 6,800 kilometres that gives the square root of 58.6: 7.66 kilometres per second. At 42,164 kilometres only 3.07."]
    },
    {
      kop: ["De regel van Kepler", "Kepler’s rule"],
      tekst: ["Johannes Kepler zag rond 1619 een vaste regel in de banen van de planeten. Neem de afstand drie keer met zichzelf maal, en de tijd van een rondje twee keer. Dan krijg je bij elke planeet dezelfde verhouding. Zijn regel geldt ook voor alles wat om de aarde draait. Het bijzondere is dat het niet uitmaakt hoe zwaar iets is. Een schroefje en een ruimtestation op dezelfde hoogte doen precies even lang over een rondje.", "Around 1619 Johannes Kepler saw a fixed rule in the orbits of the planets. Multiply the distance by itself three times, and the time of a lap twice. Then you get the same ratio for every planet. His rule also applies to everything that circles the Earth. The remarkable thing is that it does not matter how heavy something is. A tiny screw and a space station at the same height take exactly the same time for one lap."],
      bouwer: ["Praktisch: maak je de afstand 4 keer zo groot, dan is de afstand tot de derde macht 64 keer zo groot. De tijd tot de tweede macht ook, dus de tijd zelf 8 keer. Bij 9 keer zo ver duurt een rondje 27 keer zo lang.", "In practice: if you make the distance 4 times as large, the distance to the third power is 64 times as large. The time to the second power too, so the time itself 8 times. At 9 times as far a lap takes 27 times as long."],
      maker: ["De volledige regel: T = 2π × wortel(r³ ÷ (G × M)). Hij volgt uit de wet van de zwaartekracht van Newton, die er later een verklaring voor gaf. Met één baan van een maan kun je zo de massa van een planeet wegen, zonder er ooit te komen.", "The full rule: T = 2π × square root(r³ ÷ (G × M)). It follows from Newton’s law of gravity, which later explained it. With one orbit of a moon you can weigh a planet that way, without ever going there."]
    },
    {
      kop: ["Een ellips in plaats van een cirkel", "An ellipse instead of a circle"],
      tekst: ["De meeste banen zijn geen cirkels maar een beetje uitgerekt: een ellips. Op het laagste punt gaat een satelliet het snelst, op het hoogste punt het langzaamst. Een komeet gaat zelfs vlak langs de zon razendsnel en ver weg heel langzaam. Je kent dat van een schommel: onderin heb je de meeste vaart, bovenin sta je bijna stil. Hoogte en snelheid worden steeds in elkaar omgezet. Er gaat onderweg niets verloren, dus het blijft jaar na jaar zo doorgaan.", "Most orbits are not circles but a little stretched: an ellipse. At the lowest point a satellite goes fastest, at the highest point slowest. A comet even goes incredibly fast close to the Sun and very slowly far away. You know this from a swing: at the bottom you have the most speed, at the top you almost stand still. Height and speed keep turning into each other. Nothing is lost along the way, so it goes on like that year after year."],
      bouwer: ["Voor de regel van Kepler gebruik je bij een ellips het gemiddelde van de laagste en de hoogste afstand. Een stoot naar voren op het laagste punt tilt het hoogste punt op; een stoot naar achteren laat het zakken.", "For Kepler’s rule with an ellipse you use the average of the lowest and highest distance. A burn forwards at the lowest point raises the highest point; a burn backwards lowers it."],
      maker: ["In een ellips geldt de vis-vivavergelijking: v² = G × M × (2 ÷ r − 1 ÷ a), met a de halve lange as. Daaruit volgt dat een stoot het effect heeft aan de andere kant van de baan. Daarom stoten satellieten op het laagste punt om hoger te komen, en een halve baan later nog een keer om de baan rond te maken.", "In an ellipse the vis-viva equation holds: v² = G × M × (2 ÷ r − 1 ÷ a), with a the semi-major axis. From that it follows that a burn has its effect on the other side of the orbit. That is why satellites burn at the lowest point to go higher, and half an orbit later once more to make the orbit round."]
    },
    {
      kop: ["Lucht remt lage banen af", "Air slows down low orbits"],
      tekst: ["Ook op 400 kilometer hoogte is er nog een heel klein beetje lucht. Die remt het ruimtestation steeds iets af. Zonder bijsturen zou het in een paar jaar dalen en verbranden. Daarom geeft het een paar keer per jaar een duwtje met zijn motoren. Vreemd genoeg gaat een satelliet die zakt niet langzamer maar sneller: lager bij de aarde is de baan korter en trekt de aarde harder. Zo valt hij aan het eind steeds vlugger rond, tot de lucht hem laat gloeien.", "Even at 400 kilometres altitude there is still a tiny bit of air. It keeps slowing the space station down a little. Without corrections it would sink and burn up within a few years. That is why it gives a push with its engines a few times a year. Oddly enough a sinking satellite does not go slower but faster: closer to the earth the orbit is shorter and the earth pulls harder. So at the end it falls round ever more quickly, until the air makes it glow."],
      bouwer: ["Hoe hoger, hoe minder lucht: op 800 kilometer blijft een satelliet tientallen jaren hangen, op 36.000 kilometer bijna voor altijd. Als de zon actief is, zet de bovenste lucht uit en remt hij lage satellieten sneller af.", "The higher, the less air: at 800 kilometres a satellite stays up for decades, at 36,000 kilometres almost forever. When the Sun is active, the upper air expands and slows low satellites down faster."],
      maker: ["Het ruimtestation zakt zonder bijsturen zo’n 2 kilometer per maand. In 2022 verloor een groep nieuwe satellieten er tientallen door een zonnestorm die de lucht opblies. Daarom laat men oude satellieten nu expres laag beginnen of aan het eind dalen, zodat ze binnen vijf jaar opbranden en geen ruimteafval worden.", "Without correcting, the space station sinks about 2 kilometres per month. In 2022 a group of new satellites lost dozens because of a solar storm that inflated the air. That is why old satellites are now deliberately started low or lowered at the end, so they burn up within five years and do not become space junk."]
    },
    {
      kop: ["Een baan rekenen is voorspellen", "Calculating an orbit is predicting"],
      tekst: ["Omdat de regels zo vast zijn, weet je jaren vooruit waar een satelliet of planeet zal zijn. Daarom kun je een zonsverduistering eeuwen vooruit voorspellen, en weet een grondstation precies wanneer het een satelliet boven de horizon ziet komen. Je kunt het zelf nakijken. Er zijn websites die voor jouw woonplaats uitrekenen wanneer het ruimtestation overkomt, tot op de minuut. Kijk op die tijd omhoog, en daar gaat een felle stip.", "Because the rules are so fixed, you know years ahead where a satellite or planet will be. That is why you can predict a solar eclipse centuries ahead, and why a ground station knows exactly when it will see a satellite come over the horizon. You can check it yourself. There are websites that work out for your town when the space station passes over, to the minute. Look up at that time, and there goes a bright dot."],
      bouwer: ["Voor een satelliet worden zes getallen bijgehouden die samen de baan beschrijven: hoe groot, hoe uitgerekt, hoe scheef, en waar hij nu is. Wie die getallen heeft, kan de baan zelf uitrekenen.", "For a satellite six numbers are kept that together describe the orbit: how large, how stretched, how tilted, and where it is now. Anyone who has those numbers can work out the orbit themselves."],
      maker: ["De aarde is niet precies rond: aan de evenaar dikker. Daardoor draait het vlak van een schuine baan langzaam. Dat gebruikt men voor zonsynchrone banen: het vlak draait precies één keer per jaar mee, zodat een satelliet elke plek altijd op dezelfde tijd van de dag ziet, met hetzelfde licht.", "The Earth is not exactly round: thicker at the equator. Because of that the plane of a tilted orbit slowly turns. That is used for sun-synchronous orbits: the plane turns exactly once per year, so a satellite always sees every place at the same time of day, with the same light."]
    },
    {
      kop: ["Als er drie aan elkaar trekken", "When three pull at each other"],
      tekst: ["De regel van Kepler werkt perfect zolang er maar twee voorwerpen zijn, zoals de aarde en een satelliet. Maar de Maan en de zon trekken ook een beetje mee. Met drie of meer voorwerpen bestaat er geen eenvoudige formule meer. Dan rekent een computer de baan in heel kleine stapjes uit: waar staat alles nu, hoe hard trekken ze aan elkaar, waar staan ze een paar seconden later?", "Kepler’s rule works perfectly as long as there are only two objects, like the Earth and a satellite. But the Moon and the sun also pull a little. With three or more objects there is no simple formula any more. Then a computer works out the orbit in very small steps: where is everything now, how hard do they pull at each other, where will they be a few seconds later?"],
      bouwer: ["Er zijn wel een paar bijzondere plekken waar de krachten precies in evenwicht zijn. Een sonde daar draait mee met de aarde om de zon, zonder dat hij wegdrijft. James Webb staat op zo’n plek. Kleine foutjes groeien daar wel, dus af en toe bijsturen blijft nodig.", "There are a few special places where the forces are exactly in balance. A probe there turns with the Earth around the sun without drifting away. James Webb sits at such a place. Small errors do grow there, so steering now and then remains necessary."],
      maker: ["Dit is het drielichamenprobleem; Poincaré liet rond 1890 zien dat het in het algemeen geen gesloten oplossing heeft en chaotisch kan zijn. Banen worden numeriek geïntegreerd, bijvoorbeeld met Runge-Kutta-methoden, met storingen door de afplatting van de aarde, de Maan, de zon en de stralingsdruk. Er zijn vijf Lagrangepunten; L1, L2 en L3 zijn instabiel, L4 en L5 stabiel.", "This is the three-body problem; around 1890 Poincaré showed that in general it has no closed solution and can be chaotic. Orbits are integrated numerically, for example with Runge-Kutta methods, with perturbations from the flattening of the Earth, the Moon, the sun and radiation pressure. There are five Lagrange points; L1, L2 and L3 are unstable, L4 and L5 stable."]
    }
  ],
  proef: {
    w: "ruimte-kepler",
    kop: ["Hoe lang duurt een rondje?", "How long does a lap take?"],
    tekst: ["Je ziet hoeveel keer zo ver van het midden de nieuwe baan is. Hoeveel keer zo lang duurt een rondje?", "You see how many times as far from the centre the new orbit is. How many times as long does a lap take?"],
    opdracht: ["Reken alle vier goed uit.", "Work out all four correctly."]
  },
  vragen: [
    {
      q: ["Een satelliet gaat naar een baan die 4 keer zo ver van het midden van de aarde is. Hoe lang duurt een rondje?", "A satellite moves to an orbit 4 times as far from the centre of the Earth. How long does a lap take?"],
      opts: [
        ["8 keer zo lang", "8 times as long"],
        ["4 keer zo lang", "4 times as long"],
        ["16 keer zo lang", "16 times as long"],
        ["2 keer zo lang", "2 times as long"]
      ],
      a: 0,
      why: ["4 tot de derde macht is 64, en de wortel daaruit is 8.", "4 to the third power is 64, and the square root of that is 8."]
    },
    {
      q: ["Waarom reken je vanaf het midden van de aarde en niet vanaf de grond?", "Why do you calculate from the centre of the Earth and not from the ground?"],
      opts: [
        ["De aarde trekt alsof al haar massa in het midden zit", "The Earth pulls as if all its mass is in the centre"],
        ["Omdat de grond overal even hoog ligt op de aarde", "Because the ground is equally high everywhere on Earth"],
        ["Omdat satellieten vanaf het midden worden gelanceerd", "Because satellites are launched from the centre"],
        ["Omdat de lucht bij de grond de berekening verstoort", "Because the air near the ground disturbs the calculation"]
      ],
      a: 0,
      why: ["Voor de zwaartekracht telt de afstand tot het midden.", "For gravity the distance to the centre counts."]
    },
    {
      q: ["Wat is waar over een baan die een ellips is? Kies er twee.", "What is true about an orbit that is an ellipse? Choose two."],
      opts: [
        ["Op het laagste punt gaat de satelliet het snelst", "At the lowest point the satellite goes fastest"],
        ["Een stoot op het laagste punt tilt het hoogste punt op", "A burn at the lowest point raises the highest point"],
        ["De snelheid is overal in de baan precies gelijk", "The speed is exactly the same everywhere in the orbit"],
        ["Een ellips kan alleen om de zon, niet om de aarde", "An ellipse can only go around the Sun, not around the Earth"]
      ],
      a: [
        0,
        1
      ],
      why: ["Dichtbij gaat hij snel, ver weg langzaam.", "Close by it goes fast, far away slowly."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Hoe hoger de baan, hoe langzamer de satelliet en hoe langer een rondje.", "The higher the orbit, the slower the satellite and the longer a lap."],
    ["Kepler: 4 keer zo ver van het midden is 8 keer zo lang per rondje.", "Kepler: 4 times as far from the centre is 8 times as long per lap."],
    ["Een stoot op het laagste punt tilt het hoogste punt op.", "A burn at the lowest point raises the highest point."]
  ]
});
