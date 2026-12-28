import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-cijfers-en-rekenen",
  titel: ["Cijfers, sommen en tabellen", "Numbers, sums and tables"],
  doel: ["Ontdek waarom een taalmodel soms verkeerd rekent, en hoe je cijfers uit een chatbot toch goed gebruikt.", "Discover why a language model sometimes calculates wrongly, and how to still use figures from a chatbot well."],
  leer: ["Een taalmodel rekent met stukjes tekst, niet met een rekenmachine. Laat het rekenwerk tonen of door een rekenhulp doen, en reken belangrijke uitkomsten zelf na.", "A language model calculates with pieces of text, not with a calculator. Have the working shown or done by a calculation tool, and recalculate important results yourself."],
  kaarten: [
    {
      kop: ["Rekenen met woorden", "Calculating with words"],
      tekst: ["Een chatbot kan uitleggen hoe procenten werken, maar maakt soms een fout in de som zelf. Dat komt doordat hij getallen ziet als stukjes tekst. 1234 kan voor hem twee stukjes zijn, 12 en 34. Rekenen zit dus niet ingebouwd zoals in een rekenmachine; hij heeft het geleerd uit voorbeelden. Veel apps geven hem daarom een echte rekenmachine erbij. Je ziet dan vaak even staan dat hij aan het rekenen is.", "A chatbot can explain how percentages work, but sometimes makes a mistake in the sum itself. That is because it sees numbers as pieces of text. 1234 can be two pieces for it, 12 and 34. So calculating is not built in like in a calculator; it learned it from examples. Many apps therefore give it a real calculator as well. You often see for a moment that it is calculating."],
      bouwer: ["Die stukjes heten tokens. Hoe een getal in tokens wordt geknipt, verschilt per model en maakt rekenen met grote getallen lastiger.", "Those pieces are called tokens. How a number is cut into tokens differs per model and makes calculating with large numbers harder."],
      maker: ["Nieuwere modellen rekenen veel beter, vooral met een gedachtegang of met een rekenprogramma dat ze zelf aanroepen. Bij lange sommen en veel cijfers achter de komma blijven fouten voorkomen.", "Newer models calculate much better, especially with a chain of thought or with a calculation program they call themselves. With long sums and many decimals mistakes still occur."]
    },
    {
      kop: ["Laat het rekenwerk zien", "Show the working"],
      tekst: ["Vraag niet alleen om de uitkomst, maar om de berekening: ‘laat zien hoe je erop komt’. Dan zie je de tussenstappen en kun je ze met je eigen rekenmachine nalopen. Klopt één stap niet, dan weet je meteen waar de fout zit. Een uitkomst zonder stappen moet je maar geloven. Zo deed je het vroeger ook bij een staartdeling: het antwoord telt, maar aan de tussenstappen zie je of het geen geluk was.", "Do not only ask for the result, but for the calculation: ‘show how you get there’. Then you see the intermediate steps and can check them with your own calculator. If one step is wrong, you know straight away where the mistake is. A result without steps you just have to believe. You did it that way with long division too: the answer counts, but the steps in between show whether it was not just luck."],
      bouwer: ["Sommige chatbots schrijven een klein programma om te rekenen en voeren dat uit. Je ziet dat aan een blokje code of een melding als Analyseren.", "Some chatbots write a small program to calculate and run it. You see this from a block of code or a message like Analysing."],
      maker: ["Als het model code uitvoert, doet een gewone computer de som en is de uitkomst betrouwbaar, mits de code de goede som beschrijft. Kijk daarom of de getallen in de code dezelfde zijn als in jouw vraag.", "When the model runs code, an ordinary computer does the sum and the result is reliable, provided the code describes the right sum. So check whether the numbers in the code are the same as in your question."]
    },
    {
      kop: ["Tabellen en bestanden", "Tables and files"],
      tekst: ["Je kunt een chatbot een tabel geven, zoals je uitgaven van een maand, en vragen wat opvalt. Dat werkt vaak goed om snel een beeld te krijgen. Maar controleer de totalen zelf, en kijk of hij geen rijen heeft overgeslagen. Bij een lange lijst ziet hij soms een deel niet. Tel de regels van je tabel dus even, en vraag hoeveel regels hij gelezen heeft. Zijn die getallen niet gelijk, begin dan opnieuw.", "You can give a chatbot a table, such as your spending for a month, and ask what stands out. That often works well to get a quick picture. But check the totals yourself, and see whether it skipped any rows. With a long list it sometimes misses part. So count the rows of your table, and ask how many rows it has read. If those numbers are not the same, start again."],
      bouwer: ["Vraag na een analyse: ‘hoeveel rijen heb je gelezen?’ Klopt dat aantal niet met je bestand, dan heeft hij iets gemist.", "After an analysis ask: ‘how many rows did you read?’ If that number does not match your file, it has missed something."],
      maker: ["Grote bestanden passen niet altijd in het contextvenster en worden dan ingekort of in stukken gelezen. Met code-uitvoering leest het model het bestand echt in, wat betrouwbaarder is dan het als tekst in het venster te plakken.", "Large files do not always fit in the context window and are then shortened or read in pieces. With code execution the model really loads the file, which is more reliable than pasting it as text into the window."]
    },
    {
      kop: ["Grafieken die iets anders zeggen", "Charts that say something else"],
      tekst: ["Een chatbot kan ook een grafiek maken. Handig, maar kijk goed. Begint de as bij nul? Staan de goede jaren eronder? Een grafiek kan er overtuigend uitzien en toch een verschil groter laten lijken dan het is. Vergelijk een paar punten met de getallen in je tabel. Een as die pas bij 90 begint, maakt van een klein sprongetje een hele berg. Dat doen mensen ook, soms zelfs met opzet.", "A chatbot can also make a chart. Handy, but look carefully. Does the axis start at zero? Are the right years underneath? A chart can look convincing and still make a difference seem bigger than it is. Compare a few points with the numbers in your table. An axis that only starts at 90 turns a small step into a whole mountain. People do that too, sometimes even on purpose."],
      bouwer: ["Een as die niet bij nul begint, vergroot kleine verschillen. Dat hoeft niet fout te zijn, maar je moet het wel zien.", "An axis that does not start at zero enlarges small differences. That need not be wrong, but you must notice it."],
      maker: ["Laat bij een grafiek ook de onderliggende tabel tonen. Zo controleer je of de grafiek de data trouw weergeeft en kun je hem zelf nog eens maken in een rekenprogramma.", "With a chart also have the underlying table shown. That way you check whether the chart faithfully represents the data and you can make it again yourself in a spreadsheet program."]
    },
    {
      kop: ["Schatten als controle", "Estimating as a check"],
      tekst: ["De snelste controle is schatten. Kost iets 19 euro per maand, dan is het per jaar ongeveer 20 keer 12, dus rond de 240. Zegt de chatbot 2280, dan weet je zonder rekenmachine dat er iets mis is. Een ruwe schatting vangt de grootste fouten, zoals een komma op de verkeerde plek. Doe het dus altijd vóór je de uitkomst gebruikt; het kost je vijf tellen.", "The quickest check is estimating. If something costs 19 euros a month, per year it is about 20 times 12, so around 240. If the chatbot says 2280, you know without a calculator that something is wrong. A rough estimate catches the biggest mistakes, like a decimal point in the wrong place. So always do it before you use the result; it takes you five seconds."],
      bouwer: ["Afronden naar makkelijke getallen en dan uitrekenen heet een overslag maken. Zit de echte uitkomst er ver naast, kijk dan opnieuw.", "Rounding to easy numbers and then calculating is called a ballpark estimate. If the real result is far off, look again."],
      maker: ["Een schatting op de orde van grootte (tientallen, honderden, duizenden) vangt de meest schadelijke fouten: een factor tien of honderd ernaast. Precieze fouten van een paar procent vang je er niet mee.", "An order-of-magnitude estimate (tens, hundreds, thousands) catches the most harmful mistakes: a factor of ten or a hundred off. Precise errors of a few per cent you do not catch with it."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-schatten",
    kop: ["Klopt dit ongeveer?", "Is this roughly right?"],
    tekst: ["Zeven antwoorden van een chatbot met een getal. Schat zelf: kan dit kloppen, of zit het er ver naast?", "Seven answers from a chatbot with a number. Estimate yourself: can this be right, or is it far off?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom rekent een taalmodel soms fout?", "Why does a language model sometimes calculate wrongly?"],
      opts: [
        ["Het ziet getallen als stukjes tekst", "It sees numbers as pieces of text"],
        ["Het heeft niet genoeg stroom voor sommen", "It lacks enough power for sums"],
        ["Het mag van de makers niet rekenen", "Its makers do not allow it to calculate"],
        ["Het kent alleen getallen onder de honderd", "It only knows numbers below a hundred"]
      ],
      a: 0,
      why: ["Rekenen heeft het geleerd uit voorbeelden, met getallen in stukjes. Daardoor gaan lange sommen soms mis.", "It learned calculating from examples, with numbers in pieces. That is why long sums sometimes go wrong."]
    },
    {
      q: ["Een abonnement kost 9 euro per maand. De chatbot zegt: dat is 1080 euro per jaar. Wat klopt?", "A subscription costs 9 euros a month. The chatbot says: that is 1080 euros a year. What is right?"],
      opts: [
        ["Het moet rond de 100 zijn, dus het antwoord is fout", "It should be around 100, so the answer is wrong"],
        ["Het klopt, een jaar heeft 120 maanden", "It is right, a year has 120 months"],
        ["Het klopt ongeveer, het verschil is klein", "It is roughly right, the difference is small"],
        ["Dat kun je zonder rekenmachine niet weten", "You cannot know that without a calculator"]
      ],
      a: 0,
      why: ["9 keer 12 is ongeveer 10 keer 12, dus rond de 100. 1080 is een factor tien te groot.", "9 times 12 is about 10 times 12, so around 100. 1080 is a factor of ten too big."]
    },
    {
      q: ["Welke dingen maken cijfers uit een chatbot betrouwbaarder?", "Which things make figures from a chatbot more reliable?"],
      opts: [
        ["Hem de berekening laten tonen", "Having it show the calculation"],
        ["Zelf een ruwe schatting maken", "Making a rough estimate yourself"],
        ["Vragen of hij heel zeker is", "Asking whether it is very sure"],
        ["De vraag in een andere taal stellen", "Asking the question in another language"]
      ],
      a: [0, 1],
      why: ["Met de stappen en een schatting kun je zelf zien of het klopt. Vragen of hij zeker is, zegt weinig.", "With the steps and an estimate you can see for yourself whether it is right. Asking whether it is sure says little."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een taalmodel rekent met stukjes tekst en kan daardoor fouten maken.", "A language model calculates with pieces of text and can therefore make mistakes."],
    ["Laat de berekening tonen of door code doen, en reken belangrijke uitkomsten na.", "Have the calculation shown or done by code, and recalculate important results."],
    ["Een ruwe schatting vangt de grootste fouten, zoals een komma verkeerd.", "A rough estimate catches the biggest mistakes, like a misplaced decimal point."]
  ]
});
