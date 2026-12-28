/**
 * Hoe AI leert, van een eerste herkenner tot taalmodellen. De softwarebrug staat apart bij Computer bouwen.
 * Elke les heeft uitleg, één proefje op het scherm en vragen, net als Van jouw computer naar je laptop (pc-lessen.ts).
 * Het doel is snappen hoe het werkt, en AI het programmeren te laten doen terwijl jij controleert.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { AI_START } from './ai-verhaal.ts';
import { AI_DIEP_PARTS } from './ai-diep/index.ts';
import { AI_BOUW_LESSEN, AI_LESSEN, AI_TECH_LESSEN } from '../lessen/ai/index.ts';
import { AI_GEBRUIK_LESSEN } from '../lessen/ai/gebruiken/index.ts';
import { AI_WERELD_LESSEN } from '../lessen/ai/wereld/index.ts';
import { AI_WERK_LESSEN } from '../lessen/ai/werk/index.ts';
import { AI_BOUW_KERN_LESSEN } from '../lessen/ai/bouwen/index.ts';
import { naarKijkles } from '../lessen/les.ts';
import { SOFTWARE_LESSEN } from '../lessen/computer/index.ts';
export { AI_START };

/** Het hoofdstuk van het pad. Bouwlessen met dit hoofdstuk (zoals Het neuron) staan tussen de kijklessen in. */
export const AI_CHAPTER_ID = 10;
export const AI_CHAPTER = { key: String(AI_CHAPTER_ID), title: ['Hoe AI werkt', 'How AI works'] as Words, sub: ['Hoe een computer leert van voorbeelden, van één neuron tot een chatbot', 'How a computer learns from examples, from one neuron to a chatbot'] as Words, icon: 'brain' };

export const SOFTWARE_CHAPTER_ID = 16;
export const SOFTWARE_CHAPTER = { key: String(SOFTWARE_CHAPTER_ID), title: ['Van computer tot software', 'From computer to software'] as Words, sub: ['Hoe woorden opdrachten worden, apps samen één processor delen en een spel een wereld tekent', 'How words become instructions, apps share one processor and a game draws a world'] as Words, icon: 'computer' };
export const AI_TECH_CHAPTER_ID = 17;
export const AI_TECH_CHAPTER = { key: String(AI_TECH_CHAPTER_ID), title: ['AI van binnen', 'AI from the inside'] as Words, sub: ['Van rekenen met fouten tot aandacht in een taalmodel, denkmodellen en de wiskunde onder AI', 'From measuring mistakes to attention in a language model, reasoning models and the maths under AI'] as Words, icon: 'brain' };
/** Pad AI bouwen en inzetten (keuze Rene, 21 dec 2026): de delen over meten, trainen, inzetten en bouwen, met hun vaste nummer. */
export const AI_BOUW_CHAPTER_ID = 60;
export const AI_BOUW_CHAPTER = { key: String(AI_BOUW_CHAPTER_ID), title: ['AI bouwen en inzetten', 'Building and deploying AI'] as Words, sub: ['Zelf een AI-hulp bedenken, maken en testen, en daarna hoe modellen gemeten, getraind en ingezet worden', 'Designing, making and testing an AI helper yourself, and then how models are measured, trained and deployed'] as Words, icon: 'brain' };

/** Pad AI goed gebruiken (keuze Rene, 21 dec 2026): Kern in gewone woorden over vragen, nakijken, veilig gebruiken en leren en maken. */
export const AI_GEBRUIK_CHAPTER_ID = 61;
export const AI_GEBRUIK_CHAPTER = { key: String(AI_GEBRUIK_CHAPTER_ID), title: ['AI goed gebruiken', 'Using AI well'] as Words, sub: ['Duidelijk vragen, antwoorden nakijken, veilig blijven en slim leren en maken met AI', 'Asking clearly, checking answers, staying safe and learning and making smartly with AI'] as Words, icon: 'chat' };

