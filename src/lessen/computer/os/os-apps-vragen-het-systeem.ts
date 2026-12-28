import { les } from '../../les.ts';

export default les({
  slug: "ai-os-apps-vragen-het-systeem",
  titel: ["Apps vragen het systeem", "Apps ask the system"],
  doel: ["Ontdek waarom een app niet zelf bij de schijf, het netwerk of het scherm mag, maar het besturingssysteem moet vragen.", "Discover why an app may not go to the disk, the network or the screen itself, but has to ask the operating system."],
  leer: ["Een gewone app mag zelf rekenen, maar niet zelf bij de onderdelen. Voor alles daarbuiten doet hij een systeemaanroep: een vraag aan het besturingssysteem. De processor zelf bewaakt die grens met twee standen.", "An ordinary app may calculate on its own, but may not touch the parts itself. For everything outside that it makes a system call: a request to the operating system. The processor itself guards that boundary with two modes."],
  kaarten: [
    {
      kop: ["Twee standen in de processor", "Two modes in the processor"],
      tekst: ["De processor heeft twee standen. In de beschermde stand mag alles: de schijf lezen, het geheugen verdelen, het netwerk gebruiken. Daarin draait alleen het besturingssysteem zelf. Gewone apps draaien in de gewone stand en mogen alleen rekenen in hun eigen geheugen. Probeert een app toch iets wat niet mag, dan grijpt de chip zelf in en krijgt het systeem het stuur. Het is geen afspraak die je kunt negeren, maar een slot in de hardware.", "The processor has two modes. In the protected mode everything is allowed: reading the disk, dividing up memory, using the network. Only the operating system itself runs in it. Ordinary apps run in the ordinary mode and may only calculate in their own memory. If an app tries something it may not do, the chip itself steps in and the system takes the wheel. It is not an agreement you can ignore, but a lock in the hardware."],
      bouwer: ["Die standen heten bevoorrechte stand en gebruikersstand. Probeert een app in de gebruikersstand iets wat niet mag, dan stopt de processor hem meteen en geeft het besturingssysteem het woord.", "Those modes are called privileged mode and user mode. If an app in user mode tries something that is not allowed, the processor stops it at once and hands over to the operating system."],
      maker: ["Intel- en AMD-processors hebben vier ringen, waarvan er in de praktijk twee gebruikt worden: ring 0 voor het besturingssysteem en ring 3 voor apps. ARM-chips noemen ze uitzonderingsniveaus, van niveau 0 voor apps tot niveau 3 voor de beveiligde opstartcode.", "Intel and AMD processors have four rings, of which two are used in practice: ring 0 for the operating system and ring 3 for apps. ARM chips call them exception levels, from level 0 for apps to level 3 for the secure boot code."]
    },
    {
      kop: ["Een vraag aan het systeem", "A request to the system"],
      tekst: ["Wil een app een bestand lezen, dan vraagt hij het besturingssysteem: lees dit bestand voor mij. Dat heet een systeemaanroep. Het besturingssysteem kijkt of het mag, doet het werk en geeft het antwoord terug. Het lijkt op een loket: jij mag niet zelf het magazijn in, maar je vraagt wat je nodig hebt en iemand haalt het. Een gewone app klopt daar duizenden keren per seconde aan, zonder dat jij er iets van ziet.", "If an app wants to read a file, it asks the operating system: read this file for me. That is called a system call. The operating system checks whether it is allowed, does the work and gives the answer back. It is like a counter: you may not enter the storeroom yourself, but you ask for what you need and someone fetches it. An ordinary app knocks there thousands of times per second, without you seeing any of it."],
      bouwer: ["Een systeemaanroep gaat met een speciale opdracht die de processor naar de beschermde stand laat springen, op een vaste plek in het besturingssysteem. De app kan dus niet zelf kiezen waar hij binnenkomt.", "A system call goes with a special instruction that makes the processor jump to protected mode, at a fixed place in the operating system. So the app cannot choose for itself where it enters."],
      maker: ["Linux heeft zo’n 350 systeemaanroepen, zoals read, write, open en mmap. Elke aanroep heeft een nummer in een register; de opdracht syscall (op x86-64) of svc (op ARM) springt naar de ingang. Zo’n sprong kost honderd tot duizend tikken, dus snelle programma’s bundelen hun vragen.", "Linux has about 350 system calls, like read, write, open and mmap. Each call has a number in a register; the instruction syscall (on x86-64) or svc (on ARM) jumps to the entry. Such a jump costs a hundred to a thousand ticks, so fast programs bundle their requests."]
    },
    {
      kop: ["Waarom die grens?", "Why that boundary?"],
      tekst: ["Als elke app zelf bij de schijf mocht, kon één fout programma alles kapotmaken of je bestanden lezen. Door de grens kan een app die vastloopt alleen zichzelf laten vastlopen. De rest van de computer werkt gewoon door. Vroeger was dat anders: op oude thuiscomputers mocht elk programma overal bij. Een foutje in een spel betekende dan opnieuw opstarten, en alles wat je niet had opgeslagen was weg.", "If every app could go to the disk itself, one faulty program could break everything or read your files. Because of the boundary, an app that crashes can only crash itself. The rest of the computer just keeps working. It used to be different: on old home computers every program could reach everything. A small mistake in a game then meant restarting, and everything you had not saved was gone."],
      bouwer: ["Vroege thuiscomputers hadden die grens niet. Eén fout in een spel kon de hele computer laten vastlopen, zodat je hem uit en aan moest zetten.", "Early home computers did not have that boundary. One mistake in a game could freeze the whole computer, so you had to switch it off and on."],
      maker: ["Fouten in het besturingssysteem zelf zijn daarom het gevaarlijkst: wie daar binnenkomt, heeft alles. Daarom proberen moderne systemen zo weinig mogelijk code in de beschermde stand te draaien, en stuurprogramma’s zoveel mogelijk erbuiten.", "Mistakes in the operating system itself are therefore the most dangerous: whoever gets in there has everything. That is why modern systems try to run as little code as possible in protected mode, and device drivers outside it as much as possible."]
    },
    {
      kop: ["Wat een app wel zelf doet", "What an app does itself"],
      tekst: ["Rekenen, sorteren, plaatjes bewerken in het geheugen: dat doet een app gewoon zelf, zonder iets te vragen. Pas als hij iets van buiten nodig heeft of iets naar buiten wil sturen, klopt hij aan bij het besturingssysteem. Dat is ook sneller, want bij elke vraag moet de processor even van stand wisselen. Slimme apps vragen daarom liever één keer om een groot stuk dan duizend keer om een klein stukje.", "Calculating, sorting, editing pictures in memory: an app just does that itself, without asking anything. Only when it needs something from outside or wants to send something out does it knock on the door of the operating system. That is faster too, because with each question the processor has to switch mode for a moment. So clever apps would rather ask once for a large piece than a thousand times for a small one."],
      bouwer: ["Ook meer geheugen vragen, een klok lezen of een ander programma starten gaat via het besturingssysteem. Zelfs iets op het scherm zetten gaat uiteindelijk door een systeemaanroep.", "Asking for more memory, reading a clock or starting another program also goes through the operating system. Even putting something on the screen ends up going through a system call."],
      maker: ["Een programma dat veel kleine stukjes schrijft, wordt traag door al die sprongen. Bibliotheken verzamelen daarom eerst een buffer van een paar kilobyte en doen dan één aanroep. Met gereedschap als strace zie je elke aanroep die een programma doet.", "A program that writes many small pieces gets slow from all those jumps. Libraries therefore first collect a buffer of a few kilobytes and then make one call. With tools like strace you see every call a program makes."]
    },
    {
      kop: ["Op je telefoon", "On your phone"],
      tekst: ["Op je telefoon zie je die grens als een vraag: deze app wil je foto’s gebruiken. De app kan er niet zelf bij. Hij vraagt het besturingssysteem, en dat vraagt het aan jou. Zeg je nee, dan krijgt de app gewoon een lege lijst, of een melding dat het niet mag. Later van gedachten veranderen kan altijd bij de instellingen. Vraagt een zaklamp-app om je contacten, dan is nee een prima antwoord.", "On your phone you see that boundary as a question: this app wants to use your photos. The app cannot get to them itself. It asks the operating system, and that asks you. If you say no, the app simply gets an empty list, or a message that it is not allowed. You can always change your mind later in the settings. If a torch app asks for your contacts, no is a fine answer."],
      bouwer: ["Zo’n toestemming geldt per app. Een spel zonder toestemming voor je microfoon krijgt bij elke poging een nee van het besturingssysteem.", "Such permission holds per app. A game without permission for your microphone gets a no from the operating system at every attempt."],
      maker: ["Android en iOS geven elke app een eigen gebruiker en een eigen map. Toegang tot camera, plek en contacten loopt via diensten van het systeem die eerst de toestemming nakijken. Daarom kan een app ook achteraf een toestemming kwijtraken.", "Android and iOS give every app its own user and its own folder. Access to camera, location and contacts goes through services of the system that check the permission first. That is why an app can also lose a permission afterwards."]
    },
    {
      kop: ["Een voorbeeld: een foto opslaan", "An example: saving a photo"],
      tekst: ["Je tikt op Opslaan. De app vraagt het besturingssysteem: maak een bestand met deze naam. Het systeem kijkt of de app daar mag schrijven en geeft een nummertje terug. Dan zegt de app: schrijf deze getallen in bestand nummer 3. En tot slot: ik ben klaar met nummer 3. Drie vragen, en bij elke vraag besliste het systeem of het mocht. Jij merkt er niets van.", "You tap Save. The app asks the operating system: make a file with this name. The system checks whether the app may write there and gives back a little number. Then the app says: write these numbers to file number 3. And finally: I am done with number 3. Three questions, and with each question the system decided whether it was allowed. You notice none of it."],
      bouwer: ["Dat zijn drie systeemaanroepen: openen, schrijven en sluiten. Het nummertje heet een bestandsnummer (file descriptor). Bij openen controleert het besturingssysteem de rechten; bij schrijven alleen nog of het nummer bij deze app hoort. Een grote foto schrijft de app vaak in stukken, met een systeemaanroep per stuk.", "Those are three system calls: open, write and close. The little number is called a file descriptor. When opening, the operating system checks the permissions; when writing, only whether the number belongs to this app. A big photo is often written by the app in pieces, with one system call per piece."],
      maker: ["Op Linux: openat() geeft een file descriptor terug na een padopzoeking en rechtencontrole; write() kopieert de buffer naar de paginacache; close() laat de descriptor vrij. Elke aanroep is een overgang van user mode naar kernel mode van circa 100 nanoseconden. Met strace kun je alle aanroepen van een programma zien.", "On Linux: openat() returns a file descriptor after a path lookup and permission check; write() copies the buffer into the page cache; close() releases the descriptor. Each call is a transition from user mode to kernel mode of about 100 nanoseconds. With strace you can see all the calls of a program."]
    }
  ],
  proef: {
    w: "osZelf",
    kop: ["Zelf of vragen?", "Itself or ask?"],
    tekst: ["Mag een gewone app dit zelf doen, of moet hij het besturingssysteem vragen?", "May an ordinary app do this itself, or does it have to ask the operating system?"],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Wat is een systeemaanroep?", "What is a system call?"],
      opts: [
        ["Een vraag van een app aan het besturingssysteem", "A request from an app to the operating system"],
        ["Een telefoontje van de computer naar de maker van de app", "A phone call from the computer to the maker of the app"],
        ["Een melding dat er een nieuwe versie van het systeem is", "A notice that there is a new version of the system"],
        ["Een opdracht die een app zelf uitvoert zonder iemand te vragen", "An instruction an app carries out itself without asking anyone"]
      ],
      a: 0,
      why: ["Voor alles buiten zijn eigen geheugen vraagt een app het systeem.", "For everything outside its own memory an app asks the system."]
    },
    {
      q: ["Waarom mag een gewone app niet zelf bij de schijf?", "Why may an ordinary app not go to the disk itself?"],
      opts: [
        ["Eén fout programma zou dan alles kunnen beschadigen", "One faulty program could then damage everything"],
        ["De schijf is te langzaam voor een gewone app om te gebruiken", "The disk is too slow for an ordinary app to use"],
        ["Alleen apps uit een winkel kunnen een schijf aansturen", "Only apps from a store can drive a disk"],
        ["Een app weet niet hoe groot de schijf is en schrijft eroverheen", "An app does not know how big the disk is and writes past it"]
      ],
      a: 0,
      why: ["De grens beschermt de rest van de computer.", "The boundary protects the rest of the computer."]
    },
    {
      q: ["Wat doet een app zonder het besturingssysteem te vragen? Kies er twee.", "What does an app do without asking the operating system? Choose two."],
      opts: [
        ["Getallen optellen", "Adding numbers"],
        ["Een lijst sorteren in zijn geheugen", "Sorting a list in its memory"],
        ["Een bestand openen", "Opening a file"],
        ["Een bericht over het netwerk sturen", "Sending a message over the network"]
      ],
      a: [0, 1],
      why: ["Rekenen in je eigen geheugen mag zelf.", "Calculating in your own memory is allowed on your own."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De processor heeft een beschermde stand voor het besturingssysteem en een gewone stand voor apps.", "The processor has a protected mode for the operating system and an ordinary mode for apps."],
    ["Voor alles buiten zijn eigen geheugen doet een app een systeemaanroep.", "For everything outside its own memory an app makes a system call."],
    ["Door die grens laat een vastgelopen app alleen zichzelf vastlopen.", "Because of that boundary a crashed app only crashes itself."]
  ]
});
