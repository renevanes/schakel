import { les } from '../../les.ts';

export default les({
  slug: "bev-soorten-kwaadaardige-software",
  titel: ["Virus, worm en trojaans paard", "Virus, worm and trojan horse"],
  doel: ["Ontdek welke soorten kwaadaardige software er zijn, hoe ze zich verspreiden en wat ze willen.", "Discover which kinds of malicious software exist, how they spread and what they are after."],
  leer: ["Kwaadaardige software (malware) is een programma dat iets doet wat jij niet wilt. Je kunt de soorten op twee manieren indelen: hoe ze binnenkomen en zich verspreiden, en wat ze daarna doen. Een virus lift mee met een bestand, een computerworm verspreidt zichzelf over het netwerk, en een trojaans paard doet zich voor als iets nuttigs. Eenmaal binnen stelen ze wachtwoorden, kijken ze mee, zetten ze bestanden op slot of laten ze je computer voor een ander werken.", "Malicious software (malware) is a program that does something you do not want. You can sort the kinds in two ways: how they get in and spread, and what they do after that. A virus hitches a ride with a file, a computer worm spreads itself over the network, and a trojan horse pretends to be something useful. Once inside they steal passwords, watch what you do, lock files or make your computer work for someone else."],
  kaarten: [
    {
      kop: ["Een virus lift mee", "A virus hitches a ride"],
      tekst: ["Een computervirus plakt zichzelf aan een ander bestand, zoals een programma of een document. Zolang niemand dat bestand opent, gebeurt er niets. Opent iemand het wel, dan draait het virus mee en kopieert het zich naar andere bestanden. Net als een griepvirus heeft het een gastheer nodig om zich te verspreiden. Mensen noemen alles een virus, maar echte virussen zijn nu zeldzaam.", "A computer virus sticks itself onto another file, such as a program or a document. As long as nobody opens that file, nothing happens. If someone does open it, the virus runs along and copies itself to other files. Just like a flu virus, it needs a host to spread. People call everything a virus, but real viruses are now rare."],
      bouwer: ["Het eerste virus voor de pc, Brain, kwam in 1986 en verspreidde zich via diskettes. Later liftten virussen mee met documenten: in een tekstbestand zat een stukje programma dat bij openen draaide. Daarom blokkeert Office zulke stukjes nu standaard als het bestand van internet komt.", "The first virus for the PC, Brain, appeared in 1986 and spread via floppy disks. Later viruses hitched rides with documents: a text file contained a bit of program that ran when opened. That is why Office now blocks such bits by default if the file comes from the internet."],
      maker: ["Zo’n stukje programma in een document heet een macro. Het virus Melissa stuurde zich in 1999 via macro’s naar de eerste vijftig adressen uit het adresboek van elk slachtoffer. Binnen een paar dagen lagen mailservers bij grote bedrijven plat door de hoeveelheid berichten.", "Such a bit of program in a document is called a macro. The virus Melissa sent itself in 1999 through macros to the first fifty addresses in each victim’s address book. Within a few days mail servers at big companies were down because of the number of messages."]
    },
    {
      kop: ["Een worm kruipt zelf verder", "A worm crawls on by itself"],
      tekst: ["Een computerworm heeft niemand nodig die iets opent. Hij zoekt zelf over het netwerk naar computers met een zwakke plek, kruipt erin en zoekt vanaf daar verder. Daardoor kan een worm zich in een paar uur over de hele wereld verspreiden, ook ’s nachts terwijl iedereen slaapt. De eerste grote, in 1988, was een uit de hand gelopen proef van een student en legde een flink deel van het internet plat.", "A computer worm needs nobody to open anything. It searches the network by itself for computers with a weak spot, crawls in and searches on from there. That is why a worm can spread over the whole world in a few hours, even at night while everyone is asleep. The first big one, in 1988, was a student’s experiment that got out of hand and brought down a large part of the internet."],
      bouwer: ["In 2017 legde de worm WannaCry in één dag meer dan 200.000 computers in 150 landen stil, waaronder ziekenhuizen in Engeland. Hij gebruikte een lek in Windows waarvoor al twee maanden een update bestond. Wie die update had geïnstalleerd, was veilig.", "In 2017 the worm WannaCry shut down more than 200,000 computers in 150 countries in a single day, including hospitals in England. It used a hole in Windows for which an update had existed for two months. Anyone who had installed that update was safe."],
      maker: ["Een worm groeit als een besmetting: elke besmette computer zoekt nieuwe slachtoffers. De eerste beroemde worm, in 1988, raakte in één dag zo’n tien procent van alle computers op het toenmalige internet. Netwerken in stukken verdelen helpt: dan kan een worm niet van de ene afdeling naar de andere.", "A worm grows like an infection: every infected computer looks for new victims. The first famous worm, in 1988, hit about ten percent of all computers on the internet of the time in a single day. Dividing networks into sections helps: then a worm cannot get from one department to another."]
    },
    {
      kop: ["Een trojaans paard doet zich mooi voor", "A trojan horse looks attractive"],
      tekst: ["Een trojaans paard is een programma dat er nuttig of leuk uitziet, zoals een gratis spel, een gekraakte versie van dure software of een app die je telefoon sneller zou maken. Jij installeert het zelf. Achter de schermen doet het iets anders, zoals je wachtwoorden stelen. Het heet naar het houten paard uit het Griekse verhaal: de stad haalde het zelf naar binnen, met de soldaten erin. Dit is nu de meest voorkomende soort.", "A trojan horse is a program that looks useful or fun, such as a free game, a cracked version of expensive software or an app that would make your phone faster. You install it yourself. Behind the scenes it does something else, such as stealing your passwords. It is named after the wooden horse in the Greek story: the city brought it in itself, with the soldiers inside. This is now the most common kind."],
      bouwer: ["De naam komt uit het Griekse verhaal over het houten paard vol soldaten dat de stad Troje zelf naar binnen haalde. Een trojaans paard verspreidt zich niet vanzelf; het rekent erop dat mensen het zelf binnenhalen.", "The name comes from the Greek story about the wooden horse full of soldiers that the city of Troy brought inside itself. A trojan horse does not spread by itself; it relies on people bringing it in themselves."],
      maker: ["Een veelvoorkomende soort steelt opgeslagen wachtwoorden en de inlogkoekjes uit je browser. Met zo’n koekje kan een aanvaller inloggen zonder wachtwoord en zonder tweede stap, zolang de sessie geldig is. Daarom laten sommige diensten je opnieuw inloggen als je ineens vanaf een ander apparaat komt.", "A common kind steals stored passwords and the login cookies from your browser. With such a cookie an attacker can log in without a password and without a second step, as long as the session is valid. That is why some services make you log in again if you suddenly come from another device."]
    },
    {
      kop: ["Wat het daarna doet", "What it does after that"],
      tekst: ["Eenmaal binnen kan kwaadaardige software veel doen. Spionagesoftware kijkt mee en onthoudt wat je typt. Gijzelsoftware zet je bestanden op slot tot je betaalt. Andere software laat je computer stiekem rekenen of berichten versturen voor de aanvaller. Vaak haalt een klein programma eerst de rest binnen. Je merkt daar vaak niets van, of alleen dat je ventilator harder draait.", "Once inside, malicious software can do a lot. Spyware watches along and remembers what you type. Ransomware locks your files until you pay. Other software makes your computer secretly calculate or send messages for the attacker. Often a small program first fetches the rest. You often notice nothing, or only that your fan runs louder."],
      bouwer: ["Dat eerste kleine programma heet een lader. Het is klein en valt weinig op, en het haalt pas daarna het echte werk op. Bendes werken zo samen: de een zorgt dat de lader binnenkomt, en verkoopt die toegang aan een ander.", "That first small program is called a loader. It is small and hardly noticeable, and only fetches the real work after that. Gangs work together this way: one makes sure the loader gets in, and sells that access to another."],
      maker: ["Spionagesoftware die stiekem op de telefoon van een partner of kind wordt gezet, heet stalkerware. Ze leest berichten en houdt bij waar iemand is. Je telefoon geeft soms een waarschuwing als een app toegang heeft tot meldingen, toegankelijkheid of beheer van het apparaat; kijk dan wie die app heeft geïnstalleerd.", "Spyware secretly put on the phone of a partner or child is called stalkerware. It reads messages and keeps track of where someone is. Your phone sometimes warns you if an app has access to notifications, accessibility or device management; then check who installed that app."]
    },
    {
      kop: ["Een voorbeeld: sabotage van een fabriek", "An example: sabotage of a factory"],
      tekst: ["Niet alle kwaadaardige software gaat om geld. In 2010 ontdekten onderzoekers Stuxnet, een worm die gemaakt was om één fabriek in Iran te saboteren. Hij liet machines die uranium verrijken te snel draaien, terwijl hij de bediening liet zien dat alles normaal was. Zo gingen er honderden machines kapot. De machines hingen niet eens aan internet: hij kwam waarschijnlijk binnen via een USB-stick.", "Not all malicious software is about money. In 2010 researchers discovered Stuxnet, a worm built to sabotage one factory in Iran. It made machines that enrich uranium spin too fast, while showing the operators that everything was normal. That way hundreds of machines broke down. The machines were not even connected to the internet: it probably came in on a USB stick."],
      bouwer: ["De fabriek hing niet aan internet. Stuxnet kwam waarschijnlijk binnen via een USB-stick, en verspreidde zich daarna over het interne netwerk. Hij deed alleen iets als hij precies de goede machines vond; op andere computers bleef hij stil.", "The factory was not connected to the internet. Stuxnet probably got in via a USB stick, and then spread over the internal network. It only did something when it found exactly the right machines; on other computers it stayed quiet."],
      maker: ["Stuxnet gebruikte vier onbekende lekken tegelijk en was ondertekend met gestolen certificaten van echte bedrijven, zodat Windows hem vertrouwde. Zoiets kost jaren werk; onderzoekers gaan ervan uit dat landen hem hebben gemaakt.", "Stuxnet used four unknown holes at once and was signed with stolen certificates from real companies, so that Windows trusted it. Something like that takes years of work; researchers assume countries made it."]
    },
    {
      kop: ["Zonder bestand", "Without a file"],
      tekst: ["Een scanner zoekt naar bestanden. Sommige kwaadaardige software zet daarom niets op de schijf. Ze gebruikt programma’s die al op elke computer staan, zoals het venster waarin beheerders opdrachten typen. De opdrachten staan alleen in het werkgeheugen, en na een herstart is alles weg, behalve een klein regeltje dat ze de volgende keer weer opstart.", "A scanner looks for files. So some malicious software puts nothing on the disk. It uses programs that are already on every computer, such as the window where admins type commands. The commands only live in working memory, and after a restart everything is gone, except one small line that starts them again next time."],
      bouwer: ["Omdat het om gewone, vertrouwde programma’s gaat, valt dit moeilijk op. Het helpt om te letten op wat zo’n programma doet in plaats van op wat het is. Waarom start de tekstverwerker het opdrachtvenster? Waarom haalt dat opdrachtvenster iets van internet? Daarom houden organisaties bij welke opdrachten er op hun computers worden getypt.", "Because ordinary, trusted programs are involved, this is hard to spot. It helps to look at what such a program does instead of at what it is. Why does the word processor start the command window? Why does that command window fetch something from the internet? So organisations keep track of which commands are typed on their computers."],
      maker: ["Fileless malware en living-off-the-land gebruiken LOLBins zoals PowerShell, mshta, rundll32 en WMI; payloads draaien in geheugen via reflective loading, persistentie via een registry Run-key of WMI-event-subscription. Detectie: PowerShell script block logging en AMSI, parent-child-procesregels in EDR, en geheugenscans.", "Fileless malware and living off the land use LOLBins such as PowerShell, mshta, rundll32 and WMI; payloads run in memory via reflective loading, persistence via a registry Run key or WMI event subscription. Detection: PowerShell script block logging and AMSI, parent-child process rules in EDR, and memory scans."]
    },
    {
      kop: ["Onzichtbaar maken", "Making itself invisible"],
      tekst: ["De gemeenste soort kwaadaardige software verstopt zichzelf. Hij nestelt zich diep in het besturingssysteem en past aan wat andere programma’s te zien krijgen. Vraagt de scanner welke bestanden er zijn, dan laat hij zijn eigen bestanden weg uit het lijstje. Zo’n programma heet een rootkit, naar de hoogste beheerder op een computer. Vaak helpt dan alleen alles opnieuw installeren.", "The nastiest kind of malicious software hides itself. It settles deep inside the operating system and changes what other programs get to see. If the scanner asks which files there are, it leaves its own files out of the list. Such a program is called a rootkit, after the highest admin on a computer. Often only reinstalling everything helps then."],
      bouwer: ["Nog dieper zit software die start voordat het besturingssysteem zelf opstart. Daarom controleert een moderne computer bij het opstarten elke stap: is dit stukje ondertekend door een bekende maker? Zo niet, dan start het niet. Is een computer toch zo diep besmet, dan helpt opnieuw installeren soms niet eens, en moet je het opstartgeheugen vervangen.", "Even deeper sits software that starts before the operating system itself boots. So a modern computer checks every step during startup: is this part signed by a known maker? If not, it does not start. If a computer is infected that deeply anyway, reinstalling sometimes does not even help, and you must replace the startup memory."],
      maker: ["Kernel-rootkits hooken system calls of manipuleren kernelstructuren (DKOM) om processen en bestanden te verbergen. Bootkits nestelen zich in de bootloader; UEFI-implants zoals LoJax (2018) in de SPI-flash overleven herinstallatie. Secure Boot, measured boot met TPM-attestatie en driver signing enforcement beperken dit; BlackLotus (2023) omzeilde Secure Boot via een lek in de bootloader.", "Kernel rootkits hook system calls or manipulate kernel structures (DKOM) to hide processes and files. Bootkits settle in the bootloader; UEFI implants such as LoJax (2018) in the SPI flash survive reinstallation. Secure Boot, measured boot with TPM attestation and driver signing enforcement limit this; BlackLotus (2023) bypassed Secure Boot via a flaw in the bootloader."]
    }
  ],
  proef: {
    w: "kwaadSoorten",
    kop: ["Proefje: welke soort is het?", "Try it: which kind is it?"],
    tekst: ["Een virus lift mee met een bestand, een computerworm verspreidt zichzelf en een trojaans paard doet zich mooi voor. Spionagesoftware kijkt mee.", "A virus hitches a ride with a file, a computer worm spreads itself and a trojan horse looks attractive. Spyware watches along."],
    opdracht: ["Kies bij elke beschrijving de soort.", "Choose the kind for each description."]
  },
  vragen: [
    {
      q: ["Wat maakt een computerworm anders dan een virus?", "What makes a computer worm different from a virus?"],
      opts: [
        ["Hij verspreidt zich zelf, zonder dat iemand iets opent", "It spreads on its own over the network"],
        ["Hij werkt alleen op telefoons", "It only works on phones"],
        ["Hij doet geen schade, hij kijkt alleen mee", "It does no damage, it only watches"],
        ["Hij zit altijd in een gratis spel verstopt", "It is always hidden in a free game"]
      ],
      a: 0,
      why: ["Een virus heeft iemand nodig die een bestand opent; een worm zoekt zelf over het netwerk naar zwakke plekken.", "A virus needs someone to open a file; a worm searches the network for weak spots by itself."]
    },
    {
      q: ["Waarom bleef wie de update van maart 2017 had geïnstalleerd veilig voor WannaCry?", "Why did anyone who had installed the update from March 2017 stay safe from WannaCry?"],
      opts: [
        ["De update dichtte het lek van de worm", "The update closed the hole the worm used"],
        ["De update wiste alle oude bestanden", "The update deleted all old files"],
        ["De update zette internet uit", "The update switched off the internet"],
        ["De update maakte de computer sneller", "The update made the computer faster"]
      ],
      a: 0,
      why: ["Een worm heeft een zwakke plek nodig om binnen te kruipen. Zonder dat lek kwam hij er niet in.", "A worm needs a weak spot to crawl in. Without that hole it could not get in."]
    },
    {
      q: ["Waarom heet een programma dat zich als gratis spel voordoet een trojaans paard?", "Why is a program that pretends to be a free game called a trojan horse?"],
      opts: [
        ["Je haalt het zelf binnen, als Troje het paard", "You bring it in yourself, like Troy"],
        ["Het is gemaakt in Griekenland", "It was made in Greece"],
        ["Het rent heel snel over het netwerk", "It runs very fast across the network"],
        ["Het vreet je bestanden op", "It eats up your files"]
      ],
      a: 0,
      why: ["Het verspreidt zich niet vanzelf. Het lokt je om het zelf te installeren, en dan pas doet het kwaad.", "It does not spread by itself. It tempts you to install it yourself, and only then does it do harm."]
    }
  ],
  kern: [
    ["Een virus lift mee met een bestand; een computerworm verspreidt zichzelf over het netwerk.", "A virus hitches a ride with a file; a computer worm spreads itself over the network."],
    ["Een trojaans paard doet zich nuttig voor, zodat je het zelf installeert.", "A trojan horse pretends to be useful, so that you install it yourself."],
    ["Eenmaal binnen kijkt het mee, steelt het, gijzelt het bestanden of laat het je computer voor een ander werken.", "Once inside it watches, steals, holds files hostage or makes your computer work for someone else."]
  ]
});
