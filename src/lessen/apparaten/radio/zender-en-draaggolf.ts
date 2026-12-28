import { les } from '../../les.ts';

export default les({
  slug: "app-zender-en-draaggolf",
  titel: ["Zender en draaggolf", "Transmitter and carrier wave"],
  doel: ["Ontdek waarom een zender geluid niet zelf uitzendt, maar op een snelle golf laat meeliften.", "Discover why a transmitter does not send out sound itself, but lets it ride on a fast wave."],
  leer: ["Een golf van een paar honderd hertz zou een antenne van tientallen kilometers nodig hebben, en alle zenders zouden door elkaar klinken. Daarom krijgt elke zender een eigen snelle golf, de draaggolf, en draagt die het geluid mee.", "A wave of a few hundred hertz would need an antenna tens of kilometres long, and all stations would be jumbled together. That is why each station gets its own fast wave, the carrier wave, which carries the sound along."],
  kaarten: [
    {
      kop: ["Geluid zelf uitzenden lukt niet", "Sending sound itself does not work"],
      tekst: ["Je zou de stroom uit een microfoon meteen naar een antenne kunnen sturen. Maar een antenne werkt het best als hij ongeveer een halve golf lang is. Voor een toon van 1000 hertz is dat 150 kilometer. Zo’n antenne kan niemand bouwen. Bij lage tonen wordt het nog veel erger. Bovendien zou dan elke zender op dezelfde plek zitten, en hoor je alles door elkaar. Er moet dus iets tussen het geluid en de antenne.", "You could send the current from a microphone straight to an antenna. But an antenna works best when it is about half a wave long. For a tone of 1000 hertz that is 150 kilometres. Nobody can build such an antenna. With low tones it gets much worse still. Besides, every station would then be in the same place, and you would hear them all at once. So something has to go between the sound and the antenna."],
      bouwer: ["De golflengte van 1000 hertz is 300 000 kilometer per seconde gedeeld door 1000: 300 kilometer. Een halve golf is 150 kilometer. Bij 100 MHz is een halve golf maar 1,5 meter.", "The wavelength of 1000 hertz is 300,000 kilometres per second divided by 1000: 300 kilometres. Half a wave is 150 kilometres. At 100 MHz half a wave is only 1.5 metres."],
      maker: ["Een antenne die een halve golf lang is, komt in resonantie: de stroom loopt erin heen en weer in de maat van de golf, zoals een schommel die je op het goede moment duwt. Een kortere antenne kan ook, maar zendt minder uit.", "An antenna that is half a wave long comes into resonance: the current runs back and forth in it in time with the wave, like a swing you push at the right moment. A shorter antenna also works, but sends out less."]
    },
    {
      kop: ["Meeliften op een snelle golf", "Riding on a fast wave"],
      tekst: ["De oplossing: de zender maakt een heel snelle golf, bijvoorbeeld 100 miljoen keer per seconde. Die past op een korte antenne en reist ver. Het geluid verandert die snelle golf een klein beetje, in de maat van de muziek. Zo lift het geluid mee. Dat heet moduleren. Het is als een brief en een postduif: de brief kan zelf niet vliegen, de duif wel, en bij aankomst gooi je de duif niet weg maar lees je de brief.", "The solution: the transmitter makes a very fast wave, for example 100 million times per second. It fits on a short antenna and travels far. The sound changes that fast wave a little, in time with the music. That way the sound rides along. That is called modulating. It is like a letter and a carrier pigeon: the letter cannot fly by itself, the pigeon can, and on arrival you do not throw the pigeon away but read the letter."],
      bouwer: ["De snelle golf heet de draaggolf. Het geluid erop zetten heet moduleren. De ontvanger haalt het geluid er later weer af en gooit de draaggolf weg.", "The fast wave is called the carrier wave. Putting the sound on it is called modulating. The receiver later takes the sound off again and throws the carrier away."],
      maker: ["Door het moduleren neemt de zender niet één frequentie in, maar een smal stukje rond de draaggolf: een band. Bij FM-radio is die ongeveer 200 kHz breed, bij AM zo’n 9 kHz.", "By modulating, the transmitter does not take up one frequency, but a narrow piece around the carrier: a band. With FM radio it is about 200 kHz wide, with AM about 9 kHz."]
    },
    {
      kop: ["Elke zender een eigen plek", "Each station its own place"],
      tekst: ["Als alle zenders hun geluid tegelijk uitzonden, hoorde je ze allemaal door elkaar. Met een draaggolf krijgt elke zender een eigen frequentie, zoals elk huis in een straat een eigen nummer heeft. Je radio kiest er één uit. Het nummer dat je op je radio kiest, zoals 100,7, is precies die frequentie: 100,7 miljoen keer per seconde. Tussen twee nummers laat men wat ruimte, anders hoor je de buren door de muur.", "If all stations broadcast their sound at once, you would hear them all mixed together. With a carrier wave each station gets its own frequency, just as each house in a street has its own number. Your radio picks one out. The number you choose on your radio, such as 100.7, is exactly that frequency: 100.7 million times per second. Between two numbers some space is left, or you would hear the neighbours through the wall."],
      bouwer: ["De overheid deelt de frequenties uit, zodat zenders elkaar niet storen. Voor FM-radio is in Nederland de band van 87,5 tot 108 MHz, voor wifi onder meer 2,4 GHz.", "The government hands out the frequencies, so stations do not disturb each other. For FM radio in the Netherlands the band runs from 87.5 to 108 MHz, for wifi among others 2.4 GHz."],
      maker: ["De verdeling is wereldwijd afgesproken, omdat radiogolven zich niets van grenzen aantrekken. Wie zonder toestemming uitzendt, kan noodverkeer van piloten of hulpdiensten storen; daarom is dat verboden.", "The division is agreed worldwide, because radio waves ignore borders. Anyone broadcasting without permission can disturb emergency traffic of pilots or emergency services; that is why it is forbidden."]
    },
    {
      kop: ["De zender van binnen", "The transmitter inside"],
      tekst: ["Een zender heeft een trillertje dat de draaggolf maakt, heel precies, vaak met een kwartskristal. Dan komt het geluid erbij, en tot slot een grote versterker die de golf sterk genoeg maakt voor de antenne. Een grote radiozender zendt tienduizenden watt uit. Dat is evenveel als tien waterkokers tegelijk, en toch komt er in jouw radio maar een miljardste deel van aan.", "A transmitter has a little oscillator that makes the carrier wave, very precisely, often with a quartz crystal. Then the sound is added, and finally a big amplifier makes the wave strong enough for the antenna. A big radio station sends out tens of thousands of watts. That is as much as ten kettles at once, and yet only a billionth of it arrives in your radio."],
      bouwer: ["De oscillator moet stabiel zijn: schuift de draaggolf een beetje, dan verdwijnt de zender van de plek waar je radio hem zoekt. Een kwartskristal houdt de frequentie binnen een paar miljoensten.", "The oscillator must be stable: if the carrier shifts a little, the station disappears from the place where your radio looks for it. A quartz crystal keeps the frequency within a few millionths."],
      maker: ["Moderne zenders maken de gemoduleerde golf met getallen en een snelle DAC. Dezelfde chip kan dan AM, FM of digitale radio maken, alleen door een ander programma te draaien.", "Modern transmitters make the modulated wave with numbers and a fast DAC. The same chip can then make AM, FM or digital radio, just by running a different program."]
    },
    {
      kop: ["Zenden met een draadje", "Sending with a small wire"],
      tekst: ["Een telefoon zendt ook, maar heel zwak: hooguit een paar tienden van een watt. Toch bereikt hij een zendmast kilometers verderop. De antenne zit verstopt in de rand van de behuizing. Omdat de golven kort zijn, is die antenne maar een paar centimeter. Heb je slecht bereik, dan gaat hij harder zenden, en daarom is je accu op zo’n dag eerder leeg. Vlak bij een mast fluistert hij juist.", "A phone transmits too, but very weakly: a few tenths of a watt at most. Yet it reaches a mast kilometres away. The antenna is hidden in the edge of the case. Because the waves are short, that antenna is only a few centimetres. If you have poor reception, it transmits harder, and that is why your battery runs out sooner on such a day. Close to a mast it whispers instead."],
      bouwer: ["Hoe zwakker de zender, hoe gevoeliger de ontvanger moet zijn. Een zendmast vangt signalen op van minder dan een miljardste watt en haalt die nog uit de ruis.", "The weaker the transmitter, the more sensitive the receiver must be. A mast picks up signals of less than a billionth of a watt and still gets them out of the noise."],
      maker: ["De sterkte van een radiogolf neemt af met het kwadraat van de afstand: twee keer zo ver is vier keer zo zwak. Een telefoon regelt zijn zendkracht daarom steeds bij, en zendt zwakker als de mast dichtbij is. Dat spaart de accu.", "The strength of a radio wave falls with the square of the distance: twice as far is four times as weak. That is why a phone keeps adjusting its transmit power, and sends more weakly when the mast is close. That saves the battery."]
    },
    {
      kop: ["Wie bepaalt de frequentie?", "Who decides the frequency?"],
      tekst: ["Je mag niet zomaar op elke frequentie zenden. Anders zou een hobbyzender misschien net de verkeerstoren van een vliegveld overstemmen. Daarom verdeelt elk land de frequenties: deze strook voor radio, die voor politie, die voor telefoons. Landen spreken samen af hoe ze dat doen, zodat een vliegtuig overal op dezelfde frequentie praat. Zendamateurs doen eerst examen.", "You may not just transmit on any frequency. Otherwise a hobby transmitter might drown out the control tower of an airport. That is why every country divides up the frequencies: this strip for radio, that one for police, that one for phones. Countries agree together how to do this, so an aircraft talks on the same frequency everywhere. Radio amateurs take an exam first."],
      bouwer: ["Een paar strookjes zijn vrij voor iedereen, zolang je maar zwak zendt. Daar werken wifi en bluetooth, en ook je autosleutel en een draadloze deurbel gebruiken zo’n strookje. Frequenties voor mobiele netwerken worden geveild, en leveren de overheid soms miljarden op. In Nederland houdt een overheidsdienst in de gaten dat niemand stoort, en spoort stoorzenders op.", "A few strips are free for everyone, as long as you transmit weakly. That is where wifi, Bluetooth, your car key and wireless doorbells sit. Frequencies for mobile networks are auctioned, and sometimes earn the government billions. In the Netherlands a government agency watches that nobody interferes, and tracks down jammers."],
      maker: ["De ITU (Radio Regulations, World Radiocommunication Conference) verdeelt het spectrum per regio; nationaal geeft de Rijksinspectie Digitale Infrastructuur (RDI) vergunningen en handhaaft. ISM-banden (onder meer 2,4 GHz en 5,8 GHz) en SRD-banden zoals 868 MHz zijn vergunningvrij met vermogensgrenzen en duty cycle-limieten. Mobiele banden worden via veilingen toegewezen.", "The ITU (Radio Regulations, World Radiocommunication Conference) allocates the spectrum per region; nationally the Dutch Authority for Digital Infrastructure (RDI) issues licences and enforces. ISM bands (including 2.4 GHz and 5.8 GHz) and SRD bands such as 868 MHz are licence-free with power limits and duty cycle limits. Mobile bands are assigned through auctions."]
    },
    {
      kop: ["Hoe ver een zender komt", "How far a transmitter reaches"],
      tekst: ["Een grote FM-zender staat op een hoge mast en zendt met tienduizenden watt. Toch kom je er niet veel verder mee dan zo’n honderd kilometer. Dat komt niet doordat het signaal op is, maar doordat de aarde rond is. FM-golven gaan rechtdoor, en achter de horizon schieten ze over je hoofd heen de ruimte in. Daarom staat er in elke streek een eigen mast, met een eigen nummer op je radio.", "A big FM transmitter stands on a tall mast and transmits with tens of thousands of watts. Yet you do not get much further than about a hundred kilometres with it. That is not because the signal runs out, but because the earth is round. FM waves go straight, and beyond the horizon they shoot over your head into space. That is why every region has its own mast, with its own number on your radio."],
      bouwer: ["Daarom zijn zendmasten zo hoog: hoe hoger, hoe verder de horizon. Vanaf een mast van driehonderd meter kijk je zo’n zeventig kilometer ver, en een antenne op een hoog dak aan de andere kant kijkt terug. Lange golven buigen wel om de aarde heen. Daarmee kon je vroeger met één zender een heel land bereiken.", "That is why masts are so tall: the higher, the further the horizon. From a mast of three hundred metres you see about seventy kilometres, and an antenna on a high roof on the other side looks back. Long waves do bend around the earth. With those you used to be able to reach a whole country with one transmitter."],
      maker: ["De radiohorizon is circa d ≈ 4,12 · (√h1 + √h2) km met h in meter, door atmosferische breking iets verder dan de optische horizon (k = 4/3). Een mast van 300 m geeft circa 71 km tot de horizon. FM-zenders hebben een ERP tot circa 100 kW. Grondgolven bij LF en MF volgen de aardkromming; ’s nachts reflecteert de ionosfeer MF.", "The radio horizon is about d ≈ 4.12 · (√h1 + √h2) km with h in metres, slightly further than the optical horizon due to atmospheric refraction (k = 4/3). A 300 m mast gives about 71 km to the horizon. FM transmitters have an ERP up to about 100 kW. Ground waves at LF and MF follow the earth’s curvature; at night the ionosphere reflects MF."]
    }
  ],
  proef: {
    w: "antenne",
    kop: ["Hoe lang moet de antenne zijn?", "How long must the antenna be?"],
    tekst: ["Een antenne werkt het best als hij een halve golf lang is. Kies voor elke golf de goede lengte.", "An antenna works best when it is half a wave long. Choose the right length for each wave."],
    opdracht: ["Kies de antenne voor alle vier de golven.", "Choose the antenna for all four waves."]
  },
  vragen: [
    {
      q: ["Waarom zendt een radiozender het geluid niet zelf uit?", "Why does a radio station not broadcast the sound itself?"],
      opts: [
        ["De antenne zou kilometers lang zijn en alle zenders klonken door elkaar", "The antenna would be kilometres long and all stations would mix together"],
        ["Geluid is te hard voor een antenne en zou hem stuk laten trillen", "Sound is too loud for an antenna and would shake it to pieces"],
        ["Geluid gaat sneller dan radio, dus de ontvanger kan het niet bijhouden", "Sound travels faster than radio, so the receiver could not keep up"],
        ["Dat mag niet van de overheid, omdat het te veel herrie in de lucht geeft", "The government does not allow it, because it makes too much noise in the air"]
      ],
      a: 0,
      why: ["Een snelle draaggolf past op een korte antenne, en elke zender krijgt een eigen frequentie.", "A fast carrier fits on a short antenna, and each station gets its own frequency."]
    },
    {
      q: ["Wat doet een draaggolf?", "What does a carrier wave do?"],
      opts: [
        ["Hij neemt het geluid mee, en de ontvanger haalt het er weer af", "It takes the sound along, and the receiver takes it off again"],
        ["Hij maakt het geluid harder, zodat het verder door de lucht komt", "It makes the sound louder, so it gets further through the air"],
        ["Hij houdt storing tegen, zodat alleen het geluid overblijft", "It blocks interference, so that only the sound is left over"],
        ["Hij geeft de radio genoeg stroom om zonder batterij te spelen", "It gives the radio enough power to play without a battery"]
      ],
      a: 0,
      why: ["De draaggolf is de snelle golf waarop het geluid meelift.", "The carrier is the fast wave on which the sound rides."]
    },
    {
      q: ["Waarom is de antenne in een telefoon maar een paar centimeter?", "Why is the antenna in a phone only a few centimetres?"],
      opts: [
        ["De golven zijn heel kort, dus een halve golf is ook kort", "The waves are very short, so half a wave is short too"],
        ["Een telefoon zendt niet, hij ontvangt alleen van de mast", "A phone does not transmit, it only receives from the mast"],
        ["De echte antenne zit in de oortjes of in de lader", "The real antenna is in the earbuds or the charger"],
        ["Kleine antennes zijn sterker, want de stroom zit dichter bij elkaar", "Small antennas are stronger, because the current is packed closer together"]
      ],
      a: 0,
      why: ["Hoe hoger de frequentie, hoe korter de golf en hoe korter de antenne.", "The higher the frequency, the shorter the wave and the shorter the antenna."]
    }
  ],
  kern: [
    ["Een antenne werkt het best als hij een halve golf lang is.", "An antenna works best when it is half a wave long."],
    ["Het geluid lift mee op een snelle draaggolf; dat heet moduleren.", "The sound rides on a fast carrier wave; that is called modulating."],
    ["Elke zender krijgt een eigen frequentie, zodat je radio er één kan kiezen.", "Each station gets its own frequency, so your radio can choose one."]
  ]
});
