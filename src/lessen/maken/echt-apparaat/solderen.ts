import { les } from '../../les.ts';

export default les({
  slug: "maak-solderen",
  titel: ["Solderen", "Soldering"],
  doel: ["Ontdek hoe je onderdelen met een druppel metaal vastzet, en hoe je ziet of het goed zit.", "Discover how to fix parts in place with a drop of metal, and how to see whether it is right."],
  leer: ["Op een prikbord kan alles losraken. Met solderen maak je een verbinding die blijft: je maakt twee stukjes metaal heet en laat er tin tussen vloeien. Goed verwarmen is het hele geheim. De bout is gloeiend heet, dus een vaste plek, een houder en frisse lucht horen erbij.", "On a breadboard everything can come loose. With soldering you make a connection that stays: you heat two pieces of metal and let solder flow in between. Heating properly is the whole secret. The iron is very hot, so a fixed place, a stand and fresh air belong with it."],
  kaarten: [
    {
      kop: ["Waarom je iets vastsoldeert", "Why you solder something"],
      tekst: ["Een prikbord is fijn om te proberen. Maar stop je je apparaat in een tas, dan schiet er zo een draadje los. Met solderen zet je onderdelen echt vast. Je smelt een beetje metaal tussen het pootje en het koper. Als het afkoelt, zit het vast én kan er stroom door. Je lijmt dus niet, je maakt een brug van metaal. Daarom kun je zo’n plaatje schudden, meenemen en jaren later nog aanzetten.", "A breadboard is great for trying things. But if you put your device in a bag, a wire easily comes loose. With soldering you really fix parts in place. You melt a little metal between the leg and the copper. When it cools, it is fixed and current can flow through it. So you are not gluing, you are making a bridge of metal. That is why you can shake such a board, carry it and still switch it on years later."],
      bouwer: ["Dat metaal heet soldeer: een mengsel van vooral tin met een beetje koper of zilver. Het is geen lijm. Het tin gaat een dun laagje aan met het koper eronder, zodat de twee echt één geheel worden. Daarom moet het koper schoon zijn.", "That metal is called solder: a mixture of mostly tin with a little copper or silver. It is not glue. The tin forms a thin layer with the copper beneath it, so that the two really become one. That is why the copper must be clean."],
      maker: ["In dat dunne laagje ontstaat een verbinding van tin en koper (Cu₆Sn₅). Te kort verhit ontstaat het niet, te lang maakt het dik en bros. Loodvrij soldeer smelt rond 217 tot 227 graden, het oude tin-lood bij 183. In apparaten die je in Europa verkoopt, mag bijna geen lood meer zitten.", "In that thin layer a compound of tin and copper forms (Cu₆Sn₅). Heated too briefly it does not form, too long makes it thick and brittle. Lead-free solder melts around 217 to 227 degrees, the old tin-lead at 183. Devices sold in Europe may contain almost no lead any more."]
    },
    {
      kop: ["Eerst warm, dan tin", "First heat, then solder"],
      tekst: ["De meeste mensen smelten tin op de bout en smeren dat ergens op. Zo werkt het niet. Zet de punt van de bout tegen het pootje én het koper. Tel tot twee. Houd dan het tin ertegenaan, aan de andere kant. Het vloeit vanzelf naar de warmte toe. Haal eerst het tin weg, en pas daarna de bout. Blijf dan twee tellen stil, want beweeg je het terwijl het stolt, dan wordt het bergje dof en zwak.", "Most people melt solder on the iron and smear that somewhere. That does not work. Put the tip of the iron against both the leg and the copper. Count to two. Then hold the solder against it, on the other side. It flows towards the heat by itself. Take the tin away first, and only then the iron. Then keep still for two counts, because if you move it while it sets, the little mound turns dull and weak."],
      bouwer: ["In het soldeerdraad zit een kern van vloeimiddel (flux). Dat maakt het koper schoon terwijl je werkt; het is het rookje dat je ziet. Na een paar tellen is het op. Dan vloeit het tin slecht en trekt het piekjes. Neem in dat geval een klein beetje nieuw soldeerdraad, want daar zit weer vers vloeimiddel in.", "Inside the solder wire is a core of flux. It cleans the copper while you work; it is the wisp of smoke you see. After a few seconds it is used up. Then the solder flows badly and pulls into little spikes. In that case add a little new solder wire, because that contains fresh flux."],
      maker: ["Stel de bout in op zo’n 350 tot 400 graden, ver boven het smeltpunt. Dat is nodig omdat de punt afkoelt zodra hij het koper raakt. Een groot kopervlak trekt veel warmte weg: neem dan een dikkere punt in plaats van een hogere temperatuur, want te heet verbrandt de flux.", "Set the iron to about 350 to 400 degrees, far above the melting point. That is needed because the tip cools as soon as it touches the copper. A large copper area draws away a lot of heat: then use a thicker tip instead of a higher temperature, because too hot burns the flux."]
    },
    {
      kop: ["Goed, koud of een brug", "Good, cold or a bridge"],
      tekst: ["Kijk goed naar elk bergje. Een goede loopt aan de zijkant mooi hol omhoog, als een klein vulkaantje. Een bolletje dat er los bovenop ligt, is niet goed: het koper was te koud. Raken twee bergjes elkaar, dan heb je een brug gemaakt. Bij beide is de oplossing hetzelfde: opnieuw warm maken. Een brug trek je open door de schone punt er langzaam doorheen te halen. Kijk met een vergrootglas of met de camera van je telefoon.", "Look closely at each little hill. A good one rises with nicely hollow sides, like a tiny volcano. A ball that sits loosely on top is not good: the copper was too cold. If two hills touch, you have made a bridge. The solution is the same for both: heat it again. You open a bridge by slowly drawing the clean tip through it. Look with a magnifying glass or your phone’s camera."],
      bouwer: ["Zo’n bolletje heet een koude las. Hij lijkt vast te zitten, maar werkt de ene keer wel en de andere keer niet. Verwarm hem opnieuw tot het tin echt vloeit. Een brug geeft kortsluiting. Die haal je weg met de punt van de bout of met een lintje koper.", "Such a ball is called a cold joint. It seems fixed, but works one time and not the next. Heat it again until the solder really flows. A bridge causes a short circuit. You remove it with the tip of the iron or with a ribbon of copper."],
      maker: ["Meet na met de pieptest van een multimeter, met de stroom eraf. Tussen pootje en spoor hoort hij te piepen (onder 1 ohm), tussen twee buren niet. Glans zegt minder dan vroeger: loodvrij tin wordt vaak vanzelf mat. Let dus op de vorm, niet op de kleur.", "Check with the beep test of a multimeter, with the power off. Between leg and track it should beep (under 1 ohm), between two neighbours it should not. Shine says less than it used to: lead-free solder often turns dull by itself. So look at the shape, not the colour."]
    },
    {
      kop: ["Veilig werken", "Working safely"],
      tekst: ["De punt is heter dan een oven en je ziet dat niet. Leg de bout dus altijd in zijn houder, nooit op tafel. Pak nooit iets wat valt. Werk bij een open raam, zet een bril op en was na afloop je handen. Doe het de eerste keer samen met iemand die het al kan. Trek de stekker eruit als je klaar bent, en wacht een kwartier voor je hem opruimt. Zo wordt het een gewoonte.", "The tip is hotter than an oven and you cannot see it. So always put the iron in its stand, never on the table. Never catch something that falls. Work near an open window, wear glasses and wash your hands afterwards. The first time, do it together with someone who already can. Pull out the plug when you are done, and wait a quarter of an hour before you put it away. That way it becomes a habit."],
      bouwer: ["De rook komt van het vloeimiddel, niet van het tin. Hij prikkelt je longen, dus blaas hem weg of gebruik een kleine afzuiger. Soldeer nooit aan iets waar stroom op staat of waar een accu in zit. Verbrand je je toch, koel dan meteen met lauw stromend water.", "The smoke comes from the flux, not from the solder. It irritates your lungs, so blow it away or use a small extractor. Never solder on something that has power or a battery in it. If you do burn yourself, cool it right away with lukewarm running water."],
      maker: ["Oud soldeer bevat vaak 37 tot 40 procent lood. Lood verdampt nauwelijks bij 400 graden, maar blijft wel aan je vingers zitten. Kies dus loodvrij, eet er niet bij en houd een aparte plek. Kies soldeerdraad voor elektronica: vloeimiddel met zuur, voor waterleidingen, vreet later de sporen aan.", "Old solder often contains 37 to 40 percent lead. Lead hardly evaporates at 400 degrees, but it does stick to your fingers. So choose lead-free, do not eat while working and keep a separate place. Choose solder wire for electronics: acid flux, for water pipes, eats away the tracks later."]
    },
    {
      kop: ["Een fout is niet erg", "A mistake is no disaster"],
      tekst: ["Zit er een onderdeel verkeerd om? Dat kan er weer af. Je maakt het tin vloeibaar en zuigt het op met een pompje. Oefen eerst op een goedkoop pakketje met lampjes. Na twintig bergjes gaat het vanzelf, en de eerste vijf zijn bij iedereen lelijk. Eén ding helpt altijd: voor je soldeert nog één keer kijken of alles op de goede plek en de goede kant op zit. Dat kost tien tellen.", "Is a part the wrong way round? It can come off again. You make the solder liquid and suck it up with a little pump. Practise first on a cheap kit with lights. After twenty hills it goes by itself, and the first five are ugly for everyone. One thing always helps: before soldering, check once more that everything is in the right place and the right way round. It takes ten seconds."],
      bouwer: ["Met een lintje van gevlochten koper (zuiglitze) haal je de laatste resten weg: het tin trekt erin zoals water in een doek. Werk van laag naar hoog: eerst de platte onderdelen, dan de hoge. Dan ligt de plaat stil als je hem omdraait.", "With a ribbon of braided copper (solder wick) you remove the last bits: the solder is drawn in like water into a cloth. Work from low to high: first the flat parts, then the tall ones. Then the board lies still when you turn it over."],
      maker: ["Kleine onderdelen zonder pootjes (SMD) kunnen ook met de hand. De maat 0805 is 2,0 bij 1,25 millimeter: één kant vertinnen, vasthouden met een pincet, dan de andere kant. Maten als 0402 (1,0 bij 0,5 millimeter) laat je beter aan een machine of een hete plaat over.", "Small parts without legs (SMD) can be done by hand too. The size 0805 is 2.0 by 1.25 millimetres: tin one side, hold with tweezers, then the other side. Sizes such as 0402 (1.0 by 0.5 millimetres) are better left to a machine or a hot plate."]
    }
  ],
  proef: {
    w: "maak-solderen-p",
    kop: ["Proefje: een las maken", "Try it: making a joint"],
    tekst: ["Je soldeert één pootje vast. Wat doe je na elkaar?", "You solder one leg in place. What do you do one after the other?"],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom verwarm je eerst het pootje en het koper, en niet het tin?", "Why do you first heat the leg and the copper, and not the solder?"],
      opts: [
        ["Tin hecht alleen aan metaal dat heet genoeg is", "Solder only bonds to metal that is hot enough"],
        ["Tin smelt pas als het lang in de lucht hangt", "Solder only melts after hanging in the air for long"],
        ["Koper wordt van de warmte een stuk zachter", "Copper gets a lot softer from the heat"],
        ["De bout koelt anders helemaal niet meer af", "Otherwise the iron never cools down again"]
      ],
      a: 0,
      why: ["Valt heet tin op koud koper, dan ligt het er alleen maar bovenop: een koude las.", "If hot solder falls on cold copper, it only sits on top: a cold joint."]
    },
    {
      q: ["Twee bergjes tin raken elkaar. Wat is het gevaar?", "Two hills of solder touch. What is the danger?"],
      opts: [
        ["Er loopt stroom waar dat niet hoort", "Current flows where it should not"],
        ["De onderdelen worden te zwaar", "The parts become too heavy"],
        ["Het tin wordt nooit hard", "The solder never gets hard"],
        ["De printplaat gaat krom staan", "The circuit board bends"]
      ],
      a: 0,
      why: ["Dat is kortsluiting. Haal de brug weg voor je de stroom aanzet.", "That is a short circuit. Remove the bridge before you switch the power on."]
    },
    {
      q: ["Welke twee dingen horen bij veilig solderen?", "Which two things belong with safe soldering?"],
      opts: [
        ["De bout steeds in zijn houder zetten", "Always putting the iron in its stand"],
        ["Werken met frisse lucht", "Working with fresh air"],
        ["Een vallende bout snel opvangen", "Quickly catching a falling iron"],
        ["De accu er tijdens het solderen in laten", "Leaving the battery in while soldering"]
      ],
      a: [0, 1],
      why: ["Laat een vallende bout vallen. En haal altijd eerst de stroom en de accu eraf.", "Let a falling iron fall. And always remove power and battery first."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Solderen maakt een vaste verbinding waar stroom door kan.", "Soldering makes a fixed connection that current can pass through."],
    ["Verwarm pootje en koper eerst, dan vloeit het tin vanzelf.", "Heat leg and copper first, then the solder flows by itself."],
    ["Kijk naar de vorm: een hol bergje is goed, een bolletje niet.", "Look at the shape: a hollow hill is good, a ball is not."]
  ]
});
