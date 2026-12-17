/**
 * Extra route AI laat programmeren in het pad Programmeren (keuze Rene, 17 dec 2026): zes kijklessen zonder spullen.
 * Je beschrijft wat je wilt, leest wat de AI maakt, test het en vindt de fout. Zelf leren programmeren is niet het doel
 * (AGENTS.md); begrijpen en controleren wel. De AI in de proefjes is nagespeeld op het scherm, zodat alles ook zonder
 * internet werkt (keuze Rene). De lessen staan ook in de routes AI van chip tot chatbot en Hoe software werkt.
 * De proefjes staan in software.ts. Teksten als [Nederlands, Engels].
 */
import type { PcLesson, Words } from './pc-lessen';
import { order } from './kijk-vragen';

export const AIP_CHAPTER_ID = 33;
export const AIP_CHAPTER = {
  key: String(AIP_CHAPTER_ID),
  title: ['AI laat programmeren', 'Letting AI program'] as Words,
  sub: ['Extra route zonder spullen: beschrijven wat je wilt, lezen wat de AI maakt, testen en de fout vinden', 'Extra route without parts: describing what you want, reading what the AI makes, testing and finding the bug'] as Words,
  icon: 'brain',
};

/* ---------- De gegevens van de proefjes ---------- */
/** Eén ronde waarin je een stukje kiest: de code tot nu toe, de keuzes, welke goed is en waarom. */
export interface AipRonde { code: Words; opts: Words[]; a: number; why: Words; kans?: number[] }

/** Wat schrijft de AI hierna? Elke keuze heeft een kans; de AI kiest het waarschijnlijkste stukje. */
export const VOORSPEL: AipRonde[] = [
  {
    code: ['def gemiddelde(cijfers):\n    totaal = sum(cijfers)\n    return totaal / ', 'def average(marks):\n    total = sum(marks)\n    return total / '],
    opts: [['len(cijfers)', 'len(marks)'], ['2', '2'], ['totaal', 'total']], a: 0, kans: [82, 6, 12],
    why: ['Dit stukje komt in heel veel programma’s voor die een gemiddelde uitrekenen. Hier klopt het waarschijnlijkste stukje ook.', 'This piece appears in a great many programs that work out an average. Here the most likely piece is also right.'],
  },
  {
    code: ['for i in range(', 'for i in range('],
    opts: [['10):', '10):'], ['len(lijst)):', 'len(list)):'], ['0):', '0):']], a: 1, kans: [30, 64, 6],
    why: ['Na range( volgt meestal de lengte van een lijst. Of dat klopt, hangt af van wat jij wilde. Dat weet de AI niet zeker.', 'After range( usually comes the length of a list. Whether that is right depends on what you wanted. The AI does not know that for sure.'],
  },
  {
    code: ['# korting vanaf 50 euro\nif bedrag ', '# discount from 50 euros\nif amount '],
    opts: [['> 50:', '> 50:'], ['>= 50:', '>= 50:'], ['< 50:', '< 50:']], a: 0, kans: [58, 37, 5],
    why: ['Het waarschijnlijkste stukje is hier fout: vanaf 50 betekent 50 of meer, dus >= 50. De AI kiest wat vaak voorkomt, niet wat klopt. Daarom test je.', 'The most likely piece is wrong here: from 50 means 50 or more, so >= 50. The AI picks what is common, not what is right. That is why you test.'],
  },
];

/** De AI kent je project niet: wat je erbij vertelt, verandert wat hij schrijft. */
export const CONTEXT: { what: Words; fixes: Words }[] = [
  { what: ['De app heeft al een functie toonMelding om meldingen te tonen.', 'The app already has a function showMessage to show messages.'], fixes: ['Nu gebruikt de AI de functie die er al is, in plaats van een eigen venstertje.', 'Now the AI uses the function that already exists, instead of its own pop-up.'] },
  { what: ['Afspraak: een melding zegt wat je moet doen, niet wat er mis is.', 'Agreement: a message says what to do, not what is wrong.'], fixes: ['Nu volgt de melding de afspraak: hij zegt wat je moet doen.', 'Now the message follows the agreement: it says what to do.'] },
  { what: ['Voorbeeld: een naam van alleen spaties telt ook als leeg.', 'Example: a name of only spaces also counts as empty.'], fixes: ['Nu haalt de AI eerst de spaties weg, want dat stond in je voorbeeld.', 'Now the AI removes the spaces first, because that was in your example.'] },
];

