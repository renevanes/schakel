import { les } from '../../les';

export default les({
  slug: "maak-een-lampje-dat-licht-meet",
  titel: ["Een lampje dat licht meet", "A light that measures light"],
  doel: ["Ontdek hoe de micro:bit licht meet met de lampjes op zijn voorkant, en hoe echte lichtsensoren werken.", "Discover how the micro:bit measures light with the lights on its front, and how real light sensors work."],
  leer: ["Een lampje kan ook andersom werken: licht dat erop valt maakt een heel klein stroompje. De micro:bit laadt zijn lampjes even op en meet hoe snel die lading weglekt. Hoe meer licht, hoe sneller. Echte lichtsensoren werken met hetzelfde idee.", "A light can also work the other way round: light falling on it makes a tiny current. The micro:bit briefly charges its lights and measures how fast that charge leaks away. The more light, the faster. Real light sensors work with the same idea."],
  kaarten: [
    {
      kop: ["Lampjes werken ook andersom", "Lights also work backwards"],
      tekst: ["Een lampje maakt licht als er stroom door gaat. Maar valt er licht op, dan maakt het zelf een piepklein stroompje. Te klein om iets mee te doen, maar groot genoeg om te meten. Zo kan de micro:bit licht meten zonder aparte lichtsensor. Handig, want er zitten al 25 lampjes op het bordje. Je hoeft dus niets extra’s te kopen om een nachtlampje te maken dat vanzelf aangaat als het donker wordt.", "A light makes light when current goes through it. But if light falls on it, it makes a tiny current itself. Too small to do anything with, but big enough to measure. That way the micro:bit can measure light without a separate light sensor. Handy, because there are already 25 lights on the board. So you need not buy anything extra to make a night light that comes on by itself when it gets dark."],
      bouwer: ["Een lampje is een diode van een halfgeleider die licht geeft (led). Licht dat op de grens in de halfgeleider valt, maakt los geraakte ladingen, en die geven een stroompje. Een zonnepaneel werkt op dezelfde manier, maar dan groot.", "A light is a diode made of a semiconductor that gives off light (LED). Light falling on the boundary in the semiconductor frees charges, and they give a small current. A solar panel works the same way, but big."],
      maker: ["De lichtstroom van een led is in de orde van nanoampère. Dat meet je niet direct; je laat het een kleine opgeslagen lading wegtrekken. De led werkt dan als een fotodiode in sperrichting.", "The light current of an LED is in the order of nanoamps. You do not measure it directly; you let it drain a small stored charge. The LED then works as a photodiode in reverse direction."]
    },
    {
      kop: ["Opladen en laten weglekken", "Charging and letting it leak"],
      tekst: ["Het bordje zet de lampjes even verkeerd om onder spanning. Dan slaat het lampje een klein beetje lading op. Daarna kijkt het bordje hoe lang het duurt tot die lading weg is. Bij veel licht gaat dat snel, in het donker langzaam. Het is als een emmertje met een gaatje, waarbij het licht bepaalt hoe groot het gaatje is. Je hoeft alleen te timen hoe snel hij leeg is. Zo maakt het bordje van licht een tijd, en van die tijd een getal.", "The board briefly puts the lights under voltage the wrong way round. Then the light stores a little charge. After that the board checks how long it takes until that charge is gone. With a lot of light that goes fast, in the dark slowly. It is like a small bucket with a hole, where the light decides how big the hole is. You only have to time how fast it empties. That way the board turns light into a time, and that time into a number."],
      bouwer: ["De tijd tot de lading weg is, zet de software om in een getal van 0 (donker) tot 255 (fel). Het is geen precieze meting in een eenheid, maar het zegt goed of het lichter of donkerder wordt.", "The software turns the time until the charge is gone into a number from 0 (dark) to 255 (bright). It is not a precise measurement in a unit, but it tells well whether it gets lighter or darker."],
      maker: ["De led heeft een kleine eigen capaciteit, enkele picofarads. Die laad je in sperrichting op tot de voedingsspanning en dan laat je de pin los als ingang. De fotostroom trekt de spanning omlaag; de tijd tot de ingang 0 leest, is omgekeerd evenredig met het licht.", "The LED has a small capacitance of its own, a few picofarads. You charge it in reverse direction up to the supply voltage and then let the pin go as an input. The photocurrent pulls the voltage down; the time until the input reads 0 is inversely proportional to the light."]
    },
    {
      kop: ["Even niet laten zien", "Not showing for a moment"],
      tekst: ["Een lampje kan niet tegelijk licht geven en licht meten. Daarom zijn de lampjes heel even uit als het bordje meet. Dat gebeurt zo snel dat je het meestal niet ziet. Laat je wel een plaatje zien, dan wordt de meting minder goed. Zijn eigen licht telt dan namelijk mee. Wil je netjes meten, laat het scherm dan even leeg, of meet vlak voordat je iets nieuws toont.", "A light cannot give light and measure light at the same time. That is why the lights are off for a moment when the board measures. That happens so fast that you usually do not see it. If you do show a picture, the measurement gets less good. Its own light then counts too. If you want to measure properly, leave the display blank for a moment, or measure just before you show something new."],
      bouwer: ["De software wisselt af: een paar keer per seconde wordt het tonen van het plaatje heel kort onderbroken voor een meting. De lampjes die zelf branden, schijnen ook op hun buren en storen de meting.", "The software alternates: a few times per second, showing the picture is briefly interrupted for a measurement. The lights that are on themselves also shine on their neighbours and disturb the measurement."],
      maker: ["Het meten is ingevlochten in het multiplexen van de rijen: in plaats van een rij te tonen, wordt een tijdvak gebruikt om de kolommen als ingang te lezen. Daarom krijg je pas een goede waarde na een paar ververs-rondes.", "Measuring is woven into the multiplexing of the rows: instead of showing a row, a time slot is used to read the columns as inputs. That is why you only get a good value after a few refresh rounds."]
    },
    {
      kop: ["Echte lichtsensoren", "Real light sensors"],
      tekst: ["Wil je licht echt goed meten, dan gebruik je een losse sensor. Een lichtgevoelige stroomrem laat meer stroom door als er meer licht op valt. Een fotodiode geeft een stroompje dat meegaat met het licht. In je telefoon zit er een die het scherm feller of zwakker zet. Voor een lampje dat bij schemer aangaat is het bordje zelf goed genoeg. Wil je twee planten vergelijken, neem dan een echte.", "If you want to measure light really well, you use a separate sensor. A light-sensitive brake lets more current through when more light falls on it. A photodiode gives a small current that goes along with the light. Your phone has one that makes the screen brighter or dimmer. For a light that comes on at dusk the board itself is good enough. If you want to compare two plants, use a real one."],
      heel: ['bouwer'], bouwer: ["De lichtgevoelige stroomrem heet een LDR; met een vaste stroomrem ernaast maak je er een spanning van die de ADC meet. Een sensor met een eigen chip geeft het licht direct door als getal in lux.", "The light-sensitive brake is called an LDR; with a fixed brake next to it you turn it into a voltage that the ADC measures. A sensor with its own chip passes on the light directly as a number in lux."],
      maker: ["Een LDR reageert traag (tientallen milliseconden) en is niet lineair: van 1 MΩ in het donker tot een paar kΩ in fel licht. Lux is de eenheid voor hoeveel licht er op een vlak valt: een kamer 100 tot 500 lux, zon 100.000.", "An LDR reacts slowly (tens of milliseconds) and is not linear: from 1 MΩ in the dark to a few kΩ in bright light. Lux is the unit for how much light falls on a surface: a room 100 to 500 lux, sunshine 100,000."]
    },
    {
      kop: ["Licht als bericht", "Light as a message"],
      tekst: ["Een afstandsbediening stuurt geen radio, maar onzichtbaar licht. Bij elke druk knippert een lampje voorop een code. De tv heeft een lichtmeter die de knippers leest. Richt je de afstandsbediening op de camera van je telefoon, dan zie je het lampje soms paars oplichten. Zit er iemand voor de tv, dan komt de code niet aan. Radio gaat door zo iemand heen, licht niet.", "A remote control does not send radio, but invisible light. With every press a light at the front blinks a code. The TV has a light meter that reads the blinks. If you point the remote at your phone camera, you sometimes see the light glow purple. If someone is in front of the TV, the code does not arrive. Radio goes through a person, light does not."],
      bouwer: ["Het lampje geeft infrarood licht. Om zonlicht en lampen te negeren, knippert het binnen elk aan-stukje nog eens 38.000 keer per seconde. De ontvanger luistert alleen naar dat snelle ritme, en zonlicht heeft dat niet.", "The light gives infrared light. To ignore sunlight and lamps, it blinks another 38,000 times per second within each on part. The receiver only listens to that fast rhythm, and sunlight does not have it."],
      maker: ["Een veel gebruikte code begint met een stoot van 9 ms en een pauze van 4,5 ms, gevolgd door 32 bits: adres, knop en van beide het omgekeerde als controle. Een bit is altijd 0,56 ms licht, gevolgd door een korte pauze (0) of een lange (1).", "A widely used code starts with a 9 ms burst and a 4.5 ms pause, followed by 32 bits: address, button and the inverse of both as a check. A bit is always 0.56 ms of light, followed by a short pause (0) or a long one (1)."]
    },
    {
      kop: ["Licht in getallen", "Light in numbers"],
      tekst: ["Licht kun je meten in lux. Een kamer met de lamp aan is zo’n 300 lux. Bij een raam op een bewolkte dag is het 2000, buiten in de zon wel 100 000. Je ogen passen zich zo goed aan dat je dat verschil nauwelijks merkt. Een meter ziet het wel: buiten is het honderden keren lichter dan binnen. Kies je grens dus in de kamer waar het apparaat echt komt te staan.", "You can measure light in lux. A room with the lamp on is about 300 lux. Near a window on a cloudy day it is 2000, outside in the sun up to 100,000. Your eyes adapt so well that you hardly notice that difference. A meter does see it: outside it is hundreds of times brighter than inside. So choose your limit in the room where the device will really stand."],
      bouwer: ["Het getal van de lampjes op je bordje is geen lux, maar alleen meer of minder licht. Wil je het omrekenen, dan meet je bij twee bekende situaties en zet je dat ernaast, net als bij de vochtmeter. Omdat licht zo’n groot bereik heeft, werken lichtmeters vaak met stappen die keer tien gaan in plaats van plus tien.", "The number from the lights on your board is not lux, just more or less light. If you want to convert it, you measure two known situations and note them down, just like with the moisture meter. Because light has such a huge range, light meters often work with steps that go times ten instead of plus ten."],
      maker: ["Verlichtingssterkte (lux) is lichtstroom per vierkante meter, gewogen naar de gevoeligheid van het oog. Digitale lichtsensoren als de BH1750 of VEML7700 meten van ongeveer 0,01 tot 65 000 of meer lux met automatische versterking. Een logaritmische schaal past bij het oog, dat ongeveer naar de wet van Weber-Fechner waarneemt.", "Illuminance (lux) is luminous flux per square metre, weighted for the eye’s sensitivity. Digital light sensors such as the BH1750 or VEML7700 measure from about 0.01 to 65,000 or more lux with automatic gain. A logarithmic scale suits the eye, which perceives roughly according to the Weber–Fechner law."]
    },
    {
      kop: ["Lampen die knipperen", "Lamps that flicker"],
      tekst: ["Veel lampen in huis knipperen heel snel, honderd keer per seconde, omdat de stroom uit het stopcontact zo heen en weer gaat. Je ziet het niet, maar een lichtmeter wel. Meet je één keer, dan kun je net op een donker of een licht moment zitten, en springt je getal steeds. Neem een paar metingen vlak na elkaar en gebruik het gemiddelde, dan wordt het getal rustig.", "Many lamps in the house flicker very fast, a hundred times a second, because the current from the socket goes back and forth like that. You do not see it, but a light meter does. If you measure once, you may hit just a dark or a light moment, and your number keeps jumping. Take a few measurements right after each other and use the average, and the number settles down."],
      bouwer: ["De oplossing: meet een paar keer verspreid over een honderdste seconde, en neem het gemiddelde. Je kunt het knipperen ook zichtbaar maken: film een lamp met de slowmotionstand van je telefoon. Bij een goedkope ledlamp zie je hem dan zichtbaar aan en uit gaan, bij een goede blijft hij rustig branden.", "The solution: measure a few times spread over a hundredth of a second, and take the average. You can also make the flicker visible: film a lamp with your phone’s slow-motion mode. With a cheap LED lamp you then see it visibly go on and off, with a good one it stays steady."],
      maker: ["Netspanning van 50 hertz geeft lichtflikkering op 100 hertz (dubbele netfrequentie). Ledlampen met een eenvoudige driver hebben een grote modulatiediepte; de EU-ecodesignregels (2021) stellen grenzen aan flikkering (Pst LM) en stroboscopisch effect (SVM). Integreren over 10 milliseconden of een veelvoud middelt het weg.", "Mains voltage of 50 hertz gives light flicker at 100 hertz (twice the mains frequency). LED lamps with a simple driver have a large modulation depth; the EU ecodesign rules (2021) set limits on flicker (Pst LM) and stroboscopic effect (SVM). Integrating over 10 milliseconds or a multiple averages it out."]
    }
  ],
  proef: {
    w: "maak-licht",
    kop: ["Klopt het?", "Is it right?"],
    tekst: ["Lees wat er over licht meten met lampjes gezegd wordt. Klopt het of niet?", "Read what is said about measuring light with lights. Is it right or not?"],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Hoe meet de micro:bit licht zonder aparte sensor?", "How does the micro:bit measure light without a separate sensor?"],
      opts: [
        ["Met zijn lampjes, die ook een stroompje maken als er licht op valt", "With its lights, which also make a small current when light falls on them"],
        ["Met een klein camera’tje dat achter het logo verstopt zit", "With a small camera that is hidden behind the logo on the front"],
        ["Met de microfoon, die ook het licht kan horen zoemen", "With the microphone, which can also hear the light hum"],
        ["Door de warmte van het licht op de chip te meten", "By measuring the warmth that the light leaves on the chip"]
      ],
      a: 0,
      why: ["Lampjes werken ook andersom.", "Lights also work backwards."]
    },
    {
      q: ["Wat betekent het als de lading snel weglekt?", "What does it mean if the charge leaks away quickly?"],
      opts: [
        ["Er valt veel licht op het lampje", "A lot of light is falling on the light"],
        ["Het is donker in de kamer", "It is dark in the room"],
        ["De batterij is bijna helemaal leeg", "The battery is almost completely empty"],
        ["Het lampje is kapot en lekt", "The light is broken and leaks"]
      ],
      a: 0,
      why: ["Meer licht geeft een groter stroompje, dus snellere lekkage.", "More light gives a bigger current, so faster leaking."]
    },
    {
      q: ["Waarom gebruikt je telefoon een losse lichtsensor?", "Why does your phone use a separate light sensor?"],
      opts: [
        ["Die meet het licht nauwkeurig, ook terwijl het scherm aan is", "It measures the light accurately, even while the screen is on"],
        ["Zodat de camera ’s avonds geen extra licht meer nodig heeft", "So the camera no longer needs extra light in the evening"],
        ["Omdat het scherm zelf geen licht mag meten van de fabrikant", "Because the maker does not allow the screen to measure light itself"],
        ["Om ’s nachts met het licht de batterij op te laden", "To charge the battery with the light at night"]
      ],
      a: 0,
      why: ["Een losse sensor meet zonder dat het scherm stoort.", "A separate sensor measures without the screen interfering."]
    }
  ],
  kern: [
    ["Een lampje werkt ook andersom: licht dat erop valt maakt een piepklein stroompje.", "A light also works backwards: light falling on it makes a tiny current."],
    ["De micro:bit laadt zijn lampjes even op en meet hoe snel de lading weglekt.", "The micro:bit briefly charges its lights and measures how fast the charge leaks away."],
    ["Voor een nauwkeurige meting gebruik je een losse lichtsensor.", "For an accurate measurement you use a separate light sensor."]
  ]
});
