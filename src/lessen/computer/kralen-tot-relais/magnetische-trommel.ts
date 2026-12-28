import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-magnetische-trommel",
  titel: ["Geheugen dat ronddraait", "Memory that spins"],
  doel: ["Lees een getal door op het juiste vak van een draaiende trommel te wachten.", "Read a number by waiting for the right slot on a spinning drum."],
  leer: ["Een vaste leeskop ziet steeds alleen wat er op dat moment voorbij draait.", "A fixed read head only sees what is passing it at that moment."],
  kaarten: [
    {
      kop: ["Een cilinder voor getallen", "A cylinder for numbers"],
      tekst: ["De Oostenrijkse uitvinder Gustav Tauschek werkte in Duitsland. In 1932 liet hij een ontwerp zien met een draaiende cilinder die gegevens bewaart: een magnetische trommel. Het idee kwam van geluid: in die tijd kon je een stem al opnemen op een magnetische draad. Waarom dan niet ook getallen? In de jaren vijftig hadden veel computers zo’n trommel als geheugen, want hij was groot genoeg, betaalbaar en vergat niets als de stroom uitging.", "Austrian inventor Gustav Tauschek worked in Germany. In 1932 he demonstrated a rotating cylinder that could hold data: a magnetic drum. The idea came from sound: at that time you could already record a voice on a magnetic wire. So why not numbers too? In the fifties many computers had such a drum as memory, because it was big enough, affordable and forgot nothing when the power went off."],
      bouwer: ["De cilinder heeft een laag met kleine gebieden die een magnetische stand bewaren. Elk gebiedje werkt als een klein magneetje met twee standen, voor 0 en 1. Een vaste kop ernaast schrijft en leest terwijl de cilinder langs draait.", "The cylinder has a coating that can form small magnets and retain their state. Each area works like a tiny magnet with two positions, for 0 and 1. A fixed head next to it writes and reads while the cylinder turns past."],
      maker: ["Een verandering in het magnetisch veld wekt een signaal op in de leeskop. De elektronica maakt daar één of nul van.", "A change in the magnetic field creates a signal in the read head. The electronics turn it into a one or a zero."]
    },
    {
      kop: ["Een vaste kop", "A fixed head"],
      tekst: ["De leeskop is het onderdeel dat naar het oppervlak kijkt. De kop hoeft niet mee te draaien: de getallen komen vanzelf langs. Op het oppervlak staan de getallen als kleine magnetische plekjes, in rijen rond de trommel. Voor elke rij is er een eigen kop, soms wel een paar honderd naast elkaar. Alles moet heel precies passen: de kop zweeft op minder dan een haar afstand. Raakt hij de trommel, dan krast hij getallen weg.", "The read head watches the surface. It does not have to turn: the numbers pass it on their own. On the surface the numbers are stored as tiny magnetic spots, in rows around the drum. Each row has its own head, sometimes a few hundred side by side. Everything has to fit very precisely: the head floats less than a hair away. If it touches the drum, it scratches numbers away."],
      bouwer: ["Op een echte trommel stonden vaak meerdere rijen naast elkaar, met een vaste kop voor iedere rij. Zo hoefde de leeskop niet naar links of rechts te bewegen.", "Real drums often had several tracks next to each other, with a fixed head for each track. The read head did not have to move sideways."],
      maker: ["Kies eerst de juiste rij en wacht daarna tot het juiste vak langs de kop komt. Dat wachten blijft nodig, ook met een eigen kop voor iedere rij.", "First select the right track, then wait for the desired slot to pass the head. You must still wait even with a separate head per track."]
    },
    {
      kop: ["Net voorbij?", "Just missed it?"],
      tekst: ["Als jouw vak al voorbij is, moet de trommel bijna helemaal rond voordat je het weer kunt lezen. Bij een trommel die honderd keer per seconde rond gaat, kan dat bijna een honderdste seconde wachten zijn. Voor een computer is dat lang. In die tijd had hij makkelijk honderd sommen kunnen maken. Gemiddeld wacht je een halve ronde. Je kent het van een draaimolen: net te laat opstappen betekent een heel rondje wachten.", "If your slot has just passed, the drum must turn almost all the way around before you can read it. With a drum that turns a hundred times a second, that can mean waiting almost a hundredth of a second. For a computer that is a long time. In that time it could easily have done a hundred sums. On average you wait half a turn. You know it from a merry-go-round: just missing it means waiting a whole turn."],
      bouwer: ["Hoe lang je wacht, hangt af van waar de trommel staat als je het vak vraagt. Die wachttijd heet rotatievertraging. Harde schijven hebben er ook last van: bij 7200 toeren per minuut wacht je gemiddeld ruim 4 milliseconden.", "Your wait depends on where the drum is when you ask for the number. That waiting time is called rotational delay. Hard drives suffer from it too: at 7200 turns per minute you wait just over 4 milliseconds on average."],
      maker: ["Bij 3.000 omwentelingen per minuut duurt één ronde 20 milliseconden. Vraag je steeds op een ander willekeurig moment, dan wacht je gemiddeld ongeveer 10 milliseconden.", "At 3,000 revolutions per minute a turn takes 20 milliseconds. For requests at random times the average wait to reach the desired slot is about 10 milliseconds."]
    },
    {
      kop: ["De volgende opdracht", "The next instruction"],
      tekst: ["Door opdrachten slim op de trommel te leggen, kon de volgende opdracht net op tijd voorbijkomen. Programmeurs rekenden uit hoe ver de trommel draaide terwijl een opdracht werd uitgevoerd, en zetten de volgende precies daar neer. Dat was puzzelwerk waar sommigen heel goed in waren. Een beroemd verhaal gaat over programmeur Mel, die zijn programma zo knap had neergelegd dat niemand het durfde aan te passen.", "Placing instructions carefully could make the next instruction pass just in time. Programmers worked out how far the drum turned while an instruction was carried out, and put the next one exactly there. That was a puzzle some people were very good at. A famous story is about the programmer Mel, whose program was laid out so cleverly that nobody dared to change it."],
      bouwer: ["Je wilt de volgende opdracht op de plek die langskomt als de computer zijn werk af heeft. Dat heet optimaal programmeren. Op de IBM 650 stond daarom in elke opdracht ook het adres van de volgende.", "You want the next instruction in the slot that passes when the computer finishes its work. That is called optimum programming. On the IBM 650 every instruction therefore also held the address of the next one."],
      maker: ["Een vak direct na de vorige opdracht kan juist te vroeg langskomen. De keuze van de plek kon dus afhangen van hoeveel tijd die opdracht kostte.", "A slot straight after the previous instruction might pass too soon. Placement could therefore depend on how long that instruction took."]
    },
    {
      kop: ["Zonder motor", "Without a motor"],
      tekst: ["Een geheugenchip hoeft niet rond te draaien. Bij het kiezen van een plek wacht je niet op een wiel. Elke plek is meteen bereikbaar, of je nu het eerste of het laatste vakje wilt. Daardoor is een geheugenchip duizenden keren sneller dan een trommel. Vandaar de naam: geheugen met willekeurige toegang, in het Engels RAM. Er draait niets, er slijt niets, en je hoeft de volgorde van je programma niet meer aan te passen aan een motor.", "A memory chip does not have to turn. A wheel does not dictate when a location can be read. Every location can be reached at once, whether you want the first or the last slot. That makes a memory chip thousands of times faster than a drum. Hence the name: random-access memory, or RAM. Nothing turns, nothing wears out, and you no longer have to fit the order of your program to a motor."],
      bouwer: ["Bij een trommel kan de fysieke stand twee keer hetzelfde verzoek een heel andere wachttijd geven. Bij RAM is die tijd altijd ongeveer gelijk, zo’n honderd miljardste seconde of minder. Daar kun je als programmeur dus op rekenen.", "With a drum, its physical position can give two identical requests very different waits. With RAM that time is always about the same, around a hundred billionths of a second or less. So as a programmer you can count on it."],
      maker: ["Dat verschil tussen de plaats kiezen en wachten op beweging bestaat nog bij een draaiende harde schijf, niet bij een geheugenchip zonder bewegende delen.", "The difference between choosing a location and waiting for movement still exists in a spinning hard disk, not in a memory chip with no moving parts."]
    },
    {
      kop: ["Een voorbeeld: de ZEBRA uit Nederland", "An example: the ZEBRA from the Netherlands"],
      tekst: ["Ook in Nederland bouwde iemand een computer met een draaiende trommel. Willem van der Poel ontwierp in de jaren vijftig de ZEBRA. Hij was heel slim zuinig: met weinig onderdelen kon de machine toch veel. Een telefoonfabriek in Engeland bouwde er vanaf 1958 ruim vijftig van. Ze werden gebruikt door universiteiten en bedrijven in heel Europa.", "Someone in the Netherlands also built a computer with a spinning drum. Willem van der Poel designed the ZEBRA in the 1950s. It was very cleverly economical: with few parts the machine could still do a lot. A telephone factory in England built over fifty of them from 1958. They were used by universities and companies all over Europe."],
      bouwer: ["De ZEBRA bewaarde zijn programma en getallen op een magnetische trommel van 8192 woorden. Van der Poel gaf de opdrachten bits die elk direct één stuurdraadje aanzetten, zonder vertaler ertussen. Zo kon een programmeur in één opdracht meerdere dingen tegelijk laten doen. Zo bleef de machine klein en goedkoop.", "The ZEBRA stored its program and numbers on a magnetic drum of 8192 words. Van der Poel gave the instructions bits that each switched on one control line directly, without a translator in between. That way a programmer could have several things happen at once in one instruction. That kept the machine small and cheap."],
      maker: ["ZEBRA (Zeer Eenvoudige Binaire Reken-Automaat) gebruikte 33-bit woorden en een trommel van 8192 woorden. Het opdrachtformaat was functioneel gecodeerd: elk bit stuurde rechtstreeks een functie aan, een vroege vorm van horizontale microcode. Standard Telephones and Cables leverde vanaf 1958 circa 55 exemplaren.", "ZEBRA (Zeer Eenvoudige Binaire Reken-Automaat, very simple binary calculating automaton) used 33-bit words and a drum of 8192 words. The instruction format was functionally encoded: each bit controlled a function directly, an early form of horizontal microcode. Standard Telephones and Cables delivered about 55 units from 1958."]
    }
  ],
  proef: {
    w: "trommelWereld",
    kop: ["Lees vak 4", "Read slot 4"],
    tekst: ["Draai de zes vakken langs de vaste kop. Lees vak 4 precies als het aan de beurt is.", "Turn the six slots past the fixed head. Read slot 4 exactly when it comes around."],
    opdracht: ["Lees het juiste vak.", "Read the right slot."]
  },
  vragen: [
    {
      q: ["Waarom kan lezen soms langer duren?", "Why can reading take longer sometimes?"],
      opts: [
        ["Het vak is net voorbij de kop", "The slot has just passed the head"],
        ["Het getal is oneven", "The number is odd"],
        ["De kop draait twee keer sneller", "The head spins twice as fast"],
        ["De draad is langer dan de trommel", "The wire is longer than the drum"]
      ],
      a: 0,
      why: ["Het gezochte vak moet opnieuw onder de kop komen.", "The requested slot has to reach the head again."]
    },
    {
      q: ["Wat doet de leeskop?", "What does the read head do?"],
      opts: [
        ["Hij merkt veranderingen in het magnetisch veld", "It detects changes in the magnetic field"],
        ["Hij draait zelf mee en schrijft zo elk getal", "It turns along and so writes every number"],
        ["Hij meet hoe warm elk stukje trommel is", "It measures how warm each bit of drum is"],
        ["Hij telt de tandwielen onder de trommel", "It counts the gears under the drum"]
      ],
      a: 0,
      why: ["De veranderingen worden omgezet in een signaal.", "The changes are turned into a signal."]
    },
    {
      q: ["Hoe lang duurt één ronde bij 3.000 rondes per minuut?", "How long does one turn take at 3,000 turns per minute?"],
      opts: [
        ["20 milliseconden", "20 milliseconds"],
        ["3 milliseconden", "3 milliseconds"],
        ["Een halve seconde", "Half a second"],
        ["Een seconde", "One second"]
      ],
      a: 0,
      why: ["Er zijn 50 rondes per seconde: elke ronde duurt een vijftigste seconde.", "There are 50 turns per second, so each turn takes one fiftieth of a second."]
    }
  ],
  kern: [
    ["Een magnetische laag op een trommel kan gegevens vasthouden.", "A magnetic coating on a drum can retain data."],
    ["De kop leest alleen het vak dat voorbij draait.", "The head only reads the slot passing it."],
    ["Wie zijn vak net mist, wacht bijna een hele ronde.", "Missing the slot means waiting almost a whole turn."]
  ],
  gebouwd: {
    slug: "de-geheugenchip",
    wat: ["Bij De geheugenchip kies je een plek via draadjes. De trommel moet die plek naar de leeskop draaien.", "In The memory chip you choose a location using wires. The drum must rotate that location to the read head."]
  }
});
