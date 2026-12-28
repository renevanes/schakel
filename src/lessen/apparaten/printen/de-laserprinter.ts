import { les } from '../../les.ts';

export default les({
  slug: "app-de-laserprinter",
  titel: ["De laserprinter", "The laser printer"],
  doel: ["Ontdek hoe een printer tekent met licht, en waarom een vel er warm uitkomt.", "Discover how a printer draws with light, and why a sheet comes out warm."],
  leer: ["Een laserprinter gebruikt geen inkt maar poeder. Een lichtstraal tekent de bladzijde op een ronde rol, in lading die je niet ziet. Het poeder (toner) blijft plakken waar de letters staan. Het papier neemt het over, en hete rollen smelten het vast.", "A laser printer uses powder instead of ink. A beam of light draws the page on a round drum, in charge you cannot see. The powder (toner) sticks where the letters are. The paper takes it over, and hot rollers melt it in place."],
  kaarten: [
    {
      kop: ["Plakken zonder lijm", "Sticking without glue"],
      tekst: ["Wrijf met een ballon over je haar en houd hem bij snippers papier. Ze springen ertegenaan. Dat komt door lading die niet weg kan stromen. Een laserprinter doet hetzelfde, maar dan heel precies: hij maakt lading op de plekken waar letters moeten komen. Er komt dus geen druppel inkt aan te pas. Daarom kan zo’n printer maanden stilstaan zonder dat er iets opdroogt, en werkt hij daarna meteen weer.", "Rub a balloon over your hair and hold it near scraps of paper. They jump onto it. That is because of charge that cannot flow away. A laser printer does the same, but very precisely: it creates charge in the places where letters must come. So not a drop of ink is involved. That is why such a printer can stand still for months without anything drying up, and then works again at once."],
      bouwer: ["Dit heet statische elektriciteit. Ongelijke lading trekt elkaar aan, gelijke lading duwt elkaar weg. De printer gebruikt allebei: het poeder wordt aangetrokken door de letters en juist weggeduwd door de rest van de bladzijde.", "This is called static electricity. Unlike charges attract each other, like charges push each other away. The printer uses both: the powder is attracted by the letters and pushed away by the rest of the page."],
      maker: ["In de printer gaat het om honderden volts, maar om heel weinig lading. De kracht op een korreltje is F = q × E, de lading keer de sterkte van het elektrische veld. Een korreltje toner is zo licht dat die kracht makkelijk wint van de zwaartekracht. Bij vochtig weer lekt lading weg en wordt een afdruk soms bleker.", "Inside the printer there are hundreds of volts, but very little charge. The force on a grain is F = q × E, the charge times the strength of the electric field. A grain of toner is so light that this force easily beats gravity. In damp weather charge leaks away and a print sometimes gets paler."]
    },
    {
      kop: ["Tekenen met licht", "Drawing with light"],
      tekst: ["Binnenin draait een gladde rol, zo breed als het papier. Eerst krijgt die rol overal lading. Dan flitst een laserstraal er regel voor regel overheen. Waar licht komt, verdwijnt de lading. Zo staat de hele bladzijde op de rol, maar je ziet er nog niets van. Het is een onzichtbare tekening van lading. De straal zelf staat stil; een snel draaiend spiegeltje laat hem van links naar rechts zwiepen.", "Inside, a smooth drum turns, as wide as the paper. First the drum gets charge everywhere. Then a laser beam flashes across it line by line. Where light falls, the charge disappears. So the whole page is on the drum, but you cannot see it yet. It is an invisible drawing of charge. The beam itself stands still; a fast spinning mirror makes it sweep from left to right."],
      bouwer: ["De rol heet de drum. Hij heeft een laagje dat stroom doorlaat zodra er licht op valt en anders niet. De laser zelf staat stil: een draaiend spiegeltje met een paar vlakken zwiept de straal van links naar rechts. De laser gaat intussen razendsnel aan en uit.", "The coating on this drum lets current through when light falls on it and otherwise does not. The laser itself stands still: a spinning mirror with a few faces sweeps the beam from left to right. Meanwhile the laser switches on and off at great speed."],
      maker: ["Een A4 op 600 dpi telt 4.961 bij 7.016 punten, bijna 35 miljoen. Komt er elke 3 seconden een vel uit, dan zijn dat ruim 2.300 regels per seconde. Een spiegel met 6 vlakken tekent 6 regels per ronde en draait dan ongeveer 390 rondjes per seconde, ruim 23.000 per minuut.", "An A4 at 600 dpi has 4,961 by 7,016 points, almost 35 million. If a sheet comes out every 3 seconds, that is over 2,300 lines per second. A mirror with 6 faces draws 6 lines per turn and then spins about 390 turns per second, over 23,000 per minute."]
    },
    {
      kop: ["Poeder in plaats van inkt", "Powder instead of ink"],
      tekst: ["Nu komt er heel fijn poeder langs de rol. Dat poeder heet toner. Het blijft alleen hangen op de plekken waar de laser is geweest. Daarna rolt het papier erlangs. Dat trekt nog harder, dus het poeder springt over. De letters liggen nu los op het papier. Een rol met een kras zet op elke bladzijde op dezelfde plek een vlekje. Zo kan een monteur aan de afdruk zien welk onderdeel er kapot is.", "Now very fine powder passes the drum. That powder is called toner. It only sticks to the places where the laser has been. Then the paper rolls past. That pulls even harder, so the powder jumps across. The letters now lie loose on the paper. A roller with a scratch puts a mark in the same place on every page. That way an engineer can tell from the print which part is broken."],
      bouwer: ["Toner is vooral plastic, met een kleurstof erin. Het is dus geen gemalen inkt en droogt ook niet uit: een laserprinter die een half jaar stilstond, werkt meteen weer. Na elke ronde veegt een rubber randje de rol schoon en wist een lampje de laatste lading.", "Toner is mostly plastic, with a colouring in it. So it is not ground ink and does not dry out: a laser printer that has stood still for half a year works again at once. After every turn a rubber edge wipes the drum clean and a light erases the last charge."],
      maker: ["Korreltjes toner zijn meestal 5 tot 10 micrometer groot. Bij veel printers is de rol negatief geladen, de toner ook, en ligt er op de belichte plekken bijna geen lading meer: daar kan de toner wel landen. Andere types werken juist met positieve lading. Het principe blijft gelijk, alleen de tekens draaien om.", "Toner grains are usually 5 to 10 micrometres in size. In many printers the drum is negatively charged, the toner too, and the lit places have almost no charge left: there the toner can land. Other types work with positive charge instead. The principle stays the same, only the signs are swapped."]
    },
    {
      kop: ["Vastsmelten met warmte", "Melting it in place"],
      tekst: ["Los poeder veeg je zo weg. Daarom gaat het papier als laatste tussen twee rollen door. Eén daarvan is heel heet. Het plastic in het poeder smelt en trekt in het papier. Daarom voelt een vers vel warm, en vlekt een laserafdruk niet als hij nat wordt. Het opwarmen van die rol is ook waarom de eerste bladzijde even op zich laat wachten. Raak hem niet aan bij het weghalen van vastgelopen papier.", "Loose powder wipes off easily. That is why the paper finally goes between two rollers. One of them is very hot. The plastic in the powder melts and soaks into the paper. That is why a fresh sheet feels warm, and why a laser print does not smudge when it gets wet. Heating that roller is also why the first page takes a while. Do not touch it when you remove jammed paper."],
      bouwer: ["Dat deel heet de smelteenheid (fuser). Na het aanzetten moet hij eerst opwarmen, dus het eerste vel duurt langer. Hij blijft ook na het uitzetten nog lang heet: zit er papier vast, wacht dan even en raak de rollen niet aan. Gebruik geen gewone plakfolie, die kan smelten.", "That part is called the fuser. After switching on it must warm up first, so the first sheet takes longer. It also stays hot long after switching off: if paper is stuck, wait a while and do not touch the rollers. Do not use ordinary plastic film, it may melt."],
      maker: ["De rol is meestal rond de 200 graden. Papier vat pas vlam ver boven de 200 graden en is er in een fractie van een seconde voorbij. Dit verwarmen vraagt het meeste vermogen van de hele printer: even 1.000 watt is normaal, terwijl hij in rust maar een paar watt gebruikt.", "The roller is usually around 200 degrees. Paper only catches fire far above 200 degrees and is past it in a fraction of a second. This heating takes the most power of the whole printer: 1,000 watts for a moment is normal, while at rest it uses only a few watts."]
    },
    {
      kop: ["Inkt of poeder?", "Ink or powder?"],
      tekst: ["Een laserprinter is snel en altijd klaar. Voor veel tekst is hij handig, ook als je maar af en toe print. Een inktprinter is goedkoper om te kopen en maakt mooiere foto’s op glanspapier. Kijk niet alleen naar de prijs van de printer, maar ook naar wat een bladzijde kost. Deel de prijs van een nieuwe vulling door het aantal bladzijden dat erop staat, dan weet je dat meteen.", "A laser printer is fast and always ready. It is handy for lots of text, even if you only print now and then. An inkjet printer is cheaper to buy and makes nicer photos on glossy paper. Do not only look at the price of the printer, but also at what a page costs. Divide the price of a new cartridge by the number of pages stated on it, and you know at once."],
      bouwer: ["Een laserprinter in kleur doet het hele werk vier keer: voor cyaan, magenta, geel en zwart. Vaak zitten er vier rollen achter elkaar en worden de kleuren op een band verzameld. Liggen ze niet precies op elkaar, dan zie je gekleurde randjes langs de letters.", "A colour laser printer does all the work four times: for cyan, magenta, yellow and black. Often there are four drums in a row and the colours are gathered on a belt. If they do not line up exactly, you see coloured edges along the letters."],
      maker: ["Veel kleurenlaserprinters drukken op elk vel bijna onzichtbare gele stipjes af. Burgerrechtenorganisatie EFF ontcijferde in 2005 zo’n patroon: het bevatte datum, tijd en serienummer. Het is bedoeld tegen vals geld, maar het betekent ook dat een afdruk naar één apparaat te herleiden kan zijn.", "Many colour laser printers print almost invisible yellow dots on every sheet. Civil rights organisation EFF decoded such a pattern in 2005: it contained date, time and serial number. It is meant to stop fake money, but it also means that a print may be traced to one machine."]
    }
  ],
  proef: {
    w: "app-de-laserprinter-p",
    kop: ["Proefje: een bladzijde maken", "Try it: making a page"],
    tekst: ["Je drukt op Afdrukken. Wat gebeurt er in de laserprinter na elkaar?", "You press Print. What happens inside the laser printer one after the other?"],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom komt een vel warm uit een laserprinter?", "Why does a sheet come out of a laser printer warm?"],
      opts: [
        ["Hete rollen smolten het poeder vast", "Hot rollers melted the powder in place"],
        ["De laser brandde de letters in het papier", "The laser burned the letters into the paper"],
        ["Het papier wreef lang langs de lade", "The paper rubbed along the tray for long"],
        ["De inkt werd eerst aan de kook gebracht", "The ink was first brought to the boil"]
      ],
      a: 0,
      why: ["De laser raakt het papier nooit. Hij tekent alleen op de rol.", "The laser never touches the paper. It only draws on the drum."]
    },
    {
      q: ["Wat doet de laserstraal precies?", "What exactly does the laser beam do?"],
      opts: [
        ["Hij haalt lading weg op de rol", "It removes charge from the drum"],
        ["Hij smelt de toner op het papier", "It melts the toner onto the paper"],
        ["Hij snijdt het papier op maat", "It cuts the paper to size"],
        ["Hij droogt de natte letters", "It dries the wet letters"]
      ],
      a: 0,
      why: ["Waar het licht komt, verandert de lading. Daar blijft het poeder hangen.", "Where the light falls, the charge changes. That is where the powder sticks."]
    },
    {
      q: ["Je print maar een paar keer per jaar een brief. Waarom past een laserprinter daar goed bij?", "You only print a letter a few times a year. Why does a laser printer suit that well?"],
      opts: [
        ["Poeder kan niet opdrogen zoals inkt", "Powder cannot dry out like ink"],
        ["Poeder wordt in de loop van de tijd vanzelf meer", "Powder grows by itself as time goes by"],
        ["Een laser heeft helemaal geen stroom nodig", "A laser does not need any power at all"],
        ["Het papier hoeft dan niet meer in de lade", "The paper no longer has to be in the tray"]
      ],
      a: 0,
      why: ["Bij een inktprinter die lang stilstaat, raken de gaatjes in de kop verstopt.", "In an inkjet printer that stands still for long, the holes in the head get blocked."]
    }
  ],
  kern: [
    ["De laser tekent de bladzijde in lading op een rol.", "The laser draws the page in charge on a drum."],
    ["Toner is fijn plastic poeder dat aan die lading blijft plakken.", "Toner is fine plastic powder that sticks to that charge."],
    ["Hete rollen smelten het poeder in het papier.", "Hot rollers melt the powder into the paper."]
  ]
});
