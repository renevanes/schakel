import { les } from '../../les.ts';

export default les({
  slug: "prog-taal-een-taal-voor-elke-klus",
  titel: ["Een taal voor elke klus", "A language for every job"],
  doel: ["Ontdek waarom er honderden programmeertalen zijn, en wat ze allemaal gemeen hebben.", "Discover why there are hundreds of programming languages, and what they all have in common."],
  leer: ["Een programmeertaal is een afspraak tussen mens en computer. Elke taal maakt andere keuzes, maar de bouwstenen eronder zijn bijna overal dezelfde.", "A programming language is an agreement between people and computers. Each language makes different choices, but the building blocks underneath are nearly the same everywhere."],
  kaarten: [
    {
      kop: ["Een taal is een afspraak", "A language is an agreement"],
      tekst: ["Een computer verstaat alleen opdrachten in getallen. Een programmeertaal is een afspraak daartussenin: jij schrijft woorden en tekens volgens vaste regels, en een vertaalprogramma maakt er getallen van. Iedereen mag zo’n afspraak bedenken. Daarom zijn er in de loop der jaren honderden gemaakt. De meeste zijn weer vergeten; een paar tientallen worden veel gebruikt.", "A computer only understands instructions in numbers. A programming language is an agreement in between: you write words and symbols by fixed rules, and a translating program turns them into numbers. Anyone may invent such an agreement. That is why hundreds have been made over the years. Most have been forgotten again; a few dozen are widely used."],
      bouwer: ["Een programmeertaal bestaat uit regels voor hoe je iets opschrijft (de syntaxis) en regels voor wat het dan betekent (de semantiek). Een compiler of tolk past die regels toe. Mis je een haakje, dan klopt de syntaxis niet en weigert hij je programma.", "A programming language consists of rules for how you write something down (the syntax) and rules for what it then means (the semantics). A compiler or interpreter applies those rules. If you miss a bracket, the syntax is wrong and it refuses your program."],
      maker: ["De syntaxis van een taal staat vast in een grammatica. De vertaler knipt je tekst in woorden en tekens, bouwt daar een boom van en vertaalt die boom verder. Van grote talen als C en JavaScript is de betekenis vastgelegd in een officiële norm, zodat verschillende vertalers hetzelfde programma op dezelfde manier uitvoeren.", "The syntax of a language is fixed in a grammar. The translator cuts your text into words and symbols, builds a tree from them and translates that tree further. For big languages like C and JavaScript the meaning is laid down in an official standard, so that different translators run the same program in the same way."]
    },
    {
      kop: ["Dezelfde opdracht, andere woorden", "The same task, other words"],
      tekst: ["Laat drie keer Hallo zien. In Python zijn dat twee korte regels. In JavaScript staan er haakjes en accolades omheen. In C moet je eerst nog zeggen waar het programma begint en welke hulpstukken je gebruikt. De uitkomst is precies gelijk. Alleen de manier van opschrijven verschilt, zoals bij Nederlands en Frans. Het verhaal blijft, de woorden veranderen.", "Show Hello three times. In Python that is two short lines. In JavaScript there are brackets and braces around it. In C you first have to say where the program starts and which extra parts you use. The result is exactly the same. Only the way of writing it down differs, as with Dutch and French. The story stays, the words change."],
      bouwer: ["Alle drie de programma’s bevatten dezelfde lus: een stukje code dat een vast aantal keer wordt herhaald. Python ziet aan het inspringen welke regels bij de lus horen. JavaScript en C gebruiken daar accolades voor. Dat is alleen een andere vorm voor hetzelfde idee.", "All three programs contain the same loop: a piece of code that is repeated a fixed number of times. Python sees from the indentation which lines belong to the loop. JavaScript and C use braces for that. It is only another form of the same idea."],
      maker: ["De vorm verschilt, maar ook hoeveel de taal voor je verbergt. In Python vraagt de lus steeds het volgende getal op bij een object. In C is de teller een gewone variabele die je zelf verhoogt en vergelijkt. Een compiler kan die laatste lus bijna een op een omzetten in een handvol opdrachten voor de processor.", "The form differs, but so does how much the language hides from you. In Python the loop keeps asking an object for the next number. In C the counter is an ordinary variable that you raise and compare yourself. A compiler can turn that last loop almost one to one into a handful of instructions for the processor."]
    },
    {
      kop: ["Elke taal maakt een keuze", "Every language makes a choice"],
      tekst: ["Een racefiets is snel en een bakfiets kan veel dragen. Eén fiets die in alles het beste is, bestaat niet. Bij talen is dat net zo. De ene taal is snel te schrijven, de andere maakt heel snelle programma’s, en weer een andere vangt fouten voordat je programma start. Wie iets wint, levert ergens anders iets in. Vraag dus niet welke de beste is, maar waarvoor.", "A racing bike is fast and a cargo bike can carry a lot. A bike that is best at everything does not exist. Languages are like that too. One language is quick to write, another makes very fast programs, and yet another catches mistakes before your program starts. Whoever wins something gives up something elsewhere. So do not ask which is best, but for what."],
      bouwer: ["Makers van een taal kiezen tussen gemak, snelheid, controle en veiligheid. Python regelt veel zelf, zodat je weinig hoeft te schrijven. C laat jou alles regelen, ook het geheugen. Rust is ook snel, maar controleert streng of je het geheugen veilig gebruikt.", "Makers of a language choose between ease, speed, control and safety. Python arranges a lot itself, so you need to write little. C lets you arrange everything, including the memory. Rust is fast too, but strictly checks whether you use the memory safely."],
      maker: ["Zo’n keuze werkt door in alles. Python mag een variabele op elk moment een ander soort waarde geven, dus moet het bij elke bewerking opnieuw kijken wat erin zit. Dat kost tijd. C en Rust weten het soort al bij het compileren en slaan die controle over, maar vragen dan meer van degene die het schrijft.", "Such a choice affects everything. Python may give a variable another kind of value at any moment, so it has to look again at every operation what is inside. That costs time. C and Rust already know the kind while compiling and skip that check, but then ask more of the person writing it."]
    },
    {
      kop: ["Oude talen blijven lang", "Old languages stay for a long time"],
      tekst: ["Nieuwe talen komen erbij, maar oude verdwijnen zelden. COBOL is uit 1959 en verwerkt bij veel banken nog steeds betalingen. C is uit 1972 en zit in bijna elk apparaat. Een programma dat al tientallen jaren goed werkt, herschrijf je niet zomaar. Dat is duur en je kunt er nieuwe fouten mee maken. Het is als een oude brug: je knapt hem op, maar je breekt hem niet af.", "New languages arrive, but old ones rarely disappear. COBOL is from 1959 and still processes payments at many banks. C is from 1972 and sits in almost every device. A program that has worked well for decades is not simply rewritten. That is expensive and you can introduce new mistakes. It is like an old bridge: you repair it, but you do not pull it down."],
      bouwer: ["Zulke oude, belangrijke software heet legacy: geërfde code. Vaak zijn de makers al met pensioen. Bedrijven kiezen dan tussen laten draaien, stukje voor stukje vervangen of alles opnieuw bouwen. AI helpt tegenwoordig om oude code te lezen en uit te leggen.", "Such old, important software is called legacy: inherited code. Often its makers have already retired. Companies then choose between keeping it running, replacing it piece by piece or rebuilding everything. Nowadays AI helps to read and explain old code."],
      maker: ["Alles in één keer vervangen gaat vaak mis, omdat in oude code regels zitten die nergens beschreven staan. Daarom zet men er vaak een nieuwe laag omheen, en neemt die steeds een functie over. Bij elke stap vergelijk je oude en nieuwe uitkomsten met dezelfde invoer, ook als een AI het vertaalwerk doet.", "Replacing everything at once often fails, because old code contains rules that are described nowhere. So people often put a new layer around it, which takes over one function at a time. At every step you compare old and new results with the same input, even if an AI does the translating."]
    },
    {
      kop: ["Eronder zit hetzelfde", "Underneath it is the same"],
      tekst: ["Bijna elke taal heeft dezelfde bouwstenen: iets onthouden, kiezen, herhalen en een stukje een naam geven zodat je het vaker gebruikt. Snap je die vier, dan herken je ze in elke taal. Daarom is een tweede taal veel makkelijker dan de eerste. En daarom kun je ook code lezen in een taal die je niet kent. Wie kan fietsen, leert ook sneller brommer rijden.", "Almost every language has the same building blocks: remembering something, choosing, repeating and naming a piece so you can use it more often. Once you understand those four, you recognise them in every language. That is why a second language is much easier than the first. And that is why you can also read code in a language you do not know. Anyone who can cycle learns to ride a moped faster too."],
      bouwer: ["De vier bouwstenen heten variabele, keuze, lus en functie. In Python en JavaScript heet een keuze if, in de meeste andere talen ook. Zoek in onbekende code eerst de namen van de functies: die vertellen meestal al waar het programma over gaat.", "The four building blocks are called variable, choice, loop and function. In Python and JavaScript a choice is called if, and in most other languages too. In unknown code, look for the names of the functions first: they usually already tell you what the program is about."],
      maker: ["Met onthouden, kiezen en herhalen kun je in principe alles uitrekenen wat een computer kan uitrekenen. In dat opzicht zijn alle gewone programmeertalen even krachtig. Het verschil zit in hoe makkelijk, hoe snel en hoe veilig je iets opschrijft, niet in wat er mogelijk is.", "With remembering, choosing and repeating you can in principle work out everything a computer can work out. In that respect all ordinary programming languages are equally powerful. The difference is in how easily, how quickly and how safely you write something down, not in what is possible."]
    },
    {
      kop: ["Drie vrouwen achter je software", "Three women behind your software"],
      tekst: ["De eerste computers kregen hun opdrachten als losse getallen. Kathleen Booth bedacht in Londen korte woordjes daarvoor: een van de eerste programmeertalen. Margaret Hamilton leidde het team dat de software schreef waarmee mensen op de maan landden. En Karen Spärck Jones bedacht in 1972 hoe een computer ziet welke woorden in een tekst belangrijk zijn. Zoekmachines gebruiken dat idee nog steeds.", "The first computers got their instructions as bare numbers. Kathleen Booth in London came up with short words for them: one of the first programming languages. Margaret Hamilton led the team that wrote the software with which people landed on the moon. And Karen Spärck Jones worked out in 1972 how a computer can see which words in a text matter. Search engines still use that idea."],
      bouwer: ["Een taal met één kort woord per opdracht van de chip heet assembleertaal (assembly). De software van Hamilton gaf elke taak een voorrang. Vlak voor de landing van Apollo 11 in 1969 kreeg de boordcomputer te veel werk. Hij liet de minst belangrijke taken vallen en ging door met landen.", "A language with one short word per chip instruction is called assembly language. Hamilton’s software gave every task a priority. Just before the landing of Apollo 11 in 1969 the on-board computer got too much work. It dropped the least important tasks and carried on landing."],
      maker: ["De maat van Spärck Jones is log(N ÷ n): N is het aantal teksten, n het aantal teksten waarin het woord staat. Een woord dat overal in staat, zoals ‘de’, krijgt de waarde 0. Een zeldzaam woord telt zwaar. Vermenigvuldig je dat met hoe vaak het woord in één tekst staat, dan heb je een score om zoekresultaten mee te sorteren.", "Spärck Jones’s measure is log(N ÷ n): N is the number of texts, n the number of texts that contain the word. A word that is in every text, such as ‘the’, gets the value 0. A rare word counts heavily. Multiply that by how often the word appears in one text, and you have a score for sorting search results."]
    }
  ],
  proef: {
    w: "taal-zelfde",
    kop: ["Proefje: hetzelfde programma", "Try it: the same program"],
    tekst: ["Dit programma laat drie keer Hallo zien. Kies steeds een andere taal en zoek in elke versie het stukje dat herhaalt.", "This program shows Hello three times. Keep choosing another language and find the piece that repeats in each version."],
    opdracht: ["Bekijk het programma in alle vijf de talen.", "Look at the program in all five languages."]
  },
  vragen: [
    {
      q: ["Waarom bestaan er zoveel programmeertalen?", "Why are there so many programming languages?"],
      opts: [
        ["Elke taal is goed in iets anders", "Each language is good at something else"],
        ["Elk land gebruikt zijn eigen taal", "Every country uses its own language"],
        ["Elke computer verstaat maar één taal", "Every computer understands only one"],
        ["Oude talen werken na een tijd niet meer", "Old languages stop working after a while"]
      ],
      a: 0,
      why: ["Een taal kiest tussen gemak, snelheid en veiligheid. Voor een andere klus past een andere keuze beter.", "A language chooses between ease, speed and safety. For another job another choice fits better."]
    },
    {
      q: ["Een bank gebruikt nog een programma in COBOL uit de vorige eeuw. Wat is daarvoor een goede reden?", "A bank still uses a COBOL program from the last century. What is a good reason for that?"],
      opts: [
        ["Nieuwe talen kunnen niet met geld rekenen", "New languages cannot calculate with money"],
        ["Het werkt goed, en alles vervangen is riskant", "It works well, and replacing it all is risky"],
        ["Oude programma’s zijn altijd sneller dan nieuwe", "Old programs are always faster than new ones"],
        ["De wet verbiedt om het programma te veranderen", "The law forbids changing the program"]
      ],
      a: 1,
      why: ["Het programma doet al jaren wat het moet doen. Herschrijven kost veel en kan nieuwe fouten geven.", "The program has done what it should for years. Rewriting costs a lot and can introduce new mistakes."]
    },
    {
      q: ["Je kent Python en ziet voor het eerst code in JavaScript. Wat herken je waarschijnlijk meteen?", "You know Python and see JavaScript code for the first time. What will you probably recognise at once?"],
      opts: [
        ["Niets, want de talen hebben niets gemeen", "Nothing, because they have nothing in common"],
        ["Elk haakje en elk leesteken in de code", "Every bracket and every symbol in the code"],
        ["De keuzes, herhalingen en functies", "The choices, repeats and functions"],
        ["De getallen die de processor krijgt", "The numbers the processor receives"]
      ],
      a: 2,
      why: ["De bouwstenen zijn in bijna elke taal dezelfde. Alleen de manier van opschrijven verschilt.", "The building blocks are the same in almost every language. Only the way of writing differs."]
    }
  ],
  kern: [
    ["Een programmeertaal is een afspraak die een vertaler omzet in opdrachten voor de processor.", "A programming language is an agreement that a translator turns into instructions for the processor."],
    ["Elke taal kiest anders tussen gemak, snelheid en veiligheid.", "Every language chooses differently between ease, speed and safety."],
    ["Onthouden, kiezen, herhalen en functies vind je in bijna elke taal.", "Remembering, choosing, repeating and functions are found in almost every language."]
  ]
});
