/**
 * Ketenlessen ("Van begin tot eind") en de verbindende energieles De slimme meter en je stroom thuis:
 * - net-een-tik-op-verstuur: van aanraakscherm tot telefoon van de ander (Netwerk en veiligheid)
 * - ai-een-vraag-aan-een-chatbot: van typen tot gecontroleerd antwoord (Hoe AI werkt)
 * - app-een-videogesprek: camera, microfoon, compressie, pakketjes en scherm (Hoe apparaten werken)
 * - app-de-slimme-meter: meten, terugleveren en het net in balans thuis (Hoe apparaten werken)
 * Teksten staan als [Nederlands, Engels].
 */
import type { PcLesson, PcQuestion, Words } from './pc-lessen';
import { multi, order } from './kijk-vragen';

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

export const KETEN_VERSTUUR_LES: PcLesson = {
  slug: 'net-een-tik-op-verstuur',
  title: ['Eén tik op Verstuur', 'One tap on Send'],
  goal: ['Volg één chatbericht door alle lagen van de techniek: van aanraakscherm en versleuteling tot wifi, glasvezel en het scherm van de ander.', 'Follow one chat message through every layer of technology: from touchscreen and encryption to wifi, fibre and the other screen.'],
  learn: ['Eén enkel bericht verbindt apparaten, tekens, versleuteling, radio en glasvezel in een fractie van een seconde.', 'A single message connects devices, characters, encryption, radio and fibre in a fraction of a second.'],
  cards: [
    card(
      ['Van vinger op glas naar getallen', 'From finger on glass to numbers'],
      ['Je typt “Tot zo!” en tikt op Verstuur. Onder het glas van je telefoon merkt een fijn raster van draadjes precies waar je vinger de lading verandert. Het besturingssysteem geeft die tik door aan je chatapp, en elke letter wordt een vast getal volgens Unicode.', 'You type “See you!” and tap Send. Beneath your phone’s glass a fine grid of wires senses exactly where your finger changes the charge. The operating system hands that tap to your chat app, and every letter becomes a fixed number under Unicode.'],
      ['Het capacitieve aanraakscherm vertaalt je aanraking in coördinaten (x, y). De app zet je tekst om in UTF-8-bytes: gewone letters kosten één byte, een emoji vier bytes.', 'The capacitive touchscreen turns your touch into coordinates (x, y). The app turns your text into UTF-8 bytes: ordinary letters take one byte, an emoji four bytes.'],
      ['De aanraakcontroller vuurt een interrupt af naar de processor, die de invoer doorgeeft aan het actieve venster. De resulterende byte-reeks vormt de ruwe lading (payload) van het bericht.', 'The touch controller fires an interrupt to the processor, which passes the input to the active window. The resulting byte sequence forms the raw payload of the message.'],
    ),
    card(
      ['Op slot en in pakketjes', 'Locked up and into packets'],
      ['Voordat het bericht je telefoon verlaat, zet de chatapp het op slot met versleuteling van begin tot eind. Alleen de telefoon van de ontvanger heeft de sleutel om het weer leesbaar te maken. Daarna wordt het versleutelde bericht in kleine pakketjes geknipt met een afzender- en bestemmingsadres erop.', 'Before the message leaves your phone, the chat app locks it with end-to-end encryption. Only the receiver’s phone holds the key to make it readable again. Then the encrypted message is cut into small packets carrying sender and destination addresses.'],
      ['Zelfs de server van het chatbedrijf ziet alleen onleesbare bytes, al ziet hij wel wanneer je iets stuurt en naar welk account. Elke laag zet zijn eigen etiket om het pakketje heen.', 'Even the chat company’s server sees only unreadable bytes, though it still sees when you send something and to which account. Each layer wraps its own label around the packet.'],
      ['De app versleutelt eerst de inhoud met een sessiesleutel, waarna TLS ook de verbinding met de server beschermt. TCP nummert de stukjes zodat niets onderweg spoorloos verdwijnt.', 'The app first encrypts the content with a session key, after which TLS also protects the link to the server. TCP numbers the pieces so nothing vanishes without a trace along the way.'],
    ),
    card(
      ['Door de lucht en door glas', 'Through the air and through glass'],
      ['De radiochip in je telefoon zet de bits om in snelle radiogolven (wifi of 5G) naar je router of de dichtstbijzijnde zendmast. Van daar schieten lichtflitsjes door dunne glasvezelkabels naar het datacenter van de chatdienst, en meteen weer door naar het netwerk van de ontvanger.', 'The radio chip in your phone turns the bits into rapid radio waves (wifi or 5G) to your router or nearest phone mast. From there flashes of light race through thin fibre cables to the chat service’s data centre, and straight on to the receiver’s network.'],
      ['Elke router onderweg kijkt alleen naar het bestemmingsadres op de buitenkant en kiest de snelste volgende schakel. Binnen tienden van een seconde overbrugt het bericht honderden kilometers.', 'Each router along the way looks only at the destination address on the outside and picks the fastest next hop. Within tenths of a second the message crosses hundreds of kilometres.'],
      ['Op elk traject verandert de fysieke drager — radiogolf in huis, lichtpulsen in glasvezel, spanning op een printplaat — terwijl het pakketje met zijn bits onveranderd blijft.', 'On every leg the physical medium changes — radio wave at home, light pulses in fibre, voltage on a circuit board — while the packet and its bits stay unchanged.'],
    ),
    card(
      ['Van bits terug naar licht op het scherm', 'From bits back to light on screen'],
      ['De telefoon van de ander vangt de pakketjes op, zet ze in volgorde en ontsleutelt ze met zijn geheime sleutel. De getallen worden weer letters uit het lettertype, en het scherm laat precies de juiste rode, groene en blauwe puntjes oplichten. Voor jullie allebei voelt het als één oogwenk.', 'The other person’s phone catches the packets, puts them in order and decrypts them with its secret key. The numbers become letters again from the font, and the screen lights up the exact red, green and blue dots. To both of you it feels like a blink of an eye.'],
      ['Elke schakel — scherm, software, versleuteling, radio, netwerk en weer scherm — werkt volgens eigen afspraken, zodat één onderdeel verbeterd kan worden zonder de hele keten te herschrijven.', 'Every link — screen, software, encryption, radio, network and screen again — works to its own agreements, so one part can improve without rewriting the whole chain.'],
      ['Die opdeling in onafhankelijke lagen is de reden dat de hele digitale wereld schaalt: een chatapp hoeft niets te weten van glasvezel, en een glasvezelkabel niets van Unicode of chatberichten.', 'That split into independent layers is why the digital world scales: a chat app needs to know nothing about fibre, and a fibre cable nothing about Unicode or chat messages.'],
    ),
  ],
  widget: {
    w: 'ketenverstuur',
    h: ['Proefje: volg het bericht van begin tot eind', 'Try it: follow the message from start to finish'],
    p: ['Zet de zes schakels van één chatbericht in de goede volgorde, van jouw vinger tot het scherm van de ander.', 'Put the six links of one chat message in the right order, from your finger to the other person’s screen.'],
    goal: ['Zet alle zes schakels in de juiste volgorde.', 'Put all six links in the right order.'],
  },
  quiz: [
    order(
      ['Zet deze vier schakels van een chatbericht op de juiste volgorde.', 'Put these four links of a chat message in the right order.'],
      [
        ['Letters worden getallen in Unicode', 'Letters become numbers in Unicode'],
        ['De app versleutelt het bericht', 'The app encrypts the message'],
        ['Pakketjes reizen via wifi en glasvezel', 'Packets travel over wifi and fibre'],
        ['Het andere toestel ontsleutelt en tekent het op het scherm', 'The other device decrypts and draws it on screen'],
      ],
      ['Eerst worden letters getallen, daarna gaan ze op slot, reizen ze als pakketjes en worden ze aan de andere kant weer leesbaar.', 'First letters become numbers, then they are locked, travel as packets and become readable again at the other end.'],
    ),
    q(
      ['Waarom hoeft een glasvezelkabel niet te weten of er een chatbericht of een foto doorheen gaat?', 'Why does a fibre cable not need to know whether a chat message or a photo is passing through it?'],
      [
        ['De kabel verstuurt alleen lichtpulsen voor nullen en enen', 'The cable only sends light pulses for zeros and ones'],
        ['Een glasvezelkabel mag alleen korte tekstberichten vervoeren', 'A fibre cable is allowed to carry only short text messages'],
        ['Foto’s reizen altijd via satellieten en nooit door glasvezel', 'Photos always travel by satellite and never through fibre'],
        ['De kabel vertaalt elk bericht eerst terug naar gewone letters', 'The cable first translates every message back into plain letters'],
      ],
      ['Elke laag doet zijn eigen taak: glasvezel vervoert bits, de app geeft er betekenis aan.', 'Every layer does its own job: fibre carries bits, the app gives them meaning.'],
    ),
    q(
      ['Wat kan de server van de chatdienst nog wél zien bij versleuteling van begin tot eind?', 'What can the chat service’s server still see with end-to-end encryption?'],
      [
        ['Wie wanneer een bericht stuurt, maar niet de inhoud zelf', 'Who sends a message and when, but not the content itself'],
        ['De volledige tekst van elk bericht, maar niet de afzender', 'The full text of every message, but not the sender'],
        ['Alleen de emoji’s in het bericht en niet de gewone letters', 'Only the emojis in the message and not the ordinary letters'],
        ['Helemaal niets, zelfs niet naar welk toestel het pakketje moet', 'Nothing at all, not even which device the packet must go to'],
      ],
      ['Om het bericht te bezorgen moet de server het adres en tijdstip kennen; de inhoud blijft op slot.', 'To deliver the message the server must know the address and time; the content stays locked.'],
    ),
  ],
};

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

