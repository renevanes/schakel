import { les } from '../../les.ts';

export default les({
  slug: "prog-een-stukje-dat-je-vaker-gebruikt",
  titel: ["Een stukje dat je vaker gebruikt", "A piece you use more often"],
  doel: ["Ontdek hoe een programma een rijtje opdrachten een naam geeft, zodat je het steeds opnieuw kunt gebruiken.", "Discover how a program gives a row of instructions a name, so you can use it again and again."],
  leer: ["Een functie is een rijtje opdrachten met een naam; je roept hem aan met een waarde, en hij doet steeds hetzelfde werk met die waarde.", "A function is a row of instructions with a name; you call it with a value, and it does the same work with that value every time."],
  kaarten: [
    {
      kop: ["Steeds hetzelfde opschrijven", "Writing the same thing again and again"],
      tekst: ["Stel dat je een robot een vierkant laat rijden: vier keer rechtdoor en een kwartslag draaien. Wil je drie vierkanten, dan schrijf je die acht opdrachten drie keer op. Dat is veel werk, en één fout moet je dan op drie plekken herstellen. En je vergeet er altijd één. Zodra je merkt dat je iets aan het kopiëren bent, is dat het moment om te stoppen en iets slimmers te bedenken.", "Say you make a robot drive a square: four times straight ahead and a quarter turn. If you want three squares, you write those eight instructions three times. That is a lot of work, and one mistake then has to be fixed in three places. And you always forget one. As soon as you notice that you are copying something, that is the moment to stop and think of something smarter."],
      bouwer: ["Dezelfde opdrachten op meer plekken heet herhaalde code. Programmeurs hebben daar een regel voor: herhaal jezelf niet. Elk stukje werk staat liever op één plek.", "The same instructions in more places is called repeated code. Programmers have a rule for that: don’t repeat yourself. Every piece of work is better kept in one place."],
      maker: ["Herhaalde code is lastig te onderhouden: herstel je de fout op twee van de drie plekken, dan blijft het programma op één plek fout. Een lus helpt bij herhalen direct achter elkaar, een functie bij hetzelfde werk op verschillende plekken.", "Repeated code is hard to maintain: fix the mistake in two of the three places, and the program stays wrong in one place. A loop helps for repeating right after each other, a function for the same work in different places."]
    },
    {
      kop: ["Geef het een naam", "Give it a name"],
      tekst: ["Een programmeertaal laat je een rijtje opdrachten een naam geven, zoals vierkant. Daarna schrijf je alleen nog vierkant(), en de computer voert het hele rijtje uit. Zo’n rijtje met een naam heet een functie. Als je hem gebruikt, roep je hem aan. In een recept gaat het net zo: er staat maak een deeg, en hoe dat moet staat één keer voorin het boek.", "A programming language lets you give a row of instructions a name, such as square. After that you just write square(), and the computer runs the whole row. Such a named row is called a function. When you use it, you call it. It is the same in a recipe: it says make a dough, and how to do that is explained once at the front of the book."],
      bouwer: ["Het rijtje opdrachten in een functie heet de body. De haakjes () achter de naam betekenen: voer hem nu uit. Zonder haakjes praat je alleen over de functie, je roept hem niet aan.", "The row of instructions in a function is called the body. The brackets () after the name mean: run it now. Without brackets you are only talking about the function, you are not calling it."],
      maker: ["Bij het aanroepen onthoudt de computer waar hij was, op een stapel (stack). Dan springt hij naar de functie, en aan het eind springt hij terug naar de plek op de stapel. Roept een functie steeds zichzelf aan zonder te stoppen, dan loopt die stapel vol.", "When calling, the computer remembers where it was, on a stack. Then it jumps to the function, and at the end it jumps back to the place on the stack. If a function keeps calling itself without stopping, that stack fills up."]
    },
    {
      kop: ["Met een waarde erbij", "With a value"],
      tekst: ["Een functie kan een waarde meekrijgen, zoals hoe groot het vierkant moet zijn: vierkant(3). Binnen de functie staat die waarde in een vakje, bijvoorbeeld zijde. Zo werkt hetzelfde stukje voor elk formaat. Vergelijk het met een koffieapparaat: het doet steeds hetzelfde, maar jij kiest de maat van de beker. Je kunt ook meer dan één waarde meegeven, bijvoorbeeld hoe groot en in welke kleur.", "A function can take a value, such as how big the square must be: square(3). Inside the function that value sits in a box, for example side. That way the same piece works for every size. Compare it with a coffee machine: it always does the same, but you choose the size of the cup. You can also pass more than one value, for example how big and in which colour."],
      bouwer: ["De waarde die je meegeeft heet een argument, het vakje in de functie een parameter. Een functie kan ook iets teruggeven met return, zoals een uitkomst: oppervlakte(3) geeft 9.", "The value you pass in is called an argument, the box in the function a parameter. A function can also give something back with return, such as a result: area(3) gives 9."],
      maker: ["De parameter is een nieuw vakje dat alleen binnen de functie bestaat. Verander je zijde in de functie, dan verandert het vakje van degene die hem aanriep niet. Bij een lijst geef je vaak alleen het adres mee: dan verandert de functie wel de lijst van de aanroeper.", "The parameter is a new box that only exists inside the function. If you change side inside the function, the caller’s box does not change. With a list you often pass only the address: then the function does change the caller’s list."]
    },
    {
      kop: ["Bouwen met blokken van anderen", "Building with other people’s blocks"],
      tekst: ["Elke app is gebouwd uit duizenden functies, en de meeste zijn door anderen geschreven: om een foto te tonen, een bericht te versturen of een knop te tekenen. Je hoeft niet te weten hoe ze vanbinnen werken, alleen wat je erin stopt en wat eruit komt. Je rijdt ook auto zonder te weten hoe de motor in elkaar zit. Wel lees je even wat iets precies doet.", "Every app is built from thousands of functions, and most were written by others: to show a photo, send a message or draw a button. You do not need to know how they work inside, only what you put in and what comes out. You also drive a car without knowing how the engine is put together. But you do read what something does exactly."],
      bouwer: ["Een verzameling functies die je kunt gebruiken heet een bibliotheek (library). Wat je erin stopt en wat eruit komt, staat in de handleiding: dat is de afspraak tussen de bibliotheek en jouw programma.", "A collection of functions you can use is called a library. What you put in and what comes out is in the manual: that is the agreement between the library and your program."],
      maker: ["Bibliotheken gebruiken zelf ook weer bibliotheken. Een gewone app hangt zo van honderden pakketten af. Dat scheelt veel werk, maar een fout of een kwaadaardige wijziging in één klein pakket kan duizenden apps tegelijk raken.", "Libraries use other libraries in turn. An ordinary app depends on hundreds of packages that way. It saves a lot of work, but a mistake or a malicious change in one small package can hit thousands of apps at once."]
    },
    {
      kop: ["Een voorbeeld: drie vierkanten", "An example: three squares"],
      tekst: ["Zonder functie schrijf je 24 opdrachten. Met een functie vierkant(zijde) schrijf je acht opdrachten één keer op, en daarna vierkant(1), vierkant(2) en vierkant(3). Rijdt de robot een vierkant scheef, dan herstel je dat op één plek en zijn alle drie de vierkanten goed. Wil je er later nog tien, dan zijn dat tien korte regels in plaats van tachtig nieuwe opdrachten.", "Without a function you write 24 instructions. With a function square(side) you write eight instructions once, and then square(1), square(2) and square(3). If the robot drives a square crooked, you fix it in one place and all three squares are right. If you want ten more later, that is ten short lines instead of eighty new commands."],
      bouwer: ["In de functie staat vier keer: rij zijde vooruit en draai een kwartslag. Met een lus schrijf je dat ook nog korter: herhaal 4 keer rij en draai. Dan staan er nog maar twee opdrachten in de functie.", "Inside the function it says four times: drive side forward and turn a quarter. With a loop you write that even shorter: repeat 4 times drive and turn. Then there are only two instructions left in the function."],
      maker: ["Een goede functie doet één ding en heeft een naam die dat zegt. Dan kun je hem testen met een paar voorbeelden: na vierkant(3) staat de robot weer op zijn begin, met dezelfde kant op. Zo’n test vindt ook een kwartslag die net niet klopt.", "A good function does one thing and has a name that says so. Then you can test it with a few examples: after square(3) the robot is back at its start, facing the same way. Such a test also finds a quarter turn that is slightly off."]
    },
    {
      kop: ["Een antwoord terug", "An answer back"],
      tekst: ["Een functie kan ook iets teruggeven. Een functie gemiddelde krijgt een rijtje getallen, rekent en geeft één getal terug. Dat getal kun je weer in een vakje zetten of meteen op het scherm tonen. Zo bouw je grote dingen uit kleine stukjes: de ene functie rekent het gemiddelde uit, de andere tekent er een staafje van, en een derde zet alles netjes onder elkaar.", "A function can also give something back. A function average gets a row of numbers, calculates and gives back one number. You can put that number in a box again or show it on the screen right away. That is how you build big things from small pieces: one function calculates the average, another draws a bar from it, and a third lines everything up neatly."],
      bouwer: ["Het teruggeven gebeurt met return. Daarna stopt de functie meteen; regels eronder worden niet meer uitgevoerd. Een goede functie doet één ding en heeft een naam die zegt wat dat is. Zo kun je hem los testen: geef hem 4, 6 en 8, en kijk of er 6 uitkomt.", "Giving back happens with return. After that the function stops at once; lines below it are not run any more. A good function does one thing and has a name that says what that is. Then you can test it on its own: give it 4, 6 and 8, and check that 6 comes out."],
      maker: ["Een functie zonder bijwerkingen, die alleen uit zijn invoer een uitkomst maakt en verder niets verandert, heet een zuivere functie (pure function). Die is het makkelijkst te testen en te hergebruiken. Functies die ook iets op het scherm zetten, een bestand schrijven of een vakje buiten zichzelf veranderen, houd je liever klein en aan de rand van je programma.", "A function without side effects, which only turns its input into a result and changes nothing else, is called a pure function. It is the easiest to test and reuse. Functions that also put something on the screen, write a file or change a box outside themselves are best kept small and at the edge of your program."]
    }
  ],
  proef: {
    w: "functie",
    kop: ["Proefje: roep de functie aan", "Try it: call the function"],
    tekst: ["De functie vierkant(zijde) tekent een vierkant. Kies een zijde en roep hem aan.", "The function square(side) draws a square. Choose a side and call it."],
    opdracht: ["Roep de functie aan met drie verschillende zijden.", "Call the function with three different sides."]
  },
  vragen: [
    {
      q: ["Wat is een functie?", "What is a function?"],
      opts: [
        ["Een rijtje opdrachten met een naam", "A row of instructions with a name"],
        ["Een geheugenvakje met een naam erop", "A memory box with a name on it"],
        ["Een opdracht die de computer één keer doet", "An instruction the computer carries out once"],
        ["Een waarde die je in een vakje zet", "A value that you put in a box"]
      ],
      a: 0,
      why: ["Met de naam roep je het hele rijtje aan.", "With the name you call the whole row."]
    },
    {
      q: ["Waarom is een functie handig als er een fout in zit?", "Why is a function handy when it has a mistake in it?"],
      opts: [
        ["Je herstelt de fout op één plek", "You fix the mistake in one place"],
        ["Fouten in functies tellen niet", "Mistakes in functions do not count"],
        ["De computer herstelt hem zelf", "The computer fixes it itself"],
        ["Functies hebben nooit fouten", "Functions never have mistakes"]
      ],
      a: 0,
      why: ["Elke aanroep gebruikt hetzelfde stukje.", "Every call uses the same piece."]
    },
    {
      q: ["Wat doet de 3 in vierkant(3)?", "What does the 3 in square(3) do?"],
      opts: [
        ["De waarde die de functie meekrijgt: de zijde", "The value the function takes: the side"],
        ["Hij tekent het vierkant drie keer na elkaar", "It draws the square three times in a row"],
        ["Het nummer van de regel waar hij begint", "The number of the line where it starts"],
        ["Hij laat de robot drie seconden wachten", "It makes the robot wait three seconds"]
      ],
      a: 0,
      why: ["Binnen de functie staat de 3 in het vakje zijde.", "Inside the function the 3 sits in the box side."]
    }
  ],
  kern: [
    ["Een functie is een rijtje opdrachten met een naam, dat je steeds opnieuw aanroept.", "A function is a row of instructions with a name, which you call again and again."],
    ["Een functie kan een waarde meekrijgen, zodat hetzelfde stukje voor elk geval werkt.", "A function can take a value, so the same piece works for every case."],
    ["Een fout in een functie herstel je op één plek.", "You fix a mistake in a function in one place."]
  ]
});