/** Pad AI en de wereld (keuze Rene, 21 dec 2026): Kern in gewone woorden over eerlijkheid, werk, de aarde en regels. */
export const AI_WERELD_CHAPTER_ID = 62;
export const AI_WERELD_CHAPTER = { key: String(AI_WERELD_CHAPTER_ID), title: ['AI en de wereld', 'AI and the world'] as Words, sub: ['Eerlijkheid, werk en geld, wat AI de aarde kost, wie de macht heeft, en de geschiedenis van AI', 'Fairness, work and money, what AI costs the planet, who holds power, and the history of AI'] as Words, icon: 'globe' };

/** Pad AI in je werk (keuze Rene, 21 dec 2026): Kern in gewone woorden over slim inzetten, veilig werken, AI in je vak en samen veranderen. */
export const AI_WERK_CHAPTER_ID = 63;
export const AI_WERK_CHAPTER = { key: String(AI_WERK_CHAPTER_ID), title: ['AI in je werk', 'AI at work'] as Words, sub: ['Slim inzetten, veilig en volgens de regels, AI in zorg, kantoor en techniek, en samen veranderen', 'Using it smartly, safely and by the rules, AI in care, office and engineering, and changing together'] as Words, icon: 'briefcase' };

/** De lessen zelf staan in src/lessen/computer/, elk in één bestand. */
export const SOFTWARE_LESSONS: PcLesson[] = SOFTWARE_LESSEN.map(naarKijkles);

export const AI_FIRST = 'ai-leer-een-cijfer';
/** De lessen zelf staan in src/lessen/ai/, elk in één bestand: Kern (hoofdstuk 10) en Verdieping (hoofdstuk 17). */
export const AI_MAIN_LESSONS: PcLesson[] = AI_LESSEN.map(naarKijkles);
export const AI_TECH_LESSONS: PcLesson[] = AI_TECH_LESSEN.map(naarKijkles);
export const AI_BOUW_LESSONS: PcLesson[] = [...AI_BOUW_KERN_LESSEN, ...AI_BOUW_LESSEN].map(naarKijkles);
export const AI_GEBRUIK_LESSONS: PcLesson[] = AI_GEBRUIK_LESSEN.map(naarKijkles);
export const AI_WERELD_LESSONS: PcLesson[] = AI_WERELD_LESSEN.map(naarKijkles);
export const AI_WERK_LESSONS: PcLesson[] = AI_WERK_LESSEN.map(naarKijkles);
/** Ook verplaatste lessen komen via hun ongewijzigde adres tevoorschijn. */
export const AI_LESSONS = [...AI_MAIN_LESSONS, ...AI_TECH_LESSONS, ...AI_BOUW_LESSONS, ...AI_GEBRUIK_LESSONS, ...AI_WERELD_LESSONS, ...AI_WERK_LESSONS, ...SOFTWARE_LESSONS];

