/**
 * Ketenlessen ("Van begin tot eind") en de verbindende energieles De slimme meter en je stroom thuis:
 * - net-een-tik-op-verstuur: van aanraakscherm tot telefoon van de ander (Netwerk en veiligheid)
 * - ai-een-vraag-aan-een-chatbot: van typen tot gecontroleerd antwoord (Hoe AI werkt)
 * - app-een-videogesprek: camera, microfoon, compressie, pakketjes en scherm (Hoe apparaten werken)
 * - app-de-slimme-meter: meten, terugleveren en het net in balans thuis (Hoe apparaten werken)
 * Teksten staan als [Nederlands, Engels].
 */
import type { PcLesson, PcQuestion, Words } from './pc-lessen';
import { order } from './kijk-vragen';

const q = (qq: Words, opts: Words[], why: Words): PcQuestion => ({ q: qq, opts, a: 0, why });
type Card = PcLesson['cards'][number];
const card = (h: Words, p: Words, bouwer: Words, maker: Words): Card => ({ h, p, levels: { bouwer, maker } });

/** Proefje keten-verstuur: de 6 schakels van een chatbericht in volgorde. */
export const VERSTUUR_STAPPEN: Words[] = [
  ['Het aanraakscherm merkt je vinger op de knop Verstuur', 'The touchscreen senses your finger on the Send button'],
  ['De letters van je bericht worden getallen in Unicode (UTF-8)', 'The letters of your message become numbers in Unicode (UTF-8)'],
  ['Je chatapp versleutelt het bericht met een sleutel voor de ontvanger', 'Your chat app encrypts the message with a key for the receiver'],
  ['Je telefoon stuurt de pakketjes via wifi-radiogolven naar de router', 'Your phone sends the packets over wifi radio waves to the router'],
  ['De pakketjes reizen door glasvezel langs een server naar het andere netwerk', 'The packets travel through fibre past a server to the other network'],
  ['De telefoon van de ander ontsleutelt het bericht en tekent de letters op het scherm', 'The other person’s phone decrypts the message and draws the letters on screen'],
];
export const VERSTUUR_START = [2, 0, 4, 1, 5, 3];

/** Proefje keten-chatbot: de 6 schakels van een vraag aan een chatbot in volgorde. */
export const CHATBOT_KETEN_STAPPEN: Words[] = [
  ['Je typt een vraag zonder wachtwoorden of privégegevens van anderen', 'You type a question without passwords or other people’s private details'],
  ['Je browser stuurt de vraag versleuteld als pakketjes naar het datacenter', 'Your browser sends the question encrypted as packets to the data centre'],
  ['Een programma knipt je zin in kleine stukjes (tokens) met elk een nummer', 'A program cuts your sentence into small pieces (tokens), each with a number'],
  ['Videokaarten rekenen miljarden vermenigvuldigingen uit om het volgende stukje te kiezen', 'Graphics cards calculate billions of multiplications to pick the next piece'],
  ['Het antwoord stroomt woord voor woord terug naar jouw scherm', 'The answer streams back to your screen word by word'],
  ['Jij leest het antwoord kritisch na en controleert feiten bij een betrouwbare bron', 'You read the answer critically and check facts against a reliable source'],
];
export const CHATBOT_KETEN_START = [3, 1, 5, 0, 4, 2];

/** Proefje videogesprek: de 6 schakels van een live videogesprek in volgorde. */
export const VIDEO_KETEN_STAPPEN: Words[] = [
  ['Camera en microfoon zetten licht en geluid om in elektrische signalen en getallen', 'Camera and microphone turn light and sound into electric signals and numbers'],
  ['Beeld en geluid worden ingepakt door alleen verschillen tussen beeldjes te bewaren', 'Video and sound are packed by keeping only changes between frames'],
  ['De ingepakte stukjes worden versleuteld en in korte pakketjes geknipt', 'The packed pieces are encrypted and cut into short packets'],
  ['De pakketjes reizen razendsnel via wifi of 5G en glasvezel naar de ander', 'The packets travel rapidly over wifi or 5G and fibre to the other person'],
  ['Een kleine buffer vangt haperingen op zonder het gesprek merkbaar te vertragen', 'A small buffer smooths out hiccups without noticeably delaying the conversation'],
  ['Het toestel van de ander pakt uit en zet geluid op de luidspreker en pixels op het scherm', 'The other device unpacks and puts sound on the speaker and pixels on the screen'],
];
export const VIDEO_KETEN_START = [4, 0, 2, 5, 1, 3];

