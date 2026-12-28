import { les } from '../../les.ts';

export default les({
  slug: "maak-waarom-een-motor-een-schakelaar-nodig-heeft",
  titel: ["Waarom een motor een schakelaar nodig heeft", "Why a motor needs a switch"],
  doel: ["Ontdek waarom een bordje een motor of pomp niet zelf kan laten draaien, en hoe een schakelmodule dat oplost.", "Discover why a board cannot make a motor or pump turn by itself, and how a switch module solves that."],
  leer: ["Een pin van een bordje kan maar een paar milliampère leveren. Een motor of pomp heeft honderd keer zoveel nodig. Daarom zet de pin een schakelaar aan, een transistor, en die laat de grote stroom uit een eigen batterij door de motor lopen.", "A pin of a board can supply only a few milliamps. A motor or pump needs a hundred times as much. That is why the pin switches on a switch, a transistor, and that lets the large current from its own battery flow through the motor."],
  kaarten: [
    {
      kop: ["Een pin is zwak", "A pin is weak"],
      tekst: ["Een pin van het bordje is goed om een lampje te laten branden of een signaal te geven. Maar een motortje, een pomp of een ventilator vraagt veel meer stroom. Sluit je die direct aan, dan draait hij niet, en kan de pin kapot gaan. Het is als een tuinslang aan een rietje willen vullen: het water komt er wel uit, maar veel te weinig. Kijk daarom altijd eerst hoeveel stroom iets vraagt.", "A pin of the board is good for lighting a light or giving a signal. But a small motor, a pump or a fan asks for much more current. If you connect one directly, it does not turn, and the pin can break. It is like trying to feed a garden hose through a straw: water does come out, but far too little. So always check first how much current something needs."],
      bouwer: ["Een pin van de micro:bit kan een paar milliampère leveren, en alle pinnen samen niet veel meer. Een klein motortje vraagt 100 tot 300 milliampère, en bij het opstarten nog meer.", "A pin of the micro:bit can supply a few milliamps, and all the pins together not much more. A small motor asks for 100 to 300 milliamps, and even more when starting up."],
      maker: ["Een motor die stilstaat is bijna een kortsluiting: alleen de weerstand van de spoel remt de stroom. De opstartstroom kan drie tot vijf keer de draaistroom zijn. Ook de spanning is een probleem: 3,3 V is te weinig voor een motor van 6 V.", "A motor that is standing still is almost a short circuit: only the resistance of the coil brakes the current. The start-up current can be three to five times the running current. The voltage is also a problem: 3.3 V is too little for a 6 V motor."]
    },
    {
      kop: ["Een kraan die je met een vinger opendraait", "A tap you open with one finger"],
      tekst: ["Een transistor werkt als een kraan. Met een klein stroompje uit de pin draai je hem open, en dan loopt er een grote stroom door, uit een eigen batterij. Zo stuurt het zwakke bordje een sterke motor aan. De motor merkt niets van het bordje en het bordje niets van de motor. Alleen de min van beide batterijen moet aan elkaar zitten, anders weet de kraan niet wat open en dicht is.", "A transistor works like a tap. With a small current from the pin you open it, and then a large current flows through it, from its own battery. That way the weak board controls a strong motor. The motor notices nothing of the board, and the board nothing of the motor. Only the minus of both batteries must be connected, otherwise the tap does not know what open and closed is."],
      bouwer: ["Voor motoren gebruik je meestal een MOSFET: een transistor die met spanning wordt aangestuurd en bijna geen stroom uit de pin nodig heeft. Op de schakelmodule zitten de MOSFET, een stroomrem en aansluitingen voor de batterij en de motor.", "For motors you usually use a MOSFET: a transistor that is controlled by voltage and needs almost no current from the pin. On the switch module there are the MOSFET, a brake and connections for the battery and the motor."],
      maker: ["Kies een MOSFET die al volledig aangaat bij 3,3 V op de gate (logic level), met een lage weerstand als hij aan staat (een paar tiende ohm of minder). Dan wordt hij nauwelijks warm. Belangrijk: de min van de batterij en de min van het bordje moeten aan elkaar.", "Choose a MOSFET that fully switches on with 3.3 V on the gate (logic level), with a low resistance when on (a few tenths of an ohm or less). Then it hardly gets warm. Important: the minus of the battery and the minus of the board must be connected."]
    },
    {
      kop: ["De klap van een motor", "The kick of a motor"],
      tekst: ["Een motor is van binnen een spoel draad. Zet je hem uit, dan wil de stroom nog even doorlopen en geeft de spoel een korte, hoge spanningsklap. Die kan de transistor kapot maken. Een diode over de motor vangt die klap op. Op een kant-en-klare module zit die diode er meestal al op. Bouw je het zelf, let dan op het streepje: zit hij andersom, dan maak je kortsluiting.", "Inside, a motor is a coil of wire. When you switch it off, the current wants to keep flowing for a moment and the coil gives a short, high voltage kick. That can break the transistor. A diode across the motor catches that kick. On a ready-made module that diode is usually already there. If you build it yourself, watch the stripe: the wrong way round, it makes a short circuit."],
      bouwer: ["Die diode heet een terugslagdiode. Hij staat zo dat hij normaal geen stroom doorlaat; alleen bij de klap laat hij de stroom rondlopen tot die uitgedoofd is. Op goede schakelmodules zit hij er al op.", "That diode is called a flyback diode. It is placed so that it normally lets no current through; only at the kick does it let the current go round until it dies out. On good switch modules it is already there."],
      maker: ["Een spoel verzet zich tegen een verandering van stroom: U = L · dI/dt. Als de stroom in microseconden naar nul moet, wordt die spanning tientallen tot honderden volts. De diode begrenst hem op de voeding plus 0,7 V.", "A coil resists a change in current: U = L · dI/dt. If the current has to go to zero in microseconds, that voltage becomes tens to hundreds of volts. The diode limits it to the supply plus 0.7 V."]
    },
    {
      kop: ["Nooit zelf aan het stopcontact", "Never on the wall socket yourself"],
      tekst: ["Een lamp of apparaat in het stopcontact werkt op 230 volt. Dat is levensgevaarlijk. Daar sluit je nooit zelf een bordje of module op aan. Wil je zo’n apparaat schakelen, gebruik dan een kant-en-klare slimme stekker die je via wifi bedient. Alles wat je hier bouwt, werkt op batterijen of op een USB-kabel. Dat is laag genoeg om er zonder gevaar aan te zitten, ook als je iets verkeerd aansluit.", "A lamp or device in the wall socket works on 230 volts. That is life-threatening. You never connect a board or module to that yourself. If you want to switch such a device, use a ready-made smart plug that you control via wifi. Everything you build here runs on batteries or a USB cable. That is low enough to touch without danger, even if you connect something wrongly."],
      bouwer: ["Voor 230 V bestaan wel relais: een schakelaar die met een spoeltje wordt bewogen, zodat bordje en netspanning gescheiden zijn. Maar een losse module met open schroefjes is niet veilig om aan te raken of in te bouwen.", "For 230 V there are relays: a switch moved by a small coil, so that board and mains voltage are separated. But a loose module with open screw terminals is not safe to touch or build in."],
      maker: ["Een gecertificeerde slimme stekker heeft de netspanning in een dichte behuizing, met de juiste afstanden tussen de sporen (kruip- en luchtwegen) en een zekering. Je bordje praat er via wifi mee, bijvoorbeeld met een eigen thuisprotocol, zonder dat er ooit een draad van 230 V bij jou in de buurt komt.", "A certified smart plug has the mains voltage in a closed housing, with the right distances between the tracks (creepage and clearance) and a fuse. Your board talks to it via wifi, for example with a local home protocol, without a 230 V wire ever coming near you."]
    },
    {
      kop: ["Harder en zachter", "Faster and slower"],
      tekst: ["Een schakelaar is aan of uit. Toch kun je een ventilator half zo hard laten draaien: zet hem heel snel aan en uit, de helft van de tijd aan. De motor is te traag om dat te volgen en draait dan op ongeveer halve kracht. Je geeft in het programma dus een percentage op. Te laag kan ook: dan bromt hij alleen, omdat het niet genoeg is om op gang te komen. Geef dan eerst een korte zet.", "A switch is on or off. Still, you can make a fan turn half as fast: switch it on and off very quickly, on half the time. The motor is too slow to follow that and then turns at about half power. So in the program you give a percentage. Too low is possible as well: it then only hums, because it is not enough to get going. In that case give it a short push first."],
      bouwer: ["Dat is weer PWM, net als bij het dimmen van de lampjes. Het deel van de tijd dat hij aan staat heet de werkcyclus. Wil je een motor ook achteruit laten draaien, dan heb je vier schakelaars nodig die plus en min omwisselen; een chip die dat doet heet een motordriver.", "That is PWM again, just like dimming the lights. The part of the time it is on is called the duty cycle. If you want a motor to turn backwards too, you need four switches that swap plus and minus; a chip that does that is called a motor driver."],
      maker: ["Kies de PWM-frequentie boven 20 kHz als je geen fluittoon wilt horen; lager gaat ook, maar dan zingt de motor. De MOSFET schakelt dan wel vaker, en bij elke overgang wordt hij even warm. Op de micro:bit is de standaard 50 Hz, prima voor een pompje.", "Choose the PWM frequency above 20 kHz if you do not want to hear a whistle; lower also works, but then the motor sings. The MOSFET then switches more often, and it gets a little warm at each transition. On the micro:bit the default is 50 Hz, fine for a small pump."]
    },
    {
      kop: ["Vooruit en achteruit", "Forwards and backwards"],
      tekst: ["Een motor draait de andere kant op als je de draden omwisselt. Je robot kan dat niet zelf doen met de hand. Daarom gebruikt hij vier schakelaars in de vorm van een H, met de motor in het midden. Twee schakelaars schuin tegenover elkaar aan: de stroom gaat de ene kant op door de motor. De andere twee: andersom. Zo’n chip heet een motorsturing.", "A motor turns the other way if you swap the wires. Your robot cannot do that by hand. That is why it uses four switches in the shape of an H, with the motor in the middle. Two switches diagonally opposite each other on: the current goes one way through the motor. The other two: the other way. Such a chip is called a motor driver."],
      bouwer: ["Er is één regel: nooit twee schakelaars aan dezelfde kant tegelijk aanzetten. Dan loopt de stroom zonder motor van plus naar min, en wordt alles heel heet. Daarom koop je zo’n H meestal als één kant-en-klaar chipje, dat die fout zelf voorkomt. Je bordje geeft alleen nog aan: vooruit, achteruit of stop.", "There is one rule: never switch on two switches on the same side at the same time. Then the current flows from plus to minus without the motor, and everything gets very hot. That is why you usually buy such an H as one ready-made chip that prevents that mistake itself. Your board then only says: forwards, backwards or stop."],
      maker: ["Dit is een H-brug: vier transistors (vaak MOSFET’s) met de motor als dwarsbalk. Gelijktijdig geleiden van boven- en onderschakelaar aan één zijde heet shoot-through. Drivers als de DRV8833 of TB6612 hebben ingebouwde dode tijd en beveiliging. Beide onderschakelaars aan geeft actief remmen (kortgesloten motor).", "This is an H-bridge: four transistors (often MOSFETs) with the motor as the crossbar. Upper and lower switch on one side conducting at once is called shoot-through. Drivers such as the DRV8833 or TB6612 have built-in dead time and protection. Both lower switches on gives active braking (shorted motor)."]
    },
    {
      kop: ["Een schakelaar met een magneet", "A switch with a magnet"],
      tekst: ["Wil je iets groots aan- en uitzetten, zoals een pomp op een andere spanning, dan kun je een relais gebruiken. Daarin zit een spoeltje. Gaat er stroom door, dan wordt het een magneet die een metalen schakelaartje aantrekt. Je hoort het klikken. Het spoeltje en de schakelaar raken elkaar niet. Daarom kan er links een klein batterijtje zitten en rechts iets veel sterkers.", "If you want to switch something big on and off, such as a pump on another voltage, you can use a relay. Inside is a little coil. When current flows through it, it becomes a magnet that pulls a small metal switch. You hear it click. The coil and the switch do not touch each other. That is why there can be a small battery on the left and something much stronger on the right."],
      bouwer: ["Daardoor zijn de twee kanten echt gescheiden: je bordje stuurt alleen het spoeltje, en de pomp hangt aan het schakelaartje. Ook een relais geeft een klap als je het uitzet, net als een motor, dus ook daar hoort een beschermingsonderdeel bij. Een relais slijt wel: na een paar honderdduizend klikken is het contact op.", "That way the two sides are truly separated: your board only drives the coil, and the pump hangs on the switch. A relay also gives a kick when you switch it off, just like a motor, so it too needs a protection part. A relay does wear out: after a few hundred thousand clicks the contact is worn."],
      maker: ["Een elektromechanisch relais biedt galvanische scheiding tussen stuurkant en lastkant. De spoel vraagt vaak 70 tot 90 mA bij 5 volt, te veel voor een pin: gebruik een transistor plus vrijloopdiode. Contacten hebben een mechanische levensduur van ongeveer 10 miljoen en een elektrische van ongeveer 100 000 schakelingen bij nominale last.", "An electromechanical relay provides galvanic isolation between control side and load side. The coil often needs 70 to 90 mA at 5 volts, too much for a pin: use a transistor plus flyback diode. Contacts have a mechanical lifetime of about 10 million and an electrical one of about 100,000 operations at rated load."]
    }
  ],
  proef: {
    w: "maak-stroom",
    kop: ["Hoe sluit je het aan?", "How do you connect it?"],
    tekst: ["Kies voor elk apparaat hoe het aan het bordje komt.", "For each device, choose how it connects to the board."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Waarom kun je een motor niet direct aan een pin hangen?", "Why can you not hang a motor straight on a pin?"],
      opts: [
        ["De pin levert veel te weinig stroom voor een motor", "The pin supplies far too little current for a motor"],
        ["Een motor draait alleen op wisselstroom", "A motor only runs on alternating current"],
        ["De pin geeft te veel spanning", "The pin gives too much voltage"],
        ["Motoren mogen niet bij een bordje in de buurt", "Motors are not allowed near a board"]
      ],
      a: 0,
      why: ["Een paar milliampère tegen honderden.", "A few milliamps against hundreds."]
    },
    {
      q: ["Wat doet de transistor op de schakelmodule?", "What does the transistor on the switch module do?"],
      opts: [
        ["Hij laat met een klein signaal een grote stroom door", "It lets a large current through with a small signal"],
        ["Hij laadt de batterij van het bordje weer op", "It charges the battery of the board again"],
        ["Hij maakt het geluid van de motor stiller", "It makes the sound of the motor quieter"],
        ["Hij telt hoe vaak de motor in een minuut draait", "It counts how often the motor turns in a minute"]
      ],
      a: 0,
      why: ["Als een kraan die je met een vinger opendraait.", "Like a tap you open with one finger."]
    },
    {
      q: ["Waarom zit er een diode over de motor?", "Why is there a diode across the motor?"],
      opts: [
        ["Hij vangt de spanningsklap op als je de motor uitzet", "It catches the voltage kick when you switch the motor off"],
        ["Hij laat de motor bij het starten de andere kant op draaien", "It makes the motor turn the other way when starting"],
        ["Hij geeft een lichtje als de motor draait", "It gives a small light when the motor turns"],
        ["Hij maakt de motor twee keer zo snel en sterk", "It makes the motor twice as fast and strong"]
      ],
      a: 0,
      why: ["De spoel geeft een korte hoge spanning bij het uitzetten.", "The coil gives a short high voltage when switching off."]
    }
  ],
  kern: [
    ["Een pin levert een paar milliampère; een motor vraagt er honderden.", "A pin supplies a few milliamps; a motor asks for hundreds."],
    ["Een transistor laat met een klein signaal een grote stroom uit een eigen batterij door.", "A transistor lets a large current from its own battery through with a small signal."],
    ["Een diode over de motor vangt de spanningsklap op; 230 volt sluit je nooit zelf aan.", "A diode across the motor catches the voltage kick; you never connect 230 volts yourself."]
  ]
});
