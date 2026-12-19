import { les } from '../../les';

export default les({
  slug: "app-luidspreker-en-microfoon",
  titel: ["Luidspreker en microfoon", "Loudspeaker and microphone"],
  doel: ["Ontdek hoe een luidspreker stroom omzet in geluid, en waarom een microfoon eigenlijk een luidspreker andersom is.", "Discover how a loudspeaker turns current into sound, and why a microphone is really a loudspeaker in reverse."],
  leer: ["Stroom door een spoel maakt een magneet. In een luidspreker duwt en trekt die tegen een vaste magneet, zodat de trechter de golf volgt. Een microfoon doet het omgekeerde: beweging maakt stroom.", "Current through a coil makes a magnet. In a loudspeaker it pushes and pulls against a fixed magnet, so the cone follows the wave. A microphone does the reverse: movement makes current."],
  kaarten: [
    {
      kop: ["Stroom maakt een magneet", "Current makes a magnet"],
      tekst: ["Wikkel een draad om een spijker en stuur er stroom door: de spijker wordt een magneet. Zet de stroom uit, en hij is weer gewoon. Stuur je de stroom de andere kant op, dan worden noord en zuid omgedraaid. Op dat idee werkt elke luidspreker.", "Wrap a wire around a nail and send current through it: the nail becomes a magnet. Switch the current off, and it is ordinary again. Send the current the other way, and north and south swap. Every loudspeaker works on that idea."],
      bouwer: ["Een opgerolde draad heet een spoel. Stroom door een spoel maakt een magnetisch veld; hoe meer stroom en hoe meer windingen, hoe sterker. Draai je de richting van de stroom om, dan draait het veld mee om.", "A coiled wire is called a coil. Current through a coil makes a magnetic field; the more current and the more turns, the stronger. Reverse the direction of the current and the field reverses too."],
      maker: ["Het veld in een lange spoel is evenredig met het aantal windingen per meter keer de stroom. Met een ijzeren kern wordt het honderden keren sterker, omdat het ijzer zelf mee magnetisch wordt.", "The field in a long coil is proportional to the number of turns per metre times the current. With an iron core it becomes hundreds of times stronger, because the iron itself becomes magnetic too."]
    },
    {
      kop: ["Duwen en trekken", "Pushing and pulling"],
      tekst: ["In een luidspreker zit een sterke vaste magneet. Vlak daarbij hangt een spoeltje, vast aan een trechter van papier of plastic. Stroom de ene kant op duwt het spoeltje naar voren, de andere kant op trekt het terug. Zo beweegt de trechter precies mee met de stroom.", "A loudspeaker contains a strong fixed magnet. Right next to it hangs a small coil, attached to a cone of paper or plastic. Current one way pushes the coil forward, the other way pulls it back. That way the cone moves exactly along with the current."],
      bouwer: ["Een muzieksignaal is een wisselspanning: ze gaat steeds plus en min. Daardoor beweegt het spoeltje heen en weer in het veld van de vaste magneet, en duwt de trechter de lucht in hetzelfde patroon.", "A music signal is an alternating voltage: it keeps going plus and minus. That makes the coil move back and forth in the field of the fixed magnet, and the cone pushes the air in the same pattern."],
      maker: ["De kracht op het spoeltje is veldsterkte maal stroom maal de lengte van de draad in het veld. Een veertje houdt de trechter in het midden. Een grote trechter verplaatst veel lucht voor lage tonen, een kleine is licht genoeg voor de snelle trillingen van hoge tonen.", "The force on the coil is field strength times current times the length of wire in the field. A spring keeps the cone in the middle. A large cone moves a lot of air for low tones, a small one is light enough for the fast vibrations of high tones."]
    },
    {
      kop: ["Een luidspreker andersom", "A loudspeaker in reverse"],
      tekst: ["Een microfoon is een luidspreker die andersom werkt. Geluid duwt een dun vliesje heen en weer. Daaraan zit een spoeltje bij een magneet, en door die beweging ontstaat er een klein stroompje. Dat stroompje heeft dezelfde vorm als de geluidsgolf.", "A microphone is a loudspeaker working in reverse. Sound pushes a thin membrane back and forth. Attached to it is a small coil next to a magnet, and that movement creates a tiny current. That current has the same shape as the sound wave."],
      bouwer: ["Een draad die beweegt in een magnetisch veld wekt een spanning op; dat heet inductie. Zo maakt een microfoon met een spoeltje een spanning van een paar duizendste volt. Je kunt een luidspreker zelfs echt als microfoon gebruiken.", "A wire moving in a magnetic field generates a voltage; that is called induction. That is how a microphone with a coil makes a voltage of a few thousandths of a volt. You can even really use a loudspeaker as a microphone."],
      maker: ["De opgewekte spanning is evenredig met de snelheid van het vliesje. Een fietsdynamo en een elektriciteitscentrale werken op hetzelfde idee: beweging in een magnetisch veld wordt spanning, alleen veel groter.", "The generated voltage is proportional to the speed of the membrane. A bicycle dynamo and a power station work on the same idea: movement in a magnetic field becomes voltage, only much bigger."]
    },
    {
      kop: ["Microfoons zonder spoel", "Microphones without a coil"],
      tekst: ["De microfoon in je telefoon is piepklein en heeft geen spoel. Hij heeft twee plaatjes vlak bij elkaar. Duwt het geluid het ene plaatje dichterbij, dan verandert hoeveel lading ertussen past, en dat geeft een stroompje.", "The microphone in your phone is tiny and has no coil. It has two little plates very close together. When the sound pushes one plate closer, the amount of charge that fits between them changes, and that gives a small current."],
      bouwer: ["Dat is een condensatormicrofoon: het vliesje en een vaste plaat vormen samen een condensator, een emmertje voor lading. Hoe kleiner de afstand, hoe meer lading erin past. In telefoons zit er een op een chip, kleiner dan een rijstkorrel.", "That is a condenser microphone: the membrane and a fixed plate together form a capacitor, a bucket for charge. The smaller the distance, the more charge fits in. Phones have one on a chip, smaller than a grain of rice."],
      maker: ["Bij een vaste lading geeft een kleinere capaciteit een hogere spanning: spanning = lading ÷ capaciteit. De chipmicrofoon in een telefoon heeft vaak zijn eigen omzetter naar getallen aan boord, zodat er alleen bits over de printplaat gaan.", "With a fixed charge a smaller capacitance gives a higher voltage: voltage = charge ÷ capacitance. The chip microphone in a phone often has its own converter to numbers on board, so only bits travel over the circuit board."]
    },
    {
      kop: ["Rondzingen", "Feedback howl"],
      tekst: ["Houd je een microfoon voor de luidspreker waar hij op aangesloten is, dan hoor je een harde piep. Het geluid uit de luidspreker gaat de microfoon weer in, wordt versterkt, komt nog harder uit de luidspreker, en zo rond en rond. Dat heet rondzingen.", "Hold a microphone in front of the loudspeaker it is connected to, and you hear a loud squeal. The sound from the loudspeaker goes back into the microphone, is amplified, comes out of the loudspeaker even louder, and round and round. That is called feedback howl."],
      bouwer: ["Rondzingen is terugkoppeling: de uitgang komt weer binnen bij de ingang. Wordt een toon bij elke ronde sterker, dan groeit hij tot de versterker niet harder kan. Een zanger houdt de microfoon daarom achter de luidsprekers.", "Howling is feedback: the output comes back in at the input. If a tone gets stronger every round, it grows until the amplifier cannot go any louder. That is why a singer keeps the microphone behind the loudspeakers."],
      maker: ["Zolang de versterking van de hele kring onder 1 blijft, dooft elk geluidje uit. Geluidstechnici halen de toon die het eerst rondzingt met een smal filter weg. Een telefoon die handsfree belt, trekt zijn eigen geluid van wat de microfoon hoort af.", "As long as the gain of the whole loop stays below 1, every little sound dies out. Sound engineers remove the tone that howls first with a narrow filter. A phone on hands-free subtracts its own sound from what the microphone hears."]
    }
  ],
  proef: {
    w: "spreekspoel",
    kop: ["Laat de trechter de golf volgen", "Make the cone follow the wave"],
    tekst: ["Stuur stroom door het spoeltje, de ene of de andere kant op. Kijk hoe de trechter beweegt en de lucht aanduwt.", "Send current through the coil, one way or the other. Watch how the cone moves and pushes the air."],
    opdracht: ["Laat de trechter vier keer heen en weer gaan.", "Make the cone go back and forth four times."]
  },
  vragen: [
    {
      q: ["Waarom beweegt de trechter van een luidspreker heen en weer?", "Why does the cone of a loudspeaker move back and forth?"],
      opts: [
        ["De stroom in het spoeltje wisselt steeds, dus het duwt en trekt tegen de magneet", "The current keeps changing direction, so the coil pushes and pulls on the magnet"],
        ["De magneet draait rond en trekt de trechter bij elke draai even mee", "The magnet spins round and pulls the cone along with every turn"],
        ["De lucht in de kast wordt warm, zet uit en duwt de trechter steeds naar buiten", "The air in the box warms up, expands and keeps pushing the cone outwards"],
        ["Er zit een motortje in dat de trechter op de maat heen en weer schuift", "There is a little motor inside that slides the cone back and forth to the beat"]
      ],
      a: 0,
      why: ["Een muzieksignaal gaat plus en min. Plus duwt, min trekt.", "A music signal goes plus and minus. Plus pushes, minus pulls."]
    },
    {
      q: ["Hoe maakt een microfoon met een spoeltje stroom?", "How does a microphone with a coil make current?"],
      opts: [
        ["Het geluid schudt het spoeltje bij een magneet, en die beweging maakt spanning", "The sound shakes the coil near a magnet, and that movement makes voltage"],
        ["Er zit een batterijtje in dat harder gaat werken als het geluid harder is", "It has a small battery that works harder when the sound gets louder"],
        ["Het geluid maakt het spoeltje warm, en die warmte wordt omgezet in stroom", "The sound warms up the coil, and that heat is turned into current"],
        ["De magneet geeft zelf stroom, en het geluid zet die stroom aan en uit", "The magnet gives off current itself, and the sound switches it on and off"]
      ],
      a: 0,
      why: ["Dat heet inductie. Een fietsdynamo werkt net zo.", "That is called induction. A bicycle dynamo works the same way."]
    },
    {
      q: ["Je houdt een microfoon voor de luidspreker en hoort een harde piep. Wat gebeurt er?", "You hold a microphone in front of the loudspeaker and hear a loud squeal. What is happening?"],
      opts: [
        ["Het geluid gaat rond en rond en wordt elke ronde sterker", "The sound goes round and round and gets stronger every round"],
        ["De microfoon krijgt te veel geluid en gaat daardoor stuk", "The microphone gets too much sound and breaks because of it"],
        ["De batterij is bijna leeg, en een lege batterij laat alles piepen", "The battery is almost empty, and a flat battery makes everything beep"],
        ["De luidspreker staat te zacht en gaat daardoor hoog piepen", "The loudspeaker is set too quiet and so starts to squeal"]
      ],
      a: 0,
      why: ["Dat is rondzingen: de uitgang komt weer bij de ingang binnen.", "That is feedback howl: the output comes back in at the input."]
    }
  ],
  kern: [
    ["Stroom door een spoel maakt een magneet die van richting wisselt met de stroom.", "Current through a coil makes a magnet that changes direction with the current."],
    ["In een luidspreker duwt en trekt het spoeltje de trechter, zodat de lucht de stroom volgt.", "In a loudspeaker the coil pushes and pulls the cone, so the air follows the current."],
    ["Een microfoon werkt andersom: beweging in een magnetisch veld wordt spanning.", "A microphone works the other way round: movement in a magnetic field becomes voltage."]
  ]
});
