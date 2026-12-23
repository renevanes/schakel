import { les } from '../../les';

export default les({
  slug: "bev-hoe-een-virusscanner-werkt",
  titel: ["Hoe een virusscanner werkt", "How a virus scanner works"],
  doel: ["Ontdek hoe een virusscanner kwaadaardige software herkent: aan zijn vingerafdruk, aan wat hij doet en aan wat anderen erover weten.", "Discover how a virus scanner recognises malicious software: by its fingerprint, by what it does and by what others know about it."],
  leer: ["Een virusscanner kijkt op drie manieren. Hij vergelijkt bestanden met een lijst bekende kwaadaardige bestanden. Hij let op wat een programma doet, zoals heel snel veel bestanden versleutelen. En hij vraagt in de cloud hoe vaak een bestand al gezien is en wie het gemaakt heeft. Geen van de drie is perfect, dus hij gebruikt ze samen. Op je computer zit er standaard al een.", "A virus scanner looks in three ways. It compares files with a list of known malicious files. It watches what a program does, such as encrypting a lot of files very quickly. And it asks the cloud how often a file has been seen and who made it. None of the three is perfect, so it uses them together. Your computer already has one as standard."],
  kaarten: [
    {
      kop: ["Een lijst met vingerafdrukken", "A list of fingerprints"],
      tekst: ["De oudste manier is vergelijken. Van elk bekend kwaadaardig bestand bewaart de maker van de scanner een vingerafdruk: een kort getal dat uit de inhoud volgt. De scanner rekent van elk bestand op je computer de vingerafdruk uit en kijkt of hij op de lijst staat. Die lijst wordt meerdere keren per dag bijgewerkt. Verandert er één teken in het bestand, dan klopt het getal niet meer.", "The oldest way is comparing. For every known malicious file the maker of the scanner keeps a fingerprint: a short number that follows from the content. The scanner works out the fingerprint of every file on your computer and checks whether it is on the list. That list is updated several times a day. If one character in the file changes, the number no longer matches."],
      bouwer: ["Die vingerafdruk is dezelfde soort als in de les over vingerafdrukken van bestanden: verander één letter en je krijgt een heel ander getal. Daarom zoekt een scanner ook naar kenmerkende stukjes in het bestand, die bij een hele familie kwaadaardige software horen.", "That fingerprint is the same kind as in the lesson on fingerprints of files: change one letter and you get a completely different number. That is why a scanner also searches for typical pieces in the file that belong to a whole family of malicious software."],
      maker: ["Aanvallers weten dat ook. Hun software verandert zichzelf bij elke besmetting een beetje, of pakt zich steeds anders in, zodat de vingerafdruk elke keer anders is. Een lijst met vingerafdrukken vangt daardoor vooral oude en slordige kwaadaardige software.", "Attackers know that too. Their software changes itself a little with every infection, or packs itself differently each time, so that the fingerprint is different every time. A list of fingerprints therefore mainly catches old and sloppy malicious software."]
    },
    {
      kop: ["Letten op wat het doet", "Watching what it does"],
      tekst: ["Een nieuw kwaadaardig programma staat nog op geen enkele lijst. Daarom let een scanner ook op gedrag. Een programma dat in een minuut duizenden bestanden versleutelt, dat zich in andere programma’s nestelt of dat je wachtwoorden uit de browser leest, is verdacht. Dan stopt de scanner het, ook als hij het nog nooit zag. Hij grijpt dan in terwijl het al bezig is.", "A new malicious program is not on any list yet. That is why a scanner also watches behaviour. A program that encrypts thousands of files in a minute, that nests itself inside other programs or that reads your passwords from the browser is suspicious. Then the scanner stops it, even if it has never seen it before. It then steps in while it is already happening."],
      heel: ['maker'], bouwer: ["Windows kan bijvoorbeeld mappen met je foto’s en documenten afschermen: alleen programma’s die je vertrouwt, mogen daarin schrijven. Probeert gijzelsoftware je foto’s te versleutelen, dan wordt het tegengehouden en krijg je een melding.", "Windows, for example, can shield folders with your photos and documents: only programs you trust may write in them. If ransomware tries to encrypt your photos, it is stopped and you get a notification."],
      maker: ["Ook op gedrag kan een scanner zich vergissen. Een programma voor reservekopieën leest en schrijft ook heel snel heel veel bestanden. Daarom kijkt de scanner naar het geheel: welk programma schrijft, waar schrijft het, en zijn de oude bestanden daarna nog leesbaar?", "A scanner can also be wrong about behaviour. A backup program also reads and writes a great many files very quickly. That is why the scanner looks at the whole picture: which program is writing, where is it writing, and can the old files still be read afterwards?"]
    },
    {
      kop: ["Wat anderen erover weten", "What others know about it"],
      tekst: ["Een scanner vraagt ook hoe bekend een bestand is. Een programma dat op miljoenen computers staat en ondertekend is door een bekende maker, is waarschijnlijk betrouwbaar. Een bestand dat niemand ooit eerder zag en net is gedownload, krijgt extra aandacht. Die kennis komt uit de cloud, van alle gebruikers samen. Een gloednieuw eigen programma ziet hij daarom ook eerst argwanend aan.", "A scanner also asks how well known a file is. A program that is on millions of computers and signed by a well-known maker is probably trustworthy. A file that nobody has ever seen before and has just been downloaded gets extra attention. That knowledge comes from the cloud, from all users together. That is why it is also wary at first of a brand-new program of your own."],
      bouwer: ["Daarom krijg je soms een waarschuwing als je een zeldzaam programma wilt starten, ook als het eerlijk is. Ziet de scanner ergens ter wereld dat een nieuw bestand kwaadaardig is, dan weten binnen een paar minuten alle andere computers het ook.", "That is why you sometimes get a warning when you want to start a rare program, even if it is honest. If the scanner sees anywhere in the world that a new file is malicious, all the other computers know within a few minutes too."],
      maker: ["De ondertekening werkt met een digitale handtekening, zoals bij certificaten. Een gestolen of gekochte handtekening is daarom veel waard voor aanvallers. Een handtekening zegt wie het programma maakte, niet dat het veilig is.", "The signing works with a digital signature, just as with certificates. A stolen or bought signature is therefore worth a lot to attackers. A signature says who made the program, not that it is safe."]
    },
    {
      kop: ["Vals alarm en gemiste aanvallen", "False alarms and missed attacks"],
      tekst: ["Een scanner maakt twee soorten fouten. Soms ziet hij een eerlijk programma voor kwaadaardig aan: vals alarm. Soms mist hij echte kwaadaardige software. Hoe strenger de scanner, hoe minder hij mist, maar hoe vaker hij vals alarm geeft. Makers zoeken steeds de goede balans. Het is als een rookmelder: gaat hij af bij elk geroosterd broodje, dan haalt iemand op een dag de batterij eruit.", "A scanner makes two kinds of mistakes. Sometimes it mistakes an honest program for a malicious one: a false alarm. Sometimes it misses real malicious software. The stricter the scanner, the less it misses, but the more often it gives a false alarm. Makers keep looking for the right balance. It is like a smoke alarm: if it goes off with every slice of toast, one day someone takes out the battery."],
      bouwer: ["Zo’n fout kan groot zijn. Een scanner die per ongeluk een onderdeel van Windows als gevaarlijk ziet, kan duizenden computers tegelijk laten vastlopen. Makers testen hun lijsten daarom eerst op een klein deel van de computers.", "Such a mistake can be big. A scanner that accidentally sees a part of Windows as dangerous can make thousands of computers freeze at once. That is why makers first test their lists on a small share of the computers."],
      maker: ["Vals alarm moet heel zeldzaam zijn. Een computer heeft al snel een paar honderdduizend bestanden. Een scanner die bij één op de miljoen eerlijke bestanden vals alarm geeft, geeft dan nog steeds af en toe een onterechte melding.", "False alarms must be very rare. A computer easily has a few hundred thousand files. A scanner that gives a false alarm on one in a million honest files will then still give a wrong warning now and then."]
    },
    {
      kop: ["Een voorbeeld: heb je een extra scanner nodig?", "An example: do you need an extra scanner?"],
      tekst: ["Op een Windows-computer zit de scanner Microsoft Defender standaard ingebouwd, en die is goed. Een tweede scanner erbij maakt je computer vooral trager. Op een telefoon draait elke app in een eigen afgeschermd hok, en controleert de app-winkel de apps. Een extra virusscanner-app is daar meestal niet nodig. Meer dan een scanner helpt het om alles bij te werken en rustig te kijken voor je iets opent.", "A Windows computer has the scanner Microsoft Defender built in as standard, and it is good. A second scanner on top mainly makes your computer slower. On a phone every app runs in its own shielded box, and the app store checks the apps. An extra virus scanner app is usually not needed there. Keeping everything updated and looking calmly before you open something helps more than a scanner."],
      bouwer: ["Belangrijker dan een extra scanner zijn updates, een reservekopie en nadenken voor je klikt. Een scanner is de laatste laag: hij vangt wat door de andere lagen kwam. Waarschuwingen die opeens in je browser verschijnen dat je computer besmet is, zijn zelf meestal oplichting.", "More important than an extra scanner are updates, a backup and thinking before you click. A scanner is the last layer: it catches what got through the other layers. Warnings that suddenly appear in your browser saying your computer is infected are usually scams themselves."],
      maker: ["Een scanner draait met de hoogste rechten op je computer, dus een fout in de scanner zelf is gevaarlijk. In 2024 liet een foute update van een beveiligingsbedrijf wereldwijd zo’n 8,5 miljoen Windows-computers vastlopen, waaronder die van luchthavens en ziekenhuizen.", "A scanner runs with the highest rights on your computer, so a mistake in the scanner itself is dangerous. In 2024 a faulty update from a security company made about 8.5 million Windows computers worldwide freeze, including those of airports and hospitals."]
    },
    {
      kop: ["Eerst in een proeftuin", "First in a test garden"],
      tekst: ["Twijfelt een scanner over een bestand, dan kan hij het eerst laten draaien in een afgesloten proeftuin: een nepcomputer die niet bij jouw bestanden of je netwerk kan. Daar kijkt de scanner wat het programma doet. Versleutelt het bestanden, of belt het naar een vreemde server? Dan komt het nooit op jouw echte computer. Slimme makers laten hun programma daarom eerst een tijdje wachten.", "If a scanner doubts a file, it can first run it in a closed test garden: a fake computer that cannot reach your files or your network. There the scanner watches what the program does. Does it encrypt files, or call a strange server? Then it never reaches your real computer. That is why clever makers let their program wait a while first."],
      bouwer: ["Makers van kwaadaardige software weten dat ook. Hun programma kijkt daarom eerst of het in een proeftuin zit: beweegt er een muis, staan er echte documenten, is de computer al lang aan? Zo niet, dan doet het niets en lijkt het onschuldig. Proeftuinen doen daarom steeds beter alsof ze een gewone, gebruikte computer zijn.", "Makers of malicious software know this too. So their program first checks whether it is in a test garden: does a mouse move, are there real documents, has the computer been on for a long time? If not, it does nothing and looks harmless. So test gardens are getting better at pretending to be an ordinary, used computer."],
      maker: ["Dynamische analyse in een sandbox voert het sample uit in een geïnstrumenteerde VM en logt API-aanroepen, bestands- en registerwijzigingen en netwerkverkeer. Evasion: VM-artefacten detecteren (CPUID, MAC-prefixen, drivers), wachten op gebruikersinteractie of lange sleeps. Sandboxen reageren met bare-metal-analyse, tijdversnelling en gesimuleerde gebruikersactiviteit.", "Dynamic analysis in a sandbox runs the sample in an instrumented VM and logs API calls, file and registry changes and network traffic. Evasion: detecting VM artefacts (CPUID, MAC prefixes, drivers), waiting for user interaction or long sleeps. Sandboxes respond with bare-metal analysis, time acceleration and simulated user activity."]
    },
    {
      kop: ["Een vluchtrecorder op je laptop", "A flight recorder on your laptop"],
      tekst: ["Op computers van organisaties draait vaak meer dan een scanner. Er draait een soort vluchtrecorder die bijhoudt welke programma’s starten, welke bestanden ze openen en met wie ze praten. Ziet een beveiliger iets verdachts, dan kan die terugkijken wat er gebeurde. En hij kan de laptop met één klik van het netwerk halen. Dat vraagt wel om duidelijke afspraken over wie er mag meekijken.", "Computers at organisations often run more than a scanner. A kind of flight recorder runs that keeps track of which programs start, which files they open and who they talk to. If a security person sees something suspicious, they can look back at what happened. And they can take the laptop off the network with one click. That does call for clear agreements about who may look."],
      bouwer: ["Het idee is anders dan bij een gewone scanner. Een scanner probeert alles bij de deur tegen te houden. De vluchtrecorder gaat ervan uit dat er soms toch iets doorheen komt, en zorgt dat je het snel ziet en weet hoe ver het kwam. Een aanval die je na tien minuten stopt, doet veel minder schade dan een die maanden ongezien blijft.", "The idea differs from an ordinary scanner. A scanner tries to stop everything at the door. The flight recorder assumes that something will sometimes get through anyway, and makes sure you see it quickly and know how far it got. An attack you stop after ten minutes does far less harm than one that stays unseen for months."],
      maker: ["Endpoint detection and response (EDR) verzamelt telemetrie van processen, command lines, bestandsbewerkingen en netwerkverbindingen, stuurt die naar een centrale analyse en kan reageren met procesbeëindiging of netwerkisolatie. Detectie werkt op gedragsregels (bijvoorbeeld Office dat PowerShell start) en koppeling aan het MITRE-overzicht van aanvalstechnieken; XDR voegt mail- en identiteitsdata toe.", "Endpoint detection and response (EDR) collects telemetry from processes, command lines, file operations and network connections, sends it to central analysis and can respond with process termination or network isolation. Detection works on behaviour rules (for example Office starting PowerShell) and mapping to the MITRE catalogue of attack techniques; XDR adds mail and identity data."]
    }
  ],
  proef: {
    w: "kwaadScanner",
    kop: ["Proefje: hoe vangt de scanner het?", "Try it: how does the scanner catch it?"],
    tekst: ["Een scanner vergelijkt vingerafdrukken, let op gedrag en vraagt in de cloud hoe bekend een bestand is.", "A scanner compares fingerprints, watches behaviour and asks the cloud how well known a file is."],
    opdracht: ["Kies bij elk geval de manier die het vangt.", "Choose for each case the way that catches it."]
  },
  vragen: [
    {
      q: ["Waarom vangt een lijst met vingerafdrukken nieuwe kwaadaardige software slecht?", "Why does a list of fingerprints catch new malicious software poorly?"],
      opts: [
        ["Nieuwe software staat nog niet op de lijst", "New software is not on the list yet"],
        ["Vingerafdrukken werken alleen bij foto’s", "Fingerprints only work for photos"],
        ["De lijst is te groot om te lezen", "The list is too big to read"],
        ["Nieuwe software heeft geen vingerafdruk", "New software has no fingerprint"]
      ],
      a: 0,
      why: ["Een vingerafdruk komt pas op de lijst als iemand het bestand al eens als kwaadaardig heeft gezien.", "A fingerprint only gets on the list once someone has already seen the file as malicious."]
    },
    {
      q: ["Een onbekend programma begint in een minuut duizenden bestanden te versleutelen. Wat doet een goede scanner?", "An unknown program starts encrypting thousands of files in a minute. What does a good scanner do?"],
      opts: [
        ["Het stoppen, omdat het gedrag verdacht is", "Stop it: its behaviour is suspicious"],
        ["Niets, want het staat op geen lijst", "Nothing, because it is not on any list"],
        ["Het programma sneller laten werken", "Make the program run faster"],
        ["Wachten tot de volgende update", "Wait until the next update"]
      ],
      a: 0,
      why: ["Zo gedraagt gijzelsoftware zich. Ook als de scanner het nooit zag, stopt hij het op zijn gedrag.", "That is how ransomware behaves. Even if the scanner never saw it, it stops it on its behaviour."]
    },
    {
      q: ["Wat zegt een digitale handtekening op een programma?", "What does a digital signature on a program tell you?"],
      opts: [
        ["Wie het programma maakte", "Who made the program"],
        ["Dat het programma veilig is", "That the program is safe"],
        ["Dat het programma gratis is", "That the program is free"],
        ["Hoe vaak het gedownload is", "How often it was downloaded"]
      ],
      a: 0,
      why: ["Een handtekening zegt wie het maakte. Ook een gestolen handtekening kan op kwaadaardige software staan.", "A signature says who made it. A stolen signature can also be on malicious software."]
    }
  ],
  kern: [
    ["Een scanner vergelijkt vingerafdrukken met een lijst bekende kwaadaardige bestanden.", "A scanner compares fingerprints with a list of known malicious files."],
    ["Nieuwe software vangt hij op gedrag en op hoe bekend een bestand in de cloud is.", "New software it catches by behaviour and by how well known a file is in the cloud."],
    ["Strenger betekent minder missen maar meer vals alarm; de scanner is de laatste laag, niet de enige.", "Stricter means missing less but more false alarms; the scanner is the last layer, not the only one."]
  ]
});
