import { les } from '../../les.ts';

export default les({
  slug: "app-kracht-uit-lucht-en-olie",
  titel: ["Kracht uit lucht en olie", "Force from air and oil"],
  doel: ["Ontdek hoe samengeperste lucht een doos wegduwt en olie duizend kilo optilt, en reken de kracht uit.", "Discover how compressed air pushes a box away and oil lifts a thousand kilos, and work out the force."],
  leer: ["Duw je lucht of olie in een buis met een schuivende stop erin, dan krijg je kracht. Hoeveel reken je uit: druk keer oppervlak. Lucht is snel, schoon en veert mee. Olie laat zich bijna niet samendrukken en kan veel meer kracht geven.", "Push air or oil into a tube with a sliding stop in it, and you get force. You work out how much: pressure times area. Air is fast, clean and springy. Oil can hardly be squeezed together and can give much more force."],
  kaarten: [
    {
      kop: ["Lucht die duwt", "Air that pushes"],
      tekst: ["In veel fabrieken hoor je steeds een kort gesis. Dat is samengeperste lucht (perslucht) die zijn werk heeft gedaan. Een pomp drukt lucht samen en slaat die op in een vat. Vandaar loopt een leiding naar een cilinder: een gladde buis met een zuiger erin, een stop die heen en weer kan. Laat je er links lucht in, dan schiet de zuiger naar rechts, en de stang eraan duwt een doos van de band. Lucht rechts erin, en hij komt terug. Simpel, snel en bijna niet stuk te krijgen.", "In many factories you keep hearing a short hiss. That is compressed air that has done its job. A pump squeezes air together and stores it in a tank. From there a pipe runs to a cylinder: a smooth tube with a piston in it, a stop that can move to and fro. Let air in on the left and the piston shoots to the right, and the rod attached to it pushes a box off the belt. Air in on the right, and it comes back. Simple, fast and almost impossible to break."],
      bouwer: ["De pomp heet een compressor en het vak heet pneumatiek. In de meeste fabrieken staat er ongeveer 6 bar op de leiding: 6 keer de druk van de buitenlucht erbovenop. Een autoband zit op ruim 2 bar.", "The pump is called a compressor and the field is called pneumatics. In most factories there is about 6 bar on the pipe: 6 times the pressure of the outside air on top. A car tyre is at just over 2 bar."],
      maker: ["Lucht is samendrukbaar, en dat merk je: halverwege stilhouden lukt slecht, want de zuiger veert op de lucht. Daarom gebruik je een luchtcilinder vooral tussen twee eindstanden. Een smoorventiel laat de lucht er langzamer uit en regelt zo de snelheid.", "Air is compressible, and you notice that: stopping halfway works poorly, because the piston bounces on the air. So you mostly use an air cylinder between two end positions. A throttle valve lets the air out more slowly and so sets the speed."]
    },
    {
      kop: ["Hoe hard duwt hij?", "How hard does it push?"],
      tekst: ["Met twee getallen weet je het. De druk zegt hoe hard de lucht op elke vierkante centimeter duwt. Bij 6 bar is dat ongeveer 6 kilo per vierkante centimeter. Het oppervlak van de zuiger zegt hoeveel van die vierkante centimeters er zijn. Een zuiger van 5 centimeter breed heeft er bijna 20. Samen is dat 6 × 20 = 120 kilo, met lucht! Wil je meer kracht, dan neem je een bredere zuiger. Twee keer zo breed geeft vier keer zoveel oppervlak, en dus vier keer zoveel kracht.", "Two numbers tell you. The pressure says how hard the air pushes on every square centimetre. At 6 bar that is about 6 kilos per square centimetre. The area of the piston says how many of those square centimetres there are. A piston 5 centimetres wide has almost 20. Together that is 6 × 20 = 120 kilos, with air! If you want more force, you take a wider piston. Twice as wide gives four times the area, and so four times the force."],
      bouwer: ["Kracht is druk keer oppervlak. Op de terugweg is hij iets zwakker: daar zit de stang in de weg, en blijft er minder oppervlak over om op te duwen. Een ontwerper laat hem daarom het zware werk duwend doen.", "Force is pressure times area. On the way back it is a little weaker: the rod is in the way there, and less area is left to push on. So a designer lets it do the heavy work pushing."],
      maker: ["F = p × A. Met 6 bar = 600.000 pascal en A = π × 0,025² = 0,00196 vierkante meter krijg je 1178 newton, dus 120 kilo. Trek er 10 tot 20 procent af voor wrijving, en kies hem liefst nog de helft sterker dan nodig.", "F = p × A. With 6 bar = 600,000 pascals and A = π × 0.025² = 0.00196 square metres you get 1178 newtons, so 120 kilos. Take off 10 to 20 percent for friction, and preferably choose one half as strong again as needed."]
    },
    {
      kop: ["De klep bepaalt de weg", "The valve decides the way"],
      tekst: ["Hoe laat een computer lucht links of rechts binnen? Met een klep (ventiel). Daarin zit een schuifje met gaten. Staat het naar de ene kant, dan gaat de lucht naar links in de cilinder en mag de lucht rechts eruit. Schuift het om, dan is het precies andersom. Een klein elektromagneetje trekt het schuifje heen en weer. Zo zet een beetje stroom uit de besturingscomputer een grote kracht in gang. Het gesis dat je hoort is de gebruikte lucht die door de klep naar buiten gaat.", "How does a computer let air in on the left or on the right? With a valve. Inside it is a small slide with holes. When it is to one side, the air goes to the left of the cylinder and the air on the right may leave. When it slides across, it is exactly the other way round. A small electromagnet pulls the slide to and fro. So a little current from the control computer sets a large force in motion. The hiss you hear is the used air leaving through the valve."],
      bouwer: ["De namen vertellen wat een klep kan: een 5/2-ventiel heeft 5 aansluitingen en 2 standen. Een veer duwt het schuifje terug. Valt de stroom weg, dan gaat de cilinder dus vanzelf naar een stand die jij hebt gekozen.", "The names tell you what a valve can do: a 5/2 valve has 5 connections and 2 positions. A spring pushes the slide back. So if the power fails, the cylinder goes by itself to a position you have chosen."],
      maker: ["Kies die ruststand bewust. Een grijper die een plaat vasthoudt, mag bij stroomuitval niet opengaan. Daar past een klep met twee magneten en zonder veer: die blijft staan waar hij stond. Op de cilinder meldt een magneetsensor of de zuiger echt aan het eind is.", "Choose that rest position on purpose. A gripper that holds a plate must not open when the power fails. A valve with two magnets and no spring fits there: it stays where it was. On the cylinder a magnetic sensor reports whether the piston has really reached the end."]
    },
    {
      kop: ["Olie voor het zware werk", "Oil for the heavy work"],
      tekst: ["Een graafmachine tilt geen grond op met lucht. Daar stroomt olie door de slangen (hydrauliek). Olie laat zich bijna niet samendrukken, dus de druk kan veel hoger: vaak rond 200 bar. Dezelfde zuiger van net geeft dan geen 120, maar bijna 4000 kilo. Olie heeft nog een mooie eigenschap. Duw je op een klein zuigertje en staat het in verbinding met een grote, dan duwt de grote veel harder. Gratis is dat niet: het kleine zuigertje moet er een veel langere weg voor afleggen.", "A digger does not lift soil with air. There oil flows through the hoses (hydraulics). Oil can hardly be squeezed together, so the pressure can be much higher: often around 200 bar. The same piston as before then gives not 120, but almost 4000 kilos. Oil has another fine property. If you push on a small piston that is connected to a large one, the large one pushes much harder. That is not free: the small piston has to travel a much longer way for it."],
      bouwer: ["De rem in een auto werkt zo: je voet duwt op een kleine zuiger, en bij elk wiel duwt een bredere zuiger de remblokken aan. Lucht in zo’n leiding is gevaarlijk, want die veert mee en dan remt er niets.", "The brake in a car works like this: your foot pushes a small piston, and at each wheel a wider piston presses the brake pads. Air in such a pipe is dangerous, because it gives way and then nothing brakes."],
      maker: ["De druk is overal gelijk (wet van Pascal): F1 ÷ A1 = F2 ÷ A2. Met 1 en 100 vierkante centimeter tilt 10 kilo er 1000, maar voor 1 centimeter omhoog moet je 100 centimeter duwen. Arbeid erin is arbeid eruit, net als bij een hefboom.", "The pressure is the same everywhere (Pascal’s law): F1 ÷ A1 = F2 ÷ A2. With 1 and 100 square centimetres, 10 kilos lifts 1000, but for 1 centimetre up you have to push 100 centimetres. Work in is work out, just as with a lever."]
    },
    {
      kop: ["Lucht is duurder dan je denkt", "Air costs more than you think"],
      tekst: ["Lucht kost niets, samengeperste lucht wel. De pomp die hem maakt draait op stroom, en wordt heet: het grootste deel van de stroom verdwijnt als warmte. En dan lekt er nog iets weg. In een fabriek waar niemand de leidingen nakijkt, ontsnapt een vijfde tot bijna een derde van alle lucht door kleine gaatjes. Dat gaat dag en nacht door, ook als de machines stilstaan. Daarom loopt er in goede fabrieken iemand rond met een meter die het sissen hoort dat jij niet hoort.", "Air costs nothing, but compressed air does. The pump that makes it runs on electricity and gets hot: most of the electricity disappears as heat. And then some of it leaks away too. In a factory where nobody checks the pipes, a fifth to almost a third of all the air escapes through small holes. That goes on day and night, even when the machines stand still. That is why in good factories someone walks around with a meter that hears the hissing you cannot hear."],
      bouwer: ["Steeds vaker kiest een ontwerper een elektrische cilinder: een motor met een schroefspindel. Die kost meer bij aankoop, maar kan overal stoppen en gebruikt alleen stroom als hij beweegt.", "More and more often a designer chooses an electric cylinder: a motor with a screw spindle. It costs more to buy, but it can stop anywhere and only uses power when it moves."],
      maker: ["Van de stroom die erin gaat, blijft na persen, leidingen en lekken vaak maar 10 tot 15 procent over als beweging. Een lek maakt geluid boven 20 kilohertz, en dat vind je met een ultrasone meter. Warmte uit de compressor kan het gebouw verwarmen.", "Of the electricity that goes in, often only 10 to 15 percent is left as movement after compressing, pipes and leaks. A leak makes sound above 20 kilohertz, and you find it with an ultrasonic meter. Heat from the compressor can warm the building."]
    }
  ],
  proef: {
    w: "app-kracht-uit-lucht-en-olie-p",
    kop: ["Proefje: lucht of olie?", "Try it: air or oil?"],
    tekst: ["Kies bij elke klus wat het beste past.", "For each job choose what fits best."],
    opdracht: ["Sorteer de klussen.", "Sort the jobs."]
  },
  vragen: [
    {
      q: ["Een zuiger van 10 vierkante centimeter krijgt lucht van 6 bar. Hoe hard duwt hij ongeveer?", "A piston of 10 square centimetres gets air at 6 bar. Roughly how hard does it push?"],
      opts: [
        ["60 kilo", "60 kilos"],
        ["6 kilo", "6 kilos"],
        ["16 kilo", "16 kilos"],
        ["600 kilo", "600 kilos"]
      ],
      a: 0,
      why: ["6 kilo op elke vierkante centimeter, en er zijn er 10.", "6 kilos on every square centimetre, and there are 10 of them."]
    },
    {
      q: ["Waarom kan olie zo’n hoge druk aan?", "Why can oil take such high pressure?"],
      opts: [
        ["Olie laat zich bijna niet samendrukken", "Oil can hardly be squeezed together"],
        ["Olie is warmer dan lucht", "Oil is warmer than air"],
        ["Olie stroomt altijd sneller dan lucht", "Oil always flows faster than air"],
        ["Olie weegt minder dan lucht", "Oil weighs less than air"]
      ],
      a: 0,
      why: ["Lucht veert mee, olie geeft de druk meteen door.", "Air gives way, oil passes the pressure on at once."]
    },
    {
      q: ["Je maakt de zuiger twee keer zo breed. Wat gebeurt er met de kracht?", "You make the piston twice as wide. What happens to the force?"],
      opts: [
        ["Die wordt vier keer zo groot", "It becomes four times as large"],
        ["Die wordt twee keer zo groot", "It becomes twice as large"],
        ["Die blijft gelijk", "It stays the same"],
        ["Die halveert", "It halves"]
      ],
      a: 0,
      why: ["Twee keer zo breed is ook twee keer zo hoog, dus vier keer het oppervlak.", "Twice as wide is also twice as high, so four times the area."]
    },
    {
      q: ["Wat klopt er over samengeperste lucht? Kies alles wat goed is.", "What is true about compressed air? Choose everything that is right."],
      opts: [
        ["Kleine lekken kosten dag en nacht stroom", "Small leaks cost electricity day and night"],
        ["De pomp maakt veel warmte", "The pump makes a lot of heat"],
        ["Een luchtcilinder stopt makkelijk precies halverwege", "An air cylinder easily stops exactly halfway"],
        ["Lucht kan meer kracht geven dan olie", "Air can give more force than oil"]
      ],
      a: [0, 1],
      why: ["Lucht veert, dus halverwege stoppen lukt slecht. Voor grote krachten neem je olie.", "Air is springy, so stopping halfway works poorly. For large forces you take oil."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Kracht is druk keer oppervlak.", "Force is pressure times area."],
    ["Lucht is snel en veert mee, olie is sterk en geeft niet mee.", "Air is fast and springy, oil is strong and does not give way."],
    ["Een klein stroompje naar een klep zet een grote kracht in gang.", "A small current to a valve sets a large force in motion."]
  ]
});
