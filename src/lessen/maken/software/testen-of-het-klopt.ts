import { les } from '../../les.ts';

export default les({
  slug: "prog-testen-of-het-klopt",
  titel: ["Testen of het klopt", "Testing whether it is right"],
  doel: ["Ontdek hoe je met slim gekozen voorbeelden vindt waar een programma nog fout gaat.", "Discover how cleverly chosen examples find where a program still goes wrong."],
  leer: ["Een test geeft een programma een invoer en kijkt of het verwachte antwoord eruit komt; de grens is de plek waar fouten zich verstoppen.", "A test gives a program an input and checks whether the expected answer comes out; the boundary is where mistakes hide."],
  kaarten: [
    {
      kop: ["Voorbeelden met een antwoord", "Examples with an answer"],
      tekst: ["Een test is een voorbeeld waarvan je het goede antwoord al weet. Je geeft het programma de invoer en kijkt of het juiste antwoord eruit komt. Bijvoorbeeld: 7 + 5 moet 12 geven. Klopt het antwoord, dan weet je nog niet alles, maar klopt het niet, dan weet je zeker dat er iets mis is. Een kok proeft ook even van de soep voordat de hele pan naar tafel gaat.", "A test is an example whose right answer you already know. You give the program the input and check whether the right answer comes out. For example: 7 + 5 must give 12. If the answer is right, you do not know everything yet, but if it is wrong, you know for sure that something is off. A cook also tastes the soup before the whole pan goes to the table."],
      bouwer: ["Een test die één functie los controleert, heet een unittest. Hij heeft drie delen: zet alles klaar, voer de functie uit, en kijk of de uitkomst is wat je verwacht.", "A test that checks one function on its own is called a unit test. It has three parts: set everything up, run the function, and check whether the result is what you expect."],
      maker: ["Een goede test hangt nergens anders van af: niet van internet, niet van de tijd en niet van een andere test. Dan geeft hij elke keer hetzelfde antwoord. Een test die soms slaagt en soms faalt, vertrouwt na een tijdje niemand meer.", "A good test depends on nothing else: not on the internet, not on the time and not on another test. Then it gives the same answer every time. A test that sometimes passes and sometimes fails is soon trusted by nobody."]
    },
    {
      kop: ["Fouten zitten op de grens", "Mistakes sit on the boundary"],
      tekst: ["Stel: vanaf 50 euro krijg je korting. Bij 20 en 80 euro gaat het vaak goed. De fout zit meestal precies op de grens: bij 50 euro. Heeft de programmeur “meer dan 50” geschreven in plaats van “50 of meer”, dan krijg je bij precies 50 euro geen korting. Test dus altijd drie getallen: net eronder, er precies op en net erboven. Ook nul en een leeg vakje zijn goede kandidaten.", "Say you get a discount from 50 euros. At 20 and 80 euros it usually goes right. The mistake usually sits exactly on the boundary: at 50 euros. If the programmer wrote “more than 50” instead of “50 or more”, you get no discount at exactly 50 euros. So always test three numbers: just below, exactly on it and just above. Zero and an empty box are good candidates too."],
      bouwer: ["Testen op de grens heet grenswaarden testen. Je kiest de waarde net onder de grens, op de grens en net erboven: 49, 50 en 51 euro.", "Testing at the limit is called boundary testing. You choose the value just below the limit, at the limit and just above it: 49, 50 and 51 euros."],
      maker: ["Je deelt de invoer in groepen die hetzelfde moeten doen: onder 50 geen korting, vanaf 50 wel. Uit elke groep test je één waarde, plus de grenzen ertussen. Zo heb je met een handvol tests de meeste fouten te pakken, zonder elk bedrag te proberen.", "You divide the input into groups that should behave the same: below 50 no discount, from 50 a discount. From every group you test one value, plus the limits in between. That way a handful of tests catches most mistakes, without trying every amount."]
    },
    {
      kop: ["De computer test zichzelf", "The computer tests itself"],
      tekst: ["Tests schrijf je één keer op, en daarna voert de computer ze bij elke wijziging opnieuw uit, honderden in een paar seconden. Gaat er iets stuk wat eerst werkte, dan zie je het meteen. Ook Schakel zelf heeft zo meer dan duizend tests. Daardoor durf je iets te veranderen in code die je maanden geleden schreef. Zonder tests hoop je maar dat alles het nog doet, en merkt een gebruiker het als eerste.", "You write tests once, and after that the computer runs them again with every change, hundreds in a few seconds. If something breaks that used to work, you see it straight away. Schakel itself has more than a thousand tests like this. That gives you the courage to change code you wrote months ago. Without tests you just hope everything still works, and a user is the first to notice."],
      bouwer: ["Tests die bij elke wijziging vanzelf draaien, heten continue integratie. Slaagt een test niet, dan komt de wijziging er niet in. Een test die voorkomt dat een oude fout terugkomt, heet een regressietest.", "Tests that run by themselves at every change are called continuous integration. If a test fails, the change does not get in. A test that stops an old mistake coming back is called a regression test."],
      maker: ["Bij Schakel draaien bij elke wijziging alle tests op een server van GitHub, en ook het bouwen van de site. Pas als alles groen is, gaat de wijziging naar de echte site. Vind je een fout, dan schrijf je eerst een test die hem laat zien en pas daarna de oplossing.", "At Schakel all the tests run on a GitHub server at every change, and so does building the site. Only when everything is green does the change go to the real site. If you find a mistake, you first write a test that shows it and only then the fix."]
    },
    {
      kop: ["Laat de AI tests schrijven", "Let the AI write tests"],
      tekst: ["Je kunt een AI vragen om bij elke functie tests te schrijven. Kijk dan zelf of de grenzen erin zitten, en of de verwachte antwoorden echt kloppen. Een test die het foute antwoord verwacht, keurt de fout juist goed. Reken er daarom een paar met de hand na. Het is als een nakijkblad: staat daar een fout in, dan krijgt juist het goede antwoord een rode streep.", "You can ask an AI to write tests for every function. Then check yourself whether the boundaries are in them, and whether the expected answers are really right. A test that expects the wrong answer actually approves the mistake. So work out a few of them by hand. It is like an answer sheet: if there is a mistake in it, the right answer gets the red mark."],
      bouwer: ["Hoeveel van de code door de tests wordt geraakt, heet de dekking. Hoge dekking zegt alleen dat de regels zijn uitgevoerd, niet dat de verwachte antwoorden kloppen.", "How much of the code the tests touch is called coverage. High coverage only says the lines were run, not that the expected answers are right."],
      maker: ["Een AI schrijft makkelijk tests die alleen opschrijven wat de code nu doet. Zit er een fout in de code, dan staat die fout ook in de test. Schrijf daarom de verwachte antwoorden zelf op, uit de afspraak, of reken ze met de hand na.", "An AI easily writes tests that only record what the code does now. If there is a mistake in the code, that mistake is in the test too. So write the expected answers yourself, from the agreement, or work them out by hand."]
    },
    {
      kop: ["Een voorbeeld: korting vanaf 50 euro", "An example: a discount from 50 euros"],
      tekst: ["De afspraak: vanaf 50 euro krijg je 10 procent korting. Je schrijft drie tests. Bij 49 euro betaal je 49. Bij 50 euro betaal je 45. Bij 80 euro betaal je 72. De code zegt: als bedrag > 50. De test van 50 euro faalt: hij geeft 50 in plaats van 45. Nu weet je waar het zit. Eén teken erbij, en alle drie slagen. Die test blijft staan, zodat dezelfde fout nooit stilletjes terugkomt.", "The agreement: from 50 euros you get 10 percent off. You write three tests. At 49 euros you pay 49. At 50 euros you pay 45. At 80 euros you pay 72. The code says: if amount > 50. The 50 euro test fails: it gives 50 instead of 45. Now you know where it is. Add one character, and all three pass. That test stays, so the same mistake never quietly comes back."],
      bouwer: ["Het verschil is één teken: > betekent meer dan, >= betekent meer dan of gelijk aan. Met >= slagen alle drie de tests. De test bij 80 euro was ook zonder die fout geslaagd; alleen de grens vond hem.", "The difference is one sign: > means more than, >= means more than or equal to. With >= all three tests pass. The test at 80 euros would have passed with the mistake too; only the limit found it."],
      maker: ["Ga ook na wat er gebeurt bij geld met centen, zoals 49,99 euro, en bij een leeg mandje van 0 euro. Rekenen met kommagetallen kan kleine afrondingsfouten geven. Daarom rekenen winkelprogramma’s vaak in hele centen: 4999 in plaats van 49,99.", "Also check what happens with amounts in cents, like 49.99 euros, and with an empty basket of 0 euros. Calculating with decimal numbers can give small rounding errors. That is why shop software often works in whole cents: 4999 instead of 49.99."]
    },
    {
      kop: ["Kan een test zelf fout zijn?", "Can a test itself be wrong?"],
      tekst: ["Een test is ook gewoon code, en daar kunnen fouten in zitten. Een test die altijd slaagt, wat het programma ook doet, beschermt je nergens tegen. Daarom is het slim om een nieuwe test eerst één keer te zien falen. Maak expres de fout die hij moet vangen, bijvoorbeeld de korting pas boven 50 euro, en kijk of de test rood wordt. Pas dan weet je dat hij echt oplet.", "A test is just code too, and it can contain errors. A test that always passes, whatever the program does, protects you against nothing. That is why it is smart to see a new test fail once first. Make the error it should catch on purpose, for example the discount only above 50 euros, and check that the test turns red. Only then do you know it really pays attention."],
      bouwer: ["Let ook op tests die alleen kijken of er iets uitkomt, maar niet wat. Een test die zegt: er komt een getal uit, slaagt ook bij een fout getal. Een goede test noemt het precieze antwoord: bij 50 euro betaal je 45.", "Also watch for tests that only check that something comes out, but not what. A test that says a number comes out also passes with a wrong number. A good test names the exact answer: at 50 euros you pay 45."],
      maker: ["Dit idee kun je ook automatisch doen: mutatietesten (mutation testing). Een programma maakt expres kleine fouten in je code, zoals een groter-dan-of-gelijk veranderen in groter-dan, en kijkt of er dan een test faalt. Overleeft zo’n kleine fout, dan mist je testverzameling iets. Het kost veel rekentijd, dus je doet het meestal alleen voor de belangrijkste stukken.", "You can do this automatically too: mutation testing. A program makes small errors in your code on purpose, like changing greater-or-equal into greater-than, and checks whether a test then fails. If such a small error survives, your set of tests is missing something. It costs a lot of computing time, so you usually do it only for the most important parts."]
    }
  ],
  proef: {
    w: "testen",
    kop: ["Proefje: vind de fout met een test", "Try it: find the bug with a test"],
    tekst: ["Een webwinkel geeft 10 procent korting vanaf 50 euro. Probeer bedragen en vergelijk wat het programma zegt met wat het moet zijn.", "A web shop gives 10 percent discount from 50 euros. Try amounts and compare what the program says with what it should be."],
    opdracht: ["Vind het bedrag waarbij het programma fout rekent.", "Find the amount where the program gets it wrong."]
  },
  vragen: [
    {
      q: ["Wat is een test?", "What is a test?"],
      opts: [
        ["Een voorbeeld waarvan je het goede antwoord al weet", "An example whose right answer you already know"],
        ["Een proefwerk dat de programmeur moet maken", "An exam that the programmer has to pass"],
        ["Een fout die je expres in de code zet", "A mistake you put in the code on purpose"],
        ["Een programma dat kijkt hoe snel de computer is", "A program that checks how fast the computer is"]
      ],
      a: 0,
      why: ["Je vergelijkt wat eruit komt met wat eruit moet komen.", "You compare what comes out with what should come out."]
    },
    {
      q: ["Korting vanaf 50 euro. Welk bedrag test je zeker?", "Discount from 50 euros. Which amount do you test for sure?"],
      opts: [
        ["Precies 50 euro", "Exactly 50 euros"],
        ["Precies 10 euro", "Exactly 10 euros"],
        ["Precies 1000 euro", "Exactly 1000 euros"],
        ["Precies 75 euro", "Exactly 75 euros"]
      ],
      a: 0,
      why: ["Fouten verstoppen zich op de grens.", "Mistakes hide on the boundary."]
    },
    {
      q: ["Waarom laat je de computer de tests steeds opnieuw uitvoeren?", "Why let the computer run the tests again and again?"],
      opts: [
        ["Je ziet meteen als iets stukgaat wat eerst werkte", "You see at once if something that worked breaks"],
        ["Anders gaan de tests na een tijdje verloren", "Otherwise the tests get lost after a while"],
        ["Elke keer opnieuw testen maakt het programma sneller", "Testing again every time makes the program faster"],
        ["Een test werkt maar één keer, dan is hij op", "A test only works once, then it is used up"]
      ],
      a: 0,
      why: ["Elke wijziging kan iets anders raken.", "Every change can affect something else."]
    }
  ],
  kern: [
    ["Een test is een voorbeeld waarvan je het goede antwoord al weet.", "A test is an example whose right answer you already know."],
    ["Fouten verstoppen zich op de grens, zoals bij precies 50 euro.", "Mistakes hide on the boundary, like at exactly 50 euros."],
    ["De computer voert de tests bij elke wijziging opnieuw uit.", "The computer runs the tests again with every change."]
  ]
});
