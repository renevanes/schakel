import { les } from '../../les';

export default les({
  slug: "ai-een-app-krijgt-geheugen",
  titel: ["Een app krijgt geheugen", "An app gets memory"],
  doel: ["Ontdek waarom één app kan vastlopen terwijl de rest gewoon doorgaat.", "Discover why one app can freeze while the rest carries on."],
  leer: ["Het besturingssysteem geeft elke app een eigen stuk geheugen en zet er een muur omheen.", "The operating system gives every app its own piece of memory and puts a wall around it."],
  kaarten: [
    {
      kop: ["Iedereen in hetzelfde geheugen", "Everyone in the same memory"],
      tekst: ["Het werkgeheugen is één lange rij plekken, en alle apps gebruiken het tegelijk: de muziek, de browser, een spel. Als elke app overal mocht schrijven, kon één fout in het spel de getallen van de muziek overschrijven. Dan stopt de muziek, of loopt alles vast. Zo ging het vroeger ook echt: één slecht programma en je kon de hele computer opnieuw aanzetten. Er moet dus iemand zijn die de plekken uitdeelt en oplet.", "The working memory is one long row of places, and all apps use it at the same time: the music, the browser, a game. If every app could write anywhere, one mistake in the game could overwrite the numbers of the music. Then the music stops, or everything freezes. It really used to be like that: one bad program and you had to restart the whole computer. So there has to be someone who hands out the places and keeps an eye on them."],
      bouwer: ["Het werkgeheugen (RAM) van een laptop heeft miljarden plekken, elk met een adres. Alle programma’s die draaien staan er tegelijk in. Zonder afspraken kan elk programma elk adres lezen en beschrijven, ook dat van een ander programma.", "The working memory (RAM) of a laptop has billions of places, each with an address. All programs that are running sit in it at the same time. Without agreements, every program can read and write every address, including those of another program."],
      maker: ["Eenvoudige microcontrollers en de eerste pc’s werkten zo: één rij adressen voor alles. Een verkeerd adres in één programma overschrijft dan de gegevens of de opdrachten van een ander, of van het besturingssysteem zelf.", "Simple microcontrollers and the first PCs worked like that: one row of addresses for everything. A wrong address in one program then overwrites the data or the instructions of another, or of the operating system itself."]
    },
    {
      kop: ["Eerst om ruimte vragen", "Asking for room first"],
      tekst: ["Een app pakt niet zomaar geheugen. Hij vraagt het besturingssysteem: ik heb ruimte nodig voor een foto. Het besturingssysteem zoekt een vrij stuk en zegt waar het begint. Is de app klaar, dan geeft hij het terug, zodat een andere app het kan gebruiken. Het lijkt op een zaal huren: jij zegt hoeveel mensen er komen, en de beheerder wijst een ruimte aan. Is er niets meer vrij, dan krijg je nee, en kan de foto niet open.", "An app does not just grab memory. It asks the operating system: I need room for a photo. The operating system finds a free piece and says where it starts. When the app is done, it gives the piece back, so another app can use it. It is like hiring a room: you say how many people are coming, and the caretaker points out a space. If nothing is free, the answer is no, and the photo cannot open."],
      bouwer: ["Het besturingssysteem houdt bij welke stukken geheugen vrij zijn en welke bij welke app horen. Een app die steeds geheugen vraagt maar nooit iets teruggeeft, groeit en groeit. Dat heet een geheugenlek: na een tijd wordt de hele laptop traag.", "The operating system keeps track of which pieces of memory are free and which belong to which app. An app that keeps asking for memory but never gives anything back grows and grows. That is called a memory leak: after a while the whole laptop gets slow."],
      maker: ["Een app vraagt het besturingssysteem om geheugen in vaste blokken, pagina’s van meestal 4 kilobyte, en verdeelt die zelf verder over zijn foto’s, tekst en lijstjes. Sluit je een app af, dan krijgt het besturingssysteem al zijn pagina’s terug, ook wat de app vergat terug te geven.", "An app asks the operating system for memory in fixed blocks, pages of usually 4 kilobytes, and divides those itself among its photos, text and lists. When you close an app, the operating system gets all its pages back, including what the app forgot to return."]
    },
    {
      kop: ["Een muur om elke app", "A wall around every app"],
      tekst: ["Het besturingssysteem zet om het stuk van elke app een muur. Een stukje van de processor helpt daarbij: bij elke plek die een app wil lezen of schrijven, kijkt het of die plek bij die app hoort. Zo niet, dan mag het niet. Elke app ziet alleen zijn eigen stuk, alsof hij alleen is. De app merkt daar niets van: het nakijken gebeurt in de chip zelf en kost bijna geen tijd.", "The operating system puts a wall around the piece of every app. A part of the processor helps: for every place an app wants to read or write, it checks whether that place belongs to that app. If not, it is not allowed. Every app sees only its own piece, as if it were alone. The app notices nothing of this: the check happens in the chip itself and takes hardly any time."],
      bouwer: ["Die muur heet geheugenbescherming. Een onderdeel van de processor, de geheugenbeheerder (MMU), controleert bij elke opdracht of het adres bij het programma hoort. Elke app krijgt zijn eigen adressen vanaf 0; de geheugenbeheerder vertaalt die naar echte plekken in het werkgeheugen.", "That wall is called memory protection. A part of the processor, the memory management unit (MMU), checks at every instruction whether the address belongs to the program. Every app gets its own addresses starting from 0; the MMU translates them to real places in the working memory."],
      maker: ["Elk programma krijgt een eigen adresruimte (virtueel geheugen). De MMU vertaalt per pagina van 4 kilobyte met een tabel die het besturingssysteem bijhoudt. Een pagina die niet in de tabel van het programma staat, kan het niet bereiken. Zo kan ook schadelijke software niet stiekem in het geheugen van je bank-app lezen.", "Every program gets its own address space (virtual memory). The MMU translates per page of 4 kilobytes using a table that the operating system keeps. A page that is not in the program’s table cannot be reached. That way harmful software cannot secretly read the memory of your banking app either."]
    },
    {
      kop: ["Crashen zonder de rest", "Crashing without the rest"],
      tekst: ["Schrijft een app toch buiten zijn muur, dan stopt de processor hem meteen en roept hij het besturingssysteem. Dat sluit alleen die app: hij crasht. De muziek en de browser merken er niets van. Vervelend voor het spel, maar de rest is veilig. Daarna is het geheugen van die app meteen weer vrij voor een ander. Wat je niet had opgeslagen ben je wel kwijt, want dat stond alleen in dat stuk.", "If an app does write outside its wall, the processor stops it at once and calls the operating system. That closes only that app: it crashes. The music and the browser notice nothing. Annoying for the game, but the rest is safe. After that the memory of that app is free for another one at once. What you had not saved is lost, though, because it was only in that piece."],
      bouwer: ["Bij een adres buiten zijn stuk geeft de geheugenbeheerder een seintje (interrupt) aan het besturingssysteem. Dat stopt alleen het programma dat de fout maakte en geeft zijn geheugen vrij. Daarom zie je een melding dat de app is gestopt, en draait de rest gewoon door.", "At an address outside its piece, the MMU gives a signal (interrupt) to the operating system. That stops only the program that made the mistake and frees its memory. That is why you see a message that the app has stopped, while the rest just keeps running."],
      maker: ["Omdat ook het besturingssysteem zelf achter zo’n muur staat, kan een app het niet overschrijven. Zit de fout in het besturingssysteem zelf, dan loopt wel alles vast: een blauw scherm, of de laptop start opnieuw.", "Because the operating system itself also sits behind such a wall, an app cannot overwrite it. If the mistake is in the operating system itself, everything does freeze: a blue screen, or the laptop restarts."]
    },
    {
      kop: ["Een voorbeeld: drie apps, zestien plekken", "An example: three apps, sixteen places"],
      tekst: ["Stel dat het geheugen zestien plekken heeft. De muziek krijgt plek 0 tot en met 3, de browser 4 tot en met 9, het spel 10 tot en met 15. Door een fout wil het spel op plek 2 schrijven. De processor ziet: plek 2 hoort bij de muziek. Hij stopt het spel, en de muziek speelt door. Zonder muur was op plek 2 een stukje liedje overschreven. Dat had je later gehoord als een rare tik.", "Suppose the memory has sixteen places. The music gets places 0 to 3, the browser 4 to 9, the game 10 to 15. Because of a mistake, the game wants to write to place 2. The processor sees: place 2 belongs to the music. It stops the game, and the music plays on. Without a wall, a piece of the song in place 2 would have been overwritten. You would have heard that later as an odd click."],
      heel: ['bouwer'], bouwer: ["Zestien adressen: muziek 0 tot en met 3, browser 4 tot en met 9, spel 10 tot en met 15. Het spel schrijft naar adres 2. De geheugenbeheerder ziet dat adres 2 niet in het stuk van het spel ligt en geeft een interrupt. Het besturingssysteem stopt het spel en geeft plek 10 tot en met 15 vrij.", "Sixteen addresses: music 0 to 3, browser 4 to 9, game 10 to 15. The game writes to address 2. The MMU sees that address 2 is not in the game’s piece and gives an interrupt. The operating system stops the game and frees places 10 to 15."],
      maker: ["In het echt ziet het spel zijn eigen adressen 0 tot en met 5; de MMU telt er 10 bij op en controleert of het resultaat onder 16 blijft. Zo werkte de eerste vorm van geheugenbescherming: een beginadres en een grens per programma. Pagina’s met een tabel kwamen later, omdat je dan geen aaneengesloten stuk meer hoeft te vinden.", "In reality the game sees its own addresses 0 to 5; the MMU adds 10 and checks that the result stays below 16. That is how the first kind of memory protection worked: a start address and a limit per program. Pages with a table came later, because then you no longer have to find one unbroken piece."]
    },
    {
      kop: ["Vergeten terug te geven", "Forgetting to give it back"],
      tekst: ["Een app die geheugen vraagt, moet het ook weer teruggeven als hij het niet meer nodig heeft. Vergeet hij dat, dan groeit hij steeds verder, ook al doet hij niets nieuws. Na een paar uur gebruikt zo’n app ineens gigabytes en wordt alles traag. Sluit je de app, dan neemt het besturingssysteem al zijn geheugen in één keer terug. Zo’n fout heet een geheugenlek.", "An app that asks for memory must also give it back when it no longer needs it. If it forgets, it keeps growing, even though it does nothing new. After a few hours such an app suddenly uses gigabytes and everything gets slow. When you close the app, the operating system takes back all its memory at once. Such a fault is called a memory leak."],
      bouwer: ["Dat heet een geheugenlek. Een app vraagt telkens een stuk geheugen, bijvoorbeeld voor elk nieuw bericht, maar geeft het oude niet vrij. Veel programmeertalen ruimen zelf op wat niet meer gebruikt wordt (garbage collection). Toch kan een lek blijven bestaan als de app per ongeluk nog ergens een verwijzing naar het oude stuk bewaart.", "That is called a memory leak. An app keeps asking for a piece of memory, for example for every new message, but does not release the old one. Many programming languages clean up by themselves what is no longer used (garbage collection). Yet a leak can remain if the app accidentally still keeps a reference to the old piece somewhere."],
      maker: ["In C moet elke malloc een bijbehorende free hebben; in talen met garbage collection lekt geheugen via bereikbare maar ongebruikte objecten, zoals een cache zonder grens of een vergeten event-listener. Het besturingssysteem ziet alleen het virtuele geheugen van het proces groeien. Bij beëindiging worden alle pagina’s van het proces vrijgegeven, ongeacht wat de app vergat.", "In C every malloc needs a matching free; in languages with garbage collection memory leaks through reachable but unused objects, such as an unbounded cache or a forgotten event listener. The operating system only sees the process’s virtual memory grow. On termination all pages of the process are released, whatever the app forgot."]
    }
  ],
  proef: {
    w: "geheugen",
    kop: ["Proefje: een muur om elke app", "Try it: a wall around every app"],
    tekst: ["Drie apps delen zestien plekken. Laat het spel een fout maken, met en zonder muur, en kijk wat er met de muziek gebeurt.", "Three apps share sixteen places. Let the game make a mistake, with and without a wall, and see what happens to the music."],
    opdracht: ["Laat het spel fout schrijven zonder dat de muziek stopt.", "Let the game write wrongly without the music stopping."]
  },
  vragen: [
    {
      q: ["Het spel schrijft op een plek van de muziek, en er is een muur. Wat gebeurt er?", "The game writes to a place of the music, and there is a wall. What happens?"],
      opts: [
        ["Het spel stopt en de muziek speelt door", "The game stops and the music plays on"],
        ["De muziek hapert en het spel gaat door", "The music stutters and the game carries on"],
        ["Alle apps stoppen tegelijk", "All apps stop at the same time"],
        ["Het spel krijgt die plek erbij", "The game gets that place as well"]
      ],
      a: 0,
      why: ["De processor ziet dat de plek niet bij het spel hoort. Het besturingssysteem stopt alleen het spel.", "The processor sees that the place does not belong to the game. The operating system stops only the game."]
    },
    {
      q: ["Waarom vraagt een app geheugen aan het besturingssysteem?", "Why does an app ask the operating system for memory?"],
      opts: [
        ["Zodat twee apps nooit dezelfde plek gebruiken", "So two apps never use the same place"],
        ["Zodat de processor sneller gaat tikken", "So the processor ticks faster"],
        ["Zodat de app minder stroom gebruikt", "So the app uses less power"],
        ["Zodat het scherm meer kleuren toont", "So the screen shows more colours"]
      ],
      a: 0,
      why: ["Het besturingssysteem houdt bij welk stuk bij welke app hoort, en geeft een vrij stuk.", "The operating system keeps track of which piece belongs to which app, and hands out a free piece."]
    },
    {
      q: ["Een app vraagt steeds geheugen, maar geeft nooit iets terug. Wat gebeurt er?", "An app keeps asking for memory but never gives any back. What happens?"],
      opts: [
        ["Hij neemt steeds meer geheugen in beslag", "It takes up more and more memory"],
        ["Het geheugen wordt vanzelf groter", "The memory grows by itself"],
        ["De andere apps krijgen juist meer ruimte", "The other apps get more room instead"],
        ["De processor gooit zijn oude stukken weg", "The processor throws away its old pieces"]
      ],
      a: 0,
      why: ["Wat niet terugkomt, kan geen andere app gebruiken. Pas als je de app sluit, krijgt het besturingssysteem alles terug.", "What does not come back cannot be used by another app. Only when you close the app does the operating system get everything back."]
    }
  ],
  kern: [
    ["Alle apps delen hetzelfde werkgeheugen, en vragen het besturingssysteem om een eigen stuk.", "All apps share the same working memory, and ask the operating system for a piece of their own."],
    ["De processor controleert bij elke plek of die bij de app hoort: een muur om elke app.", "The processor checks for every place whether it belongs to the app: a wall around every app."],
    ["Schrijft een app buiten zijn muur, dan stopt alleen die app en lopen de andere door.", "If an app writes outside its wall, only that app stops and the others carry on."]
  ]
});
