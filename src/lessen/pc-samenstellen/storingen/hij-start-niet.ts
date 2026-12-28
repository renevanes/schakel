import { les } from '../../les.ts';

export default les({
  slug: "pcb-hij-start-niet",
  titel: ["Hij start niet", "It will not start"],
  doel: ["Ontdek hoe je met een plan zoekt waarom een nieuwe pc niet start: eerst het simpele, dan zo weinig mogelijk onderdelen, en dan één voor één terug.", "Discover how to search with a plan for why a new PC will not start: first the simple things, then as few parts as possible, and then back one by one."],
  leer: ["Bij een pc die niet start, ga je niet gokken. Kijk eerst naar het simpele: stroom, schakelaars, kabels. Lees dan de lampjes op het moederbord. Helpt dat niet, dan start je met zo min mogelijk onderdelen en zet je ze één voor één terug. Zo vind je precies het onderdeel dat de fout geeft.", "With a PC that will not start, you do not guess. First look at the simple things: power, switches, cables. Then read the lights on the motherboard. If that does not help, you start with as few parts as possible and put them back one by one. That way you find exactly the part that causes the fault."],
  kaarten: [
    {
      kop: ["Eerst het simpele", "First the simple things"],
      tekst: ["De meeste pc’s die niet starten, hebben iets simpels: de schakelaar op de achterkant van de voeding staat uit, een stekker zit half, of de aan-knop van de kast zit op de verkeerde pinnetjes. Kijk dat altijd eerst na, ook als je zeker weet dat het goed is. Het is geen schande: ook mensen die elke week een pc bouwen, vergeten soms dat schakelaartje. Loop alle stekkers één keer langs en druk ze aan tot je weerstand voelt.", "Most PCs that will not start have something simple. The switch on the back of the power supply is off, a plug is half in, or the power button of the case is on the wrong pins. Always check that first, even if you are sure it is right. It is nothing to be ashamed of: even people who build a PC every week sometimes forget that little switch. Go past all the plugs once and press them until you feel resistance."],
      bouwer: ["Kijk ook naar de twee stroomkabels die vaak vergeten worden: de 8-pins voor de processor linksboven, en de kabels naar de videokaart. Zonder de eerste gaan de ventilatoren soms wel draaien, maar start de processor niet.", "Also check the two power cables that are often forgotten: the 8-pin for the processor at the top left, and the cables to the graphics card. Without the first one the fans sometimes do spin, but the processor does not start."],
      maker: ["Zit de monitorkabel in de videokaart en niet in het moederbord? Met een losse videokaart blijven de aansluitingen op het moederbord vaak zwart. Tik de twee pinnetjes van de aan-knop eens kort aan met een schroevendraaier: start hij dan wel, dan ligt het aan de knop of zijn draadje.", "Is the monitor cable in the graphics card and not in the motherboard? With a separate graphics card the connections on the motherboard often stay black. Briefly touch the two pins of the power button with a screwdriver: if it starts then, the fault is the button or its wire."]
    },
    {
      kop: ["De lampjes lezen", "Reading the lights"],
      tekst: ["Veel moederborden hebben vier lampjes: processor, geheugen, beeld en opstarten. Bij het aanzetten gaan ze om de beurt even aan. Blijft er één branden, dan is daar iets mis. Brandt het lampje van het geheugen, dan begin je bij het geheugen. De lampjes zitten vaak aan de rand van het bord, met kleine letters ernaast. Doe het licht in de kamer even uit, dan zie je ze beter. Brandt er geen enkel lampje, dan komt er waarschijnlijk geen stroom op het bord.", "Many motherboards have four lights: processor, memory, picture and start-up. When switching on they light up briefly in turn. If one stays on, something is wrong there. If the memory light is on, you start with the memory. The lights are often at the edge of the board, with tiny letters next to them. Turn off the light in the room for a moment and you see them better. If none is lit, there is probably no power on the board."],
      bouwer: ["Duurdere moederborden tonen een code van twee tekens, die je opzoekt in de handleiding. Oudere geven piepjes via een klein luidsprekertje. Ook dan staat in de handleiding wat het patroon betekent.", "More expensive motherboards show a two-character code, which you look up in the manual. Older ones give beeps via a small speaker. There too the manual says what the pattern means."],
      maker: ["Het lampje zegt waar het BIOS stopte, niet altijd wat er stuk is. Een geheugenlampje kan ook een slecht zittende processor betekenen, omdat de geheugenregelaar in de processor zit; een kromme pin in de voet geeft precies dat. Bij nieuw geheugen kan het lampje een minuut branden terwijl het BIOS de wachttijden leert.", "The light says where the BIOS stopped, not always what is broken. A memory light can also mean a badly seated processor, because the memory controller is in the processor; a bent pin in the socket gives exactly that. With new memory the light can stay on for a minute while the BIOS learns the waiting times."]
    },
    {
      kop: ["Zo weinig mogelijk", "As little as possible"],
      tekst: ["Helpen de lampjes niet, haal dan alles los wat niet nodig is om te starten: extra schijven, extra geheugen, USB-apparaten, kastlampjes. Laat alleen de processor met koeler, één geheugenlatje en beeld zitten. Start de pc zo wel, dan zit de fout in iets wat je losgehaald hebt. Hoe minder er in zit, hoe minder er schuldig kan zijn. Zo maak je van een grote puzzel een kleine.", "If the lights do not help, disconnect everything that is not needed to start: extra disks, extra memory, USB devices, case lights. Leave only the processor with cooler, one memory stick and picture. If the PC starts like that, the fault is in something you disconnected. The less there is in it, the fewer suspects there are. That turns a big puzzle into a small one."],
      bouwer: ["Heeft de processor zelf beelden, dan kun je ook de videokaart eruit laten en de monitor op het moederbord aansluiten. Zo heb je nog één onderdeel minder dat de fout kan geven.", "If the processor has graphics itself, you can also leave the graphics card out and connect the monitor to the motherboard. That leaves one fewer part that can cause the fault."],
      maker: ["Bouwers testen een nieuw moederbord vaak eerst buiten de kast, op de doos, met alleen het hoogstnodige. Zo sluit je ook kortsluiting uit door een afstandsbusje te veel onder het moederbord. Probeer het ene geheugenlatje ook in de andere sleuf, en daarna het andere latje.", "Builders often test a new motherboard outside the case first, on its box, with only the bare minimum. That also rules out a short circuit from one standoff too many under the motherboard. Also try the one memory stick in the other slot, and then the other stick."]
    },
    {
      kop: ["Eén voor één terug", "Back one by one"],
      tekst: ["Start het kale systeem, zet dan één onderdeel terug en start opnieuw. Werkt het nog, dan het volgende. Zodra hij niet meer start, weet je welk onderdeel het is. Verander nooit twee dingen tegelijk: dan weet je niet welke van de twee het deed. Het voelt traag, maar het is de snelste weg. Wie op de gok van alles omwisselt, is vaak een hele middag bezig en weet aan het eind nog steeds niet wat er aan de hand was.", "Start the bare system, then put one part back and start again. If it still works, the next one. As soon as it no longer starts, you know which part it is. Never change two things at once: then you do not know which of the two did it. It feels slow, but it is the fastest way. People who swap things at random often spend a whole afternoon and at the end still do not know what was wrong."],
      bouwer: ["Schrijf op wat je deed en wat er gebeurde. Na een half uur zoeken weet je anders niet meer welk latje in welke sleuf zat. Een foto met je telefoon voor je iets loshaalt, helpt ook bij het terugzetten.", "Write down what you did and what happened. After half an hour of searching you otherwise no longer know which stick was in which slot. A photo with your phone before you disconnect something also helps when putting it back."],
      maker: ["Heb je een tweede pc of een vriend met dezelfde onderdelen, dan kun je ook ruilen: werkt jouw latje in zijn pc, dan is het latje goed. Een kapot onderdeel valt meestal onder de garantie; houd de doos en de bon bij de hand.", "If you have a second PC or a friend with the same parts, you can also swap: if your stick works in their PC, the stick is fine. A broken part is usually covered by the warranty; keep the box and the receipt to hand."]
    },
    {
      kop: ["Als er geen leven in zit", "When there is no life at all"],
      tekst: ["Gebeurt er helemaal niets, geen lampje en geen ventilator, dan krijgt het moederbord geen stroom. Ligt het niet aan de schakelaar of de knop, dan kan de voeding kapot zijn. Open een voeding nooit zelf: er zit ook na het uittrekken van de stekker nog een gevaarlijke lading in. Controleer ook het stopcontact zelf, met een lamp. Dat klinkt flauw, maar het scheelt soms een nieuwe voeding.", "If nothing at all happens, no light and no fan, the motherboard gets no power. If it is not the switch or the button, the power supply may be broken. Never open a power supply yourself: there is still a dangerous charge inside even after unplugging. Also check the wall socket itself, with a lamp. That sounds silly, but it sometimes saves you a new power supply."],
      bouwer: ["Een voeding kun je testen met een losse voedingstester, of door hem tijdelijk in een andere pc te zetten. Ruikt het verbrand of zie je een bolle condensator op het moederbord, stop dan meteen.", "A power supply can be tested with a separate power supply tester, or by temporarily putting it in another PC. If it smells burnt or you see a swollen capacitor on the motherboard, stop at once."],
      maker: ["Een moederbord dat net nieuw is, kan een BIOS hebben dat jouw nieuwere processor nog niet kent. Dan draait alles, maar komt er geen beeld. De knop om het BIOS vanaf een USB-stick bij te werken werkt zonder processor; daarvoor is hij juist gemaakt.", "A motherboard that is brand new may have a BIOS that does not know your newer processor yet. Then everything runs, but no picture appears. The button to update the BIOS from a USB stick works without a processor; that is exactly what it was made for."]
    },
    {
      kop: ["De instellingen terugzetten", "Resetting the settings"],
      tekst: ["Start de pc niet meer nadat je iets in het BIOS veranderde, bijvoorbeeld het geheugen sneller zette? Dan kun je alle instellingen terugzetten naar hoe ze uit de fabriek kwamen. Op veel moederborden zit daarvoor een knopje of twee pinnetjes die je even met een schroevendraaier verbindt. Je bestanden blijven gewoon staan, want die staan op de schijf en niet in deze chip.", "Does the PC no longer start after you changed something in the BIOS, for example set the memory faster? Then you can reset all settings to how they came from the factory. Many motherboards have a button for that, or two pins that you briefly connect with a screwdriver. Your files stay where they are, because they are on the drive and not in this chip."],
      bouwer: ["Lukt het niet om de instellingen van het BIOS terug te zetten met een knopje of pinnetjes, haal dan de stekker eruit en wip het ronde knoopbatterijtje een paar minuten uit het moederbord. Dat batterijtje houdt de klok en de instellingen bij als de pc uit is. Is het na jaren leeg, dan staat bij elke start de klok weer op een oude datum. Een nieuw batterijtje kost bijna niets.", "If resetting the BIOS settings with a button or pins does not work, unplug the PC and pop the round coin battery out of the motherboard for a few minutes. That little battery keeps the clock and settings when the PC is off. If it is empty after years, the clock goes back to an old date at every start. A new battery costs almost nothing."],
      maker: ["De instellingen van het BIOS terugzetten heet CMOS wissen (clear CMOS). Dat gaat via een CLR_CMOS-jumper, een knop op de achterkant of door de CR2032-knoopcel te verwijderen. Het CMOS-geheugen met realtimeklok (RTC) wordt door die cel gevoed. Veel borden zetten na een mislukte geheugentraining na enkele pogingen zelf veilige standaardwaarden terug.", "Resetting the BIOS settings is called clearing the CMOS. You do it via a CLR_CMOS jumper, a button on the back or by removing the CR2032 coin cell. The CMOS memory with the real-time clock (RTC) is powered by that cell. Many boards restore safe default values by themselves after a few failed memory training attempts."]
    }
  ],
  proef: {
    w: "pcb-start",
    kop: ["Zoeken met een plan", "Searching with a plan"],
    tekst: ["Zet de stappen op volgorde, van het simpelste naar het grondigste.", "Put the steps in order, from the simplest to the most thorough."],
    opdracht: ["Zet alle vijf stappen goed.", "Get all five steps right."]
  },
  vragen: [
    {
      q: ["Het lampje voor het geheugen blijft branden. Waar begin je?", "The memory light stays on. Where do you start?"],
      opts: [
        ["Bij het geheugen: goed aandrukken, één latje, andere sleuf", "With the memory: press in firmly, one stick, another slot"],
        ["Bij de videokaart: een nieuwe versie van het stuurprogramma", "With the graphics card: a new version of the device driver"],
        ["Bij de schijf: het besturingssysteem opnieuw installeren", "With the disk: reinstalling the operating system"],
        ["Bij de kast: alle ventilatoren losmaken en weer vastzetten", "With the case: unscrewing all fans and fixing them again"]
      ],
      a: 0,
      why: ["Het lampje zegt waar het BIOS stopte.", "The light says where the BIOS stopped."]
    },
    {
      q: ["Waarom verander je maar één ding tegelijk?", "Why do you change only one thing at a time?"],
      opts: [
        ["Anders weet je niet welke verandering het verschil maakte", "Otherwise you do not know which change made the difference"],
        ["Omdat het moederbord anders twee keer zoveel stroom gebruikt", "Because otherwise the motherboard uses twice as much power"],
        ["Omdat het BIOS maar één verandering per keer onthoudt", "Because the BIOS only remembers one change at a time"],
        ["Omdat de garantie vervalt bij twee veranderingen tegelijk", "Because the warranty lapses with two changes at once"]
      ],
      a: 0,
      why: ["Eén voor één wijst precies het foute onderdeel aan.", "One by one points exactly to the faulty part."]
    },
    {
      q: ["Zet op volgorde hoe je zoekt als een pc niet start.", "Put in order how you search when a PC will not start."],
      opts: [
        ["Stroom, schakelaars en kabels nakijken", "Check power, switches and cables"],
        ["De lampjes op het moederbord lezen", "Read the lights on the motherboard"],
        ["Starten met zo weinig mogelijk onderdelen", "Start with as few parts as possible"],
        ["Onderdelen één voor één terugzetten", "Put parts back one by one"]
      ],
      why: ["Van simpel naar grondig.", "From simple to thorough."],
      kind: "order"
    }
  ],
  kern: [
    ["Kijk eerst het simpele na: stroom, schakelaars en kabels.", "First check the simple things: power, switches and cables."],
    ["De lampjes op het moederbord zeggen waar het opstarten stopte.", "The lights on the motherboard say where starting up stopped."],
    ["Start met zo weinig mogelijk onderdelen en zet ze één voor één terug.", "Start with as few parts as possible and put them back one by one."]
  ]
});
