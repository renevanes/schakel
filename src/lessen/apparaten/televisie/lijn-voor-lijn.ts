import { les } from '../../les.ts';

export default les({
  slug: "app-lijn-voor-lijn",
  titel: ["Lijn voor lijn", "Line by line"],
  doel: ["Ontdek hoe een tv een beeld opbouwt door het lijn voor lijn te tekenen, sneller dan je oog kan volgen.", "Discover how a TV builds a picture by drawing it line by line, faster than your eye can follow."],
  leer: ["Een oude tv schoot een straaltje elektronen op een laag die oplicht. Het straaltje ging lijn voor lijn over het scherm, 625 lijnen in een vijfentwintigste seconde. Schermen van nu tekenen nog steeds rij voor rij.", "An old TV fired a beam of electrons at a layer that lights up. The beam went line by line across the screen, 625 lines in a twenty-fifth of a second. Today’s screens still draw row by row."],
  kaarten: [
    {
      kop: ["Eén puntje tegelijk", "One dot at a time"],
      tekst: ["Een oude tv had achterin een buis die een dun straaltje uitzond. Waar het straaltje de binnenkant van het glas raakte, lichtte een puntje op. Er was maar één straaltje, dus het moest het hele beeld punt voor punt tekenen, van links naar rechts en van boven naar beneden. Het is als een vulpen die nooit van het papier gaat, maar dan zo snel dat de bovenste regel nog nagloeit als de onderste klaar is.", "An old TV had a tube at the back that sent out a thin beam. Where the beam hit the inside of the glass, a dot lit up. There was only one beam, so it had to draw the whole picture dot by dot, from left to right and from top to bottom. It is like a fountain pen that never leaves the paper, but so fast that the top line is still glowing when the bottom one is done."],
      bouwer: ["Die buis heet een beeldbuis. Het straaltje bestaat uit elektronen. Op het glas zit een laagje stof dat oplicht als er elektronen op vallen. Hoe sterker het straaltje, hoe feller het puntje.", "That tube is called a picture tube. The beam consists of electrons. On the glass sits a layer of material that lights up when electrons fall on it. The stronger the beam, the brighter the dot."],
      maker: ["Spoelen rond de hals van de buis maken een magneetveld dat het straaltje afbuigt: één paar voor links-rechts, één voor boven-onder. Een zaagtandvormige stroom laat het straaltje steeds rustig naar rechts lopen en dan in een flits terugspringen.", "Coils around the neck of the tube make a magnetic field that bends the beam: one pair for left-right, one for up-down. A sawtooth-shaped current makes the beam move calmly to the right and then jump back in a flash."]
    },
    {
      kop: ["625 lijnen", "625 lines"],
      tekst: ["Het straaltje tekende in Europa 625 lijnen onder elkaar, en dat 25 keer per seconde. Elke lijn duurde 64 miljoenste seconde. Zo snel kan je oog niet kijken: je ziet een heel beeld, terwijl er op elk moment maar één puntje oplicht. Maak je er met je telefoon een filmpje van, dan zie je het wel: er lopen donkere banden over het beeld, omdat je camera op een ander moment kijkt.", "In Europe the beam drew 625 lines one below the other, 25 times per second. Each line took 64 millionths of a second. Your eye cannot look that fast: you see a whole picture, while at any moment only one dot is lit. If you film it with your phone, you do see it: dark bands run over the picture, because your camera looks at a different moment."],
      bouwer: ["Het oplichtende laagje gloeit een heel kort beetje na, en je oog onthoudt licht ook even. Samen maken ze van het ene bewegende puntje een rustig beeld.", "The glowing layer glows on very briefly, and your eye also remembers light for a moment. Together they turn the one moving dot into a steady picture."],
      maker: ["625 lijnen keer 25 beelden is 15 625 lijnen per seconde. Dat ruisje van 15,6 kHz kon je bij oude tv’s soms horen als een hoge piep, omdat de spoelen een beetje meetrilden.", "625 lines times 25 pictures is 15,625 lines per second. You could sometimes hear that 15.6 kHz as a high whine with old TVs, because the coils vibrated along a little."]
    },
    {
      kop: ["Om en om", "Every other one"],
      tekst: ["25 beelden per seconde flikkert. Daarom tekende de tv eerst alle oneven lijnen en daarna alle even lijnen. Zo kwam er 50 keer per seconde een half beeld, en flikkerde het veel minder, zonder dat er meer lijnen nodig waren. Bij snelle bewegingen zag je wel wat rafels, want de twee helften waren niet op hetzelfde moment gemaakt. Een nieuwe tv moet die twee eerst weer netjes in elkaar passen.", "25 pictures per second flickers. That is why the TV first drew all the odd lines and then all the even lines. That way a half picture came 50 times per second, and it flickered much less, without needing more lines. With fast movement you did see some ragged edges, because the two halves were not made at the same moment. A new TV first has to fit the two together neatly again."],
      bouwer: ["Dit heet interliniëren. Het halveerde de flikkering zonder extra ruimte op de zender. Een nadeel: bij snelle beweging staan de twee halve beelden niet op dezelfde plek, en zie je kammetjes aan randen.", "This is called interlacing. It halved the flicker without extra room on the transmitter. A drawback: with fast movement the two half pictures are not in the same place, and you see little combs on edges."],
      maker: ["Moderne schermen tekenen elke lijn in elk beeld. Een oud uitgezonden beeld moet daarom eerst worden omgerekend; een slimme tv raadt de ontbrekende lijnen uit de beweging.", "Modern screens draw every line in every picture. An old broadcast picture therefore has to be converted first; a clever TV guesses the missing lines from the movement."]
    },
    {
      kop: ["Kleur uit drie straaltjes", "Colour from three beams"],
      tekst: ["Een kleurenbuis had drie straaltjes: voor rood, groen en blauw. Op het glas zaten piepkleine rode, groene en blauwe puntjes. Een metalen plaat met gaatjes vlak achter het glas zorgde dat elk straaltje alleen zijn eigen kleur raakte. Kwam je met een magneet bij het scherm, dan bogen de straaltjes af en kreeg het beeld vreemde vlekken. Ga je er met je neus bovenop zitten, dan zie je de losse puntjes.", "A colour tube had three beams: for red, green and blue. On the glass sat tiny red, green and blue dots. A metal plate with holes right behind the glass made sure each beam only hit its own colour. If you brought a magnet near the screen, the beams bent and the picture got strange patches. If you put your nose right up to it, you can see the separate dots."],
      bouwer: ["Die plaat heet het schaduwmasker. Omdat de straaltjes uit iets andere hoeken komen, vallen ze door hetzelfde gaatje op een ander puntje. Zo had elk pixel al drie lampjes, net als nu.", "That plate is called the shadow mask. Because the beams come from slightly different angles, they fall through the same hole on a different dot. So each pixel already had three lights, just like now."],
      maker: ["Een magneet vlak bij een beeldbuis buigt de straaltjes af, zodat ze op de verkeerde kleur vallen: je ziet dan vlekken. Daarom hadden luidsprekerkasten naast een tv een afgeschermde magneet.", "A magnet close to a picture tube bends the beams, so they hit the wrong colour: you then see blotches. That is why speaker cabinets next to a TV had a shielded magnet."]
    },
    {
      kop: ["Nog steeds rij voor rij", "Still row by row"],
      tekst: ["Een plat scherm heeft geen straaltje meer, maar tekent nog steeds rij voor rij. De beeldchip zet de getallen voor één rij klaar, zet die rij aan, en gaat door naar de volgende. Duizend rijen, zestig keer per seconde. Het verschil is dat een pixel nu zijn licht vasthoudt tot de volgende ronde. Daarom flikkert het niet meer, ook al wordt er nog steeds maar één rij tegelijk bijgewerkt.", "A flat screen no longer has a beam, but still draws row by row. The display chip prepares the numbers for one row, switches that row on, and moves on to the next. A thousand rows, sixty times per second. The difference is that a pixel now holds its light until the next round. That is why it no longer flickers, even though still only one row at a time is updated."],
      bouwer: ["Elke rij pixels heeft een draad, en elke kolom ook. De chip zet één rijdraad aan en zet op alle kolomdraden tegelijk de spanning voor die rij. Zo zijn er maar duizenden draden nodig in plaats van miljoenen.", "Each row of pixels has a wire, and each column too. The chip switches one row wire on and puts the voltage for that row on all column wires at once. That way only thousands of wires are needed instead of millions."],
      maker: ["Elk pixel heeft een eigen piepklein stroomdeurtje dat de spanning vasthoudt tot de rij weer aan de beurt is. Die laag stroomdeurtjes op glas heet een dunne-filmlaag; hij zit in bijna elk scherm.", "Each pixel has its own tiny valve that holds the voltage until the row gets its turn again. That layer of valves on glass is called a thin-film layer; it is in almost every screen."]
    },
    {
      kop: ["Een beeld dat inbrandt", "A picture that burns in"],
      tekst: ["Op oude beeldschermen op stations zag je soms vage letters die er niet hoorden: een schim van de vertrektijden, ook als het scherm iets anders liet zien. Het straaltje had jarenlang op dezelfde plekken gebrand en de lichtgevende laag daar versleten. Dat heet inbranden. Daarom kwam de schermbeveiliging: een bewegend plaatje zodra er een tijdje niemand iets deed.", "On old screens at stations you sometimes saw faint letters that did not belong: a ghost of the departure times, even when the screen showed something else. The beam had burned on the same spots for years and worn out the glowing layer there. That is called burn-in. That is where the screen saver came from: a moving picture as soon as nobody had done anything for a while."],
      bouwer: ["Daarom bestonden schermbeveiligingen: bewegende plaatjes die starten als je computer een tijdje niets doet. Ze zorgden dat geen enkele plek steeds hetzelfde liet zien. Nu is het weer een onderwerp, want ook OLED-schermen kunnen inbranden. Die verschuiven daarom ongemerkt het beeld een paar pixels, en dimmen een logo dat lang stilstaat.", "That is why screen savers existed: moving pictures that start when your computer does nothing for a while. They made sure no spot showed the same thing all the time. Now it is a topic again, because OLED screens can burn in too. So they invisibly shift the picture a few pixels, and dim a logo that stays still for a long time."],
      maker: ["Bij een CRT degradeert de fosfor door elektronenbombardement (cathodoluminescente vermoeiing), evenredig met stroom maal tijd. Bij OLED veroudert het organische emissiemateriaal per subpixel, met blauw het snelst. Mitigaties: pixel shift (orbiting), logo-detectie met lokale dimming en compensatiecycli die per subpixel de veroudering meten en bijsturen.", "In a CRT the phosphor degrades through electron bombardment (cathodoluminescent fatigue), proportional to current times time. In OLED the organic emissive material ages per subpixel, with blue fastest. Mitigations: pixel shift (orbiting), logo detection with local dimming and compensation cycles that measure and correct ageing per subpixel."]
    },
    {
      kop: ["Een pistool dat het beeld leest", "A gun that reads the picture"],
      tekst: ["Bij oude spelcomputers kon je met een plastic pistool op eenden op de tv schieten. Het pistool schoot niets. In de loop zat een lichtmetertje. Op het moment dat je de trekker overhaalde, maakte het spel het scherm even zwart, met alleen een wit vlak op de plek van de eend. Zag het pistool wit, dan raakte je. Op een plat scherm werkt die truc niet meer.", "With old games consoles you could shoot at ducks on the TV with a plastic gun. The gun fired nothing. In the barrel sat a small light meter. At the moment you pulled the trigger, the game made the screen black for a moment, with only a white patch where the duck was. If the gun saw white, you hit. On a flat screen this trick no longer works."],
      bouwer: ["Andere spellen gebruikten het straaltje zelf. Het pistool zag het precieze moment waarop het straaltje langs zijn richtpunt kwam. Omdat het spel wist wanneer het straaltje bij welke lijn en pixel was, wist het zo precies waar je mikte. Op een plat scherm werkt dit niet meer, omdat dat het beeld anders en met vertraging tekent.", "Other games used the beam itself. The gun saw the exact moment the beam passed its aiming point. Because the game knew when the beam was at which line and pixel, it knew exactly where you were aiming. On a flat screen this no longer works, because it draws the picture differently and with a delay."],
      maker: ["De NES Zapper gebruikte een fotodiode met een bandfilter rond 15,7 kHz (de lijnfrequentie) en frame-flash-detectie: zwart frame, daarna witte hitboxen per doel. Lightpens en andere lightguns timeden het moment van de scanpositie ten opzichte van H- en V-sync. LCD’s voegen frame-buffering en input lag toe, waardoor de timing niet meer klopt.", "The NES Zapper used a photodiode with a band filter around 15.7 kHz (the line frequency) and frame-flash detection: a black frame, then white hitboxes per target. Light pens and other light guns timed the moment of the scan position relative to H and V sync. LCDs add frame buffering and input lag, so the timing no longer works."]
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
    ["Oude tv’s tekenden eerst de oneven en dan de even lijnen, tegen het flikkeren.", "Old TVs drew the odd lines first and then the even ones, against flicker."],
    ["Een plat scherm zet steeds één rij aan en stuurt alle kolommen tegelijk.", "A flat screen switches on one row at a time and drives all columns at once."]
  ]
});
