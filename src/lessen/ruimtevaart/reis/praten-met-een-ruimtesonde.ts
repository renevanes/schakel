import { les } from '../../les.ts';

export default les({
  slug: "ruimte-praten-met-een-ruimtesonde",
  titel: ["Praten met een ruimtesonde", "Talking to a space probe"],
  doel: ["Ontdek hoe we berichten sturen naar sondes die miljarden kilometers ver zijn.", "Discover how we send messages to probes that are billions of kilometres away."],
  leer: ["Radiogolven gaan met de snelheid van het licht, maar de ruimte is zo groot dat een bericht naar Mars minuten duurt, en naar de verste sonde ongeveer een dag. Enorme schotels vangen signalen op die zwakker zijn dan een lampje aan de andere kant van de wereld.", "Radio waves travel at the speed of light, but space is so big that a message to Mars takes minutes, and to the furthest probe about a day. Enormous dishes catch signals that are weaker than a light bulb on the other side of the world."],
  kaarten: [
    {
      kop: ["Berichten die wachten", "Messages that wait"],
      tekst: ["Een bericht naar de Maan is ruim een seconde onderweg. Naar Mars duurt het 3 tot 22 minuten, want Mars staat soms dichtbij en soms aan de andere kant van de zon. Daarom kun je een marswagentje niet besturen zoals een speelgoedauto. Stel dat er een kuil op zijn weg ligt. Tegen de tijd dat jij de kuil op je scherm ziet en stop roept, is hij er al lang in gereden. Hij moet dus zelf kunnen zien dat hij moet stoppen.", "A message to the Moon takes just over a second. To Mars it takes 3 to 22 minutes, because Mars is sometimes close by and sometimes on the other side of the Sun. That is why you cannot drive a Mars buggy like a toy car. Suppose there is a pit in its way. By the time you see the pit on your screen and shout stop, it has driven into it long ago. So it has to be able to see for itself that it must stop."],
      bouwer: ["Die wachttijd heet de looptijd van het signaal. De ploeg op aarde stuurt daarom ’s ochtends een lijst opdrachten voor de hele dag. Het wagentje (de rover) voert ze zelf uit en stuurt aan het eind van de dag foto’s en metingen terug.", "That waiting time is called the signal travel time. That is why the team on Earth sends a list of instructions for the whole day in the morning. The buggy (the rover) carries them out itself and sends photos and measurements back at the end of the day."],
      maker: ["Een vraag en antwoord met Mars duurt tot 44 minuten. De rover rijdt daarom deels zelf: hij maakt een kaart met twee camera’s, berekent gevaren en kiest een veilige weg. Ongeveer om de twee jaar staat Mars een paar weken achter de zon; dan is er geen contact en staat het wagentje stil.", "A question and answer with Mars takes up to 44 minutes. That is why the rover partly drives itself: it makes a map with two cameras, calculates hazards and chooses a safe path. Once every couple of years Mars is behind the Sun for a few weeks; then there is no contact and the buggy stands still."]
    },
    {
      kop: ["Schotels zo groot als een plein", "Dishes as big as a square"],
      tekst: ["Om zwakke signalen te horen, staan er op drie plekken op aarde enorme schotels: in Amerika, Spanje en Australië. Zo kijkt er altijd één naar de goede kant, terwijl de aarde draait. De grootste zijn 70 meter breed. Zo’n schotel weegt duizenden tonnen en draait toch heel langzaam en precies mee met de hemel. Er is altijd ruzie om tijd, want tientallen sondes willen allemaal op hetzelfde moment gehoord worden.", "To hear weak signals, enormous dishes stand at three places on Earth: in America, Spain and Australia. That way one always looks the right way, while the Earth turns. The biggest are 70 metres wide. Such a dish weighs thousands of tons and still turns very slowly and precisely along with the sky. There is always competition for time, because dozens of probes all want to be heard at the same moment."],
      bouwer: ["Samen heten ze het Deep Space Network. Een schotel werkt als een grote hand die het signaal opvangt en in één punt bundelt. Hoe groter de schotel, hoe zwakker het signaal dat hij nog kan horen. Europa heeft eigen schotels van 35 meter.", "Together they are called the Deep Space Network. A dish works like a big hand that catches the signal and gathers it into one point. The bigger the dish, the weaker the signal it can still hear. Europe has its own dishes of 35 metres."],
      maker: ["De drie plekken liggen ongeveer 120 graden uit elkaar in lengtegraad. De ontvangers worden gekoeld tot een paar graden boven het absolute nulpunt, zodat hun eigen warmte zo min mogelijk ruis geeft. Soms werken schotels samen, zodat ze samen meer signaal vangen.", "The three places are about 120 degrees apart in longitude. The receivers are cooled to a few degrees above absolute zero, so that their own heat gives as little noise as possible. Sometimes dishes work together, so they catch more signal combined."]
    },
    {
      kop: ["Een fluistering uit de verte", "A whisper from afar"],
      tekst: ["Voyager 1 vertrok in 1977 en is nu de verste sonde ooit, ruim 25 miljard kilometer ver. Zijn zender is zo sterk als een koelkastlampje. In een grote schotel op aarde komt er minder dan een miljoenste van een miljardste watt aan. Toch horen de schotels hem nog. Dat kan alleen omdat de schotels zo groot zijn, en omdat men precies weet waar hij is en op welke toon hij zendt. Dan luister je alleen daar, en hoor je bijna niets van de rest.", "Voyager 1 left in 1977 and is now the furthest probe ever, over 25 billion kilometres away. Its transmitter is as strong as a fridge light. Less than a millionth of a billionth of a watt arrives in a big dish on Earth. Still the dishes hear it. That is only possible because the dishes are so big, and because people know exactly where it is and on which tone it transmits. Then you listen only there, and hear almost nothing of the rest."],
      bouwer: ["Hoe verder weg, hoe zwakker het signaal: twee keer zo ver is vier keer zo zwak. Daarom stuurt Voyager heel langzaam, zo’n 160 bits per seconde. Zo kost elke bit meer energie en is hij beter te onderscheiden van de ruis.", "The further away, the weaker the signal: twice as far is four times as weak. That is why Voyager sends very slowly, about 160 bits per second. That way every bit costs more energy and is easier to tell apart from the noise."],
      maker: ["Voyager zendt 23 watt op 8,4 GHz. In een schotel van 70 meter komt ongeveer 10⁻¹⁶ watt binnen. Elke bit krijgt extra controlebits (een foutcorrigerende code), zodat de schotels een deel van de bits fout mogen ontvangen en het bericht toch kunnen herstellen.", "Voyager transmits 23 watts at 8.4 GHz. About 10⁻¹⁶ watts arrives in a 70-metre dish. Each bit gets extra check bits (an error-correcting code), so the dishes may receive some of the bits wrong and can still recover the message."]
    },
    {
      kop: ["Met licht in plaats van radio", "With light instead of radio"],
      tekst: ["Foto’s van Mars met veel detail zijn groot. Met radio duurt het uren om er een paar te sturen. Daarom proberen onderzoekers nu laserlicht: dat is een smalle bundel die veel meer gegevens tegelijk kan dragen, zoals glasvezel zonder vezel. Er is ook een nadeel: wolken houden laserlicht tegen, en radio niet. Daarom staan de ontvangers op plekken waar het bijna altijd helder is, en houdt een sonde voor de zekerheid ook nog een gewone radio.", "Detailed photos of Mars are big. With radio it takes hours to send a few. That is why researchers are now trying laser light: a narrow beam that can carry much more data at once, like fibre optics without the fibre. There is a drawback too: clouds block laser light, and not radio. That is why the receivers stand in places where it is almost always clear, and why a probe keeps an ordinary radio as well, to be safe."],
      bouwer: ["Licht heeft een veel hogere frequentie dan radio, en de bundel waaiert minder uit. Daardoor komt er meer van aan bij een kleine telescoop. In 2023 stuurde een sonde zo een filmpje vanaf 31 miljoen kilometer naar de aarde.", "Light has a much higher frequency than radio, and the beam spreads out less. That is why more of it arrives at a small telescope. In 2023 a probe sent a video from 31 million kilometres to the Earth that way."],
      maker: ["Een laserbundel moet zo precies wijzen dat de sonde moet richten op waar de aarde zal zijn als het licht aankomt, niet waar hij nu is. Wolken houden licht tegen; daarom staan grondstations op verschillende droge plekken.", "A laser beam has to point so precisely that the probe has to aim at where the Earth will be when the light arrives, not where it is now. Clouds block light; that is why ground stations stand at different dry places."]
    },
    {
      kop: ["Reken het na: hoe lang naar Voyager?", "Work it out: how long to Voyager?"],
      tekst: ["Voyager 1 is 25 miljard kilometer ver. Licht gaat 300 000 kilometer per seconde. 25 000 000 000 ÷ 300 000 is ruim 83 000 seconden: bijna 23 uur. Een vraag aan Voyager heeft pas na twee dagen antwoord. Stel je een telefoongesprek voor waarin je hallo zegt en overmorgen pas hallo terug hoort. Zo praten de mensen van Voyager al jaren met hun sonde: één zorgvuldige zin tegelijk.", "Voyager 1 is 25 billion kilometres away. Light travels 300,000 kilometres per second. 25,000,000,000 ÷ 300,000 is over 83,000 seconds: almost 23 hours. A question to Voyager only gets an answer after two days. Imagine a phone call in which you say hello and only hear hello back the day after tomorrow. That is how the Voyager people have talked to their probe for years: one careful sentence at a time."],
      bouwer: ["Omdat het signaal zo zwak is, stuurt Voyager heel langzaam: een paar honderd bits per seconde. Eén foto zou dagen duren.", "Because the signal is so weak, Voyager sends very slowly: a few hundred bits per second. One photo would take days."],
      maker: ["Het verband tussen sterkte en snelheid is de formule van Shannon: met minder signaal boven de ruis passen er minder bits door. Daarom gebruikt een sonde sterke foutherstellende codes, die dicht bij die grens komen.", "The link between strength and speed is Shannon’s formula: with less signal above the noise fewer bits fit through. That is why a probe uses strong error-correcting codes that come close to that limit."]
    },
    {
      kop: ["Een sonde die zelf beslist", "A probe that decides for itself"],
      tekst: ["Omdat een bericht naar Mars minutenlang onderweg is, kan niemand een rover live besturen. Daarom maakt het team elke dag een plan met opdrachten en stuurt het in één keer op. De rover voert het uit en kiest onderweg zelf hoe hij om stenen heen rijdt. Aan het eind van de dag stuurt hij foto’s terug, en het team maakt het plan voor morgen. Een goede dag op Mars is vaak maar honderd meter ver.", "Because a message to Mars is minutes on its way, nobody can steer a rover live. That is why the team makes a plan with instructions every day and sends it in one go. The rover carries it out and decides on the way how to drive around rocks. At the end of the day it sends photos back, and the team makes the plan for tomorrow. A good day on Mars is often only a hundred metres long."],
      bouwer: ["Zo’n rover maakt met twee camera’s een plaatje in diepte, net als jouw twee ogen. Daaruit rekent hij uit waar de grond vlak genoeg is. Kan hij het niet oplossen, dan stopt hij en wacht op hulp. Liever stilstaan dan vastzitten, want niemand kan hem ophalen.", "Such a rover makes a picture with depth using two cameras, just like your two eyes. From that it works out where the ground is flat enough. If it cannot solve it, it stops and waits for help. Better to stand still than to get stuck, because nobody can pick it up."],
      maker: ["Dit heet autonome navigatie. Perseverance rekent onderweg zijn route uit met stereobeelden en rijdt daardoor tot zo’n 100 meter per uur, veel meer dan oudere rovers die na elk stukje stilstonden om te rekenen. Bij gevaar schakelt de software naar een veilige stand (safe mode): alleen stroom, warmte en contact met de aarde.", "This is called autonomous navigation. Perseverance works out its route on the way with stereo images and therefore drives up to about 100 metres per hour, much more than older rovers that stopped after each bit to calculate. In danger the software switches to a safe mode: only power, heat and contact with Earth."]
    },
    {
      kop: ["Een rover die via een satelliet praat", "A rover that talks through a satellite"],
      tekst: ["Een rover op Mars heeft maar een kleine antenne en weinig stroom. Rechtstreeks naar de aarde zenden gaat traag. Daarom stuurt hij zijn foto’s meestal eerst naar een satelliet die om Mars draait en net overvliegt. Die satelliet heeft een grote antenne en zonnepanelen, en stuurt alles veel sneller door naar de aarde. Een soort postbode boven Mars.", "A rover on Mars has only a small antenna and little power. Sending straight to Earth is slow. That is why it usually first sends its photos to a satellite orbiting Mars that is just passing over. That satellite has a big antenna and solar panels, and forwards everything to Earth much faster. A kind of postman above Mars."],
      bouwer: ["Zo’n doorgeefstation heet een relais. De satelliet komt maar een paar keer per dag over, een paar minuten lang. In die korte tijd moet de rover alles kwijt. Daarom kiest het team zorgvuldig welke foto’s eerst gaan.", "Such a forwarding station is called a relay. The satellite passes over only a few times a day, for a few minutes. In that short time the rover has to get everything off. That is why the team carefully chooses which photos go first."],
      maker: ["De verbinding rover-orbiter gebruikt UHF (rond 400 MHz) en haalt tot enkele megabit per seconde; rechtstreeks via de X-band naar de aarde zijn het enkele kilobits. De Mars Reconnaissance Orbiter en andere orbiters sturen daarna met tot zo’n 6 megabit per seconde door naar het Deep Space Network, afhankelijk van de afstand tussen de planeten.", "The rover-orbiter link uses UHF (around 400 MHz) and reaches up to a few megabits per second; directly via X-band to Earth it is a few kilobits. The Mars Reconnaissance Orbiter and other orbiters then forward at up to about 6 megabits per second to the Deep Space Network, depending on the distance between the planets."]
    }
  ],
  proef: {
    w: "ruimte-signalen",
    kop: ["Hoe lang onderweg?", "How long on the way?"],
    tekst: ["Kies hoe lang een radiosignaal erover doet, één kant op.", "Choose how long a radio signal takes, one way."],
    opdracht: ["Beantwoord alle vier.", "Answer all four."]
  },
  vragen: [
    {
      q: ["Waarom kun je een rover op Mars niet besturen als een speelgoedauto?", "Why can you not drive a rover on Mars like a toy car?"],
      opts: [
        ["Een bericht doet er minuten over om aan te komen", "A message takes minutes to arrive"],
        ["Op Mars werkt radio niet door het stof", "Radio does not work on Mars because of the dust"],
        ["De rover heeft geen stuur en geen remmen", "The rover has no steering wheel and no brakes"],
        ["Mars draait te snel om hem te volgen", "Mars turns too fast to keep track of it"]
      ],
      a: 0,
      why: ["Tot het antwoord terug is, ben je zo drie kwartier verder.", "By the time the answer is back, you are easily three quarters of an hour further."]
    },
    {
      q: ["Waarom staan er grote schotels op drie plekken op aarde?", "Why are there big dishes at three places on Earth?"],
      opts: [
        ["Zo ziet er altijd één de sonde, terwijl de aarde draait", "That way one always sees the probe while the Earth turns"],
        ["Elke schotel luistert naar een andere planeet of maan", "Each dish listens to a different planet or moon"],
        ["Elke schotel hoort bij een ander land dat zijn eigen sondes volgt", "Each dish belongs to a different country that tracks its own probes"],
        ["Zo staat er altijd één niet in de regen of de wolken", "That way one is always out of the rain and clouds"]
      ],
      a: 0,
      why: ["De aarde draait elke dag rond. Met drie plekken heb je altijd zicht.", "The Earth turns around every day. With three places you always have a view."]
    },
    {
      q: ["Waarom stuurt een verre sonde zo langzaam?", "Why does a distant probe send so slowly?"],
      opts: [
        ["Zo is elk stukje beter te onderscheiden van ruis", "That way every piece is easier to tell apart from noise"],
        ["Snelle signalen gaan langzamer door de ruimte", "Fast signals travel more slowly through space"],
        ["De sonde heeft weinig te vertellen", "The probe has little to tell"],
        ["De schotels op aarde zijn te klein voor meer", "The dishes on Earth are too small for more"]
      ],
      a: 0,
      why: ["Een zwak signaal moet langer duren om boven de ruis uit te komen.", "A weak signal has to last longer to rise above the noise."]
    }
  ],
  kern: [
    ["Een radiobericht naar de Maan duurt ruim een seconde, naar Mars 3 tot 22 minuten.", "A radio message to the Moon takes over a second, to Mars 3 to 22 minutes."],
    ["Grote schotels op drie plekken op aarde zorgen dat er altijd één naar de sonde kijkt.", "Big dishes in three places on Earth make sure one is always looking at the probe."],
    ["Signalen van ver zijn heel zwak; met laserlicht kun je veel meer gegevens tegelijk sturen.", "Signals from far away are very weak; with laser light you can send much more data at once."]
  ]
});
