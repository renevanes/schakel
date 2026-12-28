import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-van-transistor-tot-chip",
  titel: ["Van transistor tot chip", "From transistor to chip"],
  doel: ["Ontdek hoe de transistor werd uitgevonden, hoe er een chip van werd, en waarom het aantal transistors op een chip steeds verdubbelde.", "Discover how the transistor was invented, how it became a chip, and why the number of transistors on a chip kept doubling."],
  leer: ["De chip ontstond omdat losse onderdelen met draadjes niet meer te doen waren. Door alles met licht op één plaatje te maken, konden de schakelaartjes steeds kleiner. Elke twee jaar pasten er ongeveer twee keer zoveel op.", "The chip came about because separate parts with wires were no longer workable. By making everything with light on one slice, the tiny switches could get smaller and smaller. Every two years about twice as many fitted."],
  kaarten: [
    {
      kop: ["Een schakelaar zonder glas", "A switch without glass"],
      tekst: ["In december 1947 lieten John Bardeen en Walter Brattain bij Bell Labs in Amerika een stukje germanium met twee goudpuntjes een signaal versterken. Het was de eerste transistor. Hun baas William Shockley maakte er kort daarna een stevigere vorm van. Samen kregen ze er later de Nobelprijs voor. Ze zochten een vervanger voor de glazen buis, die heet werd en vaak doorbrandde in het telefoonnet.", "In December 1947 John Bardeen and Walter Brattain at Bell Labs in America made a small piece of germanium with two gold points amplify a signal. It was the first transistor. Their boss William Shockley soon made a sturdier form of it. Together they later received the Nobel Prize for it. They were looking for a replacement for the glass tube, which got hot and often burnt out in the telephone network."],
      bouwer: ["Germanium en silicium zijn halfgeleiders: ze geleiden een beetje, en hoeveel kun je sturen. De eerste transistor was een puntcontacttransistor. De vorm van Shockley, met laagjes, is de voorouder van jouw BC547.", "Germanium and silicon are semiconductors: they conduct a little, and you can control how much. The first transistor was a point-contact transistor. Shockley’s form, with layers, is the ancestor of your BC547."],
      maker: ["De bipolaire junctietransistor van Shockley (1948) bestaat uit drie gedoteerde laagjes: npn of pnp. De stroom van basis naar emitter stuurt een veel grotere stroom van collector naar emitter. MOS-transistors, die nu in chips zitten, werkten pas goed vanaf 1959.", "Shockley’s bipolar junction transistor (1948) consists of three doped layers: npn or pnp. The current from base to emitter controls a much larger current from collector to emitter. MOS transistors, which sit in chips now, only worked well from 1959."]
    },
    {
      kop: ["Te veel draadjes", "Too many wires"],
      tekst: ["In de jaren vijftig kwam de transistor in radio’s en computers. Maar een computer had tienduizenden transistors, en elk had drie pootjes die met de hand werden gesoldeerd. Hoe meer onderdelen, hoe meer draadjes, en elke slechte verbinding kon de hele machine stilleggen. Zelfs als maar één op de duizend verbindingen fout was, deed een grote computer het nooit. Ingenieurs noemden het de tirannie van de aantallen. Er moest iets anders komen dan steeds meer solderen.", "In the 1950s the transistor went into radios and computers. But a computer had tens of thousands of transistors, and each had three legs that were soldered by hand. The more parts, the more wires, and every bad connection could stop the whole machine. Even if only one in a thousand connections was bad, a large computer never worked. Engineers called it the tyranny of numbers. Something other than ever more soldering was needed."],
      bouwer: ["Ingenieurs noemden dit de tirannie van de aantallen. Een schakeling werd niet beperkt door wat je kon bedenken, maar door hoeveel verbindingen je foutloos kon maken.", "Engineers called this the tyranny of numbers. A circuit was not limited by what you could think up, but by how many connections you could make without mistakes."],
      maker: ["Als elke soldeerverbinding een kleine kans op een fout heeft, groeit de kans dat er ergens één fout zit snel met het aantal. Bij een miljoen verbindingen moet elke verbinding bijna perfect zijn. Alles in één keer maken op één plaatje loste dat op.", "If every solder joint has a small chance of a fault, the chance that one is faulty somewhere grows quickly with the number. With a million joints every joint must be almost perfect. Making everything in one go on one slice solved that."]
    },
    {
      kop: ["Alles op één plaatje", "Everything on one slice"],
      tekst: ["In 1958 maakte Jack Kilby bij Texas Instruments een schakeling waarin de transistors en stroomremmen uit één stukje germanium bestonden. Een half jaar later bedacht Robert Noyce bij Fairchild hoe je ook de draadjes als dunne laagjes metaal op een plaatje silicium legt. Dat werd de chip zoals we hem nu kennen. Zijn manier was de handigste, want zo kun je duizenden schakelingen in één keer drukken.", "In 1958 Jack Kilby at Texas Instruments made a circuit in which the transistors and brakes were made from one piece of germanium. Half a year later Robert Noyce at Fairchild worked out how to lay the wires as thin layers of metal on a slice of silicon too. That became the chip as we know it now. That way was the handiest, because it lets you print thousands of circuits in one go."],
      bouwer: ["De chip van Kilby had nog losse gouddraadjes. Noyce gebruikte een vlakke manier van maken, waarbij alle onderdelen in het oppervlak van het silicium liggen. Daardoor kon je alles met licht en chemicaliën tegelijk maken.", "Kilby’s chip still had separate gold wires. Noyce used a flat way of making, where all parts lie in the surface of the silicon. That made it possible to make everything at once with light and chemicals."],
      maker: ["Het vlakke proces van Jean Hoerni beschermt het silicium met een laagje oxide. Met fotolithografie belicht je een lichtgevoelige laag door een masker, ets je wat belicht is weg en dope je de open plekken. Laag na laag ontstaan zo transistors en verbindingen.", "Jean Hoerni’s planar process protects the silicon with a layer of oxide. With photolithography you expose a light-sensitive layer through a mask, etch away what was exposed and dope the open spots. Layer after layer, transistors and connections are formed that way."]
    },
    {
      kop: ["Een voorspelling die klopte", "A prediction that came true"],
      tekst: ["In 1965 schreef Gordon Moore, die met Noyce chips maakte, dat het aantal onderdelen op een chip elk jaar verdubbelde. Tien jaar later maakte hij er elke twee jaar van. Die regel klopte bijna vijftig jaar lang. Van 2300 transistors in 1971 ging het naar tientallen miljarden nu. Het is geen natuurwet, maar een afspraak die uitkwam: fabrieken haalden het omdat iedereen erop rekende. De laatste jaren gaat het duidelijk langzamer.", "In 1965 Gordon Moore, who made chips with Noyce, wrote that the number of parts on a chip doubled every year. Ten years later he made that every two years. That rule held for almost fifty years. From 2,300 transistors in 1971 it went to tens of billions now. It is not a law of nature, but a promise that came true: factories managed it because everyone counted on it. In recent years it has clearly slowed down."],
      bouwer: ["Dit heet de wet van Moore. Het is geen natuurwet, maar een afspraak die de chipmakers zichzelf oplegden: elke twee jaar een nieuwe stap, met kleinere transistors. Verdubbelen gaat snel: twintig keer verdubbelen is ongeveer een miljoen keer zoveel.", "This is called Moore’s law. It is not a law of nature, but a target the chipmakers set themselves: a new step every two years, with smaller transistors. Doubling goes fast: doubling twenty times is about a million times as much."],
      maker: ["Aantal ≈ 2300 × 2^((jaar − 1971) ÷ 2). Kleinere transistors schakelden lange tijd ook sneller en zuiniger (de schaalregel van Dennard), tot rond 2005 de lekstroom te groot werd. Sindsdien groeit het aantal kernen in plaats van de kloksnelheid.", "Count ≈ 2300 × 2^((year − 1971) ÷ 2). For a long time smaller transistors also switched faster and more economically (Dennard scaling), until around 2005 leakage current became too large. Since then the number of cores has grown instead of the clock speed."]
    },
    {
      kop: ["Een dal vol chipmakers", "A valley full of chipmakers"],
      tekst: ["Shockley begon zijn eigen bedrijf in Californië. Acht van zijn medewerkers, onder wie Noyce en Moore, vertrokken en begonnen Fairchild. Uit Fairchild kwamen weer tientallen nieuwe bedrijven, zoals Intel. Omdat chips van silicium zijn, heet de streek nu Silicon Valley. Het vertrek van die acht was toen een schandaal. Achteraf begon er een gewoonte mee die nog bestaat: een goed idee hebben, weggaan en zelf iets nieuws beginnen.", "Shockley started his own company in California. Eight of his employees, including Noyce and Moore, left and started Fairchild. Dozens of new companies came out of Fairchild in turn, such as Intel. Because chips are made of silicon, the area is now called Silicon Valley. The departure of those eight was a scandal at the time. Looking back, it started a habit that still exists: having a good idea, leaving and starting something new yourself."],
      bouwer: ["De acht heetten de verraderlijke acht, omdat ze Shockley in 1957 samen verlieten. Noyce en Moore richtten in 1968 Intel op. Ook in Europa werden chips gemaakt, onder meer door Philips in Nijmegen en Eindhoven.", "The eight were called the traitorous eight, because they left Shockley together in 1957. Noyce and Moore founded Intel in 1968. Chips were made in Europe too, for example by Philips in Nijmegen and Eindhoven."],
      maker: ["De machines waarmee chips belicht worden, komen nu vooral van ASML uit Veldhoven, dat in 1984 begon als samenwerking van Philips en ASM International. Zonder hun lithografie zou de wet van Moore al lang gestopt zijn.", "The machines that expose chips now come mainly from ASML in Veldhoven, which started in 1984 as a joint venture of Philips and ASM International. Without their lithography Moore’s law would have stopped long ago."]
    },
    {
      kop: ["Jouw blokjes komen hiervandaan", "Your blocks come from here"],
      tekst: ["Een 74HC00 op je prikbord is zo’n chip: een plaatje silicium met een paar tientallen stroomdeurtjes, in een zwart huisje met pootjes. De chip in je telefoon is op dezelfde manier gemaakt, alleen met miljarden stroomdeurtjes die duizenden keren kleiner zijn. Het zwarte huisje is vooral lucht en plastic: het plaatje erin is kleiner dan een rijstkorrel. De pootjes zijn zo groot omdat jouw vingers ermee moeten kunnen werken, niet omdat de chip dat nodig heeft.", "A 74HC00 on your board is such a chip: a slice of silicon with a few dozen valves, in a black case with legs. The chip in your phone is made the same way, only with billions of valves that are thousands of times smaller. The black case is mostly plastic: the chip inside is smaller than a grain of rice. The legs are that big because your fingers have to be able to handle them, not because the chip needs it."],
      bouwer: ["In een 74HC00 · vier NEN-poorten (NAND) zitten per poort vier transistors, samen zo’n zestien plus een paar voor de bescherming van de pootjes. Het zwarte huisje is veel groter dan het plaatje zelf: het is er vooral om de pootjes te kunnen solderen.", "A 74HC00 · four NAND gates has four transistors per gate, about sixteen together plus a few to protect the legs. The black case is much bigger than the slice itself: it is mostly there so the legs can be soldered."],
      maker: ["Het plaatje (die) in een DIP-huisje is met dunne gouddraadjes aan de pootjes gebonden. Bij een moderne processor zit de die op een printplaatje met duizenden contactjes, omdat pootjes rondom de rand lang niet genoeg verbindingen geven.", "The slice (die) in a DIP case is bonded to the legs with thin gold wires. In a modern processor the die sits on a small circuit board with thousands of contacts, because legs around the edge give far too few connections."]
    },
    {
      kop: ["Waarom silicium won", "Why silicon won"],
      tekst: ["De eerste transistors en chips waren van germanium. Toch zijn bijna alle chips nu van silicium. Silicium kan beter tegen warmte. En als je het verhit in zuurstof, groeit er vanzelf een glazen laagje op dat stroom tegenhoudt. Met dat laagje kun je de chip beschermen en er precies gaatjes in maken. Zo konden chipmakers alles plat op één plaatje bouwen.", "The first transistors and chips were made of germanium. Yet almost all chips are now silicon. Silicon copes better with heat. And when you heat it in oxygen, a glassy layer grows on it by itself that blocks current. With that layer you can protect the chip and make precise holes in it. That way chipmakers could build everything flat on one wafer."],
      bouwer: ["Siliciumoxide is een uitstekende isolator die je op silicium laat groeien. In 1959 bedacht Jean Hoerni bij Fairchild de vlakke werkwijze: transistors plat in de plak, met het oxide als bescherming en als masker. Noyce voegde er dunne metalen verbindingen bovenop aan toe. Zo werd de chip te maken in grote aantallen. Germanium heeft geen bruikbaar oxide.", "Silicon dioxide is an excellent insulator that you grow on silicon. In 1959 Jean Hoerni at Fairchild invented the planar process: transistors flat in the wafer, with the oxide as protection and as a mask. Noyce added thin metal connections on top. That made it possible to make chips in large numbers. Germanium has no usable oxide."],
      maker: ["Silicium heeft een bandgap van 1,12 eV tegen 0,66 eV voor germanium, dus minder lekstroom bij hoge temperatuur. Thermisch SiO₂ vormt een stabiel, defectarm grensvlak met silicium. Het planaire proces van Hoerni (1959) maakte fotolithografie, diffusie door vensters in het oxide en vlakke metallisatie mogelijk, de basis van het geïntegreerde circuit van Noyce.", "Silicon has a band gap of 1.12 eV against 0.66 eV for germanium, so less leakage at high temperature. Thermal SiO₂ forms a stable, low-defect interface with silicon. Hoerni’s planar process (1959) enabled photolithography, diffusion through windows in the oxide and flat metallisation, the basis of Noyce’s integrated circuit."]
    }
  ],
  proef: {
    w: "moore",
    kop: ["Volg de wet van Moore", "Follow Moore’s law"],
    tekst: ["Schuif door de jaren. Je ziet hoeveel transistors er volgens de wet van Moore op een chip passen, en ernaast een echte chip uit die tijd.", "Slide through the years. You see how many transistors fit on a chip according to Moore’s law, and next to it a real chip from that time."],
    opdracht: ["Zoek het jaar waarin er volgens de regel meer dan een miljard transistors op een chip passen.", "Find the year in which, by the rule, more than a billion transistors fit on a chip."]
  },
  vragen: [
    {
      q: ["Waarom was een computer met losse transistors zo lastig te bouwen?", "Why was a computer with separate transistors so hard to build?"],
      opts: [
        ["Elke transistor moest met de hand vast, en één slechte verbinding legde alles stil", "Every transistor was attached by hand, and one bad connection stopped everything"],
        ["Transistors waren groter dan buizen, dus de computer paste niet meer in een kamer", "Transistors were bigger than tubes, so the computer no longer fitted in a room"],
        ["Transistors werkten alleen in radio’s en nog niet in rekenmachines of computers", "Transistors only worked in radios and not yet in calculators or computers"],
        ["Er was nog geen stroom die sterk genoeg was voor zoveel transistors", "There was no current yet that was strong enough for so many transistors"]
      ],
      a: 0,
      why: ["Meer onderdelen betekende meer draadjes en meer kans op een fout. De chip maakt alles in één keer.", "More parts meant more wires and more chance of a fault. The chip makes everything in one go."]
    },
    {
      q: ["Wat was het slimme idee van Noyce?", "What was Noyce’s clever idea?"],
      opts: [
        ["Ook de draadjes als dunne laagjes metaal op het plaatje silicium leggen", "Lay the wires as thin layers of metal on the slice of silicon too"],
        ["Transistors van goud maken, omdat goud de stroom beter doorlaat dan silicium", "Make transistors out of gold, because gold lets current through better than silicon"],
        ["Chips groter maken, zodat je ze met de hand kunt solderen", "Make chips bigger, so you can solder them by hand"],
        ["Buizen in een chip stoppen, zodat ze kleiner en koeler worden", "Put tubes inside a chip, so they become smaller and cooler"]
      ],
      a: 0,
      why: ["Zo maak je transistors en verbindingen samen, met licht, zonder ook maar één draadje met de hand.", "That way you make transistors and connections together, with light, without a single wire by hand."]
    },
    {
      q: ["Wat zegt de wet van Moore?", "What does Moore’s law say?"],
      opts: [
        ["Het aantal transistors op een chip verdubbelt ongeveer elke twee jaar", "The number of transistors on a chip doubles about every two years"],
        ["Een chip wordt elk jaar twee keer zo groot en twee keer zo zwaar", "A chip gets twice as big and twice as heavy every year"],
        ["Een computer gaat twee jaar mee, daarna moet je een nieuwe kopen", "A computer lasts two years, after that you have to buy a new one"],
        ["Elke chip heeft 2300 transistors, hoe nieuw hij ook is", "Every chip has 2,300 transistors, however new it is"]
      ],
      a: 0,
      why: ["Verdubbelen gaat snel: van 2300 in 1971 naar miljarden nu.", "Doubling goes fast: from 2,300 in 1971 to billions now."]
    }
  ],
  kern: [
    ["De transistor werd in 1947 uitgevonden, als schakelaar zonder glas en gloeidraad.", "The transistor was invented in 1947, as a switch without glass or glowing wire."],
    ["Een chip maakt transistors en verbindingen in één keer op een plaatje silicium.", "A chip makes transistors and connections in one go on a slice of silicon."],
    ["Het aantal transistors op een chip verdubbelde ongeveer elke twee jaar.", "The number of transistors on a chip doubled about every two years."]
  ],
  gebouwd: {
    slug: "het-alarm",
    wat: ["In Het alarm gebruikte je voor het eerst een blokje (chip): een 74HC00 met vier NEN-poorten. Elk van die poorten is gemaakt van stroomdeurtjes op één plaatje silicium.", "In The alarm you used a block (chip) for the first time: a 74HC00 with four NAND gates. Each of those gates is made of valves on one slice of silicon."]
  }
});