export const AI_PARTS: { title: Words; sub: Words; first: string; nr?: number }[] = [
  { title: ['Wat AI doet', 'What AI does'], sub: ['Waar je AI tegenkomt, waar het op draait en hoe het in zeventig jaar veranderde', 'Where you meet AI, what it runs on and how it changed in seventy years'], first: AI_START },
  { title: ['Wat een model is', 'What a model is'], sub: ['Een model haalt een patroon uit voorbeelden. Je toetst het eerlijk met voorbeelden die het nog niet zag.', 'A model gets a pattern from examples. You test it fairly with examples it has not seen.'], first: AI_FIRST },
  /* Keuze Rene, 22 dec 2026: één klein model van vraag tot toets. Met een eigen nummer, zodat de sleutels van de andere delen blijven. */
  { title: ['Maak zelf een model', 'Make a model yourself'], sub: ['Ritten meten, twee getallen zoeken, het model trainen en eerlijk nagaan of het je fietstijd goed voorspelt', 'Measuring rides, finding two numbers, training the model and checking fairly whether it predicts your cycling time well'], first: 'ai-fiets-meten', nr: 12 },
  { title: ['Van voorbeelden naar neuronen', 'From examples to neurons'], sub: ['De dichtstbijzijnde buur, een beslisboom, en een neuron dat aanwijzingen weegt', 'The nearest neighbour, a decision tree, and a neuron that weighs clues'], first: 'ai-dichtstbijzijnde-buur' },
  { title: ['Hoe een netwerk leert', 'How a network learns'], sub: ['Van een fout naar een leerstap, en lagen van neuronen samen', 'From a mistake to a learning step, and layers of neurons together'], first: 'ai-leren-van-voorbeelden' },
  { title: ['Plaatjes herkennen', 'Recognising pictures'], sub: ['Van puntjes en getallen naar lijnen, vormen en cijfers', 'From dots and numbers to lines, shapes and digits'], first: 'ai-een-plaatje-is-getallen' },
  { title: ['Hoe een taalmodel schrijft', 'How a language model writes'], sub: ['Tekst in stukjes, woorden als getallen, kansen en temperatuur', 'Text in pieces, words as numbers, probabilities and temperature'], first: 'ai-tekst-in-stukjes' },
  { title: ['Chatbots en hun fouten', 'Chatbots and their mistakes'], sub: ['Waarom een chatbot soms verzint, hoe je een antwoord controleert en hoe hij gemaakt wordt', 'Why a chatbot sometimes makes things up, how to check an answer and how it is made'], first: 'ai-geheugen-en-verzinnen' },
  { title: ['AI om je heen', 'AI around you'], sub: ['Je tijdlijn, je spraakassistent, eerlijke voorbeelden, chatbots die eerst nadenken, assistenten die zelf iets doen en waar AI rekent', 'Your feed, your voice assistant, fair examples, chatbots that think first, assistants that act and where AI calculates'], first: 'ai-wat-je-hierna-ziet' },
  { title: ['Verantwoord gebruiken en zelf maken', 'Use responsibly and make your own'], sub: ['Gevolgen voor werk en wereld, privacy, en een eigen netwerk trainen en eerlijk meten', 'Consequences for work and the world, privacy, and training and fairly measuring your own network'], first: 'ai-ai-en-de-wereld' },
  /* Meer Kern in gewone woorden (Rene, 21 dec 2026: "Bouw veel meer"). Achteraan, zodat de sleutels '10-1' tot en met '10-9' blijven. */
  { title: ['AI die maakt', 'AI that makes'], sub: ['Hoe AI een plaatje, een stem, muziek en een filmpje maakt, en hoe je nep herkent', 'How AI makes a picture, a voice, music and a video, and how you recognise fakes'], first: 'ai-plaatjes-maken' },
  { title: ['AI die beweegt', 'AI that moves'], sub: ['Leren door te proberen, een zelfrijdende auto en robots die leren', 'Learning by trying, a self-driving car and robots that learn'], first: 'ai-leren-door-proberen' },
];
/** Twee delen in Van computer tot software (sleutel '16-1' en '16-2'). */
export const SOFTWARE_PARTS: typeof AI_PARTS = [
  { title: ['Van computer tot software', 'From computer to software'], sub: ['Hoe woorden opdrachten worden, apps samen één processor delen en een spel een wereld tekent', 'How words become instructions, apps share one processor and a game draws a world'], first: 'ai-van-woorden-naar-getallen' },
  { title: ['Besturingssysteem van binnen', 'Inside the operating system'], sub: ['Op Technisch niveau: systeemaanroepen, beurten verdelen, geheugen in pagina’s, bestanden, onderdelen aansturen en programma’s afschermen', 'At Technical level: system calls, sharing turns, memory in pages, files, driving the parts and shielding programs'], first: 'ai-os-apps-vragen-het-systeem' },
];
export const AI_TECH_PARTS: typeof AI_PARTS = [
  /* Wat een gewicht doet en hoe het met de fout samenhangt, vóór het leren zelf (keuze Rene, 24 dec 2026). Met een eigen nummer, zodat de sleutels van de andere delen blijven. */
  { title: ['Van gewicht naar fout', 'From weight to error'], sub: ['Wat een gewicht met het antwoord doet, hoe je de fout meet en welke kant een gewicht op moet', 'What a weight does to the answer, how you measure the error and which way a weight should go'], first: 'ai-van-gewicht-naar-antwoord', nr: 22 },
  /* Hoe een score, een kans en de fout van een kans ontstaan: latere delen gebruiken het steeds (keuze Rene, 24 dec 2026). */
  { title: ['Van score naar kans', 'From score to chance'], sub: ['Hoe een neuron een score uitrekent, hoe daar kansen uit komen en hoe een duwtje doorwerkt tot in de fout', 'How a neuron works out a score, how that becomes chances and how a nudge works through to the error'], first: 'ai-score-van-een-neuron', nr: 23 },
  { title: ['Leren van dichtbij', 'Learning up close'], sub: ['Van de helling en de leersnelheid naar lagen, filters en terugrekenen', 'From the slope and the learning rate to layers, filters and backpropagation'], first: 'ai-bergafwaarts-lopen' },
  { title: ['Grote modellen, andere toepassingen', 'Large models, other applications'], sub: ['Rekenen met woorden, aandacht, blokken, modelgrootte, beloning en beeld', 'Calculating with words, attention, blocks, model size, reward and images'], first: 'ai-rekenen-met-woorden' },
  { title: ['De wiskunde onder AI', 'The maths under AI'], sub: ['Op Technisch niveau: rijen en tabellen, hellingen, kansen en verlies, terugrekenen, filters en aandacht', 'At Technical level: rows and tables, slopes, probabilities and loss, backpropagation, filters and attention'], first: 'ai-vak-rekenen-met-rijen-en-tabellen' },
  /* Deep dive (keuze Rene, 18 dec 2026): delen 6 tot en met 10, in ai-diep/index.ts. */
  ...AI_DIEP_PARTS,
  { title: ['Nadenken voor je antwoordt', 'Thinking before you answer'], sub: ['Op Technisch niveau: hardop rekenen, een denkmodel trainen, langer nadenken, meelezen in de gedachten en waar nadenken tekortschiet', 'At Technical level: thinking out loud, training a reasoning model, thinking longer, reading along in the thoughts and where thinking falls short'], first: 'ai-vak-denken-hardop-rekenen', nr: 12 },
  { title: ['Modellen die zien en horen', 'Models that see and hear'], sub: ['Op Technisch niveau: een taalmodel dat kijkt, lezen wat er staat, praten met je stem, filmpjes begrijpen en waar kijken misgaat', 'At Technical level: a language model that looks, reading what is written, talking with your voice, understanding videos and where looking goes wrong'], first: 'ai-vak-zien-een-taalmodel-dat-kijkt', nr: 14 },
  /* Meer AI van binnen (Rene, 21 dec 2026: "Bouw veel meer"). */
  { title: ['Een model doorgelicht', 'A model under the microscope'], sub: ['Op Technisch niveau: meer begrippen dan neuronen, een woordenboek van kenmerken, een gedachte volgen door de lagen en wat doorlichten oplevert', 'At Technical level: more concepts than neurons, a dictionary of features, following a thought through the layers and what interpretability brings'], first: 'ai-vak-licht-meer-begrippen-dan-neuronen', nr: 17 },
  { title: ['Lange teksten', 'Long texts'], sub: ['Op Technisch niveau: het geheugen van aandacht, waarom lang duur is, verder dan geleerd en andere bouwplannen', 'At Technical level: the memory of attention, why long is expensive, further than learned and other designs'], first: 'ai-vak-lang-het-geheugen-van-aandacht', nr: 18 },
  /* Zelf modellen trainen die meer kunnen dan de fietstocht (wens Rene, 22 dec 2026). */
  { title: ['Modellen die meer kunnen', 'Models that can do more'], sub: ['Train vier modellen zelf, met meer invoer, met een kans, met een verborgen laag en op letters', 'Train four models yourself, with more input, with a probability, with a hidden layer and on letters'], first: 'ai-groei-meer-invoer', nr: 19 },
  /* Hoe de lagen en parameters bepaald worden, en wanneer er iets bij komt (wens Rene, 23 dec 2026). */
  { title: ['De bouw van een netwerk', 'The build of a network'], sub: ['Wat vastligt, wat een mens kiest en hoe je de parameters telt, van drie neuronen tot 175 miljard', 'What is fixed, what a person chooses and how you count the parameters, from three neurons to 175 billion'], first: 'ai-vorm-wie-kiest', nr: 20 },
  { title: ['De juiste grootte vinden', 'Finding the right size'], sub: ['Wat trainen verandert, wanneer er een neuron of laag bij komt en wat er weer af kan', 'What training changes, when a neuron or layer is added and what can be taken away again'], first: 'ai-maat-tijdens-trainen', nr: 21 },
];