export const KETEN_VIDEO_LES: PcLesson = {
  slug: 'app-een-videogesprek',
  title: ['Een videogesprek van begin tot eind', 'A video call from end to end'],
  goal: ['Ontdek hoe camera, microfoon, inpakken, pakketjes en scherm samenwerken zodat je live met iemand aan de andere kant van de wereld praat.', 'Discover how camera, microphone, packing, packets and screen work together so you talk live with someone across the world.'],
  learn: ['Een videogesprek zet licht en geluid om in getallen, pakt alleen veranderingen in en kiest snelheid boven eindeloos wachten op één kwijt pakketje.', 'A video call turns light and sound into numbers, packs only changes and chooses speed over waiting endlessly for one lost packet.'],
  cards: [
    card(
      ['Camera en microfoon maken getallen', 'Camera and microphone make numbers'],
      ['Zodra je een videogesprek start, werken twee omzetters tegelijk. De microfoon meet tienduizenden keren per seconde hoe de lucht trilt door jouw stem. De camera vangt licht op miljoenen kleine lichtgevoelige puntjes en maakt dertig keer per seconde een heel rooster van kleurgetallen.', 'As soon as you start a video call, two converters work at once. The microphone measures tens of thousands of times per second how the air vibrates from your voice. The camera catches light on millions of tiny light-sensitive dots and makes a whole grid of colour numbers thirty times a second.'],
      ['Zonder slim inpakken is dat een enorme berg data: dertig beelden per seconde van elk miljoenen pixels kosten makkelijk meer dan een gigabit per seconde — veel meer dan een gewone wifi-verbinding aankan.', 'Without clever packing that is a huge pile of data: thirty frames per second of millions of pixels each easily take over a gigabit per second — far more than an ordinary wifi link can carry.'],
      ['De beeldsensor leest pixels als digitale getallen uit en een aparte video-chip (hardware-encoder) in je telefoon of laptop verwerkt ze live zonder dat de hoofdprocessor overbelast raakt.', 'The image sensor reads pixels out as digital numbers and a dedicated video chip (hardware encoder) in your phone or laptop processes them live without overloading the main processor.'],
    ),
    card(
      ['Alleen versturen wat verandert', 'Sending only what changes'],
      ['In een videogesprek staat bijna het hele beeld stil: de muur, je stoel, de kamer. Alleen je mond en handen bewegen. Daarom stuurt het programma eerst één volledig beeld, en daarna vooral de kleine stukjes die veranderd zijn. Ook bij je stem laat het tonen weg die een oor toch niet mist.', 'In a video call almost the whole picture stays still: the wall, your chair, the room. Only your mouth and hands move. So the program sends one full picture first, and after that mainly the small pieces that changed. For your voice too it drops tones an ear will not miss.'],
      ['Dat heet videocompressie met een codec. Zo krimpt een ruwe stroom van meer dan een gigabit naar een paar megabit per seconde, wat prima door wifi en 5G past.', 'That is called video compression with a codec. That shrinks a raw stream of over a gigabit down to a few megabits per second, fitting neatly over wifi and 5G.'],
      ['Als de verbinding zwakker wordt, schroeft de app live de scherpte of het aantal beeldjes per seconde terug, terwijl de stem voorrang houdt: een wazig beeld stoort minder dan wegvallende spraak.', 'When the connection weakens, the app scales down sharpness or frame rate live while keeping voice at top priority: a blurry picture disturbs less than broken speech.'],
    ),
    card(
      ['Snelheid boven wachten', 'Speed over waiting'],
      ['Bij een website of bestand wil je elk bit precies goed hebben, dus wacht je computer als een pakketje kwijtraakt. Bij een live gesprek kan dat niet: een stukje stem van twee seconden geleden heb je niets meer aan. Daarom gaan de versleutelde pakketjes zo snel mogelijk door, en slaat de app een enkel gemist pakketje liever over.', 'With a website or file you want every bit exact, so your computer waits if a packet goes missing. In a live call that does not work: a piece of voice from two seconds ago is no use any more. So the encrypted packets race straight ahead, and the app would rather skip one missed packet.'],
      ['Een piepkleine voorraad (buffer) van enkele tientallen milliseconden vangt kleine snelheidsverschillen op. Wordt die buffer groter, dan merk je vertraging en praat je door elkaar heen.', 'A tiny store (buffer) of a few tens of milliseconds absorbs small timing differences. If that buffer grows larger, you notice delay and end up talking over each other.'],
      ['Websites gebruiken meestal TCP (alles opnieuw sturen), terwijl live bellen vaak UDP gebruikt: geen hertransmissies die de hele stroom ophouden, maar strakke synchronisatie tussen beeld en geluid.', 'Websites mostly use TCP (retransmitting everything), whereas live calling often uses UDP: no retransmissions stalling the whole stream, paired with tight synchronisation between picture and sound.'],
    ),
    card(
      ['Weer licht en geluid aan de andere kant', 'Light and sound again at the other end'],
      ['Aan de andere kant ontsleutelt het toestel de pakketjes, pakt het beeld en geluid weer uit en zet ze precies tegelijk op het scherm en de luidspreker. Zo zie je de lippen bewegen op het exacte moment dat je het woord hoort — terwijl er binnen één seconde tientallen chips, golven en kabels aan te pas kwamen.', 'At the other end the device decrypts the packets, unpacks the video and sound and puts them onto the screen and loudspeaker at the exact same moment. That way you see the lips move right as you hear the word — while dozens of chips, waves and cables worked together in a fraction of a second.'],
      ['Ook echo-onderdrukking draait live mee: de telefoon weet wat hij zelf uit zijn luidspreker stuurt en trekt dat meteen af van wat de microfoon opvangt, zodat de ander zichzelf niet terughoort.', 'Echo cancellation runs live too: the phone knows what it sends to its own loudspeaker and immediately subtracts that from what the microphone picks up, so the other person does not hear themselves back.'],
      ['In één videogesprek komen vrijwel alle onderdelen van moderne techniek samen: sensoren, signaalverwerking, compressie, cryptografie, netwerkprotocollen, videokaarten en schermen.', 'In a single video call almost every part of modern technology comes together: sensors, signal processing, compression, cryptography, network protocols, graphics cards and screens.'],
    ),
  ],
  widget: {
    w: 'videoketen',
    h: ['Proefje: volg een videogesprek', 'Try it: follow a video call'],
    p: ['Zet de zes schakels van een live videogesprek in de juiste volgorde.', 'Put the six links of a live video call in the right order.'],
    goal: ['Zet alle zes schakels op de goede plek.', 'Put all six links in the right place.'],
  },
  quiz: [
    q(
      ['Waarom kan een videogesprek zoveel minder data versturen dan losse ruwe foto’s?', 'Why can a video call send so much less data than separate raw photos?'],
      [
        ['Het stuurt vooral de stukjes beeld die echt veranderd zijn', 'It sends mainly the pieces of picture that truly changed'],
        ['De camera maakt maar één foto per minuut tijdens een gesprek', 'The camera takes only one photo per minute during a call'],
        ['De kleuren rood en groen worden tijdens bellen weggelaten', 'The colours red and green are left out during calls'],
        ['Het geluid draagt alle beeldpuntjes gratis mee over de lijn', 'The sound carries all picture dots along the line for free'],
      ],
      ['De achtergrond staat meestal stil; alleen de veranderingen doorgeven scheelt enorm veel bits.', 'The background mostly stays still; sending only the changes saves an enormous number of bits.'],
    ),
    q(
      ['Waarom wacht een videogesprek liever niet lang op één kwijtgeraakt pakketje?', 'Why does a video call prefer not to wait long for one lost packet?'],
      [
        ['Een stukje spraak van een seconde later komt te laat voor het gesprek', 'A piece of speech a second late arrives too late for the conversation'],
        ['Een telefoon kan maar één pakketje tegelijk uit de lucht halen', 'A phone can catch only one packet from the air at a time'],
        ['Verloren pakketjes zijn nooit versleuteld en dus onveilig', 'Lost packets are never encrypted and therefore unsafe'],
        ['De microfoon stopt met meten zolang er één pakketje ontbreekt', 'The microphone stops measuring while one packet is missing'],
      ],
      ['Live praten vraagt om lage vertraging; liever één kort kraakje dan steeds op elkaar wachten.', 'Live talking calls for low delay; better one brief glitch than constantly waiting on each other.'],
    ),
    q(
      ['Waarom hoor je jezelf tijdens een goed videogesprek meestal niet als echo terug?', 'Why do you usually not hear yourself back as an echo during a good video call?'],
      [
        ['De andere telefoon trekt zijn eigen luidsprekergeluid af van de microfoon', 'The other phone subtracts its own loudspeaker sound from the microphone'],
        ['Een microfoon kan het geluid van een luidspreker niet opvangen', 'A microphone cannot pick up sound from a loudspeaker'],
        ['Geluid en beeld gaan nooit tegelijk over hetzelfde netwerk', 'Sound and video never travel over the same network at once'],
        ['De luidspreker gaat altijd helemaal uit zodra iemand praat', 'The loudspeaker turns completely off whenever anyone speaks'],
      ],
      ['Echo-onderdrukking herkent het uitgaande geluid en filtert dat uit het microfoonsignaal.', 'Echo cancellation recognises the outgoing sound and filters it out of the microphone signal.'],
    ),
  ],
};

