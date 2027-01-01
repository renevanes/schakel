import { les } from '../../les.ts';

export default les({
  slug: "prog-fouten-vinden",
  titel: ["Fouten vinden", "Finding bugs"],
  doel: ["Ontdek hoe je een fout in een programma opspoort, ook als een AI het schreef.", "Discover how you track down a mistake in a program, even if an AI wrote it."],
  leer: ["Een fout vind je door regel voor regel na te gaan wat er in de vakjes zit, en te kijken waar het voor het eerst anders is dan je verwacht.", "You find a mistake by checking line by line what is in the boxes, and seeing where it first differs from what you expect."],
  kaarten: [
    {
      kop: ["Een bug", "A bug"],
      tekst: ["Een fout in een programma heet een bug, Engels voor beestje. In 1947 vond het team van Grace Hopper een echte mot tussen de contacten van een computer. Ze plakten hem in hun logboek. Het woord bestond al eerder, maar dit werd het bekendste verhaal over debuggen: fouten opsporen. Elke programmeur maakt ze, elke dag. Het hoort dus bij het vak, net als gummen bij tekenen.", "A mistake in a program is called a bug. In 1947 Grace Hopper’s team found a real moth between the contacts of a computer. They taped it into their logbook. The word already existed, but this became the best-known story about debugging: tracking down mistakes. Every programmer makes them, every day. So it is part of the job, like rubbing out is part of drawing."],
      bouwer: ["Debuggen is fouten zoeken en herstellen. Een programma dat een debugger heet, laat het programma regel voor regel lopen en toont bij elke stap wat er in de variabelen zit.", "Debugging is finding and fixing mistakes. A program called a debugger runs the program line by line and shows at every step what is in the variables."],
      maker: ["Een debugger kan het programma stilzetten op een regel die jij kiest, een breekpunt. Daar kun je alle vakjes bekijken en zelfs veranderen, en dan één stap verder gaan. Zo vind je de fout zonder iets aan de code te veranderen.", "A debugger can pause the program at a line you choose, a breakpoint. There you can look at all the boxes and even change them, and then go one step further. That way you find the mistake without changing anything in the code."]
    },
    {
      kop: ["Waar wordt het anders?", "Where does it start to differ?"],
      tekst: ["Een programma doet precies wat er staat, niet wat je bedoelde. Loop het regel voor regel na en vraag bij elke regel: wat zit er nu in de vakjes, en is dat wat ik verwacht? De eerste regel waar het antwoord nee is, is de plek van de fout. Leg het eens hardop uit aan iemand anders, of zelfs aan een badeend. Vaak hoor je jezelf halverwege zeggen waar het misgaat.", "A program does exactly what it says, not what you meant. Walk through it line by line and ask at every line: what is in the boxes now, and is that what I expect? The first line where the answer is no is where the mistake is. Try explaining it out loud to someone else, or even to a rubber duck. Often you hear yourself say halfway through where it goes wrong."],
      bouwer: ["Je speelt zelf de computer: bij elke regel schrijf je op wat er in elke variabele zit. Dat heet een trace. Het verschil tussen wat je verwachtte en wat er staat, wijst de fout aan.", "You play the computer yourself: at every line you write down what is in every variable. That is called a trace. The difference between what you expected and what is there points to the mistake."],
      maker: ["Maak van een trace een tabel: elke regel die draait een rij, elke variabele een kolom. Let in een lus vooral op de eerste en de laatste ronde, want daar gaat het het vaakst mis. Klopt een waarde niet, zoek dan welke regel dat vakje het laatst veranderde: de oorzaak ligt vaak eerder dan de plek waar je het merkt.", "Turn a trace into a table: a row for every line that runs, a column for every variable. In a loop, look above all at the first and the last round, because that is where it goes wrong most often. If a value is wrong, find the line that last changed that box: the cause is often earlier than the place where you notice it."]
    },
    {
      kop: ["Laat het programma praten", "Let the program talk"],
      tekst: ["Je kunt het programma ook laten vertellen wat het doet: zet er tussendoor een regel in die laat zien wat er in een vakje zit. Zo zie je terwijl het draait waar het misgaat. Een AI kan zulke regels voor je toevoegen. Vergelijk het met kruimels strooien in het bos: aan het spoor zie je welke kant het programma op ging. Haal de regels weer weg als je klaar bent.", "You can also let the program tell you what it does: put a line in between that shows what is in a box. That way you see while it runs where it goes wrong. An AI can add such lines for you. Compare it with dropping crumbs in the woods: the trail shows you which way the program went. Remove the lines again when you are done."],
      bouwer: ["Zo’n regel heet een logregel, zoals print(punten). In grote programma’s bewaart een logboek (log) zulke regels met de tijd erbij, zodat je achteraf ziet wat er gebeurde.", "Such a line is called a log line, like print(points). In big programs a log keeps such lines with the time added, so you can see afterwards what happened."],
      maker: ["Een log heeft niveaus: fouten, waarschuwingen, informatie en details. Op een server staan alleen de fouten en waarschuwingen aan, anders wordt het logboek te groot. Zet nooit wachtwoorden of andere geheimen in een log, want veel mensen kunnen het lezen.", "A log has levels: errors, warnings, information and details. On a server only errors and warnings are switched on, otherwise the log gets too big. Never put passwords or other secrets in a log, because many people can read it."]
    },
    {
      kop: ["Ook een AI maakt fouten", "An AI makes mistakes too"],
      tekst: ["Code van een AI ziet er vaak netjes uit, maar kan toch fout zijn. De AI rekent niet na, hij schrijft wat waarschijnlijk klopt. Daarom blijf jij verantwoordelijk: probeer het, en snap op hoofdlijnen wat elke regel doet. Vraag je door, dan zegt hij rustig dat het klopt terwijl dat niet zo is. Een klein proefje met een uitkomst die je al kent, vertelt je meer dan een lang gesprek.", "Code from an AI often looks neat, but can still be wrong. The AI does not check its sums, it writes what is probably right. That is why you remain responsible: try it, and understand roughly what every line does. If you ask further, it calmly says that it is right when it is not. A small trial with an outcome you already know tells you more than a long conversation."],
      bouwer: ["Een AI kan code schrijven die nergens over struikelt, maar het verkeerde doet. Dat heet een logische fout: geen foutmelding, wel een fout antwoord. Die vind je alleen door na te kijken wat eruit komt.", "An AI can write code that trips over nothing, but does the wrong thing. That is called a logic error: no error message, but a wrong answer. You only find it by checking what comes out."],
      maker: ["Laat de AI zijn eigen code uitleggen en zet daar je eigen trace naast. Klopt de uitleg niet met wat er echt in de vakjes zit, dan heb je de fout. Vraag hem ook welke invoer zijn code zou breken: dat vindt vaak de randgevallen.", "Have the AI explain its own code and put your own trace next to it. If the explanation does not match what is really in the boxes, you have found the mistake. Also ask it which input would break its code: that often finds the edge cases."]
    },
    {
      kop: ["Een voorbeeld: het gemiddelde klopt niet", "An example: the average is wrong"],
      tekst: ["Het programma moet het gemiddelde van 4, 6 en 8 geven, dus 6. Het geeft 4,5. Je loopt het na. Na de lus is totaal 18: dat klopt. Daarna deelt het door aantal, en aantal is 4. Aantal begon op 1 in plaats van 0, dus het deelt 18 door 4 en krijgt 4,5. De fout zit in de eerste regel. Eén cijfer verschil, en toch was elke andere regel in orde. Dat is debuggen.", "The program should give the average of 4, 6 and 8, so 6. It gives 4.5. You trace it. After the loop total is 18: that is right. Then it divides by count, and count is 4. Count started at 1 instead of 0, so it divides 18 by 4 and gets 4.5. The mistake is in the first line. One digit off, and yet every other line was fine. That is debugging."],
      bouwer: ["In de trace staat na elke ronde wat er in totaal en aantal zit: 4 en 2, 10 en 3, 18 en 4. Je verwachtte 4 en 1, 10 en 2, 18 en 3. Vanaf de eerste ronde is aantal één te groot, dus de fout zit vóór de lus.", "The trace shows after every round what is in total and count: 4 and 2, 10 and 3, 18 and 4. You expected 4 and 1, 10 and 2, 18 and 3. From the first round count is one too big, so the mistake is before the loop."],
      maker: ["Eén te veel of te weinig is zo’n bekende fout dat hij een eigen naam heeft: off-by-one. Hij zit vaak bij het begin van een teller of bij een grens, zoals kleiner dan tegenover kleiner of gelijk. Een test met een lijst van één getal had hem meteen gevonden: het gemiddelde van 5 moet 5 zijn.", "One too many or too few is such a common mistake that it has its own name: off-by-one. It is often at the start of a counter or at a limit, like less than versus less than or equal. A test with a list of one number would have found it at once: the average of 5 must be 5."]
    },
    {
      kop: ["Halveren tot je hem hebt", "Halve it until you find it"],
      tekst: ["Soms is een programma zo lang dat regel voor regel nalopen te veel werk is. Dan kun je halveren. Kijk halverwege of alles nog klopt. Klopt het daar, dan zit de fout in de tweede helft; zo niet, in de eerste. Kijk dan weer halverwege die helft. Na een paar keer zit je bij de fout, ook in een programma van duizend regels. Na tien keer halveren heb je één regel over.", "Sometimes a program is so long that checking it line by line is too much work. Then you can halve it. Check halfway whether everything is still right. If it is, the error is in the second half; if not, in the first. Then check halfway through that half. After a few times you reach the error, even in a program of a thousand lines. After ten halvings one line is left."],
      bouwer: ["Hetzelfde werkt met versies. Werkte het vorige week wel, dan pak je een versie halverwege: werkt die? Zo vind je in een paar stappen welke wijziging de fout erin bracht. Het belangrijkste blijft: zorg dat je de fout elke keer opnieuw kunt laten gebeuren.", "The same works with versions. If it did work last week, take a version halfway: does that one work? That way you find in a few steps which change brought the error in. The main thing stays: make sure you can make the error happen again every time."],
      maker: ["Git heeft hier een eigen opdracht voor: git bisect. Je wijst één goede en één foute commit aan, en Git kiest steeds de commit halverwege om te testen. Bij duizend commits ben je in ongeveer tien stappen klaar, omdat 2 tot de macht 10 al 1024 is. Met een test die je automatisch laat draaien zoekt Git het zelfs helemaal zelf uit.", "Git has its own command for this: git bisect. You point to one good and one bad commit, and Git keeps picking the commit halfway to test. With a thousand commits you are done in about ten steps, because 2 to the power 10 is already 1024. With a test that runs automatically, Git even works it out entirely on its own."]
    }
  ],
  proef: {
    w: "debug",
    kop: ["Proefje: waar zit de fout?", "Try it: where is the bug?"],
    tekst: ["Dit programma rekent het gemiddelde van 6, 7 en 8 uit. Dat moet 7 zijn, maar het laat 10,5 zien. Tik op de regel met de fout.", "This program works out the average of 6, 7 and 8. That should be 7, but it shows 10.5. Tap the line with the bug."],
    opdracht: ["Vind de regel met de fout.", "Find the line with the bug."]
  },
  vragen: [
    {
      q: ["Hoe vind je waar een fout zit?", "How do you find where a mistake is?"],
      opts: [
        ["Regel voor regel kijken waar het eerst anders gaat dan verwacht", "Check line by line where it first differs from what you expect"],
        ["Het hele programma opnieuw schrijven, dan is de fout weg", "Rewrite the whole program, then the bug is gone"],
        ["Alleen naar de laatste regel kijken, want daar komt het antwoord", "Only look at the last line, because that is where the answer comes out"],
        ["De computer opnieuw opstarten en kijken of het dan werkt", "Restart the computer and see whether it works then"]
      ],
      a: 0,
      why: ["De eerste regel die afwijkt, is de plek van de fout.", "The first line that differs is where the mistake is."]
    },
    {
      q: ["Waarom moet je code van een AI ook controleren?", "Why must you also check code from an AI?"],
      opts: [
        ["De AI schrijft wat waarschijnlijk klopt, niet wat zeker klopt", "The AI writes what is probably right, not what is surely right"],
        ["AI-code is altijd fout, want een AI kan niet programmeren", "AI code is always wrong, because an AI cannot program"],
        ["De AI rekent alles na, maar typt soms een letter verkeerd", "The AI checks its sums, but sometimes types a letter wrong"],
        ["Code van een AI werkt alleen op de computer van de AI", "Code from an AI only works on the AI’s own computer"]
      ],
      a: 0,
      why: ["Netjes uitzien is iets anders dan goed rekenen.", "Looking neat is not the same as calculating right."]
    },
    {
      q: ["Wat doet een extra regel die laat zien wat er in een vakje zit?", "What does an extra line that shows what is in a box do?"],
      opts: [
        ["Je ziet terwijl het draait waar het misgaat", "You see while it runs where it goes wrong"],
        ["Hij herstelt de fout in het vakje zelf", "It fixes the mistake in the box itself"],
        ["Hij maakt het programma sneller en korter", "It makes the program faster and shorter"],
        ["Hij wist het vakje, zodat je opnieuw begint", "It clears the box, so you start again"]
      ],
      a: 0,
      why: ["Zo kijk je mee in de vakjes.", "That way you look into the boxes."]
    }
  ],
  kern: [
    ["Een programma doet precies wat er staat, niet wat je bedoelde.", "A program does exactly what it says, not what you meant."],
    ["De eerste regel waar de vakjes anders zijn dan je verwacht, is de plek van de fout.", "The first line where the boxes differ from what you expect is where the mistake is."],
    ["Ook code van een AI moet je proberen en op hoofdlijnen snappen.", "You must also try code from an AI and understand it roughly."]
  ]
});
