import { les } from '../../les.ts';

export default les({
  slug: "idee-een-opdracht-die-zichzelf-aanroept",
  titel: ["Een opdracht die zichzelf aanroept", "An instruction that calls itself"],
  doel: ["Ontdek hoe je een groot probleem oplost door het te zien als een kleiner probleem van dezelfde soort.", "Discover how you solve a big problem by seeing it as a smaller problem of the same kind."],
  leer: ["Een opdracht die zichzelf aanroept (recursie) lost een groot probleem op met een kleinere versie van zichzelf, tot het probleem zo klein is dat het antwoord vanzelf spreekt.", "An instruction that calls itself (recursion) solves a big problem with a smaller version of itself, until the problem is so small the answer is obvious."],
  kaarten: [
    {
      kop: ["Een kleinere versie van hetzelfde", "A smaller version of the same"],
      tekst: ["Hoeveel mensen staan er in de rij? Vraag het aan de persoon voor je. Die vraagt het aan de persoon voor hem, enzovoort. De eerste zegt: “Alleen ik, dus 1.” Elke volgende telt er één bij. Zo los je een grote vraag op met dezelfde, kleinere vraag. Dat heet een opdracht die zichzelf aanroept (recursie). Niemand hoeft de hele rij te zien. Ieder doet maar één stapje.", "How many people are in the queue? Ask the person in front of you. They ask the person in front of them, and so on. The first one says: “Only me, so 1.” Each next one adds one. So you answer a big question with the same, smaller question. This is called an instruction that calls itself (recursion). Nobody has to see the whole queue. Each does just one small step."],
      bouwer: ["Een functie die zichzelf aanroept heet recursief. Elke aanroep krijgt een kleinere invoer. Er is altijd een geval dat zonder nieuwe aanroep klaar is: het basisgeval. Vergeet je die, dan blijft het aanroepen doorgaan tot het geheugen vol is.", "A function that calls itself is called recursive. Every call gets a smaller input. There is always a case that finishes without a new call: the base case. If you forget it, the calls go on until the memory is full."],
      maker: ["Bij elke aanroep zet de processor een frame op de stapel (call stack) met de parameters en het terugkeeradres. Pas als de diepste aanroep terugkeert, worden de frames één voor één afgebouwd.", "With every call the processor pushes a frame on the call stack with the parameters and the return address. Only when the deepest call returns are the frames unwound one by one."]
    },
    {
      kop: ["Altijd een bodem", "Always a bottom"],
      tekst: ["Er moet een geval zijn waarin je het antwoord meteen weet, zoals “alleen ik”. Anders roept de opdracht zichzelf eindeloos aan, en loopt de computer vast omdat zijn geheugen voor al die wachtende vragen op raakt. Vergelijk het met een trap in het donker: je kunt steeds een tree lager, maar ergens moet er een vloer zijn. Elke stap moet je ook echt dichter bij die bodem brengen. Vraag je telkens dezelfde vraag, dan kom je er nooit.", "There must be a case where you know the answer straight away, like “only me”. Otherwise the instruction calls itself forever, and the computer gets stuck because its memory runs out for all those waiting questions. Compare it with stairs in the dark: you can keep going a step lower, but somewhere there has to be a floor. Each step must also really bring you closer to that floor. If you ask the same question every time, you never get there."],
      bouwer: ["Het geval met een direct antwoord heet het basisgeval. Zonder basisgeval krijg je een stapeloverloop (stack overflow).", "The case with a direct answer is called the base case. Without a base case you get a stack overflow."],
      maker: ["Een correcte recursie heeft een basisgeval en een maat die bij elke aanroep strikt daalt, zodat het eindigt. Dat is hetzelfde idee als een bewijs met volledige inductie.", "A correct recursion has a base case and a measure that strictly decreases with every call, so it terminates. That is the same idea as a proof by mathematical induction."]
    },
    {
      kop: ["De toren", "The tower"],
      tekst: ["Een bekende puzzel: verplaats een toren van schijven naar een ander paaltje, één schijf tegelijk en nooit een grote op een kleine. Het idee: verplaats eerst de kleinere toren erboven naar het hulppaaltje, dan de grootste schijf, en dan de kleinere toren erbovenop. De kleinere toren verplaats je op precies dezelfde manier. Zo krimpt het probleem steeds een schijf.", "A famous puzzle: move a tower of discs to another peg, one disc at a time and never a big one on a small one. The idea: first move the smaller tower on top to the spare peg, then the biggest disc, and then the smaller tower on top of it. You move the smaller tower in exactly the same way. That way the problem shrinks by one disc each time."],
      bouwer: ["De Torens van Hanoi met n schijven kosten 2ⁿ − 1 zetten. Elke extra schijf verdubbelt het werk plus één. Drie schijven kosten 7 zetten, tien schijven 1023. Met 64 schijven en één zet per seconde ben je honderden miljarden jaren bezig.", "The Towers of Hanoi with n discs take 2ⁿ − 1 moves. Every extra disc doubles the work plus one. Three discs take 7 moves, ten discs 1023. With 64 discs and one move per second you would be busy for hundreds of billions of years."],
      maker: ["T(n) = 2·T(n − 1) + 1 met T(1) = 1 geeft T(n) = 2ⁿ − 1, en minder kan niet. Bij 64 schijven en één zet per seconde duurt dat ongeveer 585 miljard jaar.", "T(n) = 2·T(n − 1) + 1 with T(1) = 1 gives T(n) = 2ⁿ − 1, and fewer is impossible. With 64 discs and one move per second that takes about 585 billion years."]
    },
    {
      kop: ["Splitsen is ook recursie", "Splitting is recursion too"],
      tekst: ["Sorteren door te splitsen en samen te voegen is ook recursie: sorteer elke helft op dezelfde manier, tot een helft maar één getal heeft. Ook mappen in mappen op je laptop worden zo doorzocht. Een map kijkt eerst naar zijn eigen bestanden, en vraagt dan aan elke map erin om hetzelfde te doen. Hoe diep het gaat, hoeft het programma niet vooraf te weten. In de natuur zie je het ook: een tak van een varen lijkt op een kleine varen.", "Sorting by splitting and merging is recursion too: sort each half in the same way, until a half has only one number. Folders inside folders on your laptop are searched like this too. A folder first looks at its own files, and then asks each folder inside to do the same. The program does not have to know beforehand how deep it goes. You see it in nature too: a frond of a fern looks like a small fern."],
      bouwer: ["Deze manier heet verdeel en heers, en dit sorteren heet merge sort. Reken maar mee: acht getallen splits je in 4 en 4, dan in tweetallen en dan in losse getallen. Dat zijn 3 keer splitsen. Bij duizend getallen is het maar 10 keer. Elke recursie heeft een stopregel nodig, hier: één getal is al gesorteerd.", "This approach is called divide and conquer, and this sorting is called merge sort. Do the sum: you split eight numbers into 4 and 4, then into pairs and then into single numbers. That is splitting 3 times. With a thousand numbers it is only 10 times. Every recursion needs a stopping rule, here: a single number is already sorted."],
      maker: ["Het hoofdtheorema (master theorem) geeft de looptijd van zulke recursies: T(n) = 2T(n/2) + n is O(n log n). Bomen, zoals mappen en webpagina’s, loop je natuurlijk recursief af (diepte-eerst).", "The master theorem gives the running time of such recursions: T(n) = 2T(n/2) + n is O(n log n). Trees, such as folders and web pages, are naturally walked recursively (depth-first)."]
    },
    {
      kop: ["Reken het na: de toren met drie schijven", "Work it out: the tower with three discs"],
      tekst: ["Een toren van één schijf: één zet. Van twee schijven: de kleine opzij, de grote erheen, de kleine erop: drie zetten. Van drie: eerst de toren van twee (drie zetten), dan de grootste (één), dan weer de toren van twee (drie): zeven zetten. Elke schijf erbij is twee keer zoveel plus één. Bij tien schijven zijn het er al 1023. Probeer het met drie muntjes van verschillende maat, dan voel je hoe het patroon zich herhaalt.", "A tower of one disc: one move. Of two discs: the small one aside, the big one across, the small one on top: three moves. Of three: first the tower of two (three moves), then the largest (one), then the tower of two again (three): seven moves. Every extra disc is twice as many plus one. With ten discs it is already 1023. Try it with three coins of different sizes, and you feel how the pattern repeats itself."],
      bouwer: ["Met tien schijven zijn het 1023 zetten, met twintig ruim een miljoen. Het idee blijft kort, maar het werk groeit snel.", "With ten discs it is 1,023 moves, with twenty over a million. The idea stays short, but the work grows fast."],
      maker: ["Het aantal zetten is 2ⁿ − 1. Elke aanroep die nog wacht, staat op de stapel (call stack). Bij de toren is de stapel nooit dieper dan het aantal schijven, dus het geheugen blijft klein, ook al zijn het veel zetten.", "The number of moves is 2ⁿ − 1. Every call that is still waiting sits on the stack (call stack). With the tower the stack is never deeper than the number of discs, so memory stays small, even though there are many moves."]
    },
    {
      kop: ["De stapel wachtende vragen", "The stack of waiting questions"],
      tekst: ["Terwijl de vraag de rij afgaat, moet iedereen onthouden dat hij nog op een antwoord wacht. Een computer legt die wachtende vragen op een stapel, als borden op elkaar. Een nieuwe vraag komt bovenop. Komt er een antwoord, dan pakt hij het bovenste bord weer weg en gaat daar verder. Die stapel heet de aanroepstapel (call stack). Zo raakt niemand de weg kwijt.", "While the question travels down the queue, everyone has to remember they are still waiting for an answer. A computer puts those waiting questions on a stack, like plates on top of each other. A new question goes on top. When an answer comes, it takes the top plate off again and carries on there. That stack is called the call stack. That way nobody loses the way."],
      bouwer: ["Op elk bord staat waar het programma straks verder moet en welke getallen die vraag gebruikt. De stapel heeft een vaste plek in het geheugen en is niet oneindig groot. Vergeet je de bodem, dan groeit de stapel tot hij vol is en stopt het programma met een fout: stapel vol (stack overflow). Een bekende website voor programmeurs is naar die fout genoemd.", "Each plate holds where the program must continue later and which numbers that question uses. The stack has a fixed place in memory and is not infinitely large. Forget the base case, and the stack grows until it is full and the program stops with an error: stack overflow. A well-known website for programmers is named after that error."],
      maker: ["Elke aanroep maakt een stackframe met terugkeeradres, parameters en lokale variabelen; de stack pointer schuift bij call en return. Een thread krijgt vaak een stack van ongeveer 1 tot 8 MB, dus een recursiediepte van enkele tienduizenden frames is al genoeg voor een overflow. Staartrecursie (de aanroep is de laatste actie) kan een compiler omzetten in een lus die geen nieuwe frames nodig heeft.", "Each call creates a stack frame with the return address, parameters and local variables; the stack pointer moves on call and return. A thread often gets a stack of about 1 to 8 MB, so a recursion depth of a few tens of thousands of frames is already enough for an overflow. Tail recursion (the call is the last action) can be turned by a compiler into a loop that needs no new frames."]
    }
  ],
  proef: {
    w: "toren",
    kop: ["Proefje: verplaats de toren", "Try it: move the tower"],
    tekst: ["Tik op een paaltje om de bovenste schijf te pakken en dan op een ander paaltje om hem neer te leggen. Nooit een grote op een kleine.", "Tap a peg to pick up the top disc and then another peg to put it down. Never a big one on a small one."],
    opdracht: ["Zet de hele toren op het rechterpaaltje.", "Put the whole tower on the right-hand peg."]
  },
  vragen: [
    {
      q: ["Wat doet een opdracht die zichzelf aanroept?", "What does an instruction that calls itself do?"],
      opts: [
        ["Hij lost een kleinere versie van hetzelfde probleem op", "It solves a smaller version of the same problem"],
        ["Hij start de computer opnieuw om het probleem te wissen", "It restarts the computer to wipe the problem away"],
        ["Hij maakt een kopie van zichzelf op een andere computer", "It makes a copy of itself on another computer"],
        ["Hij stopt meteen, want hij is al klaar", "It stops straight away, because it is already done"]
      ],
      a: 0,
      why: ["Elke keer wordt het probleem kleiner, tot het antwoord vanzelf spreekt.", "Each time the problem gets smaller, until the answer is obvious."]
    },
    {
      q: ["Wat gebeurt er als er geen bodem is?", "What happens if there is no bottom?"],
      opts: [
        ["De opdracht roept zichzelf eindeloos aan en de computer loopt vast", "The instruction calls itself forever and the computer gets stuck"],
        ["Het antwoord wordt nul, want er is niets meer om mee te rekenen", "The answer becomes zero, because there is nothing left to work with"],
        ["De computer raadt het antwoord en gaat daarmee verder", "The computer guesses the answer and carries on with it"],
        ["Er gebeurt niets bijzonders, de opdracht stopt gewoon", "Nothing special happens, the instruction just stops"]
      ],
      a: 0,
      why: ["Al die wachtende vragen kosten geheugen, tot het op is.", "All those waiting questions take memory, until it runs out."]
    },
    {
      q: ["Hoe verplaats je een toren van drie schijven?", "How do you move a tower of three discs?"],
      opts: [
        ["Eerst de twee bovenste weg, dan de grootste, dan de twee erop", "First the top two away, then the biggest, then the two on top"],
        ["Eerst de grootste schijf, want die moet onderop staan", "The biggest disc first, because it has to be at the bottom"],
        ["Alle schijven tegelijk, zodat de volgorde gelijk blijft", "All discs at once, so that the order stays the same"],
        ["De onderste twee eerst, dan de kleinste er weer bovenop", "The bottom two first, then the smallest back on top"]
      ],
      a: 0,
      why: ["De twee bovenste zijn zelf een kleinere toren die je op dezelfde manier verplaatst.", "The top two are themselves a smaller tower you move in the same way."]
    }
  ],
  kern: [
    ["Een opdracht die zichzelf aanroept lost een kleinere versie van hetzelfde probleem op.", "An instruction that calls itself solves a smaller version of the same problem."],
    ["Er moet altijd een bodem zijn waar het antwoord meteen bekend is.", "There must always be a bottom where the answer is known straight away."],
    ["Een toren verplaats je door eerst de kleinere toren erboven te verplaatsen.", "You move a tower by first moving the smaller tower on top of it."]
  ]
});
