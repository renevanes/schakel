import { les } from '../../les.ts';

export default les({
  slug: "ruimte-reken-een-zwak-signaal",
  titel: ["Een zwak signaal van ver", "A weak signal from far away"],
  doel: ["Reken uit hoe snel een signaal zwakker wordt met de afstand, en hoe grote schotels en geduld dat goedmaken.", "Work out how fast a signal gets weaker with distance, and how big dishes and patience make up for it."],
  leer: ["Een signaal waaiert uit, net als licht van een lamp. Twee keer zo ver weg is het vier keer zo zwak, tien keer zo ver honderd keer. Voyager zendt met het vermogen van een lampje en is zo ver dat er op aarde minder dan een miljoenste van een miljardste watt aankomt. Grote schotels, een gerichte zender en langzaam praten maken het toch leesbaar.", "A signal spreads out, just like light from a lamp. Twice as far away it is four times as weak, ten times as far a hundred times. Voyager transmits with the power of a small lamp and is so far away that less than a millionth of a billionth of a watt arrives on Earth. Big dishes, a focused transmitter and talking slowly still make it readable."],
  kaarten: [
    {
      kop: ["Uitwaaieren", "Spreading out"],
      tekst: ["Een zender stuurt zijn signaal in een bundel weg. Hoe verder weg, hoe groter de vlek waarover die bundel verdeeld is. Twee keer zo ver is de vlek twee keer zo breed en twee keer zo hoog: vier keer zo groot. Dus krijgt elk stukje vier keer zo weinig. Je ziet het met een zaklamp op een muur: van dichtbij een kleine felle vlek, van ver een grote vage. Er komt evenveel licht uit de lamp, het is alleen over meer muur uitgesmeerd.", "A transmitter sends its signal out in a beam. The further away, the larger the patch that beam is spread over. Twice as far the patch is twice as wide and twice as high: four times as large. So each piece gets four times as little. You see it with a torch on a wall: up close a small bright spot, from far away a big faint one. The same amount of light leaves the torch, it is just spread over more wall."],
      bouwer: ["Dat is de kwadratenwet: het signaal valt met de afstand in het kwadraat. Tien keer zo ver is honderd keer zo zwak, duizend keer zo ver een miljoen keer. Dezelfde regel geldt voor licht, geluid en wifi.", "That is the inverse square law: the signal falls with the distance squared. Ten times as far is a hundred times as weak, a thousand times as far a million times. The same rule applies to light, sound and wifi."],
      maker: ["Rekenen met zulke verhoudingen gaat makkelijker in decibel: tien keer zo zwak is 10 decibel minder, honderd keer 20. Het verlies over de afstand is voor Voyager op 25 miljard kilometer bij 8,4 gigahertz zo’n 320 decibel: een factor met 32 nullen.", "Calculating with such ratios is easier in decibels: ten times as weak is 10 decibels less, a hundred times 20. The loss over the distance for Voyager at 25 billion kilometres at 8.4 gigahertz is about 320 decibels: a factor with 32 zeros."]
    },
    {
      kop: ["Een gerichte schotel", "A focused dish"],
      tekst: ["Een schotel werkt als een vergrootglas voor radio. Aan de zendkant bundelt hij het signaal in een smalle straal, zodat er minder de verkeerde kant op gaat. Aan de ontvangkant vangt een grote schotel veel meer op dan een klein antennetje. Het nadeel is dat je heel precies moet richten. Een smalle bundel die er een beetje naast zit, mist de aarde helemaal. Daarom kijkt een sonde steeds naar de sterren om te weten hoe hij staat.", "A dish works like a magnifying glass for radio. On the sending side it focuses the signal into a narrow beam, so less goes the wrong way. On the receiving side a big dish catches much more than a small antenna. The drawback is that you have to aim very precisely. A narrow beam that is slightly off misses the earth completely. That is why a probe keeps looking at the stars to know which way it is pointing."],
      bouwer: ["Hoe groter de schotel, hoe smaller de bundel en hoe meer hij opvangt. Een schotel met een twee keer zo grote doorsnede vangt vier keer zoveel op. De grootste schotels voor ruimtesondes zijn 70 meter breed en staan in Spanje, Australië en de Verenigde Staten.", "The bigger the dish, the narrower the beam and the more it catches. A dish with twice the diameter catches four times as much. The largest dishes for space probes are 70 metres wide and stand in Spain, Australia and the United States."],
      maker: ["Die drie plekken liggen een derde van de aarde uit elkaar, zodat er altijd een sonde in zicht is. Voyager heeft een schotel van 3,7 meter en een zender van 23 watt. Met de winst van beide schotels samen komt er in een schotel van 70 meter ongeveer 10 tot de macht −16 watt binnen, en toch is dat genoeg.", "Those three places are a third of the Earth apart, so a probe is always in view. Voyager has a 3.7-metre dish and a 23-watt transmitter. With the gain of both dishes together about 10 to the power −16 watts comes into a 70-metre dish, and yet that is enough."]
    },
    {
      kop: ["Langzaam praten", "Talking slowly"],
      tekst: ["Hoe zwakker het signaal, hoe langzamer je moet praten om het te verstaan. Een sonde dichtbij stuurt miljoenen bits per seconde. Voyager, ver buiten de planeten, stuurt er nog maar 160. Een foto die je telefoon in een tel verstuurt, zou daar dagen duren. Je doet zelf hetzelfde in een lawaaiige zaal: dan praat je niet alleen harder, maar vooral langzamer en duidelijker. Soms herhaal je een woord. Sondes doen dat ook, met extra bits om fouten te herstellen.", "The weaker the signal, the slower you have to talk to understand it. A probe close by sends millions of bits per second. Voyager, far beyond the planets, sends only 160. A photo your phone sends in a second would take days there. You do the same yourself in a noisy hall: you do not just talk louder, but above all more slowly and clearly. Sometimes you repeat a word. Probes do that too, with extra bits to repair mistakes."],
      bouwer: ["Elk bit krijgt dan meer tijd en dus meer energie. Ruis is altijd even sterk; door langer per bit te luisteren, komt het signaal er toch boven uit. Dat is dezelfde reden waarom wifi langzamer wordt als je ver van het kastje zit.", "Each bit then gets more time and so more energy. Noise is always equally strong; by listening longer per bit, the signal still rises above it. That is the same reason wifi gets slower when you are far from the box."],
      maker: ["De grens staat in de wet van Shannon: snelheid = bandbreedte × log₂(1 + signaal ÷ ruis). Met slimme foutcorrectie komen sondes tot op een halve decibel van die grens. Ontvangers worden gekoeld tot 15 graden boven het absolute nulpunt om hun eigen ruis te verlagen.", "The limit is in Shannon’s law: speed = bandwidth × log₂(1 + signal ÷ noise). With clever error correction probes get to within half a decibel of that limit. Receivers are cooled to 15 degrees above absolute zero to lower their own noise."]
    },
    {
      kop: ["Afstand meten met tijd", "Measuring distance with time"],
      tekst: ["Een grondstation weet precies waar een sonde is, door een signaal te sturen en te wachten op het antwoord. Het signaal gaat met de lichtsnelheid. Duurt het heen en terug een uur, dan is de sonde een half lichtuur weg: zo’n 540 miljoen kilometer. Zo weet men jaren na de start nog waar een sonde zit, terwijl niemand hem kan zien. Alleen uit tijd en geluidshoogte van een radiosignaal volgt een plek midden in het niets.", "A ground station knows exactly where a probe is, by sending a signal and waiting for the answer. The signal travels at the speed of light. If there and back takes an hour, the probe is half a light-hour away: about 540 million kilometres. This is how people still know where a probe is years after launch, although nobody can see it. Only from the time and pitch of a radio signal comes a position in the middle of nowhere."],
      bouwer: ["De sonde stuurt het signaal meteen terug, net als een echo. Uit de looptijd volgt de afstand, op een paar meter nauwkeurig. Uit hoe de toonhoogte verschuift, volgt de snelheid naar ons toe of van ons af.", "The probe sends the signal straight back, like an echo. From the travel time follows the distance, accurate to a few metres. From how the pitch shifts follows the speed towards or away from us."],
      maker: ["Die verschuiving is het dopplereffect: bij 8,4 gigahertz geeft 1 meter per seconde een verschuiving van 28 hertz, en die meet men tot op een honderdste millimeter per seconde. Zo meten ze ook de zwaartekracht van een maan waar de sonde langs vliegt.", "That shift is the Doppler effect: at 8.4 gigahertz 1 metre per second gives a shift of 28 hertz, and that is measured to a hundredth of a millimetre per second. That way they also measure the gravity of a moon the probe flies past."]
    },
    {
      kop: ["Praten met vertraging", "Talking with a delay"],
      tekst: ["Mars is tussen 3 en 22 lichtminuten weg. Een opdracht sturen en zien wat er gebeurt, kost dus soms drie kwartier. Je kunt een Marswagen niet besturen als een speelgoedauto. Hij krijgt een lijst opdrachten voor een hele dag, en zoekt zelf de veilige weg. Gaat er iets mis, dan is het al gebeurd voordat je het weet. Daarom stopt een sonde bij twijfel uit zichzelf, draait zijn schotel naar de aarde en wacht rustig op raad.", "Mars is between 3 and 22 light-minutes away. Sending a command and seeing what happens therefore sometimes takes three quarters of an hour. You cannot steer a Mars rover like a toy car. It gets a list of commands for a whole day, and finds the safe way itself. If something goes wrong, it has already happened before you know. That is why a probe stops by itself when in doubt, turns its dish to the earth and calmly waits for advice."],
      bouwer: ["Een paar weken om de twee jaar staat de zon precies tussen aarde en Mars. Dan is praten onmogelijk, omdat de zon het signaal overstemt. Sondes krijgen dan vooraf een rustig programma en doen weinig.", "For a few weeks every two years the Sun is exactly between Earth and Mars. Then talking is impossible, because the Sun drowns out the signal. Probes then get a calm program in advance and do little."],
      maker: ["Marswagens sturen het meeste niet rechtstreeks naar de aarde, maar naar een satelliet om Mars die het doorgeeft. Die heeft een grotere schotel en meer stroom, en is tien keer zo snel. Opdrachten worden altijd eerst nagerekend op een kopie op aarde, want een fout herstellen kost een dag.", "Mars rovers do not send most things straight to Earth, but to a satellite around Mars that passes it on. That has a bigger dish and more power, and is ten times as fast. Commands are always checked first on a copy on Earth, because fixing a mistake costs a day."]
    },
    {
      kop: ["Fouten herstellen onderweg", "Fixing errors on the way"],
      tekst: ["Een signaal van zo ver is zo zwak dat het bijna verdrinkt in ruis. Sommige bits komen er verkeerd uit. Daarom stuurt een sonde extra bits mee, die zelf geen nieuw bericht zijn, maar slim uit de andere bits zijn berekend. Gaat er onderweg een bit mis, dan kan de ontvanger met die extra bits uitrekenen welke het was en hem terugzetten, zonder iets opnieuw te vragen.", "A signal from so far away is so weak that it almost drowns in noise. Some bits come out wrong. That is why a probe sends extra bits along, which are not a new message themselves but are cleverly calculated from the other bits. If a bit goes wrong on the way, the receiver can use those extra bits to work out which one it was and set it back, without asking for anything again."],
      bouwer: ["Opnieuw vragen kan ook niet goed: het antwoord van Voyager duurt bijna twee dagen. Daarom kiezen ingenieurs liever meer extra bits en een langzamere verbinding. Zo komt een foto in één keer goed aan, ook al kost het meer tijd.", "Asking again does not work well either: an answer from Voyager takes almost two days. That is why engineers prefer more extra bits and a slower connection. That way a photo arrives right in one go, even though it takes more time."],
      maker: ["Dit heet foutcorrectie zonder terugkanaal (forward error correction). Voyager gebruikt een convolutiecode met een Reed-Solomon-code eromheen; nieuwere sondes gebruiken turbocodes of LDPC-codes, die dicht bij de grens van Shannon komen: de hoogste snelheid die bij een gegeven signaal-ruisverhouding foutloos kan.", "This is called forward error correction. Voyager uses a convolutional code wrapped in a Reed-Solomon code; newer probes use turbo codes or LDPC codes, which come close to Shannon’s limit: the highest rate that can be error-free at a given signal-to-noise ratio."]
    }
  ],
  proef: {
    w: "ruimte-zwak",
    kop: ["Hoeveel keer zo zwak?", "How many times as weak?"],
    tekst: ["De sonde is zoveel keer zo ver weg als eerst. Hoeveel keer zo zwak komt zijn signaal aan?", "The probe is so many times as far away as before. How many times as weak does its signal arrive?"],
    opdracht: ["Reken alle vier goed uit.", "Work out all four correctly."]
  },
  vragen: [
    {
      q: ["Een sonde vliegt van 1 naar 10 keer zo ver weg. Hoeveel keer zo zwak wordt zijn signaal?", "A probe flies from 1 to 10 times as far away. How many times as weak does its signal become?"],
      opts: [
        ["100 keer", "100 times"],
        ["10 keer", "10 times"],
        ["20 keer", "20 times"],
        ["1000 keer", "1000 times"]
      ],
      a: 0,
      why: ["De afstand in het kwadraat: 10 × 10.", "The distance squared: 10 × 10."]
    },
    {
      q: ["Waarom praat Voyager zo langzaam?", "Why does Voyager talk so slowly?"],
      opts: [
        ["Elk bit heeft meer tijd nodig om boven de ruis uit te komen", "Each bit needs more time to rise above the noise"],
        ["Omdat de computer aan boord van Voyager oud is en traag rekent", "Because the computer on board Voyager is old and calculates slowly"],
        ["Omdat licht in de ruimte langzamer gaat dan op aarde", "Because light goes slower in space than on Earth"],
        ["Omdat de schotels op aarde maar één bit per seconde aankunnen", "Because the dishes on Earth can only handle one bit per second"]
      ],
      a: 0,
      why: ["Langer luisteren per bit geeft meer energie per bit.", "Listening longer per bit gives more energy per bit."]
    },
    {
      q: ["Wat helpt om een zwak signaal toch te ontvangen? Kies er twee.", "What helps to still receive a weak signal? Choose two."],
      opts: [
        ["Een grotere schotel op aarde", "A bigger dish on Earth"],
        ["Langzamer zenden", "Sending more slowly"],
        ["Een kleinere schotel op de sonde", "A smaller dish on the probe"],
        ["Sneller zenden zodat het eerder aankomt", "Sending faster so it arrives sooner"]
      ],
      a: [
        0,
        1
      ],
      why: ["Meer opvangen en meer tijd per bit.", "Catching more and more time per bit."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een signaal valt met de afstand in het kwadraat: tien keer zo ver is honderd keer zo zwak.", "A signal falls with the distance squared: ten times as far is a hundred times as weak."],
    ["Grote schotels en langzaam zenden maken een heel zwak signaal toch leesbaar.", "Big dishes and slow sending still make a very weak signal readable."],
    ["Uit de looptijd en de toonhoogte van het antwoord volgen afstand en snelheid.", "From the travel time and the pitch of the answer follow distance and speed."]
  ]
});