/** De delen van AI bouwen en inzetten: ze houden hun nummer, dus de sleutels worden '60-4', '60-5', '60-11' enzovoort. */
export const AI_BOUW_PARTS: typeof AI_PARTS = [
  /* Kern in gewone woorden (Rene, 21 dec 2026): een eigen AI-hulp bedenken, maken en testen. */
  { title: ['Van idee tot plan', 'From idea to plan'], sub: ['Een klus kiezen, weten voor wie je hulp is, en kiezen tussen kant-en-klaar, zelf maken of laten bouwen', 'Choosing a job, knowing who your helper is for, and choosing between ready-made, making it yourself or having it built'], first: 'ai-bouw-een-klus-kiezen', nr: 1 },
  { title: ['Je hulp in elkaar zetten', 'Putting your helper together'], sub: ['Instructies schrijven, je eigen kennis erbij doen en je hulp iets laten doen', 'Writing instructions, adding your own knowledge and letting your helper do things'], first: 'ai-bouw-instructies-schrijven', nr: 2 },
  { title: ['Testen en veilig delen', 'Testing and sharing safely'], sub: ['Een vaste set testvragen, fouten vinden en verbeteren, en je hulp veilig in gebruik nemen', 'A fixed set of test questions, finding and fixing mistakes, and putting your helper into use safely'], first: 'ai-bouw-testvragen-maken', nr: 3 },
  { title: ['Modellen meten en bijschaven', 'Measuring and fine-tuning models'], sub: ['Op Technisch niveau: een model eerlijk meten, bijschaven en zuinig rekenen', 'At Technical level: measuring a model fairly, fine-tuning it and computing frugally'], first: 'ai-vak-evalueren', nr: 4 },
  { title: ['Grote modellen trainen en bewaken', 'Training and watching large models'], sub: ['Op Technisch niveau: rekenwerk en stroom, verdelen over kaarten, inzetten voor veel gebruikers en bewaken na de uitrol', 'At Technical level: compute and power, splitting over cards, serving many users and watching after the rollout'], first: 'ai-vak-schaal-rekenwerk', nr: 5 },
  { title: ['AI in de praktijk bouwen', 'Building AI in practice'], sub: ['Op Technisch niveau: een model aanroepen, opzoeken voor je antwoordt, gereedschap, een agent in een lus, meten of het werkt, en kosten en zelf draaien', 'At Technical level: calling a model, looking up before you answer, tools, an agent in a loop, measuring whether it works, and costs and running it yourself'], first: 'ai-vak-praktijk-een-model-aanroepen', nr: 11 },
  { title: ['Een agent en zijn harnas', 'An agent and its harness'], sub: ['Op Technisch niveau: model en harnas, een vol contextvenster, instructies en geheugen, één stekker voor gereedschap, veilig laten werken en agents die samenwerken', 'At Technical level: model and harness, a full context window, instructions and memory, one plug for tools, letting it work safely and agents that work together'], first: 'ai-vak-harnas-model-en-harnas', nr: 13 },
  { title: ['Kleine modellen op je telefoon', 'Small models on your phone'], sub: ['Op Technisch niveau: waarom op je telefoon, past het erin, een rekenblok voor AI, accu en warmte, en telefoon en rekencentrum samen', 'At Technical level: why on your phone, does it fit, a block for AI, battery and heat, and phone and data centre together'], first: 'ai-vak-klein-waarom-op-je-telefoon', nr: 15 },
  { title: ['Data voor AI', 'Data for AI'], sub: ['Op Technisch niveau: tekst van het hele internet, mensen die labelen, wat het auteursrecht zegt en wat er gebeurt als de tekst opraakt', 'At Technical level: text from the whole internet, people who label, what copyright says and what happens when the text runs out'], first: 'ai-vak-data-tekst-van-het-internet', nr: 16 },
];

