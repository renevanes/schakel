/**
 * In het echt: per les een apparaat uit het dagelijks leven dat op dezelfde manier werkt.
 * Zo zie je waar je schakeling terugkomt. icon verwijst naar een tekening in real-world.ts.
 */
export interface RealWorld { icon: string; nl: string; en: string }

export const realWorld: Record<string, RealWorld> = {
  'je-spullen': { icon: 'pcb', nl: 'Open een oud speeltje of een afstandsbediening: daar zitten dezelfde onderdelen in.', en: 'Open an old toy or a remote control: the same parts are inside.' },
  'het-prikbord': { icon: 'pcb', nl: 'In echte apparaten zijn de strips koperen lijntjes op een printplaat.', en: 'In real devices the strips are copper lines on a circuit board.' },
  'je-eerste-lampje': { icon: 'flashlight', nl: 'Een zaklamp is precies dit: een batterij, een lampje en een rondje.', en: 'A flashlight is exactly this: a battery, a light and a loop.' },
  'de-seinlamp': { icon: 'doorbell', nl: 'Een deurbel werkt zo: druk je, dan is het rondje dicht.', en: 'A doorbell works like this: press it and the loop closes.' },
  'de-onzichtbare-vinger': { icon: 'phone', nl: 'Je telefoon zit vol met miljarden van deze stroomdeurtjes.', en: 'Your phone is full of billions of these valves.' },
  'het-nachtlampje': { icon: 'streetlamp', nl: 'Lantaarnpalen gaan zo vanzelf aan als het donker wordt.', en: 'Streetlights switch on by themselves like this when it gets dark.' },
  'het-alarm': { icon: 'house', nl: 'Een inbraakalarm let zo op alle deuren en ramen tegelijk.', en: 'A burglar alarm watches all doors and windows at once like this.' },
  'het-geheime-slot': { icon: 'safe', nl: 'Een bankkluis die twee sleutels tegelijk nodig heeft, werkt zo.', en: 'A bank vault that needs two keys at once works like this.' },
  'de-traplamp': { icon: 'stairs', nl: 'Thuis aan de trap: boven en beneden een schakelaar voor dezelfde lamp.', en: 'At home on the stairs: a switch upstairs and downstairs for one lamp.' },
  'geheimtaal-van-lampjes': { icon: 'qr', nl: 'Een QR-code is ook lampjestaal: zwart is 1, wit is 0.', en: 'A QR code is light language too: black is 1, white is 0.' },
  'optellen-met-lampjes': { icon: 'calculator', nl: 'Diep in elke rekenmachine telt zo’n schakeling twee bits op.', en: 'Deep inside every calculator a circuit like this adds two bits.' },
  'drie-ingangen': { icon: 'paper', nl: 'Net als optellen onder elkaar op papier: wat over is, schuif je door.', en: 'Just like adding in columns on paper: what is left over moves on.' },
  'twee-kolommen': { icon: 'paper', nl: 'Net als optellen onder elkaar op papier: wat over is, schuif je door.', en: 'Just like adding in columns on paper: what is left over moves on.' },
  'de-rekenmachine': { icon: 'calculator', nl: 'Een zakrekenmachine doet precies dit, alleen met meer lampjes.', en: 'A pocket calculator does exactly this, just with more lights.' },
  'cijfers-op-een-schermpje': { icon: 'alarmclock', nl: 'Wekkers, magnetrons en weegschalen tonen hun cijfers zo.', en: 'Alarm clocks, microwaves and scales show their digits like this.' },
  'het-lampje-dat-onthoudt': { icon: 'power', nl: 'De aan-uitknop van een printer onthoudt zo of hij aan staat.', en: 'The power button of a printer remembers like this whether it is on.' },
  'de-tikker': { icon: 'bikelight', nl: 'Een knipperend fietslampje en de richtingaanwijzer van een auto tikken zo.', en: 'A blinking bike light and a car indicator tick like this.' },
  'het-geheugenvakje': { icon: 'ram', nl: 'Het werkgeheugen van een computer bestaat uit miljarden van zulke vakjes.', en: 'A computer’s memory is made of billions of boxes like this.' },
  'de-teller': { icon: 'scoreboard', nl: 'Een scorebord en een kilometerteller tellen zo, tik voor tik.', en: 'A scoreboard and a mileage counter count like this, tick by tick.' },
  'het-getal-dat-blijft-staan': { icon: 'cpu', nl: 'De processor in je laptop bewaart zijn getallen in zulke registers.', en: 'The processor in your laptop keeps its numbers in registers like this.' },
  'plus-en-min': { icon: 'cpu', nl: 'Het rekenblok in elke processor kiest zo tussen plus en min.', en: 'The calculating block in every processor chooses between plus and minus like this.' },
  'de-computer-op-je-scherm': { icon: 'laptop', nl: 'Je laptop doet hetzelfde, alleen miljarden stappen per seconde.', en: 'Your laptop does the same, just billions of steps per second.' },
  'eerste-programma': { icon: 'washer', nl: 'Een wasmachine volgt zo een programma: stap voor stap, steeds dezelfde volgorde.', en: 'A washing machine follows a program like this: step by step, always in order.' },
  'de-omkeerder': { icon: 'fridge', nl: 'Het koelkastlampje werkt omgekeerd: deur dicht drukt het knopje in, lamp uit.', en: 'The fridge light works the other way round: door shut presses the button, light off.' },
  'het-rustlampje': { icon: 'stop', nl: 'Een machine draait alleen als niemand op een noodknop drukt.', en: 'A machine only runs when nobody presses an emergency stop.' },
  'het-slot-zonder-chip': { icon: 'chip', nl: 'In elk zwart blokje zitten zulke poorten, alleen piepklein.', en: 'Every black block is full of gates like this, only tiny.' },
  'rekenen-tot-255': { icon: 'cpu', nl: 'Oude spelcomputers rekenden met acht bits tegelijk, net als dit rekenhart.', en: 'Old game consoles calculated with eight bits at a time, just like this core.' },
  'de-telmachine': { icon: 'calculator', nl: 'Een kassa telt zo de prijzen op: bij elk product komt er iets bij het totaal.', en: 'A cash register adds up prices like this: every product adds something to the total.' },
  'keer-met-de-tikker': { icon: 'cpu', nl: 'De eerste computers rekenden keer precies zo: steeds optellen en een teller laten aftellen.', en: 'The first computers multiplied exactly like this: adding again and again while a counter counts down.' },
  'delen-met-rest': { icon: 'calculator', nl: 'Snoep eerlijk verdelen: steeds een rondje uitdelen, tot het niet meer past.', en: 'Sharing sweets fairly: hand out a round each time, until it no longer fits.' },
  'drie-cijfers-op-een-rij': { icon: 'scoreboard', nl: 'Een scorebord zet een getal ook om in grote cijfers.', en: 'A scoreboard also turns a number into big digits.' },
  'de-rekenmachine-van-255': { icon: 'calculator', nl: 'Een zakrekenmachine: knoppen, een rekenhart en cijfers.', en: 'A pocket calculator: buttons, a calculating heart and digits.' },
  'de-geheugenchip': { icon: 'chip', nl: 'In elke computer en spelcomputer zitten zulke geheugenchips, alleen met miljarden plekken.', en: 'Every computer and game console has memory chips like this, only with billions of places.' },
  'de-programmateller': { icon: 'washer', nl: 'Een wasmachine weet ook steeds welke stap aan de beurt is: weken, wassen, spoelen, centrifugeren.', en: 'A washing machine also always knows which step is next: soak, wash, rinse, spin.' },
  'halen-en-doen': { icon: 'cpu', nl: 'De processor in je telefoon doet dit miljarden keren per seconde: halen, doen.', en: 'The processor in your phone does this billions of times per second: fetch, do.' },
  'de-vertaler': { icon: 'cpu', nl: 'Een spelcomputer leest zijn spel ook als getallen die opdrachten zijn.', en: 'A game console also reads its game as numbers that are instructions.' },
};