/** Proefje slimme meter: helpt dit het stroomnet thuis in balans te houden? */
export const METER_KEUZES: { what: Words; helpt: boolean }[] = [
  { what: ['De wasmachine aanzetten op een zonnige middag als je eigen panelen stroom leveren', 'Running the washing machine on a sunny afternoon when your own panels supply power'], helpt: true },
  { what: ['De elektrische auto, kookplaat en droger allemaal tegelijk om zes uur ’s avonds aanzetten', 'Turning on the electric car charger, hob and dryer all at once at six in the evening'], helpt: false },
  { what: ['De auto rustig opladen in de nacht als het stroomnet veel ruimte over heeft', 'Charging the car calmly at night when the power grid has plenty of room left'], helpt: true },
  { what: ['Zonder te kijken steeds op het drukste uur van de dag alle apparaten starten', 'Starting every appliance at the busiest hour of the day without looking'], helpt: false },
  { what: ['Met de gegevens van de slimme meter sluipverbruik van oude apparaten opsporen', 'Using smart meter readings to track down standby waste from old devices'], helpt: true },
];

export const KETEN_CHATBOT_LES: PcLesson = {
  slug: 'ai-een-vraag-aan-een-chatbot',
  title: ['Eén vraag aan een chatbot', 'One question to a chatbot'],
  goal: ['Volg wat er allemaal gebeurt zodra je op Enter drukt bij een chatbot: van netwerk en datacenter tot stukjes tekst, videokaarten, stroom en jouw eigen controle.', 'Follow everything that happens as soon as you press Enter in a chatbot: from network and data centre to text pieces, graphics cards, power and your own check.'],
  learn: ['Eén vraag aan een chatbot verbindt internetpakketjes, een datacenter vol videokaarten, taalmodellen die woord voor woord rekenen, en een mens die het antwoord controleert.', 'One question to a chatbot connects internet packets, a data centre full of graphics cards, language models calculating word by word, and a person checking the answer.'],
  cards: [
    card(
      ['Van jouw toetsenbord naar het datacenter', 'From your keyboard to the data centre'],
      ['Je typt een vraag in een chatbot en drukt op Enter. Je telefoon of laptop rekent het antwoord meestal niet zelf uit. Je vraag gaat versleuteld als pakketjes over het internet naar een groot datacenter, waar duizenden servers dag en nacht draaien.', 'You type a question into a chatbot and press Enter. Your phone or laptop usually does not calculate the answer itself. Your question travels encrypted as packets over the internet to a large data centre, where thousands of servers run day and night.'],
      ['Al vóór je op Enter drukt maak je de eerste keuze: zet er geen wachtwoorden of vertrouwelijke gegevens in die niet buiten jouw kamer of werk mogen komen. Onderweg is de lijn versleuteld, maar op de server leest het model je tekst gewoon.', 'Even before pressing Enter you make the first choice: leave out passwords or confidential details that should not leave your room or workplace. On the wire the link is encrypted, yet on the server the model reads your text plainly.'],
      ['Een load balancer in het datacenter stuurt jouw verzoek naar een vrije server waarop de gewichten van het taalmodel al klaarstaan in het snelle geheugen van de videokaarten.', 'A load balancer in the data centre routes your request to a free server where the language model’s weights are already loaded in the fast memory of the graphics cards.'],
    ),
    card(
      ['Tekst wordt getallen en aandacht', 'Text becomes numbers and attention'],
      ['Een taalmodel leest geen letters zoals een mens. Eerst knipt een hulpprogramma je hele vraag (en het eerdere gesprek) in stukjes tekst en geeft elk stukje een nummer. Daarna bekijkt het model welke woorden in je vraag het sterkst bij elkaar horen.', 'A language model does not read letters like a person. First a helper cuts your entire question (and the earlier chat) into pieces of text and gives each piece a number. Next the model checks which words in your question connect most strongly.'],
      ['Die stukjes heten tokens. Elk token wordt omgezet in een lange rij getallen (een plek op een kaart van betekenissen). In tientallen lagen achter elkaar wegen neuronen alle verbanden met aandacht (attention).', 'Those pieces are called tokens. Each token turns into a long row of numbers (a spot on a map of meanings). Across dozens of layers, neurons weigh all connections using attention.'],
      ['Elk token gaat door een reeks transformerblokken. Omdat het model geen echt wereldgeheugen naast de tekst heeft, bepaalt alleen wat er in het contextvenster staat samen met de aangeleerde gewichten welke uitkomst volgt.', 'Every token passes through a stack of transformer blocks. Because the model has no separate real-world memory besides the text, only what sits in the context window together with the learned weights determines what follows.'],
    ),
    card(
      ['Videokaarten, stroom en warmte', 'Graphics cards, power and heat'],
      ['Voor elk volgend stukje tekst doet het model miljarden kleine keersommen tegelijk. Gewone processors zijn daar te traag voor, dus rekent het datacenter op gespecialiseerde videokaarten en AI-chips. Al dat rekenen verbruikt flink wat stroom en maakt veel warmte die continu gekoeld moet worden.', 'For every next piece of text the model performs billions of tiny multiplications at once. Ordinary processors are too slow for that, so the data centre calculates on specialised graphics cards and AI chips. All that computing uses noticeable electricity and creates heat that must be cooled continuously.'],
      ['Uit de berekening rollen kansen voor duizenden mogelijke volgende stukjes tekst. Het model kiest er één, plakt het achter de tekst en draait dezelfde enorme berekening opnieuw voor het stukje daarna.', 'Out of the calculation roll probabilities for thousands of possible next text pieces. The model picks one, appends it to the text and runs the same huge calculation again for the piece after that.'],
      ['Hoe langer het gesprek en het antwoord, hoe meer geheugen en rekentijd elk nieuw token kost. Daarom zetten datacenters grote koelinstallaties in en zoeken onderzoekers naar kleinere, zuinigere modellen.', 'The longer the chat and answer, the more memory and compute each new token demands. That is why data centres use large cooling plants and researchers seek smaller, more frugal models.'],
    ),
    card(
      ['Terug op je scherm — en nu ben jij aan zet', 'Back on your screen — and now it is your turn'],
      ['Zodra de eerste woorden klaar zijn, stromen ze stukje voor stukje terug naar jouw scherm. Het antwoord klinkt vaak vloeiend en zelfverzekerd, maar het model weet zelf niet of iets echt waar is. De laatste schakel van de keten ben jij: kritisch lezen, bronnen checken en zelf beslissen.', 'As soon as the first words are ready, they stream piece by piece back to your screen. The answer often sounds smooth and confident, yet the model itself does not know whether something is truly right. The final link in the chain is you: reading critically, checking sources and deciding yourself.'],
      ['Een chatbot rekent het best passende vervolg uit, geen gegarandeerd feit. Bij belangrijke keuzes op het werk of thuis controleer je getallen, namen en citaten altijd bij een echte bron.', 'A chatbot calculates the best-fitting continuation, not a guaranteed fact. For important choices at work or at home you always check numbers, names and quotes against a real source.'],
      ['Zo komen hardware, netwerken, wiskunde, energie en menselijk oordeel samen in één druk op Enter: techniek doet het zware rekenwerk, maar verantwoordelijkheid en eindcontrole blijven altijd bij de mens.', 'In this way hardware, networks, maths, energy and human judgement meet in a single press of Enter: technology does the heavy computing, while responsibility and final checks always stay with the person.'],
    ),
  ],
  widget: {
    w: 'ketenchatbot',
    h: ['Proefje: van vraag tot gecontroleerd antwoord', 'Try it: from question to checked answer'],
    p: ['Zet de zes schakels van één vraag aan een chatbot in de juiste volgorde.', 'Put the six links of one question to a chatbot in the right order.'],
    goal: ['Zet alle zes schakels in de goede volgorde.', 'Put all six links in the right order.'],
  },
  quiz: [
    order(
      ['Zet deze vier stappen van een chatbotvraag op de goede volgorde.', 'Put these four steps of a chatbot question in the right order.'],
      [
        ['Je vraag gaat als pakketjes naar het datacenter', 'Your question travels as packets to the data centre'],
        ['De zin wordt in stukjes (tokens) met nummers geknipt', 'The sentence is cut into pieces (tokens) with numbers'],
        ['Videokaarten rekenen het volgende stukje tekst uit', 'Graphics cards calculate the next piece of text'],
        ['Jij controleert het antwoord bij een betrouwbare bron', 'You check the answer against a reliable source'],
      ],
      ['Van netwerk naar tokens, dan rekenen op videokaarten en tot slot jouw eigen controle.', 'From network to tokens, then calculating on graphics cards and finally your own check.'],
    ),
    q(
      ['Waarom rekent een chatbot voor elk woord op videokaarten in plaats van op één gewone processor?', 'Why does a chatbot calculate every word on graphics cards instead of one ordinary processor?'],
      [
        ['Videokaarten kunnen duizenden kleine keersommen tegelijk doen', 'Graphics cards can perform thousands of small multiplications at once'],
        ['Gewone processors kunnen geen letters uit het alfabet opslaan', 'Ordinary processors cannot store letters of the alphabet'],
        ['Videokaarten hebben helemaal geen stroom of koeling nodig', 'Graphics cards need no electricity or cooling at all'],
        ['Gewone processors werken niet met pakketjes over het internet', 'Ordinary processors do not work with packets over the internet'],
      ],
      ['Een taalmodel doet enorme rijen vermenigvuldigingen tegelijk, precies waar videokaarten voor gebouwd zijn.', 'A language model performs huge rows of multiplications in parallel, exactly what graphics cards are built for.'],
    ),
    q(
      ['Waarom is de mens altijd de laatste schakel bij een chatbotantwoord?', 'Why is a person always the final link for a chatbot answer?'],
      [
        ['Een vloeiend antwoord kan toch verzonnen of onvolledig zijn', 'A fluent answer can still be made up or incomplete'],
        ['De chatbot kan geen gewone Nederlandse zinnen terugsturen', 'The chatbot cannot send back ordinary sentences'],
        ['Het netwerk verandert onderweg altijd een paar woorden', 'The network always alters a few words along the way'],
        ['Een datacenter mag geen antwoorden langer dan één zin geven', 'A data centre is not allowed to give answers longer than one sentence'],
      ],
      ['Het model kiest waarschijnlijke woorden zonder zelf te weten wat waar is; jij blijft controleren en beslissen.', 'The model picks likely words without knowing what is true; you stay in charge of checking and deciding.'],
    ),
  ],
};