/** De zeven delen van AI goed gebruiken: sleutels '61-1' tot en met '61-7'. */
export const AI_GEBRUIK_PARTS: typeof AI_PARTS = [
  { title: ['Goed vragen', 'Asking well'], sub: ['Duidelijk zeggen wat je wilt, voorbeelden en een rol geven, en stap voor stap werken', 'Saying clearly what you want, giving examples and a role, and working step by step'], first: 'ai-gebruik-duidelijk-vragen' },
  { title: ['Antwoorden nakijken', 'Checking answers'], sub: ['Waarom een chatbot verzint, hoe je een antwoord nagaat en hoe je met cijfers omgaat', 'Why a chatbot makes things up, how to check an answer and how to handle numbers'], first: 'ai-gebruik-waarom-het-verzint' },
  { title: ['Veilig en privé', 'Safe and private'], sub: ['Wat je deelt, nepbeelden en nepstemmen herkennen, en een assistent die iets voor je doet', 'What you share, recognising fake images and voices, and an assistant that does things for you'], first: 'ai-gebruik-wat-je-deelt' },
  { title: ['Leren en maken met AI', 'Learning and making with AI'], sub: ['Leren zonder voorzeggen, schrijven met je eigen stem, en beelden en geluid maken', 'Learning without being given the answers, writing in your own voice, and making images and sound'], first: 'ai-gebruik-leren-met-ai' },
  { title: ['AI in je dagelijks leven', 'AI in your daily life'], sub: ['Zoeken met AI, plannen en regelen, en praten en laten zien', 'Searching with AI, planning and arranging, and talking and showing'], first: 'ai-gebruik-zoeken-met-ai' },
  { title: ['Slimmer werken met chatbots', 'Working smarter with chatbots'], sub: ['Lange teksten, het goede model kiezen, en geheugen en instellingen', 'Long texts, choosing the right model, and memory and settings'], first: 'ai-gebruik-lange-teksten' },
  { title: ['AI en jij', 'AI and you'], sub: ['Als een chatbot je gelijk geeft, een chatbot als gesprekspartner, en zelf blijven denken', 'When a chatbot agrees with you, a chatbot as a conversation partner, and keep thinking yourself'], first: 'ai-gebruik-naar-de-mond-praten' },
];

