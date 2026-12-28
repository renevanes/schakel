import { les } from '../../les.ts';

export default les({
  slug: "pcb-waarvoor-gebruik-je-hem",
  titel: ["Waarvoor gebruik je hem?", "What will you use it for?"],
  doel: ["Ontdek welk onderdeel het meest telt bij wat jij met een computer doet, zodat je weet waar je op let.", "Find out which part matters most for what you do with a computer, so you know what to look for."],
  leer: ["Een computer is zo snel als het onderdeel dat bij jouw klus de bottleneck is. Voor spellen en AI is dat de videokaart, voor video omzetten de processor, voor veel dingen tegelijk het werkgeheugen en voor veel foto’s de opslag. Begin daarom bij wat je ermee gaat doen, niet bij het snelste onderdeel.", "A computer is as fast as the part that is the bottleneck for your job. For games and AI that is the graphics card, for converting video the processor, for many things at once the working memory and for many photos the storage. So start with what you will do with it, not with the fastest part."],
  kaarten: [
    {
      kop: ["Begin bij wat je doet", "Start with what you do"],
      tekst: ["Mailen, browsen en een brief typen kan op bijna elke computer. Pas bij zwaardere klussen maakt de keuze uit. Schrijf daarom eerst op wat je ermee gaat doen, en wat je over een paar jaar misschien wilt. Begin je andersom, bij een mooie aanbieding, dan betaal je al snel voor dingen die je nooit gebruikt. Vraag het ook aan degene voor wie de computer is, want die doet er misschien iets heel anders mee dan jij denkt.", "Emailing, browsing and typing a letter work on almost any computer. Only with heavier jobs does the choice matter. So first write down what you will do with it, and what you might want in a few years. If you start the other way round, with a nice offer, you soon pay for things you never use. Also ask the person the computer is for, because they may do something quite different with it than you think."],
      bouwer: ["Een lijstje helpt: wat doe je elke dag, wat af en toe, en wat moet echt snel? Wie elke dag video monteert, kiest anders dan wie één keer per jaar een filmpje maakt.", "A list helps: what do you do every day, what now and then, and what must be really fast? Someone who edits video every day chooses differently from someone who makes one clip a year."],
      maker: ["Beheerders noemen dit een werklast (workload). Ze meten eerst hoe de huidige computers belast worden, met Taakbeheer of een monitor, en kiezen dan pas nieuwe. Zo kopen ze geen snelheid die nooit gebruikt wordt.", "Administrators call this a workload. They first measure how the current computers are loaded, with Task Manager or a monitor, and only then choose new ones. That way they buy no speed that never gets used."]
    },
    {
      kop: ["Het zwakste onderdeel bepaalt", "The weakest part decides"],
      tekst: ["Een computer werkt als een team: wacht iedereen op één onderdeel, dan helpt een sneller ander onderdeel niets. Dat onderdeel heet de bottleneck, de flessenhals. Bij elke klus is het een ander onderdeel. Denk aan een rij bij de kassa: tien snelle inpakkers helpen niet als er maar één kassa open is. Zoek dus eerst waar de rij staat. Daar geld in steken helpt, en ergens anders niet.", "A computer works like a team: if everyone waits for one part, a faster other part does not help. That part is called the bottleneck. For every job it is a different part. Think of a queue at the checkout: ten fast packers do not help if only one till is open. So first find where the queue is. Putting money there helps, and elsewhere it does not."],
      bouwer: ["Een snelle videokaart met te weinig werkgeheugen hapert, omdat de computer steeds naar de SSD moet uitwijken. Een snelle processor met een trage harde schijf wacht bij het opstarten op de schijf.", "A fast graphics card with too little working memory stutters, because the computer keeps having to fall back on the SSD. A fast processor with a slow hard disk waits for the disk when starting up."],
      maker: ["In Taakbeheer (Prestaties) zie je per onderdeel hoe druk het is. Staat de processor op 100 procent en de videokaart op 40, dan is de processor de bottleneck. Wie de bottleneck vervangt, merkt het meteen; de rest vervangen heeft weinig zin.", "In Task Manager (Performance) you see per part how busy it is. If the processor is at 100 percent and the graphics card at 40, the processor is the bottleneck. Replacing the bottleneck shows straight away; replacing the rest makes little sense."]
    },
    {
      kop: ["Spellen en AI: de videokaart", "Games and AI: the graphics card"],
      tekst: ["Een videokaart heeft duizenden kleine rekenkernen die tegelijk werken. Dat is precies wat beelden maken en AI-modellen nodig hebben. Voor spellen en AI is de videokaart daarom het belangrijkste onderdeel. Een processor is een slimme rekenaar die alles kan, een videokaart een enorme zaal vol rekenaars die samen één simpele som maken. Voor een brief heb je die zaal niet nodig, voor een miljoen beeldpuntjes wel.", "A graphics card has thousands of small computing cores that work at the same time. That is exactly what making pictures and AI models need. So for games and AI the graphics card is the most important part. A processor is a clever calculator that can do anything, a graphics card a huge hall full of calculators doing one simple sum together. For a letter you do not need that hall, for a million pixels you do."],
      bouwer: ["Bij AI telt ook het geheugen op de videokaart: een taalmodel moet daar helemaal in passen. Een model met 8 miljard getallen past in ongeveer 6 GB als je de getallen kleiner opslaat.", "For AI the memory on the graphics card also counts: a language model has to fit in it completely. A model with 8 billion numbers fits in about 6 GB if you store the numbers smaller."],
      maker: ["Spellen vragen vooral rekenkracht per beeld (frames per seconde) bij een bepaalde schermmaat. Een hogere resolutie vraagt veel meer: 4K is vier keer zoveel puntjes als 1080p. AI vraagt vooral geheugen en geheugenbandbreedte op de kaart.", "Games mostly ask for computing power per picture (frames per second) at a certain screen size. A higher resolution asks much more: 4K is four times as many dots as 1080p. AI mostly asks for memory and memory bandwidth on the card."]
    },
    {
      kop: ["Veel tegelijk of veel bewaren", "Lots at once or lots to keep"],
      tekst: ["Veel tabbladen, een vergadering en een rekenblad tegelijk vragen vooral werkgeheugen. Wie veel foto’s en films bewaart, heeft vooral veel opslag nodig. Die twee haal je vaak door elkaar, maar ze doen iets heel anders. Merk je dat alles traag wordt zodra er veel openstaat, dan is het werkgeheugen. Krijg je een melding dat er geen plek meer is, dan is het opslag. Zo weet je welke van de twee je mist.", "Many tabs, a meeting and a spreadsheet at once mostly ask for working memory. Someone who keeps many photos and films mainly needs lots of storage. Those two are often mixed up, but they do something completely different. If you notice everything slowing down as soon as a lot is open, it is working memory. If you get a message that there is no room left, it is storage. That tells you which of the two you lack."],
      bouwer: ["Werkgeheugen is je werktafel: wat je nu gebruikt. Opslag is de kast: wat je bewaart. Een grotere kast maakt je werktafel niet groter.", "Working memory is your desk: what you use now. Storage is the cupboard: what you keep. A bigger cupboard does not make your desk bigger."],
      maker: ["Raakt het werkgeheugen vol, dan zet het besturingssysteem stukken op de SSD (wisselbestand of swap). Dat is honderden keren trager, en daarom voelt een computer met te weinig geheugen ineens stroperig.", "When the working memory is full, the operating system puts pieces on the SSD (page file or swap). That is hundreds of times slower, and that is why a computer with too little memory suddenly feels sluggish."]
    },
    {
      kop: ["Een voorbeeld: twee mensen, twee keuzes", "An example: two people, two choices"],
      tekst: ["Noor speelt spellen en wil later een taalmodel uitproberen: zij kiest een goede videokaart en een gewone processor. Daan monteert video voor zijn werk: hij kiest een processor met veel kernen, veel werkgeheugen en een grote SSD. Geen van beide is beter. Ze passen elk bij wat iemand doet. Daarom heeft een lijstje met de beste computers weinig zin zolang er niet bij staat waarvoor.", "Noor plays games and later wants to try a language model: she chooses a good graphics card and an ordinary processor. Daan edits video for his job: he chooses a processor with many cores, lots of working memory and a big SSD. Neither is better. Each suits what someone does. That is why a list of the best computers makes little sense as long as it does not say for what."],
      bouwer: ["Noor, die spellen speelt, en Daan, die video monteert, geven ongeveer evenveel uit, maar aan iets anders. Had Noor de computer van Daan gekocht, dan had ze voor hetzelfde geld minder plezier van haar spellen gehad.", "Noor, who plays games, and Daan, who edits video, spend about the same, but on different things. Had Noor bought Daan’s computer, she would have enjoyed her games less for the same money."],
      maker: ["Videoprogramma’s gebruiken tegenwoordig ook de videokaart, met speciale blokken voor coderen (NVENC, Quick Sync, VCN). Kijk daarom bij een vak-programma in de systeemeisen welk onderdeel het echt gebruikt.", "Video programs nowadays also use the graphics card, with special blocks for encoding (NVENC, Quick Sync, VCN). So with a professional program, check in the system requirements which part it really uses."]
    },
    {
      kop: ["Groot of klein", "Big or small"],
      tekst: ["Een pc hoeft geen grote toren te zijn. Er zijn kasten zo klein als een schoenendoos, en mini-pc’s die achter een scherm passen. Klein is mooi in een woonkamer, maar er past minder in: vaak maar één videokaart en twee geheugenlatjes, en de koeler moet laag zijn. Meet dus eerst de plek waar hij komt, en laat rondom wat ruimte voor lucht. Een meetlint is dus ook gereedschap.", "A PC does not have to be a big tower. There are cases as small as a shoebox, and mini PCs that fit behind a screen. Small is nice in a living room, but less fits inside: often only one graphics card and two memory sticks, and the cooler has to be low. So first measure the spot where it will go, and leave some space around it for air. So a tape measure is a tool too."],
      bouwer: ["In een kleine kast is de warmte lastiger kwijt te raken, dus een kleine kast is vaak luider of minder snel. Een grote kast is makkelijker om in te bouwen en later uit te breiden. Kies dus klein als het ruimte bespaart en je weet wat je nodig hebt, en groot als je wilt kunnen blijven bijbouwen.", "In a small case the heat is harder to get rid of, so a small case is often louder or less fast. A big case is easier to build in and to expand later. So choose small if it saves space and you know what you need, and big if you want to be able to keep adding."],
      maker: ["Moederbordmaten zijn ATX (305 bij 244 mm, tot 7 uitbreidingssleuven), micro-ATX (244 bij 244) en mini-ITX (170 bij 170, één PCIe-sleuf, twee geheugensleuven). Kleine kasten (SFF, small form factor) vragen vaak een SFX-voeding en een koeler onder een bepaalde hoogte, bijvoorbeeld 70 millimeter.", "Motherboard sizes are ATX (305 by 244 mm, up to 7 expansion slots), micro-ATX (244 by 244) and mini-ITX (170 by 170, one PCIe slot, two memory slots). Small cases (SFF, small form factor) often need an SFX power supply and a cooler under a certain height, for example 70 millimetres."]
    },
    {
      kop: ["Laptop of vaste pc", "Laptop or desktop"],
      tekst: ["Een laptop neem je overal mee en heeft een eigen scherm, toetsenbord en accu. Maar alles zit dicht op elkaar en vaak vastgesoldeerd. Een vaste pc is voor hetzelfde geld sneller, stiller en makkelijker te repareren of uit te breiden, maar je zit eraan vast. Werk je altijd aan dezelfde tafel, dan betaal je bij een laptop dus voor iets wat je niet gebruikt.", "You take a laptop everywhere and it has its own screen, keyboard and battery. But everything is packed tightly and often soldered in place. A desktop PC is faster, quieter and easier to repair or expand for the same money, but you are tied to it. So if you always work at the same table, with a laptop you pay for something you do not use."],
      bouwer: ["In een laptop moet een processor met veel minder warmte toe, omdat er maar een klein koelertje in past. Daarom heet een laptopchip soms hetzelfde als een desktopchip, maar is hij merkbaar trager. Kijk bij een laptop dus naar tests van dat precieze model, en niet alleen naar de naam van de processor.", "In a laptop a processor has to make do with much less heat, because only a small cooler fits. That is why a laptop chip sometimes has the same name as a desktop chip, but is noticeably slower. So for a laptop, look at tests of that exact model, and not just at the name of the processor."],
      maker: ["Laptopprocessors hebben een TDP (thermal design power) van ongeveer 15 tot 55 watt, desktopprocessors 65 tot meer dan 125 watt. Een laptopvideokaart met dezelfde naam als een desktopkaart heeft vaak minder vermogen (TGP, total graphics power) en lagere kloksnelheden. Werkgeheugen is bij veel dunne laptops vastgesoldeerd (LPDDR).", "Laptop processors have a TDP (thermal design power) of about 15 to 55 watts, desktop processors 65 to over 125 watts. A laptop graphics card with the same name as a desktop card often has less power (TGP, total graphics power) and lower clock speeds. Memory is soldered on many thin laptops (LPDDR)."]
    }
  ],
  proef: {
    w: "gebruik",
    kop: ["Proefje: wat telt het meest?", "Try it: what matters most?"],
    tekst: ["Kies bij elke klus welk onderdeel het meest uitmaakt.", "For each job, choose which part matters most."],
    opdracht: ["Kies bij elke klus het goede onderdeel.", "Choose the right part for each job."]
  },
  vragen: [
    {
      q: ["Welk onderdeel telt het meest voor vloeiend spelen met mooie beelden?", "Which part matters most for smooth gaming with rich graphics?"],
      opts: [
        ["De videokaart", "The graphics card"],
        ["De opslag", "The storage"],
        ["Het werkgeheugen", "The working memory"],
        ["De voeding", "The power supply"]
      ],
      a: 0,
      why: ["Beelden maken is duizenden kleine sommen tegelijk, en daar is een videokaart voor.", "Making pictures is thousands of small sums at once, and that is what a graphics card is for."]
    },
    {
      q: ["Wat is een bottleneck in een computer?", "What is a bottleneck in a computer?"],
      opts: [
        ["Het onderdeel waarop de rest bij een klus wacht", "The part the rest waits for during a job"],
        ["Het duurste onderdeel van de computer", "The most expensive part of the computer"],
        ["Een kabel die te dun is voor de stroom", "A cable that is too thin for the current"],
        ["Een ventilator die stof binnenhaalt", "A fan that pulls in dust"]
      ],
      a: 0,
      why: ["Een sneller ander onderdeel helpt niet zolang iedereen op dat ene wacht.", "A faster other part does not help as long as everyone waits for that one."]
    },
    {
      q: ["Wat helpt als je veel programma’s tegelijk open hebt?", "What helps when you have many programs open at once?"],
      opts: [
        ["Meer werkgeheugen", "More working memory"],
        ["Een snelle SSD voor het wisselbestand", "A fast SSD for the page file"],
        ["Een grotere harde schijf voor films", "A bigger hard disk for films"],
        ["Een fellere schermverlichting", "Brighter screen lighting"]
      ],
      a: [0, 1],
      why: ["Veel tegelijk vraagt werkgeheugen; raakt dat vol, dan helpt een snelle SSD het minst traag te worden.", "Lots at once asks for working memory; when that is full, a fast SSD keeps it from getting too slow."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Begin bij wat je met de computer doet, niet bij het snelste onderdeel.", "Start with what you do with the computer, not with the fastest part."],
    ["Het onderdeel waarop de rest wacht, de bottleneck, bepaalt hoe snel een klus gaat.", "The part the rest waits for, the bottleneck, decides how fast a job goes."],
    ["Spellen en AI vragen de videokaart, video omzetten de processor, veel tegelijk het werkgeheugen, veel bewaren de opslag.", "Games and AI ask for the graphics card, converting video the processor, lots at once the working memory, keeping lots the storage."]
  ]
});