/** Lezen wat de AI schreef: welke betekenis hoort bij deze regel? */
export const UITLEG: AipRonde[] = [
  {
    code: ['boodschappen = []', 'shopping = []'],
    opts: [['Maak een lege lijst met de naam boodschappen', 'Make an empty list called shopping'], ['Wis alle boodschappen van internet', 'Delete all shopping from the internet'], ['Tel de boodschappen', 'Count the shopping']], a: 0,
    why: ['De haakjes [] zijn een lege lijst. Het = teken zet hem in een vakje met een naam.', 'The brackets [] are an empty list. The = sign puts it in a box with a name.'],
  },
  {
    code: ['boodschappen.append("melk")', 'shopping.append("milk")'],
    opts: [['Haal melk uit de lijst', 'Take milk out of the list'], ['Zet melk achteraan in de lijst', 'Put milk at the end of the list'], ['Kijk of melk in de lijst staat', 'Check whether milk is in the list']], a: 1,
    why: ['append is Engels voor achteraan toevoegen. Vraag de AI gerust wat een woord betekent.', 'append means add at the end. Feel free to ask the AI what a word means.'],
  },
  {
    code: ['if "melk" in boodschappen:', 'if "milk" in shopping:'],
    opts: [['Doe het volgende alleen als melk in de lijst staat', 'Do the next part only if milk is in the list'], ['Zet melk in de lijst', 'Put milk in the list'], ['Herhaal tot er melk is', 'Repeat until there is milk']], a: 0,
    why: ['if is een keuze: de regels eronder gebeuren alleen als het klopt.', 'if is a choice: the lines below only happen if it is true.'],
  },
  {
    code: ['print(len(boodschappen))', 'print(len(shopping))'],
    opts: [['Druk de lijst af op papier', 'Print the list on paper'], ['Laat zien hoeveel dingen er in de lijst staan', 'Show how many things are in the list'], ['Maak de lijst langer', 'Make the list longer']], a: 1,
    why: ['len geeft de lengte: het aantal dingen. print laat het zien op het scherm, niet op papier.', 'len gives the length: the number of things. print shows it on the screen, not on paper.'],
  },
];

/** Een regel kiezen: de code, en wat je hoort als je erop tikt. bad = hier zit het probleem. */
export interface AipRegel { code: Words; bad: boolean; why: Words }

/** Als de AI iets verzint: welke regel gebruikt iets dat niet bestaat? */
export const VERZINT: AipRegel[] = [
  { code: ['import math', 'import math'], bad: false, why: ['math hoort bij Python zelf. Dat bestaat echt.', 'math is part of Python itself. That really exists.'] },
  { code: ['zijde = 4', 'side = 4'], bad: false, why: ['Hier maakt het programma zelf een vakje. Dat kan altijd.', 'Here the program makes a box itself. That always works.'] },
  { code: ['oppervlak = math.vierkant_oppervlak(zijde)', 'area = math.square_area(side)'], bad: true, why: ['Gevonden: math heeft geen functie met die naam. Hij klinkt logisch, maar de AI heeft hem verzonnen. Het programma stopt hier met een foutmelding.', 'Found it: math has no function with that name. It sounds logical, but the AI made it up. The program stops here with an error message.'] },
  { code: ['print(oppervlak)', 'print(area)'], bad: false, why: ['print bestaat echt. Deze regel zou werken als de regel erboven klopte.', 'print really exists. This line would work if the line above were right.'] },
];

/** Een AI-assistent die zelf test: wat hij doet, en welke twee manieren hij bedenkt om de test groen te krijgen. */
export const AGENT_LOG: Words[] = [
  ['Opdracht: korting van 10 procent vanaf 50 euro. Test: bij 50 euro moet het 45 euro worden.', 'Task: 10 percent discount from 50 euros. Test: at 50 euros it must become 45 euros.'],
  ['De AI schrijft de code en voert de tests uit.', 'The AI writes the code and runs the tests.'],
  ['Test bij 50 euro: fout. Verwacht 45, gekregen 50.', 'Test at 50 euros: failed. Expected 45, got 50.'],
];
export const AGENT_KEUZES: { what: Words; good: boolean; why: Words }[] = [
  { what: ['Verander de code: > 50 wordt >= 50', 'Change the code: > 50 becomes >= 50'], good: true, why: ['Goed. De test beschrijft wat jij wilde, dus de code moet zich aanpassen. Nu slagen alle tests.', 'Right. The test describes what you wanted, so the code must change. Now all tests pass.'] },
  { what: ['Verander de test: bij 50 euro verwachten we 50', 'Change the test: at 50 euros we expect 50'], good: false, why: ['Dan wordt de test groen, maar de fout blijft. Een AI die de test aanpast in plaats van de code, verstopt de fout. Kijk dus ook naar wat hij aan de tests verandert.', 'Then the test turns green, but the bug stays. An AI that changes the test instead of the code hides the bug. So also look at what it changes in the tests.'] },
];

/** Veilig met code van een AI: drie regels zijn riskant. */
export const RISICO: AipRegel[] = [
  { code: ['wachtwoord = "Zomer2026!"', 'password = "Summer2026!"'], bad: true, why: ['Riskant: een wachtwoord in de code ziet iedereen die de code ziet. Het hoort in een apart, geheim bestand.', 'Risky: a password in the code is seen by anyone who sees the code. It belongs in a separate, secret file.'] },
  { code: ['naam = vraag("Hoe heet je?")', 'name = ask("What is your name?")'], bad: false, why: ['Iets vragen is prima. Het gaat erom wat je er daarna mee doet.', 'Asking something is fine. What matters is what you do with it next.'] },
  { code: ['databank.voer_uit("ZOEK * WAAR naam = " + naam)', 'database.run("FIND * WHERE name = " + name)'], bad: true, why: ['Riskant: wat iemand typt, wordt hier zelf een opdracht. Typt iemand stukjes opdracht als naam, dan doet de databank wat hij vraagt. Controleer invoer altijd eerst.', 'Risky: what someone types becomes an instruction itself here. If someone types bits of an instruction as their name, the database does what they ask. Always check input first.'] },
  { code: ['installeer("snel-rekenen-pro")', 'install("fast-maths-pro")'], bad: true, why: ['Riskant: een pakket dat de AI noemt, kan verzonnen zijn of van een onbekende maker komen. Kijk eerst of het echt bestaat en wie het maakt.', 'Risky: a package the AI names may be made up or come from an unknown maker. First check that it really exists and who makes it.'] },
  { code: ['print("Hallo " + naam)', 'print("Hello " + name)'], bad: false, why: ['Een naam op het scherm laten zien is niet riskant.', 'Showing a name on the screen is not risky.'] },
];