/** De acht delen van AI en de wereld: sleutels '62-1' tot en met '62-8'. */
export const AI_WERELD_PARTS: typeof AI_PARTS = [
  { title: ['Eerlijk of niet', 'Fair or not'], sub: ['Vooroordelen in data, wat er misging bij de toeslagen, en uitleg en bezwaar', 'Bias in data, what went wrong with the childcare benefits, and explanation and objection'], first: 'ai-wereld-vooroordelen-in-data' },
  { title: ['Werk en geld', 'Work and money'], sub: ['Taken in plaats van banen, nieuw werk, en wie er geld aan verdient', 'Tasks instead of jobs, new work, and who earns money from it'], first: 'ai-wereld-taken-niet-banen' },
  { title: ['De aarde', 'The planet'], sub: ['Stroom, water, metalen en afval, en zuinig kiezen', 'Electricity, water, metals and waste, and choosing economically'], first: 'ai-wereld-stroom-voor-ai' },
  { title: ['Regels en macht', 'Rules and power'], sub: ['De Europese AI-regels, makers en auteursrecht, en nep rond verkiezingen', 'The European AI rules, makers and copyright, and fakes around elections'], first: 'ai-wereld-de-europese-regels' },
  { title: ['Wat AI goed kan doen', 'What AI can do well'], sub: ['AI in de zorg, in de wetenschap, en voor natuur en rampen', 'AI in healthcare, in science, and for nature and disasters'], first: 'ai-wereld-ai-in-de-zorg' },
  { title: ['De grote vragen', 'The big questions'], sub: ['Wie de macht heeft, de risico’s van krachtige AI, en wie over de toekomst beslist', 'Who holds the power, the risks of powerful AI, and who decides about the future'], first: 'ai-wereld-wie-heeft-de-macht' },
  /* De geschiedenis van AI (wens Rene, 26 dec 2026). */
  { title: ['Hoe AI ontstond', 'How AI came about'], sub: ['Van een mechanische eend en Alan Turing tot ELIZA, twee winters en de mensen die bleven geloven in netwerken', 'From a mechanical duck and Alan Turing to ELIZA, two winters and the people who kept believing in networks'], first: 'ai-hist-dromen-van-denkende-machines' },
  { title: ['Hoe AI doorbrak', 'How AI broke through'], sub: ['Van regels naar kansen, schaken en go, de fotowedstrijd van 2012, van vertalen naar chatten en van praten naar doen', 'From rules to probabilities, chess and go, the photo contest of 2012, from translating to chatting and from talking to doing'], first: 'ai-hist-van-regels-naar-kansen' },
];

