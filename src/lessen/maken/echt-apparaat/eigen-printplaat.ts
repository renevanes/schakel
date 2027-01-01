import { les } from '../../les.ts';

export default les({
  slug: "maak-eigen-printplaat",
  titel: ["Je eigen printplaat tekenen", "Drawing your own circuit board"],
  doel: ["Ontdek hoe je van een wirwar van draadjes een plaatje maakt dat een fabriek voor je kan maken.", "Discover how to turn a tangle of wires into a board that a factory can make for you."],
  leer: ["Je tekent eerst wat met wat verbonden is, het schema. Daarna kies je van elk onderdeel de vorm op de plaat, leg je alles neer en trek je de lijnen. De computer kijkt mee of er niets te dicht op elkaar zit. Of je idee klopt, moet je zelf weten. Daarom test je eerst op een prikbord.", "You first draw what is connected to what, the schematic. Then you choose the shape of each part on the board, put everything in place and draw the lines. The computer checks that nothing is too close together. Whether your idea is right, you must know yourself. That is why you first test on a breadboard."],
  kaarten: [
    {
      kop: ["Van draadjes naar een schema", "From wires to a schematic"],
      tekst: ["Op je prikbord werkt alles. Nu wil je er een net plaatje van. Begin niet met de plaat, maar met een schema: een tekening die alleen laat zien wat met wat verbonden is. Hoe het er in het echt uitziet, maakt daarin nog niets uit. Het is als de kaart van de metro: die laat zien welke haltes verbonden zijn, niet hoe de tunnels echt lopen. Neem elke draad van je prikbord over en streep hem af.", "On your breadboard everything works. Now you want a neat board of it. Do not start with the board, but with a schematic: a drawing that only shows what is connected to what. How it looks in real life does not matter there yet. It is like a metro map: it shows which stops are connected, not how the tunnels really run. Copy every wire from your breadboard and tick it off."],
      bouwer: ["Elk onderdeel heeft in het schema een eigen tekentje en een naam, zoals R1 voor de eerste weerstand en U1 voor de eerste chip. Lijnen die elkaar kruisen, zijn alleen verbonden als er een stip op het kruispunt staat. Wat je hier vergeet, zit straks ook niet op de plaat.", "Every part has its own symbol and name in the schematic, such as R1 for the first resistor and U1 for the first chip. Lines that cross are only connected if there is a dot where they meet. What you forget here will not be on the board either."],
      maker: ["Elke groep pootjes die verbonden is, heet een net, en alle netten samen vormen de netlijst. Geef belangrijke netten een naam, zoals 3V3, GND of SDA. Een controle (ERC) vindt losse pinnen en twee uitgangen op één net. Voeg bij elke chip een ontkoppelcondensator van 100 nanofarad toe.", "Each group of connected legs is called a net, and all nets together form the netlist. Give important nets a name, such as 3V3, GND or SDA. A check (ERC) finds loose pins and two outputs on one net. Add a 100 nanofarad decoupling capacitor to each chip."]
    },
    {
      kop: ["De voetafdruk van een onderdeel", "The footprint of a part"],
      tekst: ["In het schema is een lampje een tekentje. Op de plaat heeft het echte gaatjes nodig, op de goede afstand. Dat patroon van gaatjes en stukjes koper heet de voetafdruk van een onderdeel. Kies je de verkeerde, dan past het onderdeel straks niet. Een goede truc: print de tekening op ware grootte op papier en leg het onderdeel erop. Steken de pootjes precies in de rondjes, dan zit je goed.", "In the schematic a light is a little symbol. On the board it needs real holes, at the right distance. That pattern of holes and bits of copper is called the footprint of a part. If you choose the wrong one, the part will not fit later. A good trick: print the drawing at full size on paper and lay the part on it. If the legs line up with the circles, you are fine."],
      bouwer: ["Eén chip bestaat vaak in vier of vijf maten: met lange pootjes die in een prikbord passen, of met korte, platte pootjes die dicht op elkaar staan. Kijk in het datablad welke jij hebt. Daar staat een tekening in met alle afstanden in millimeters.", "One chip often exists in four or five sizes: with long legs that fit a breadboard, or with short, flat legs close together. Look in the datasheet which one you have. It contains a drawing with all the distances in millimetres."],
      maker: ["De steek van een gewone chip met pootjes is 2,54 millimeter, een tiende inch, net als een prikbord. Kleinere behuizingen hebben 1,27, 0,65 of 0,5 millimeter. Let op pin 1: een gespiegelde voetafdruk is de beroemdste fout op een eerste plaat, en die zie je op papier meteen.", "The pitch of an ordinary chip with legs is 2.54 millimetres, a tenth of an inch, just like a breadboard. Smaller packages have 1.27, 0.65 or 0.5 millimetres. Mind pin 1: a mirrored footprint is the most famous mistake on a first board, and you see it on paper right away."]
    },
    {
      kop: ["Eerst schuiven, dan lijnen", "First shuffle, then lines"],
      tekst: ["Nu ligt alles op een hoop, met dunne elastiekjes ertussen. Die laten zien wat verbonden moet worden. Schuif en draai de onderdelen tot de elastiekjes zo kort mogelijk zijn en weinig kruisen. Pas dan teken je de echte lijnen. Goed schuiven is het halve werk. Begin met wat vast ligt, zoals de stekker aan de rand, en zet de rest eromheen. Zo zet je ook eerst de deur en het raam op een plattegrond, en dan pas de bank.", "Now everything lies in a heap, with thin rubber bands in between. They show what must be connected. Shift and turn the parts until the rubber bands are as short as possible and cross little. Only then do you draw the real lines. Good shuffling is half the work. Start with what is fixed, such as the plug at the edge, and put the rest around it. In a floor plan you also place the door and window first, and only then the sofa."],
      bouwer: ["Begin met wat vast ligt: de stekker aan de rand, de knop waar je vinger komt, het scherm bovenop. Zet daarna bij elkaar wat bij elkaar hoort. Kruisen twee lijnen toch, dan duikt er één via een gaatje naar de andere kant van de plaat.", "Start with what is fixed: the plug at the edge, the button where your finger goes, the screen on top. Then put together what belongs together. If two lines still cross, one of them dives through a small hole to the other side of the board."],
      maker: ["De elastiekjes heten de ratsnest. Leg voeding en massa eerst: brede sporen of een heel kopervlak voor massa. Voor signalen is 0,2 tot 0,25 millimeter breed ruim te maken door elke fabriek. Laat onder de antenne van een wifi-module het koper weg, anders zakt het bereik flink.", "The rubber bands are called the ratsnest. Lay power and ground first: wide tracks or a whole copper plane for ground. For signals 0.2 to 0.25 millimetres wide is easy for any factory. Leave out the copper under the antenna of a wifi module, otherwise the range drops a lot."]
    },
    {
      kop: ["De computer kijkt mee", "The computer checks along"],
      tekst: ["Het programma controleert je tekening. Liggen twee lijnen te dicht bij elkaar? Ben je een verbinding vergeten? Zit een gaatje te dicht op de rand? Je krijgt een lijstje en lost het op. Pas als het lijstje leeg is, ben je klaar. Het programma weet alleen niet of je idee klopt: verbind je in het schema plus met min, dan vindt het dat prima zolang de lijnen netjes liggen. Dat moet je zelf nakijken.", "The program checks your drawing. Are two lines too close together? Did you forget a connection? Is a hole too close to the edge? You get a list and solve it. Only when the list is empty are you finished. The program does not know whether your idea is right, though: if you connect plus to minus in the schematic, it is fine with that as long as the lines are neat. You have to check that yourself."],
      bouwer: ["Maar let op: de computer ziet alleen of de tekening bij het schema past. Zit de fout in het schema, dan tekent hij die netjes mee. Laat daarom iemand anders kijken, of leg je werk een nacht weg. Een lampje verkeerd om ziet geen programma.", "But mind: the computer only sees whether the drawing matches the schematic. If the mistake is in the schematic, it neatly draws that too. So let someone else look, or put your work away for a night. No program notices a light the wrong way round."],
      maker: ["Deze controle heet DRC (design rule check). Vul er de regels van je fabriek in, vaak minstens 0,15 millimeter spoor en ruimte en gaatjes vanaf 0,3 millimeter. Bekijk daarna de uitvoerbestanden (Gerber) in een aparte kijker: dat is wat de fabriek ziet, niet jouw scherm.", "This check is called DRC (design rule check). Fill in the rules of your factory, often at least 0.15 millimetres of track and space and holes from 0.3 millimetres. Then look at the output files (Gerber) in a separate viewer: that is what the factory sees, not your screen."]
    },
    {
      kop: ["Versie twee is normaal", "Version two is normal"],
      tekst: ["Je stuurt de bestanden op en een week later ligt er een envelop. Bijna altijd zit er een foutje in de eerste versie. Dat hoort erbij. Soms red je het met een los draadje. Schrijf op wat er mis was, teken versie twee en gooi versie een niet weg. Bestel daarom nooit meteen honderd stuks. Een paar is genoeg om te leren wat je de volgende keer anders doet.", "You send off the files and a week later there is an envelope. There is almost always a small mistake in the first version. That is part of it. Sometimes you save it with a loose wire. Write down what was wrong, draw version two and do not throw version one away. So never order a hundred straight away. A few are enough to learn what you will do differently next time."],
      bouwer: ["Maak het jezelf makkelijk. Zet namen bij de aansluitingen, een versienummer op de plaat, gaatjes voor schroeven in de hoeken en een lampje dat aangaat als er spanning is. Laat een paar pinnen over als extra aansluiting, voor wat je nog niet bedacht had.", "Make it easy for yourself. Put names next to the connections, a version number on the board, holes for screws in the corners and a light that comes on when there is power. Leave a few pins as extra connections, for what you had not thought of yet."],
      maker: ["Zet testpunten op elke voedingsspanning en op resetlijnen. Bouw de eerste plaat in stappen op: eerst alleen de voeding solderen en 3,3 volt meten, dan pas de chip erop. Zo weet je bij een fout meteen in welk deel je moet zoeken, en blaas je niet alles tegelijk op.", "Put test points on every supply voltage and on reset lines. Build the first board in steps: first solder only the power supply and measure 3.3 volts, and only then add the chip. That way you know at once in which part to look when something fails, and you do not blow up everything together."]
    }
  ],
  proef: {
    w: "maak-eigen-printplaat-p",
    kop: ["Proefje: van idee naar plaat", "Try it: from idea to board"],
    tekst: ["Je hebt een werkende schakeling op je prikbord. Wat doe je na elkaar?", "You have a working circuit on your breadboard. What do you do one after the other?"],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Wat laat een schema zien?", "What does a schematic show?"],
      opts: [
        ["Wat met wat verbonden is", "What is connected to what"],
        ["Hoe groot elk onderdeel is", "How big each part is"],
        ["Waar de schroeven komen", "Where the screws go"],
        ["Wat de plaat gaat kosten", "What the board will cost"]
      ],
      a: 0,
      why: ["Plek en maat komen pas daarna, als je de onderdelen op de plaat legt.", "Place and size only come later, when you put the parts on the board."]
    },
    {
      q: ["De controle van het programma vindt geen fouten. Wat weet je nu?", "The program’s check finds no mistakes. What do you know now?"],
      opts: [
        ["De tekening past bij het schema", "The drawing matches the schematic"],
        ["Het apparaat werkt zeker", "The device certainly works"],
        ["Het schema is foutloos", "The schematic has no mistakes"],
        ["De onderdelen zijn op voorraad", "The parts are in stock"]
      ],
      a: 0,
      why: ["Een fout in je idee tekent het programma gewoon mee. Daarom test je eerst op een prikbord.", "The program simply draws a mistake in your idea along. That is why you test on a breadboard first."]
    },
    {
      q: ["Hoe controleer je op een simpele manier of je onderdelen passen?", "What is a simple way to check whether your parts fit?"],
      opts: [
        ["Print op ware grootte en vergelijk", "Print at actual size and compare"],
        ["Tel hoeveel onderdelen je hebt", "Count how many parts you have in the box"],
        ["Maak de plaat twee keer zo groot", "Make the board twice as big"],
        ["Vraag het programma om een kleurtje", "Ask the program for a colour"]
      ],
      a: 0,
      why: ["Op papier zie je meteen of de afstand tussen de pootjes klopt, en of je iets gespiegeld hebt.", "On paper you see at once whether the distance between the legs is right, and whether you mirrored something."]
    }
  ],
  kern: [
    ["Een schema zegt wat verbonden is, de plaat zegt waar het zit.", "A schematic says what is connected, the board says where it is."],
    ["Goed neerleggen is belangrijker dan lijnen trekken.", "Placing well matters more than drawing lines."],
    ["Bijna niemand heeft het in één versie goed, dus maak testen makkelijk.", "Hardly anyone gets it right in one version, so make testing easy."]
  ]
});
