import { les } from '../../les.ts';

export default les({
  slug: "maak-een-kastje",
  titel: ["Een kastje eromheen", "A case around it"],
  doel: ["Ontdek waarom een goed kastje meer is dan een doosje, en hoe je zorgt dat alles past.", "Discover why a good case is more than a box, and how to make sure everything fits."],
  leer: ["Een kastje beschermt je elektronica, en jou ertegen. Je meet alles op, telt er een beetje ruimte bij op en denkt aan stekkers, warmte en radio. Maak eerst een versie van karton. Daarna kies je: kopen en gaten boren, platen snijden of printen in 3D.", "A case protects your electronics, and you from them. You measure everything, add a bit of space and think of plugs, heat and radio. Make a version of cardboard first. Then you choose: buying one and drilling holes, cutting sheets or printing in 3D."],
  kaarten: [
    {
      kop: ["Wat een kastje allemaal doet", "Everything a case does"],
      tekst: ["Een losse printplaat op tafel is kwetsbaar. Er valt een paperclip op en er is kortsluiting. Iemand trekt aan het snoer en er breekt iets af. Een kastje houdt spullen, stof en vingers weg. En ineens ziet je bouwwerk eruit als een echt apparaat. Ook handig: met een kastje leg je vast waar de knop zit en welke kant boven is. Zo kan iemand anders het gebruiken zonder dat jij erbij staat.", "A loose circuit board on a table is vulnerable. A paper clip falls on it and there is a short circuit. Someone pulls the cable and something breaks off. A case keeps things, dust and fingers away. And suddenly your creation looks like a real device. Another benefit: a box fixes where the button is and which side is up. That way someone else can use it without you standing by."],
      bouwer: ["Schrijf eerst op waar het apparaat komt. In de badkamer is het vochtig, in de tuin regent het, in een tas valt het wel eens. Daar hoort steeds een ander kastje bij. Denk ook aan het snoer: maak er een klem of knoop in, zodat trekken nooit op de plaat terechtkomt.", "First write down where the device will go. In the bathroom it is damp, in the garden it rains, in a bag it gets dropped now and then. Each needs a different case. Think of the cable too: add a clamp or a knot, so that pulling never reaches the board."],
      maker: ["Hoe dicht een kast is, staat in de IP-code. Het eerste cijfer gaat over stof, het tweede over water. IP20 houdt alleen vingers tegen, IP54 kan tegen spatten, IP67 een half uur onder een meter water. De afdichting is zo goed als de zwakste plek: meestal de kabeldoorvoer.", "How tight a case is, is given by the IP code. The first digit is about dust, the second about water. IP20 only keeps fingers out, IP54 withstands splashes, IP67 half an hour under one metre of water. The seal is only as good as the weakest spot: usually the cable entry."]
    },
    {
      kop: ["Meten en een beetje erbij", "Measure and add a little"],
      tekst: ["Meet je printplaat: lengte, breedte en vooral de hoogte van het hoogste onderdeel. Maak het kastje daarna een klein beetje groter. Precies passend past nooit. Een halve millimeter ruimte aan elke kant is een goed begin. Vergeet de stekker niet, want die steekt uit. Leg alles eens naast elkaar op een vel papier en trek er een lijn omheen, dan zie je meteen hoe groot het echt wordt.", "Measure your circuit board: length, width and above all the height of the tallest part. Then make the case a little bigger. An exact fit never fits. Half a millimetre of space on each side is a good start. Do not forget the plug, because it sticks out. Lay everything side by side on a sheet of paper and draw a line around it, and you will see at once how big it will really be."],
      bouwer: ["Dat beetje extra heet speling. Elke maker en elke machine zit er een tikje naast. Met een schuifmaat meet je op een tiende millimeter. Meet ook waar de gaten komen, steeds vanaf dezelfde hoek, anders tellen kleine foutjes op.", "That little extra is called clearance. Every maker and every machine is slightly off. With a caliper you measure to a tenth of a millimetre. Also measure where the holes go, always from the same corner, otherwise small errors add up."],
      maker: ["Een gewone 3D-printer zit er zo’n 0,1 tot 0,3 millimeter naast. Voor delen die schuiven neem je 0,3 millimeter speling per kant, voor delen die klemmen rond 0,1. Een schroefgat voor M3 maak je 3,2 tot 3,4 millimeter. Vier maten op rij met elk 0,2 fout geven samen tot 0,8 millimeter.", "An ordinary 3D printer is about 0.1 to 0.3 millimetres off. For parts that slide you take 0.3 millimetres of clearance per side, for parts that clamp around 0.1. You make a screw hole for M3 3.2 to 3.4 millimetres. Four sizes in a row, each 0.2 off, give up to 0.8 millimetres together."]
    },
    {
      kop: ["Eerst van karton", "First in cardboard"],
      tekst: ["Maak je kastje eerst van karton of een oude doos. Dat kost een kwartier. Je merkt meteen dat de knop onhandig zit, dat het snoer aan de verkeerde kant komt of dat je de printplaat er niet meer uit krijgt. Zo’n fout in karton is grappig, in plastic is het zonde. Doe er ook echt alles in en gebruik het een dag. Pas dan voel je of hij goed staat, en of je bij de knop kunt zonder hem om te gooien.", "Make your case first from cardboard or an old box. That takes a quarter of an hour. You notice at once that the button is in an awkward place, that the cable comes out on the wrong side or that you cannot get the board out any more. Such a mistake in cardboard is funny, in plastic it is a waste. Really put everything in it and use it for a day. Only then do you feel whether it stands well, and whether you can reach the button without knocking it over."],
      bouwer: ["Zo’n proefversie heet een prototype. Laat ook iemand anders het vasthouden, zonder uitleg. Waar pakt die het vast? Welke knop drukt die eerst in? Let daarna op hoe het open moet: je wilt er later bij kunnen voor een nieuwe batterij.", "Such a trial version is called a prototype. Let someone else hold it too, without explanation. Where do they grab it? Which button do they press first? Then think about how it opens: later you want to reach inside for a new battery."],
      maker: ["Werk in rondes met elk één vraag: past het (karton), voelt het goed (snelle print), houdt het (goede print of echt materiaal). Bewaar de maten als getallen in je ontwerp, zodat je printplaat van 50 naar 60 millimeter kan zonder dat je alles opnieuw tekent.", "Work in rounds with one question each: does it fit (cardboard), does it feel right (quick print), does it hold (good print or real material). Keep the sizes as numbers in your design, so your circuit board can go from 50 to 60 millimetres without redrawing everything."]
    },
    {
      kop: ["Kopen, snijden of printen", "Buying, cutting or printing"],
      tekst: ["Er zijn drie makkelijke manieren. Je koopt een plastic doosje en boort er gaten in. Je laat platen hout of kunststof uitsnijden met een laser en klikt ze in elkaar. Of je tekent het op de computer en een 3D-printer bouwt het laagje voor laagje op. Voor één stuk is een doosje kopen vaak het vlugst. Wil je er meer, of een vreemde vorm, dan loont het om te tekenen.", "There are three easy ways. You buy a plastic box and drill holes in it. You have sheets of wood or plastic cut by a laser and click them together. Or you draw it on the computer and a 3D printer builds it layer by layer. For a single one, buying a box is often quickest. If you want more, or an odd shape, it pays to draw it."],
      bouwer: ["Kopen is het snelst en vaak het stevigst. Snijden is precies en mooi, maar alleen in platte vlakken. Printen kan elke vorm aan, maar duurt uren per stuk. In een bibliotheek of makerplaats in de buurt mag je zulke machines vaak gebruiken, met hulp erbij.", "Buying is fastest and often sturdiest. Cutting is precise and beautiful, but only in flat pieces. Printing can handle any shape, but takes hours per piece. In a library or makerspace nearby you may often use such machines, with help."],
      maker: ["Materiaal telt mee. PLA wordt al rond 60 graden zacht en is dus niets voor in een auto in de zon; PETG houdt het tot zo’n 80 graden. PVC mag nooit onder een laser, want daar komt giftig gas bij vrij dat in je longen zoutzuur vormt. Bij duizenden stuks wint spuitgieten: een dure mal, dan centen per stuk.", "The material counts too. PLA already gets soft around 60 degrees and so is no good in a car in the sun; PETG lasts to about 80 degrees. PVC must never go under a laser, because it releases a toxic gas that forms hydrochloric acid in your lungs. For thousands of pieces injection moulding wins: an expensive mould, then cents each."]
    },
    {
      kop: ["Warmte en radio moeten erdoor", "Heat and radio must get through"],
      tekst: ["Sommige dingen moeten juist wel door het kastje. Warmte bijvoorbeeld: een printplaat die op tafel lauw is, wordt in een dicht doosje heet. Maak onderin en bovenin gaatjes, dan stroomt de lucht vanzelf. En een doosje van metaal houdt de wifi tegen. Ook een sensor moet naar buiten kunnen kijken: een thermometer in een dicht doosje meet alleen hoe warm het doosje is.", "Some things must actually get through the case. Heat for example: a board that is lukewarm on the table gets hot in a closed box. Make holes at the bottom and the top, then the air flows by itself. And a metal box blocks the wifi. A sensor must be able to look out too: a thermometer in a closed box only measures how warm the box is."],
      bouwer: ["Denk ook na over de plek van een sensor. Zit een thermometer naast een warme chip, dan meet je de chip en niet de kamer. Zet hem buiten het kastje of in een hoekje met eigen luchtgaten, ver van de voeding. Een lichtsensor heeft een venstertje nodig.", "Think about the place of a sensor too. If a thermometer sits next to a warm chip, you measure the chip and not the room. Put it outside the case or in a corner with its own air holes, far from the power supply. A light sensor needs a little window."],
      maker: ["Reken ruw: een klein gesloten doosje warmt op met zo’n 10 tot 20 graden per watt. Gebruikt je bordje 0,5 watt, dan is het binnen al 5 tot 10 graden warmer dan buiten. Metaal werkt als kooi van Faraday; gebruik dan een antenne buiten de kast, met een kabeltje.", "A rough sum: a small closed box warms up by about 10 to 20 degrees per watt. If your board uses 0.5 watts, it is already 5 to 10 degrees warmer inside than outside. Metal works as a Faraday cage; then use an antenna outside the case, with a small cable."]
    }
  ],
  proef: {
    w: "maak-een-kastje-p",
    kop: ["Proefje: past dit kastje erbij?", "Try it: does this case fit?"],
    tekst: ["Bij elk plan: is het een goed idee, of gaat het mis?", "For each plan: is it a good idea, or does it go wrong?"],
    opdracht: ["Kies of het plan goed is of beter kan.", "Choose whether the plan is good or could be better."]
  },
  vragen: [
    {
      q: ["Waarom maak je een kastje een klein beetje groter dan de printplaat?", "Why do you make a case a little bigger than the circuit board?"],
      opts: [
        ["Elke maat zit er een tikje naast", "Every size is slightly off"],
        ["De plaat groeit door de stroom", "The board grows from the current"],
        ["Dan weegt het kastje minder", "Then the case weighs less"],
        ["Dan gaat de wifi sneller", "Then the wifi gets faster"]
      ],
      a: 0,
      why: ["Plaat en kastje hebben allebei kleine afwijkingen. Zonder speling past het net niet.", "Board and case both have small deviations. Without clearance it just does not fit."]
    },
    {
      q: ["Je thermometer geeft in zijn kastje steeds te veel graden aan. Wat is de waarschijnlijkste reden?", "Your thermometer keeps showing too many degrees in its case. What is the most likely reason?"],
      opts: [
        ["Hij meet de warmte van de chip", "It measures the heat of the chip"],
        ["Het kastje heeft de verkeerde kleur", "The case has the wrong colour"],
        ["De schroeven zitten te los", "The screws in the case are too loose"],
        ["Het snoer is veel te lang", "The cable is far too long"]
      ],
      a: 0,
      why: ["In een dicht doosje blijft de warmte van de chip hangen. Zet de sensor apart, met luchtgaten.", "In a closed box the heat of the chip stays. Put the sensor apart, with air holes."]
    },
    {
      q: ["Welke twee dingen ontdek je al met een kastje van karton?", "Which two things do you already discover with a cardboard case?"],
      opts: [
        ["Of de knoppen op een handige plek zitten", "Whether the buttons are in a handy place"],
        ["Of de stekker er goed in kan", "Whether the plug can go in properly"],
        ["Of het kastje tegen een jaar regen kan", "Whether the case can take a year of rain"],
        ["Of het plastic zacht wordt in de zon", "Whether the plastic gets soft in the sun"]
      ],
      a: [0, 1],
      why: ["Vorm en plek test je met karton. Voor regen en zon heb je het echte materiaal nodig.", "You test shape and place with cardboard. For rain and sun you need the real material."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een kastje beschermt de elektronica, en houdt vingers en water weg.", "A case protects the electronics, and keeps fingers and water away."],
    ["Meet alles op en tel er een beetje speling bij.", "Measure everything and add a bit of clearance."],
    ["Warmte en wifi moeten juist wel door het kastje heen kunnen.", "Heat and wifi must be able to get through the case."]
  ]
});
