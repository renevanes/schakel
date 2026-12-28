import { les } from '../../les.ts';

export default les({
  slug: "pcb-hoeveel-geheugen-en-opslag",
  titel: ["Hoeveel geheugen en opslag?", "How much memory and storage?"],
  doel: ["Reken uit hoeveel werkgeheugen en opslag je nodig hebt, met megabytes, gigabytes en terabytes.", "Work out how much working memory and storage you need, with megabytes, gigabytes and terabytes."],
  leer: ["Opslag reken je uit door op te tellen wat je wilt bewaren: een foto is een paar megabyte, een film een paar gigabyte, een spel soms honderd gigabyte. Duizend megabyte is een gigabyte, duizend gigabyte een terabyte. Neem er ruimte bij, want een volle SSD wordt trager. Voor werkgeheugen is 16 GB voor de meeste mensen genoeg; voor zware klussen 32 GB.", "You work out storage by adding up what you want to keep: a photo is a few megabytes, a film a few gigabytes, a game sometimes a hundred gigabytes. A thousand megabytes is a gigabyte, a thousand gigabytes a terabyte. Add room on top, because a full SSD gets slower. For working memory 16 GB is enough for most people; for heavy jobs 32 GB."],
  kaarten: [
    {
      kop: ["Van megabyte tot terabyte", "From megabyte to terabyte"],
      tekst: ["Een foto van een telefoon is ongeveer 5 megabyte (MB). Duizend MB is een gigabyte (GB), en duizend GB is een terabyte (TB). 200 foto’s van 5 MB zijn samen 1000 MB, dus 1 GB. Zo krijg je gevoel voor de maten: een brief is bijna niets, een foto is klein, een film is groot en een spel is enorm. Kijk eens op je eigen telefoon wat de meeste plek inneemt. Meestal zijn het filmpjes, en niet de foto’s.", "A photo from a phone is about 5 megabytes (MB). A thousand MB is a gigabyte (GB), and a thousand GB is a terabyte (TB). 200 photos of 5 MB together are 1000 MB, so 1 GB. This gives you a feel for the sizes: a letter is almost nothing, a photo is small, a film is big and a game is enormous. Have a look at what takes up most room on your own phone. Usually it is videos, not photos."],
      bouwer: ["Een liedje is een paar MB, een film van twee uur een paar GB, en een groot spel 100 tot 200 GB. Video die je zelf filmt is groot: een minuut in 4K kost al snel 400 MB.", "A song is a few MB, a two-hour film a few GB, and a big game 100 to 200 GB. Video you film yourself is big: a minute in 4K easily takes 400 MB."],
      maker: ["Fabrikanten rekenen met duizendtallen, je besturingssysteem soms met 1024: een schijf van 1 TB toont Windows als 931 GB. Dat is dezelfde ruimte, anders geteld (GiB tegen GB).", "Manufacturers count in thousands, your operating system sometimes in 1024: a 1 TB disk shows in Windows as 931 GB. That is the same space, counted differently (GiB versus GB)."]
    },
    {
      kop: ["Opslag uitrekenen", "Working out storage"],
      tekst: ["Tel op wat je wilt bewaren: het besturingssysteem en programma’s (ongeveer 100 GB), je foto’s, je films en je spellen. Neem er dan een kwart bij als ruimte om te groeien. Dat is de maat SSD die je zoekt. Weet je niet hoeveel je hebt? Kijk dan op je huidige computer of telefoon hoeveel er nu in gebruik is. Dat getal is een veel betere start dan een gok, want de meeste mensen schatten het te laag.", "Add up what you want to keep: the operating system and programs (about 100 GB), your photos, your films and your games. Then add a quarter as room to grow. That is the SSD size you are looking for. Do you not know how much you have? Look on your current computer or phone to see how much is in use now. That number is a much better start than a guess, because most people estimate too low."],
      bouwer: ["Een SSD die bijna vol is, wordt trager en slijt sneller, omdat hij minder vrije plek heeft om mee te schuiven. Houd daarom minstens een tiende vrij.", "An SSD that is almost full gets slower and wears faster, because it has less free space to shuffle with. So keep at least a tenth free."],
      maker: ["Een SSD schrijft in blokken en moet oude blokken eerst wissen. Met vrije ruimte kan de besturing (controller) dat op de achtergrond doen (garbage collection, TRIM). Grotere SSD’s zijn vaak ook sneller, omdat ze meer geheugenchips tegelijk gebruiken.", "An SSD writes in blocks and must erase old blocks first. With free space the controller can do that in the background (garbage collection, TRIM). Bigger SSDs are often faster too, because they use more memory chips at the same time."]
    },
    {
      kop: ["Werkgeheugen kiezen", "Choosing working memory"],
      tekst: ["Voor mailen, browsen en tekstwerk is 8 GB werkgeheugen krap en 16 GB prettig. Voor video monteren, grote foto’s en spellen is 32 GB fijn. Meer helpt alleen als je het ook vult. Je kunt het nu al meten. Open alles wat je op een drukke dag gebruikt en kijk in Taakbeheer hoeveel gigabyte er bezet is. Zit je daar ruim onder, dan is meer geheugen alleen maar duurder, en niet sneller.", "For emailing, browsing and text work 8 GB of working memory is tight and 16 GB comfortable. For video editing, big photos and games 32 GB is nice. More only helps if you also fill it. You can measure it now. Open everything you use on a busy day and look in Task Manager at how many gigabytes are taken. If you are well below that, more memory is only more expensive, not faster."],
      bouwer: ["Neem twee gelijke latjes in plaats van één groot: dan werkt het geheugen in twee kanalen tegelijk en is het sneller. Twee latjes van 8 GB zijn dus beter dan één van 16.", "Take two identical sticks instead of one big one: then the memory works in two channels at the same time and is faster. So two sticks of 8 GB are better than one of 16."],
      maker: ["Bij een laptop zit het werkgeheugen vaak vastgesoldeerd (LPDDR). Kies dan meteen genoeg, want later uitbreiden kan niet. Bij een losse pc kijk je naar de soort (DDR5), de snelheid (bijvoorbeeld 6000 MT/s) en de vertraging (CL).", "In a laptop the working memory is often soldered on (LPDDR). Then choose enough straight away, because you cannot add more later. With a desktop PC you look at the type (DDR5), the speed (for example 6000 MT/s) and the delay (CL)."]
    },
    {
      kop: ["SSD of harde schijf?", "SSD or hard disk?"],
      tekst: ["Een SSD is veel sneller dan een harde schijf: de computer start in seconden en programma’s openen meteen. Een harde schijf is goedkoper per terabyte. Daarom kiezen mensen vaak een SSD voor het systeem en een harde schijf voor een grote verzameling. Zo krijg je het beste van allebei: snel waar je het merkt, ruim waar het niet uitmaakt. Een film speelt van een harde schijf net zo goed af, want daar hoeft niets snel gevonden te worden.", "An SSD is much faster than a hard disk: the computer starts in seconds and programs open at once. A hard disk is cheaper per terabyte. That is why people often choose an SSD for the system and a hard disk for a big collection. That gives you the best of both: fast where you notice it, roomy where it does not matter. A film plays just as well from a hard disk, because nothing has to be found quickly."],
      bouwer: ["Een harde schijf heeft draaiende platen en een armpje dat moet bewegen. Dat kost bij elke opdracht een paar milliseconden. Een SSD heeft geen bewegende delen en vindt alles in een fractie daarvan.", "A hard disk has spinning platters and an arm that must move. That costs a few milliseconds for every request. An SSD has no moving parts and finds everything in a fraction of that."],
      maker: ["Een NVMe-SSD op het M.2-slot haalt meerdere gigabytes per seconde; een SATA-SSD rond 550 MB/s; een harde schijf rond 200 MB/s, en bij veel kleine bestanden veel minder. Voor gewoon werk merk je het verschil tussen NVMe en SATA nauwelijks; tussen SSD en harde schijf wel.", "An NVMe SSD on the M.2 slot reaches several gigabytes per second; a SATA SSD around 550 MB/s; a hard disk around 200 MB/s, and much less with many small files. For ordinary work you hardly notice the difference between NVMe and SATA; between SSD and hard disk you do."]
    },
    {
      kop: ["Een voorbeeld: Emma kiest een SSD", "An example: Emma chooses an SSD"],
      tekst: ["Emma heeft 20 000 foto’s van 5 MB (100 GB), een paar spellen (300 GB) en het systeem met programma’s (100 GB). Samen is dat 500 GB. Met een kwart erbij wordt het ruim 600 GB: ze kiest een SSD van 1 TB. Zie je hoe het gaat? Eerst optellen wat er is, dan ruimte voor later, en dan de eerstvolgende maat naar boven. Er bestaat geen SSD van 600 GB, dus wordt het vanzelf 1 TB, en heeft ze jaren de ruimte.", "Emma has 20,000 photos of 5 MB (100 GB), a few games (300 GB) and the system with programs (100 GB). Together that is 500 GB. With a quarter added it becomes over 600 GB: she chooses a 1 TB SSD. Do you see how it goes? First add up what there is, then room for later, and then the next size up. There is no 600 GB SSD, so it becomes 1 TB, and she has room for years."],
      bouwer: ["Een SSD van 500 GB was meteen vol geweest. Een van 2 TB kan ook, als ze verwacht veel meer spellen te gaan spelen.", "A 500 GB SSD would have been full straight away. A 2 TB one is also fine, if she expects to play many more games."],
      maker: ["Haar foto’s zet ze daarnaast op een externe schijf of in de cloud: een reservekopie hoort niet op dezelfde SSD. Gaat die kapot, dan is anders alles tegelijk weg.", "She also puts her photos on an external disk or in the cloud: a backup does not belong on the same SSD. If that breaks, everything is otherwise gone at once."]
    },
    {
      kop: ["Waarom 1 TB minder lijkt", "Why 1 TB seems less"],
      tekst: ["Je koopt een SSD van 1 terabyte, en je computer zegt dat er 931 gigabyte op past. Er is niets kwijt. De maker rekent met duizendtallen: 1 terabyte is duizend miljard bytes. Je computer rekent met machten van twee: voor hem is een kilobyte 1024 bytes, en zo verder omhoog. Zo is het bij een telefoon en een USB-stick ook, dus je bent niet bedrogen.", "You buy an SSD of 1 terabyte, and your computer says 931 gigabytes fit on it. Nothing is missing. The maker counts in thousands: 1 terabyte is a thousand billion bytes. Your computer counts in powers of two: for it a kilobyte is 1024 bytes, and so on upwards. It is the same with a phone and a USB stick, so you have not been cheated."],
      bouwer: ["De maker telt met duizend, je computer met 1024. Bij elke stap scheelt dat iets meer, en bij een terabyte is het zo’n zeven procent. Er gaat nog een klein stukje af voor herstel. Reken dus bij het kiezen ongeveer een tiende minder dan op de doos staat.", "The maker counts in thousands, your computer in 1024. With every step the difference grows a little, and at a terabyte it is about seven percent. A small part also goes to recovery. So when choosing, count on about a tenth less than the box says."],
      maker: ["Fabrikanten gebruiken SI-voorvoegsels: 1 TB is 10 tot de macht 12 bytes. Windows deelt door machten van 1024 maar schrijft GB; officieel heet dat GiB (gibibyte). 10 tot de macht 12 gedeeld door 1024 tot de macht 3 is ongeveer 931 GiB. macOS en veel Linux-programma’s tonen tegenwoordig decimale eenheden.", "Manufacturers use SI prefixes: 1 TB is 10 to the power 12 bytes. Windows divides by powers of 1024 but writes GB; officially that is called GiB (gibibyte). 10 to the power 12 divided by 1024 to the power 3 is about 931 GiB. macOS and many Linux programs now show decimal units."]
    },
    {
      kop: ["Geheugen op de videokaart", "Memory on the graphics card"],
      tekst: ["Een videokaart heeft zijn eigen geheugen, los van het werkgeheugen. Daarin staan de plaatjes van een spel, of de getallen van een AI-model. Past dat er niet in, dan wordt het spel schokkerig of draait het model heel traag. Daarom staat bij een videokaart altijd hoeveel gigabyte geheugen hij heeft. Extra werkgeheugen in de pc lost dat niet op. Het zit vast op de kaart zelf en kan er later niet bij.", "A graphics card has its own memory, separate from working memory. It holds the textures of a game, or the numbers of an AI model. If that does not fit, the game becomes jerky or the model runs very slowly. That is why a graphics card always states how many gigabytes of memory it has. Extra working memory in the PC does not solve that. It is fixed on the card itself and cannot be added later."],
      bouwer: ["Wil je zelf een taalmodel draaien, reken dan zo: een model met acht miljard getallen, elk in een half byte opgeslagen, is ongeveer vier gigabyte, plus wat ruimte om mee te rekenen. Op een kaart met acht gigabyte past dat. Een model dat tien keer zo groot is, past op geen enkele gewone videokaart.", "If you want to run a language model yourself, calculate like this: a model with eight billion numbers, each stored in half a byte, is about four gigabytes, plus some room to calculate with. That fits on a card with eight gigabytes. A model ten times as big fits on no ordinary graphics card."],
      maker: ["Videogeheugen (VRAM) is GDDR6 of GDDR7 met een brede bus. Een model van 8 miljard parameters in 4-bit kwantisatie neemt ongeveer 4 tot 5 GB in, plus de KV-cache die groeit met de contextlengte. In 16-bit is hetzelfde model 16 GB. Bij te weinig VRAM worden lagen naar het tragere werkgeheugen verplaatst.", "Video memory (VRAM) is GDDR6 or GDDR7 with a wide bus. A model of 8 billion parameters in 4-bit quantisation takes about 4 to 5 GB, plus the KV cache that grows with context length. In 16-bit the same model is 16 GB. With too little VRAM, layers are moved to the slower working memory."]
    }
  ],
  proef: {
    w: "ruimte",
    kop: ["Proefje: hoeveel gigabyte?", "Try it: how many gigabytes?"],
    tekst: ["Reken uit hoeveel gigabyte je nodig hebt. Duizend megabyte is één gigabyte.", "Work out how many gigabytes you need. A thousand megabytes is one gigabyte."],
    opdracht: ["Reken alle vier goed uit.", "Work out all four correctly."]
  },
  vragen: [
    {
      q: ["Hoeveel gigabyte zijn 400 foto’s van 5 MB?", "How many gigabytes are 400 photos of 5 MB?"],
      opts: [
        ["2 GB", "2 GB"],
        ["20 GB", "20 GB"],
        ["200 GB", "200 GB"],
        ["0,2 GB", "0.2 GB"]
      ],
      a: 0,
      why: ["400 × 5 = 2000 MB, en 1000 MB is 1 GB: dus 2 GB.", "400 × 5 = 2000 MB, and 1000 MB is 1 GB: so 2 GB."]
    },
    {
      q: ["Waarom neem je liever twee latjes van 8 GB dan één van 16 GB?", "Why would you rather take two 8 GB sticks than one 16 GB stick?"],
      opts: [
        ["Dan werkt het geheugen in twee kanalen tegelijk", "Then the memory works in two channels at once"],
        ["Dan kan de computer meer bestanden bewaren", "Then the computer can keep more files"],
        ["Dan start de computer zonder de SSD op", "Then the computer starts without the SSD"],
        ["Dan gebruikt de voeding minder stroom", "Then the power supply uses less power"]
      ],
      a: 0,
      why: ["Twee kanalen kunnen tegelijk gegevens aanleveren.", "Two channels can deliver data at the same time."]
    },
    {
      q: ["Wat klopt over een SSD?", "What is true about an SSD?"],
      opts: [
        ["Hij wordt trager als hij bijna vol is", "It gets slower when it is almost full"],
        ["Hij heeft geen bewegende delen", "It has no moving parts"],
        ["Hij is een goede plek voor je enige reservekopie", "It is a good place for your only backup"],
        ["Hij onthoudt alles alleen zolang de stroom aan is", "It remembers everything only as long as the power is on"]
      ],
      a: [0, 1],
      why: ["Een SSD bewaart ook zonder stroom, maar een reservekopie hoort op een ander apparaat.", "An SSD keeps data without power too, but a backup belongs on another device."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Duizend megabyte is een gigabyte, duizend gigabyte een terabyte.", "A thousand megabytes is a gigabyte, a thousand gigabytes a terabyte."],
    ["Tel op wat je wilt bewaren en neem er een kwart bij; een volle SSD wordt trager.", "Add up what you want to keep and add a quarter; a full SSD gets slower."],
    ["16 GB werkgeheugen is voor de meeste mensen genoeg, in twee gelijke latjes.", "16 GB of working memory is enough for most people, in two identical sticks."]
  ]
});
