import { les } from '../../les.ts';

export default les({
  slug: "app-de-afstandsbediening",
  titel: ["De afstandsbediening", "The remote control"],
  doel: ["Ontdek hoe een afstandsbediening met onzichtbaar licht een rij bits naar je tv knippert.", "Discover how a remote control flashes a row of bits to your TV with invisible light."],
  leer: ["Voorin een afstandsbediening zit een ledje dat infrarood licht geeft, dat je oog niet ziet. Elke knop knippert een eigen rij bits. Een ontvanger in de tv vangt het licht op, leest de bits en weet welke knop je indrukte.", "At the front of a remote control sits an LED that gives infrared light, which your eye cannot see. Every button flashes its own row of bits. A receiver in the TV catches the light, reads the bits and knows which button you pressed."],
  kaarten: [
    {
      kop: ["Onzichtbaar licht", "Invisible light"],
      tekst: ["Het lampje voorin je afstandsbediening geeft licht net buiten wat je oog kan zien: infrarood. Je ziet het niet, maar de camera van je telefoon wel. Richt de afstandsbediening op je camera en druk op een knop: je ziet het lampje knipperen. Werkt hij niet meer, dan is dit de snelste test: zie je op het scherm niets knipperen, dan zijn waarschijnlijk de batterijen leeg. Zie je wel licht, dan zit het probleem bij de tv.", "The light at the front of your remote control gives light just beyond what your eye can see: infrared. You do not see it, but your phone camera does. Point the remote at your camera and press a button: you see the light flash. If it no longer works, this is the quickest test: if you see nothing flash on the screen, the batteries are probably empty. If you do see light, the problem is with the TV."],
      bouwer: ["Infrarood heeft een golflengte van zo’n 940 nanometer, iets langer dan rood licht. De sensor in een camera is daar nog gevoelig voor, je oog niet meer.", "Infrared has a wavelength of about 940 nanometres, a little longer than red light. The sensor in a camera is still sensitive to it, your eye is not."],
      maker: ["Veel telefooncamera’s hebben een filter tegen infrarood. Vaak laat de camera aan de voorkant het nog wel door.", "Many phone cameras have a filter against infrared. Often the front camera still lets it through."]
    },
    {
      kop: ["Een rij bits", "A row of bits"],
      tekst: ["Elke knop heeft een eigen code: een rij nullen en enen. Het lampje knippert die code. Een kort pauzetje betekent 0, een lang pauzetje betekent 1. Na een paar honderdste seconde is de hele code verstuurd. Hou je de knop ingedrukt, dan stuurt hij een kort seintje dat betekent: nog een keer hetzelfde. Daarom loopt het volume door zolang je drukt. Het lijkt veel op morse, alleen leest hier een chip mee.", "Every button has its own code: a row of zeros and ones. The light flashes that code. A short pause means 0, a long pause means 1. After a few hundredths of a second the whole code has been sent. If you hold the button down, it sends a short signal that means: the same again. That is why the volume keeps going while you press. It is a lot like Morse, only here a chip does the reading."],
      bouwer: ["Een veelgebruikte code heeft 32 bits: eerst welk apparaat, dan welke knop, en van allebei ook nog eens de omgekeerde versie, zodat de tv kan controleren of hij alles goed ontving.", "A common code has 32 bits: first which device, then which button, and of both also the inverted version, so the TV can check whether it received everything correctly."],
      maker: ["Houd je een knop ingedrukt, dan stuurt de afstandsbediening niet steeds de hele code, maar een kort herhaalsignaal. Zo weet de tv dat je de knop vasthoudt, bijvoorbeeld om het geluid harder te zetten.", "If you hold a button down, the remote does not keep sending the whole code, but a short repeat signal. That way the TV knows you are holding the button, for example to turn the volume up."]
    },
    {
      kop: ["Een draaggolf van licht", "A carrier of light"],
      tekst: ["In de kamer is veel ander infrarood licht: van de zon, van lampen, van de kachel. Om daar bovenuit te komen, knippert het lampje binnen elk flitsje nog eens heel snel aan en uit. De ontvanger let alleen op licht dat zo snel knippert. Zo pik je in een drukke straat ook iemand op die met een vlag zwaait: niet omdat de vlag zo groot is, maar omdat die beweegt in een ritme dat verder niets heeft.", "The room has lots of other infrared light: from the sun, from lamps, from the heater. To stand out above that, the light flashes on and off very fast within each flash as well. The receiver only pays attention to light that flashes that fast. In the same way you spot someone waving a flag in a busy street: not because the flag is so big, but because it moves in a rhythm that nothing else has."],
      bouwer: ["Dat snelle knipperen is 38 000 keer per seconde: een draaggolf, net als bij de radio. De ontvanger heeft een filter dat alleen die frequentie doorlaat.", "That fast flashing is 38,000 times per second: a carrier, just like with radio. The receiver has a filter that only lets that frequency through."],
      maker: ["De ontvanger is een klein zwart blokje met een lichtgevoelige diode, een versterker, een filter op 38 kilohertz en een detector in één. Aan de uitgang komen de bits er al netjes uit.", "The receiver is a small black block with a light-sensitive diode, an amplifier, a 38-kilohertz filter and a detector in one. At the output the bits already come out neatly."]
    },
    {
      kop: ["Waarom je moet richten", "Why you have to aim"],
      tekst: ["Licht gaat rechtdoor en kan niet door muren. Je moet de afstandsbediening dus ongeveer op de tv richten. Wel kaatst infrarood tegen witte muren en het plafond, dus vaak werkt het ook een beetje schuin. Zit je achter een kussen, dan doet hij niets. Dat lijkt een nadeel, maar het is ook handig: de tv van de buren gaat er nooit door aan. Sommige nieuwe werken met bluetooth, en daarmee hoef je niet te richten.", "Light goes straight and cannot pass through walls. So you have to point the remote roughly at the TV. But infrared bounces off white walls and the ceiling, so it often works a bit at an angle too. If you sit behind a cushion, it does nothing. That seems a drawback, but it is handy too: the neighbours’ TV never comes on because of it. Some new ones use bluetooth, and then you do not have to aim."],
      bouwer: ["Afstandsbedieningen van nieuwe tv’s en spelcomputers gebruiken vaak radio, zoals bluetooth. Dan hoef je niet te richten, en werkt het ook achter een kastdeurtje.", "Remote controls for new TVs and game consoles often use radio, such as bluetooth. Then you do not need to aim, and it also works behind a cupboard door."],
      maker: ["Radio vraagt wel dat de afstandsbediening en het apparaat eerst aan elkaar gekoppeld worden. Infrarood werkt meteen, en een universele afstandsbediening kan met één lijst codes honderden merken bedienen.", "Radio does require the remote and the device to be paired first. Infrared works straight away, and a universal remote can operate hundreds of brands with one list of codes."]
    },
    {
      kop: ["Zuinig", "Efficient"],
      tekst: ["Een afstandsbediening doet jaren met twee batterijen. Hij slaapt bijna altijd, en wordt pas wakker als je een knop indrukt. Het lampje brandt maar een paar honderdste seconde per druk. Laat je hem jaren in een la liggen, haal de batterijen er dan uit. Oude batterijen kunnen gaan lekken, en dat tast de veertjes aan. Is hij per ongeluk onder een kussen beland waar een knop ingedrukt blijft, dan is hij juist zo leeg.", "A remote control lasts years on two batteries. It almost always sleeps, and only wakes up when you press a button. The light burns only a few hundredths of a second per press. If you leave it in a drawer for years, take the batteries out. Old batteries can leak, and that eats away at the springs. If it has ended up under a cushion with a button held down, it is empty in no time."],
      bouwer: ["De knoppen zitten in een rooster van rijen en kolommen, net als een toetsenbord. Een druk verbindt een rij met een kolom, en dat maakt de chip wakker.", "The buttons sit in a grid of rows and columns, just like a keyboard. A press connects a row with a column, and that wakes the chip up."],
      maker: ["Slapend gebruikt de chip minder dan een miljoenste ampère. Het lampje trekt tijdens het knipperen wel honderd milliampère, maar zo kort dat het weinig uitmaakt.", "Asleep, the chip uses less than a millionth of an amp. The light draws a hundred milliamps while flashing, but so briefly that it makes little difference."]
    },
    {
      kop: ["Waarom de tv van de buren niet reageert", "Why the neighbours’ TV does not react"],
      tekst: ["Staat er een tv en een radio in dezelfde kamer, dan wil je niet dat de radio uitgaat als je de tv uitzet. Daarom begint elke code met een stukje dat zegt voor welk apparaat hij is, een soort adres. Pas daarna komt de knop. Een radio die een adres van een tv hoort, doet gewoon niets, ook al ziet hij het licht wel. Een universele afstandsbediening kent gewoon heel veel van die adressen.", "If there is a TV and a radio in the same room, you do not want the radio to switch off when you switch off the TV. So every code starts with a part that says which device it is for, a kind of address. Only then comes the button. A radio that hears a TV address simply does nothing, even though it does see the light. A universal remote simply knows very many of those addresses."],
      bouwer: ["Om fouten te merken, stuurt de afstandsbediening vaak elk stukje twee keer: één keer gewoon en één keer omgedraaid, met alle nullen en enen verwisseld. De ontvanger kijkt of die twee bij elkaar passen. Zo niet, dan is er onderweg iets misgegaan, bijvoorbeeld door zonlicht, en negeert hij de code. Beter niets doen dan de verkeerde zender kiezen.", "To notice errors, the remote often sends each part twice: once normally and once flipped, with all zeros and ones swapped. The receiver checks whether the two match. If not, something went wrong on the way, for example because of sunlight, and it ignores the code. Better to do nothing than to pick the wrong channel."],
      maker: ["Het NEC-protocol moduleert op 38 kHz: een burst van 9 ms en een pauze van 4,5 ms als start, dan 32 bits met pulsafstandscodering (562,5 µs puls, pauze 562,5 µs voor 0 of 1687,5 µs voor 1). De bits zijn adres, geïnverteerd adres, commando en geïnverteerd commando. Ingedrukt houden geeft herhaalcodes; RC5 van Philips gebruikt Manchester-codering.", "The NEC protocol modulates at 38 kHz: a burst of 9 ms and a pause of 4.5 ms as the start, then 32 bits with pulse distance coding (562.5 µs pulse, pause 562.5 µs for 0 or 1687.5 µs for 1). The bits are address, inverted address, command and inverted command. Holding a button gives repeat codes; Philips RC5 uses Manchester coding."]
    },
    {
      kop: ["Afstandsbedieningen met radio", "Remotes with radio"],
      tekst: ["Nieuwere afstandsbedieningen gebruiken vaak geen licht, maar radio, zoals bluetooth. Dan hoef je niet meer te richten: de golven gaan door een kastdeur heen en de tv kan zelfs achter een muur staan. Er zit vaak ook een microfoon in, zodat je kunt zeggen welke film je zoekt. Zo’n afstandsbediening moet je wel eerst één keer koppelen aan je tv.", "Newer remotes often use radio instead of light, such as Bluetooth. Then you no longer need to aim: the waves go through a cabinet door and the TV can even be behind a wall. There is often a microphone in it too, so you can say which film you are looking for. Such a remote does have to be paired with your TV once first."],
      bouwer: ["Bij het koppelen spreken de afstandsbediening en de tv een geheime sleutel af. Daarna verstaan ze alleen elkaar, en kan de afstandsbediening van de buren niets met jouw tv. Het nadeel: radio kost meer stroom dan een knipperlampje. Daarom gaan de batterijen minder lang mee, of zit er een batterij in die je met een snoer oplaadt.", "When pairing, the remote and the TV agree a secret key. After that they only understand each other, and the neighbours’ remote can do nothing with your TV. The downside: radio uses more power than a blinking light. So the batteries last less long, or there is a battery inside that you charge with a cable."],
      maker: ["Radio-afstandsbedieningen gebruiken Bluetooth Low Energy met het HID over GATT-profiel (HOGP), vaak met een fallback-IR-LED voor de eerste koppeling en voor andere apparaten. Spraak gaat als gecomprimeerde audio (bijvoorbeeld ADPCM of Opus) over een eigen GATT-service. Pairing levert een LTK; connection intervals van tientallen ms houden het verbruik laag.", "Radio remotes use Bluetooth Low Energy with the HID over GATT profile (HOGP), often with a fallback IR LED for the first pairing and for other devices. Voice goes as compressed audio (for example ADPCM or Opus) over a custom GATT service. Pairing yields an LTK; connection intervals of tens of ms keep consumption low."]
    }
  ],
  proef: {
    w: "irCode",
    kop: ["Lees de code", "Read the code"],
    tekst: ["Je ziet de flitsjes van één druk: een korte pauze is 0, een lange pauze is 1. Kies welke knop werd ingedrukt.", "You see the flashes of one press: a short pause is 0, a long pause is 1. Choose which button was pressed."],
    opdracht: ["Lees alle drie de codes.", "Read all three codes."]
  },
  vragen: [
    {
      q: ["Waarom zie je het lampje van een afstandsbediening niet?", "Why can you not see the light of a remote control?"],
      opts: [
        ["Het geeft infrarood licht, net buiten wat je oog ziet", "It gives infrared light, just beyond what your eye sees"],
        ["Het lampje is te klein en brandt te kort om te zien", "The light is too small and burns too briefly to see"],
        ["Het brandt alleen als het donker is in de kamer", "It only lights up when the room is dark enough"],
        ["Het zit achter het plastic, dus het licht komt er niet uit", "It sits behind the plastic, so the light does not get out"]
      ],
      a: 0,
      why: ["Een telefooncamera ziet het wel.", "A phone camera does see it."]
    },
    {
      q: ["Hoe weet de tv welke knop je indrukte?", "How does the TV know which button you pressed?"],
      opts: [
        ["Elke knop knippert een eigen rij bits", "Every button flashes its own row of bits"],
        ["Elke knop heeft een eigen kleur licht", "Every button has its own colour of light"],
        ["De tv hoort de klik", "The TV hears the click"],
        ["De tv ziet je vinger", "The TV sees your finger"]
      ],
      a: 0,
      why: ["Korte pauze 0, lange pauze 1.", "Short pause 0, long pause 1."]
    },
    {
      q: ["Waarom knippert het lampje binnen elk flitsje nog eens heel snel?", "Why does the light flash very fast within each flash as well?"],
      opts: [
        ["Zo valt het op tussen het andere infrarood licht in de kamer", "That way it stands out among the other infrared light in the room"],
        ["Om de batterijen te sparen, want dan brandt het korter", "To save the batteries, because then it burns for less time"],
        ["Om de tv eerst wakker te maken voordat de echte code komt", "To wake the TV up first, before the real code arrives"],
        ["Omdat het lampje niet stil kan blijven branden zonder kapot te gaan", "Because the light cannot stay on steadily without breaking"]
      ],
      a: 0,
      why: ["De ontvanger let alleen op licht dat 38 000 keer per seconde knippert.", "The receiver only pays attention to light that flashes 38,000 times per second."]
    }
  ],
  kern: [
    ["Een afstandsbediening flitst onzichtbaar licht.", "A remote control flashes invisible light."],
    ["Korte en lange pauzes tussen de flitsjes zijn nullen en enen.", "Short and long pauses between the flashes are zeros and ones."],
    ["Elke knop heeft een eigen code, die de tv herkent.", "Each button has its own code, which the TV recognises."]
  ]
});
