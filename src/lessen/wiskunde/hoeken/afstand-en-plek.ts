import { les } from '../../les.ts';

export default les({
  slug: "wis-afstand-en-plek",
  titel: ["Een plek is een paar getallen", "A place is a few numbers"],
  doel: ["Ontdek hoe een kaart, een spel en een robot met twee getallen een plek aangeven, en hoe je daaruit de afstand rekent.", "Discover how a map, a game and a robot give a place with two numbers, and how you work out the distance from them."],
  leer: ["Twee getallen zeggen waar iets op een vlak ligt, drie waar het in de ruimte hangt. De kortste afstand tussen twee plekken is de schuine zijde van een rechthoekige driehoek, en die reken je uit met de stelling van Pythagoras.", "Two numbers say where something is on a flat surface, three where it is in space. The shortest distance between two places is the slanted side of a right-angled triangle, and you work that out with Pythagoras’ theorem."],
  kaarten: [
    {
      kop: ["Zoveel opzij, zoveel omhoog", "So far across, so far up"],
      tekst: ["Hoe vertel je iemand waar een stip op een blad staat? Wijzen helpt niet aan de telefoon. Wat wel werkt is tellen vanuit een hoek: vier naar rechts, drie omhoog. Die twee getallen samen horen bij precies één plek. Ze heten coördinaten. Een kaart gebruikt ze, een schaakbord doet het met een letter en een cijfer, en elk puntje op je scherm heeft er ook een paar. Een muisklik is voor de computer niets anders dan twee getallen.", "How do you tell someone where a dot is on a sheet of paper? Pointing does not help on the phone. What does work is counting from a corner: four to the right, three up. Those two numbers together belong to exactly one place. They are called coordinates. A map uses them, a chessboard does it with a letter and a digit, and every dot on your screen has a pair too. To the computer a mouse click is nothing but two numbers."],
      bouwer: ["Het eerste getal heet x en gaat opzij, het tweede heet y en gaat omhoog. Je schrijft ze als (4, 3). Bij een scherm begint het tellen linksboven, dus daar wordt y juist groter als je naar beneden gaat.", "The first number is called x and goes sideways, the second is called y and goes up. You write them as (4, 3). On a screen counting starts at the top left, so there y gets larger as you go down."],
      maker: ["Een beeld van 1.920 breed zit in het geheugen als één lange rij. Het puntje (x, y) staat daar op plaats y × 1.920 + x. Voor (4, 3) is dat 3 × 1.920 + 4 = 5.764. Zo wordt een plek één adres.", "A picture 1,920 wide sits in memory as one long row. The dot (x, y) is there at position y × 1,920 + x. For (4, 3) that is 3 × 1,920 + 4 = 5,764. That is how a place becomes one address."]
    },
    {
      kop: ["De kortste weg is schuin", "The shortest way is slanted"],
      tekst: ["Loop je langs twee zijden van een grasveld van 40 bij 30 meter, dan leg je 70 meter af. Steek je schuin over, dan is het korter. Maar hoeveel? Een oude regel geeft het antwoord. Neem beide zijden keer zichzelf: 40 × 40 is 1.600 en 30 × 30 is 900. Samen is dat 2.500. Zoek nu het getal dat keer zichzelf 2.500 is, en dat is 50. Schuin is dus 50 meter: 20 meter minder dan omlopen.", "If you walk along two sides of a lawn of 40 by 30 metres, you cover 70 metres. If you cross at a slant, it is shorter. But by how much? An old rule gives the answer. Take both sides times themselves: 40 × 40 is 1,600 and 30 × 30 is 900. Together that is 2,500. Now find the number that times itself is 2,500, and that is 50. So the slanted way is 50 metres: 20 metres less than walking round."],
      bouwer: ["Dit is de stelling van Pythagoras. Hij geldt alleen als de hoek tussen de twee zijden recht is. Een metselaar draait het om: is de schuine kant van 3 bij 4 meter precies 5, dan staat de muur haaks.", "This is Pythagoras’ theorem. It only holds if the angle between the two sides is a right angle. A bricklayer turns it round: if the slanted side of 3 by 4 metres is exactly 5, the wall is square."],
      maker: ["In formule: a² + b² = c², dus c = √(a² + b²). Het maakt niet uit in welke volgorde je a en b neemt. Een scherm van 1.280 bij 960 heeft schuin √(1.280² + 960²) = 1.600 puntjes.", "As a formula: a² + b² = c², so c = √(a² + b²). It does not matter in which order you take a and b. A screen of 1,280 by 960 has √(1,280² + 960²) = 1,600 dots along its diagonal."]
    },
    {
      kop: ["Afstand tussen twee stippen", "Distance between two dots"],
      tekst: ["In een spel staat jouw figuur op (2, 1) en een schat op (8, 9). Hoe ver is dat? Kijk eerst hoeveel het verschilt: 6 opzij en 8 omhoog. Daar past precies zo’n driehoek onder. 6 × 6 plus 8 × 8 is 36 plus 64, dus 100, en de afstand is 10. Een spel doet deze som duizenden keren per seconde: is de vijand dichtbij genoeg, raakt de bal de muur, hoor je de voetstappen? Bijna alles in een spel begint met een afstand.", "In a game your character is at (2, 1) and a treasure at (8, 9). How far is that? First see how much it differs: 6 across and 8 up. Exactly such a triangle fits underneath. 6 × 6 plus 8 × 8 is 36 plus 64, so 100, and the distance is 10. A game does this sum thousands of times a second: is the enemy close enough, does the ball hit the wall, can you hear the footsteps? Almost everything in a game starts with a distance."],
      bouwer: ["Of je van links naar rechts telt of andersom maakt niet uit. Een verschil van min 6 keer zichzelf is ook 36. Daarom klopt de afstand altijd, vanaf welke kant je ook begint.", "Whether you count from left to right or the other way round does not matter. A difference of minus 6 times itself is also 36. That is why the distance is always right, whichever side you start from."],
      maker: ["d = √((x₂ − x₁)² + (y₂ − y₁)²). Een wortel kost de chip relatief veel tijd. Wil je alleen weten of iets binnen 10 ligt, dan vergelijk je liever d² met 100. Het antwoord is hetzelfde, zonder wortel.", "d = √((x₂ − x₁)² + (y₂ − y₁)²). A square root takes the chip a relatively long time. If you only want to know whether something is within 10, you compare d² with 100 instead. The answer is the same, without a root."]
    },
    {
      kop: ["Van drie afstanden naar een plek", "From three distances to a place"],
      tekst: ["Het kan ook andersom. Stel dat je alleen weet dat je 5 kilometer van een zendmast bent. Dan kun je overal op een cirkel rond die mast staan. Weet je ook de afstand tot een tweede mast, dan blijven er twee plekken over: waar de cirkels elkaar kruisen. Een derde mast kiest er één. Zo vindt een telefoon zijn plek, met masten, wifi of satellieten. Hij meet geen plek, maar afstanden, en rekent de rest uit.", "It also works the other way round. Suppose you only know that you are 5 kilometres from a phone mast. Then you can be anywhere on a circle around that mast. If you also know the distance to a second mast, two places are left: where the circles cross. A third mast picks one. That is how a phone finds its place, with masts, wifi or satellites. It does not measure a place, but distances, and works out the rest."],
      bouwer: ["Dit heet trilateratie. Met satellieten zijn het geen cirkels maar bollen, en is er een vierde nodig omdat het klokje in je telefoon niet precies genoeg loopt. Meer afstanden maken het antwoord steeds beter.", "This is called trilateration. With satellites they are not circles but spheres, and a fourth is needed because the clock in your phone is not precise enough. More distances make the answer better and better."],
      maker: ["Mast A staat op (0, 0) met afstand 5, mast B op (8, 0) met afstand 5. Uit x² + y² = 25 en (x − 8)² + y² = 25 volgt x = 4 en y = 3 of −3. Een derde mast op (4, 10) met afstand 7 kiest y = 3.", "Mast A is at (0, 0) with distance 5, mast B at (8, 0) with distance 5. From x² + y² = 25 and (x − 8)² + y² = 25 follows x = 4 and y = 3 or −3. A third mast at (4, 10) with distance 7 picks y = 3."]
    },
    {
      kop: ["Er komt een richting bij", "One more direction"],
      tekst: ["Een drone vliegt niet op een plat vlak. Voor hem is er een derde getal nodig: de hoogte. Met drie getallen leg je elke plek in een kamer vast. De regel voor afstand blijft gewoon werken, je telt er alleen één ding bij op. Een kast van 2 meter breed, 1 meter diep en 2 meter hoog heeft van hoek tot hoek 4 plus 1 plus 4 is 9, dus precies 3 meter. Zo weet een drone of een printerkop hoe ver het volgende punt nog is.", "A drone does not fly on a flat surface. It needs a third number: the height. With three numbers you fix every place in a room. The rule for distance simply keeps working, you only add one more thing. A cupboard 2 metres wide, 1 metre deep and 2 metres high measures 4 plus 1 plus 4 is 9 from corner to corner, so exactly 3 metres. That is how a drone or a printer head knows how far the next point still is."],
      bouwer: ["AI gaat nog verder. Daar is een woord een rij van honderden getallen, dus een plek in honderden richtingen. Tekenen kan niet meer, maar de som voor de afstand is precies dezelfde.", "AI goes even further. There a word is a row of hundreds of numbers, so a place in hundreds of directions. You cannot draw it any more, but the sum for the distance is exactly the same."],
      maker: ["d = √(Δx² + Δy² + Δz²), en in n richtingen tel je n kwadraten op. Een aanbeveling zoekt zo de film met de kleinste afstand tot jouw rij getallen. Dat heet zoeken naar de dichtstbijzijnde buur.", "d = √(Δx² + Δy² + Δz²), and in n directions you add up n squares. A recommendation looks for the film with the smallest distance to your row of numbers this way. That is called a nearest-neighbour search."]
    }
  ],
  proef: {
    w: "wis-afstand-en-plek-p",
    kop: ["Proefje: hoe ver is het?", "Try it: how far is it?"],
    tekst: ["Reken met zijde keer zijde. Welke afstand is groter dan 10?", "Calculate with side times side. Which distance is more than 10?"],
    opdracht: ["Kies of de schuine afstand 10 of minder is, of meer dan 10.", "Choose whether the slanted distance is 10 or less, or more than 10."]
  },
  vragen: [
    {
      q: ["Een drone vliegt 5 meter naar het oosten en 12 meter naar het noorden. Hoe ver is hij in een rechte lijn?", "A drone flies 5 metres east and 12 metres north. How far away is it in a straight line?"],
      opts: [
        ["13 meter", "13 metres"],
        ["17 meter", "17 metres"],
        ["7 meter", "7 metres"],
        ["60 meter", "60 metres"]
      ],
      a: 0,
      why: ["5 × 5 + 12 × 12 = 169, en 13 × 13 is ook 169.", "5 × 5 + 12 × 12 = 169, and 13 × 13 is also 169."]
    },
    {
      q: ["Waarom heeft een telefoon meer dan twee afstanden nodig om zijn plek te vinden?", "Why does a phone need more than two distances to find its place?"],
      opts: [
        ["Twee cirkels kruisen elkaar op twee plekken", "Two circles cross each other in two places"],
        ["Eén van de masten staat altijd helemaal uit", "One of the masts is always switched off completely"],
        ["Een afstand geldt maar één seconde", "A distance is only valid for one second"],
        ["Een mast kan maar één telefoon aan", "A mast can only handle one phone"]
      ],
      a: 0,
      why: ["De derde afstand kiest welke van de twee het is.", "The third distance picks which of the two it is."]
    },
    {
      q: ["Waarvoor kun je de stelling van Pythagoras gebruiken?", "What can you use Pythagoras’ theorem for?"],
      opts: [
        ["Nakijken of een hoek recht is", "Checking whether an angle is a right angle"],
        ["De afstand tussen twee punten op een scherm", "The distance between two points on a screen"],
        ["Uitrekenen hoe zwaar een driehoek is", "Working out how heavy a triangle is"],
        ["Elke driehoek, welke hoeken hij ook heeft", "Any triangle, whatever its angles are"]
      ],
      a: [0, 1],
      why: ["De regel hoort bij een rechte hoek. Klopt de som, dan is de hoek recht.", "The rule belongs to a right angle. If the sum is correct, the angle is a right angle."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een plek leg je vast met twee of drie getallen.", "You fix a place with two or three numbers."],
    ["De schuine afstand volgt uit a² + b² = c².", "The slanted distance follows from a² + b² = c²."],
    ["Met drie afstanden vind je een plek terug.", "With three distances you can find a place."]
  ]
});
