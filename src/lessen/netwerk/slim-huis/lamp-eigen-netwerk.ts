import { les } from '../../les.ts';

export default les({
  slug: "net-lamp-eigen-netwerk",
  titel: ["Waarom een lamp een eigen netwerk heeft", "Why a lamp has its own network"],
  doel: ["Ontdek waarom een slimme lamp of een deursensor vaak geen wifi gebruikt, maar een zuiniger soort radio.", "Discover why a smart lamp or a door sensor often does not use wifi, but a thriftier kind of radio."],
  leer: ["Wifi is snel, maar kost veel stroom. Een sensor stuurt maar heel weinig, dus die kan toe met een zuinige radio en jaren slapen op één knoopcel. Omdat zo’n radio geen wifi spreekt, zit er een kastje tussen dat vertaalt: de hub.", "Wifi is fast, but uses a lot of power. A sensor sends only very little, so it can do with a thrifty radio and sleep for years on one coin cell. Because such a radio does not speak wifi, there is a box in between that translates: the hub."],
  kaarten: [
    {
      kop: ["Een berichtje van drie woorden", "A message of three words"],
      tekst: ["Een film kijken kost miljoenen bits per seconde. Een lamp hoeft maar één ding te horen: aan. En een sensor op een raam zegt hooguit een paar keer per dag: open, dicht. Voor zulke kleine berichtjes heb je geen snelle verbinding nodig. Wifi is dan als een vrachtwagen sturen om één briefje te bezorgen. Het kan wel, maar het kost onnodig veel, en bij vijftig apparaten staat de straat vol met vrachtwagens.", "Watching a film takes millions of bits per second. A lamp only needs to hear one thing: on. And a sensor on a window says a few times a day at most: open, closed. For such small messages you do not need a fast connection. Wifi is then like sending a lorry to deliver one note. It works, but it costs far more than needed, and with fifty devices the street is full of lorries."],
      bouwer: ["Wifi is gemaakt voor grote stromen gegevens. Het houdt daarom steeds contact met de router, ook als er niets te melden is. Voor een lamp aan het lichtnet is dat geen ramp. Voor een sensor op een batterij wel, want die is dan binnen een paar weken of maanden leeg.", "Wifi is made for large streams of data. That is why it keeps in touch with the router, even when there is nothing to report. For a lamp on mains power that is no disaster. For a sensor on a battery it is, because the battery is empty within weeks or months."],
      maker: ["Een bericht als lamp aan past in enkele tientallen bytes. De radio’s voor zulke netwerken halen 250 kilobit per seconde, tegen honderden megabits bij wifi. Zo’n bericht van 50 bytes is dan 400 bits, en dus in 1,6 milliseconde verstuurd. Snelheid is hier niet het probleem.", "A message like lamp on fits into a few dozen bytes. The radios for such networks reach 250 kilobits per second, against hundreds of megabits for wifi. A message of 50 bytes is then 400 bits, so it is sent in 1.6 milliseconds. Speed is not the problem here."]
    },
    {
      kop: ["Slapen is het geheim", "Sleeping is the secret"],
      tekst: ["Hoe gaat een sensor jaren mee op een klein knoopbatterijtje? Door bijna altijd te slapen. Gaat het raam open, dan schrikt hij even wakker, stuurt een kort berichtje en slaapt meteen weer verder. Dat wakker zijn duurt korter dan een knipoog. Het is als een beer in winterslaap die alleen opstaat als er iets gebeurt. Zou de sensor de hele tijd luisteren, zoals je telefoon doet, dan was de batterij binnen een paar dagen op.", "How does a sensor last for years on a small coin cell? By sleeping almost all the time. If the window opens, it wakes up for a moment, sends a short message and goes straight back to sleep. Being awake takes less time than a wink. It is like a bear in hibernation that only gets up when something happens. If the sensor listened all the time, as your phone does, the battery would be flat within a few days."],
      bouwer: ["In de slaap werkt alleen een klein stukje van de chip, dat op het magneetje bij het raam let. De radio staat dan helemaal uit. Je kunt een slapende sensor daarom niet zomaar iets vragen: hij meldt zich zelf, en haalt dan ook op wat er voor hem klaarligt.", "While asleep only a small part of the chip works, which watches the magnet at the window. The radio is completely off. So you cannot simply ask a sleeping sensor something: it reports by itself, and then also collects whatever is waiting for it."],
      maker: ["Een knoopcel van het type CR2032 bevat zo’n 225 milliampère-uur. Gebruikt de sensor gemiddeld 5 microampère, dan is dat 225 ÷ 0,005 = 45.000 uur, ruim 5 jaar. Zou de radio steeds luisteren met 10 milliampère, dan was de batterij na 22,5 uur leeg.", "A coin cell of the type CR2032 holds about 225 milliamp-hours. If the sensor uses 5 microamps on average, that is 225 ÷ 0.005 = 45,000 hours, over 5 years. If the radio were always listening at 10 milliamps, the battery would be empty after 22.5 hours."]
    },
    {
      kop: ["Een andere radio", "A different radio"],
      tekst: ["Daarom bedachten makers een eigen soort radio voor kleine apparaten. Bekende namen zijn Zigbee en Thread. Ze sturen weinig, maar ze zijn heel zuinig. Je ziet de naam op de doos staan. Wifi en deze radio’s verstaan elkaar niet. Je kunt het zien als een walkietalkie naast een televisiezender: voor een kort berichtje is de walkietalkie genoeg, en die past in je zak. Koop je iets nieuws, kijk dan of het bij de rest past.", "That is why makers came up with their own kind of radio for small devices. Well-known names are Zigbee and Thread. They send little, but they are very thrifty. You see the name on the box. Wifi and these radios do not understand each other. You can see it as a walkie-talkie next to a television transmitter: for a short message the walkie-talkie is enough, and it fits in your pocket. If you buy something new, check that it matches the rest."],
      bouwer: ["Zigbee bestaat al sinds het begin van deze eeuw en zit in veel lampen. Thread is nieuwer en geeft elk apparaat een eigen internetadres. Beide gebruiken dezelfde soort radiogolven, van 2,4 gigahertz. Wifi zit daar ook, dus op een drukke plek storen ze elkaar soms.", "Zigbee has been around since the start of this century and is in many lamps. Thread is newer and gives every device its own internet address. Both use the same kind of radio waves, at 2.4 gigahertz. Wifi is there too, so in a busy place they sometimes disturb each other."],
      maker: ["De onderste laag is bij allebei gelijk: de standaard IEEE 802.15.4, met 16 smalle kanalen van 2 megahertz tussen 2,405 en 2,480 gigahertz. Daarboven verschilt het. Zigbee heeft eigen korte adressen, Thread gebruikt IPv6 met samengeperste kopregels. Berichten zijn versleuteld met AES-128.", "The bottom layer is the same for both: the standard IEEE 802.15.4, with 16 narrow channels of 2 megahertz between 2.405 and 2.480 gigahertz. Above that they differ. Zigbee has its own short addresses, Thread uses IPv6 with compressed headers. Messages are encrypted with AES-128."]
    },
    {
      kop: ["Het kastje dat vertaalt", "The box that translates"],
      tekst: ["Jouw telefoon spreekt wifi, de lamp spreekt Zigbee. Er moet dus iets tussen dat beide talen kent. Dat is de hub: een klein kastje, vaak met een kabel aan je router. Je tikt op je telefoon, de hub vertaalt, en de lamp gaat aan. Het is een tolk tussen twee mensen die elkaar niet verstaan. Soms zit hij al ingebouwd in een slimme luidspreker of een router, dus kijk daar eerst voordat je een los kastje koopt.", "Your phone speaks wifi, the lamp speaks Zigbee. So something in between must know both languages. That is the hub: a small box, often connected to your router by a cable. You tap your phone, the hub translates, and the lamp comes on. It is an interpreter between two people who do not understand each other. Sometimes it is already built into a smart speaker or a router, so check there first before you buy a separate box."],
      bouwer: ["De hub houdt ook bij welke apparaten er zijn en of ze aan staan. Vaak zit hij in een apparaat dat je al hebt, zoals een slimme luidspreker, een kastje bij de tv of zelfs je router. Dan heb je geen los kastje nodig.", "The hub also keeps track of which devices there are and whether they are on. It is often built into something you already have, such as a smart speaker, a box by the TV or even your router. Then you do not need a separate box."],
      maker: ["Bij Zigbee heet dit kastje de coordinator: hij start het netwerk en deelt de sleutel uit. Bij Thread heet het een grensrouter (border router). Die vertaalt de inhoud niet, maar geeft gewone IPv6-pakketjes door tussen de twee soorten netwerk. Er mogen er meer tegelijk zijn, zodat er geen zwakke plek is.", "With Zigbee this box is called the coordinator: it starts the network and hands out the key. With Thread it is called a border router. It does not translate the content, but passes ordinary IPv6 packets between the two kinds of network. There may be several at once, so there is no single weak spot."]
    },
    {
      kop: ["Welke radio voor welk apparaat?", "Which radio for which device?"],
      tekst: ["Een deurbel met camera stuurt beeld, dus die heeft wifi nodig. Een sensor op een batterij wil juist een zuinige radio. Een slimme stekker kan allebei, want die heeft stroom genoeg. Kijk dus eerst wat een apparaat moet doen. Twee vragen zijn genoeg: moet er veel tegelijk over, en zit er een stekker aan? Bij twee keer nee zoek je een zuinige radio. Bij twee keer ja is wifi prima.", "A doorbell with a camera sends pictures, so it needs wifi. A sensor on a battery wants a thrifty radio instead. A smart plug can use either, because it has plenty of power. So first look at what a device has to do. Two questions are enough: does a lot have to go across at once, and is there a plug? If both answers are no, look for an economical radio. If both are yes, wifi is fine."],
      bouwer: ["Heb je er maar één of twee, dan is wifi het makkelijkst: geen hub nodig. Heb je er tientallen, dan wordt je wifi er vol van. Een eigen netwerk voor de kleintjes laat je wifi vrij voor films en videobellen.", "If you only have one or two, wifi is easiest: no hub needed. If you have dozens, they fill up your wifi. A separate network for the small ones keeps your wifi free for films and video calls."],
      maker: ["Vuistregel: beeld of geluid vraagt wifi, een meetwaarde of schakelaar kan met 802.15.4, en een horloge of slot naast je telefoon met bluetooth. Er bestaat ook Z-Wave, dat in Europa rond 868 megahertz zit. Die lagere golf komt beter door muren en heeft geen last van wifi.", "Rule of thumb: pictures or sound need wifi, a reading or switch can use 802.15.4, and a watch or lock near your phone bluetooth. There is also Z-Wave, which in Europe sits around 868 megahertz. That lower wave gets through walls better and is not bothered by wifi."]
    }
  ],
  proef: {
    w: "net-lamp-eigen-netwerk-p",
    kop: ["Proefje: welke radio past?", "Try it: which radio fits?"],
    tekst: ["Kies voor elk apparaat de radio die er het best bij past.", "For each device choose the radio that fits best."],
    opdracht: ["Zet elk apparaat bij wifi of bij de zuinige radio.", "Put each device with wifi or with the thrifty radio."]
  },
  vragen: [
    {
      q: ["Waarom gebruikt een raamsensor meestal geen wifi?", "Why does a window sensor usually not use wifi?"],
      opts: [
        ["Wifi maakt de batterij te snel leeg", "Wifi drains the battery too fast"],
        ["Wifi is te langzaam voor zo’n berichtje", "Wifi is too slow for such a message"],
        ["Wifi komt niet door een raam heen", "Wifi does not get through a window"],
        ["Wifi mag alleen voor computers", "Wifi is only allowed for computers"]
      ],
      a: 0,
      why: ["Wifi houdt steeds contact met de router. Een zuinige radio kan bijna altijd slapen.", "Wifi keeps in touch with the router. A thrifty radio can sleep almost all the time."]
    },
    {
      q: ["Wat doet een hub?", "What does a hub do?"],
      opts: [
        ["Hij vertaalt tussen wifi en de zuinige radio", "It translates between wifi and the thrifty radio"],
        ["Hij laadt de batterijen van je sensoren op", "It charges the batteries of your sensors"],
        ["Hij maakt je internet een stuk sneller", "It makes your internet a lot faster"],
        ["Hij bewaart de films die je wilt kijken", "It stores the films you want to watch"]
      ],
      a: 0,
      why: ["Je telefoon spreekt wifi en de lamp niet. De hub kent beide.", "Your phone speaks wifi and the lamp does not. The hub knows both."]
    },
    {
      q: ["Zet op volgorde wat een sensor doet als het raam opengaat.", "Put in order what a sensor does when the window opens."],
      opts: [
        ["Het magneetje gaat weg van de sensor", "The magnet moves away from the sensor"],
        ["De chip wordt wakker", "The chip wakes up"],
        ["De radio gaat heel even aan", "The radio switches on for a moment"],
        ["Er gaat een kort berichtje naar de hub", "A short message goes to the hub"],
        ["De sensor slaapt weer verder", "The sensor goes back to sleep"]
      ],
      why: ["De radio kost de meeste stroom, dus die staat zo kort mogelijk aan.", "The radio uses the most power, so it is on as briefly as possible."],
      kind: "order"
    }
  ],
  kern: [
    ["Kleine apparaten sturen weinig, dus ze hebben genoeg aan een zuinige radio.", "Small devices send little, so a thrifty radio is enough for them."],
    ["Een sensor gaat jaren mee omdat hij bijna altijd slaapt.", "A sensor lasts for years because it is asleep almost all the time."],
    ["Een hub vertaalt tussen je wifi en de zuinige radio.", "A hub translates between your wifi and the thrifty radio."]
  ]
});
