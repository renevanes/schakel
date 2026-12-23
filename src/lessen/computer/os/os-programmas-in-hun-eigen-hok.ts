import { les } from '../../les';

export default les({
  slug: "ai-os-programmas-in-hun-eigen-hok",
  titel: ["Programma’s in hun eigen hok", "Programs in their own pen"],
  doel: ["Ontdek hoe het besturingssysteem programma’s van elkaar afschermt, tot hele computers in een computer aan toe.", "Discover how the operating system shields programs from each other, all the way up to whole computers inside a computer."],
  leer: ["Elk programma draait in zijn eigen hok: eigen geheugen, eigen rechten, alleen toegang tot wat het nodig heeft. Wil je nog strenger scheiden, dan krijgt een programma een container met zijn eigen bestanden, of een virtuele machine: een hele nep-computer.", "Every program runs in its own pen: own memory, own rights, only access to what it needs. If you want to separate even more strictly, a program gets a container with its own files, or a virtual machine: a whole fake computer."],
  kaarten: [
    {
      kop: ["Een proces", "A process"],
      tekst: ["Een programma dat draait heet een proces. Het besturingssysteem geeft elk proces een eigen paginatabel, een eigen lijst met geopende bestanden en een eigen gebruiker. Twee processen zien elkaars geheugen niet. Open je twee keer dezelfde tekstverwerker, dan kunnen dat dus twee processen zijn: hetzelfde programma, maar elk met zijn eigen tekst. Loopt de ene vast, dan heeft de andere daar geen last van.", "A program that runs is called a process. The operating system gives every process its own page table, its own list of opened files and its own user. Two processes do not see each other’s memory. So if you open the same word processor twice, those can be two processes: the same program, but each with its own text. If one gets stuck, the other is not affected."],
      bouwer: ["Een proces kan meerdere draden hebben: stukjes die tegelijk lopen en wel hetzelfde geheugen delen. Een browser maakt per tabblad een apart proces, zodat een vastgelopen website niet alle tabbladen meeneemt.", "A process can have several threads: pieces that run at the same time and do share the same memory. A browser makes a separate process per tab, so a frozen website does not take all the tabs with it."],
      maker: ["In Linux maakt fork een kopie van een proces en vervangt exec het programma erin. Het geheugen wordt bij fork niet echt gekopieerd: beide delen de pagina’s tot een van de twee schrijft. Dan pas wordt alleen die pagina gekopieerd.", "In Linux fork makes a copy of a process and exec replaces the program inside it. Memory is not really copied at fork: both share the pages until one of the two writes. Only then is just that page copied."]
    },
    {
      kop: ["Zo min mogelijk rechten", "As few rights as possible"],
      tekst: ["Een goed besturingssysteem geeft een programma alleen wat het nodig heeft. Een rekenmachine-app heeft geen camera nodig en krijgt hem dus ook niet. Gaat er iets mis, dan blijft de schade klein. Je doet het zelf ook: de oppas krijgt de huissleutel, maar niet de pincode van je bankpas. Vraagt een app om meer dan je logisch vindt, dan is dat een goede reden om nee te zeggen of een andere te zoeken.", "A good operating system only gives a program what it needs. A calculator app does not need a camera and so does not get one. If something goes wrong, the damage stays small. You do it yourself too: the babysitter gets the house key, but not the code of your bank card. If an app asks for more than seems logical, that is a good reason to say no or look for another one."],
      bouwer: ["Op telefoons draait elke app standaard in een zandbak: een eigen map, geen toegang tot andere apps, en voor elk gevoelig onderdeel een toestemming.", "On phones every app runs in a sandbox by default: its own folder, no access to other apps, and a permission for every sensitive part."],
      maker: ["Op desktops is dat minder streng: een gewoon programma mag vaak alles wat jij mag. Daarom zetten browsers zichzelf extra vast: het deel dat webpagina’s uitvoert, mag bijna niets en moet alles via een ander proces vragen.", "On desktops it is less strict: an ordinary program may often do everything you may. That is why browsers lock themselves down extra: the part that runs web pages may do almost nothing and has to ask everything through another process."]
    },
    {
      kop: ["Een container", "A container"],
      tekst: ["Een container is een hok dat er van binnen uitziet als een eigen computer: eigen bestanden, eigen netwerk, eigen lijst processen. Toch delen alle containers hetzelfde besturingssysteem. Zo draai je tien webservers met elk hun eigen bibliotheken naast elkaar. Voor een maker is dat prettig: wat op de eigen laptop werkt, werkt in dezelfde container ook op een server ver weg.", "A container is a pen that looks like its own computer from the inside: its own files, its own network, its own list of processes. Still all containers share the same operating system. That way you run ten web servers with their own libraries side by side. That is pleasant for a maker: what works on their own laptop also works in the same container on a server far away."],
      heel: ['maker'], bouwer: ["Een container start in een fractie van een seconde, omdat er geen nieuw besturingssysteem hoeft op te starten. Daarom draaien de meeste websites en apps op servers in containers.", "A container starts in a fraction of a second, because no new operating system has to start up. That is why most websites and apps run on servers in containers."],
      maker: ["Containers in Linux zijn gewone processen met namespaces (eigen kijk op bestanden, netwerk en processen) en cgroups (een plafond voor processor en geheugen). Omdat ze hetzelfde besturingssysteem delen, kan één fout daarin alle containers raken.", "Containers in Linux are ordinary processes with namespaces (their own view of files, network and processes) and cgroups (a ceiling for processor and memory). Because they share the same operating system, one flaw in it can affect all containers."]
    },
    {
      kop: ["Een computer in een computer", "A computer in a computer"],
      tekst: ["Een virtuele machine gaat nog verder: het is een hele nep-computer, met nep-geheugen, een nep-schijf en een nep-netwerkkaart. Daarin draait een eigen besturingssysteem dat denkt dat het de echte computer heeft. Zo kun je op een Mac een Windows-programma draaien, of iets verdachts openen zonder je echte computer in gevaar te brengen. Gaat het mis, dan gooi je de nep-computer gewoon weg en begin je met een verse.", "A virtual machine goes even further: it is a whole fake computer, with fake memory, a fake disk and a fake network card. Inside it runs its own operating system that thinks it has the real computer. That way you can run a Windows program on a Mac, or open something suspicious without putting your real computer at risk. If it goes wrong, you simply throw away the pretend computer and start with a fresh one."],
      heel: ['maker'], bouwer: ["Een programma dat de nep-computers verdeelt heet een hypervisor. Clouddiensten verhuren zo stukjes van één grote server aan veel klanten tegelijk, die elkaar niet kunnen zien.", "A program that divides up the fake computers is called a hypervisor. Cloud services rent out pieces of one large server to many customers at once this way, who cannot see each other."],
      maker: ["Moderne processors helpen mee: ze hebben een extra stand onder het besturingssysteem en een tweede laag paginatabellen. Daardoor loopt een virtuele machine bijna even snel als de echte computer; alleen schijf en netwerk kosten wat extra.", "Modern processors help: they have an extra mode below the operating system and a second layer of page tables. As a result a virtual machine runs almost as fast as the real computer; only disk and network cost a little extra."]
    },
    {
      kop: ["Welk hok kies je?", "Which pen do you choose?"],
      tekst: ["Hoe strenger het hok, hoe zwaarder. Een proces is licht en snel, een container iets zwaarder, een virtuele machine het zwaarst maar ook het strengst gescheiden. Je kiest wat past bij hoeveel je de andere kant vertrouwt. Draai je alleen je eigen programma’s, dan is een proces genoeg. Verhuur je rekentijd aan onbekenden, zoals een datacenter doet, dan wil je dikke muren ertussen.", "The stricter the pen, the heavier. A process is light and fast, a container a bit heavier, a virtual machine the heaviest but also the most strictly separated. You choose what fits how much you trust the other side. If you only run your own programs, a process is enough. If you rent out computing time to strangers, as a data centre does, you want thick walls in between."],
      bouwer: ["Een cloudaanbieder zet klanten die elkaar niet kennen altijd in aparte virtuele machines. Binnen één bedrijf zijn containers vaak genoeg.", "A cloud provider always puts customers who do not know each other in separate virtual machines. Within one company containers are often enough."],
      maker: ["Er bestaan ook tussenvormen: lichte virtuele machines die in honderd milliseconden starten, en die per container een eigen klein besturingssysteem geven. Zo krijg je bijna de snelheid van een container met de scheiding van een virtuele machine.", "There are also in-between forms: light virtual machines that start in a hundred milliseconds, and give each container its own small operating system. That way you get almost the speed of a container with the separation of a virtual machine."]
    },
    {
      kop: ["Een voorbeeld: tabbladen in je browser", "An example: tabs in your browser"],
      tekst: ["Je browser is niet één programma, maar een hele groep. Bijna elke website die je open hebt, draait in een eigen hok. Loopt één tabblad vast, dan sluit je alleen dat tabblad en werkt de rest door. En een slechte website kan niet zomaar meekijken in het tabblad van je bank, want dat zit in een ander hok. Dat kost wel wat extra geheugen, en daarom gebruikt een browser vaak zoveel.", "Your browser is not one program, but a whole group. Almost every website you have open runs in its own pen. If one tab freezes, you close only that tab and the rest keeps working. And a bad website cannot just look into your bank’s tab, because that is in a different pen. That does take extra memory, which is why a browser often uses so much."],
      bouwer: ["Browsers als Chrome en Firefox starten per website een eigen proces voor het tekenen en uitvoeren van de pagina. Zo’n proces krijgt bijna geen rechten: het mag niet zelf bestanden openen of het netwerk gebruiken, en moet alles vragen aan een hoofdproces. Dat kost extra geheugen, maar een lek in één pagina geeft geen toegang tot de andere.", "Browsers such as Chrome and Firefox start a separate process per website for drawing and running the page. Such a process gets almost no rights: it may not open files itself or use the network, and has to ask a main process for everything. That costs extra memory, but a hole in one page gives no access to the others."],
      maker: ["Site isolation geeft elke site een eigen rendererproces, wat na Spectre nodig werd omdat speculatieve uitvoering gegevens binnen één adresruimte kan lekken. De renderer draait in een sandbox met beperkte systeemaanroepen (seccomp op Linux, een restricted token op Windows) en communiceert via IPC met het browserproces, dat de rechten bewaakt.", "Site isolation gives every site its own renderer process, which became necessary after Spectre because speculative execution can leak data within one address space. The renderer runs in a sandbox with limited system calls (seccomp on Linux, a restricted token on Windows) and communicates via IPC with the browser process, which guards the permissions."]
    }
  ],
  proef: {
    w: "osHok",
    kop: ["Welk hok?", "Which pen?"],
    tekst: ["Kies bij elke situatie hoe het besturingssysteem de programma’s scheidt.", "For each situation, choose how the operating system separates the programs."],
    opdracht: ["Koppel alle vier goed.", "Match all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom maakt een browser een apart proces per tabblad?", "Why does a browser make a separate process per tab?"],
      opts: [
        ["Een vastgelopen website neemt dan niet alles mee", "A frozen website then does not take everything with it"],
        ["Zo laden webpagina’s twee keer zo snel als normaal", "That way web pages load twice as fast as normal"],
        ["Elk tabblad heeft dan zijn eigen internetverbinding", "Each tab then has its own internet connection"],
        ["Het besturingssysteem staat maar één tabblad per proces toe", "The operating system only allows one tab per process"]
      ],
      a: 0,
      why: ["Processen zijn van elkaar afgeschermd.", "Processes are shielded from each other."]
    },
    {
      q: ["Wat is het verschil tussen een container en een virtuele machine?", "What is the difference between a container and a virtual machine?"],
      opts: [
        ["Containers delen het besturingssysteem, een virtuele machine heeft een eigen", "Containers share the operating system, a virtual machine has its own"],
        ["Een container is een virtuele machine die op een telefoon draait", "A container is a virtual machine running on a phone"],
        ["Een virtuele machine start altijd sneller dan een container", "A virtual machine always starts faster than a container"],
        ["Containers zijn alleen voor spelletjes, virtuele machines voor werk", "Containers are only for games, virtual machines for work"]
      ],
      a: 0,
      why: ["Daarom is een container lichter, maar minder streng gescheiden.", "That is why a container is lighter, but less strictly separated."]
    },
    {
      q: ["Wat krijgt elk proces van het besturingssysteem? Kies er twee.", "What does each process get from the operating system? Choose two."],
      opts: [
        ["Een eigen paginatabel", "Its own page table"],
        ["Een eigen lijst geopende bestanden", "Its own list of opened files"],
        ["Een eigen processorchip", "Its own processor chip"],
        ["Een eigen stuk van het scherm dat niemand anders mag gebruiken", "Its own piece of the screen that nobody else may use"]
      ],
      a: [0, 1],
      why: ["Zo zien processen elkaars geheugen en bestanden niet.", "That way processes do not see each other’s memory and files."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Elk proces heeft eigen geheugen, eigen bestanden en zo min mogelijk rechten.", "Every process has its own memory, its own files and as few rights as possible."],
    ["Containers delen het besturingssysteem; een virtuele machine heeft een eigen.", "Containers share the operating system; a virtual machine has its own."],
    ["Hoe strenger het hok, hoe zwaarder, dus je kiest naar hoeveel je vertrouwt.", "The stricter the pen, the heavier, so you choose by how much you trust."]
  ]
});
