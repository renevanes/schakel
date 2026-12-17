/**
 * Extra route Hoe software werkt in het pad Programmeren (plan invalshoeken, stap 6, 15 dec 2026): zeven kijklessen
 * zonder spullen over hoe een programma in elkaar zit en hoe je met AI software laat maken en controleert.
 * Zelf leren programmeren is niet het doel (AGENTS.md); begrijpen wel. Ze staan ook in de route Hoe software werkt.
 * De proefjes staan in software.ts. Teksten als [Nederlands, Engels].
 */
import type { PcLesson, Words } from './pc-lessen';
import { multi } from './kijk-vragen';

export const SOFT_CHAPTER_ID = 32;
export const SOFT_CHAPTER = {
  key: String(SOFT_CHAPTER_ID),
  title: ['Hoe software werkt', 'How software works'] as Words,
  sub: ['Extra route zonder spullen: geheugenvakjes met een naam, stukjes die je hergebruikt, apps en servers, en software maken met AI', 'Extra route without parts: memory boxes with a name, pieces you reuse, apps and servers, and making software with AI'] as Words,
  icon: 'board',
};

/* ---------- De gegevens van de proefjes ---------- */
/** Een kort programma met geheugenvakjes: elke regel zet één vakje. */
export const VAR_LINES: { code: string; set: string; to: (v: Record<string, number>) => number; say: Words }[] = [
  { code: 'punten = 0', set: 'punten', to: () => 0, say: ['Maak een vakje punten en zet er 0 in.', 'Make a box called points and put 0 in it.'] },
  { code: 'levens = 3', set: 'levens', to: () => 3, say: ['Maak een vakje levens en zet er 3 in.', 'Make a box called lives and put 3 in it.'] },
  { code: 'punten = punten + 10', set: 'punten', to: (v) => v.punten + 10, say: ['Pak wat in punten zit, tel er 10 bij en zet het terug.', 'Take what is in points, add 10 and put it back.'] },
  { code: 'levens = levens - 1', set: 'levens', to: (v) => v.levens - 1, say: ['Pak wat in levens zit, haal er 1 af en zet het terug.', 'Take what is in lives, take 1 away and put it back.'] },
  { code: 'punten = punten * 2', set: 'punten', to: (v) => v.punten * 2, say: ['Verdubbel wat in punten zit.', 'Double what is in points.'] },
];
/** De namen van de vakjes in het Engels: de code blijft hetzelfde, de uitleg niet. */
export const VAR_NAMES: Record<string, Words> = { punten: ['punten', 'points'], levens: ['levens', 'lives'] };
/** Een stukje dat je vaker gebruikt: teken een vierkant met deze zijden. */
export const SQUARE_SIZES = [1, 2, 3, 4];
/** Van tik tot scherm: wat er gebeurt als je in een app op Ververs tikt. */
export const APP_STEPS: Words[] = [
  ['Je tikt in de weer-app op Ververs', 'You tap Refresh in the weather app'],
  ['De app stuurt een verzoek over internet naar de server: geef het weer voor Utrecht', 'The app sends a request over the internet to the server: give me the weather for Utrecht'],
  ['De server zoekt de gegevens op in zijn databank', 'The server looks up the data in its database'],
  ['De server stuurt alleen de getallen terug, zonder plaatjes', 'The server sends back only the numbers, without pictures'],
  ['De app tekent de zon en de temperatuur op je scherm', 'The app draws the sun and the temperature on your screen'],
];
export const APP_START = [2, 0, 4, 1, 3];
/** Opdrachten aan een AI die code schrijft: duidelijk genoeg of te vaag? */
export const PROMPTS: { what: Words; clear: boolean }[] = [
  { what: ['Maak een app', 'Make an app'], clear: false },
  { what: ['Maak een rekenmachine voor de telefoon die plus en min kan, met grote knoppen, en die nooit door nul deelt', 'Make a calculator for the phone that can do plus and minus, with big buttons, and that never divides by zero'], clear: true },
  { what: ['Doe het beter', 'Do it better'], clear: false },
  { what: ['De knop Opslaan doet niets als de naam leeg is. Laat dan een melding zien: Vul eerst een naam in', 'The Save button does nothing when the name is empty. Show a message then: Fill in a name first'], clear: true },
  { what: ['Fix de fout', 'Fix the bug'], clear: false },
];
/** Fouten vinden: dit programma rekent het gemiddelde van drie cijfers uit, maar het antwoord klopt niet. */
export const BUG_LINES: { code: string; why: Words }[] = [
  { code: 'cijfers = [6, 7, 8]', why: ['Hier staan de drie cijfers. Dat klopt.', 'Here are the three marks. That is right.'] },
  { code: 'totaal = 6 + 7 + 8', why: ['Opgeteld is dat 21. Dat klopt.', 'Added up that is 21. That is right.'] },
  { code: 'gemiddelde = totaal / 2', why: ['Gevonden: je moet delen door 3, want er zijn drie cijfers.', 'Found it: you must divide by 3, because there are three marks.'] },
  { code: 'toon(gemiddelde)', why: ['Dit laat alleen zien wat er al is uitgerekend.', 'This only shows what has already been worked out.'] },
];
export const BUG_AT = 2;
/** Testen: korting vanaf 50 euro, maar de code zegt "meer dan 50". Welke bedragen probeer je? */
export const TEST_AMOUNTS = [20, 49, 50, 80];
export const DISCOUNT_FROM = 50;
/** Versies bewaren: in welke versie zat de fout nog niet? */
export const VERSIONS: { name: string; what: Words; ok: boolean }[] = [
  { name: 'v1', what: ['Eerste versie: je kunt een lijstje maken', 'First version: you can make a list'], ok: true },
  { name: 'v2', what: ['Je kunt dingen afvinken', 'You can tick things off'], ok: true },
  { name: 'v3', what: ['Nieuwe kleuren, maar afvinken werkt niet meer', 'New colours, but ticking off no longer works'], ok: false },
  { name: 'v4', what: ['Grotere letters, afvinken werkt nog steeds niet', 'Bigger letters, ticking off still does not work'], ok: false },
];
export const LAST_GOOD = 1;