/** De zes delen van AI in je werk: sleutels '63-1' tot en met '63-6'. */
export const AI_WERK_PARTS: typeof AI_PARTS = [
  { title: ['Slim inzetten', 'Using it smartly'], sub: ['Welke taken bij AI passen, een vaste werkwijze en meten of het echt helpt', 'Which tasks suit AI, a fixed way of working and measuring whether it really helps'], first: 'ai-werk-taken-kiezen' },
  { title: ['Veilig en volgens de regels', 'Safely and by the rules'], sub: ['Wat je niet in een chatbot zet, regels op het werk en wie verantwoordelijk is', 'What you do not put in a chatbot, rules at work and who is responsible'], first: 'ai-werk-wat-je-niet-deelt' },
  { title: ['AI in je vak', 'AI in your trade'], sub: ['Zorg en welzijn, kantoor en klantcontact, techniek en productie', 'Care and welfare, office and customer contact, engineering and production'], first: 'ai-werk-zorg-en-welzijn' },
  { title: ['Samen veranderen', 'Changing together'], sub: ['Een proef met je team, je eigen kennis doorzoekbaar maken, en je rol en loopbaan', 'A trial with your team, making your own knowledge searchable, and your role and career'], first: 'ai-werk-een-proef-met-je-team' },
  { title: ['Nog meer vakken', 'More trades'], sub: ['Opleiden en begeleiden, overheid en juridisch werk, creatief werk en marketing', 'Training and coaching, government and legal work, creative work and marketing'], first: 'ai-werk-opleiden-en-begeleiden' },
  { title: ['Werk slim laten lopen', 'Letting work run smartly'], sub: ['Herhalend werk in een werkstroom, vergaderen met AI, en AI als zelfstandige of klein bedrijf', 'Repetitive work in a workflow, meeting with AI, and AI as a freelancer or small business'], first: 'ai-werk-herhalend-werk' },
];

export const findAiLesson = (slug: string): PcLesson | undefined => AI_LESSONS.find((l) => l.slug === slug);
