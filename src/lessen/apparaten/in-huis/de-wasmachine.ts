import { les } from '../../les.ts';

export default les({
  slug: "app-de-wasmachine",
  titel: ["De wasmachine", "The washing machine"],
  doel: ["Ontdek hoe een wasmachine stap voor stap een programma doorloopt, en bij elke gebeurtenis weet wat hij daarna moet doen.", "Discover how a washing machine goes through a programme step by step, and knows at every event what to do next."],
  leer: ["Een wasmachine is steeds in één stand: vullen, wassen, pompen, centrifugeren. In elke stand wacht hij op iets: water hoog genoeg, tijd om, trommel leeg. Gebeurt dat, dan gaat hij naar de volgende stand. Zo’n schema heet een toestandsmachine.", "A washing machine is always in one state: filling, washing, pumping, spinning. In each state it waits for something: water high enough, time up, drum empty. When that happens, it goes to the next state. Such a scheme is called a state machine."],
  kaarten: [
    {
      kop: ["Eén stand tegelijk", "One state at a time"],
      tekst: ["Een wasmachine doet nooit alles tegelijk. Hij vult eerst, dan wast hij, dan pompt hij het water weg, dan centrifugeert hij. Elke stap is een stand. Een chip onthoudt in welke stand hij nu is. Dat klinkt simpel, maar het is een heel nuttige manier van denken: bij elke stand hoort een lijstje met wat er aan staat en waar de machine op wacht. Zo kan er geen verwarring zijn, zoals centrifugeren terwijl er nog water in zit.", "A washing machine never does everything at once. It fills first, then washes, then pumps the water away, then spins. Each step is a state. A chip remembers which state it is in now. That sounds simple, but it is a very useful way of thinking: each state has a list of what is switched on and what the machine is waiting for. So there can be no confusion, such as spinning while there is still water inside."],
      bouwer: ["In elke stand staat vast wat de machine doet: welke klep open is, hoe de trommel draait, of de pomp loopt. En er staat vast waar hij op wacht om verder te gaan.", "In each state it is fixed what the machine does: which water valve is open, how the drum turns, whether the pump runs. And it is fixed what it waits for to move on."],
      maker: ["Een toestandsmachine bestaat uit standen en overgangen. Een overgang zegt: in deze stand, bij deze gebeurtenis, ga naar die stand. Verkeerslichten, liften en automaten werken ook zo.", "A state machine consists of states and transitions. A transition says: in this state, on this event, go to that state. Traffic lights, lifts and vending machines work like this too."]
    },
    {
      kop: ["Sensoren vertellen wat er gebeurt", "Sensors tell what happens"],
      tekst: ["Hoe weet de machine dat er genoeg water in zit? Een slangetje loopt van de trommel naar een drukmeter. Hoe meer water, hoe hoger de druk. Bij genoeg druk gaat de machine van vullen naar wassen. Een andere sensor voelt hoe warm het water is, en een schakelaar in de deur zegt of die dicht is. Zit zo’n slangetje verstopt met pluis, dan denkt de machine dat er geen water is, en blijft hij maar vullen.", "How does the machine know there is enough water in it? A little hose runs from the drum to a pressure meter. The more water, the higher the pressure. At enough pressure the machine goes from filling to washing. Another sensor feels how warm the water is, and a switch in the door says whether it is closed. If such a tube is blocked with fluff, the machine thinks there is no water, and just keeps filling."],
      bouwer: ["Een temperatuurmeter in het water zegt wanneer het warm genoeg is. Een slot op de deur meldt of hij dicht is. Een teller van de motor meet hoe snel de trommel draait.", "A temperature meter in the water says when it is warm enough. A lock on the door reports whether it is closed. A counter on the motor measures how fast the drum turns."],
      maker: ["De temperatuurmeter is meestal een stroomrem die van waarde verandert met de warmte. De chip meet de spanning erover en rekent er graden van.", "The temperature meter is usually a brake whose value changes with heat. The chip measures the voltage across it and turns it into degrees."]
    },
    {
      kop: ["Tijd als gebeurtenis", "Time as an event"],
      tekst: ["Niet elke stap wacht op een sensor. Wassen duurt bijvoorbeeld twintig minuten. De chip telt de tijd, en als die om is, is dat ook een gebeurtenis: tijd om, door naar spoelen. Op het schermpje zie je wat er nog over is. Dat getal springt soms ineens: heeft de machine gemerkt dat er weinig in zit, of duurt het opwarmen langer, dan rekent hij opnieuw. Vijf minuten op je wasmachine duren daarom soms tien.", "Not every step waits for a sensor. Washing lasts twenty minutes, for example. The chip counts the time, and when it is up, that is also an event: time up, on to rinsing. The display shows what is left. That number sometimes jumps: if the machine notices that there is little inside, or heating takes longer, it calculates again. That is why five minutes on your washing machine sometimes take ten."],
      bouwer: ["Een programmakeuze verandert alleen de getallen: hoe warm, hoe lang, hoe snel centrifugeren. De standen en overgangen blijven hetzelfde.", "A choice of programme only changes the numbers: how warm, how long, how fast to spin. The states and transitions stay the same."],
      maker: ["Vroeger deed een draaiende schijf met nokjes dit: een klein motortje draaide hem langzaam rond, en elk nokje zette een schakelaar om. Je hoorde hem tikken. Nu doet een chip hetzelfde met een tabel.", "In the past a rotating disc with cams did this: a little motor turned it slowly, and each cam flipped a switch. You heard it tick. Now a chip does the same with a table."]
    },
    {
      kop: ["Wat als de deur opengaat", "What if the door opens"],
      tekst: ["Een goede toestandsmachine weet ook wat hij moet doen bij iets onverwachts. Gaat de deur open, dan stopt alles. Raakt de afvoer verstopt, dan blijft het pompen te lang duren en geeft de machine een foutcode. Zoek die code op in het boekje: vaak staat erbij wat je zelf kunt doen, zoals het filter leegmaken. De deur blijft op slot tot het water weg is, en dat is geen storing maar bescherming.", "A good state machine also knows what to do with something unexpected. If the door opens, everything stops. If the drain gets blocked, pumping takes too long and the machine gives an error code. Look the code up in the booklet: it often says what you can do yourself, such as emptying the filter. The door stays locked until the water has gone, and that is not a fault but protection."],
      bouwer: ["Daarvoor heeft bijna elke stand een tijdslimiet. Duurt vullen langer dan een paar minuten, dan staat de kraan dicht of is de slang geknikt. De machine gaat dan naar een foutstand.", "For that almost every state has a time limit. If filling takes longer than a few minutes, the tap is closed or the hose is kinked. The machine then goes to an error state."],
      maker: ["Zo’n tijdslimiet voorkomt dat een machine eeuwig blijft wachten. In computers heet dat een time-out, en het zit in bijna alles wat op iets anders wacht.", "Such a time limit prevents a machine from waiting forever. In computers that is called a time-out, and it is in almost everything that waits for something else."]
    },
    {
      kop: ["Centrifugeren", "Spinning"],
      tekst: ["Bij het centrifugeren draait de trommel zo snel dat het water naar buiten wordt geslingerd, door de gaatjes heen. Als de was scheef ligt, gaat de machine schudden. Dan draait hij even langzaam om de was beter te verdelen. Eén zwaar dekbed is lastiger dan tien handdoeken, want die kun je niet verdelen. Lukt het na een paar keer niet, dan draait hij gewoon langzamer, en komt de was natter eruit.", "When spinning, the drum turns so fast that the water is flung outwards, through the holes. If the laundry lies unevenly, the machine starts shaking. Then it turns slowly for a while to spread the laundry better. One heavy duvet is harder than ten towels, because you cannot spread it out. If it still fails after a few tries, it simply spins slower, and the washing comes out wetter."],
      bouwer: ["De chip merkt scheve was aan de motor: die moet bij elk rondje harder en dan weer zachter duwen. Pas als dat rustig is, gaat hij naar volle snelheid.", "The chip notices uneven laundry from the motor: it has to push harder and then gentler again on each turn. Only when that is calm does it go to full speed."],
      maker: ["Bij 1400 toeren per minuut wordt de was aan de rand van de trommel zo’n 500 keer zo zwaar getrokken als door de zwaartekracht. Dat perst het meeste water eruit.", "At 1400 revolutions per minute the laundry at the edge of the drum is pulled about 500 times as hard as by gravity. That squeezes most of the water out."]
    },
    {
      kop: ["Hoeveel was zit erin?", "How much washing is inside?"],
      tekst: ["Een slimme wasmachine weegt de was voordat hij begint. Er zit geen weegschaal in. De chip laat de trommel even draaien en voelt hoeveel moeite de motor daarvoor moet doen. Een volle trommel draait zwaarder aan dan een halflege. Aan de hand daarvan kiest de machine hoeveel water hij erin laat en hoe lang hij wast. Een halve trommel kost dus minder, maar niet de helft.", "A smart washing machine weighs the washing before it starts. There are no scales inside. The chip spins the drum briefly and feels how much effort the motor needs. A full drum is harder to get going than a half-empty one. Based on that, the machine chooses how much water to let in and how long to wash. So half a drum costs less, but not half as much."],
      bouwer: ["Zo bespaart de machine water en stroom bij een kleine was. Sommige machines doen ook zelf het wasmiddel erbij uit een voorraadbakje, afgestemd op de hoeveelheid was. Een sensor in het water kan zelfs zien of het spoelwater nog troebel is van het zeep. Dan spoelt hij nog een keer, en anders slaat hij een spoelbeurt over.", "That way the machine saves water and power on a small load. Some machines also add the detergent themselves from a storage tray, matched to the amount of washing. A sensor in the water can even see whether the rinse water is still cloudy with soap. Then it rinses once more, and otherwise it skips a rinse."],
      maker: ["Belading wordt geschat uit de motorstroom of het koppel van een BLDC-motor tijdens een korte versnelling, en uit de wateropname na het vullen (drukschakelaar of analoge druksensor). Een turbiditeitssensor (IR-LED en fotodiode) meet troebelheid van het spoelwater. Auto-dosing pompt vloeibaar wasmiddel per belading.", "The load is estimated from the motor current or the torque of a BLDC motor during a short acceleration, and from the water absorbed after filling (pressure switch or analogue pressure sensor). A turbidity sensor (IR LED and photodiode) measures the cloudiness of the rinse water. Auto-dosing pumps liquid detergent per load."]
    },
    {
      kop: ["Waarom eco langer duurt", "Why eco takes longer"],
      tekst: ["Bijna alle stroom van een wasbeurt gaat op aan het opwarmen van water. De trommel ronddraaien kost veel minder. Wassen op dertig graden in plaats van zestig scheelt dus bijna de helft. Het eco-programma doet daarom iets wat vreemd lijkt: het wast langer, maar met kouder water. De tijd doet een deel van het werk dat anders de warmte deed. Heb je haast, dan betaal je dus met stroom.", "Almost all the electricity of a wash goes into heating water. Turning the drum costs much less. So washing at thirty degrees instead of sixty saves almost half. That is why the eco programme does something that seems odd: it washes longer, but with colder water. Time does part of the work that heat would otherwise do. So if you are in a hurry, you pay with electricity."],
      bouwer: ["Wasmiddel werkt beter als het langer de tijd krijgt, en als de was vaker heen en weer beweegt. Zo krijg je met koud water toch schone kleding. Alleen voor bijvoorbeeld beddengoed als iemand ziek is, wordt heet water nog aangeraden. Een wasmachine met een energielabel laat zien hoeveel stroom het eco-programma gebruikt.", "Detergent works better when it is given more time, and when the washing moves back and forth more often. So you still get clean clothes with cold water. Only for, say, bedding when someone is ill is hot water still advised. A washing machine with an energy label shows how much power the eco programme uses."],
      maker: ["Het energieverbruik wordt gedomineerd door Q = m · c · ΔT: 10 liter van 15 naar 60 °C vraagt ongeveer 0,52 kWh, naar 30 °C 0,17 kWh. Volgens de Sinner-cirkel compenseren tijd en mechanische actie lagere temperatuur. Het EU-energielabel (sinds 2021) rekent met het eco 40-60-programma bij volle en halve belading.", "Energy use is dominated by Q = m · c · ΔT: 10 litres from 15 to 60 °C needs about 0.52 kWh, to 30 °C 0.17 kWh. According to the Sinner circle, time and mechanical action make up for a lower temperature. The EU energy label (since 2021) calculates with the eco 40-60 programme at full and half load."]
    }
  ],
  proef: {
    w: "wasStanden",
    kop: ["Wat komt hierna?", "What comes next?"],
    tekst: ["Je ziet de stand van de machine en wat er gebeurt. Kies naar welke stand hij gaat.", "You see the state of the machine and what happens. Choose which state it goes to."],
    opdracht: ["Doorloop het hele programma.", "Go through the whole programme."]
  },
  vragen: [
    {
      q: ["Wat is een toestandsmachine?", "What is a state machine?"],
      opts: [
        ["Standen waarbij een gebeurtenis bepaalt welke stand de volgende is", "States where an event decides which state comes next"],
        ["Een machine die alles tegelijk doet om tijd te sparen", "A machine that does everything at once to save time"],
        ["Een machine die steeds dezelfde stap herhaalt tot je hem uitzet", "A machine that keeps repeating the same step until you switch it off"],
        ["Een machine die de staat bestuurt, zoals een regering", "A machine that runs the country, like a government"]
      ],
      a: 0,
      why: ["Een wasmachine, een lift en verkeerslichten werken zo.", "A washing machine, a lift and traffic lights work like this."]
    },
    {
      q: ["Zet de standen van een wasbeurt op volgorde.", "Put the states of a wash in order."],
      opts: [
        ["Vullen, tot de drukmeter genoeg water meldt", "Filling, until the pressure meter reports enough water"],
        ["Wassen, tot de tijd om is", "Washing, until the time is up"],
        ["Het water wegpompen", "Pumping the water away"],
        ["Centrifugeren", "Spinning"]
      ],
      why: ["Elke stand eindigt met een gebeurtenis, zoals genoeg druk of de tijd is om. Dan gaat de machine naar de volgende stand.", "Each state ends with an event, such as enough pressure or time up. Then the machine goes to the next state."],
      kind: "order"
    },
    {
      q: ["Waarom heeft bijna elke stand een tijdslimiet?", "Why does almost every state have a time limit?"],
      opts: [
        ["Zodat de machine niet eeuwig wacht als er iets mis is", "So the machine does not wait forever if something is wrong"],
        ["Om stroom te sparen, want elke stand kost stroom", "To save electricity, because every state uses power"],
        ["Omdat de was anders kreukt als hij te lang nat blijft", "Because otherwise the laundry creases if it stays wet too long"],
        ["Om op het schermpje te tonen hoe lang het nog duurt", "To show on the display how long it still takes"]
      ],
      a: 0,
      why: ["Na te lang wachten gaat hij naar een foutstand.", "After waiting too long it goes to an error state."]
    }
  ],
  kern: [
    ["Een wasmachine is steeds in één stand.", "A washing machine is always in one state."],
    ["Een gebeurtenis, van een sensor of de klok, brengt hem naar de volgende stand.", "An event, from a sensor or the clock, takes it to the next state."],
    ["Standen met overgangen heten een toestandsmachine.", "States with transitions are called a state machine."]
  ]
});