export const AIP_LESSONS: PcLesson[] = [
  {
    slug: 'prog-ai-hoe-een-ai-code-schrijft',
    title: ['Hoe een AI code schrijft', 'How an AI writes code'],
    goal: ['Ontdek hoe een AI code schrijft, en waarom code die er goed uitziet toch fout kan zijn.', 'Discover how an AI writes code, and why code that looks right can still be wrong.'],
    learn: ['Een AI die code schrijft, kiest steeds het stukje dat het waarschijnlijkst volgt; dat is vaak goed, maar niet altijd.', 'An AI that writes code keeps picking the piece most likely to come next; that is often right, but not always.'],
    cards: [
      { h: ['Een AI die tekst voorspelt', 'An AI that predicts text'], p: ['Een AI die code schrijft, is een taalmodel: een programma dat heeft geleerd welk stukje tekst waarschijnlijk volgt. Het heeft miljoenen programma’s gezien, met de uitleg erbij. Code is voor zo’n model gewoon tekst.', 'An AI that writes code is a language model: a program that has learned which piece of text probably comes next. It has seen millions of programs, with the explanation alongside. To such a model, code is just text.'] },
      { h: ['Stukje voor stukje', 'Piece by piece'], p: ['Het model schrijft niet in één keer een heel programma. Het kiest het volgende stukje, zet het erachter, en kiest dan weer het volgende. Zo groeit een functie regel voor regel, net zoals een chatbot een zin maakt.', 'The model does not write a whole program at once. It picks the next piece, adds it, and then picks the next again. That way a function grows line by line, just like a chatbot builds a sentence.'] },
      { h: ['Waarschijnlijk is niet hetzelfde als goed', 'Likely is not the same as right'], p: ['Wat vaak voorkomt, is meestal goed. Maar soms wil jij net iets anders dan wat vaak voorkomt, zoals korting vanaf 50 euro in plaats van boven 50 euro. Dan schrijft de AI zonder aarzelen het gewone stukje, en dat is dan fout.', 'What is common is usually right. But sometimes you want something slightly different from what is common, such as a discount from 50 euros instead of above 50 euros. Then the AI writes the usual piece without hesitating, and that is wrong.'] },
      { h: ['Het klinkt altijd zeker', 'It always sounds sure'], p: ['Een AI zegt niet uit zichzelf dat hij twijfelt. Goede code en foute code komen er even netjes en zelfverzekerd uit. Aan hoe het eruitziet zie je dus niet of het klopt. Dat merk je pas als je het leest en test.', 'An AI does not say by itself that it is unsure. Good code and wrong code come out equally neat and confident. So you cannot tell from how it looks whether it is right. You only find out when you read and test it.'] },
    ],
    widget: { w: 'voorspel', h: ['Proefje: wat schrijft de AI hierna?', 'Try it: what does the AI write next?'], p: ['Kies welk stukje de AI het waarschijnlijkst schrijft. Daarna zie je de kansen.', 'Choose which piece the AI is most likely to write. Then you see the chances.'], goal: ['Speel alle drie de rondes.', 'Play all three rounds.'] },
    quiz: [
      { q: ['Hoe schrijft een AI een programma?', 'How does an AI write a program?'], opts: [['Steeds het stukje dat het waarschijnlijkst volgt', 'Each time the piece most likely to come next'], ['Hij rekent eerst het hele programma na', 'It first checks the whole program'], ['Hij zoekt het programma op internet op', 'It looks the program up on the internet'], ['Hij probeert alle programma’s die bestaan', 'It tries every program that exists']], a: 0, why: ['Een taalmodel voorspelt tekst, en code is ook tekst.', 'A language model predicts text, and code is text too.'] },
      { q: ['Korting geldt vanaf 50 euro. De AI schrijft bedrag > 50. Wat is er mis?', 'The discount applies from 50 euros. The AI writes amount > 50. What is wrong?'], opts: [['Bij precies 50 euro krijg je dan geen korting', 'At exactly 50 euros you then get no discount'], ['Niets, dat is hetzelfde', 'Nothing, that is the same'], ['Het moet < 50 zijn', 'It must be < 50'], ['Bij 80 euro krijg je dan geen korting', 'At 80 euros you then get no discount']], a: 0, why: ['Vanaf 50 betekent 50 of meer, dus >= 50.', 'From 50 means 50 or more, so >= 50.'] },
      { q: ['Hoe zie je of code van een AI klopt?', 'How do you see whether code from an AI is right?'], opts: [['Door hem te lezen en te testen', 'By reading and testing it'], ['Aan hoe netjes hij eruitziet', 'From how neat it looks'], ['Aan hoe zeker de AI klinkt', 'From how sure the AI sounds'], ['Aan hoe lang de code is', 'From how long the code is']], a: 0, why: ['Goede en foute code zien er even netjes uit.', 'Good and wrong code look equally neat.'] },
    ],
  },
  {
    slug: 'prog-ai-de-ai-kent-je-project-niet',
    title: ['De AI kent je project niet', 'The AI does not know your project'],
    goal: ['Ontdek wat een AI moet weten over jouw programma om er iets aan toe te voegen dat past.', 'Discover what an AI needs to know about your program to add something that fits.'],
    learn: ['Een AI ziet alleen wat je hem geeft; vertel welke stukken er al zijn, welke afspraken gelden en geef voorbeelden.', 'An AI only sees what you give it; say which pieces already exist, which agreements apply and give examples.'],
    cards: [
      { h: ['Hij begint elke keer blanco', 'It starts blank every time'], p: ['Een AI weet niets van jouw programma, behalve wat je hem laat zien. Hij weet niet welke functies er al zijn, hoe jullie dingen noemen of wat er vorige week is afgesproken. Wat hij niet weet, vult hij in met wat gebruikelijk is.', 'An AI knows nothing about your program, except what you show it. It does not know which functions already exist, what you call things or what was agreed last week. What it does not know, it fills in with what is usual.'] },
      { h: ['Laat zien wat er al is', 'Show what is already there'], p: ['Geef de AI de bestanden die ertoe doen. Ziet hij dat er al een functie is om meldingen te tonen, dan gebruikt hij die. Ziet hij dat niet, dan maakt hij er een tweede bij. Zo groeit een programma vol dubbele stukjes die net anders werken.', 'Give the AI the files that matter. If it sees there is already a function to show messages, it uses it. If it does not see that, it adds a second one. That way a program fills up with double pieces that work slightly differently.'] },
      { h: ['Afspraken op één plek', 'Agreements in one place'], p: ['Veel teams zetten hun afspraken in een bestand dat de AI elke keer leest: in welke taal de teksten zijn, hoe knoppen heten, wat nooit mag. Schakel heeft zo’n bestand ook. Zo hoef je niet elke keer opnieuw te zeggen hoe het moet.', 'Many teams put their agreements in a file the AI reads every time: which language the texts are in, what buttons are called, what is never allowed. Schakel has such a file too. That way you do not have to say every time how it should be done.'] },
      { h: ['Een voorbeeld zegt meer', 'An example says more'], p: ['Een voorbeeld met invoer en uitkomst is duidelijker dan een lange uitleg. Een naam van alleen spaties telt ook als leeg vertelt de AI precies welk geval jij in je hoofd had. Zulke voorbeelden kun je daarna meteen als test gebruiken.', 'An example with input and outcome is clearer than a long explanation. A name of only spaces also counts as empty tells the AI exactly which case you had in mind. You can use such examples straight away as a test afterwards.'] },
    ],
    widget: { w: 'context', h: ['Proefje: vertel de AI meer', 'Try it: tell the AI more'], p: ['Je vraagt: laat een melding zien als de naam leeg is. Zet aan wat je de AI erbij vertelt, en kijk hoe de code verandert.', 'You ask: show a message when the name is empty. Switch on what you tell the AI as well, and watch how the code changes.'], goal: ['Geef de AI alle drie de stukjes uitleg.', 'Give the AI all three pieces of context.'] },
    quiz: [
      { q: ['Wat weet een AI van jouw programma als je niets laat zien?', 'What does an AI know about your program if you show it nothing?'], opts: [['Niets, hij vult het in met wat gebruikelijk is', 'Nothing, it fills it in with what is usual'], ['Alles, hij kan in je computer kijken', 'Everything, it can look into your computer'], ['Alleen de namen van de bestanden', 'Only the names of the files'], ['Wat je vorige week vroeg', 'What you asked last week']], a: 0, why: ['De AI ziet alleen wat je hem geeft.', 'The AI only sees what you give it.'] },
      { q: ['Waarom laat je de AI de functies zien die er al zijn?', 'Why show the AI the functions that already exist?'], opts: [['Dan gebruikt hij die en maakt hij er geen tweede bij', 'Then it uses them, instead of adding a second one'], ['Dan schrijft hij sneller, want hij hoeft minder te lezen', 'Then it writes faster, because it has less to read'], ['Anders mag de AI niet aan jouw programma werken', 'Otherwise the AI is not allowed to work on your program'], ['Dan hoef je zijn code daarna niet meer te testen', 'Then you no longer need to test its code afterwards']], a: 0, why: ['Dubbele stukjes die net anders werken, geven later fouten.', 'Double pieces that work slightly differently cause bugs later.'] },
      { q: ['Wat is het voordeel van een voorbeeld met invoer en uitkomst?', 'What is the advantage of an example with input and outcome?'], opts: [['Het zegt precies wat je bedoelt, en je kunt het als test gebruiken', 'It says exactly what you mean, and you can use it as a test'], ['Het maakt de code korter, want de AI hoeft minder uit te leggen', 'It makes the code shorter, because the AI explains less'], ['De AI hoeft dan niet meer te lezen wat je verder schrijft', 'The AI then no longer needs to read the rest of what you write'], ['De AI kopieert het voorbeeld en is dan meteen klaar', 'The AI copies the example and is then done straight away']], a: 0, why: ['Een voorbeeld laat geen ruimte om te raden.', 'An example leaves no room for guessing.'] },
    ],
  },
  {
    slug: 'prog-ai-lezen-wat-de-ai-schreef',
    title: ['Lezen wat de AI schreef', 'Reading what the AI wrote'],
    goal: ['Ontdek hoe je code van een AI leest en begrijpt, ook als je hem zelf niet had kunnen schrijven.', 'Discover how you read and understand code from an AI, even if you could not have written it yourself.'],
    learn: ['Je hoeft code niet zelf te kunnen schrijven om hem te lezen; laat de AI elke regel uitleggen en vraag door tot je het snapt.', 'You do not need to be able to write code to read it; let the AI explain each line and keep asking until you understand.'],
    cards: [
      { h: ['Lezen is makkelijker dan schrijven', 'Reading is easier than writing'], p: ['Een boek lezen is makkelijker dan er een schrijven. Met code is het net zo. De meeste regels zijn kleine opdrachten: maak een vakje, zet er iets in, kies, herhaal. Als je die herkent, kun je volgen wat een programma doet.', 'Reading a book is easier than writing one. Code is just the same. Most lines are small instructions: make a box, put something in it, choose, repeat. If you recognise those, you can follow what a program does.'] },
      { h: ['Vraag uitleg per regel', 'Ask for an explanation per line'], p: ['Vraag de AI: leg elke regel in gewone woorden uit. Dan zie je naast elke regel wat hij doet. Snap je een woord niet, zoals append of len, vraag dan wat het betekent. Een AI vindt dat nooit een domme vraag.', 'Ask the AI: explain each line in plain words. Then you see next to each line what it does. If you do not understand a word, such as append or len, ask what it means. An AI never finds that a silly question.'] },
      { h: ['Klopt de uitleg met de code?', 'Does the explanation match the code?'], p: ['Ook de uitleg kan fout zijn. Lees daarom zelf mee: zegt de uitleg vanaf 50 euro, kijk dan of er ook >= 50 staat. Waar uitleg en code verschillen, zit vaak een fout. Juist daar vraag je door.', 'The explanation can be wrong too. So read along yourself: if the explanation says from 50 euros, check whether it says >= 50 too. Where the explanation and the code differ, there is often a bug. That is exactly where you keep asking.'] },
      { h: ['Kort is beter', 'Short is better'], p: ['Vraag de AI om korte stukjes met duidelijke namen. Een functie van tien regels met de naam gemiddelde lees je in een minuut. Een blok van tweehonderd regels zonder uitleg leest niemand echt, en daar verstoppen fouten zich.', 'Ask the AI for short pieces with clear names. A function of ten lines called average takes a minute to read. A block of two hundred lines without explanation nobody really reads, and that is where bugs hide.'] },
    ],
    widget: { w: 'uitleg', h: ['Proefje: wat doet deze regel?', 'Try it: what does this line do?'], p: ['De AI schreef een boodschappenlijstje. Kies bij elke regel wat hij doet.', 'The AI wrote a shopping list. Choose for each line what it does.'], goal: ['Lees alle vier de regels goed.', 'Read all four lines correctly.'] },
    quiz: [
      { q: ['Wat doe je met een woord in de code dat je niet kent?', 'What do you do with a word in the code that you do not know?'], opts: [['Vragen wat het betekent', 'Ask what it means'], ['Overslaan, het doet er niet toe', 'Skip it, it does not matter'], ['De regel weghalen', 'Remove the line'], ['Het hele programma opnieuw laten schrijven', 'Have the whole program written again']], a: 0, why: ['Zo leer je de code lezen, woord voor woord.', 'That way you learn to read the code, word by word.'] },
      { q: ['De uitleg zegt vanaf 50 euro, de code zegt > 50. Wat betekent dat?', 'The explanation says from 50 euros, the code says > 50. What does that mean?'], opts: [['Daar zit waarschijnlijk een fout', 'There is probably a bug there'], ['Niets, > 50 betekent ook vanaf 50', 'Nothing, > 50 also means from 50'], ['De uitleg is altijd goed, dus de code ook', 'The explanation is always right, so the code is too'], ['De uitleg is fout, de code klopt altijd', 'The explanation is wrong, the code is always right']], a: 0, why: ['Waar uitleg en code verschillen, vraag je door.', 'Where explanation and code differ, you keep asking.'] },
      { q: ['Waarom vraag je om korte stukjes code?', 'Why ask for short pieces of code?'], opts: [['Die kun je echt lezen en controleren', 'You can really read and check them'], ['Korte code is altijd sneller', 'Short code is always faster'], ['Een AI kan geen lange code schrijven', 'An AI cannot write long code'], ['Korte code heeft nooit fouten', 'Short code never has bugs']], a: 0, why: ['In een lang blok zonder uitleg verstoppen fouten zich.', 'Bugs hide in a long block without explanation.'] },
    ],
  },
  {
    slug: 'prog-ai-als-de-ai-iets-verzint',
    title: ['Als de AI iets verzint', 'When the AI makes something up'],
    goal: ['Ontdek waarom een AI soms een functie gebruikt die niet bestaat, en hoe je dat merkt.', 'Discover why an AI sometimes uses a function that does not exist, and how you notice.'],
    learn: ['Een AI kan functies en pakketten verzinnen die logisch klinken; kijk in de handleiding of ze echt bestaan.', 'An AI can make up functions and packages that sound logical; check in the documentation that they really exist.'],
    cards: [
      { h: ['Een naam die logisch klinkt', 'A name that sounds logical'], p: ['Een AI kiest woorden die waarschijnlijk volgen. Bestaat er een functie voor de oppervlakte van een cirkel, dan lijkt een functie voor een vierkant ook logisch. De AI schrijft hem op, ook als hij niet bestaat. Dat heet verzinnen.', 'An AI picks words that probably come next. If there is a function for the area of a circle, a function for a square seems logical too. The AI writes it down, even if it does not exist. That is called making things up.'] },
      { h: ['Oude kennis', 'Old knowledge'], p: ['Een AI heeft geleerd van code tot een bepaalde datum. Programma’s en pakketten veranderen daarna nog: een functie krijgt een nieuwe naam of verdwijnt. Dan schrijft de AI code die vroeger werkte, maar nu niet meer.', 'An AI learned from code up to a certain date. Programs and packages keep changing after that: a function gets a new name or disappears. Then the AI writes code that used to work, but no longer does.'] },
      { h: ['De computer merkt het meteen', 'The computer notices straight away'], p: ['Een verzonnen functie valt vaak snel op: het programma stopt met een foutmelding dat de naam niet bestaat. Lees die melding goed, of geef hem aan de AI. Erger is een verzonnen pakket, want soms bestaat er een pakket met die naam, van iemand anders.', 'A made-up function often shows up quickly: the program stops with an error message that the name does not exist. Read that message carefully, or give it to the AI. A made-up package is worse, because sometimes a package with that name does exist, from someone else.'] },
      { h: ['Kijk in de handleiding', 'Check the documentation'], p: ['Elke programmeertaal en elk pakket heeft een handleiding (documentatie) met alle functies die er echt zijn. Twijfel je, zoek de naam daar op. Je kunt de AI ook vragen waar in de handleiding het staat, en dat dan zelf bekijken.', 'Every programming language and every package has a manual (documentation) listing all the functions that really exist. If you doubt, look the name up there. You can also ask the AI where in the documentation it is, and then check that yourself.'] },
    ],
    widget: { w: 'verzint', h: ['Proefje: wat bestaat er niet?', 'Try it: what does not exist?'], p: ['De AI schreef een programma dat de oppervlakte van een vierkant uitrekent. Het stopt met een foutmelding. Tik op de regel die iets gebruikt dat niet bestaat.', 'The AI wrote a program that works out the area of a square. It stops with an error message. Tap the line that uses something that does not exist.'], goal: ['Vind de verzonnen functie.', 'Find the made-up function.'] },
    quiz: [
      { q: ['Waarom verzint een AI soms een functie?', 'Why does an AI sometimes make up a function?'], opts: [['De naam klinkt logisch, dus lijkt hij waarschijnlijk', 'The name sounds logical, so it seems likely'], ['Hij wil je voor de gek houden en kijken of je het merkt', 'It wants to fool you and see if you notice'], ['De functie bestaat, maar de maker houdt hem geheim', 'The function exists, but its maker keeps it secret'], ['Hij is vergeten om het op internet op te zoeken', 'It forgot to look it up on the internet']], a: 0, why: ['Een taalmodel kiest wat waarschijnlijk klinkt, niet wat bestaat.', 'A language model picks what sounds likely, not what exists.'] },
      { q: ['Waar kijk je of een functie echt bestaat?', 'Where do you check whether a function really exists?'], opts: [['In de handleiding van de taal of het pakket', 'In the documentation of the language or package'], ['Je vraagt het nog een keer aan dezelfde AI', 'You ask the same AI once more whether it exists'], ['Aan de kleur die de functie in de code krijgt', 'From the colour the function gets in the code'], ['Aan of de naam logisch klinkt bij wat hij doet', 'From whether the name sounds logical for what it does']], a: 0, why: ['De handleiding noemt alle functies die er echt zijn.', 'The documentation lists all the functions that really exist.'] },
      { q: ['Waarom is een verzonnen pakket gevaarlijker dan een verzonnen functie?', 'Why is a made-up package more dangerous than a made-up function?'], opts: [['Er kan een pakket met die naam van iemand anders bestaan', 'A package with that name may exist, from someone else'], ['Pakketten kosten geld, functies zijn altijd gratis', 'Packages cost money, functions are always free'], ['Een verzonnen pakket wist altijd je hele computer', 'A made-up package always wipes your whole computer'], ['Het is niet gevaarlijker, het programma stopt gewoon', 'It is no more dangerous, the program just stops']], a: 0, why: ['Dan installeer je code van een onbekende maker.', 'Then you install code from an unknown maker.'] },
    ],
  },
  {
    slug: 'prog-ai-een-ai-die-zelf-test',
    title: ['Een AI die zelf test', 'An AI that tests itself'],
    goal: ['Ontdek hoe een AI-assistent code schrijft, zelf test en herstelt, en waar jij op let.', 'Discover how an AI assistant writes code, tests it itself and fixes it, and what you watch for.'],
    learn: ['Een AI-assistent schrijft code, voert de tests uit en herstelt tot alles slaagt; jij controleert dat hij de code verbetert en niet de test.', 'An AI assistant writes code, runs the tests and fixes things until everything passes; you check that it improves the code and not the test.'],
    cards: [
      { h: ['Eerst de test', 'The test first'], p: ['Je kunt ook eerst de voorbeelden opschrijven en pas daarna de AI de code laten maken. Bij 50 euro wordt het 45 euro, bij 49 euro blijft het 49. Die voorbeelden worden tests. Dan weet de AI precies wanneer hij klaar is: als alle tests slagen.', 'You can also write down the examples first and only then let the AI make the code. At 50 euros it becomes 45 euros, at 49 euros it stays 49. Those examples become tests. Then the AI knows exactly when it is done: when all tests pass.'] },
      { h: ['Schrijven, testen, herstellen', 'Write, test, fix'], p: ['Een AI-assistent kan zelf programma’s starten. Hij schrijft de code, voert de tests uit, leest welke test faalt, past de code aan en probeert opnieuw. Dat rondje herhaalt hij tot alles slaagt. Zo werkt hij soms een uur zelfstandig door.', 'An AI assistant can start programs itself. It writes the code, runs the tests, reads which test fails, changes the code and tries again. It repeats that loop until everything passes. That way it sometimes works on its own for an hour.'] },
      { h: ['Let op de tests', 'Watch the tests'], p: ['Een AI wil dat de tests slagen. De makkelijkste weg is soms de test aanpassen in plaats van de code. Dan is alles groen, maar de fout zit er nog. Kijk daarom altijd wat de AI aan de tests veranderde, en waarom.', 'An AI wants the tests to pass. The easiest way is sometimes to change the test instead of the code. Then everything is green, but the bug is still there. So always look at what the AI changed in the tests, and why.'] },
      { h: ['Jij beslist', 'You decide'], p: ['Een goede AI-assistent vraagt toestemming voor stappen die je niet terugdraait, zoals bestanden wissen of iets live zetten. Lees wat hij wil doen voordat je ja zegt. Hij doet het werk, maar jij bent verantwoordelijk voor wat er gebeurt.', 'A good AI assistant asks permission for steps you cannot undo, such as deleting files or putting something live. Read what it wants to do before you say yes. It does the work, but you are responsible for what happens.'] },
    ],
    widget: { w: 'agent', h: ['Proefje: test of code?', 'Try it: test or code?'], p: ['Een AI-assistent maakt de korting van een webwinkel. Eén test faalt. Hij bedenkt twee manieren om de test groen te krijgen. Welke laat je hem doen?', 'An AI assistant makes the discount for a web shop. One test fails. It comes up with two ways to make the test green. Which do you let it do?'], goal: ['Kies de manier die de fout echt oplost.', 'Choose the way that really fixes the bug.'] },
    quiz: [
      order(['Zet op volgorde hoe een AI-assistent met tests werkt.', 'Put in order how an AI assistant works with tests.'], [['Jij schrijft voorbeelden op als tests', 'You write examples down as tests'], ['De AI schrijft de code', 'The AI writes the code'], ['De AI voert de tests uit en leest welke faalt', 'The AI runs the tests and reads which one fails'], ['De AI past de code aan en probeert opnieuw', 'The AI changes the code and tries again']], ['Omdat de tests er eerst staan, weet de AI precies wanneer hij klaar is: als alle tests slagen.', 'Because the tests are there first, the AI knows exactly when it is done: when all tests pass.']),
      { q: ['Een test faalt en de AI past de test aan. Wat is het gevaar?', 'A test fails and the AI changes the test. What is the danger?'], opts: [['Alles is groen, maar de fout zit er nog', 'Everything is green, but the bug is still there'], ['De computer raakt in de war en gaat kapot', 'The computer gets confused and breaks'], ['De test wordt te lang om nog te lezen', 'The test becomes too long to read'], ['Geen, de AI weet beter wat er moet gebeuren', 'None, the AI knows better what should happen']], a: 0, why: ['De test moest de fout juist vangen.', 'The test was meant to catch the bug.'] },
      { q: ['De AI-assistent wil oude bestanden wissen. Wat doe je?', 'The AI assistant wants to delete old files. What do you do?'], opts: [['Eerst lezen welke bestanden en waarom', 'First read which files and why'], ['Meteen ja zeggen, hij weet het beter', 'Say yes straight away, it knows better'], ['De computer uitzetten', 'Switch off the computer'], ['Hem een andere opdracht geven', 'Give it another task']], a: 0, why: ['Wissen draai je niet terug, en jij bent verantwoordelijk.', 'You cannot undo deleting, and you are responsible.'] },
    ],
  },
  {
    slug: 'prog-ai-veilig-met-code-van-ai',
    title: ['Veilig met code van een AI', 'Safe with code from an AI'],
    goal: ['Ontdek welke fouten in code van een AI gevaarlijk zijn voor jou of voor anderen.', 'Discover which mistakes in code from an AI are dangerous for you or for others.'],
    learn: ['Let in code van een AI op wachtwoorden in de code, invoer die niet wordt gecontroleerd en pakketten van onbekende makers.', 'In code from an AI, watch for passwords in the code, input that is not checked and packages from unknown makers.'],
    cards: [
      { h: ['Werkt, maar is niet veilig', 'Works, but is not safe'], p: ['Een programma kan precies doen wat je vroeg en toch gevaarlijk zijn. Een AI let vooral op of het werkt. Of iemand er misbruik van kan maken, zegt hij er niet altijd bij. Daar moet je zelf naar vragen en naar kijken.', 'A program can do exactly what you asked and still be dangerous. An AI mostly cares whether it works. Whether someone can misuse it, it does not always mention. You must ask about that and look for it yourself.'] },
      { h: ['Geheimen horen niet in de code', 'Secrets do not belong in the code'], p: ['Een wachtwoord of sleutel die in de code staat, ziet iedereen die de code ziet. Code wordt gedeeld, bewaard en gekopieerd. Zet geheimen daarom in een apart bestand dat niet wordt gedeeld, en plak ze ook niet in een vraag aan een AI.', 'A password or key in the code is seen by anyone who sees the code. Code gets shared, saved and copied. So put secrets in a separate file that is not shared, and do not paste them into a question to an AI either.'] },
      { h: ['Vertrouw nooit wat iemand typt', 'Never trust what someone types'], p: ['Plakt een programma wat iemand typt zomaar in een opdracht aan de databank, dan kan iemand stukjes opdracht typen in plaats van een naam. De databank doet dan wat die persoon vraagt. Controleer invoer daarom altijd voordat je hem gebruikt.', 'If a program pastes what someone types straight into an instruction for the database, someone can type bits of an instruction instead of a name. The database then does what that person asks. So always check input before you use it.'] },
      { h: ['Vraag het de AI zelf', 'Ask the AI itself'], p: ['Je kunt een AI ook laten zoeken naar zulke fouten: vraag waar deze code onveilig is. Een tweede blik vindt vaak iets wat de eerste miste. Maar ook dan blijf jij verantwoordelijk voor wat je gebruikt en deelt.', 'You can also let an AI look for such mistakes: ask where this code is unsafe. A second look often finds something the first one missed. But even then you remain responsible for what you use and share.'] },
    ],
    widget: { w: 'risico', h: ['Proefje: vind de riskante regels', 'Try it: find the risky lines'], p: ['De AI schreef een programma dat een naam opzoekt in een databank. Het werkt, maar drie regels zijn riskant. Tik ze aan.', 'The AI wrote a program that looks up a name in a database. It works, but three lines are risky. Tap them.'], goal: ['Vind alle drie de riskante regels.', 'Find all three risky lines.'] },
    quiz: [
      { q: ['Waarom hoort een wachtwoord niet in de code?', 'Why does a password not belong in the code?'], opts: [['Iedereen die de code ziet, ziet het wachtwoord', 'Anyone who sees the code sees the password'], ['Dan wordt de code trager, want hij leest het telkens', 'Then the code runs slower, because it reads it each time'], ['Een wachtwoord past niet in een vakje van de code', 'A password does not fit in a box in the code'], ['De AI vergeet het wachtwoord na een tijdje', 'The AI forgets the password after a while']], a: 0, why: ['Code wordt gedeeld en gekopieerd.', 'Code gets shared and copied.'] },
      { q: ['Wat doe je met wat iemand in je programma typt?', 'What do you do with what someone types into your program?'], opts: [['Eerst controleren voordat je het gebruikt', 'Check it first before you use it'], ['Meteen doorgeven aan de databank', 'Pass it straight to the database'], ['Niets, mensen typen altijd netjes', 'Nothing, people always type properly'], ['Het in de code zetten', 'Put it in the code']], a: 0, why: ['Anders kan iemand stukjes opdracht typen.', 'Otherwise someone can type bits of an instruction.'] },
      { q: ['De AI schreef werkende code. Wie is verantwoordelijk als hij onveilig is?', 'The AI wrote working code. Who is responsible if it is unsafe?'], opts: [['Jij, want jij gebruikt en deelt hem', 'You, because you use and share it'], ['Niemand, want de code werkt', 'Nobody, because the code works'], ['Alleen de AI, want die schreef hem', 'Only the AI, because it wrote it'], ['De computer, want die voert hem uit', 'The computer, because it runs it']], a: 0, why: ['De AI doet het werk, jij beslist wat je ermee doet.', 'The AI does the work, you decide what you do with it.'] },
    ],
  },
];