export const SLIMME_METER_LES: PcLesson = {
  slug: 'app-de-slimme-meter',
  title: ['De slimme meter en je stroom thuis', 'The smart meter and your power at home'],
  goal: ['Ontdek hoe de slimme meter stroom in twee richtingen meet, waarom pieken het net belasten en hoe slimme apparaten thuis helpen.', 'Discover how the smart meter measures power in two directions, why peaks strain the grid and how smart devices at home help.'],
  learn: ['Een slimme meter meet zowel gebruik als teruglevering; door apparaten te laten draaien als er zon of ruimte is, blijft het stroomnet in balans.', 'A smart meter measures both use and feed-in; running appliances when there is sun or spare capacity keeps the power grid balanced.'],
  cards: [
    card(
      ['Een teller die twee kanten op telt', 'A meter that counts both ways'],
      ['Vroeger liep stroom maar één kant op: van de centrale naar jouw meterkast, waar een schijfje ronddraaide. Met zonnepanelen op het dak gaat stroom op zonnige dagen ook de andere kant op, terug de straat in. Een slimme meter meet precies hoeveel stroom er binnenkomt én hoeveel er teruggaat.', 'In the past electricity flowed only one way: from the power station to your meter cupboard, where a little disc spun round. With solar panels on the roof, on sunny days power also flows the other way, back into the street. A smart meter measures exactly how much power comes in and how much goes back.'],
      ['De meter meet voortdurend spanning en stroomsterkte, rekent het vermogen in watt uit en telt de energie op in kilowattuur (kWh). Hij houdt aparte tellers bij voor afname en teruglevering, vaak ook voor dag- en nachttarief.', 'The meter continuously measures voltage and current, calculates power in watts and adds up energy in kilowatt-hours (kWh). It keeps separate counters for import and export, often for day and night rates too.'],
      ['Een kleine microcontroller in de meter bemonstert spanning en stroom duizenden keren per seconde en rekent zo ook bij apparaten met schakelende voedingen het werkelijke vermogen nauwkeurig uit: op elk moment spanning keer stroom, en daarvan het gemiddelde.', 'A tiny microcontroller in the meter samples voltage and current thousands of times per second and so accurately calculates real power even for devices with switched-mode power supplies: voltage times current at every moment, then the average of that.'],
    ),
    card(
      ['Wat de meter doorgeeft — en wat jij zelf uitleest', 'What the meter sends — and what you read yourself'],
      ['De slimme meter kan je meterstanden automatisch doorgeven aan de netbeheerder en je leverancier, meestal via het mobiele netwerk. Daarnaast zit er een eigen stekkerpoortje op de meter waarop je zelf een klein apparaatje kunt aansluiten. Zo zie je direct op je telefoon hoeveel stroom je huis op dit moment verbruikt, helemaal zonder cloud als je dat wilt.', 'The smart meter can send your readings automatically to the grid operator and supplier, usually over the mobile network. It also has a dedicated plug-in port where you can attach a small device yourself. That lets you see live on your phone how much power your home is using right now, completely without a cloud if you want.'],
      ['Die lokale aansluiting heet de P1-poort: elke seconde stuurt de meter daar een korte tekstregel met het actuele vermogen over een eenvoudige seriële verbinding. Een klein bordje zoals een ESP32 kan die regel lezen.', 'That local socket is called the P1 port: every second the meter sends a short text line with current power over a simple serial connection. A small board such as an ESP32 can read that line.'],
      ['De netbeheerder krijgt geen lijst van welke apparaten je gebruikt, maar kwartierwaarden kunnen wel patronen verraden (wanneer je thuis bent). Daarom kun je automatisch uitlezen op afstand laten uitzetten en zelf lokaal via P1 meten.', 'The grid operator gets no list of which appliances you run, yet quarter-hour readings can reveal patterns (when you are home). That is why you can switch off automatic remote reading and measure locally via P1 instead.'],
    ),
    card(
      ['Spitsuur op de kabel in de straat', 'Rush hour on the street cable'],
      ['De kabel in je straat kan maar een beperkte hoeveelheid stroom aan. Zetten heel veel buren om zes uur ’s avonds tegelijk hun inductieplaat, warmtepomp en autolader aan, dan ontstaat er een piek. En op een stralende zondagmiddag leveren alle zonnepanelen tegelijk stroom terug, waardoor de spanning in de straat te hoog kan oplopen.', 'The cable in your street can only carry a limited amount of power. If lots of neighbours switch on their induction hob, heat pump and car charger all at six in the evening, a peak builds up. And on a bright Sunday afternoon all solar panels feed power back at once, which can push street voltage too high.'],
      ['Als de spanning in de straat boven ongeveer 253 volt uitkomt, schakelt de omvormer van je zonnepanelen zichzelf uit veiligheid even uit. Dan gaat zonnestroom verloren omdat de wijkkabel vol zit.', 'When street voltage rises above roughly 253 volts, your solar inverter switches itself off briefly for safety. Solar power is then wasted because the neighbourhood cable is full.'],
      ['Dat heet netcongestie: opwek en gebruik vallen steeds vaker niet samen in de tijd. Dikkere kabels en transformatorhuisjes helpen, maar kosten jaren werk; slim spreiden van grote verbruikers helpt vandaag al.', 'That is called grid congestion: generation and use increasingly miss each other in time. Thicker cables and substations help, yet take years to build; smartly spreading large loads helps today already.'],
    ),
    card(
      ['Slim sturen: gebruiken wanneer er ruimte is', 'Smart steering: using power when there is room'],
      ['Door grote apparaten te laten draaien als je eigen panelen stroom maken of ’s nachts als het rustig is op het net, ontlast je de kabel en bespaar je vaak geld. Een autolader of thuisbatterij die naar je slimme meter luistert, kan het vermogen automatisch omlaag draaien zodra de oven aangaat.', 'Running big appliances while your own panels generate power or at night when the grid is quiet eases pressure on the cable and often saves money. A car charger or home battery that listens to your smart meter can automatically lower its power as soon as the oven turns on.'],
      ['Dat automatisch aanpassen van het laadvermogen heet load balancing (lastverdeling). De hoofdzekering in je meterkast klapt er dan niet uit, ook al heb je veel elektrische apparaten in huis.', 'Automatically adjusting charging power is called load balancing. Your main fuse in the meter cupboard will not trip, even with many electric appliances at home.'],
      ['Met een lokaal regelprogramma (bijvoorbeeld op een klein bordje aan de P1-poort) werkt zo’n sturing precies als een regellus uit Zelf apparaten maken: meten, vergelijken met een grens en bijsturen.', 'With a local control program (for example on a small board attached to the P1 port) this works just like a control loop from Make your own devices: measure, compare with a limit and adjust.'],
    ),
  ],
  widget: {
    w: 'slimmemeter',
    h: ['Proefje: het stroomnet thuis in balans', 'Try it: keeping your home grid balanced'],
    p: ['Kies bij elke gewoonte of hij het stroomnet helpt in balans te blijven of juist een piek veroorzaakt.', 'For each habit choose whether it helps keep the power grid balanced or causes a peak.'],
    goal: ['Beoordeel alle vijf gewoonten goed.', 'Judge all five habits correctly.'],
  },
  quiz: [
    q(
      ['Waarom schakelt een zonnepaneel-omvormer zich op een hele zonnige middag soms even uit?', 'Why does a solar inverter sometimes switch itself off briefly on a very sunny afternoon?'],
      [
        ['De spanning op de kabel in de straat loopt te hoog op', 'The voltage on the street cable rises too high'],
        ['De zonnepanelen zijn dan helemaal vol met opgeslagen stroom', 'The solar panels are then completely full of stored power'],
        ['De slimme meter mag overdag geen stroom terugtellen', 'The smart meter is not allowed to count exported power by day'],
        ['Een omvormer werkt alleen als er wolken voor de zon zitten', 'An inverter works only when clouds cover the sun'],
      ],
      ['Als veel huizen tegelijk terugleveren op een volle kabel stijgt de spanning; boven de veilige grens stopt de omvormer tijdelijk.', 'When many homes export at once into a full cable the voltage rises; above the safe limit the inverter pauses.'],
    ),
    q(
      ['Hoe kun je het actuele stroomverbruik van je huis zien zonder gegevens naar een cloud te sturen?', 'How can you see your home’s live electricity use without sending data to a cloud?'],
      [
        ['Via een eigen apparaatje op het lokale poortje (P1) van de meter', 'Through your own small device on the meter’s local port (P1)'],
        ['Door de hoofdschakelaar in de meterkast steeds aan en uit te zetten', 'By switching the main breaker in the meter cupboard on and off'],
        ['Alleen door elke week de energieleverancier op te bellen', 'Only by phoning the energy supplier every single week'],
        ['Dat kan niet: een slimme meter werkt alleen via een cloudaccount', 'That is not possible: a smart meter works only through a cloud account'],
      ],
      ['De lokale P1-poort geeft elke seconde het verbruik en de teruglevering direct in je eigen huis door.', 'The local P1 port outputs live import and export every second right inside your own home.'],
    ),
    multi(
      ['Welke twee keuzes helpen om pieken op het stroomnet in de straat te verkleinen?', 'Which two choices help reduce peaks on the street power grid?'],
      [
        ['De wasmachine laten draaien wanneer je eigen zonnepanelen stroom leveren', 'Running the washing machine while your own solar panels produce power'],
        ['De elektrische auto ’s nachts rustig opladen in plaats van om zes uur', 'Charging an electric car calmly at night instead of at six in the evening'],
        ['Kookplaat, oven, droger en autolader allemaal tegelijk aanzetten', 'Turning on the hob, oven, dryer and car charger all at once'],
        ['Op zonnige middagen alle apparaten uitlaten tot het avondspitsuur', 'Leaving every appliance off on sunny afternoons until the evening peak'],
      ],
      [0, 1],
      ['Stroom gebruiken wanneer er zon is of ’s nachts wanneer het net rustig is, vlakt de pieken af.', 'Using power when there is sun or at night when the grid is quiet flattens out the peaks.'],
    ),
  ],
};