export const SOFT_LESSONS: PcLesson[] = [
  {
    slug: 'prog-een-naam-voor-een-geheugenvakje',
    title: ['Een naam voor een geheugenvakje', 'A name for a memory box'],
    goal: ['Ontdek hoe een programma iets onthoudt, zoals je punten in een spel.', 'Discover how a program remembers something, like your points in a game.'],
    learn: ['Een variabele is een geheugenvakje met een naam; een programma leest wat erin zit en zet er iets nieuws in.', 'A variable is a memory box with a name; a program reads what is in it and puts something new in it.'],
    cards: [
      { h: ['Vakjes met een nummer', 'Boxes with a number'], p: ['Het geheugen van een computer is een lange rij vakjes, elk met een nummer. Een programmeur wil niet onthouden dat de punten in vakje 4182 staan. Daarom geeft een programmeertaal een vakje een naam, zoals punten.', 'A computer’s memory is a long row of boxes, each with a number. A programmer does not want to remember that the points are in box 4182. That is why a programming language gives a box a name, such as points.'] },
      { h: ['Een vakje met een naam', 'A box with a name'], p: ['Zo’n geheugenvakje met een naam heet een variabele. Met punten = 0 maak je het vakje en zet je er 0 in. De computer zoekt zelf een vrij vakje en onthoudt welk nummer bij de naam hoort.', 'Such a memory box with a name is called a variable. With points = 0 you make the box and put 0 in it. The computer finds a free box itself and remembers which number goes with the name.'] },
      { h: ['Het is geen som', 'It is not a sum'], p: ['punten = punten + 10 lijkt een rare som, want iets kan niet tien meer zijn dan zichzelf. Maar het is een opdracht: pak wat in punten zit, tel er 10 bij en zet het terug in hetzelfde vakje. Het = teken betekent hier: zet in.', 'points = points + 10 looks like a strange sum, because nothing can be ten more than itself. But it is an instruction: take what is in points, add 10 and put it back in the same box. The = sign here means: put in.'] },
      { h: ['Overal vakjes', 'Boxes everywhere'], p: ['Je score in een spel, de inhoud van je winkelmandje en de tekst die je typt staan allemaal in variabelen. Een goede naam zegt wat erin zit. Zo kan een ander, of een AI, het programma later nog begrijpen.', 'Your score in a game, the contents of your shopping basket and the text you type all sit in variables. A good name says what is in it. That way someone else, or an AI, can still understand the program later.'] },
    ],
    widget: { w: 'vakjes', h: ['Proefje: volg de vakjes', 'Try it: follow the boxes'], p: ['Voer het programma regel voor regel uit en kijk wat er in de vakjes komt.', 'Run the program line by line and watch what goes into the boxes.'], goal: ['Voer alle regels uit.', 'Run all the lines.'] },
    quiz: [
      { q: ['Wat is een variabele?', 'What is a variable?'], opts: [['Een geheugenvakje met een naam', 'A memory box with a name'], ['Een fout in een programma', 'A mistake in a program'], ['Een soort scherm', 'A kind of screen'], ['Een getal dat nooit verandert', 'A number that never changes']], a: 0, why: ['De naam wijst naar een vakje in het geheugen.', 'The name points to a box in memory.'] },
      { q: ['In punten zit 5. Wat zit erin na punten = punten + 10?', 'Points holds 5. What does it hold after points = points + 10?'], opts: [['15', '15'], ['10', '10'], ['5', '5'], ['510', '510']], a: 0, why: ['Pak 5, tel er 10 bij en zet 15 terug.', 'Take 5, add 10 and put 15 back.'] },
      { q: ['Waarom geef je een variabele een duidelijke naam?', 'Why give a variable a clear name?'], opts: [['Zodat anderen en een AI het programma later begrijpen', 'So others and an AI understand the program later'], ['Dan rekent de computer sneller, want hij zoekt minder', 'Then the computer calculates faster, because it searches less'], ['Anders vindt de computer het vakje niet meer terug', 'Otherwise the computer cannot find the box again'], ['Dan kost het programma minder geheugen', 'Then the program takes up less memory']], a: 0, why: ['De computer maakt de naam niets uit, mensen wel.', 'The computer does not care about the name, people do.'] },
    ],
  },
  {
    slug: 'prog-een-stukje-dat-je-vaker-gebruikt',
    title: ['Een stukje dat je vaker gebruikt', 'A piece you use more often'],
    goal: ['Ontdek hoe een programma een rijtje opdrachten een naam geeft, zodat je het steeds opnieuw kunt gebruiken.', 'Discover how a program gives a row of instructions a name, so you can use it again and again.'],
    learn: ['Een functie is een rijtje opdrachten met een naam; je roept hem aan met een waarde, en hij doet steeds hetzelfde werk met die waarde.', 'A function is a row of instructions with a name; you call it with a value, and it does the same work with that value every time.'],
    cards: [
      { h: ['Steeds hetzelfde opschrijven', 'Writing the same thing again and again'], p: ['Stel dat je een robot een vierkant laat rijden: vier keer rechtdoor en een kwartslag draaien. Wil je drie vierkanten, dan schrijf je die acht opdrachten drie keer op. Dat is veel werk, en één fout moet je dan op drie plekken herstellen.', 'Say you make a robot drive a square: four times straight ahead and a quarter turn. If you want three squares, you write those eight instructions three times. That is a lot of work, and one mistake then has to be fixed in three places.'] },
      { h: ['Geef het een naam', 'Give it a name'], p: ['Een programmeertaal laat je een rijtje opdrachten een naam geven, zoals vierkant. Daarna schrijf je alleen nog vierkant(), en de computer voert het hele rijtje uit. Zo’n rijtje met een naam heet een functie. Als je hem gebruikt, roep je hem aan.', 'A programming language lets you give a row of instructions a name, such as square. After that you just write square(), and the computer runs the whole row. Such a named row is called a function. When you use it, you call it.'] },
      { h: ['Met een waarde erbij', 'With a value'], p: ['Een functie kan een waarde meekrijgen, zoals hoe groot het vierkant moet zijn: vierkant(3). Binnen de functie staat die waarde in een vakje, bijvoorbeeld zijde. Zo werkt hetzelfde stukje voor elk formaat.', 'A function can take a value, such as how big the square must be: square(3). Inside the function that value sits in a box, for example side. That way the same piece works for every size.'] },
      { h: ['Bouwen met blokken van anderen', 'Building with other people’s blocks'], p: ['Elke app is gebouwd uit duizenden functies, en de meeste zijn door anderen geschreven: om een foto te tonen, een bericht te versturen of een knop te tekenen. Je hoeft niet te weten hoe ze vanbinnen werken, alleen wat je erin stopt en wat eruit komt.', 'Every app is built from thousands of functions, and most were written by others: to show a photo, send a message or draw a button. You do not need to know how they work inside, only what you put in and what comes out.'] },
    ],
    widget: { w: 'functie', h: ['Proefje: roep de functie aan', 'Try it: call the function'], p: ['De functie vierkant(zijde) tekent een vierkant. Kies een zijde en roep hem aan.', 'The function square(side) draws a square. Choose a side and call it.'], goal: ['Roep de functie aan met drie verschillende zijden.', 'Call the function with three different sides.'] },
    quiz: [
      { q: ['Wat is een functie?', 'What is a function?'], opts: [['Een rijtje opdrachten met een naam', 'A row of instructions with a name'], ['Een geheugenvakje met een naam erop', 'A memory box with a name on it'], ['Een opdracht die de computer één keer doet', 'An instruction the computer carries out once'], ['Een waarde die je in een vakje zet', 'A value that you put in a box']], a: 0, why: ['Met de naam roep je het hele rijtje aan.', 'With the name you call the whole row.'] },
      { q: ['Waarom is een functie handig als er een fout in zit?', 'Why is a function handy when it has a mistake in it?'], opts: [['Je herstelt de fout op één plek', 'You fix the mistake in one place'], ['Fouten in functies tellen niet', 'Mistakes in functions do not count'], ['De computer herstelt hem zelf', 'The computer fixes it itself'], ['Functies hebben nooit fouten', 'Functions never have mistakes']], a: 0, why: ['Elke aanroep gebruikt hetzelfde stukje.', 'Every call uses the same piece.'] },
      { q: ['Wat doet de 3 in vierkant(3)?', 'What does the 3 in square(3) do?'], opts: [['De waarde die de functie meekrijgt: de zijde', 'The value the function takes: the side'], ['Hij tekent het vierkant drie keer na elkaar', 'It draws the square three times in a row'], ['Het nummer van de regel waar hij begint', 'The number of the line where it starts'], ['Hij laat de robot drie seconden wachten', 'It makes the robot wait three seconds']], a: 0, why: ['Binnen de functie staat de 3 in het vakje zijde.', 'Inside the function the 3 sits in the box side.'] },
    ],
  },
  {
    slug: 'prog-een-app-en-een-server',
    title: ['Een app en een server', 'An app and a server'],
    goal: ['Ontdek wat er gebeurt tussen je tik op Ververs en het weer op je scherm.', 'Discover what happens between your tap on Refresh and the weather on your screen.'],
    learn: ['Een app op je telefoon vraagt gegevens op bij een server; de server zoekt ze op en stuurt ze terug, de app maakt er een scherm van.', 'An app on your phone asks a server for data; the server looks it up and sends it back, the app turns it into a screen.'],
    cards: [
      { h: ['Twee programma’s', 'Two programs'], p: ['De weer-app op je telefoon weet zelf niet wat voor weer het wordt. Hij vraagt het aan een ander programma, op een computer ergens in een datacenter. Dat programma heet de server: hij bedient de apps die iets vragen.', 'The weather app on your phone does not know itself what the weather will be. It asks another program, on a computer somewhere in a data centre. That program is called the server: it serves the apps that ask for something.'] },
      { h: ['Vraag en antwoord', 'Question and answer'], p: ['De app stuurt een verzoek over internet: geef het weer voor Utrecht. De server zoekt de gegevens op in zijn databank (een grote, geordende verzameling gegevens) en stuurt een antwoord terug. Dat antwoord is meestal alleen tekst en getallen, zonder plaatjes.', 'The app sends a request over the internet: give me the weather for Utrecht. The server looks the data up in its database (a large, ordered collection of data) and sends an answer back. That answer is usually just text and numbers, without pictures.'] },
      { h: ['Afspraken tussen app en server', 'Agreements between app and server'], p: ['App en server moeten precies afspreken hoe een verzoek en een antwoord eruitzien: welke woorden, in welke volgorde. Zo’n afspraak heet een koppeling (API). Andere apps mogen dezelfde koppeling vaak ook gebruiken, zodat één server duizenden apps bedient.', 'App and server must agree exactly what a request and an answer look like: which words, in which order. Such an agreement is called an interface (API). Other apps may often use the same interface, so one server serves thousands of apps.'] },
      { h: ['Wat waar gebeurt', 'What happens where'], p: ['De app regelt wat je ziet en waar je op tikt. De server bewaart de gegevens en doet het zware werk. Daarom werkt een app zonder internet vaak maar half, en daarom kan een storing bij de server duizenden apps tegelijk platleggen.', 'The app handles what you see and what you tap. The server keeps the data and does the heavy work. That is why an app often only half works without internet, and why a fault at the server can take thousands of apps down at once.'] },
    ],
    widget: { w: 'appserver', h: ['Proefje: van tik tot scherm', 'Try it: from tap to screen'], p: ['Zet de vijf stappen in de goede volgorde.', 'Put the five steps in the right order.'], goal: ['Zet alle vijf de stappen goed.', 'Put all five steps in the right order.'] },
    quiz: [
      { q: ['Wat doet een server?', 'What does a server do?'], opts: [['Hij beantwoordt verzoeken van apps', 'It answers requests from apps'], ['Hij tekent het scherm van je telefoon', 'It draws your phone’s screen'], ['Hij laadt je telefoon op', 'It charges your phone'], ['Hij is een soort wifi', 'It is a kind of wifi']], a: 0, why: ['De server bewaart de gegevens en stuurt ze op verzoek terug.', 'The server keeps the data and sends it back on request.'] },
      { q: ['Wat stuurt de server meestal terug?', 'What does the server usually send back?'], opts: [['Alleen de gegevens, zoals getallen en tekst', 'Only the data, such as numbers and text'], ['Een kant-en-klaar plaatje van het scherm', 'A ready-made picture of the screen'], ['Een nieuwe app', 'A new app'], ['Niets, de app weet het zelf', 'Nothing, the app knows it itself']], a: 0, why: ['De app maakt er zelf een mooi scherm van.', 'The app turns it into a nice screen itself.'] },
      { q: ['Waarom kan een storing bij één server veel apps platleggen?', 'Why can a fault at one server take many apps down?'], opts: [['Veel apps vragen hun gegevens bij dezelfde server op', 'Many apps get their data from the same server'], ['De server zet dan alle telefoons op afstand uit', 'The server then switches all phones off from afar'], ['De fout reist over internet mee naar elke telefoon', 'The fault travels over the internet to every phone'], ['Zonder server kan een telefoon geen wifi vinden', 'Without the server a phone cannot find wifi']], a: 0, why: ['Zonder antwoord van de server heeft de app niets om te tonen.', 'Without an answer from the server the app has nothing to show.'] },
    ],
  },
  {
    slug: 'prog-zeg-precies-wat-je-wilt',
    title: ['Zeg precies wat je wilt', 'Say exactly what you want'],
    goal: ['Ontdek waarom een AI die code schrijft precies zo goed is als jouw opdracht.', 'Discover why an AI that writes code is exactly as good as your instruction.'],
    learn: ['Een goede opdracht aan een AI zegt wat het moet doen, voor wie, wat het niet mag en wanneer het goed is.', 'A good instruction to an AI says what it must do, for whom, what it must not do and when it is right.'],
    cards: [
      { h: ['De AI vult de gaten zelf in', 'The AI fills the gaps itself'], p: ['Vraag je een AI: maak een app, dan krijg je iets. Maar de AI moet raden wat voor app, voor wie en hoe hij eruit moet zien. Alles wat jij niet zegt, vult hij zelf in. Soms goed, vaak anders dan je bedoelde.', 'Ask an AI: make an app, and you get something. But the AI has to guess what kind of app, for whom and what it should look like. Everything you do not say, it fills in itself. Sometimes right, often different from what you meant.'] },
      { h: ['Vier dingen om te zeggen', 'Four things to say'], p: ['Een goede opdracht zegt wat het moet doen, voor wie het is, wat het nooit mag doen en hoe je weet dat het klaar is. Bijvoorbeeld: een rekenmachine voor de telefoon, met grote knoppen, die nooit door nul deelt, en die 7 + 5 = 12 laat zien.', 'A good instruction says what it must do, who it is for, what it must never do and how you know it is finished. For example: a calculator for the phone, with big buttons, that never divides by zero, and that shows 7 + 5 = 12.'] },
      { h: ['Klein beginnen', 'Start small'], p: ['Vraag niet alles in één keer. Laat de AI eerst één stukje maken, probeer het, en vraag dan het volgende. Zo zie je meteen waar het misgaat, en blijft het programma te begrijpen.', 'Do not ask for everything at once. Let the AI make one piece first, try it, and then ask for the next. That way you see straight away where it goes wrong, and the program stays understandable.'] },
      { h: ['Een fout goed beschrijven', 'Describing a bug well'], p: ['Werkt iets niet, zeg dan niet alleen: fix de fout. Zeg wat je deed, wat je verwachtte en wat er gebeurde. De knop Opslaan doet niets als de naam leeg is is veel beter dan het werkt niet. Hoe preciezer, hoe sneller de AI de goede plek vindt.', 'If something does not work, do not just say: fix the bug. Say what you did, what you expected and what happened. The Save button does nothing when the name is empty is much better than it does not work. The more precise, the faster the AI finds the right place.'] },
    ],
    widget: { w: 'opdracht', h: ['Proefje: duidelijk of te vaag?', 'Try it: clear or too vague?'], p: ['Lees vijf opdrachten aan een AI die code schrijft.', 'Read five instructions to an AI that writes code.'], goal: ['Beoordeel alle vijf de opdrachten goed.', 'Judge all five instructions correctly.'] },
    quiz: [
      { q: ['Wat doet een AI met alles wat je niet zegt?', 'What does an AI do with everything you do not say?'], opts: [['Hij vult het zelf in, niet altijd zoals jij bedoelde', 'It fills it in itself, not always as you meant'], ['Hij vraagt altijd eerst wat je bedoelt', 'It always asks you first what you mean'], ['Hij laat het weg, want hij doet alleen wat er staat', 'It leaves it out, because it only does what is written'], ['Hij stopt en geeft een foutmelding', 'It stops and shows an error message']], a: 0, why: ['Een taalmodel kiest steeds wat het waarschijnlijkst lijkt.', 'A language model always picks what seems most likely.'] },
      multi(['Wat zet je in een goede beschrijving van een fout voor een AI?', 'What do you put in a good description of a bug for an AI?'], [['Wat je deed', 'What you did'], ['Wat je verwachtte', 'What you expected'], ['Wat er gebeurde', 'What happened'], ['Alleen: het werkt niet', 'Only: it does not work'], ['Schrijf alles opnieuw, maar beter', 'Rewrite everything, but better']], [0, 1, 2], ['Met wat je deed, verwachtte en zag kan de AI de fout terugvinden. Bij het werkt niet moet hij raden, en alles opnieuw schrijven geeft vaak nieuwe fouten.', 'With what you did, expected and saw, the AI can find the bug. With it does not work it has to guess, and rewriting everything often brings new bugs.']),
      { q: ['Waarom laat je een AI eerst één klein stukje maken?', 'Why let an AI make one small piece first?'], opts: [['Je ziet meteen waar het misgaat', 'You see straight away where it goes wrong'], ['Kleine stukjes kosten niets, grote wel', 'Small pieces cost nothing, big ones do'], ['Een AI kan geen grote programma’s maken', 'An AI cannot write big programs at all'], ['Dan hoef je het daarna niet te testen', 'Then you do not need to test it afterwards']], a: 0, why: ['Een fout in een klein stukje vind je snel terug.', 'A mistake in a small piece is quick to find.'] },
    ],
  },
  {
    slug: 'prog-fouten-vinden',
    title: ['Fouten vinden', 'Finding bugs'],
    goal: ['Ontdek hoe je een fout in een programma opspoort, ook als een AI het schreef.', 'Discover how you track down a mistake in a program, even if an AI wrote it.'],
    learn: ['Een fout vind je door regel voor regel na te gaan wat er in de vakjes zit, en te kijken waar het voor het eerst anders is dan je verwacht.', 'You find a mistake by checking line by line what is in the boxes, and seeing where it first differs from what you expect.'],
    cards: [
      { h: ['Een bug', 'A bug'], p: ['Een fout in een programma heet een bug, Engels voor beestje. In 1947 vond het team van Grace Hopper een echte mot tussen de contacten van een computer. Ze plakten hem in hun logboek. Het woord bestond al eerder, maar dit werd het bekendste verhaal over debuggen: fouten opsporen.', 'A mistake in a program is called a bug. In 1947 Grace Hopper’s team found a real moth between the contacts of a computer. They taped it into their logbook. The word already existed, but this became the best-known story about debugging: tracking down mistakes.'] },
      { h: ['Waar wordt het anders?', 'Where does it start to differ?'], p: ['Een programma doet precies wat er staat, niet wat je bedoelde. Loop het regel voor regel na en vraag bij elke regel: wat zit er nu in de vakjes, en is dat wat ik verwacht? De eerste regel waar het antwoord nee is, is de plek van de fout.', 'A program does exactly what it says, not what you meant. Walk through it line by line and ask at every line: what is in the boxes now, and is that what I expect? The first line where the answer is no is where the mistake is.'] },
      { h: ['Laat het programma praten', 'Let the program talk'], p: ['Je kunt het programma ook laten vertellen wat het doet: zet er tussendoor een regel in die laat zien wat er in een vakje zit. Zo zie je terwijl het draait waar het misgaat. Een AI kan zulke regels voor je toevoegen.', 'You can also let the program tell you what it does: put a line in between that shows what is in a box. That way you see while it runs where it goes wrong. An AI can add such lines for you.'] },
      { h: ['Ook een AI maakt fouten', 'An AI makes mistakes too'], p: ['Code van een AI ziet er vaak netjes uit, maar kan toch fout zijn. De AI rekent niet na, hij schrijft wat waarschijnlijk klopt. Daarom blijf jij verantwoordelijk: probeer het, en snap op hoofdlijnen wat elke regel doet.', 'Code from an AI often looks neat, but can still be wrong. The AI does not check its sums, it writes what is probably right. That is why you remain responsible: try it, and understand roughly what every line does.'] },
    ],
    widget: { w: 'debug', h: ['Proefje: waar zit de fout?', 'Try it: where is the bug?'], p: ['Dit programma rekent het gemiddelde van 6, 7 en 8 uit. Dat moet 7 zijn, maar het laat 10,5 zien. Tik op de regel met de fout.', 'This program works out the average of 6, 7 and 8. That should be 7, but it shows 10.5. Tap the line with the bug.'], goal: ['Vind de regel met de fout.', 'Find the line with the bug.'] },
    quiz: [
      { q: ['Hoe vind je waar een fout zit?', 'How do you find where a mistake is?'], opts: [['Regel voor regel kijken waar het eerst anders gaat dan verwacht', 'Check line by line where it first differs from what you expect'], ['Het hele programma opnieuw schrijven, dan is de fout weg', 'Rewrite the whole program, then the bug is gone'], ['Alleen naar de laatste regel kijken, want daar komt het antwoord', 'Only look at the last line, because that is where the answer comes out'], ['De computer opnieuw opstarten en kijken of het dan werkt', 'Restart the computer and see whether it works then']], a: 0, why: ['De eerste regel die afwijkt, is de plek van de fout.', 'The first line that differs is where the mistake is.'] },
      { q: ['Waarom moet je code van een AI ook controleren?', 'Why must you also check code from an AI?'], opts: [['De AI schrijft wat waarschijnlijk klopt, niet wat zeker klopt', 'The AI writes what is probably right, not what is surely right'], ['AI-code is altijd fout, want een AI kan niet programmeren', 'AI code is always wrong, because an AI cannot program'], ['De AI rekent alles na, maar typt soms een letter verkeerd', 'The AI checks its sums, but sometimes types a letter wrong'], ['Code van een AI werkt alleen op de computer van de AI', 'Code from an AI only works on the AI’s own computer']], a: 0, why: ['Netjes uitzien is iets anders dan goed rekenen.', 'Looking neat is not the same as calculating right.'] },
      { q: ['Wat doet een extra regel die laat zien wat er in een vakje zit?', 'What does an extra line that shows what is in a box do?'], opts: [['Je ziet terwijl het draait waar het misgaat', 'You see while it runs where it goes wrong'], ['Hij herstelt de fout in het vakje zelf', 'It fixes the mistake in the box itself'], ['Hij maakt het programma sneller en korter', 'It makes the program faster and shorter'], ['Hij wist het vakje, zodat je opnieuw begint', 'It clears the box, so you start again']], a: 0, why: ['Zo kijk je mee in de vakjes.', 'That way you look into the boxes.'] },
    ],
  },
  {
    slug: 'prog-testen-of-het-klopt',
    title: ['Testen of het klopt', 'Testing whether it is right'],
    goal: ['Ontdek hoe je met slim gekozen voorbeelden vindt waar een programma nog fout gaat.', 'Discover how cleverly chosen examples find where a program still goes wrong.'],
    learn: ['Een test geeft een programma een invoer en kijkt of het verwachte antwoord eruit komt; de grens is de plek waar fouten zich verstoppen.', 'A test gives a program an input and checks whether the expected answer comes out; the boundary is where mistakes hide.'],
    cards: [
      { h: ['Voorbeelden met een antwoord', 'Examples with an answer'], p: ['Een test is een voorbeeld waarvan je het goede antwoord al weet. Je geeft het programma de invoer en kijkt of het juiste antwoord eruit komt. Bijvoorbeeld: 7 + 5 moet 12 geven.', 'A test is an example whose right answer you already know. You give the program the input and check whether the right answer comes out. For example: 7 + 5 must give 12.'] },
      { h: ['Fouten zitten op de grens', 'Mistakes sit on the boundary'], p: ['Stel: vanaf 50 euro krijg je korting. Bij 20 en 80 euro gaat het vaak goed. De fout zit meestal precies op de grens: bij 50 euro. Heeft de programmeur “meer dan 50” geschreven in plaats van “50 of meer”, dan krijg je bij precies 50 euro geen korting.', 'Say you get a discount from 50 euros. At 20 and 80 euros it usually goes right. The mistake usually sits exactly on the boundary: at 50 euros. If the programmer wrote “more than 50” instead of “50 or more”, you get no discount at exactly 50 euros.'] },
      { h: ['De computer test zichzelf', 'The computer tests itself'], p: ['Tests schrijf je één keer op, en daarna voert de computer ze bij elke wijziging opnieuw uit, honderden in een paar seconden. Gaat er iets stuk wat eerst werkte, dan zie je het meteen. Ook Schakel zelf heeft zo meer dan duizend tests.', 'You write tests once, and after that the computer runs them again with every change, hundreds in a few seconds. If something breaks that used to work, you see it straight away. Schakel itself has more than a thousand tests like this.'] },
      { h: ['Laat de AI tests schrijven', 'Let the AI write tests'], p: ['Je kunt een AI vragen om bij elke functie tests te schrijven. Kijk dan zelf of de grenzen erin zitten, en of de verwachte antwoorden echt kloppen. Een test die het foute antwoord verwacht, keurt de fout juist goed.', 'You can ask an AI to write tests for every function. Then check yourself whether the boundaries are in them, and whether the expected answers are really right. A test that expects the wrong answer actually approves the mistake.'] },
    ],
    widget: { w: 'testen', h: ['Proefje: vind de fout met een test', 'Try it: find the bug with a test'], p: ['Een webwinkel geeft 10 procent korting vanaf 50 euro. Probeer bedragen en vergelijk wat het programma zegt met wat het moet zijn.', 'A web shop gives 10 percent discount from 50 euros. Try amounts and compare what the program says with what it should be.'], goal: ['Vind het bedrag waarbij het programma fout rekent.', 'Find the amount where the program gets it wrong.'] },
    quiz: [
      { q: ['Wat is een test?', 'What is a test?'], opts: [['Een voorbeeld waarvan je het goede antwoord al weet', 'An example whose right answer you already know'], ['Een proefwerk dat de programmeur moet maken', 'An exam that the programmer has to pass'], ['Een fout die je expres in de code zet', 'A mistake you put in the code on purpose'], ['Een programma dat kijkt hoe snel de computer is', 'A program that checks how fast the computer is']], a: 0, why: ['Je vergelijkt wat eruit komt met wat eruit moet komen.', 'You compare what comes out with what should come out.'] },
      { q: ['Korting vanaf 50 euro. Welk bedrag test je zeker?', 'Discount from 50 euros. Which amount do you test for sure?'], opts: [['Precies 50 euro', 'Exactly 50 euros'], ['Precies 10 euro', 'Exactly 10 euros'], ['Precies 1000 euro', 'Exactly 1000 euros'], ['Precies 75 euro', 'Exactly 75 euros']], a: 0, why: ['Fouten verstoppen zich op de grens.', 'Mistakes hide on the boundary.'] },
      { q: ['Waarom laat je de computer de tests steeds opnieuw uitvoeren?', 'Why let the computer run the tests again and again?'], opts: [['Je ziet meteen als iets stukgaat wat eerst werkte', 'You see at once if something that worked breaks'], ['Anders gaan de tests na een tijdje verloren', 'Otherwise the tests get lost after a while'], ['Elke keer opnieuw testen maakt het programma sneller', 'Testing again every time makes the program faster'], ['Een test werkt maar één keer, dan is hij op', 'A test only works once, then it is used up']], a: 0, why: ['Elke wijziging kan iets anders raken.', 'Every change can affect something else.'] },
    ],
  },
  {
    slug: 'prog-versies-bewaren',
    title: ['Versies bewaren', 'Keeping versions'],
    goal: ['Ontdek hoe programmeurs elke stap bewaren, zodat ze altijd terug kunnen naar een versie die werkte.', 'Discover how programmers save every step, so they can always go back to a version that worked.'],
    learn: ['Versiebeheer bewaart elke wijziging met een beschrijving; zo zie je wat er veranderde en ga je terug als iets stukgaat.', 'Version control saves every change with a description; that way you see what changed and go back when something breaks.'],
    cards: [
      { h: ['Opslaan als… definitief', 'Save as… final'], p: ['Wie een werkstuk maakt, kent het: verslag, verslag-nieuw, verslag-definitief, verslag-echt-definitief. Bij een programma met duizenden bestanden werkt dat niet. Daar bewaart een speciaal programma elke stap voor je.', 'Anyone who writes an essay knows it: report, report-new, report-final, report-really-final. For a program with thousands of files that does not work. There a special program saves every step for you.'] },
      { h: ['Elke stap met een briefje', 'Every step with a note'], p: ['Zo’n programma heet versiebeheer. Het bekendste heet Git. Bij elke stap bewaar je wat er veranderde, met een kort briefje erbij: knop Opslaan toegevoegd. Later zie je precies wie wat wanneer veranderde, en waarom.', 'Such a program is called version control. The best known is called Git. With every step you save what changed, with a short note: Save button added. Later you see exactly who changed what, when, and why.'] },
      { h: ['Terug naar wat werkte', 'Back to what worked'], p: ['Gaat er iets stuk, dan ga je terug naar de laatste versie die werkte en kijk je wat er daarna veranderde. Daar zit de fout. Zo durf je ook iets uit te proberen: je kunt altijd terug.', 'If something breaks, you go back to the last version that worked and look at what changed after that. That is where the mistake is. That also lets you dare to try something: you can always go back.'] },
      { h: ['Samen aan één programma', 'Together on one program'], p: ['Met versiebeheer werken honderden mensen tegelijk aan hetzelfde programma. Elk werkt op een eigen zijtak en voegt die samen als hij klaar en getest is. Schakel wordt ook zo gemaakt: elke wijziging staat in Git, met een briefje erbij.', 'With version control hundreds of people work on the same program at once. Each works on their own side branch and merges it when it is finished and tested. Schakel is made like this too: every change is in Git, with a note.'] },
    ],
    widget: { w: 'versies', h: ['Proefje: terug naar wat werkte', 'Try it: back to what worked'], p: ['Na een paar versies werkt afvinken niet meer in je lijstjes-app. Naar welke versie ga je terug?', 'After a few versions ticking off no longer works in your list app. Which version do you go back to?'], goal: ['Kies de laatste versie die nog werkte.', 'Choose the last version that still worked.'] },
    quiz: [
      { q: ['Wat doet versiebeheer?', 'What does version control do?'], opts: [['Het bewaart elke wijziging met een beschrijving', 'It saves every change with a description'], ['Het maakt een programma sneller bij elke versie', 'It makes a program faster with every version'], ['Het schrijft de code voor je, stap voor stap', 'It writes the code for you, step by step'], ['Het wist oude bestanden zodat er ruimte vrijkomt', 'It deletes old files to free up space']], a: 0, why: ['Zo zie je wat er veranderde en kun je terug.', 'That way you see what changed and can go back.'] },
      { q: ['In versie 3 ging iets stuk. Waar zoek je de fout?', 'Something broke in version 3. Where do you look for the mistake?'], opts: [['In wat er tussen versie 2 en 3 veranderde', 'In what changed between version 2 and 3'], ['In versie 1, want daar is alles begonnen', 'In version 1, because that is where it all began'], ['In alle bestanden tegelijk, regel voor regel', 'In all the files at once, line by line'], ['In versie 4, want die is het nieuwst', 'In version 4, because it is the newest']], a: 0, why: ['Versie 2 werkte nog, dus de fout zit in de wijziging daarna.', 'Version 2 still worked, so the mistake is in the change after it.'] },
      { q: ['Waarom durf je met versiebeheer meer uit te proberen?', 'Why do you dare to try more with version control?'], opts: [['Je kunt altijd terug naar een versie die werkte', 'You can always go back to a version that worked'], ['Versiebeheer herstelt elke fout vanzelf voor je', 'Version control fixes every mistake for you'], ['Niemand anders kan zien wat je verandert', 'Nobody else can see what you change'], ['Een programma met versies kan niet meer stuk', 'A program with versions can no longer break']], a: 0, why: ['Elke stap is bewaard.', 'Every step is saved.'] },
    ],
  },
];
