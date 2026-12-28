import { les } from '../../les.ts';

export default les({
  slug: "app-stappenmotor-en-servo",
  titel: ["Stappenmotor en servo", "Stepper motor and servo"],
  doel: ["Ontdek motoren die niet zomaar draaien, maar precies naar een stand gaan.", "Discover motors that do not just turn, but go exactly to a position."],
  leer: ["Een gewone motor draait zolang er stroom is. Een stappenmotor zet bij elk pulsje één klein stapje, zodat je precies weet waar hij staat. Een servo meet zelf zijn stand en draait tot die klopt met wat je vraagt.", "An ordinary motor turns as long as there is current. A stepper motor takes one small step with every pulse, so you know exactly where it is. A servo measures its own position and turns until it matches what you ask."],
  kaarten: [
    {
      kop: ["Stap voor stap", "Step by step"],
      tekst: ["Een stappenmotor heeft een rij spoelen in een kring. Zet je ze één voor één aan, dan springt de magneet in het midden steeds een stukje verder, naar de spoel die aanstaat. Elk pulsje is één stap. Je kunt het zien als een ronde trap: je kunt op tree 5 staan of op tree 6, maar niet ertussen. Zolang de chip meetelt, weet hij zonder te kijken op welke tree de motor staat.", "A stepper motor has a row of coils in a ring. Switch them on one by one, and the magnet in the middle jumps a bit further each time, to the coil that is on. Every pulse is one step. You can see it as a spiral staircase: you can stand on step 5 or on step 6, but not in between. As long as the chip keeps count, it knows without looking which step the motor is on."],
      bouwer: ["Een veelgebruikte stappenmotor zet 200 stappen per rondje: 1,8 graad per stap. Tel de pulsjes, en je weet precies hoe ver hij gedraaid is, zonder het te meten.", "A common stepper motor takes 200 steps per turn: 1.8 degrees per step. Count the pulses, and you know exactly how far it has turned, without measuring."],
      maker: ["Een chip kan ook twee spoelen half tegelijk aanzetten, zodat de magneet tussen twee stappen in blijft staan. Zo haal je duizenden kleine stapjes per rondje.", "A chip can also switch two coils half on at the same time, so the magnet stays between two steps. That way you get thousands of tiny steps per turn."]
    },
    {
      kop: ["Waar ze zitten", "Where they are"],
      tekst: ["Stappenmotoren zitten waar iets precies moet bewegen: in een 3D-printer, een printer die papier doorvoert, een camera die scherpstelt, of een slot dat een bepaald stukje moet draaien. Je herkent ze aan het geluid: een kort zoemend of piepend toontje bij elke beweging. Bij een 3D-printer hoor je zo bijna een liedje, omdat de motoren steeds op een andere snelheid stappen.", "Stepper motors are where something has to move precisely: in a 3D printer, a printer feeding paper, a camera focusing, or a lock that has to turn a certain amount. You recognise them by the sound: a short humming or beeping tone with every movement. With a 3D printer you can almost hear a tune, because the motors keep stepping at different speeds."],
      bouwer: ["Een 3D-printer heeft er drie of vier: voor links-rechts, voor-achter, op-neer en het duwen van het plastic draad. De chip telt elke stap.", "A 3D printer has three or four: for left-right, front-back, up-down and pushing the plastic filament. The chip counts every step."],
      maker: ["Als een stappenmotor te veel moet duwen, slaat hij stappen over. De chip merkt dat niet, en de print verschuift. Daarom laten printers bij het starten elke as eerst tegen een schakelaartje lopen.", "If a stepper motor has to push too hard, it skips steps. The chip does not notice, and the print shifts. That is why printers first run every axis against a little switch at the start."]
    },
    {
      kop: ["De servo", "The servo"],
      tekst: ["Een servo is een klein motortje met tandwieltjes en een meter erin die weet hoe het asje staat. Je vertelt hem welke stand je wilt, en hij draait tot de meter dat zegt. Duw je ertegen, dan duwt hij terug. Je vindt ze in modelvliegtuigen, waar ze de kleppen in de vleugels bewegen, en in kleine robots. Aan de drie draadjes herken je ze: twee voor de stroom en een voor de opdracht.", "A servo is a small motor with gears and a meter inside that knows what position the shaft is in. You tell it which position you want, and it turns until the meter says so. Push against it, and it pushes back. You find them in model aircraft, where they move the flaps in the wings, and in small robots. You recognise them by the three wires: two for the power and one for the command."],
      bouwer: ["De meter is een draaiknop die aan het asje vastzit. Een chip vergelijkt de stand met wat je vraagt: te ver links, dan draait de motor rechtsom, en andersom. Dat heet terugkoppeling.", "The meter is a turning knob fixed to the shaft. A chip compares the position with what you ask: too far left, and the motor turns clockwise, and the other way round. That is called feedback."],
      maker: ["Je vraagt een stand met een pulsje dat 50 keer per seconde komt: 1 milliseconde lang is helemaal links, 2 milliseconde helemaal rechts, 1,5 in het midden.", "You ask for a position with a pulse that comes 50 times per second: 1 millisecond long is fully left, 2 milliseconds fully right, 1.5 in the middle."]
    },
    {
      kop: ["Meten en bijsturen", "Measuring and correcting"],
      tekst: ["Een servo werkt zoals jij een glas pakt: je kijkt waar je hand is, en stuurt bij tot hij er is. Hoe verder weg, hoe harder hij draait; vlak bij het doel gaat hij rustig. Doe het maar eens met je ogen dicht: dan mis je het glas, want je weet niet meer hoe ver je ernaast zit. Zonder meter heeft een motor precies hetzelfde probleem. Kleine foutjes blijven zo nooit lang staan.", "A servo works the way you pick up a glass: you look where your hand is, and correct until it is there. The further away, the harder it turns; close to the target it goes gently. Just try it with your eyes closed: you miss the glass, because you no longer know how far off you are. Without a meter a motor has exactly the same problem. That way small errors never last long."],
      bouwer: ["Draait hij te hard, dan schiet hij voorbij en moet hij terug; te zacht, dan komt hij nooit helemaal aan. Een goede servo is daar precies op afgesteld.", "If it turns too hard, it overshoots and has to come back; too gently, and it never quite arrives. A good servo is tuned exactly for that."],
      maker: ["Dezelfde manier van bijsturen zit in een thermostaat, de cruise control van een auto en een drone die stil in de lucht hangt.", "The same way of correcting is in a thermostat, the cruise control of a car and a drone hovering still in the air."]
    },
    {
      kop: ["Robots en machines", "Robots and machines"],
      tekst: ["Een robotarm heeft in elk gewricht een motor met een meter: een grote servo. Zo weet de robot steeds hoe zijn arm staat, en kan hij een beweging duizenden keren precies herhalen. Daarom kan een robot in een autofabriek de hele dag op hetzelfde plekje lassen, tot op een fractie van een millimeter. Wordt hij tegengehouden, dan merkt hij dat ook, en kan hij stoppen.", "A robot arm has a motor with a meter in every joint: a big servo. That way the robot always knows what position its arm is in, and can repeat a movement precisely thousands of times. That is why a robot in a car factory can weld in the same spot all day, to within a fraction of a millimetre. If something blocks it, it notices that too, and can stop."],
      bouwer: ["In fabrieken meten de meters vaak met licht: een schijfje met streepjes op de as, en een lampje met een sensor die de streepjes telt.", "In factories the meters often measure with light: a disc with stripes on the shaft, and a lamp with a sensor that counts the stripes."],
      maker: ["Zo’n streepjesschijf heet een encoder. Een goede encoder telt tienduizenden streepjes per rondje, zodat de chip de stand tot op een honderdste graad kent.", "Such a striped disc is called an encoder. A good encoder counts tens of thousands of stripes per turn, so the chip knows the position to a hundredth of a degree."]
    },
    {
      kop: ["Reken mee: hoe ver is één stap?", "Work it out: how far is one step?"],
      tekst: ["In een 3D-printer trekt de motor aan een getande riem. Eén rondje van de motor schuift de printkop 40 millimeter op. Dat rondje bestaat uit 200 stappen. Elke stap is dus 40 gedeeld door 200: 0,2 millimeter. Moet de kop 10 millimeter opschuiven, dan stuurt de chip 50 pulsjes. Zo werd een grote beweging een rijtje kleine, en dat rijtje kan een chip gewoon tellen.", "In a 3D printer the motor pulls a toothed belt. One turn of the motor moves the print head 40 millimetres. That turn is 200 steps. So every step is 40 divided by 200: 0.2 millimetres. If the head has to move 10 millimetres, the chip sends 50 pulses. In this way a big movement became a row of small ones, and a chip can simply count that row."],
      bouwer: ["Het tandwiel op de motor heeft 20 tanden, en de tanden van de riem liggen 2 millimeter uit elkaar: samen 40 millimeter per rondje. Met halve stappen wordt elke stap 0,1 millimeter, en heb je 400 pulsjes per rondje nodig.", "The gear on the motor has 20 teeth, and the teeth of the belt are 2 millimetres apart: 40 millimetres per turn in total. With half steps every step becomes 0.1 millimetres, and you need 400 pulses per turn."],
      maker: ["Printers delen elke stap vaak in 16 kleine tussenstapjes: 3200 per rondje, dus 80 per millimeter. Dat getal is een instelling van de printer. Staat het verkeerd, dan wordt een kubus van 20 millimeter net te groot of te klein.", "Printers often split every step into 16 tiny in-between steps: 3200 per turn, so 80 per millimetre. That number is a printer setting. If it is wrong, a 20 millimetre cube comes out slightly too big or too small."]
    },
    {
      kop: ["Stilstaan kost ook stroom", "Standing still costs current too"],
      tekst: ["Een stappenmotor houdt zijn stand vast doordat er stroom door een spoel blijft lopen, ook als hij stilstaat. Daardoor wordt hij warm, terwijl er niets beweegt. Een servo gebruikt bijna niets zolang niemand tegen zijn asje duwt. Pas als je duwt, gaat zijn motor tegenwerken. Dat is ook logisch: wie een deur dicht moet houden, werkt alleen als er iemand tegenaan duwt.", "A stepper motor holds its position because current keeps flowing through a coil, even when it stands still. That makes it warm while nothing moves. A servo uses almost nothing as long as nobody pushes against its shaft. Only when you push does its motor push back. That makes sense: if you have to hold a door shut, you only work when someone pushes against it."],
      bouwer: ["Hoe hard je aan een stilstaande stappenmotor kunt draaien voordat hij een stap overslaat, staat op het gegevensblad van de motor. De chip verlaagt de stroom vaak als de motor even stilstaat. Dat spaart warmte, maar dan houdt hij ook minder stevig vast.", "How hard you can turn a stepper motor standing still before it skips a step is on the data sheet of the motor. The chip often lowers the current when the motor rests for a moment. That saves heat, but then it also holds less firmly."],
      maker: ["Een spoel met 1,5 ampère en 2 ohm maakt stilstaand 1,5 × 1,5 × 2 = 4,5 watt warmte. Met twee spoelen aan is dat 9 watt, de hele dag door. Daarom heeft de chip die de motor aanstuurt vaak een koelplaatje, en mag de motor zelf tot zo’n 80 graden heet worden.", "A coil at 1.5 amps and 2 ohms makes 1.5 × 1.5 × 2 = 4.5 watts of heat while standing still. With two coils on that is 9 watts, all day long. That is why the driver chip often has a heat sink, and the motor itself may get up to about 80 degrees."]
    },
    {
      kop: ["Welke kies je?", "Which one do you choose?"],
      tekst: ["Moet iets vaak naar een precieze plek, en is het niet zwaar, dan is een stappenmotor goedkoop en eenvoudig. Een klein servootje past in een model of een speelgoedrobot. Moet het snel én sterk, zoals in een robotarm, dan kies je een motor met een eigen meter erop. Bedenk dus eerst wat er moet bewegen, hoe zwaar het is en hoe precies het moet. Dan volgt de motor bijna vanzelf.", "If something often has to go to a precise spot, and it is not heavy, a stepper motor is cheap and simple. A small servo fits in a model or a toy robot. If it has to be fast and strong, like in a robot arm, you choose a motor with its own meter on it. So first think about what has to move, how heavy it is and how precise it must be. Then the motor almost chooses itself."],
      bouwer: ["Een stappenmotor verliest kracht als hij sneller draait. Een hobbyservo draait meestal maar een halve slag, 180 graden. Een motor met een eigen meter is snel en precies tegelijk, maar duurder, en hij heeft een slimmere regelaar nodig.", "A stepper motor loses force as it turns faster. A hobby servo usually turns only half a turn, 180 degrees. A motor with its own meter is fast and precise at once, but costs more, and it needs a smarter controller."],
      maker: ["Machines in fabrieken gebruiken vaak een sterke motor met een encoder en een regelaar die duizenden keren per seconde bijstuurt. Er zijn ook stappenmotoren met een encoder: die merken een overgeslagen stap wel op en halen hem in.", "Factory machines often use a strong motor with an encoder and a controller that corrects thousands of times per second. There are also stepper motors with an encoder: they do notice a skipped step and catch up."]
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
