import { les } from '../../les.ts';

export default les({
  slug: "verhaal-apparaten-wat-een-signaal-is",
  titel: ["Wat een signaal is", "What a signal is"],
  doel: ["Ontdek wat een radio, een telefoon en een tv gemeen hebben: ze dragen een boodschap door iets te laten veranderen.", "Discover what a radio, a phone and a TV have in common: they carry a message by making something change."],
  leer: ["Een signaal is iets dat verandert op een manier die een boodschap draagt: luchtdruk bij geluid, spanning in een draad, licht in een scherm. Apparaten zetten het ene signaal om in het andere.", "A signal is something that changes in a way that carries a message: air pressure for sound, voltage in a wire, light in a screen. Devices convert one signal into another."],
  kaarten: [
    {
      kop: ["Een boodschap in een verandering", "A message in a change"],
      tekst: ["Een trommelslag, een knipperende zaklamp, een stem door de telefoon: telkens verandert er iets, en in die verandering zit een boodschap. Zo’n veranderend iets heet een signaal. Als er niets verandert, vertelt het ook niets. Een lamp die altijd brandt, zegt je niets. Gaat hij uit als er iemand binnenkomt, dan weet je ineens wel iets. De deurbel werkt om dezelfde reden: het is bijzonder dat hij klinkt.", "A drumbeat, a flashing torch, a voice on the phone: each time something changes, and the message is in that change. Such a changing thing is called a signal. If nothing changes, it tells you nothing either. A lamp that is always on tells you nothing. If it goes off when someone comes in, you suddenly do know something. The doorbell works for the same reason: it is special when it rings."],
      bouwer: ["Een signaal is iets meetbaars dat in de tijd verandert en zo informatie draagt. Bij geluid is dat de luchtdruk, in een draad de spanning, bij een lamp de hoeveelheid licht. Je tekent een signaal als een lijn: van links naar rechts de tijd, omhoog en omlaag de waarde.", "A signal is something measurable that changes over time and so carries information. For sound that is the air pressure, in a wire the voltage, for a lamp the amount of light. You draw a signal as a line: from left to right the time, up and down the value."],
      maker: ["Wiskundig is een signaal een functie van de tijd, s(t). Een vaste waarde draagt geen informatie; alleen de veranderingen tellen. Hoeveel informatie er per seconde in past, hangt af van hoe snel het signaal mag veranderen en hoeveel ruis erop zit.", "Mathematically a signal is a function of time, s(t). A fixed value carries no information; only the changes count. How much information fits in per second depends on how fast the signal may change and how much noise is on it."]
    },
    {
      kop: ["Van het ene naar het andere", "From one to the other"],
      tekst: ["Een microfoon maakt van trillende lucht een trillende stroom. Een luidspreker maakt van die stroom weer trillende lucht. Een camera maakt van licht getallen, en een scherm maakt van getallen weer licht. Elk apparaat zet een signaal om in een ander signaal. De boodschap blijft daarbij gelijk, alleen het jasje verandert. Net als bij een verhaal dat je eerst vertelt, dan opschrijft en daarna weer voorleest.", "A microphone turns vibrating air into a vibrating current. A loudspeaker turns that current back into vibrating air. A camera turns light into numbers, and a screen turns numbers back into light. Every device converts one signal into another. The message stays the same, only its coat changes. Just like a story that you first tell, then write down and then read aloud again."],
      bouwer: ["Zo’n onderdeel heet een omzetter (transducer). Een microfoon geeft maar een paar duizendste volt af, dus er zit altijd een versterker achter. Een signaal dat vloeiend meebeweegt met het geluid heet analoog. Is het omgezet in getallen, dan heet het digitaal.", "Such a part is called a transducer. A microphone delivers only a few thousandths of a volt, so there is always an amplifier behind it. A signal that moves smoothly along with the sound is called analogue. Once it is turned into numbers, it is called digital."],
      maker: ["Elke omzetting kost iets: een beetje ruis, een beetje vervorming en een grens aan hoe hoog of laag het signaal mag zijn. Goede apparaten houden de keten kort en zetten het signaal vroeg om in getallen, want getallen kun je zonder verlies kopiëren.", "Every conversion costs something: a little noise, a little distortion and a limit on how high or low the signal may be. Good devices keep the chain short and convert the signal into numbers early, because numbers can be copied without loss."]
    },
    {
      kop: ["Een keten van apparaten", "A chain of devices"],
      tekst: ["Bel je iemand, dan gaat je stem door een hele keten: lucht, microfoon, getallen, radiogolven, een zendmast, kabels, weer radiogolven, getallen, luidspreker en weer lucht. Elke schakel in die keten zet het signaal om of stuurt het verder, voor geluid en voor beeld. Toch merk je er niets van: van jouw mond tot het andere oor duurt het vaak minder dan een kwart seconde.", "When you call someone, your voice goes through a whole chain: air, microphone, numbers, radio waves, a mast, cables, radio waves again, numbers, loudspeaker and air again. Every link in that chain converts the signal or passes it on, for sound and for pictures. Yet you notice nothing: from your mouth to the other ear it often takes less than a quarter of a second."],
      bouwer: ["Een signaalketen heeft een bron, een omzetter naar een elektrisch signaal, een stuk vervoer of opslag, en een omzetter terug. Bij een radio zitten er een zender en een ontvanger tussen, bij een tv ook nog een scherm dat het beeld lijn voor lijn opbouwt.", "A signal chain has a source, a converter to an electrical signal, a stretch of transport or storage, and a converter back. With a radio there is a transmitter and a receiver in between, with a TV also a screen that builds up the picture line by line."],
      maker: ["Ontwerpers tekenen zo’n keten als blokschema: elk blok één bewerking, met pijlen voor het signaal. Bij elk blok vraag je wat er van ingang naar uitgang verandert: de vorm, de sterkte, de frequentie of het soort signaal.", "Designers draw such a chain as a block diagram: each block one operation, with arrows for the signal. At each block you ask what changes from input to output: the shape, the strength, the frequency or the kind of signal."]
    },
    {
      kop: ["Een voorbeeld: morse", "An example: Morse code"],
      tekst: ["Met een zaklamp kun je berichten sturen: kort aan is een punt, lang aan is een streep. Drie korte, drie lange en weer drie korte betekent SOS. De lamp kan maar twee dingen, aan of uit. Maar door de volgorde en de lengte kun je er elk woord mee sturen. Zo ging er vroeger nieuws over zee, van schip naar schip. Een computer doet in feite hetzelfde, met alleen aan en uit, maar dan miljarden keren per seconde.", "With a torch you can send messages: a short flash is a dot, a long flash is a dash. Three short, three long and three short again means SOS. The lamp can only do two things, on or off. But through the order and the length you can send any word with it. That is how news once crossed the sea, from ship to ship. A computer in fact does the same, with only on and off, but billions of times per second."],
      bouwer: ["Morse is een code: een afspraak die elke letter vertaalt in punten en strepen. Een code werkt alleen als zender en ontvanger dezelfde afspraak kennen. Ook moderne signalen gebruiken zulke afspraken, alleen veel sneller.", "Morse is a code: an agreement that translates every letter into dots and dashes. A code only works if sender and receiver know the same agreement. Modern signals use such agreements too, only much faster."],
      maker: ["Morse geeft letters die vaak voorkomen korte codes: de E is één punt. Moderne inpakmethoden doen hetzelfde. Een seinlamp zet een draaggolf alleen aan of uit; wifi gebruikt dezelfde gedachte, maar met veel meer standen per teken.", "Morse gives common letters short codes: E is one dot. Modern packing methods do the same. A signal lamp only switches a carrier wave on or off; wifi uses the same idea, but with many more states per symbol."]
    },
    {
      kop: ["Ruis: wat er niet bij hoort", "Noise: what does not belong"],
      tekst: ["Bij elk signaal komt ook iets wat er niet bij hoort: gesis op de radio, sneeuw op een oud tv-beeld, een tik in de telefoon. Dat heet ruis. Hoe sterker het signaal is tegenover de ruis, hoe beter je de boodschap ontvangt. Daarom hoor je een zender slecht als je er ver vandaan bent. In een druk café is het net zo: je vriend praat even hard, maar je verstaat minder.", "Every signal comes with something that does not belong: hiss on the radio, snow on an old TV picture, a click on the phone. That is called noise. The stronger the signal compared with the noise, the better you receive the message. That is why you hear a station badly when you are far away from it. It is the same in a busy café: your friend talks just as loudly, but you understand less."],
      bouwer: ["De verhouding tussen signaal en ruis zegt hoe goed een verbinding is. Een zwak signaal kun je wel versterken, maar dan versterk je de ruis mee. Daarom zet je een versterker zo vroeg mogelijk in de keten, vóór er meer ruis bij komt.", "The ratio between signal and noise says how good a connection is. You can amplify a weak signal, but then you amplify the noise along with it. That is why you put an amplifier as early as possible in the chain, before more noise gets added."],
      maker: ["De signaal-ruisverhouding meet je in decibel. Shannon bewees in 1948 dat het grootste aantal bits per seconde over een verbinding afhangt van de breedte van de band en die verhouding: C = B × log₂(1 + S/N). Meer bandbreedte of minder ruis geeft dus meer bits.", "You measure the signal-to-noise ratio in decibels. In 1948 Shannon proved that the largest number of bits per second over a connection depends on the width of the band and that ratio: C = B × log₂(1 + S/N). More bandwidth or less noise therefore gives more bits."]
    }
  ],
  proef: {
    w: "pv-app-signaal",
    kop: ["Wat verandert er?", "What changes?"],
    tekst: ["Hier zie je zes signalen. Kies bij elk wat er verandert om de boodschap te dragen: de luchtdruk, de spanning in een draad of het licht.", "Here you see six signals. For each one, choose what changes to carry the message: the air pressure, the voltage in a wire or the light."],
    opdracht: ["Zet alle zes op de goede plek.", "Put all six in the right place."]
  },
  vragen: [
    {
      q: ["Waarom draagt een lamp die de hele tijd even fel brandt geen boodschap?", "Why does a lamp that shines equally brightly all the time carry no message?"],
      opts: [
        ["Er verandert niets, en de boodschap zit juist in de verandering", "Nothing changes, and the message is in the change"],
        ["Licht kan nooit een boodschap dragen, alleen geluid kan dat", "Light can never carry a message, only sound can"],
        ["De lamp is te fel, dus je kunt er niet goed naar kijken", "The lamp is too bright, so you cannot look at it properly"],
        ["Een lamp heeft geen draad waar de boodschap door kan", "A lamp has no wire for the message to travel through"]
      ],
      a: 0,
      why: ["Pas als het licht aan en uit gaat of feller en zwakker wordt, kun je er iets uit aflezen.", "Only when the light goes on and off or gets brighter and weaker can you read something from it."]
    },
    {
      q: ["Wat doet een microfoon met een signaal?", "What does a microphone do with a signal?"],
      opts: [
        ["Hij zet trillende lucht om in een trillende spanning", "It turns vibrating air into a vibrating voltage"],
        ["Hij maakt het geluid in de kamer zelf harder", "It makes the sound in the room itself louder"],
        ["Hij bewaart het geluid zodat je het later hoort", "It stores the sound so you can hear it later"],
        ["Hij zet licht om in geluid dat je kunt horen", "It turns light into sound you can hear"]
      ],
      a: 0,
      why: ["Een microfoon is een omzetter: hetzelfde patroon, maar nu als spanning in een draad.", "A microphone is a converter: the same pattern, but now as a voltage in a wire."]
    },
    {
      q: ["Waarom zetten apparaten een signaal liefst vroeg om in getallen?", "Why do devices prefer to convert a signal into numbers early?"],
      opts: [
        ["Getallen worden bij kopiëren en versturen niet slechter", "Numbers do not get worse when copied and sent"],
        ["Getallen klinken mooier dan een golf die door een draad gaat", "Numbers sound nicer than a wave going through a wire"],
        ["Dan is er onderweg geen stroom meer nodig", "Then no more electricity is needed on the way"],
        ["Getallen gaan sneller dan licht door een kabel", "Numbers travel faster than light through a cable"]
      ],
      a: 0,
      why: ["Elke analoge kopie voegt wat ruis toe. Een getal blijft precies hetzelfde getal.", "Every analogue copy adds some noise. A number stays exactly the same number."]
    }
  ],
  kern: [
    ["Een signaal is iets dat verandert en zo een boodschap draagt: luchtdruk, spanning of licht.", "A signal is something that changes and so carries a message: air pressure, voltage or light."],
    ["Een microfoon, luidspreker, camera en scherm zetten het ene signaal om in het andere.", "A microphone, loudspeaker, camera and screen convert one signal into another."],
    ["Een apparaat is een keten van omzetten, versturen en terug omzetten.", "A device is a chain of converting, sending and converting back."]
  ]
});
