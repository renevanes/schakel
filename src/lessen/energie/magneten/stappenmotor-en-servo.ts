import { les } from '../../les';

export default les({
  slug: "app-stappenmotor-en-servo",
  titel: ["Stappenmotor en servo", "Stepper motor and servo"],
  doel: ["Ontdek motoren die niet zomaar draaien, maar precies naar een stand gaan.", "Discover motors that do not just turn, but go exactly to a position."],
  leer: ["Een gewone motor draait zolang er stroom is. Een stappenmotor zet bij elk pulsje één klein stapje, zodat je precies weet waar hij staat. Een servo meet zelf zijn stand en draait tot die klopt met wat je vraagt.", "An ordinary motor turns as long as there is current. A stepper motor takes one small step with every pulse, so you know exactly where it is. A servo measures its own position and turns until it matches what you ask."],
  kaarten: [
    {
      kop: ["Stap voor stap", "Step by step"],
      tekst: ["Een stappenmotor heeft een rij spoelen in een kring. Zet je ze één voor één aan, dan springt de magneet in het midden steeds een stukje verder, naar de spoel die aanstaat. Elk pulsje is één stap.", "A stepper motor has a row of coils in a ring. Switch them on one by one, and the magnet in the middle jumps a bit further each time, to the coil that is on. Every pulse is one step."],
      bouwer: ["Een veelgebruikte stappenmotor zet 200 stappen per rondje: 1,8 graad per stap. Tel de pulsjes, en je weet precies hoe ver hij gedraaid is, zonder het te meten.", "A common stepper motor takes 200 steps per turn: 1.8 degrees per step. Count the pulses, and you know exactly how far it has turned, without measuring."],
      maker: ["Een chip kan ook twee spoelen half tegelijk aanzetten, zodat de magneet tussen twee stappen in blijft staan. Zo haal je duizenden kleine stapjes per rondje.", "A chip can also switch two coils half on at the same time, so the magnet stays between two steps. That way you get thousands of tiny steps per turn."]
    },
    {
      kop: ["Waar ze zitten", "Where they are"],
      tekst: ["Stappenmotoren zitten waar iets precies moet bewegen: in een 3D-printer, een printer die papier doorvoert, een camera die scherpstelt, of een slot dat een bepaald stukje moet draaien.", "Stepper motors are where something has to move precisely: in a 3D printer, a printer feeding paper, a camera focusing, or a lock that has to turn a certain amount."],
      bouwer: ["Een 3D-printer heeft er drie of vier: voor links-rechts, voor-achter, op-neer en het duwen van het plastic draad. De chip telt elke stap.", "A 3D printer has three or four: for left-right, front-back, up-down and pushing the plastic filament. The chip counts every step."],
      maker: ["Als een stappenmotor te veel moet duwen, slaat hij stappen over. De chip merkt dat niet, en de print verschuift. Daarom laten printers bij het starten elke as eerst tegen een schakelaartje lopen.", "If a stepper motor has to push too hard, it skips steps. The chip does not notice, and the print shifts. That is why printers first run every axis against a little switch at the start."]
    },
    {
      kop: ["De servo", "The servo"],
      tekst: ["Een servo is een klein motortje met tandwieltjes en een meter erin die weet hoe het asje staat. Je vertelt hem welke stand je wilt, en hij draait tot de meter dat zegt. Duw je ertegen, dan duwt hij terug.", "A servo is a small motor with gears and a meter inside that knows what position the shaft is in. You tell it which position you want, and it turns until the meter says so. Push against it, and it pushes back."],
      bouwer: ["De meter is een draaiknop die aan het asje vastzit. Een chip vergelijkt de stand met wat je vraagt: te ver links, dan draait de motor rechtsom, en andersom. Dat heet terugkoppeling.", "The meter is a turning knob fixed to the shaft. A chip compares the position with what you ask: too far left, and the motor turns clockwise, and the other way round. That is called feedback."],
      maker: ["Je vraagt een stand met een pulsje dat 50 keer per seconde komt: 1 milliseconde lang is helemaal links, 2 milliseconde helemaal rechts, 1,5 in het midden.", "You ask for a position with a pulse that comes 50 times per second: 1 millisecond long is fully left, 2 milliseconds fully right, 1.5 in the middle."]
    },
    {
      kop: ["Meten en bijsturen", "Measuring and correcting"],
      tekst: ["Een servo werkt zoals jij een glas pakt: je kijkt waar je hand is, en stuurt bij tot hij er is. Hoe verder weg, hoe harder hij draait; vlak bij het doel gaat hij rustig.", "A servo works the way you pick up a glass: you look where your hand is, and correct until it is there. The further away, the harder it turns; close to the target it goes gently."],
      bouwer: ["Draait hij te hard, dan schiet hij voorbij en moet hij terug; te zacht, dan komt hij nooit helemaal aan. Een goede servo is daar precies op afgesteld.", "If it turns too hard, it overshoots and has to come back; too gently, and it never quite arrives. A good servo is tuned exactly for that."],
      maker: ["Dezelfde manier van bijsturen zit in een thermostaat, de cruise control van een auto en een drone die stil in de lucht hangt.", "The same way of correcting is in a thermostat, the cruise control of a car and a drone hovering still in the air."]
    },
    {
      kop: ["Robots en machines", "Robots and machines"],
      tekst: ["Een robotarm heeft in elk gewricht een motor met een meter: een grote servo. Zo weet de robot steeds hoe zijn arm staat, en kan hij een beweging duizenden keren precies herhalen.", "A robot arm has a motor with a meter in every joint: a big servo. That way the robot always knows what position its arm is in, and can repeat a movement precisely thousands of times."],
      bouwer: ["In fabrieken meten de meters vaak met licht: een schijfje met streepjes op de as, en een lampje met een sensor die de streepjes telt.", "In factories the meters often measure with light: a disc with stripes on the shaft, and a lamp with a sensor that counts the stripes."],
      maker: ["Zo’n streepjesschijf heet een encoder. Een goede encoder telt tienduizenden streepjes per rondje, zodat de chip de stand tot op een honderdste graad kent.", "Such a striped disc is called an encoder. A good encoder counts tens of thousands of stripes per turn, so the chip knows the position to a hundredth of a degree."]
    }
  ],
  proef: {
    w: "stappen",
    kop: ["Tel de stappen", "Count the steps"],
    tekst: ["De stappenmotor zet 200 stappen per rondje. Kies hoeveel pulsjes de chip moet sturen.", "The stepper motor takes 200 steps per turn. Choose how many pulses the chip has to send."],
    opdracht: ["Draai alle drie de hoeken goed.", "Turn all three angles correctly."]
  },
  vragen: [
    {
      q: ["Hoe weet je bij een stappenmotor hoe ver hij gedraaid is?", "How do you know how far a stepper motor has turned?"],
      opts: [
        ["Je telt de pulsjes: elk pulsje is één stap", "You count the pulses: every pulse is one step"],
        ["Je kijkt naar de kleur van het lampje op de motor", "You look at the colour of the light on the motor"],
        ["Je meet hoe warm hij is: verder draaien maakt warmer", "You measure how warm it is: turning further makes it warmer"],
        ["Dat weet je niet, tenzij je er een meter op zet", "You do not know, unless you fit a meter to it"]
      ],
      a: 0,
      why: ["200 stappen per rondje, dus 1,8 graad per stap.", "200 steps per turn, so 1.8 degrees per step."]
    },
    {
      q: ["Wat zit er in een servo dat een gewone motor niet heeft?", "What does a servo have that an ordinary motor does not?"],
      opts: [
        ["Een meter die de stand van het asje kent", "A meter that knows the position of the shaft"],
        ["Een batterij die hem laat werken zonder snoer", "A battery that lets it work without a cord"],
        ["Een lampje dat laat zien hoe ver hij is", "A light that shows how far it has turned"],
        ["Een tweede motor die de eerste afremt", "A second motor that brakes the first one"]
      ],
      a: 0,
      why: ["Hij draait tot de meter de gevraagde stand aangeeft.", "It turns until the meter shows the requested position."]
    },
    {
      q: ["Wat gebeurt er als een stappenmotor te veel moet duwen?", "What happens when a stepper motor has to push too hard?"],
      opts: [
        ["Hij slaat stappen over zonder dat de chip het merkt", "It skips steps without the chip noticing"],
        ["Hij draait sneller om de extra kracht te leveren", "It turns faster to deliver the extra force"],
        ["De chip ziet het en stuurt meteen extra pulsjes", "The chip sees it and sends extra pulses at once"],
        ["Hij zet grotere stappen, zodat hij toch bijblijft", "It takes bigger steps, so it still keeps up"]
      ],
      a: 0,
      why: ["Daarom zoeken printers eerst hun beginstand op.", "That is why printers first look for their starting position."]
    }
  ],
  kern: [
    ["Een stappenmotor zet bij elk pulsje één stap.", "A stepper motor takes one step with every pulse."],
    ["Een servo meet zijn stand en draait tot die klopt.", "A servo measures its position and turns until it matches."],
    ["Meten en bijsturen heet terugkoppeling.", "Measuring and correcting is called feedback."]
  ]
});
