import { les } from '../../les';

export default les({
  slug: "app-lijn-voor-lijn",
  titel: ["Lijn voor lijn", "Line by line"],
  doel: ["Ontdek hoe een tv een beeld opbouwt door het lijn voor lijn te tekenen, sneller dan je oog kan volgen.", "Discover how a TV builds a picture by drawing it line by line, faster than your eye can follow."],
  leer: ["Een oude tv schoot een straaltje elektronen op een laag die oplicht. Het straaltje ging lijn voor lijn over het scherm, 625 lijnen in een vijfentwintigste seconde. Schermen van nu tekenen nog steeds rij voor rij.", "An old TV fired a beam of electrons at a layer that lights up. The beam went line by line across the screen, 625 lines in a twenty-fifth of a second. Today’s screens still draw row by row."],
  kaarten: [
    {
      kop: ["Eén puntje tegelijk", "One dot at a time"],
      tekst: ["Een oude tv had achterin een buis die een dun straaltje uitzond. Waar het straaltje de binnenkant van het glas raakte, lichtte een puntje op. Er was maar één straaltje, dus het moest het hele beeld punt voor punt tekenen, van links naar rechts en van boven naar beneden.", "An old TV had a tube at the back that sent out a thin beam. Where the beam hit the inside of the glass, a dot lit up. There was only one beam, so it had to draw the whole picture dot by dot, from left to right and from top to bottom."],
      bouwer: ["Die buis heet een beeldbuis. Het straaltje bestaat uit elektronen. Op het glas zit een laagje stof dat oplicht als er elektronen op vallen. Hoe sterker het straaltje, hoe feller het puntje.", "That tube is called a picture tube. The beam consists of electrons. On the glass sits a layer of material that lights up when electrons fall on it. The stronger the beam, the brighter the dot."],
      maker: ["Spoelen rond de hals van de buis maken een magneetveld dat het straaltje afbuigt: één paar voor links-rechts, één voor boven-onder. Een zaagtandvormige stroom laat het straaltje steeds rustig naar rechts lopen en dan in een flits terugspringen.", "Coils around the neck of the tube make a magnetic field that bends the beam: one pair for left-right, one for up-down. A sawtooth-shaped current makes the beam move calmly to the right and then jump back in a flash."]
    },
    {
      kop: ["625 lijnen", "625 lines"],
      tekst: ["Het straaltje tekende in Europa 625 lijnen onder elkaar, en dat 25 keer per seconde. Elke lijn duurde 64 miljoenste seconde. Zo snel kan je oog niet kijken: je ziet een heel beeld, terwijl er op elk moment maar één puntje oplicht.", "In Europe the beam drew 625 lines one below the other, 25 times per second. Each line took 64 millionths of a second. Your eye cannot look that fast: you see a whole picture, while at any moment only one dot is lit."],
      bouwer: ["Het oplichtende laagje gloeit een heel kort beetje na, en je oog onthoudt licht ook even. Samen maken ze van het ene bewegende puntje een rustig beeld.", "The glowing layer glows on very briefly, and your eye also remembers light for a moment. Together they turn the one moving dot into a steady picture."],
      maker: ["625 lijnen keer 25 beelden is 15 625 lijnen per seconde. Dat ruisje van 15,6 kHz kon je bij oude tv’s soms horen als een hoge piep, omdat de spoelen een beetje meetrilden.", "625 lines times 25 pictures is 15,625 lines per second. You could sometimes hear that 15.6 kHz as a high whine with old TVs, because the coils vibrated along a little."]
    },
    {
      kop: ["Om en om", "Every other one"],
      tekst: ["25 beelden per seconde flikkert. Daarom tekende de tv eerst alle oneven lijnen en daarna alle even lijnen. Zo kwam er 50 keer per seconde een half beeld, en flikkerde het veel minder, zonder dat er meer lijnen nodig waren.", "25 pictures per second flickers. That is why the TV first drew all the odd lines and then all the even lines. That way a half picture came 50 times per second, and it flickered much less, without needing more lines."],
      bouwer: ["Dit heet interliniëren. Het halveerde de flikkering zonder extra ruimte op de zender. Een nadeel: bij snelle beweging staan de twee halve beelden niet op dezelfde plek, en zie je kammetjes aan randen.", "This is called interlacing. It halved the flicker without extra room on the transmitter. A drawback: with fast movement the two half pictures are not in the same place, and you see little combs on edges."],
      maker: ["Moderne schermen tekenen elke lijn in elk beeld. Een oud uitgezonden beeld moet daarom eerst worden omgerekend; een slimme tv raadt de ontbrekende lijnen uit de beweging.", "Modern screens draw every line in every picture. An old broadcast picture therefore has to be converted first; a clever TV guesses the missing lines from the movement."]
    },
    {
      kop: ["Kleur uit drie straaltjes", "Colour from three beams"],
      tekst: ["Een kleurenbuis had drie straaltjes: voor rood, groen en blauw. Op het glas zaten piepkleine rode, groene en blauwe puntjes. Een metalen plaat met gaatjes vlak achter het glas zorgde dat elk straaltje alleen zijn eigen kleur raakte.", "A colour tube had three beams: for red, green and blue. On the glass sat tiny red, green and blue dots. A metal plate with holes right behind the glass made sure each beam only hit its own colour."],
      bouwer: ["Die plaat heet het schaduwmasker. Omdat de straaltjes uit iets andere hoeken komen, vallen ze door hetzelfde gaatje op een ander puntje. Zo had elk pixel al drie lampjes, net als nu.", "That plate is called the shadow mask. Because the beams come from slightly different angles, they fall through the same hole on a different dot. So each pixel already had three lights, just like now."],
      maker: ["Een magneet vlak bij een beeldbuis buigt de straaltjes af, zodat ze op de verkeerde kleur vallen: je ziet dan vlekken. Daarom hadden luidsprekerkasten naast een tv een afgeschermde magneet.", "A magnet close to a picture tube bends the beams, so they hit the wrong colour: you then see blotches. That is why speaker cabinets next to a TV had a shielded magnet."]
    },
    {
      kop: ["Nog steeds rij voor rij", "Still row by row"],
      tekst: ["Een plat scherm heeft geen straaltje meer, maar tekent nog steeds rij voor rij. De beeldchip zet de getallen voor één rij klaar, zet die rij aan, en gaat door naar de volgende. Duizend rijen, zestig keer per seconde.", "A flat screen no longer has a beam, but still draws row by row. The display chip prepares the numbers for one row, switches that row on, and moves on to the next. A thousand rows, sixty times per second."],
      bouwer: ["Elke rij pixels heeft een draad, en elke kolom ook. De chip zet één rijdraad aan en zet op alle kolomdraden tegelijk de spanning voor die rij. Zo zijn er maar duizenden draden nodig in plaats van miljoenen.", "Each row of pixels has a wire, and each column too. The chip switches one row wire on and puts the voltage for that row on all column wires at once. That way only thousands of wires are needed instead of millions."],
      maker: ["Elk pixel heeft een eigen piepklein stroomdeurtje dat de spanning vasthoudt tot de rij weer aan de beurt is. Die laag stroomdeurtjes op glas heet een dunne-filmlaag; hij zit in bijna elk scherm.", "Each pixel has its own tiny valve that holds the voltage until the row gets its turn again. That layer of valves on glass is called a thin-film layer; it is in almost every screen."]
    }
  ],
  proef: {
    w: "lijnVoorLijn",
    kop: ["Teken lijn voor lijn", "Draw line by line"],
    tekst: ["Je bent het straaltje. Zet bij elke lijn de puntjes aan die oplichten, en teken de lijn. Na zes lijnen staat het beeld er.", "You are the beam. For each line, switch on the dots that light up, and draw the line. After six lines the picture is there."],
    opdracht: ["Teken alle zes de lijnen.", "Draw all six lines."]
  },
  vragen: [
    {
      q: ["Hoe tekende een oude tv het beeld?", "How did an old TV draw the picture?"],
      opts: [
        ["Eén straaltje ging lijn voor lijn over het scherm", "One beam went line by line across the screen"],
        ["Alle puntjes lichtten tegelijk op", "All dots lit up at once"],
        ["Een lamp scheen door een dia", "A lamp shone through a slide"],
        ["Het beeld werd op het glas geschilderd", "The picture was painted on the glass"]
      ],
      a: 0,
      why: ["Je oog was te langzaam om het puntje te zien bewegen.", "Your eye was too slow to see the dot moving."]
    },
    {
      q: ["Waarom tekende de tv eerst de oneven en daarna de even lijnen?", "Why did the TV draw the odd lines first and then the even ones?"],
      opts: [
        ["Om minder te flikkeren zonder extra lijnen", "To flicker less without extra lines"],
        ["Om stroom te besparen", "To save power"],
        ["Omdat het straaltje niet anders kon", "Because the beam could not do otherwise"],
        ["Om het beeld scherper te maken", "To make the picture sharper"]
      ],
      a: 0,
      why: ["Zo kwam er 50 keer per seconde een half beeld in plaats van 25 keer een heel.", "That way a half picture came 50 times per second instead of a whole one 25 times."]
    },
    {
      q: ["Waarom heeft een plat scherm geen miljoenen draden?", "Why does a flat screen not have millions of wires?"],
      opts: [
        ["Het zet steeds één rij aan en stuurt alle kolommen tegelijk", "It switches on one row at a time and drives all columns at once"],
        ["Elk pixel heeft een eigen batterijtje en hoeft geen draad", "Each pixel has its own tiny battery and needs no wire"],
        ["Elk pixel krijgt draadloos zijn getal van de beeldchip", "Each pixel gets its number wirelessly from the display chip"],
        ["Eén straaltje achter het glas tekent alle pixels na elkaar", "One beam behind the glass draws all the pixels in turn"]
      ],
      a: 0,
      why: ["Rij voor rij tekenen is ouder dan het platte scherm.", "Drawing row by row is older than the flat screen."]
    }
  ],
  kern: [
    ["Een tv tekent het beeld lijn voor lijn, sneller dan je oog kan volgen.", "A TV draws the picture line by line, faster than your eye can follow."],
    ["Oude tv's tekenden eerst de oneven en dan de even lijnen, tegen het flikkeren.", "Old TVs drew the odd lines first and then the even ones, against flicker."],
    ["Een plat scherm zet steeds één rij aan en stuurt alle kolommen tegelijk.", "A flat screen switches on one row at a time and drives all columns at once."]
  ]
});
