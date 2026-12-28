import { les } from '../../les.ts';

export default les({
  slug: "bev-een-leger-van-apparaten",
  titel: ["Een leger van apparaten", "An army of devices"],
  doel: ["Ontdek hoe aanvallers duizenden besmette camera’s, routers en computers samen laten werken, en hoe je jouw apparaten erbuiten houdt.", "Discover how attackers make thousands of infected cameras, routers and computers work together, and how you keep your devices out of it."],
  leer: ["Een botnet is een groep besmette apparaten die een aanvaller op afstand bestuurt. Elk apparaat wacht op opdrachten van een server van de aanvaller. Samen versturen ze spam, proberen ze gestolen wachtwoorden uit of bestoken ze een website met zoveel verkeer dat hij omvalt. Vaak zijn het slimme apparaten met een standaardwachtwoord. Een eigen wachtwoord en updates houden je apparaten erbuiten.", "A botnet is a group of infected devices that an attacker controls remotely. Each device waits for orders from a server belonging to the attacker. Together they send spam, try out stolen passwords or bombard a website with so much traffic that it falls over. Often they are smart devices with a default password. Your own password and updates keep your devices out of it."],
  kaarten: [
    {
      kop: ["Duizenden apparaten, één baas", "Thousands of devices, one boss"],
      tekst: ["Een botnet is een netwerk van besmette apparaten die allemaal naar dezelfde baas luisteren. Op elk apparaat draait een klein stukje kwaadaardige software dat stil wacht. Regelmatig vraagt het aan een server van de aanvaller: is er werk? De eigenaar merkt er meestal niets van. Eén zo’n apparaat stelt niets voor, maar een half miljoen tegelijk kan een heel bedrijf stilleggen.", "A botnet is a network of infected devices that all listen to the same boss. On each device a small piece of malicious software runs and waits quietly. Regularly it asks a server belonging to the attacker: is there any work? The owner usually notices nothing. One such device is nothing much, but half a million at once can bring a whole company to a halt."],
      bouwer: ["De naam komt van robot en netwerk: elk besmet apparaat is een bot. De server die de opdrachten geeft, heet de commandoserver. Wordt die uitgezet, dan wachten de bots tevergeefs. Daarom verstoppen aanvallers hun commandoserver, of hebben ze er een paar als reserve.", "The name comes from robot and network: each infected device is a bot. The server that gives the orders is called the command server. If it is switched off, the bots wait in vain. That is why attackers hide their command server, or have a few spare ones."],
      maker: ["Om niet op te vallen, lijkt het verkeer naar de commandoserver op gewoon webverkeer. Soms gebruiken aanvallers zelfs een gewone dienst als commandoserver, zoals een chatkanaal of een gedeeld document. Verkeer daarheen valt tussen al het andere verkeer niet op.", "To avoid standing out, the traffic to the command server looks like ordinary web traffic. Sometimes attackers even use an ordinary service as the command server, such as a chat channel or a shared document. Traffic going there does not stand out among all the other traffic."]
    },
    {
      kop: ["Wat een botnet doet", "What a botnet does"],
      tekst: ["Aanvallers verhuren hun botnet aan wie wil betalen. Het verstuurt miljoenen spamberichten en nepberichten, probeert bij duizenden websites gestolen wachtwoorden uit, laat apparaten stiekem rekenen voor digitaal geld of stuurt een website zoveel verkeer dat hij omvalt. Dat laatste is een overbelastingsaanval. De echte dader blijft zo buiten beeld: het verkeer komt van gewone huizen.", "Attackers rent out their botnet to whoever wants to pay. It sends millions of spam and fake messages, tries out stolen passwords at thousands of websites, makes devices secretly calculate for digital money or sends a website so much traffic that it falls over. That last one is an overload attack. The real culprit stays out of sight this way: the traffic comes from ordinary homes."],
      bouwer: ["Bij zo’n overbelastingsaanval (DDoS) komt het verkeer van overal tegelijk. Je kunt dus niet één adres blokkeren. Grote websites laten hun verkeer daarom eerst door een dienst met enorm veel capaciteit gaan, die het nepverkeer eruit filtert.", "In such an overload attack (DDoS) the traffic comes from everywhere at once. So you cannot block one address. That is why big websites first send their traffic through a service with an enormous amount of capacity, which filters out the fake traffic."],
      maker: ["Het uitproberen van gelekte wachtwoorden heet credential stuffing. Omdat veel mensen overal hetzelfde wachtwoord gebruiken, lukt het bij een klein deel van de pogingen. Met een botnet komt elke poging van een ander adres, zodat de website niet ziet dat het één aanvaller is.", "Trying out leaked passwords is called credential stuffing. Because many people use the same password everywhere, a small share of the attempts succeed. With a botnet every attempt comes from a different address, so the website does not see that it is one attacker."]
    },
    {
      kop: ["Camera’s met een standaardwachtwoord", "Cameras with a default password"],
      tekst: ["Veel botnets bestaan uit slimme apparaten: beveiligingscamera’s, routers, babyfoons. Ze staan altijd aan, zijn verbonden met internet en krijgen zelden een update. Vaak hebben ze nog het wachtwoord waarmee ze uit de fabriek kwamen, zoals admin. Een botnet probeert die wachtwoorden gewoon uit. Een lijstje van zestig bekende namen en wachtwoorden was in 2016 al genoeg voor honderdduizenden apparaten.", "Many botnets consist of smart devices: security cameras, routers, baby monitors. They are always on, connected to the internet and rarely get an update. Often they still have the password they came out of the factory with, such as admin. A botnet simply tries those passwords. In 2016 a list of about sixty well-known names and passwords was already enough for hundreds of thousands of devices."],
      bouwer: ["Een besmet apparaat werkt gewoon door, hooguit iets trager. Een camera die stiekem meedoet aan een aanval, laat nog steeds beelden zien. Daarom merkt bijna niemand dat zijn eigen apparaat in een botnet zit.", "An infected device just keeps working, at most a little slower. A camera that secretly takes part in an attack still shows pictures. That is why almost nobody notices that their own device is in a botnet."],
      maker: ["In 2025 haalden botnets van gekaapte apparaten aanvallen van meer dan 20 terabit per seconde. Europa eist met een nieuwe wet dat apparaten vanaf eind 2027 veilig geleverd worden en jarenlang updates krijgen.", "In 2025 botnets of hijacked devices reached attacks of more than 20 terabits per second. With a new law Europe requires devices to be delivered secure from the end of 2027 and to get updates for years."]
    },
    {
      kop: ["Een botnet uitzetten", "Shutting down a botnet"],
      tekst: ["Politie en beveiligers werken samen om botnets uit te zetten. Ze nemen de commandoservers over, zodat de bots geen opdrachten meer krijgen. Soms sturen ze via die servers zelfs een opdracht om de kwaadaardige software te verwijderen. Daarna waarschuwen providers hun klanten met besmette apparaten. Krijg je zo’n brief, neem hem serieus, maar bel zelf je provider om te vragen of hij echt is.", "Police and security staff work together to shut down botnets. They take over the command servers, so the bots get no more orders. Sometimes they even send an order through those servers to remove the malicious software. After that, internet providers warn their customers with infected devices. If you get such a letter, take it seriously, but call your provider yourself to ask whether it is real."],
      bouwer: ["In 2021 legde de Nederlandse politie samen met andere landen het botnet Emotet plat, toen een van de gevaarlijkste ter wereld. Via de overgenomen servers kregen besmette computers een update die de software uitschakelde.", "In 2021 the Dutch police, together with other countries, took down the botnet Emotet, then one of the most dangerous in the world. Through the servers they had taken over, infected computers got an update that disabled the software."],
      maker: ["Bij zo’n actie neemt de politie ook domeinnamen over en zet ze naar een eigen server. Zo zien ze welke apparaten nog besmet zijn, zonder ze zelf aan te raken. Het verwijderen op afstand mag alleen met toestemming van een rechter.", "In such an operation the police also take over domain names and point them to a server of their own. That way they see which devices are still infected, without touching them themselves. Removing it remotely is only allowed with permission from a judge."]
    },
    {
      kop: ["Een voorbeeld: je eigen apparaten erbuiten houden", "An example: keeping your own devices out of it"],
      tekst: ["Een nieuwe camera, router of slimme lamp? Verander meteen het standaardwachtwoord in een eigen, sterk wachtwoord. Zet automatische updates aan, en koop liever een merk dat jarenlang updates belooft. Heb je een apparaat niet nodig vanaf internet, laat het dan alleen in je eigen netwerk werken. Zet een oud apparaat dat geen updates meer krijgt, liever helemaal uit.", "A new camera, router or smart light? Change the default password straight away into your own strong password. Switch on automatic updates, and prefer a brand that promises updates for years. If you do not need a device from the internet, let it work only in your own network. It is better to switch off an old device that no longer gets updates altogether."],
      bouwer: ["Een gastnetwerk voor slimme apparaten helpt ook: wordt een camera besmet, dan kan hij niet bij je laptop. Een provider die ziet dat een apparaat bij jou thuis meedoet aan een aanval, stuurt je een waarschuwing en zet soms je verbinding even in quarantaine.", "A guest network for smart devices helps too: if a camera is infected, it cannot reach your laptop. An internet provider that sees a device at your home taking part in an attack sends you a warning and sometimes puts your connection in quarantine for a while."],
      maker: ["Je ziet soms aan je router welke apparaten opvallend veel verkeer naar buiten sturen. Een camera die midden in de nacht gigabytes verstuurt terwijl er niemand kijkt, is verdacht. Opnieuw opstarten haalt veel botsoftware van een apparaat, maar zonder nieuw wachtwoord is het snel weer besmet.", "You can sometimes see on your router which devices send a striking amount of traffic out. A camera sending gigabytes in the middle of the night while nobody is watching is suspicious. Restarting removes a lot of bot software from a device, but without a new password it is soon infected again."]
    },
    {
      kop: ["Hoe een bot zijn baas vindt", "How a bot finds its boss"],
      tekst: ["Een bot moet weten waar de commandoserver staat. Staat dat adres vast in de software, dan kan de politie die ene server uitzetten en is het botnet stuurloos. Daarom verzinnen slimme botnets elke dag nieuwe adressen, volgens een vast rekenrecept. De baas kent het recept ook, en hoeft maar één van die adressen echt te kopen. Onderzoekers kopen er daarom soms zelf een.", "A bot must know where the command server is. If that address is fixed in the software, the police can switch off that one server and the botnet is leaderless. So clever botnets invent new addresses every day, using a fixed recipe. The boss knows the recipe too, and only has to actually buy one of those addresses. That is why researchers sometimes buy one themselves."],
      bouwer: ["Andere botnets hebben helemaal geen centrale server. De bots praten met elkaar en geven opdrachten door, zoals een gerucht op een schoolplein. Wie zo’n botnet wil uitzetten, moet het recept of de manier van doorgeven ontcijferen. Beveiligers kopen dan zelf alle adressen van de komende weken op, of mengen zich onder de bots met valse berichten.", "Other botnets have no central server at all. The bots talk to each other and pass orders on, like a rumour in a playground. Whoever wants to switch off such a botnet must decode the recipe or the way of passing on. Defenders then buy up all the addresses for the coming weeks themselves, or mix in among the bots with false messages."],
      maker: ["Een domain generation algorithm (DGA) leidt uit de datum en een seed honderden tot duizenden domeinen per dag af; de operator registreert er een paar. Verdediging: het DGA reverse-engineeren en domeinen preventief registreren of sinkholen, en DGA-achtige namen in DNS-logs herkennen. Peer-to-peer-botnets (zoals Gameover ZeuS) vragen sinkholing via poisoning van de peerlijsten.", "A domain generation algorithm (DGA) derives hundreds to thousands of domains per day from the date and a seed; the operator registers a few of them. Defence: reverse-engineer the DGA and pre-emptively register or sinkhole domains, and recognise DGA-like names in DNS logs. Peer-to-peer botnets (such as Gameover ZeuS) require sinkholing by poisoning the peer lists."]
    },
    {
      kop: ["Het internet dat even haperde", "The day the internet stuttered"],
      tekst: ["In oktober 2016 waren grote sites als Twitter en Netflix urenlang slecht bereikbaar, vooral in Amerika. Er was niets mis met die sites zelf. Een botnet van honderdduizenden camera’s en recorders stuurde zoveel verkeer naar één bedrijf dat namen van websites opzoekt, dat dit bedrijf het niet meer bijhield. Zonder adresboek vond niemand de sites terug.", "In October 2016 big sites like Twitter and Netflix were hard to reach for hours, especially in America. Nothing was wrong with those sites themselves. A botnet of hundreds of thousands of cameras and recorders sent so much traffic to one company that looks up website names that this company could not keep up. Without the address book nobody could find the sites."],
      bouwer: ["Dat botnet heette Mirai. Het probeerde gewoon een lijstje van ongeveer zestig standaardwachtwoorden uit op elk apparaat dat het vond. Later publiceerden de makers de code, en daarna ontstonden er talloze nieuwe versies. De les: één zwak apparaat in je huis doet weinig, maar honderdduizenden samen kunnen een stuk internet stilleggen.", "That botnet was called Mirai. It simply tried a list of about sixty default passwords on every device it found. Later the makers published the code, and after that countless new versions appeared. The lesson: one weak device in your home does little, but hundreds of thousands together can shut down a piece of the internet."],
      maker: ["Mirai scande willekeurige IPv4-adressen op telnet (poort 23 en 2323) en probeerde zo’n zestig hardcoded inlogcombinaties. De aanval op DNS-provider Dyn op 21 oktober 2016 combineerde volumetrische aanvallen met DNS water torture (willekeurige subdomeinen). Sindsdien eisen regels als de Europese Cyber Resilience Act unieke standaardwachtwoorden en beveiligingsupdates.", "Mirai scanned random IPv4 addresses on telnet (ports 23 and 2323) and tried about sixty hardcoded login combinations. The attack on DNS provider Dyn on 21 October 2016 combined volumetric attacks with DNS water torture (random subdomains). Since then rules such as the European Cyber Resilience Act require unique default passwords and security updates."]
    }
  ],
  proef: {
    w: "kwaadBotnet",
    kop: ["Proefje: hoeveel verkeer maakt een botnet?", "Try it: how much traffic does a botnet make?"],
    tekst: ["Elk besmet apparaat stuurt een beetje verkeer. Samen kan dat een website plat leggen.", "Each infected device sends a little traffic. Together that can take a website down."],
    opdracht: ["Reken bij elk botnet uit hoeveel gigabit per seconde het samen verstuurt.", "Work out for each botnet how many gigabits per second it sends together."]
  },
  vragen: [
    {
      q: ["Waarom bestaan veel botnets uit camera’s en routers?", "Why do many botnets consist of cameras and routers?"],
      opts: [
        ["Ze staan altijd aan en hebben vaak nog het standaardwachtwoord", "They are always on and often still have the default password"],
        ["Ze hebben de snelste processor van het huis", "They have the fastest processor in the house"],
        ["Ze kunnen geen updates krijgen, ook al wil je dat", "They cannot get updates, even if you want them to"],
        ["Ze zijn gemaakt om aanvallen te versturen", "They are made to send attacks"]
      ],
      a: 0,
      why: ["Ze hangen altijd aan internet en worden zelden bijgewerkt. Een lijst met standaardwachtwoorden is genoeg om erin te komen.", "They are always connected to the internet and rarely updated. A list of default passwords is enough to get in."]
    },
    {
      q: ["Waarom kun je een overbelastingsaanval van een botnet niet stoppen door één adres te blokkeren?", "Why can you not stop an overload attack from a botnet by blocking one address?"],
      opts: [
        ["Het verkeer komt van duizenden apparaten tegelijk", "The traffic comes from thousands of devices at once"],
        ["Het verkeer is versleuteld", "The traffic is encrypted"],
        ["Adressen blokkeren is verboden", "Blocking addresses is forbidden"],
        ["De aanval komt van binnen je eigen netwerk", "The attack comes from inside your own network"]
      ],
      a: 0,
      why: ["Elke bot heeft een eigen adres. Daarom filteren grote diensten het nepverkeer met heel veel capaciteit.", "Every bot has its own address. That is why big services filter the fake traffic with a lot of capacity."]
    },
    {
      q: ["Wat doe je als eerste met een nieuwe camera die aan internet gaat?", "What do you do first with a new camera that goes on the internet?"],
      opts: [
        ["Het standaardwachtwoord veranderen", "Change the default password"],
        ["Hem elke dag opnieuw opstarten", "Restart it every day"],
        ["Hem op de hoogste resolutie zetten", "Set it to the highest resolution"],
        ["Het lampje afplakken", "Tape over the light"]
      ],
      a: 0,
      why: ["Botnets proberen standaardwachtwoorden als eerste. Met een eigen, sterk wachtwoord kom je niet op hun lijst.", "Botnets try default passwords first. With your own strong password you are not on their list."]
    }
  ],
  kern: [
    ["Een botnet is een groep besmette apparaten die op opdrachten van een commandoserver wacht.", "A botnet is a group of infected devices waiting for orders from a command server."],
    ["Samen versturen ze spam, proberen ze wachtwoorden uit of leggen ze een website plat.", "Together they send spam, try out passwords or take a website down."],
    ["Een eigen wachtwoord en updates houden slimme apparaten erbuiten; politie zet botnets uit door de servers over te nemen.", "Your own password and updates keep smart devices out; police shut botnets down by taking over the servers."]
  ]
});
