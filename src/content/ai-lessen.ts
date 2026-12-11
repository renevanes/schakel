/**
 * Van opdracht tot AI: kijklessen van jouw computer naar software, besturingssystemen en kunstmatige intelligentie.
 * Elke les heeft uitleg, één proefje op het scherm en vragen, net als Van jouw computer naar je laptop (pc-lessen.ts).
 * Het doel is snappen hoe het werkt, en AI het programmeren te laten doen terwijl jij controleert.
 */
import type { PcLesson, Words } from './pc-lessen';

/** Het hoofdstuk van het pad. Bouwlessen met dit hoofdstuk (zoals Het neuron) staan tussen de kijklessen in. */
export const AI_CHAPTER_ID = 10;
export const AI_CHAPTER = { key: String(AI_CHAPTER_ID), title: ['Van opdracht tot AI', 'From instruction to AI'] as Words, sub: ['Van jouw acht opdrachten naar apps, besturingssystemen en AI', 'From your eight instructions to apps, operating systems and AI'] as Words, icon: 'brain' };

export const AI_LESSONS: PcLesson[] = [
  {
    slug: 'ai-van-woorden-naar-getallen',
    title: ['Van woorden naar getallen', 'From words to numbers'],
    goal: ['Zie hoe een compiler een zin als toon 30 + 12 vertaalt naar de getallen van jouw computer.', 'See how a compiler translates a line like show 30 + 12 into the numbers of your computer.'],
    learn: ['Programmeurs schrijven woorden; een compiler maakt er opdrachtgetallen van.', 'Programmers write words; a compiler turns them into instruction numbers.'],
    built: { slug: 'jouw-programma', what: ['Je typte je programma als getallen: 29 is Laad plek 13, 46 is Plus plek 14.', 'You typed your program as numbers: 29 is Load place 13, 46 is Plus place 14.'] },
    cards: [
      { h: ['Getallen typen is lastig', 'Typing numbers is hard'], p: ['Jouw computer kent alleen getallen: 24 is Laad plek 8. Een programma van duizenden regels zo typen kan niemand foutloos.', 'Your computer only knows numbers: 24 is Load place 8. Nobody can type a program of thousands of lines like that without mistakes.'] },
      { h: ['De compiler', 'The compiler'], p: ['Daarom schrijven programmeurs woorden, zoals toon 30 + 12. Een compiler is een programma dat die woorden vertaalt naar opdrachtgetallen. Hij kiest ook de plekken in het geheugen.', 'That is why programmers write words, like show 30 + 12. A compiler is a program that translates those words into instruction numbers. It also chooses the places in the memory.'] },
      { h: ['Elke taal, dezelfde processor', 'Every language, the same processor'], p: ['Python, JavaScript, blokken: uiteindelijk wordt alles opdrachtgetallen voor de processor. De processor in je laptop kent er alleen veel meer dan acht.', 'Python, JavaScript, blocks: in the end everything becomes instruction numbers for the processor. The processor in your laptop just knows many more than eight.'] },
    ],
    widget: { w: 'compile', h: ['Proefje: de compiler', 'Try it: the compiler'], p: ['Kies getallen en plus of min. De compiler maakt er een programma van voor de computer van Schakel, en laat het meteen lopen.', 'Choose numbers and plus or minus. The compiler turns it into a program for the computer of Schakel, and runs it straight away.'], goal: ['Maak een som met drie getallen waar 42 uit komt.', 'Make a sum with three numbers that gives 42.'] },
    quiz: [
      { q: ['Wat doet een compiler?', 'What does a compiler do?'], opts: [['Hij vertaalt woorden naar opdrachtgetallen', 'It translates words into instruction numbers'], ['Hij rekent de som zelf uit', 'It calculates the sum itself'], ['Hij maakt de processor sneller', 'It makes the processor faster']], a: 0, why: ['De compiler vertaalt. De processor voert daarna de getallen uit.', 'The compiler translates. The processor then carries out the numbers.'] },
      { q: ['toon 30 + 12 wordt Laad, Plus, Toon, Stop. Waar staan 30 en 12?', 'show 30 + 12 becomes Load, Plus, Show, Stop. Where are 30 and 12?'], opts: [['Op plekken achter het programma', 'In places after the program'], ['In de processor', 'In the processor'], ['Nergens, die zitten in de opdrachten', 'Nowhere, they are inside the instructions']], a: 0, why: ['De compiler zet de getallen op vrije plekken, en de opdrachten wijzen ernaar.', 'The compiler puts the numbers in free places, and the instructions point to them.'] },
      { q: ['Waarom schrijven programmeurs geen getallen meer?', 'Why do programmers no longer write numbers?'], opts: [['Woorden zijn makkelijker te lezen en te controleren', 'Words are easier to read and check'], ['Processors begrijpen geen getallen', 'Processors do not understand numbers'], ['Getallen zijn te langzaam', 'Numbers are too slow']], a: 0, why: ['De processor wil nog steeds getallen. Woorden zijn voor de mens.', 'The processor still wants numbers. Words are for people.'] },
    ],
  },
  {
    slug: 'ai-het-besturingssysteem',
    title: ['Het besturingssysteem', 'The operating system'],
    goal: ['Ontdek hoe één processor muziek, een browser en een download tegelijk laat lopen.', 'Discover how one processor runs music, a browser and a download at the same time.'],
    learn: ['Het besturingssysteem geeft programma’s om de beurt een paar tikken.', 'The operating system gives programs a few ticks each, in turn.'],
    cards: [
      { h: ['Eén processor, veel programma’s', 'One processor, many programs'], p: ['Jouw computer voert één programma uit. Je laptop lijkt er honderd tegelijk te doen. Toch doet elke kern van de processor maar één ding tegelijk.', 'Your computer runs one program. Your laptop seems to do a hundred at once. Yet each core of the processor still does only one thing at a time.'] },
      { h: ['Om de beurt', 'Taking turns'], p: ['Het besturingssysteem (zoals Windows, macOS of Android) is het programma dat de beurten verdeelt. Elk programma krijgt een paar duizendste seconde, dan is de volgende aan de beurt. Zo snel dat het tegelijk lijkt.', 'The operating system (like Windows, macOS or Android) is the program that hands out the turns. Each program gets a few thousandths of a second, then the next one has its turn. So fast that it seems simultaneous.'] },
      { h: ['Wisselen kost tijd', 'Switching takes time'], p: ['Bij elke wissel moet de processor bewaren waar hij was, net als jouw programmateller. Te vaak wisselen kost dus tijd; te weinig wisselen laat de muziek haperen.', 'At every switch the processor must save where it was, just like your program counter. Switching too often costs time; switching too rarely makes the music stutter.'] },
    ],
    widget: { w: 'os', h: ['Proefje: beurten verdelen', 'Try it: handing out turns'], p: ['Drie programma’s delen één processor. Kies hoeveel tikken elk programma per beurt krijgt. De muziek hapert als hij langer dan 8 tikken moet wachten.', 'Three programs share one processor. Choose how many ticks each program gets per turn. The music stutters if it has to wait longer than 8 ticks.'], goal: ['Laat de muziek niet haperen, met zo weinig mogelijk wissels.', 'Keep the music from stuttering, with as few switches as possible.'] },
    quiz: [
      { q: ['Wat doet het besturingssysteem?', 'What does the operating system do?'], opts: [['Het verdeelt de beurten tussen programma’s', 'It hands out turns between programs'], ['Het maakt de processor groter', 'It makes the processor bigger'], ['Het vertaalt woorden naar getallen', 'It translates words into numbers']], a: 0, why: ['Vertalen is de compiler. Het besturingssysteem regelt wie de processor mag gebruiken.', 'Translating is the compiler. The operating system decides who may use the processor.'] },
      { q: ['Waarom niet na elke tik wisselen?', 'Why not switch after every tick?'], opts: [['Elke wissel kost zelf ook tijd', 'Every switch takes time itself'], ['Dan hapert de muziek', 'Then the music stutters'], ['Dat kan de processor niet', 'The processor cannot do that']], a: 0, why: ['Bij elke wissel bewaart de processor waar hij was. Dat zijn tikken waarin niets nuttigs gebeurt.', 'At every switch the processor saves where it was. Those are ticks in which nothing useful happens.'] },
      { q: ['Wat moet de processor bij een wissel onthouden?', 'What must the processor remember at a switch?'], opts: [['Waar het programma was, zoals de programmateller', 'Where the program was, like the program counter'], ['Alleen de naam van het programma', 'Only the name of the program'], ['Niets', 'Nothing']], a: 0, why: ['Anders weet hij bij de volgende beurt niet waar hij verder moet.', 'Otherwise at the next turn it would not know where to carry on.'] },
    ],
  },
  {
    slug: 'ai-een-neuron',
    title: ['Een neuron', 'A neuron'],
    goal: ['Ontdek het bouwsteentje van AI: een neuron dat telt hoeveel ingangen aan staan, met een gewicht per ingang.', 'Discover the building block of AI: a neuron that counts how many inputs are on, with a weight per input.'],
    learn: ['Een neuron telt zijn ingangen op met gewichten en zegt ja boven een drempel.', 'A neuron adds up its inputs with weights and says yes above a threshold.'],
    bouw: 'het-neuron',
    cards: [
      { h: ['Een poortwachter die telt', 'A gatekeeper that counts'], p: ['Een AND zegt ja als alle ingangen aan zijn. Een neuron is losser: hij telt hoeveel ingangen aan staan en zegt ja als het genoeg is. Dat genoeg heet de drempel.', 'An AND says yes when all inputs are on. A neuron is looser: it counts how many inputs are on and says yes when it is enough. That enough is called the threshold.'] },
      { h: ['Gewichten', 'Weights'], p: ['Niet elke ingang telt even zwaar. Elke ingang heeft een gewicht: 2 telt dubbel, 0 telt niet, −1 trekt eraf. Het neuron telt ingang × gewicht bij elkaar op.', 'Not every input counts equally. Every input has a weight: 2 counts double, 0 does not count, −1 subtracts. The neuron adds up input × weight.'] },
      { h: ['Miljarden neuronen', 'Billions of neurons'], p: ['Een AI zoals een chatbot bestaat uit miljarden van deze rekensommetjes, in lagen achter elkaar. Elk neuron is simpel; samen herkennen ze een kat, een stem of een zin.', 'An AI like a chatbot consists of billions of these little sums, in layers one after another. Each neuron is simple; together they recognise a cat, a voice or a sentence.'] },
    ],
    widget: { w: 'neuron', h: ['Proefje: stel het neuron af', 'Try it: tune the neuron'], p: ['Drie ingangen, drie gewichten en een drempel. Het neuron zegt ja als de som minstens de drempel is. De tabel laat alle acht standen zien.', 'Three inputs, three weights and a threshold. The neuron says yes when the sum is at least the threshold. The table shows all eight combinations.'], goal: ['Laat het neuron ja zeggen als minstens twee van de drie ingangen aan staan.', 'Make the neuron say yes when at least two of the three inputs are on.'] },
    quiz: [
      { q: ['Ingangen 1, 1, 0 met gewichten 2, 1, 3 en drempel 3. Zegt het neuron ja?', 'Inputs 1, 1, 0 with weights 2, 1, 3 and threshold 3. Does the neuron say yes?'], opts: [['Ja: 2 + 1 = 3', 'Yes: 2 + 1 = 3'], ['Nee: 3 is niet meer dan 3', 'No: 3 is not more than 3'], ['Nee: de derde ingang staat uit', 'No: the third input is off']], a: 0, why: ['De som is precies de drempel, en minstens de drempel is ja.', 'The sum is exactly the threshold, and at least the threshold is yes.'] },
      { q: ['Wat betekent een gewicht van 0?', 'What does a weight of 0 mean?'], opts: [['Die ingang telt niet mee', 'That input does not count'], ['Die ingang telt dubbel', 'That input counts double'], ['Het neuron staat uit', 'The neuron is off']], a: 0, why: ['Ingang × 0 is altijd 0.', 'Input × 0 is always 0.'] },
      { q: ['Met welke drempel gedraagt een neuron met gewichten 1, 1, 1 zich als een AND?', 'With which threshold does a neuron with weights 1, 1, 1 behave like an AND?'], opts: [['3', '3'], ['1', '1'], ['2', '2']], a: 0, why: ['Alleen als alle drie aan staan is de som 3.', 'Only when all three are on is the sum 3.'] },
    ],
  },
  {
    slug: 'ai-leren-van-voorbeelden',
    title: ['Leren van voorbeelden', 'Learning from examples'],
    goal: ['Zie hoe een neuron zijn gewichten zelf bijstelt, tot hij alle voorbeelden goed heeft.', 'See how a neuron adjusts its own weights, until it gets all examples right.'],
    learn: ['Leren is: gewichten een stapje bijstellen bij elke fout.', 'Learning is: nudging the weights a little at every mistake.'],
    cards: [
      { h: ['Niemand stelt het af', 'Nobody tunes it'], p: ['In het vorige proefje stelde jij de gewichten in. Bij een AI met miljarden gewichten kan dat niet met de hand. Daarom laat je het neuron leren van voorbeelden.', 'In the previous experiment you set the weights. For an AI with billions of weights that cannot be done by hand. That is why you let the neuron learn from examples.'] },
      { h: ['Bij elke fout een stapje', 'A small step at every mistake'], p: ['Het neuron doet een gok. Klopt die niet, dan schuift hij de gewichten een stapje: had hij ja moeten zeggen, dan komen de gewichten van de ingangen die aan stonden omhoog. Anders omlaag.', 'The neuron makes a guess. If it is wrong, it nudges the weights: if it should have said yes, the weights of the inputs that were on go up. Otherwise down.'] },
      { h: ['Voorbeelden zijn alles', 'Examples are everything'], p: ['Een AI is zo goed als zijn voorbeelden. Zijn ze eenzijdig, dan leert de AI dat ook. Daarom kijken makers van AI heel goed naar hun voorbeelden.', 'An AI is as good as its examples. If they are one-sided, the AI learns that too. That is why makers of AI look very carefully at their examples.'] },
    ],
    widget: { w: 'learn', h: ['Proefje: laat het neuron leren', 'Try it: let the neuron learn'], p: ['Gaan we fietsen? Zeven voorbeelden met zon, warm en regen. Druk op Leer en kijk hoe de gewichten veranderen.', 'Shall we cycle? Seven examples with sun, warm and rain. Press Learn and watch the weights change.'], goal: ['Laat het neuron leren tot alle zeven voorbeelden kloppen.', 'Let the neuron learn until all seven examples are right.'] },
    quiz: [
      { q: ['Het neuron zei nee, maar het antwoord was ja. Wat gebeurt er met de gewichten van de ingangen die aan stonden?', 'The neuron said no, but the answer was yes. What happens to the weights of the inputs that were on?'], opts: [['Ze gaan een stapje omhoog', 'They go up a step'], ['Ze gaan omlaag', 'They go down'], ['Er gebeurt niets', 'Nothing happens']], a: 0, why: ['Hoger gewicht maakt de som groter, dan zegt hij de volgende keer eerder ja.', 'A higher weight makes the sum bigger, so next time it says yes sooner.'] },
      { q: ['Wat gebeurt er als het neuron het goed had?', 'What happens if the neuron got it right?'], opts: [['Niets: de gewichten blijven zo', 'Nothing: the weights stay as they are'], ['Alle gewichten worden 0', 'All weights become 0'], ['De drempel gaat omhoog', 'The threshold goes up']], a: 0, why: ['Alleen een fout is een reden om bij te stellen.', 'Only a mistake is a reason to adjust.'] },
      { q: ['Een AI leerde alleen van zomervoorbeelden. Wat gaat er mis?', 'An AI learned only from summer examples. What goes wrong?'], opts: [['In de winter gokt hij vaak fout', 'In winter it often guesses wrong'], ['Niets, hij weet het al', 'Nothing, it already knows'], ['Hij wordt langzamer', 'It gets slower']], a: 0, why: ['Wat niet in de voorbeelden zat, heeft hij nooit geleerd.', 'What was not in the examples, it never learned.'] },
    ],
  },
  {
    slug: 'ai-een-taalmodel',
    title: ['Een taalmodel', 'A language model'],
    goal: ['Bouw een mini-chatbot die raadt welk woord er komt, en zie waarom dat soms klopt en soms niet.', 'Build a mini chatbot that guesses which word comes next, and see why that is sometimes right and sometimes not.'],
    learn: ['Een taalmodel kiest steeds het volgende woord, op basis van wat het gelezen heeft.', 'A language model keeps choosing the next word, based on what it has read.'],
    cards: [
      { h: ['Raad het volgende woord', 'Guess the next word'], p: ['Een chatbot schrijft één woord tegelijk. Bij elk woord rekent hij uit welk woord waarschijnlijk volgt. Dan kiest hij er een, en begint opnieuw.', 'A chatbot writes one word at a time. For each word it calculates which word probably follows. Then it picks one, and starts again.'] },
      { h: ['Geleerd uit tekst', 'Learned from text'], p: ['Hoe weet hij wat waarschijnlijk is? Hij heeft heel veel tekst gelezen en geteld wat vaak na elkaar komt. Een echt taalmodel kijkt niet naar één woord terug, maar naar duizenden, met miljarden neuronen.', 'How does it know what is likely? It has read a huge amount of text and counted what often comes after what. A real language model looks back not at one word, but at thousands, with billions of neurons.'] },
      { h: ['Klinkt goed is nog niet waar', 'Sounding right is not yet true'], p: ['Een taalmodel kiest wat waarschijnlijk klinkt, niet wat waar is. Daarom kan een chatbot iets zeggen dat heel zeker klinkt en toch fout is. Controleren blijft jouw werk.', 'A language model picks what sounds likely, not what is true. That is why a chatbot can say something that sounds very sure and is still wrong. Checking stays your job.'] },
    ],
    widget: { w: 'words', h: ['Proefje: een mini-taalmodel', 'Try it: a mini language model'], p: ['Dit model las twaalf zinnen over Schakel en telde welk woord na welk woord komt. Kies een eerste woord en laat het verder schrijven.', 'This model read twelve sentences about Schakel and counted which word comes after which. Choose a first word and let it write on.'], goal: ['Laat het model een zin van minstens zes woorden schrijven.', 'Let the model write a sentence of at least six words.'] },
    quiz: [
      { q: ['Hoe schrijft een taalmodel een antwoord?', 'How does a language model write an answer?'], opts: [['Steeds één woord, het meest passende na wat er al staat', 'One word at a time, the best fit after what is already there'], ['Het zoekt het antwoord op in een boek', 'It looks the answer up in a book'], ['Het bedenkt de hele zin in één keer', 'It thinks up the whole sentence at once']], a: 0, why: ['Woord voor woord, telkens op basis van alles wat ervoor staat.', 'Word by word, each time based on everything before it.'] },
      { q: ['Waarom kan een chatbot iets fouts zeker laten klinken?', 'Why can a chatbot make something wrong sound sure?'], opts: [['Hij kiest wat waarschijnlijk klinkt, niet wat waar is', 'It picks what sounds likely, not what is true'], ['Hij liegt expres', 'It lies on purpose'], ['Hij is kapot', 'It is broken']], a: 0, why: ['Waarschijnlijk en waar zijn twee verschillende dingen.', 'Likely and true are two different things.'] },
      { q: ['Wat heeft een taalmodel nodig om te leren?', 'What does a language model need to learn?'], opts: [['Heel veel tekst', 'A huge amount of text'], ['Een toetsenbord', 'A keyboard'], ['Een EEPROM', 'An EEPROM']], a: 0, why: ['Uit die tekst telt en leert hij welke woorden bij elkaar passen.', 'From that text it counts and learns which words go together.'] },
    ],
  },
  {
    slug: 'ai-ai-laat-programmeren',
    title: ['AI laten programmeren', 'Letting AI program'],
    goal: ['Laat AI een programma schrijven, test het, en vind de fout voordat je het gebruikt.', 'Let AI write a program, test it, and find the mistake before you use it.'],
    learn: ['AI schrijft code snel; jij test en snapt wat hij doet.', 'AI writes code fast; you test it and understand what it does.'],
    cards: [
      { h: ['Vraag het in gewone woorden', 'Ask in plain words'], p: ['Je hoeft niet zelf te programmeren. Je vraagt in gewone woorden wat je wilt, en een AI schrijft de code. In Schakel doet Sam dat voor je bordjes.', 'You do not need to program yourself. You ask in plain words what you want, and an AI writes the code. In Schakel, Sam does that for your boards.'] },
      { h: ['Maar test het altijd', 'But always test it'], p: ['Een AI schrijft code die er goed uitziet, maar soms net verkeerd is: een plus die een min moet zijn, een verkeerde plek. Daarom laat je het eerst lopen en kijk je of het klopt.', 'An AI writes code that looks right, but is sometimes just wrong: a plus that should be a minus, a wrong place. That is why you run it first and check that it is right.'] },
      { h: ['Snappen is genoeg', 'Understanding is enough'], p: ['Je hoeft de code niet zelf te kunnen schrijven. Wel moet je snappen wat elke regel ongeveer doet. Dat heb je in Schakel geleerd: opdracht, plek, getal.', 'You do not need to be able to write the code yourself. You do need to understand roughly what each line does. You learned that in Schakel: instruction, place, number.'] },
    ],
    widget: { w: 'check', h: ['Proefje: controleer de AI', 'Try it: check the AI'], p: ['Je vroeg: tel 30 en 12 op en laat het zien. De AI schreef dit programma. Laat het lopen. Klopt het? Tik op de regel die fout is om hem te verbeteren.', 'You asked: add 30 and 12 and show it. The AI wrote this program. Run it. Is it right? Tap the line that is wrong to fix it.'], goal: ['Vind en verbeter de fout, tot het programma 42 laat zien.', 'Find and fix the mistake, until the program shows 42.'] },
    quiz: [
      { q: ['Een AI schreef een programma voor je. Wat doe je eerst?', 'An AI wrote a program for you. What do you do first?'], opts: [['Het testen met een voorbeeld waarvan je het antwoord weet', 'Test it with an example whose answer you know'], ['Het meteen op je bordje zetten', 'Put it straight on your board'], ['Niets, AI maakt geen fouten', 'Nothing, AI makes no mistakes']], a: 0, why: ['Met een bekend antwoord zie je meteen of het klopt.', 'With a known answer you see straight away whether it is right.'] },
      { q: ['Het programma geeft 18 in plaats van 42. Wat is de waarschijnlijkste fout?', 'The program gives 18 instead of 42. What is the most likely mistake?'], opts: [['Min in plaats van Plus', 'Minus instead of Plus'], ['De computer is kapot', 'The computer is broken'], ['Er staat een Stop te veel', 'There is one Stop too many']], a: 0, why: ['30 − 12 = 18. Eén verkeerde opdracht.', '30 − 12 = 18. One wrong instruction.'] },
      { q: ['Wat moet je zelf snappen als AI de code schrijft?', 'What must you understand yourself when AI writes the code?'], opts: [['Ongeveer wat elke regel doet', 'Roughly what each line does'], ['Niets', 'Nothing'], ['Hoe je het met de hand typt', 'How to type it by hand']], a: 0, why: ['Dan kun je controleren en een fout vinden.', 'Then you can check it and find a mistake.'] },
    ],
  },
  {
    slug: 'ai-slim-en-veilig',
    title: ['Slim en veilig met AI', 'Smart and safe with AI'],
    goal: ['Leer waar AI goed in is, en waar je zelf moet blijven opletten.', 'Learn what AI is good at, and where you must keep paying attention yourself.'],
    learn: ['AI is een sterk gereedschap; jij blijft verantwoordelijk.', 'AI is a strong tool; you stay responsible.'],
    cards: [
      { h: ['Waar AI goed in is', 'What AI is good at'], p: ['Tekst samenvatten, ideeën bedenken, code schrijven, een foto beschrijven. Dingen waar veel voorbeelden van bestaan.', 'Summarising text, coming up with ideas, writing code, describing a photo. Things with lots of examples.'] },
      { h: ['Waar je moet opletten', 'Where you need to pay attention'], p: ['Feiten, rekenwerk, nieuws van vandaag, medisch of juridisch advies: AI kan het zeker laten klinken en het toch fout hebben. Controleer het bij een tweede bron.', 'Facts, arithmetic, today’s news, medical or legal advice: AI can make it sound sure and still be wrong. Check it with a second source.'] },
      { h: ['Wat je niet deelt', 'What you do not share'], p: ['Wat je in een chatbot typt, kan bewaard worden. Deel geen wachtwoorden, adressen of dingen die alleen van jou of van anderen zijn.', 'What you type into a chatbot may be stored. Do not share passwords, addresses or things that belong only to you or to other people.'] },
    ],
    widget: { w: 'sort', h: ['Proefje: wat laat je AI doen?', 'Try it: what do you let AI do?'], p: ['Kies bij elke taak: AI doet het, met AI maar controleer zelf, of niet delen.', 'Choose for each task: AI does it, with AI but check yourself, or do not share.'], goal: ['Zet alle zes taken goed.', 'Place all six tasks correctly.'] },
    quiz: [
      { q: ['Een chatbot noemt een datum uit de geschiedenis. Wat doe je?', 'A chatbot gives a date from history. What do you do?'], opts: [['Controleren bij een tweede bron', 'Check it with a second source'], ['Meteen in je werkstuk zetten', 'Put it straight into your report'], ['Niets, chatbots weten alles', 'Nothing, chatbots know everything']], a: 0, why: ['Feiten kunnen fout zijn, ook als ze zeker klinken.', 'Facts can be wrong, even when they sound sure.'] },
      { q: ['Mag je je wachtwoord aan een chatbot geven om te helpen inloggen?', 'May you give your password to a chatbot to help you log in?'], opts: [['Nee, nooit', 'No, never'], ['Ja, als hij het vraagt', 'Yes, if it asks'], ['Alleen op school', 'Only at school']], a: 0, why: ['Een wachtwoord deel je met niemand, ook niet met een AI.', 'You share a password with nobody, not with an AI either.'] },
      { q: ['Waar is AI meestal goed in?', 'What is AI usually good at?'], opts: [['Een lange tekst samenvatten', 'Summarising a long text'], ['Weten wat er vandaag in het nieuws is', 'Knowing what is in today’s news'], ['Altijd foutloos rekenen', 'Always calculating without mistakes']], a: 0, why: ['Samenvatten is taal, en daar is AI sterk in.', 'Summarising is language, and AI is strong at that.'] },
    ],
  },
];

export const findAiLesson = (slug: string): PcLesson | undefined => AI_LESSONS.find((l) => l.slug === slug);
