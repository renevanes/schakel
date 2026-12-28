import { les } from '../../les.ts';

export default les({
  slug: "pcb-geheugen-en-ssd",
  titel: ["Werkgeheugen en SSD", "Working memory and SSD"],
  doel: ["Klik twee geheugenlatjes in de goede sleuven en schroef de SSD vast.", "Click two memory sticks into the right slots and screw down the SSD."],
  leer: ["Twee latjes in A2 en B2, dan werken ze samen sneller.", "Two sticks in A2 and B2, then they work faster together."],
  kaarten: [
    {
      kop: ["Twee kanalen", "Two channels"],
      tekst: ["Een moederbord met vier sleuven heeft twee kanalen, A en B. Met twee latjes in verschillende kanalen haalt de processor twee getallen tegelijk op. Bijna elke handleiding zegt: gebruik A2 en B2. Het werkt als een supermarkt met twee kassa’s: staat iedereen in dezelfde rij, dan staat de tweede kassa stil. Met de latjes in de goede sleuven worden allebei de rijen gebruikt, zonder dat het je iets extra kost.", "A motherboard with four slots has two channels, A and B. With two sticks in different channels, the processor fetches two numbers at once. Almost every manual says: use A2 and B2. It works like a supermarket with two tills: if everyone stands in the same queue, the second till is idle. With the sticks in the right slots both queues are used, without costing you anything extra."],
      bouwer: ["Werkgeheugen (RAM) zit op latjes, en elk kanaal is een eigen weg van 64 bits naar de processor. Met twee kanalen gaat er twee keer zo veel tegelijk heen en weer. A1 en B1 zitten dichter bij de processor, maar de handleiding kiest A2 en B2, omdat het signaal daar het best is.", "Working memory (RAM) sits on sticks, and every channel is its own 64-bit road to the processor. With two channels twice as much goes back and forth at once. A1 and B1 are closer to the processor, but the manual picks A2 and B2, because the signal is best there."],
      maker: ["Op de meeste borden lopen de lijntjes van een kanaal eerst langs sleuf 1 en eindigen ze bij sleuf 2. Zit het latje aan het eind van de lijn, dan kaatst het signaal minder terug. Daarom haal je met één latje per kanaal vaak ook een hogere snelheid dan met vier latjes.", "On most boards the lines of a channel run past slot 1 first and end at slot 2. When the stick sits at the end of the line, the signal bounces back less. That is why one stick per channel often also reaches a higher speed than four sticks."]
    },
    {
      kop: ["Klik", "Click"],
      tekst: ["Een latje past maar één kant op: let op het inkepinkje. Klap de klemmetjes open, zet het latje recht in de sleuf en druk aan beide kanten tot het klikt. Het gaat steviger dan je denkt. Hoor je maar aan één kant een klik, duw dan aan de andere kant nog eens. Een half ingedrukt latje is een van de meest voorkomende redenen dat een nieuwe pc niet start. Kijk van opzij: het moet overal even diep zitten.", "A stick only fits one way: watch the little notch. Open the clips, put the stick straight in the slot and press on both ends until it clicks. It takes more force than you think. If you only hear a click on one side, push again on the other. A half-seated stick is one of the most common reasons a new PC does not start. Look from the side: it should be equally deep everywhere."],
      bouwer: ["Het inkepinkje zit niet in het midden, zodat een latje maar één kant op past. Elke soort geheugen heeft het op een andere plek. Een latje van de verkeerde soort past dus niet eens.", "The notch is not in the middle, so a stick fits only one way. Every kind of memory has it in a different place. So a stick of the wrong kind does not even fit."],
      maker: ["Een geheugenlatje heeft 288 contacten, en die moeten allemaal goed raken. Zit hij aan één kant niet helemaal vast, dan start de pc niet of vindt hij maar een deel van het geheugen. Druk dus tot beide klemmetjes vanzelf dichtklappen.", "A memory stick has 288 contacts, and all of them have to touch properly. If one end is not fully in, the PC does not start or finds only part of the memory. So press until both clips snap shut by themselves."]
    },
    {
      kop: ["De SSD", "The SSD"],
      tekst: ["Een M.2-SSD is een plat latje. Schuif hem schuin in zijn sleuf, druk hem plat en zet hem vast met het schroefje of klemmetje dat bij het moederbord zit. Er hoeft geen kabel aan. Los steekt hij schuin omhoog, alsof hij niet past. Dat hoort zo: pas met het schroefje erin ligt hij plat. Raak dat schroefje niet kwijt, want het is piepklein en precies de goede maat vind je niet zomaar.", "An M.2 SSD is a flat stick. Slide it into its slot at an angle, press it flat and fix it with the screw or clip that came with the motherboard. It needs no cable. Loose, it sticks up at an angle, as if it does not fit. That is normal: only with the screw in does it lie flat. Do not lose that screw, because it is tiny and exactly the right size is not easy to find."],
      bouwer: ["M.2 is de vorm van het latje. Een snelle SSD praat over die sleuf via PCIe, dezelfde soort verbinding als een videokaart, maar met vier banen in plaats van zestien.", "M.2 is the shape of the stick. A fast SSD talks through that slot over PCIe, the same kind of link as a graphics card, but with four lanes instead of sixteen."],
      maker: ["Een SSD van nu haalt via PCIe zo’n 5 tot 14 gigabyte per seconde, een harde schijf ongeveer een vijfde gigabyte. Op veel borden komt er een metalen koelplaatje over de SSD. Haal ook daar het folie van het zachte kussentje af.", "An SSD today reaches about 5 to 14 gigabytes per second over PCIe, a hard disk about a fifth of a gigabyte. On many boards a metal cooling plate goes over the SSD. Take the film off its soft pad too."]
    },
    {
      kop: ["Reken mee: twee kanalen", "Work it out: two channels"],
      tekst: ["Een latje geeft bij elke stap 8 bytes door. Bij 6000 miljoen stappen per seconde is dat 48 gigabyte per seconde. Met twee latjes in twee kanalen krijg je het dubbele: 96 gigabyte per seconde. Zitten ze allebei in kanaal A, dan blijft het bij 48. Het geheugen is dan niet langzamer geworden, maar de helft van de weg blijft leeg. Eén latje verplaatsen naar de goede sleuf is genoeg om dat te herstellen.", "A stick passes on 8 bytes at every step. At 6000 million steps per second that is 48 gigabytes per second. With two sticks in two channels you get double: 96 gigabytes per second. If both sit in channel A, it stays at 48. The memory has not become slower, but half of the road stays empty. Moving one stick to the right slot is enough to fix that."],
      bouwer: ["Hoe snel een latje is, staat op de verpakking als een getal zoals 6000: miljoenen keren per seconde dat het iets doorgeeft. Zonder het geheugenprofiel in de opstartchip draait het latje langzamer, vaak op 4800.", "How fast a stick is, is on the box as a number like 6000: millions of times per second it passes something on. Without the memory profile in the startup chip the stick runs slower, often at 4800."],
      maker: ["Spellen en programma’s die veel gegevens verplaatsen, worden met twee kanalen merkbaar sneller, soms een kwart of meer. De processor wacht dan minder vaak op het geheugen. Bij tekst typen merk je er niets van.", "Games and programs that move a lot of data get noticeably faster with two channels, sometimes by a quarter or more. The processor then waits for memory less often. When typing text you notice nothing."]
    },
    {
      kop: ["Een voorbeeld: hoeveel geheugen?", "An example: how much memory?"],
      tekst: ["Met 16 gigabyte kun je surfen, kantoorwerk doen en de meeste spellen spelen. Voor video bewerken of grote spellen kies je 32. Neem twee gelijke latjes, zoals twee keer 16, dan heb je meteen twee kanalen. Later bijzetten kan ook, als er sleuven over zijn. Begin dan niet met vier kleine latjes, want dan zit alles vol en moet je ze weggooien als je meer wilt. Twee grotere laten ruimte over.", "With 16 gigabytes you can browse, do office work and play most games. For video editing or big games you choose 32. Take two identical sticks, such as two times 16, and you have two channels straight away. You can also add more later, if there are slots left. So do not begin with four small sticks, because then everything is full and you have to discard them if you want more. Two larger ones leave room."],
      bouwer: ["Kies latjes uit één set. Latjes uit verschillende sets werken vaak samen, maar dan op de snelheid van de traagste, en soms start de pc er niet mee.", "Choose sticks from one set. Sticks from different sets often work together, but then at the speed of the slowest one, and sometimes the PC will not start with them."],
      maker: ["Op elk latje zit een klein chipje waarin staat wat het latje kan: snelheid, wachttijden en spanning. Het moederbord leest dat bij het starten. Met twee gelijke latjes hoeft het niets te raden.", "On every stick there is a small chip that says what the stick can do: speed, waiting times and voltage. The motherboard reads it at startup. With two identical sticks it has nothing to guess."]
    },
    {
      kop: ["De eerste keer duurt lang", "The first time takes long"],
      tekst: ["Zet je een nieuwe pc met snel geheugen voor het eerst aan, dan kan het scherm een minuut of langer zwart blijven. Dat is geen fout. Het moederbord probeert eerst uit hoe het met jouw latjes moet praten: hoe snel, met welke spanning en met welke kleine wachttijden. Dat is een soort afstemmen. Haal dus rustig een glas water voordat je denkt dat er iets stuk is.", "If you switch on a new PC with fast memory for the first time, the screen can stay black for a minute or longer. That is not a fault. The motherboard first tries out how to talk to your memory sticks: how fast, at what voltage and with which tiny waiting times. It is a kind of tuning. So calmly get a glass of water before you think something is broken."],
      bouwer: ["De eerste start duurt lang, omdat het moederbord uitprobeert hoe het met het geheugen moet praten. Het onthoudt wat het vond, dus de volgende keer start de pc snel. Haal je de stroom eraf of verander je iets aan het geheugen, dan moet hij het soms opnieuw doen. Wacht dus rustig af en zet de pc niet uit en weer aan. Sommige borden laten met een lampje zien dat ze bezig zijn met het geheugen.", "The first start takes long, because the motherboard tries out how to talk to the memory. It remembers what it found, so the next time the PC starts quickly. If you cut the power or change something about the memory, it sometimes has to do it again. So wait calmly and do not switch the PC off and on again. Some boards show with a light that they are busy with the memory."],
      maker: ["Bij de eerste start doet de pc aan memory training: de geheugenregelaar kalibreert timing, referentiespanningen en signaalvertraging per datalijn. Bij DDR5 duurt de eerste training vaak 30 seconden tot enkele minuten, met vier latjes langer. Instellingen als Memory Context Restore bewaren de uitkomst, zodat volgende starts snel gaan.", "At the first start the PC does memory training: the memory controller calibrates timing, reference voltages and signal delay per data line. With DDR5 the first training often takes 30 seconds to a few minutes, longer with four sticks. Settings such as Memory Context Restore keep the result, so that later starts are fast."]
    },
    {
      kop: ["Een SSD die te warm wordt", "An SSD that gets too hot"],
      tekst: ["Een snelle SSD wordt warm als hij lang achter elkaar werkt, bijvoorbeeld bij het kopiëren van een groot spel. Boven een bepaalde temperatuur remt hij zichzelf af om niet kapot te gaan. Dan zakt de snelheid ineens flink. Daarom zit er op veel moederborden een metalen plaatje boven de SSD-sleuf. Je bestanden lopen daarbij geen gevaar: het kopiëren duurt alleen wat langer.", "A fast SSD gets warm when it works for a long time in a row, for example when copying a big game. Above a certain temperature it slows itself down so as not to break. Then the speed suddenly drops a lot. That is why many motherboards have a metal plate above the SSD slot. Your files are in no danger: the copying just takes a bit longer."],
      bouwer: ["Op veel moederborden ligt een metalen koelplaatje over de SSD, met een zacht warmtekussentje eronder. Trek eerst het beschermfolie eraf, anders werkt het niet. Zit er geen plaatje, dan kun je een los koelblokje kopen. Voor gewoon gebruik is het minder belangrijk: browsen en kantoorwerk laten de SSD zelden lang genoeg werken om warm te worden.", "On many motherboards a metal cooling plate lies over the SSD, with a soft thermal pad under it. Peel off the protective film first, otherwise it does not work. If there is no plate, you can buy a separate heatsink. For ordinary use it matters less: browsing and office work rarely make the SSD work long enough to get warm."],
      maker: ["De controller van een NVMe-SSD gaat bij ongeveer 70 tot 80 graden thermisch throttlen; PCIe 5.0-SSD’s gebruiken vaak 10 tot 14 watt en vragen een koelblok, soms met ventilatortje. Temperaturen zijn uit te lezen via de SMART-gegevens (Self-Monitoring, Analysis and Reporting Technology) met programma’s als CrystalDiskInfo.", "The controller of an NVMe SSD starts thermal throttling at about 70 to 80 degrees; PCIe 5.0 SSDs often use 10 to 14 watts and need a heatsink, sometimes with a small fan. Temperatures can be read from the SMART data (Self-Monitoring, Analysis and Reporting Technology) with programs such as CrystalDiskInfo."]
    }
  ],
  proef: {
    w: "slots",
    kop: ["Proefje: twee latjes, vier sleuven", "Try it: two sticks, four slots"],
    tekst: ["Tik op twee sleuven om er een latje in te zetten. Tik nog eens om het eruit te halen.", "Tap two slots to put a stick in. Tap again to take it out."],
    opdracht: ["Zet de latjes waar de handleiding het zegt.", "Put the sticks where the manual says."]
  },
  vragen: [
    {
      q: ["Je hebt twee latjes en vier sleuven. Waar gaan ze meestal in?", "You have two sticks and four slots. Where do they usually go?"],
      opts: [
        ["A2 en B2", "A2 and B2"],
        ["A1 en A2", "A1 and A2"],
        ["Het maakt niet uit", "It does not matter"],
        ["B1 en B2", "B1 and B2"]
      ],
      a: 0,
      why: ["Zo zit er één latje in elk kanaal, op de plek waarvoor het moederbord gemaakt is.", "That puts one stick in each channel, in the place the motherboard is designed for."]
    },
    {
      q: ["Het latje gaat er niet in. Wat is de waarschijnlijkste oorzaak?", "The stick will not go in. What is the most likely cause?"],
      opts: [
        ["Het zit verkeerd om: kijk naar het inkepinkje", "It is the wrong way round: look at the notch"],
        ["Je moet er met je vuist hard op slaan", "You need to hit it hard with your fist"],
        ["Het latje is kapot, want het hoort vanzelf te glijden", "The stick is broken, because it should slide in by itself"],
        ["Het latje hoort in de sleuf van de SSD", "The stick belongs in the slot for the SSD"]
      ],
      a: 0,
      why: ["Het inkepinkje zit niet in het midden, dus er is maar één goede kant.", "The notch is off-centre, so there is only one right way."]
    },
    {
      q: ["Wat heeft een M.2-SSD nodig om te werken?", "What does an M.2 SSD need to work?"],
      opts: [
        ["Zijn sleuf op het moederbord", "Its slot on the motherboard"],
        ["Een schroefje of klemmetje", "A small screw or clip"],
        ["Een stroomkabel van de voeding", "A power cable from the power supply"],
        ["Een losse datakabel naar het moederbord", "A separate data cable to the motherboard"]
      ],
      a: [0, 1],
      why: ["Een M.2-SSD krijgt stroom en gegevens via zijn sleuf. Een schroefje of klemmetje houdt hem vast. Kabels zijn niet nodig.", "An M.2 SSD gets power and data through its slot. A small screw or clip holds it down. No cables are needed."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Twee latjes in verschillende kanalen (vaak A2 en B2) werken samen sneller.", "Two sticks in different channels (often A2 and B2) work faster together."],
    ["Een latje past maar één kant op en klikt vast als het goed zit.", "A stick fits only one way and clicks in when it is seated."],
    ["Een M.2-SSD schuif je schuin in zijn sleuf en zet je vast met een schroefje of klemmetje.", "You slide an M.2 SSD into its slot at an angle and fix it with a screw or clip."]
  ]
});
