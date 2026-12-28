import { les } from '../../les.ts';

export default les({
  slug: "pc-dichtbij-is-sneller",
  titel: ["Dichtbij is sneller", "Close by is faster"],
  doel: ["Ontdek waarom een processor meer tijd kwijt is aan halen dan aan rekenen, en hoe voorraadjes dat oplossen.", "Discover why a processor spends more time fetching than calculating, and how small stores solve that."],
  leer: ["Rekenen gaat in één tik, maar een getal uit het werkgeheugen halen kost er honderden. Daarom liggen er kleine, snelle voorraden vlak bij de kern. Bij elk getal komen de buren mee. Wie zijn gegevens op volgorde langsgaat, is daardoor veel sneller klaar.", "Calculating takes one tick, but fetching a number from the memory takes hundreds. That is why there are small, fast stores right next to the core. With each number its neighbours come along. If you go through your data in order, you are finished much sooner."],
  kaarten: [
    {
      kop: ["Als één tik een seconde duurde", "If one tick lasted a second"],
      tekst: ["Stel dat één tik van de processor een seconde duurt. Iets pakken uit het voorraadje vlakbij kost dan 4 seconden. Uit het werkgeheugen duurt het 5 minuten. En van de SSD? Ruim 4 dagen. Geen wonder dat hij liever dichtbij kijkt. Het is als koken: wat op het aanrecht staat pak je zo, voor de rest moet je naar de supermarkt. Een processor zou zonder dat voorraadje het grootste deel van zijn tijd niets doen dan wachten.", "Suppose one tick of the processor lasts a second. Taking something from the store close by then takes 4 seconds. From the memory it takes 5 minutes. And from the SSD? Over 4 days. No wonder it prefers to look close by. It is like cooking: what is on the worktop you grab at once, for the rest you have to go to the supermarket. Without that small store a processor would spend most of its time doing nothing but waiting."],
      bouwer: ["Een vergelijking: het dichtste voorraadje is je bureau, het volgende de kast in de kamer, het werkgeheugen is een winkel in de stad. Je loopt niet voor elke schroef naar de winkel. Je haalt een doosje en zet dat op je bureau.", "A comparison: the closest store is your desk, the next is the cupboard in the room, the memory is a shop in town. You do not walk to the shop for every screw. You fetch a box and put it on your desk."],
      maker: ["Bij 4 gigahertz duurt een tik 0,25 nanoseconde. Ruwe waarden: L1 kost 4 tikken, L2 zo’n 14, L3 rond de 50, werkgeheugen 300 (75 nanoseconden) en een SSD 100 microseconden, dus 400.000 tikken. Omgerekend naar seconden is dat laatste 4,6 dagen.", "At 4 gigahertz a tick lasts 0.25 nanoseconds. Rough values: L1 takes 4 ticks, L2 about 14, L3 around 50, memory 300 (75 nanoseconds) and an SSD 100 microseconds, so 400,000 ticks. Converted to seconds the last one is 4.6 days."]
    },
    {
      kop: ["Waarom niet alles dichtbij?", "Why not everything close by?"],
      tekst: ["Maak dat snelle voorraadje dan gewoon groot, zou je zeggen. Maar groot is vanzelf langzaam. Er is meer plek om in te zoeken en de draden worden langer. Een klein bureau is juist handig omdat het klein is. Daarom heeft een processor er meestal drie: een piepkleine die het snelst is, een grotere die iets trager is, en een nog grotere die alle kernen samen delen. Hij kijkt steeds eerst in de kleinste.", "Then just make that fast store big, you would say. But big is automatically slow. There is more space to search and the wires get longer. A small desk is handy precisely because it is small. That is why a processor usually has three: a tiny one that is fastest, a bigger one that is a little slower, and an even bigger one that all cores share. It always looks in the smallest first."],
      bouwer: ["Daarom zijn er lagen: L1, L2 en L3. Elke laag is groter en trager dan de vorige. De kern kijkt eerst in L1, dan in L2, dan in L3, en pas daarna in het werkgeheugen. Zo voelt het geheel groot én snel, net als een bureau met een kast erachter.", "That is why there are layers: L1, L2 and L3. Each layer is bigger and slower than the one before. The core first looks in L1, then in L2, then in L3, and only then in the memory. That makes the whole feel both big and fast, like a desk with a cupboard behind it."],
      maker: ["Zelfs licht legt in 0,25 nanoseconde maar 7,5 centimeter af, en een signaal in een chip gaat een stuk langzamer. Ook kost een bit cache zes transistors tegen één met een condensator in DRAM. L1 is daarom vaak 32 tot 64 kilobyte per kern, L3 tientallen megabytes voor alle kernen samen.", "Even light covers only 7.5 centimetres in 0.25 nanoseconds, and a signal in a chip goes quite a bit slower. Also a bit of cache takes six transistors against one with a capacitor in DRAM. So L1 is often 32 to 64 kilobytes per core, L3 tens of megabytes for all cores together."]
    },
    {
      kop: ["De buren komen mee", "The neighbours come along"],
      tekst: ["Haalt de processor één getal, dan neemt hij meteen de getallen ernaast mee. Wie een bladzijde pakt, heeft ook de rest van de zinnen. Meestal heb je die daarna toch nodig, want programma’s gaan vaak een rijtje langs. Zo’n pakketje is meestal 64 bytes groot. Staan jouw gegevens netjes op een rij, dan is één keer lopen dus genoeg voor een heel stel getallen, en gaat de rest bijna vanzelf.", "If the processor fetches one number, it takes the numbers next to it along at once. If you pick up a page, you have the rest of the sentences too. Usually you need those next anyway, because programs often go along a row. Such a packet is usually 64 bytes. So if your data stands neatly in a row, one trip is enough for a whole bunch of numbers, and the rest goes almost by itself."],
      bouwer: ["Zo’n vast blokje heet een cacheregel (cache line). Hij is meestal 64 bytes groot. Dat zijn zestien gewone getallen van 4 bytes. Ga je een lange rij langs, dan wacht je dus maar één op de zestien keer.", "Such a fixed block is called a cache line. It is usually 64 bytes. That is sixteen ordinary numbers of 4 bytes. So if you go along a long row, you only wait one time in sixteen."],
      maker: ["De hardware doet nog meer: een prefetcher herkent vaste stappen en haalt de volgende regels al voordat erom gevraagd wordt. Dit heet plaatselijkheid (locality): in ruimte, omdat buren samen gebruikt worden, en in tijd, omdat wat net gebruikt is vaak terugkomt.", "The hardware does more: a prefetcher recognises fixed steps and fetches the next lines before they are asked for. This is called locality: in space, because neighbours are used together, and in time, because what was just used often comes back."]
    },
    {
      kop: ["Rijen of kolommen", "Rows or columns"],
      tekst: ["Een foto staat rij na rij in het geheugen. Tel je alle pixels op en ga je rij voor rij, dan liggen de buren steeds klaar. Ga je kolom voor kolom, dan spring je telkens ver weg. Dezelfde som, hetzelfde antwoord, en toch veel langzamer. Programmeurs die dat weten, maken een trage app soms tien keer zo snel door alleen de volgorde te veranderen. Zelf kun je het vergelijken met een krant: je leest regel voor regel, niet letter onder letter.", "A photo is stored in memory row after row. If you add up all pixels and go row by row, the neighbours are always ready. If you go column by column, you jump far away every time. The same sum, the same answer, and yet much slower. Programmers who know this sometimes make a slow app ten times faster just by changing the order. You can compare it with a newspaper: you read line by line, not letter under letter."],
      bouwer: ["Programmeurs letten hierop bij foto’s, spellen en grote tabellen. Soms wordt een programma vele malen sneller door alleen twee lussen om te draaien. Aan het rekenwerk verandert niets. Er wordt alleen minder gewacht.", "Programmers watch for this with photos, games and big tables. Sometimes a program becomes many times faster just by swapping two loops. Nothing changes in the calculations. There is only less waiting."],
      maker: ["Neem 4.000 × 4.000 getallen van 4 bytes. Per rij kost het 1 misser op 16 getallen, dus een miljoen missers. Per kolom ligt elk volgend getal 16.000 bytes verder, steeds in een andere regel: 16 miljoen missers. Bibliotheken knippen matrices daarom in blokjes die in de cache passen.", "Take 4,000 × 4,000 numbers of 4 bytes. Per row there is 1 miss per 16 numbers, so a million misses. Per column each next number is 16,000 bytes further, always in a different line: 16 million misses. That is why libraries cut matrices into blocks that fit in the cache."]
    },
    {
      kop: ["Raak of mis", "Hit or miss"],
      tekst: ["Ligt het getal in het voorraadje, dan is het raak. Ligt het er niet, dan is het mis en moet de processor ver lopen. Het maakt veel uit hoe vaak het raak is. Van 95 naar 99 procent lijkt weinig, maar dan hoef je vijf keer minder vaak naar de winkel. Dan mis je er namelijk nog maar 1 op de 100 in plaats van 5. Een paar missers minder merk je dus meteen in de snelheid van het hele programma.", "If the number is in the store, it is a hit. If it is not there, it is a miss and the processor has to walk far. It matters a lot how often it is a hit. From 95 to 99 percent seems little, but then you go to the shop five times less often. Then you miss only 1 in 100 instead of 5. So a few misses fewer show at once in the speed of the whole program."],
      bouwer: ["Het voorraadje is snel vol. Dan moet er iets uit, meestal wat het langst niet gebruikt is. Open je een groot project of veel tabbladen, dan duwen programma’s elkaars spullen eruit. Een processor met meer cache kan daarom in spellen sneller zijn bij dezelfde klok.", "The store fills up quickly. Then something has to go, usually what has not been used for longest. If you open a big project or many tabs, programs push each other’s things out. That is why a processor with more cache can be faster in games at the same clock speed."],
      maker: ["Gemiddelde toegangstijd = raak × snel + mis × traag. Bij 95 procent raak: 0,95 × 4 + 0,05 × 300 = 18,8 tikken. Bij 99 procent: 0,99 × 4 + 0,01 × 300 = 6,96 tikken. Dat scheelt een factor 2,7, zonder één transistor sneller te maken.", "Average access time = hits × fast + misses × slow. At 95 percent hits: 0.95 × 4 + 0.05 × 300 = 18.8 ticks. At 99 percent: 0.99 × 4 + 0.01 × 300 = 6.96 ticks. That is a factor of 2.7, without making a single transistor faster."]
    }
  ],
  proef: {
    w: "pc-dichtbij-is-sneller-p",
    kop: ["Proefje: van dichtbij naar ver", "Try it: from near to far"],
    tekst: ["Waar kijkt de processor het eerst, en waar het laatst?", "Where does the processor look first, and where last?"],
    opdracht: ["Zet de plekken op volgorde, van snel naar langzaam.", "Put the places in order, from fast to slow."]
  },
  vragen: [
    {
      q: ["Waarom is een groter voorraadje niet altijd beter?", "Why is a bigger store not always better?"],
      opts: [
        ["Hoe groter, hoe langer het pakken duurt", "The bigger, the longer fetching takes"],
        ["Hoe groter, hoe sneller het leegloopt", "The bigger, the sooner it runs empty"],
        ["Een groot voorraadje kan niet rekenen", "A big store cannot calculate"],
        ["Een groot voorraadje werkt alleen in spellen", "A big store only works in games"]
      ],
      a: 0,
      why: ["Er is meer om in te zoeken en de draden zijn langer. Daarom zijn er lagen.", "There is more to search and the wires are longer. That is why there are layers."]
    },
    {
      q: ["Twee programma’s tellen dezelfde foto op. Het ene gaat rij voor rij, het andere kolom voor kolom. Wat klopt?", "Two programs add up the same photo. One goes row by row, the other column by column. What is true?"],
      opts: [
        ["Rij voor rij is sneller, het antwoord is gelijk", "Row by row is faster, the answer is the same"],
        ["Kolom voor kolom is sneller, het antwoord is gelijk", "Column by column is faster, the answer is the same"],
        ["Ze zijn altijd precies even snel klaar", "They always finish at exactly the same time"],
        ["Rij voor rij geeft een ander antwoord", "Row by row gives a different answer"]
      ],
      a: 0,
      why: ["De foto staat rij na rij in het geheugen. Dan liggen de volgende pixels al klaar.", "The photo is stored row after row. Then the next pixels are already there."]
    },
    {
      q: ["Welke twee dingen maken dat een processor minder hoeft te wachten?", "Which two things make a processor wait less?"],
      opts: [
        ["Gegevens die je samen gebruikt naast elkaar zetten", "Putting data you use together side by side"],
        ["Een voorraadje dichtbij met wat je net gebruikte", "A store close by with what you just used"],
        ["Elk getal apart van de SSD halen", "Fetching each number separately from the SSD"],
        ["Steeds naar een plek ver weg springen", "Jumping to a far place every time"]
      ],
      a: [0, 1],
      why: ["Buren komen vanzelf mee, en wat je net gebruikte komt vaak terug.", "Neighbours come along automatically, and what you just used often comes back."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een getal halen duurt vaak veel langer dan ermee rekenen.", "Fetching a number often takes much longer than calculating with it."],
    ["Kleine voorraden vlak bij de kern vangen de meeste vragen op.", "Small stores next to the core handle most requests."],
    ["Bij elk getal komen de buren mee, dus op volgorde werken is sneller.", "With each number its neighbours come along, so working in order is faster."]
  ],
  plek: "ram"
});
