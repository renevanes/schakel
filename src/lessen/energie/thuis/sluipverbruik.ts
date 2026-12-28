import { les } from '../../les.ts';

export default les({
  slug: "energie-sluipverbruik",
  titel: ["Stroom die stiekem wegloopt", "Electricity that quietly slips away"],
  doel: ["Ontdek waarom apparaten die uit lijken toch stroom gebruiken, hoeveel dat per jaar is en hoe je het meet.", "Discover why devices that look switched off still use electricity, how much that is per year and how you measure it."],
  leer: ["Veel apparaten staan nooit echt uit: ze wachten op de afstandsbediening, houden een klok bij of blijven met internet verbonden. Dat heet sluipverbruik. Eén watt die dag en nacht doorloopt, is bijna 9 kilowattuur per jaar. Met een meetstekker of de slimme meter zie je wat je huis gebruikt als iedereen slaapt.", "Many devices are never really off: they wait for the remote control, keep a clock running or stay connected to the internet. That is called standby consumption. One watt that runs day and night is almost 9 kilowatt-hours a year. With a plug-in meter or the smart meter you see what your home uses while everyone is asleep."],
  kaarten: [
    {
      kop: ["Uit is niet altijd uit", "Off is not always off"],
      tekst: ["Zet je de televisie uit met de afstandsbediening, dan blijft er binnenin een klein stukje aan. Dat luistert of je weer op de knop drukt. Ook de magnetron met zijn klokje, de spelcomputer en de oplader in het stopcontact gebruiken een beetje stroom terwijl ze niets lijken te doen. Dat heet sluipverbruik. Eigenlijk zit er dus altijd iemand op wacht, ook als je op vakantie bent.", "When you switch off the television with the remote control, a small part inside stays on. It listens for you to press the button again. The microwave with its clock, the games console and the charger in the socket also use a little electricity while they seem to be doing nothing. That is called standby consumption. So there is really always someone on guard, even when you are on holiday."],
      bouwer: ["Het heet ook wel stand-byverbruik. Sinds 2013 mag een nieuw apparaat in Europa in de wachtstand hooguit 0,5 watt gebruiken, of 1 watt als het een schermpje toont. Oudere apparaten gebruiken vaak veel meer.", "It is also called standby power. Since 2013 a new device in Europe may use at most 0.5 watts in standby, or 1 watt if it shows a display. Older devices often use much more."],
      maker: ["Apparaten die verbonden blijven met het netwerk, zoals een slimme speaker of een tv die op een spraakopdracht wacht, vallen onder een ruimere grens. Hun netwerkchip moet steeds luisteren, en dat kost al snel een paar watt.", "Devices that stay connected to the network, such as a smart speaker or a TV that waits for a voice command, fall under a wider limit. Their network chip must keep listening, and that soon costs a few watts."]
    },
    {
      kop: ["Weinig watt, veel uren", "Few watts, many hours"],
      tekst: ["Eén watt lijkt niets. Maar een jaar heeft 8760 uur. Een apparaat dat dag en nacht 1 watt gebruikt, komt zo op 8760 wattuur: bijna 9 kilowattuur. Tien van zulke apparaten in huis samen zijn al bijna 90 kilowattuur per jaar, zonder dat je er iets aan hebt. Vergelijk het met een druppelende kraan. Eén druppel is niets, maar zet je er een emmer onder, dan is die na een nacht verrassend vol.", "One watt seems like nothing. But a year has 8760 hours. A device that uses 1 watt day and night thus comes to 8760 watt-hours: almost 9 kilowatt-hours. Ten such devices in a home together are already almost 90 kilowatt-hours a year, without you getting anything from them. Compare it with a dripping tap. One drop is nothing, but put a bucket under it, and after a night it is surprisingly full."],
      bouwer: ["Voor de som vermenigvuldig je de watt met 8,76. Een decoder van de tv die in de wachtstand 15 watt blijft trekken, gebruikt zo 131 kilowattuur per jaar, meer dan alle ledlampen in een huis bij elkaar.", "For the sum you multiply the watts by 8.76. A TV decoder that keeps drawing 15 watts in standby thus uses 131 kilowatt-hours a year, more than all the LED lamps in a home put together."],
      maker: ["Het gaat om de watt die altijd doorloopt, de basislast van het huis. Die bestaat niet alleen uit sluipverbruik. De koelkast, de router en een pomp van de verwarming staan ook altijd aan, en die wil je meestal niet uitzetten.", "It is about the watts that always keep running, the base load of the home. That does not consist only of standby consumption. The fridge, the router and a pump of the heating are also always on, and you usually do not want to switch those off."]
    },
    {
      kop: ["Wie gebruikt stiekem stroom?", "Who uses electricity on the quiet?"],
      tekst: ["De grootste stille gebruikers zijn vaak de kastjes rond de televisie: de decoder, de mediaspeler en de spelcomputer. Daarna komen apparaten met een klok of een lampje, laders die in het stopcontact blijven zitten en oude apparaten zonder echte uitknop. Je hoeft ze niet allemaal aan te pakken. Begin bij wat warm aanvoelt terwijl het uit staat: warmte betekent dat er stroom in gaat.", "The biggest quiet users are often the boxes around the television: the decoder, the media player and the games console. After that come devices with a clock or a light, chargers left in the socket and old devices without a real off switch. You do not have to tackle them all. Start with whatever feels warm while it is switched off: warmth means power is going in."],
      bouwer: ["Een spelcomputer met een snelle opstartstand houdt een deel van zijn geheugen en netwerk wakker, zodat hij in een paar seconden aan is. Dat kan tien keer zoveel kosten als de gewone uitstand.", "A games console with a quick start mode keeps part of its memory and network awake, so it is on in a few seconds. That can cost ten times as much as the ordinary off mode."],
      maker: ["Een oude lader met een gewone transformator wordt warm, ook zonder telefoon eraan: de spoel trekt altijd stroom. Een moderne schakelende lader schakelt zichzelf bijna helemaal af en blijft onder 0,1 watt.", "An old charger with an ordinary transformer gets warm, even with no phone attached: the coil always draws current. A modern switch-mode charger switches itself almost completely off and stays below 0.1 watts."]
    },
    {
      kop: ["Zelf meten", "Measuring it yourself"],
      tekst: ["Met een meetstekker zie je wat één apparaat gebruikt: je steekt hem in het stopcontact en het apparaat in de meetstekker. Het hele huis meet je met de slimme meter. Kijk midden in de nacht als alles slaapt: wat de meter dan aanwijst, loopt dag en nacht door. Zo hoef je niet te gokken. Vaak blijkt een apparaat dat je verdacht vond heel zuinig, en iets wat je nooit opviel juist niet.", "With a plug-in meter you see what one device uses: you put it in the socket and the device into the plug-in meter. You measure the whole home with the smart meter. Look in the middle of the night when everything is asleep: what the meter shows then keeps running day and night. That way you do not have to guess. Often a device you suspected turns out to be very economical, and something you never noticed is not."],
      bouwer: ["Een stekkerdoos met een schakelaar is een eenvoudige oplossing. Zet je ’s avonds de hele tv-hoek uit met één knop, dan gaat het sluipverbruik van al die kastjes in één keer naar nul.", "A power strip with a switch is a simple solution. If you switch off the whole TV corner in the evening with one button, the standby consumption of all those boxes drops to zero at once."],
      maker: ["Een goedkope meetstekker meet kleine vermogens onder 1 watt vaak slecht. Een betere manier is langer meten: laat het apparaat een etmaal in de meetstekker en deel de wattuur door 24. Dan heb je het gemiddelde.", "A cheap plug-in meter often measures small powers under 1 watt badly. A better way is to measure for longer: leave the device in the plug-in meter for a whole day and divide the watt-hours by 24. Then you have the average."]
    },
    {
      kop: ["Een voorbeeld: ’s nachts 120 watt", "An example: 120 watts at night"],
      tekst: ["Stel dat de slimme meter om drie uur ’s nachts 120 watt aanwijst. Dat loopt het hele jaar door, dus het huis gebruikt zo’n 1050 kilowattuur zonder dat iemand iets doet. Dat is meer dan de helft van wat een gemiddeld huishouden in een jaar van het net haalt. Een deel daarvan is nodig, zoals de koelkast en de router. Maar meestal staat er ook iets aan wat niemand mist.", "Suppose the smart meter shows 120 watts at three in the morning. That runs all year round, so the home uses about 1050 kilowatt-hours without anyone doing anything. That is more than half of what an average household takes from the grid in a year. Part of that is needed, such as the fridge and the router. But usually something is on that nobody would miss."],
      bouwer: ["Zoek dan stap voor stap: zet groepen in de meterkast één voor één uit en kijk hoeveel de meter zakt. Zo vind je vaak een oude vriezer in de schuur, een aquarium of een vergeten apparaat in de kelder.", "Then search step by step: switch off the groups in the meter cupboard one by one and watch how much the meter drops. That way you often find an old freezer in the shed, an aquarium or a forgotten device in the cellar."],
      maker: ["In een zuinig huis is de basislast 30 tot 60 watt. Daar zitten de koelkast, de router en de wachtstanden in. Elke 10 watt die je eraf haalt, scheelt 88 kilowattuur per jaar.", "In a frugal home the base load is 30 to 60 watts. That includes the fridge, the router and the standby modes. Every 10 watts you take off saves 88 kilowatt-hours a year."]
    },
    {
      kop: ["Een oplader zonder telefoon", "A charger without a phone"],
      tekst: ["Een oplader die in het stopcontact zit zonder telefoon eraan, gebruikt bijna niets meer. Vroeger was dat anders: oude opladers met een zware spoel bleven een paar watt verbruiken en werden warm. Nu moeten nieuwe opladers in Europa zuinig zijn als er niets aan hangt. Toch kan het geen kwaad om hem eruit te halen, al scheelt het maar een paar cent per jaar.", "A charger that is plugged in without a phone attached uses almost nothing any more. In the past that was different: old chargers with a heavy coil kept using a few watts and got warm. Now new chargers in Europe have to be economical when nothing is attached. Still there is no harm in unplugging it, even though it saves only a few cents a year."],
      bouwer: ["Oude opladers hadden een transformator die altijd stroom liet lopen. Nieuwe opladers schakelen heel snel aan en uit en kunnen bijna helemaal stilvallen als er geen telefoon aan zit. Ze zijn daardoor ook veel kleiner en lichter.", "Old chargers had a transformer that always let current flow. New chargers switch on and off very fast and can almost completely go quiet when no phone is attached. That also makes them much smaller and lighter."],
      maker: ["De Europese ecodesign-regels vragen voor externe voedingen een nullastverbruik van hooguit 0,1 tot 0,3 watt, afhankelijk van het vermogen. Schakelende voedingen halen dat met een regelchip die in rust in een burst-modus gaat. Over een jaar is 0,1 watt ongeveer 0,9 kilowattuur.", "The European ecodesign rules require external power supplies to use at most 0.1 to 0.3 watts with no load, depending on their power. Switching supplies achieve that with a controller chip that enters a burst mode at rest. Over a year 0.1 watt is about 0.9 kilowatt-hours."]
    },
    {
      kop: ["Slapen, sluimeren of uit", "Sleeping, dozing or off"],
      tekst: ["Een computer kan op verschillende manieren stoppen. In de slaapstand blijft het werkgeheugen aan, zodat alles in een tel terug is; dat kost een paar watt. Echt uitzetten kost bijna niets, maar het opstarten duurt langer. Er is ook een tussenweg: de computer schrijft alles naar zijn opslag en gaat dan helemaal uit. Bij aanzetten leest hij het terug en ga je verder waar je was.", "A computer can stop in different ways. In sleep mode the working memory stays on, so everything is back in a second; that costs a few watts. Really switching off costs almost nothing, but starting up takes longer. There is also a middle way: the computer writes everything to its storage and then switches off completely. When you switch it on, it reads it back and you carry on where you were."],
      bouwer: ["Die tussenweg heet de sluimerstand. Een spelcomputer heeft vaak een stand waarin hij snel start en ’s nachts updates binnenhaalt. Die kan 10 tot 15 watt kosten, dag en nacht: meer dan honderd kilowattuur per jaar.", "That middle way is called hibernation. A games console often has a mode in which it starts quickly and downloads updates at night. That can cost 10 to 15 watts, day and night: more than a hundred kilowatt-hours a year."],
      maker: ["Slaapstand heet ook suspend to RAM (S3) of moderne stand-by (S0ix), sluimerstand suspend to disk (S4). Bij S3 krijgt alleen het DRAM nog verversstroom. Een snelle start van Windows is eigenlijk een gedeeltelijke sluimerstand van de kern van het besturingssysteem.", "Sleep is also called suspend to RAM (S3) or modern standby (S0ix), hibernation suspend to disk (S4). In S3 only the DRAM still gets refresh power. A fast start of Windows is really a partial hibernation of the core of the operating system."]
    }
  ],
  proef: {
    w: "sluipJaar",
    kop: ["Hoeveel kost het in een jaar?", "How much does it cost in a year?"],
    tekst: ["Een apparaat gebruikt dag en nacht een paar watt. Een jaar heeft 8760 uur, dus elke watt is 8,76 kilowattuur per jaar.", "A device uses a few watts day and night. A year has 8760 hours, so every watt is 8.76 kilowatt-hours a year."],
    opdracht: ["Kies bij elk apparaat hoeveel kilowattuur het per jaar gebruikt.", "For each device choose how many kilowatt-hours it uses per year."]
  },
  vragen: [
    {
      q: ["Waarom gebruikt een tv die met de afstandsbediening uit staat nog stroom?", "Why does a TV switched off with the remote control still use electricity?"],
      opts: [
        ["Een stukje binnenin luistert naar de afstandsbediening", "A part inside listens for the remote control"],
        ["Het scherm blijft heel zacht een beetje licht geven", "The screen keeps giving off a very faint light"],
        ["De stroom blijft in de kabel hangen tot je de stekker trekt", "The current stays in the cable until you pull the plug"],
        ["De tv laadt een batterij op voor de volgende keer", "The TV charges a battery for next time"]
      ],
      a: 0,
      why: ["Een tv in de wachtstand moet merken dat je weer op de knop drukt. Dat stukje ontvanger en chip blijft daarom aan.", "A TV in standby has to notice when you press the button again. That bit of receiver and chip therefore stays on."]
    },
    {
      q: ["Een kastje gebruikt dag en nacht 10 watt. Hoeveel kilowattuur is dat per jaar?", "A box uses 10 watts day and night. How many kilowatt-hours is that per year?"],
      opts: [
        ["Ongeveer 88 kilowattuur", "About 88 kilowatt-hours"],
        ["Ongeveer 10 kilowattuur", "About 10 kilowatt-hours"],
        ["Ongeveer 240 kilowattuur", "About 240 kilowatt-hours"],
        ["Ongeveer 876 kilowattuur", "About 876 kilowatt-hours"]
      ],
      a: 0,
      why: ["10 watt × 8760 uur = 87.600 wattuur, dat is bijna 88 kilowattuur.", "10 watts × 8760 hours = 87,600 watt-hours, which is almost 88 kilowatt-hours."]
    },
    {
      q: ["Hoe vind je het sluipverbruik van je huis?", "How do you find the standby consumption of your home?"],
      opts: [
        ["Midden in de nacht kijken wat de slimme meter aanwijst", "Look at what the smart meter shows in the middle of the night"],
        ["Elk apparaat apart in een meetstekker zetten", "Put each device in a plug-in meter separately"],
        ["De meterstand van de gasmeter aflezen", "Read the reading of the gas meter"],
        ["Tellen hoeveel lampen er ’s avonds branden", "Count how many lamps are on in the evening"]
      ],
      a: [0, 1],
      kind: "multiple",
      why: ["Als iedereen slaapt, wijst de meter alleen nog aan wat altijd doorloopt. Met een meetstekker vind je per apparaat waar het vandaan komt.", "When everyone is asleep, the meter only shows what always keeps running. With a plug-in meter you find out device by device where it comes from."]
    }
  ],
  kern: [
    ["Veel apparaten die uit lijken, gebruiken in de wachtstand nog een beetje stroom: sluipverbruik.", "Many devices that look off still use a little electricity in standby: standby consumption."],
    ["Eén watt die dag en nacht doorloopt, is bijna 9 kilowattuur per jaar.", "One watt that runs day and night is almost 9 kilowatt-hours a year."],
    ["Wat de slimme meter midden in de nacht aanwijst, is wat je huis altijd gebruikt.", "What the smart meter shows in the middle of the night is what your home always uses."]
  ]
});
