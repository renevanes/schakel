import { les } from '../../les.ts';

export default les({
  slug: "ai-os-bestanden-op-een-schijf",
  titel: ["Bestanden op een schijf", "Files on a disk"],
  doel: ["Ontdek hoe het besturingssysteem bestanden in blokken op een schijf bewaart en ze heel houdt, ook als de stroom uitvalt.", "Discover how the operating system keeps files in blocks on a disk and keeps them intact, even when the power fails."],
  leer: ["Een schijf kent alleen genummerde blokken. Het bestandssysteem houdt bij welke blokken bij welk bestand horen, in een inhoudsopgave. Een logboek zorgt dat een half geschreven bestand na stroomuitval netjes hersteld wordt.", "A disk only knows numbered blocks. The file system keeps track of which blocks belong to which file, in a table of contents. A log makes sure a half-written file is neatly repaired after a power failure."],
  kaarten: [
    {
      kop: ["Alleen genummerde blokken", "Only numbered blocks"],
      tekst: ["Een schijf weet niets van bestanden of mappen. Hij kent alleen blokken van 4 kilobyte met een nummer. Het besturingssysteem maakt daar bestanden van: het bestandssysteem houdt bij welke blokken samen jouw foto vormen. Een foto van 4 megabyte is dus zo’n duizend blokken, en die hoeven niet eens naast elkaar te liggen. De naam en de map staan in een aparte lijst, net als de inhoudsopgave van een boek.", "A disk knows nothing about files or folders. It only knows blocks of 4 kilobytes with a number. The operating system turns those into files: the file system keeps track of which blocks together form your photo. So a photo of 4 megabytes is about a thousand blocks, and they do not even have to lie next to each other. The name and the folder are in a separate list, like the contents page of a book."],
      bouwer: ["Voor elk bestand staat een regel met de naam, de grootte, wie het mag lezen en de nummers van zijn blokken. Een map is eigenlijk ook een bestand: een lijst met namen en waar hun regels staan.", "For every file there is an entry with the name, the size, who may read it and the numbers of its blocks. A folder is actually also a file: a list of names and where their entries are."],
      maker: ["In Linux heet zo’n regel een inode. Moderne bestandssystemen slaan geen losse bloknummers op, maar reeksen: begin bij blok 81.920 en neem er 300. Zo past ook een groot bestand in één korte regel.", "In Linux such an entry is called an inode. Modern file systems do not store separate block numbers, but ranges: start at block 81,920 and take 300. That way even a large file fits in one short entry."]
    },
    {
      kop: ["Stroom eraf halverwege", "Power off halfway"],
      tekst: ["Een bestand opslaan kost meerdere stappen: blokken schrijven en de inhoudsopgave bijwerken. Valt de stroom halverwege uit, dan klopt de inhoudsopgave niet meer met de blokken. Vroeger moest de computer daarna lang de hele schijf nakijken. Nu schrijft het systeem eerst kort op wat het gaat doen, als in een logboek, en pas daarna doet het het. Gaat het mis, dan leest het bij het opstarten het logboek en maakt het af of terug.", "Saving a file takes several steps: writing blocks and updating the table of contents. If the power fails halfway, the table of contents no longer matches the blocks. In the past the computer then had to check the whole disk for a long time. Now the system first briefly notes what it is going to do, as in a logbook, and only then does it. If it goes wrong, it reads the logbook when starting up and finishes or undoes the job."],
      bouwer: ["Moderne bestandssystemen schrijven daarom eerst in een logboek wat ze gaan doen. Pas daarna doen ze het echt, en dan strepen ze het af. Na een stroomuitval kijkt het systeem alleen in het logboek wat nog niet af was.", "Modern file systems therefore first write in a log what they are going to do. Only then do they really do it, and then they tick it off. After a power failure the system only looks in the log for what was not finished yet."],
      maker: ["Zo’n logboek heet een journaal. Meestal staat alleen de inhoudsopgave erin, niet de inhoud zelf, omdat dat het schrijven anders twee keer zo traag maakt. Andere bestandssystemen overschrijven nooit iets: ze schrijven een nieuwe versie ergens anders en verzetten dan in één keer de wijzer.", "Such a log is called a journal. Usually only the table of contents goes in, not the contents themselves, because otherwise writing would be twice as slow. Other file systems never overwrite anything: they write a new version elsewhere and then move the pointer in one go."]
    },
    {
      kop: ["Weggooien is niet wissen", "Throwing away is not erasing"],
      tekst: ["Gooi je een bestand weg, dan haalt het besturingssysteem alleen de regel uit de inhoudsopgave en meldt het de blokken als vrij. De inhoud zelf staat er nog, tot er iets anders overheen wordt geschreven. Daarom kan een herstelprogramma een foto soms terughalen, als je meteen stopt met het apparaat te gebruiken. Doe je een laptop weg, dan is de prullenbak legen dus niet genoeg: wis hem dan helemaal via de instellingen.", "If you throw a file away, the operating system only removes the entry from the table of contents and marks the blocks as free. The contents themselves are still there, until something else is written over them. That is why a recovery program can sometimes bring a photo back, if you stop using the device at once. So if you give a laptop away, emptying the bin is not enough: then wipe it completely in the settings."],
      bouwer: ["Daarom kunnen hulpprogramma’s weggegooide foto’s soms terughalen. Wil je iets echt kwijt, dan moet je de schijf versleutelen of overschrijven.", "That is why recovery tools can sometimes bring back thrown-away photos. If you really want something gone, you have to encrypt or overwrite the disk."],
      maker: ["Een SSD maakt het ingewikkelder: hij schrijft nooit op dezelfde plek, maar verspreidt het schrijven om slijtage te voorkomen. Het besturingssysteem meldt vrije blokken met een trim-opdracht, zodat de SSD ze op zijn eigen moment echt wist. Voor echt wissen gebruik je de wisopdracht van de schijf zelf, of versleuteling.", "An SSD makes it more complicated: it never writes to the same place, but spreads the writing to avoid wear. The operating system reports free blocks with a trim command, so the SSD really erases them at its own moment. For real erasing you use the disk’s own erase command, or encryption."]
    },
    {
      kop: ["Eerst in het geheugen", "First in memory"],
      tekst: ["Als je opslaat, staat je bestand vaak nog even alleen in het werkgeheugen. Het besturingssysteem schrijft het een paar seconden later naar de schijf, samen met ander werk. Dat is veel sneller dan elke kleine verandering meteen te schrijven. Het nadeel ken je misschien: trek je een USB-stick er te vroeg uit, dan kan het laatste stuk missen. Veilig verwijderen betekent eigenlijk: schrijf nu alles weg wat nog wacht.", "When you save, your file is often still only in working memory for a moment. The operating system writes it to the disk a few seconds later, together with other work. That is much faster than writing every small change at once. You may know the drawback: pull a USB stick out too early, and the last piece may be missing. Ejecting safely really means: write away now everything that is still waiting."],
      bouwer: ["Daarom moet je een USB-stick eerst uitwerpen voordat je hem uittrekt: dan schrijft het systeem alles wat nog in het geheugen wacht.", "That is why you have to eject a USB stick first before you pull it out: then the system writes everything that is still waiting in memory."],
      maker: ["Programma’s die zeker willen zijn, zoals een database, vragen met fsync om alles nu echt op de schijf te zetten. Dat kost milliseconden per keer, dus een database verzamelt veel wijzigingen en doet één fsync voor allemaal.", "Programs that want to be sure, like a database, ask with fsync to really put everything on the disk now. That costs milliseconds each time, so a database collects many changes and does one fsync for all of them."]
    },
    {
      kop: ["Wie mag wat?", "Who may do what?"],
      tekst: ["Bij elk bestand staat wie het mag lezen, wie het mag veranderen en wie het mag starten. Daarom kan een andere gebruiker op dezelfde computer jouw bestanden niet zomaar openen. Ook programma’s zijn aan die regels gebonden, want elk programma draait namens iemand. Wil je echt bij de belangrijke bestanden van het systeem, dan vraagt je computer eerst om een wachtwoord. Dat is geen pesterij, maar het moment om even na te denken.", "Every file says who may read it, who may change it and who may run it. That is why another user on the same computer cannot just open your files. Programs are bound by those rules too, because each program runs on behalf of someone. If you really want to get at the important system files, your computer first asks for a password. That is not to annoy you, but the moment to think for a second."],
      bouwer: ["Het besturingssysteem kijkt dat na bij elke systeemaanroep die een bestand opent. Een app die als jou draait, mag dus alleen wat jij mag.", "The operating system checks that at every system call that opens a file. An app running as you may only do what you may do."],
      maker: ["In Linux heeft elk bestand drie keer drie rechten: lezen, schrijven en uitvoeren, voor de eigenaar, de groep en de rest, zoals rwxr-x---. Windows en macOS gebruiken daarnaast lijsten met regels per gebruiker of groep.", "In Linux every file has three times three rights: read, write and run, for the owner, the group and the rest, like rwxr-x---. Windows and macOS also use lists with rules per user or group."]
    },
    {
      kop: ["Een map is ook een bestand", "A folder is a file too"],
      tekst: ["Een map lijkt een doos waar bestanden in zitten. Maar op de schijf is een map gewoon een klein bestand met een lijstje: deze naam hoort bij dat nummer. Het nummer wijst naar de gegevens van het bestand. Verplaats je een bestand naar een andere map op dezelfde schijf, dan verhuist alleen die regel. Daarom gaat dat zo snel, ook bij een grote film. Pas dan is het echt klaar.", "A folder looks like a box with files in it. But on the disk a folder is just a small file with a list: this name belongs to that number. The number points to the file’s data. If you move a file to another folder on the same disk, only that line moves. That is why it is so fast, even for a big film. Only then is it really done."],
      bouwer: ["Elk bestand heeft een beschrijving met grootte, rechten, tijden en de nummers van zijn blokken. Een map koppelt namen aan zulke beschrijvingen. Verplaatsen binnen dezelfde schijf past alleen twee mappen aan. Verplaatsen naar een andere schijf moet wel alle blokken kopiëren, en duurt dus net zo lang als kopiëren.", "Every file has a description with size, permissions, times and the numbers of its blocks. A folder links names to such descriptions. Moving within the same disk only changes two folders. Moving to another disk does have to copy all the blocks, and so takes just as long as copying."],
      maker: ["In Unix-bestandssystemen bevat een directory-entry een naam en een inode-nummer; de inode houdt metadata en blokverwijzingen (bij ext4 extents). rename() binnen één bestandssysteem is atomair en O(1). Meerdere namen kunnen naar dezelfde inode wijzen (hard links); de inode wordt pas vrijgegeven als de linkteller op nul staat.", "In Unix file systems a directory entry contains a name and an inode number; the inode holds metadata and block references (extents in ext4). rename() within one file system is atomic and O(1). Several names can point to the same inode (hard links); the inode is only released when the link count reaches zero."]
    }
  ],
  proef: {
    w: "osSchijf",
    kop: ["Een bestand veilig schrijven", "Writing a file safely"],
    tekst: ["Zet de stappen op volgorde zoals een bestandssysteem met logboek ze doet.", "Put the steps in order the way a file system with a log does them."],
    opdracht: ["Zet alle vijf op hun plek.", "Put all five in place."]
  },
  vragen: [
    {
      q: ["Wat weet een schijf zelf van bestanden?", "What does a disk itself know about files?"],
      opts: [
        ["Niets: hij kent alleen genummerde blokken", "Nothing: it only knows numbered blocks"],
        ["Hij kent de namen, maar niet de mappen erboven", "It knows the names, but not the folders above them"],
        ["Hij weet welk programma elk bestand gemaakt heeft", "It knows which program made each file"],
        ["Hij bewaart elk bestand in één groot aaneengesloten stuk", "It keeps every file in one big continuous piece"]
      ],
      a: 0,
      why: ["Het bestandssysteem maakt van blokken bestanden.", "The file system turns blocks into files."]
    },
    {
      q: ["Waarom staat een weggegooid bestand vaak nog op de schijf?", "Why is a thrown-away file often still on the disk?"],
      opts: [
        ["Alleen de regel in de inhoudsopgave is weg", "Only the entry in the table of contents is gone"],
        ["De schijf bewaart alles een week voor de zekerheid", "The disk keeps everything for a week just in case"],
        ["Weggooien kopieert het bestand naar een verborgen map", "Throwing away copies the file to a hidden folder"],
        ["De blokken worden pas gewist als je de computer uitzet", "The blocks are only erased when you switch off the computer"]
      ],
      a: 0,
      why: ["De blokken zijn vrij, maar nog niet overschreven.", "The blocks are free, but not yet overwritten."]
    },
    {
      q: ["Zet op volgorde: wat gebeurt er na een stroomuitval bij een bestandssysteem met logboek?", "Put in order: what happens after a power failure with a file system with a log?"],
      opts: [
        ["De computer start weer op", "The computer starts up again"],
        ["Het systeem leest het logboek", "The system reads the log"],
        ["Het vindt wat nog niet was afgestreept", "It finds what had not been ticked off"],
        ["Het maakt die stappen af of draait ze terug", "It finishes those steps or rolls them back"]
      ],
      why: ["Alleen wat niet af was hoeft nagekeken te worden.", "Only what was not finished needs checking."],
      kind: "order"
    }
  ],
  kern: [
    ["Een schijf kent alleen blokken; het bestandssysteem houdt bij welke bij welk bestand horen.", "A disk only knows blocks; the file system keeps track of which belong to which file."],
    ["Een logboek zorgt dat na een stroomuitval alleen het onafgemaakte werk nagekeken wordt.", "A log makes sure that after a power failure only unfinished work is checked."],
    ["Weggooien haalt alleen de regel weg; de inhoud staat er nog tot hij overschreven wordt.", "Throwing away only removes the entry; the contents stay until they are overwritten."]
  ]
});
