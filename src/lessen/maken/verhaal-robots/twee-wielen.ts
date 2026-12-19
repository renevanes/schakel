import { les } from '../../les';

export default les({
  slug: "verhaal-robots-twee-wielen",
  titel: ["Twee wielen, alle kanten op", "Two wheels, every direction"],
  doel: ["Ontdek hoe een robotauto met alleen twee motoren rechtdoor rijdt, een bocht maakt en op zijn plek draait.", "Discover how a robot car with only two motors drives straight, makes a turn and spins on the spot."],
  leer: ["Een robotauto stuurt door zijn twee wielen verschillend te laten draaien. Gelijk is rechtdoor, verschillend is een bocht, tegengesteld is draaien op de plek.", "A robot car steers by turning its two wheels differently. The same is straight on, different is a turn, opposite is spinning on the spot."],
  kaarten: [
    {
      kop: ["Een motor per wiel", "One motor per wheel"],
      tekst: ["Een robotauto heeft geen stuur. Hij heeft twee wielen, elk met een eigen motortje, en vooraan een balletje dat meerolt. Het programma zegt per motor hoe hard hij draait: vooruit, stil of achteruit.", "A robot car has no steering wheel. It has two wheels, each with its own little motor, and a ball at the front that rolls along. The program tells each motor how fast it turns: forward, still or backward."],
      bouwer: ["Elke motor krijgt van het programma een snelheid, bijvoorbeeld van −100 (vol achteruit) tot 100 (vol vooruit). Een motorchip op de robot zet dat getal om in stroom voor de motor. Draai je de stroom om, dan draait de motor de andere kant op.", "Every motor gets a speed from the program, for example from −100 (full backward) to 100 (full forward). A motor chip on the robot turns that number into current for the motor. Reverse the current and the motor turns the other way."],
      maker: ["Een motorstuurchip (H-brug) kan de stroom door de motor in beide richtingen sturen. De snelheid regelt hij door de stroom heel snel aan en uit te zetten (PWM): staat hij 60% van de tijd aan, dan draait de motor ongeveer op 60% van zijn snelheid.", "A motor driver chip (H-bridge) can send current through the motor in both directions. It controls the speed by switching the current on and off very fast (PWM): if it is on 60% of the time, the motor turns at roughly 60% of its speed."]
    },
    {
      kop: ["Sturen met verschil", "Steering with difference"],
      tekst: ["Draaien beide wielen even hard vooruit, dan rijdt de auto rechtdoor. Draait het rechterwiel harder, dan buigt hij naar links. Draait het ene wiel vooruit en het andere achteruit, dan draait hij op zijn plek rond, als een tol.", "If both wheels turn forward equally fast, the car drives straight on. If the right wheel turns faster, it bends to the left. If one wheel turns forward and the other backward, it spins on the spot, like a top."],
      bouwer: ["Dit heet differentiële besturing. Het wiel aan de buitenkant van de bocht moet een langere weg afleggen, dus het moet harder draaien. Hoe groter het verschil, hoe scherper de bocht. Bij gelijke maar tegengestelde snelheden ligt het draaipunt precies tussen de wielen.", "This is called differential steering. The wheel on the outside of the turn has to cover a longer distance, so it has to turn faster. The bigger the difference, the sharper the turn. With equal but opposite speeds, the turning point lies exactly between the wheels."],
      maker: ["Bij differentiële besturing is de draaisnelheid evenredig met het verschil van de wielsnelheden gedeeld door de afstand tussen de wielen. Een bocht van 90 graden maak je door een vaste tijd te draaien; die tijd hangt af van de wielafstand, de snelheid en de ondergrond.", "With differential steering the turning speed is proportional to the difference of the wheel speeds divided by the distance between the wheels. You make a 90-degree turn by turning for a fixed time; that time depends on the wheel distance, the speed and the surface."]
    },
    {
      kop: ["Waarom hij niet precies rechtdoor rijdt", "Why it does not drive exactly straight"],
      tekst: ["Twee motoren zijn nooit precies gelijk, en een wiel slipt weleens. Daarom rijdt een robot die je rechtdoor stuurt toch een beetje scheef. Daarom heeft een goede robot sensoren: hij kijkt waar hij is en stuurt bij.", "Two motors are never exactly the same, and a wheel sometimes slips. That is why a robot that you send straight on still drives a little crooked. That is why a good robot has sensors: it looks where it is and steers back."],
      bouwer: ["Kleine verschillen tussen motoren, wielen en ondergrond tellen op. Na een paar meter zit een robot die alleen op tijd stuurt al flink naast zijn doel. Met een lijnsensor of een afstandsmeter kan hij merken dat hij afwijkt en zijn snelheden aanpassen.", "Small differences between motors, wheels and surface add up. After a few metres, a robot that only steers by time is already well off its target. With a line sensor or a distance meter it can notice that it drifts and adjust its speeds."],
      maker: ["Sturen op tijd zonder meten heet open regeling; de fout groeit met de afstand. Met terugkoppeling (gesloten regeling) meet de robot de afwijking en stuurt hij in verhouding tot die fout bij. Zo volgt hij een lijn ondanks verschillen tussen de motoren.", "Steering by time without measuring is called open-loop control; the error grows with the distance. With feedback (closed-loop control) the robot measures the deviation and corrects in proportion to that error. That is how it follows a line despite differences between the motors."]
    },
    {
      kop: ["Een voorbeeld: een vierkant rijden", "An example: driving a square"],
      tekst: ["Wil je dat de robot een vierkant rijdt, dan schrijf je: rij 1 seconde rechtdoor, draai op je plek tot je een kwart rond bent, en dat vier keer. In het echt is het vierkant nooit helemaal dicht. Elke bocht is een beetje te ver of niet ver genoeg, en die kleine foutjes tellen op.", "If you want the robot to drive a square, you write: drive straight on for 1 second, turn on the spot until you are a quarter round, and do that four times. In real life the square never quite closes. Every turn is a little too far or not far enough, and those small errors add up."],
      bouwer: ["Een kwartslag is 90 graden. Hoe lang de robot daarvoor moet draaien, zoek je uit door te proberen en te meten: dat heet afstellen. Op een andere vloer klopt het weer niet, want de wielen slippen op tapijt anders dan op tegels.", "A quarter turn is 90 degrees. How long the robot has to turn for that, you find out by trying and measuring: that is called calibrating. On another floor it is off again, because the wheels slip differently on carpet than on tiles."],
      maker: ["Met tellers op de wielen meet je de draai in plaats van de tijd. Bij op de plek draaien legt elk wiel een kwart af van een cirkel met de wielafstand als middellijn: π × wielafstand ÷ 4. Bij 12 centimeter wielafstand is dat ongeveer 9,4 centimeter per wiel.", "With counters on the wheels you measure the turn instead of the time. When turning on the spot, each wheel travels a quarter of a circle whose diameter is the distance between the wheels: π × wheel distance ÷ 4. With 12 centimetres between the wheels that is about 9.4 centimetres per wheel."]
    },
    {
      kop: ["Rustig optrekken", "Pulling away gently"],
      tekst: ["Zet je beide motoren in één keer op volle kracht, dan schieten de wielen even door en draait de robot een beetje scheef weg. Een goede robot trekt rustig op en remt rustig af. Dat is ook beter voor de batterij en voor wat hij vervoert.", "Put both motors on full power at once and the wheels spin for a moment and the robot veers off a little. A good robot pulls away gently and brakes gently. That is also better for the battery and for whatever it carries."],
      bouwer: ["Het programma laat de snelheid in kleine stapjes oplopen, bijvoorbeeld elke tiende seconde 10 procent erbij. Zo krijgt een wiel geen kans om door te slippen, en blijven beide wielen even snel als elkaar.", "The program raises the speed in small steps, for example 10 per cent more every tenth of a second. That way a wheel gets no chance to spin, and both wheels stay just as fast as each other."],
      maker: ["Een motor trekt bij het starten veel meer stroom dan tijdens het draaien, omdat hij dan nog geen tegenspanning opwekt. Rustig optrekken beperkt die piek. Zo zakt de spanning van de batterij niet in, en start de microcontroller niet per ongeluk opnieuw op.", "A motor draws much more current when starting than while running, because it is not yet producing a back voltage. Pulling away gently limits that peak. That way the battery voltage does not dip, and the microcontroller does not restart by accident."]
    }
  ],
  proef: {
    w: "pv-wielen",
    kop: ["Speel met twee wielen", "Play with two wheels"],
    tekst: ["Kies voor elk wiel vooruit, stil of achteruit. Je ziet wat de robotauto dan doet.", "Choose forward, still or backward for each wheel. You see what the robot car does then."],
    opdracht: ["Laat de auto rechtdoor rijden, een bocht maken, op zijn plek draaien en achteruit rijden.", "Make the car drive straight on, make a turn, spin on the spot and drive backward."]
  },
  vragen: [
    {
      q: ["Het rechterwiel draait harder dan het linker. Welke kant gaat de auto op?", "The right wheel turns faster than the left one. Which way does the car go?"],
      opts: [
        ["Naar links", "To the left"],
        ["Naar rechts", "To the right"],
        ["Rechtdoor", "Straight on"],
        ["Achteruit", "Backward"]
      ],
      a: 0,
      why: ["Het snelle wiel duwt zijn kant naar voren, dus de auto buigt naar de langzame kant: links.", "The fast wheel pushes its side forward, so the car bends towards the slow side: left."]
    },
    {
      q: ["Hoe draait een robotauto op zijn plek rond?", "How does a robot car spin on the spot?"],
      opts: [
        ["Het ene wiel vooruit en het andere achteruit", "One wheel forward and the other backward"],
        ["Beide wielen even hard vooruit, maar heel langzaam", "Both wheels forward equally fast, but very slowly"],
        ["Beide wielen stil, terwijl het balletje draait", "Both wheels still, while the ball spins"],
        ["Met het balletje vooraan als een stuur", "With the ball at the front as a steering wheel"]
      ],
      a: 0,
      why: ["Tegengestelde wielen duwen de twee kanten de andere kant op. Het draaipunt ligt dan tussen de wielen.", "Opposite wheels push the two sides in opposite directions. The turning point then lies between the wheels."]
    },
    {
      q: ["Waarom rijdt een robot die alleen op tijd stuurt na een tijdje scheef?", "Why does a robot that only steers by time drive crooked after a while?"],
      opts: [
        ["Kleine verschillen tussen de motoren en wielen tellen op", "Small differences between the motors and wheels add up"],
        ["De batterij wordt zwaarder aan één kant van de auto", "The battery gets heavier on one side of the car"],
        ["Het programma vergeet na een tijdje de opdracht", "The program forgets the instruction after a while"],
        ["Robots kunnen alleen bochten rijden, nooit echt rechtdoor", "Robots can only drive turns, never really straight"]
      ],
      a: 0,
      why: ["Geen twee motoren zijn gelijk. Zonder meten merkt de robot zijn afwijking niet.", "No two motors are the same. Without measuring, the robot does not notice its drift."]
    }
  ],
  kern: [
    ["Een robotauto heeft twee wielen met elk een eigen motor.", "A robot car has two wheels, each with its own motor."],
    ["Gelijk draaien is rechtdoor, verschillend is een bocht, tegengesteld is draaien op de plek.", "Turning equally is straight ahead, differently is a curve, opposite is turning on the spot."],
    ["Twee motoren zijn nooit precies gelijk, dus hij rijdt altijd een beetje scheef.", "Two motors are never exactly equal, so it always drives a little crooked."]
  ]
});
