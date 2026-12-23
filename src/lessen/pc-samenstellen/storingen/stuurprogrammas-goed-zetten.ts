import { les } from '../../les';

export default les({
  slug: "pcb-stuurprogrammas-goed-zetten",
  titel: ["Stuurprogramma’s goed zetten", "Getting device drivers right"],
  doel: ["Ontdek waarom elk onderdeel een stuurprogramma nodig heeft, waar je het veilig haalt en wat je doet als een nieuwe versie problemen geeft.", "Discover why every part needs a device driver, where to get it safely and what to do when a new version causes problems."],
  leer: ["Een stuurprogramma vertelt het besturingssysteem hoe het met één onderdeel praat. Na een installatie regelt het systeem er de meeste zelf. Voor de videokaart en soms het moederbord haal je een nieuwere versie bij de maker. Geeft een nieuwe versie problemen, dan zet je de vorige terug.", "A device driver tells the operating system how to talk to one part. After an installation the system sorts out most of them itself. For the graphics card and sometimes the motherboard you get a newer version from the maker. If a new version causes problems, you put the previous one back."],
  kaarten: [
    {
      kop: ["Een vertaler per onderdeel", "A translator per part"],
      tekst: ["Het besturingssysteem zegt: teken dit plaatje, of stuur dit bericht over het netwerk. Elke videokaart en elke netwerkchip doet dat net anders. Het stuurprogramma vertaalt de algemene opdracht naar de taal van dat ene onderdeel. Vergelijk het met een afstandsbediening. De knop voor harder betekent overal hetzelfde, maar elke tv verwacht een ander signaal. Zonder de goede vertaling gebeurt er niets, ook al is de tv helemaal in orde.", "The operating system says: draw this picture, or send this message over the network. Every graphics card and every network chip does that slightly differently. The device driver translates the general instruction into the language of that one part. Compare it with a remote control. The louder button means the same everywhere, but every TV expects a different signal. Without the right translation nothing happens, even though the TV is perfectly fine."],
      bouwer: ["Zonder het goede stuurprogramma werkt een onderdeel vaak half. Een videokaart geeft dan wel beeld, maar in een lage resolutie en zonder snelheid voor spellen. Wifi of geluid doet soms helemaal niets.", "Without the right device driver a part often half works. A graphics card then gives a picture, but at a low resolution and without speed for games. Wifi or sound sometimes does nothing at all."],
      maker: ["Een stuurprogramma draait in de beschermde stand van het besturingssysteem, met toegang tot alles. Een fout erin laat daarom de hele computer vastlopen, niet alleen één app. Daarom eist Windows dat elk stuurprogramma een handtekening van Microsoft heeft.", "A device driver runs in the protected mode of the operating system, with access to everything. A mistake in it therefore makes the whole computer freeze, not just one app. That is why Windows requires every device driver to have a signature from Microsoft."]
    },
    {
      kop: ["Wat het systeem zelf doet", "What the system does itself"],
      tekst: ["Na het installeren zoekt Windows of Linux zelf voor bijna alle onderdelen een stuurprogramma. Kijk daarom eerst of alles werkt: beeld, geluid, wifi, het netwerk via de kabel en de USB-poorten. Pas als iets ontbreekt, ga je zelf zoeken. Geef het even de tijd. Na de eerste start is de computer op de achtergrond nog een kwartier aan het ophalen en installeren. Start daarna één keer opnieuw op en kijk dan pas wat er nog ontbreekt.", "After installing, Windows or Linux finds a device driver for almost all parts by itself. So first check whether everything works: picture, sound, wifi, the cable network and the USB ports. Only if something is missing do you go looking yourself. Give it some time. After the first start the computer is still fetching and installing in the background for a quarter of an hour. Then restart once, and only then see what is still missing."],
      heel: ['bouwer'], bouwer: ["In Apparaatbeheer zie je alle onderdelen. Een geel uitroepteken betekent dat er geen goed stuurprogramma is. Soms lukt wifi pas als er eerst een kabel in zit, zodat Windows Update het stuurprogramma kan ophalen.", "In Device Manager you see all parts. A yellow exclamation mark means there is no proper device driver. Sometimes wifi only works once a cable is plugged in first, so Windows Update can fetch the device driver."],
      maker: ["Elk onderdeel meldt zich met een nummer van de maker en van het product, te zien bij de details in Apparaatbeheer. Met die nummers vind je op de site van de maker het goede stuurprogramma, ook als Windows alleen Onbekend apparaat zegt. Linux heeft de meeste stuurprogramma’s al in zijn hart ingebouwd.", "Every part reports itself with a number for the maker and for the product, shown in the details in Device Manager. With those numbers you find the right device driver on the maker’s site, even if Windows only says Unknown device. Linux already has most device drivers built into its core."]
    },
    {
      kop: ["Van de maker, niet van een helper", "From the maker, not from a helper"],
      tekst: ["Voor de videokaart haal je het stuurprogramma van de site van de maker van de chip. Voor het moederbord kijk je op de site van het moederbord, bij jouw precieze type. Programma’s die beloven al je stuurprogramma’s te verbeteren, laat je liggen: ze zitten vaak vol reclame of erger. Let ook op advertenties bovenaan de zoekresultaten: die lijken soms precies op de echte site.", "For the graphics card you get the device driver from the site of the chip’s maker. For the motherboard you look on the motherboard’s site, for your exact model. Programs that promise to improve all your device drivers you leave alone: they are often full of adverts or worse. Also watch out for adverts at the top of the search results: they sometimes look exactly like the real site."],
      bouwer: ["Belangrijk bij het moederbord is het stuurprogramma van de chipset: het regelt hoe processor, USB en schijven samenwerken. Bij een nieuwe pc zet je dat als eerste, dan dat van de videokaart, en dan de rest.", "Important for the motherboard is the chipset device driver: it controls how processor, USB and disks work together. On a new PC you install that first, then the one for the graphics card, and then the rest."],
      maker: ["Een stuurprogramma van een vreemde site kan echt zijn, maar ook nagemaakt met verborgen software erin. Omdat het in de beschermde stand draait, heeft zo’n nep-stuurprogramma toegang tot alles. Kijk daarom ook naar wie het ondertekend heeft, en kies bij een laptop altijd de versie van de maker van de laptop.", "A device driver from a strange site may be genuine, but may also be faked with hidden software inside. Because it runs in protected mode, such a fake device driver has access to everything. So also check who signed it, and for a laptop always choose the version from the laptop’s maker."]
    },
    {
      kop: ["Bijwerken of niet", "Updating or not"],
      tekst: ["Werkt alles goed, dan hoef je niet elke nieuwe versie te hebben. Een uitzondering is de videokaart als je spellen speelt: nieuwe versies maken nieuwe spellen soms flink sneller. Voor de rest werk je bij als er een fout opgelost wordt die jij merkt, of voor de beveiliging. Elke verandering is ook een kans op een nieuwe fout, dus zomaar bijwerken levert niet altijd iets op.", "If everything works well, you do not need every new version. An exception is the graphics card if you play games: new versions sometimes make new games a lot faster. For the rest you update when a fault you notice is fixed, or for security. Every change is also a chance of a new fault, so updating for no reason does not always gain you anything."],
      bouwer: ["Bij de videokaart kun je vaak kiezen tussen een rustige versie die langer getest is en een snelle versie voor de nieuwste spellen. Voor werk is de rustige het verstandigst.", "For the graphics card you can often choose between a calm version that has been tested longer and a fast version for the latest games. For work the calm one is the wisest."],
      maker: ["Bij een overstap van de ene merkvideokaart naar de andere ruim je het oude stuurprogramma eerst helemaal op, anders botsen ze. Daar zijn opruimprogramma’s voor die je in de veilige stand van Windows draait. Windows Update zet soms zelf een oudere versie terug; dat kun je per apparaat tegenhouden.", "When switching from one brand of graphics card to another, you first remove the old device driver completely, otherwise they clash. There are clean-up programs for that which you run in Windows safe mode. Windows Update sometimes puts an older version back by itself; you can block that per device."]
    },
    {
      kop: ["Terug naar de vorige", "Back to the previous one"],
      tekst: ["Gaat er na een nieuwe versie iets mis, zoals een zwart scherm of vastlopers, dan zet je de vorige versie terug. In Apparaatbeheer heet dat Vorig stuurprogramma. Lukt het opstarten niet meer, dan start je eerst in de veilige stand, met alleen de eenvoudigste stuurprogramma’s. Zo weet je ook meteen of het nieuwe stuurprogramma echt de oorzaak was: verdwijnt het probleem, dan heb je hem.", "If something goes wrong after a new version, like a black screen or freezes, you put the previous version back. In Device Manager that is called Roll back driver. If starting no longer works, you first start in safe mode, with only the simplest device drivers. This also tells you at once whether the new driver really was the cause: if the problem disappears, you have found it."],
      bouwer: ["Een herstelpunt dat Windows voor een installatie maakt, zet ook stuurprogramma’s terug. Zet herstelpunten daarom aan voordat je gaat sleutelen.", "A restore point that Windows makes before an installation also puts device drivers back. So switch restore points on before you start tinkering."],
      maker: ["De veilige stand bereik je door drie keer achter elkaar het opstarten af te breken; Windows opent dan zijn herstelomgeving. Bij Linux kies je in het opstartmenu een oudere versie van het hart van het systeem, met de stuurprogramma’s die toen werkten.", "You reach safe mode by interrupting start-up three times in a row; Windows then opens its recovery environment. With Linux you pick an older version of the system’s core in the start-up menu, with the device drivers that worked then."]
    },
    {
      kop: ["Waarom een stuurprogramma alles kan laten vastlopen", "Why a device driver can freeze everything"],
      tekst: ["Een gewoon programma dat crasht, sluit je af en start je opnieuw; de rest werkt door. Een stuurprogramma is anders. Het werkt in het hart van het besturingssysteem, met toegang tot alles. Maakt het daar een fout, dan kan het systeem niet veilig verder, en stopt de hele computer met een blauw scherm. Blauwe schermen lijken eng, maar ze voorkomen dat er stilletjes nog meer kapotgaat.", "An ordinary program that crashes, you close and start again; the rest keeps working. A device driver is different. It works in the heart of the operating system, with access to everything. If it makes a mistake there, the system cannot continue safely, and the whole computer stops with a blue screen. Blue screens look scary, but they prevent more from quietly breaking."],
      bouwer: ["Een fout in een stuurprogramma kan de hele computer stoppen. Daarom laat Windows alleen ondertekende stuurprogramma’s toe, die getest zijn. Toch gaat het soms mis. In 2024 liep een update van een beveiligingsprogramma met zo’n diep onderdeel vast op miljoenen computers tegelijk, en lagen vliegvelden en ziekenhuizen urenlang stil. Daarom zoeken makers manieren om minder in dat hart te laten draaien.", "A mistake in a device driver can stop the whole computer. That is why Windows only allows signed device drivers that have been tested. Still, things sometimes go wrong. In 2024 an update of a security program with such a deep component crashed millions of computers at once, and airports and hospitals were down for hours. That is why makers look for ways to run less in that heart."],
      maker: ["Stuurprogramma’s draaien in kernelmodus (ring 0); een fout leidt tot een bugcheck (BSOD, blue screen of death). Windows eist ondertekening via het Windows Hardware Compatibility Program. Het CrowdStrike-incident van 19 juli 2024 trof ongeveer 8,5 miljoen Windows-computers. Microsoft werkt aan het verplaatsen van beveiligingssoftware naar gebruikersmodus.", "Device drivers run in kernel mode (ring 0); an error leads to a bugcheck (BSOD, blue screen of death). Windows requires signing through the Windows Hardware Compatibility Program. The CrowdStrike incident of 19 July 2024 hit about 8.5 million Windows computers. Microsoft is working on moving security software to user mode."]
    }
  ],
  proef: {
    w: "pcb-stuur",
    kop: ["Klopt het of niet?", "True or not?"],
    tekst: ["Lees wat er over stuurprogramma’s gezegd wordt, en tik bij elke zin of hij klopt.", "Read what is said about device drivers, and tap for each sentence whether it is true."],
    opdracht: ["Beoordeel alle vijf zinnen goed.", "Judge all five sentences correctly."]
  },
  vragen: [
    {
      q: ["Waar haal je het stuurprogramma voor je videokaart?", "Where do you get the device driver for your graphics card?"],
      opts: [
        ["Op de site van de maker van de chip op de kaart", "On the site of the maker of the chip on the card"],
        ["Bij een programma dat al je stuurprogramma’s gratis verbetert", "From a program that improves all your device drivers for free"],
        ["Op een forum waar iemand een snellere versie deelt", "On a forum where someone shares a faster version"],
        ["Nergens, want een videokaart heeft er geen nodig", "Nowhere, because a graphics card does not need one"]
      ],
      a: 0,
      why: ["De maker test het en ondertekent het.", "The maker tests it and signs it."]
    },
    {
      q: ["Na een nieuwe versie van een stuurprogramma loopt de pc steeds vast. Wat doe je eerst?", "After a new version of a device driver the PC keeps freezing. What do you do first?"],
      opts: [
        ["De vorige versie terugzetten", "Put the previous version back"],
        ["De hele computer opnieuw installeren met een nieuw besturingssysteem", "Reinstall the whole computer with a new operating system"],
        ["Een nieuwe videokaart kopen die wel goed werkt", "Buy a new graphics card that does work"],
        ["Het geheugenprofiel in het BIOS aanzetten", "Switch on the memory profile in the BIOS"]
      ],
      a: 0,
      why: ["Terugzetten is snel en laat de rest heel.", "Rolling back is quick and leaves the rest intact."]
    },
    {
      q: ["Waarom kan een fout stuurprogramma de hele computer laten vastlopen?", "Why can a faulty device driver make the whole computer freeze?"],
      opts: [
        ["Het draait in de beschermde stand, met toegang tot alles", "It runs in protected mode, with access to everything"],
        ["Het neemt al het werkgeheugen in beslag zodra het start", "It takes up all working memory as soon as it starts"],
        ["Het zet de ventilatoren uit zodat de processor oververhit raakt", "It switches the fans off so the processor overheats"],
        ["Het wist het BIOS en de opstartvolgorde bij elke fout", "It erases the BIOS and the boot order at every fault"]
      ],
      a: 0,
      why: ["Een app zit in zijn eigen hok; een stuurprogramma niet.", "An app sits in its own pen; a device driver does not."]
    }
  ],
  kern: [
    ["Een stuurprogramma vertaalt de opdrachten van het systeem naar de taal van één onderdeel.", "A device driver translates the system’s instructions into the language of one part."],
    ["Haal stuurprogramma’s bij de maker of via de updates, nooit via een helperprogramma.", "Get device drivers from the maker or through updates, never through a helper program."],
    ["Geeft een nieuwe versie problemen, zet dan de vorige terug.", "If a new version causes problems, put the previous one back."]
  ]
});
