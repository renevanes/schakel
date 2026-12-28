import { les } from '../../les.ts';

export default les({
  slug: "app-soorten-batterijen",
  titel: ["Soorten batterijen", "Kinds of batteries"],
  doel: ["Ontdek welke batterij waar in zit, welke je mag opladen en waarom een knoopcel gevaarlijk is om in te slikken.", "Discover which battery goes where, which ones you may charge and why a button cell is dangerous to swallow."],
  leer: ["Een penlite, een knoopcel en een oplaadbare batterij werken allemaal met twee stoffen die elektronen ruilen, maar steeds met andere stoffen. Daardoor verschillen ze in spanning, in hoe lang ze meegaan en in of je ze mag opladen. Lege batterijen gaan allemaal naar de inleverbak.", "An AA battery, a button cell and a rechargeable battery all work with two materials that swap electrons, but each time with different materials. That makes them differ in voltage, in how long they last and in whether you may charge them. Empty batteries all go to the collection bin."],
  kaarten: [
    {
      kop: ["De gewone penlite", "The ordinary AA battery"],
      tekst: ["De meeste batterijen in de winkel zijn wegwerpbatterijen: als ze leeg zijn, zijn ze op. Er zijn goedkope en duurdere. De duurdere, met alkaline op het etiket, gaan in een apparaat dat veel stroom vraagt een paar keer zo lang mee. Voor een klok of een afstandsbediening is de goedkope dus vaak goed genoeg: die vragen bijna niets. Voor een zaklamp of een speelgoedauto betaalt de duurdere zich terug. Meng geen oude en nieuwe door elkaar, want dan gaan ze eerder lekken.", "Most batteries in the shop are single-use: once they are empty, they are finished. There are cheap ones and dearer ones. The dearer ones, with alkaline on the label, last a few times as long in a device that draws a lot of current. For a clock or a remote control the cheap one is often good enough: they ask for almost nothing. For a torch or a toy car the more expensive one pays for itself. Do not mix old and new ones, because then they leak sooner."],
      bouwer: ["In een alkalinebatterij zit tussen het zink en het mangaandioxide een pasta van loog: het tegenovergestelde van een zuur. Die laat de geladen deeltjes makkelijker door dan de pasta in een oude zink-koolstofbatterij, zodat hij meer stroom kan geven.", "In an alkaline battery there is a paste of lye between the zinc and the manganese dioxide: the opposite of an acid. It lets the charged particles through more easily than the paste in an old zinc-carbon battery, so it can give more current."],
      maker: ["Een alkaline-penlite houdt zo’n 2500 milliampère-uur vast, ongeveer 3 wattuur. Tijdens het gebruik zakt de spanning langzaam van 1,5 naar ongeveer 1 volt; daaronder noemt een apparaat hem leeg. Bij een grote stroom haalt hij veel minder, omdat de pasta de deeltjes niet snel genoeg doorlaat.", "An alkaline AA holds about 2500 milliamp-hours, roughly 3 watt-hours. During use the voltage slowly drops from 1.5 to about 1 volt; below that a device calls it empty. With a large current it delivers much less, because the paste does not let the particles through fast enough."]
    },
    {
      kop: ["Knoopcellen", "Button cells"],
      tekst: ["In een horloge, een autosleutel of een weegschaal zit een plat rond batterijtje: een knoopcel. Klein, maar met 3 volt. Houd ze ver weg van kleine kinderen. Een ingeslikte knoopcel kan binnen twee uur een ernstige wond in de keel branden. Ga dan meteen naar de spoedeisende hulp, ook als er nog niets te merken is. Kijk daarom of het klepje van zo’n apparaat met een schroefje vastzit.", "In a watch, a car key or a pair of scales there is a flat round battery: a button cell. Small, but with 3 volts. Keep them well away from young children. A swallowed button cell can burn a serious wound in the throat within two hours. Go straight to the emergency department, even if nothing can be noticed yet. So check that the cover of such a device is held shut with a screw."],
      bouwer: ["Op een knoopcel staat een code, zoals CR2032. De C zegt dat er lithium in zit, de R dat hij rond is. 20 is de breedte in millimeter en 32 de dikte in tienden van een millimeter: 3,2 millimeter.", "A button cell has a code on it, such as CR2032. The C says there is lithium in it, the R that it is round. 20 is the width in millimetres and 32 the thickness in tenths of a millimetre: 3.2 millimetres."],
      maker: ["Een knoopcel in de keel raakt aan twee kanten nat weefsel. Er loopt dan een stroompje door het weefsel, en aan de minkant ontstaat loog die het weefsel wegbrandt. Daarom is juist een volle knoopcel gevaarlijk, en daarom krijgen veel knoopcellen nu een bitter laagje en een verpakking die moeilijk opengaat.", "A button cell in the throat touches moist tissue on two sides. A small current then runs through the tissue, and on the minus side lye forms that burns the tissue away. That is why a full button cell in particular is dangerous, and why many button cells now get a bitter coating and packaging that is hard to open."]
    },
    {
      kop: ["Oplaadbare penlites", "Rechargeable AA batteries"],
      tekst: ["Er zijn ook penlites die je weer kunt opladen, net als een accu. Ze geven 1,2 volt in plaats van 1,5. Toch werken ze in bijna elk apparaat, want een gewone batterij zakt tijdens het gebruik ook al snel onder de 1,5 volt. Eén oplaadbare penlite vervangt honderden wegwerpbatterijen. Je hebt er wel een lader voor nodig, dus het loont vooral bij dingen die je veel gebruikt, zoals een draadloze muis of een spelcontroller.", "There are also AA batteries that you can charge again, just like a rechargeable battery. They give 1.2 volts instead of 1.5. Still they work in almost every device, because an ordinary battery also soon drops below 1.5 volts during use. One rechargeable AA replaces hundreds of single-use batteries. You do need a charger for them, so it pays off mainly with things you use a lot, such as a wireless mouse or a game controller."],
      bouwer: ["Zulke batterijen zijn meestal NiMH: nikkel-metaalhydride. Ze houden ongeveer 2000 milliampère-uur vast. Oude soorten liepen in de la in een paar maanden leeg; de soorten van nu houden na een jaar nog het grootste deel vast.", "Such batteries are usually NiMH: nickel-metal hydride. They hold about 2000 milliamp-hours. Old types ran flat in a drawer within a few months; today’s types still hold most of their charge after a year."],
      maker: ["Een NiMH-cel geeft het grootste deel van de tijd een vlakke 1,2 volt en zakt pas aan het eind snel. Een alkalinebatterij zakt juist geleidelijk. Een apparaat dat aan de spanning afleest hoe vol de batterij is, vergist zich daarom bij een oplaadbare: hij lijkt lang vol en is dan ineens leeg.", "A NiMH cell gives a flat 1.2 volts most of the time and only drops quickly at the end. An alkaline battery drops gradually instead. A device that reads from the voltage how full the battery is therefore gets it wrong with a rechargeable: it seems full for a long time and is then suddenly empty."]
    },
    {
      kop: ["Niet alles mag aan de lader", "Not everything may go on the charger"],
      tekst: ["Laad een gewone wegwerpbatterij nooit op. Binnenin ontstaat dan gas, en de batterij kan gaan lekken of openbarsten. Ook een batterij die vergeten in een apparaat zit, kan na jaren lekken: de witte korst die eruit komt vreet de contacten aan. Haal batterijen uit een apparaat dat je lang niet gebruikt. Op het etiket staat of een batterij opnieuw geladen mag worden. Staat het er niet, doe het dan niet.", "Never charge an ordinary single-use battery. Gas then forms inside, and the battery can start to leak or burst open. A battery forgotten in a device can also leak after years: the white crust that comes out eats away the contacts. Take batteries out of a device you will not use for a long time. The label says whether a battery may be recharged. If it does not say so, do not do it."],
      bouwer: ["Bij een wegwerpbatterij is het ruilen van de stoffen niet netjes terug te draaien. Duw je er toch stroom in, dan wordt het water in de pasta gesplitst in gas, en de druk binnenin stijgt. Een oplaadbare batterij is zo gebouwd dat zijn stoffen wel terug kunnen.", "With a single-use battery the swapping of the materials cannot be wound back neatly. If you push current into it anyway, the water in the paste is split into gas, and the pressure inside rises. A rechargeable battery is built so that its materials can go back."],
      maker: ["De korst is loog uit de pasta die met de lucht heeft gereageerd. Poets hem voorzichtig weg met een wattenstaafje met een beetje azijn, die de loog onschadelijk maakt, en maak de contacten daarna droog. Raak de korst niet met blote handen aan.", "The crust is lye from the paste that has reacted with the air. Clean it off carefully with a cotton bud with a little vinegar, which makes the lye harmless, and dry the contacts afterwards. Do not touch the crust with bare hands."]
    },
    {
      kop: ["Naar de inleverbak", "To the collection bin"],
      tekst: ["Elke batterij hoort in de inleverbak, die in bijna elke supermarkt en bouwmarkt staat. Nooit bij het gewone afval: dan komen de stoffen in de natuur, en een lithiumbatterij kan in de vuilniswagen vlam vatten. Uit ingeleverde batterijen haalt een fabriek de metalen terug, zoals zink, staal, mangaan en nikkel. Zet thuis een potje neer voor de lege, dan neem je ze in één keer mee.", "Every battery belongs in the collection bin, found in almost every supermarket and hardware shop. Never in the ordinary rubbish: then the materials end up in nature, and a lithium battery can catch fire in the bin lorry. From returned batteries a factory gets the metals back, such as zinc, steel, manganese and nickel. Keep a jar at home for the empty ones, and take them all in one go."],
      bouwer: ["Plak bij een lithiumbatterij en een blokbatterij van 9 volt de polen af met een stukje plakband. In de inleverbak kunnen twee polen elkaar anders raken; dan loopt er stroom en worden ze warm.", "With a lithium battery and a 9-volt block battery, tape over the terminals with a bit of sticky tape. In the collection bin two terminals can otherwise touch; then current flows and they get warm."],
      maker: ["In de fabriek worden de batterijen eerst op soort gesorteerd, want elke soort vraagt een eigen aanpak. Zink en staal worden gesmolten en opnieuw gebruikt. Europese regels schrijven voor dat eind 2027 minstens 63 procent van alle kleine batterijen die verkocht worden ook weer wordt ingeleverd.", "In the factory the batteries are first sorted by type, because each type needs its own approach. Zinc and steel are melted and used again. European rules require that by the end of 2027 at least 63 percent of all small batteries sold are also handed in again."]
    },
    {
      kop: ["Een batterij die even inzakt", "A battery that sags for a moment"],
      tekst: ["Een batterij geeft niet altijd zijn volle spanning. Vraagt een apparaat ineens veel stroom, zoals een flitser of een speelgoedauto die optrekt, dan zakt de spanning even in. In de batterij zit namelijk ook een kleine rem. Hoe meer stroom er loopt, hoe meer spanning die rem opslokt. Een goedkope batterij heeft een grotere rem en zakt daardoor sneller in.", "A battery does not always give its full voltage. If a device suddenly asks for a lot of current, like a flash or a toy car accelerating, the voltage sags for a moment. Inside the battery there is also a small brake. The more current flows, the more voltage that brake swallows. A cheap battery has a bigger brake and therefore sags faster."],
      bouwer: ["Die rem heet de inwendige weerstand. Oplaadbare penlites hebben er heel weinig, daarom werken ze goed in apparaten die veel stroom vragen, ondanks hun lagere spanning. Een batterij die bijna leeg is, heeft een veel grotere rem.", "That brake is called the internal resistance. Rechargeable AA batteries have very little of it, which is why they work well in devices that need a lot of current, despite their lower voltage. A battery that is almost empty has a much bigger brake."],
      maker: ["Een alkalinecel heeft vers zo’n 0,1 tot 0,3 ohm, een NiMH-cel ongeveer 0,02 tot 0,05. Bij 2 ampère verliest de alkalinecel dus tot 0,6 volt, de NiMH-cel maar 0,1. Daarom levert een NiMH-cel in een flitser meer flitsen, terwijl een alkalinecel in een klok die weinig vraagt juist langer meegaat.", "A fresh alkaline cell has about 0.1 to 0.3 ohm, a NiMH cell about 0.02 to 0.05. At 2 amperes the alkaline cell therefore loses up to 0.6 volts, the NiMH cell only 0.1. That is why a NiMH cell gives more flashes in a flash unit, while an alkaline cell lasts longer in a clock that needs little."]
    },
    {
      kop: ["Wat er na de inleverbak gebeurt", "What happens after the collection box"],
      tekst: ["Ingeleverde batterijen gaan naar een sorteerbedrijf. Daar worden ze per soort gescheiden, met magneten, met de hand en met camera’s. Daarna worden ze in een fabriek verhit of opgelost, zodat de metalen eruit komen: zink, mangaan, nikkel, kobalt en lithium. Die metalen worden weer gebruikt, soms zelfs in nieuwe batterijen. Zo hoeft er minder uit de grond gehaald te worden.", "Returned batteries go to a sorting company. There they are separated by type, with magnets, by hand and with cameras. Then they are heated or dissolved in a factory, so the metals come out: zinc, manganese, nickel, cobalt and lithium. Those metals are used again, sometimes even in new batteries. That way less has to be taken from the ground."],
      bouwer: ["Lithiumaccu’s zijn lastig: ze kunnen nog lading bevatten en in brand vliegen in een vuilniswagen of in de sorteerhal. Daarom plak je de polen van grotere accu’s af voor je ze inlevert. Steeds meer branden in afvalbedrijven komen door weggegooide accu’s.", "Lithium batteries are tricky: they can still hold charge and catch fire in a rubbish truck or in the sorting hall. That is why you tape over the terminals of larger batteries before returning them. More and more fires at waste companies are caused by thrown-away batteries."],
      maker: ["Lithium-ion-cellen worden ontladen en vermalen tot zwarte massa (black mass), waaruit metalen via smelten (pyrometallurgie) of oplossen in zuur (hydrometallurgie) worden teruggewonnen. De Europese batterijverordening eist vanaf 2031 minstens 80 procent terugwinning van lithium en een minimumaandeel gerecycled materiaal in nieuwe accu’s.", "Lithium-ion cells are discharged and ground into black mass, from which metals are recovered by smelting (pyrometallurgy) or dissolving in acid (hydrometallurgy). The European battery regulation requires at least 80 percent recovery of lithium from 2031 and a minimum share of recycled material in new batteries."]
    }
  ],
  proef: {
    w: "opladenMag",
    kop: ["Mag hij aan de lader?", "May it go on the charger?"],
    tekst: ["Kies bij elke batterij of je hem mag opladen.", "For each battery, choose whether you may charge it."],
    opdracht: ["Kies bij alle zes goed.", "Choose correctly for all six."]
  },
  vragen: [
    {
      q: ["Waarom werkt een oplaadbare penlite van 1,2 volt toch in de meeste apparaten?", "Why does a rechargeable 1.2-volt AA still work in most devices?"],
      opts: [
        ["Een gewone batterij zakt bij gebruik ook onder 1,5 volt", "An ordinary battery also drops below 1.5 volts in use"],
        ["Het apparaat zet er zelf een halve volt bij", "The device adds half a volt by itself"],
        ["Een oplaadbare geeft meer stroom, en dat vult het gat", "A rechargeable gives more current, which fills the gap"],
        ["Na het opladen geeft hij eerst even 1,5 volt", "After charging it first gives 1.5 volts for a while"]
      ],
      a: 0,
      why: ["Apparaten werken door tot ongeveer 1 volt per cel.", "Devices keep working down to about 1 volt per cell."]
    },
    {
      q: ["Waarom is een ingeslikte knoopcel zo gevaarlijk?", "Why is a swallowed button cell so dangerous?"],
      opts: [
        ["Er loopt stroom door nat weefsel, en dat maakt loog die brandt", "Current runs through moist tissue, making lye that burns"],
        ["Het lithium erin wordt giftig zodra het in je maag komt", "The lithium inside turns poisonous once it reaches your stomach"],
        ["Hij zet in je buik uit doordat er gas in ontstaat", "It swells up in your belly because gas forms inside"],
        ["De scherpe rand snijdt de keel open bij het slikken", "The sharp edge cuts the throat open when swallowing"]
      ],
      a: 0,
      why: ["Ga daarom meteen naar de spoedeisende hulp, ook als er nog niets te merken is.", "So go straight to the emergency department, even if nothing can be noticed yet."]
    },
    {
      q: ["Waarom mag je een gewone wegwerpbatterij niet opladen?", "Why may you not charge an ordinary single-use battery?"],
      opts: [
        ["Er ontstaat gas binnenin, en hij kan lekken of openbarsten", "Gas forms inside, and it can leak or burst open"],
        ["De lader geeft hem dan te veel spanning voor het apparaat", "The charger then gives it too much voltage for the device"],
        ["Hij wordt dan zwaarder en past niet meer in het vakje", "It then gets heavier and no longer fits in the slot"],
        ["Het kan wel, maar het kost meer stroom dan hij teruggeeft", "It can be done, but it costs more power than it gives back"]
      ],
      a: 0,
      why: ["Zijn stoffen zijn niet gemaakt om terug te gaan.", "Its materials are not made to go back."]
    }
  ],
  kern: [
    ["Batterijen verschillen in hun stoffen, en daardoor in spanning en in of je ze mag opladen.", "Batteries differ in their materials, and so in voltage and in whether you may charge them."],
    ["Een ingeslikte knoopcel brandt binnen twee uur een wond: meteen naar de spoedeisende hulp.", "A swallowed button cell burns a wound within two hours: go straight to the emergency department."],
    ["Alle batterijen gaan naar de inleverbak, zodat de metalen terugkomen.", "All batteries go to the collection bin, so the metals come back."]
  ]
});
