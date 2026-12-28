import { les } from '../../les.ts';

export default les({
  slug: "wis-ai-rijen-als-pijlen",
  titel: ["Rijen getallen als pijlen", "Rows of numbers as arrows"],
  doel: ["Ontdek hoe je met een rij getallen een pijl tekent, en hoe je uitrekent of twee pijlen dezelfde kant op wijzen.", "Discover how a row of numbers becomes an arrow, and how to work out whether two arrows point the same way."],
  leer: ["AI maakt van alles een rij getallen: een woord, een foto, een liedje. Zo’n rij is ook een pijl. Wijzen twee pijlen dezelfde kant op, dan lijken de dingen op elkaar. Dat reken je uit met keer en plus: getal keer getal, en alles bij elkaar. Zo vindt een app muziek die bij je past.", "AI turns everything into a row of numbers: a word, a photo, a song. Such a row is also an arrow. If two arrows point the same way, the things are alike. You work that out with times and plus: number times number, and add it all up. That is how an app finds music that suits you."],
  kaarten: [
    {
      kop: ["Van rij naar pijl", "From row to arrow"],
      tekst: ["Geef een film twee cijfers: hoeveel actie en hoeveel humor erin zit. Een film met actie 3 en humor 4 wordt de rij (3, 4). Teken nu een pijl: 3 stappen naar rechts en 4 omhoog. Elke film krijgt zo zijn eigen pijl. Films die op elkaar lijken, wijzen ongeveer dezelfde kant op. Dat is handig, want een computer weet niet wat grappig is, maar kan prima uitrekenen of twee pijlen naast elkaar liggen.", "Give a film two marks: how much action and how much humour it has. A film with action 3 and humour 4 becomes the row (3, 4). Now draw an arrow: 3 steps to the right and 4 up. That way every film gets its own arrow. Films that are alike point in roughly the same direction. That is useful, because a computer does not know what funny is, but it can easily work out whether two arrows lie side by side."],
      bouwer: ["Zo’n rij getallen heet een vector. Je kunt ook je eigen smaak als vector schrijven: hoe graag je actie ziet en hoe graag humor. Dan kan de computer jouw pijl naast die van een film leggen en zo een tip geven.", "Such a row of numbers is called a vector. You can also write your own taste as a vector: how much you like action and how much you like humour. Then the computer can lay your arrow beside that of a film and give a tip."],
      maker: ["Met twee getallen teken je op papier, met drie in een kamer. Een taalmodel gebruikt er vaak duizenden. Tekenen lukt dan niet meer, maar elke regel in deze les blijft gelden: er komen alleen meer termen in de som.", "With two numbers you draw on paper, with three in a room. A language model often uses thousands. Drawing no longer works then, but every rule in this lesson still holds: there are only more terms in the sum."]
    },
    {
      kop: ["Hoe lang is een pijl?", "How long is an arrow?"],
      tekst: ["Een pijl heeft een richting en een lengte. De lengte vind je met een oude truc voor een rechthoekige driehoek. Doe elk getal keer zichzelf en tel op: 3 × 3 is 9, 4 × 4 is 16, samen 25. Zoek dan het getal dat keer zichzelf 25 geeft. Dat is 5, dus de pijl is 5 lang. De pijl (6, 8) wijst precies dezelfde kant op, maar is 10 lang. Zie het als harder roepen: dezelfde boodschap, alleen sterker.", "An arrow has a direction and a length. You find the length with an old trick for a right-angled triangle. Multiply each number by itself and add up: 3 × 3 is 9, 4 × 4 is 16, together 25. Then look for the number that gives 25 when multiplied by itself. That is 5, so the arrow is 5 long. The arrow (6, 8) points in exactly the same direction, but is 10 long. Think of it as shouting louder: the same message, only stronger."],
      bouwer: ["Dit is de stelling van Pythagoras, en het getal dat je zoekt heet de wortel: √25 = 5. Je telefoon gebruikt dezelfde som om uit te rekenen hoe ver een winkel van je af ligt, met het aantal meters opzij en het aantal meters vooruit.", "This is Pythagoras’ theorem, and the number you look for is called the square root: √25 = 5. Your phone uses the same sum to work out how far away a shop is, from the number of metres sideways and the number of metres forward."],
      maker: ["In formule: |v| = √(Σ vᵢ²), voor hoeveel getallen dan ook. Deel je een pijl door zijn eigen lengte, dan wordt hij precies 1 lang. (3, 4) wordt dan (0,6, 0,8). Zo houd je alleen de richting over, en dat heet normaliseren.", "As a formula: |v| = √(Σ vᵢ²), for any amount of numbers. If you divide an arrow by its own length, it becomes exactly 1 long. (3, 4) then becomes (0.6, 0.8). That leaves only the direction, and it is called normalising."]
    },
    {
      kop: ["Getal keer getal, en optellen", "Number times number, and add"],
      tekst: ["Hoe goed past film (4, 3) bij de smaak (3, 4)? Leg de rijen onder elkaar. Doe het eerste getal keer het eerste, het tweede keer het tweede, en tel op: 3 × 4 = 12 en 4 × 3 = 12, samen 24. Neem nu de film (1, −2): die heeft weinig actie en is juist somber. Dan krijg je 3 − 8 = −5. Een hoog getal betekent dat het goed past, een getal onder nul dat het botst. Eén som, en je hebt een oordeel.", "How well does film (4, 3) suit the taste (3, 4)? Put the rows below each other. Multiply the first number by the first, the second by the second, and add up: 3 × 4 = 12 and 4 × 3 = 12, together 24. Now take the film (1, −2): it has little action and is rather gloomy. Then you get 3 − 8 = −5. A high number means a good match, a number below zero means they clash. One sum, and you have a verdict."],
      bouwer: ["Die som heet het inproduct. Een neuron doet precies hetzelfde: het legt zijn gewichten naast de invoer en kijkt hoe goed ze passen. Je kunt een neuron dus zien als iemand met een vaste smaak, die elk ding een cijfer geeft.", "That sum is called the dot product. A neuron does exactly the same: it lays its weights beside the input and sees how well they match. So you can see a neuron as someone with a fixed taste who gives everything a mark."],
      maker: ["Ook aandacht in een taalmodel is dit: voor elk paar woorden één inproduct, van wat het ene woord zoekt en wat het andere te bieden heeft. Bij een tekst van 1.000 stukjes zijn dat een miljoen inproducten per laag en per kop, als elk stukje naar alle stukjes kijkt.", "Attention in a language model is this too: one dot product for every pair of words, of what one word is looking for and what the other has to offer. For a text of 1,000 pieces that is a million dot products per layer and per head, if every piece looks at all pieces."]
    },
    {
      kop: ["Haaks is: niets met elkaar te maken", "At right angles: nothing in common"],
      tekst: ["Er zit iets moois in die som. Wijzen twee pijlen dezelfde kant op, dan is de uitkomst groot. Wijzen ze tegen elkaar in, dan komt hij onder nul. En staan ze precies haaks, zoals de rand van een deur op de vloer, dan is hij 0. Probeer (3, 4) en (−4, 3): dat geeft −12 en 12, samen 0. Nul betekent dus niet dat ze een hekel aan elkaar hebben, maar dat het een niets over het ander zegt.", "There is something beautiful in that sum. If two arrows point the same way, the result is large. If they point against each other, it falls below zero. And if they are exactly at right angles, like the edge of a door on the floor, it is 0. Try (3, 4) and (−4, 3): that gives −12 and 12, together 0. So zero does not mean that they dislike each other, but that one says nothing about the other."],
      bouwer: ["Zo kun je een hoek uitrekenen zonder te meten. Er is geen geodriehoek nodig, alleen de getallen zelf. Een spel gebruikt dezelfde som om te zien of een tegenstander vóór je staat of achter je.", "That way you can work out an angle without measuring. No protractor is needed, only the numbers themselves. A game uses the same sum to see whether an opponent is in front of you or behind you."],
      maker: ["De regel erachter: a · b = |a| × |b| × cos(hoek). De cosinus is 1 bij 0 graden, 0 bij 90 graden en −1 bij 180 graden. In een ruimte met duizenden richtingen staan twee willekeurige pijlen bijna altijd ongeveer haaks. Zo is er plek voor heel veel begrippen naast elkaar.", "The rule behind it: a · b = |a| × |b| × cos(angle). The cosine is 1 at 0 degrees, 0 at 90 degrees and −1 at 180 degrees. In a space with thousands of directions two random arrows are almost always roughly at right angles. That leaves room for very many concepts side by side."]
    },
    {
      kop: ["Eerlijk vergelijken", "Comparing fairly"],
      tekst: ["Er is nog een probleem. Film (6, 8) krijgt bij smaak (3, 4) een score van 18 + 32 = 50. Dat is meer dan de 24 van zonet, maar dat komt ook doordat die pijl langer is. Wil je alleen de richting vergelijken, deel dan door beide lengtes. 50 gedeeld door 5 en door 10 is 1: precies dezelfde kant op. En 24 gedeeld door 5 en door 5 is 0,96. Dat is bijna 1, dus die film past ook heel goed. Nu is het een eerlijke wedstrijd.", "There is one more problem. With taste (3, 4), film (6, 8) gets a score of 18 + 32 = 50. That is more than the 24 from just now, but that is partly because the arrow is longer. If you only want to compare the direction, divide by both lengths. 50 divided by 5 and by 10 is 1: exactly the same direction. And 24 divided by 5 and by 5 is 0.96. That is almost 1, so that film is a very good match too. Now it is a fair contest."],
      bouwer: ["Dit getal heet de cosinusgelijkenis en ligt altijd tussen −1 en 1. Zoekmachines vergelijken er teksten mee. Een lang stuk over fietsen en een kort stuk over fietsen wijzen dan dezelfde kant op, ook al staan er in het lange stuk veel meer woorden.", "This number is called cosine similarity and always lies between −1 and 1. Search engines compare texts with it. A long piece about bikes and a short piece about bikes then point the same way, even though the long piece contains many more words."],
      maker: ["Heb je alle pijlen al 1 lang gemaakt, dan is het inproduct meteen de cosinus. Een zoekdienst doet dat vooraf. Bij een miljoen teksten van 1.000 getallen kost één vraag dan nog een miljard keer vermenigvuldigen. Daarom zoeken grote diensten eerst grof en pas daarna precies.", "If you have already made all arrows 1 long, the dot product is the cosine straight away. A search service does that in advance. With a million texts of 1,000 numbers, one question then still takes a billion multiplications. That is why large services first search roughly and only then precisely."]
    }
  ],
  proef: {
    w: "wis-ai-rijen-als-pijlen-p",
    kop: ["Proefje: welke kant op?", "Try it: which way?"],
    tekst: ["Jouw smaak is de pijl (2, 1). Vermenigvuldig, tel op en kijk naar de uitkomst.", "Your taste is the arrow (2, 1). Multiply, add up and look at the result."],
    opdracht: ["Leg elke film in de goede bak.", "Put every film in the right bin."]
  },
  vragen: [
    {
      q: ["Hoeveel is het inproduct van (2, 5) en (3, 1)?", "How much is the dot product of (2, 5) and (3, 1)?"],
      opts: [
        ["11", "11"],
        ["10", "10"],
        ["17", "17"],
        ["30", "30"]
      ],
      a: 0,
      why: ["2 × 3 = 6 en 5 × 1 = 5. Samen is dat 11.", "2 × 3 = 6 and 5 × 1 = 5. Together that is 11."]
    },
    {
      q: ["Twee pijlen staan haaks op elkaar. Wat komt er uit de som?", "Two arrows are at right angles. What does the sum give?"],
      opts: [
        ["Precies 0", "Exactly 0"],
        ["Precies 1", "Exactly 1"],
        ["Een getal onder nul", "A number below zero"],
        ["De lengte van beide pijlen samen", "The length of both arrows together"]
      ],
      a: 0,
      why: ["Haaks betekent dat het een niets zegt over het ander, en dan is de som 0.", "At right angles means one says nothing about the other, and then the sum is 0."]
    },
    {
      q: ["Waarom deel je door de lengte van de pijlen als je twee teksten vergelijkt?", "Why do you divide by the length of the arrows when you compare two texts?"],
      opts: [
        ["Dan telt alleen de richting mee", "Then only the direction counts"],
        ["Dan past de rij in minder geheugen", "Then the row fits in less memory"],
        ["Dan worden alle getallen heel", "Then all numbers become whole"],
        ["Dan wint de langste tekst altijd", "Then the longest text always wins"]
      ],
      a: 0,
      why: ["Zonder delen krijgt een lange pijl vanzelf een hoge score, ook als hij minder goed past.", "Without dividing, a long arrow gets a high score by itself, even if it matches less well."]
    }
  ],
  kern: [
    ["Een rij getallen is ook een pijl met een richting en een lengte.", "A row of numbers is also an arrow with a direction and a length."],
    ["Getal keer getal en optellen zegt hoe goed twee rijen passen.", "Number times number and adding up says how well two rows match."],
    ["Deel je door de lengtes, dan vergelijk je alleen de richting.", "If you divide by the lengths, you compare only the direction."]
  ]
});
